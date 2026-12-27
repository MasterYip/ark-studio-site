// ARK Studio site · Pillar 01 "One project, a whole team": plays the promo film's multi-agent shot
// (promo/src/scenes/agents.js, the WanderingEarthFPS plan) in real time. The shot modules under
// assets/promo/ are verbatim copies of the promo source; this file only stands in for the film's
// driver (promo/src/main.js): it builds the shot with the film's ctx, drives update(t) on a loop and
// composites one layer the way main.js does (background, depth of field, grade, vignette).
//
// Progressive loading (T-0724):
// - Frame 0 only awaits frames.json + posters.pack (< 100 KB total) and enters .is-live immediately.
// - The 4 animated focus clips stream asynchronously in playback priority order (card-m1 -> card-m2
//   -> card-m3 -> card-weather) with bounded concurrency and retryable error handling (zero cache
//   poisoning, zero fallback to unintercepted fNNN.jpg 404 storms).
import * as THREE from "three";

const SHOT_URL = new URL("../promo/src/scenes/agents.js", import.meta.url).href;
const CLIPS_URL = new URL("../promo/src/clips.js", import.meta.url).href;
const CAMERA_KEYS_URL = new URL("../promo/src/camera-keys.js", import.meta.url).href;
const FONTS_URL = new URL("../promo/assets/fonts/", import.meta.url).href;
// clips.js fetches "assets/clips-v7/…" relative to the document, so the frames live at <site>/assets/clips-v7/.
const FRAMES_URL = new URL("assets/clips-v7/frames.json", document.baseURI).href;
const POSTERS_URL = new URL("assets/clips-v7/posters.pack", document.baseURI).href;

const MOTION_PRIORITY = ["card-m1", "card-m2", "card-m3", "card-weather"];
// Approximate focus windows from agents.js (used by QA setTime to prioritize the active clip).
const FOCUS_WINDOWS = [
  { name: "card-m1", a: 1.4, b: 3.7 },
  { name: "card-m2", a: 3.7, b: 5.8 },
  { name: "card-m3", a: 5.8, b: 7.9 },
  { name: "card-weather", a: 7.9, b: 11.2 },
];

const root = document.documentElement;
const DPR_CAP = 1.75;
const DISSOLVE = 0.6;          // main.js: shot dissolve in/out against the background
const STILL_T = 7.4;           // reduced motion: the map grown, a card enlarged
const FONT_RACE_MS = 300;      // never stall Frame 0 waiting for subset fonts
const reduceMotion = () => !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches);
const pageLang = () => (root.lang === "zh-CN" ? "zh" : "en");
const pageTheme = () => (root.getAttribute("data-theme") === "dark" ? "dark" : "light");
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const range = (t, a, b) => clamp((t - a) / (b - a));
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// Non-blocking subset font loader (memoized, never rejects).
let fontsPromise = null;
let fontsSettled = false;
let fontsLoaded = false;
function loadFonts() {
  if (fontsPromise) return fontsPromise;
  const metrics = { weight: "500", ascentOverride: "105.6%", descentOverride: "27.1%", lineGapOverride: "0%" };
  const faces = [
    new FontFace("HarmonyOS Sans SC", `url("${FONTS_URL}HarmonyOS_Sans_SC_Medium.subset.woff2") format("woff2")`, metrics),
    new FontFace("HarmonyOS Sans", `url("${FONTS_URL}HarmonyOS_Sans_Medium.subset.woff2") format("woff2")`, metrics),
  ];
  fontsPromise = Promise.all(
    faces.map((f) => f.load().then(() => { document.fonts.add(f); return true; }).catch(() => false))
  ).then((res) => {
    fontsSettled = true;
    fontsLoaded = res.some(Boolean);
    return fontsLoaded;
  });
  return fontsPromise;
}

// Resilient fetch with bounded exponential backoff; never caches failures.
async function fetchRetry(url, parse, { retries = 3, baseMs = 350, maxMs = 2000, priority = "auto" } = {}) {
  let lastErr;
  for (let k = 0; k <= retries; k++) {
    try {
      const r = await fetch(url, priority !== "auto" ? { priority } : undefined);
      if (!r.ok) throw new Error(`${url}: HTTP ${r.status}`);
      return await parse(r);
    } catch (e) {
      lastErr = e;
      if (k >= retries) break;
      await sleep(Math.min(maxMs, baseMs * Math.pow(2, k)));
    }
  }
  throw lastErr;
}

// Progressive pack store:
// - Never caches rejected promises (clears inflight on finally, caches only resolved values).
// - Answers clip metadata + poster frame directly from frames.json + posters.pack (0 clip.json reqs).
// - Streams the 4 animated motion packs asynchronously in playback priority order (concurrency 1).
function createPackStore() {
  let indexData = null;
  let indexInflight = null;
  let postersBuf = null;
  let postersInflight = null;
  const motionData = new Map();
  const motionInflight = new Map();
  const motionFailed = new Set();
  const motionListeners = new Set();
  let streamPump = null;

  function loadIndex(priority = "high") {
    if (indexData) return Promise.resolve(indexData);
    if (!indexInflight) {
      indexInflight = fetchRetry(FRAMES_URL, (r) => r.json(), { retries: 3, baseMs: 300, priority })
        .then((data) => {
          if (!data || typeof data !== "object" || data.v !== 2 || !data.clips || !data.posters) {
            throw new Error("invalid frames.json v2 schema");
          }
          indexData = data;
          return data;
        })
        .finally(() => { indexInflight = null; });
    }
    return indexInflight;
  }

  function loadPosters(priority = "high") {
    if (postersBuf) return Promise.resolve(postersBuf);
    if (!postersInflight) {
      postersInflight = fetchRetry(POSTERS_URL, (r) => r.arrayBuffer(), { retries: 3, baseMs: 300, priority })
        .then((buf) => {
          postersBuf = buf;
          return buf;
        })
        .finally(() => { postersInflight = null; });
    }
    return postersInflight;
  }

  function ensureCore(priority = "high") {
    return Promise.all([loadIndex(priority), loadPosters(priority)]);
  }

  function prefetchCore(priority = "low") {
    ensureCore(priority).catch(() => {});
  }

  function loadMotion(name, priority = "low") {
    if (motionData.has(name)) return Promise.resolve(motionData.get(name));
    if (motionInflight.has(name)) return motionInflight.get(name);
    const p = (async () => {
      const idx = await loadIndex();
      const entry = idx.clips[name];
      if (!entry || !Array.isArray(entry.o) || entry.o.length < 2) return null;
      const url = new URL(`assets/clips-v7/${name}/frames.pack`, document.baseURI).href;
      const buf = await fetchRetry(url, (r) => r.arrayBuffer(), { retries: 3, baseMs: 350, maxMs: 2000, priority });
      const mime = idx.mime || "image/webp";
      const o = entry.o;
      const blobs = new Array(o.length - 1);
      for (let slot = 0; slot < o.length - 1; slot++) {
        blobs[slot] = new Blob([buf.slice(o[slot], o[slot + 1])], { type: mime });
      }
      const payload = { f: entry.f, u: entry.u, blobs };
      motionData.set(name, payload);
      motionFailed.delete(name);
      for (const fn of motionListeners) {
        try { fn(name, payload); } catch {}
      }
      return payload;
    })().catch((err) => {
      motionFailed.add(name);
      throw err;
    }).finally(() => {
      motionInflight.delete(name);
    });
    motionInflight.set(name, p);
    return p;
  }

  function streamAllMotion() {
    if (streamPump) return streamPump;
    streamPump = (async () => {
      for (const name of MOTION_PRIORITY) {
        if (motionData.has(name)) continue;
        try { await loadMotion(name); } catch {}
      }
    })().finally(() => { streamPump = null; });
    return streamPump;
  }

  function retryFailedMotion() {
    if (motionFailed.size > 0 || MOTION_PRIORITY.some((n) => !motionData.has(n))) {
      streamAllMotion();
    }
  }

  async function ensureMotionForTime(sec) {
    const hit = FOCUS_WINDOWS.find((w) => sec >= w.a && sec <= w.b);
    if (!hit) return;
    try { await loadMotion(hit.name, "high"); } catch {}
  }

  function asProvider() {
    return {
      async loadClipCore(name) {
        const [idx, pbuf] = await ensureCore();
        const entry = idx.clips[name];
        if (!entry) throw new Error(`unknown clip ${name}`);
        const mime = idx.mime || "image/webp";
        const span = idx.posters.offsets && idx.posters.offsets[name];
        const posterBlob = span ? new Blob([pbuf.slice(span[0], span[1])], { type: mime }) : null;
        return {
          n: entry.n,
          fps: entry.fps,
          w: entry.w,
          h: entry.h,
          poster: entry.poster,
          posterBlob,
          hasMotion: Array.isArray(entry.o) && entry.o.length >= 2,
        };
      },
      getMotion(name) {
        return motionData.get(name) || null;
      },
    };
  }

  return {
    ensureCore,
    prefetchCore,
    loadMotion,
    streamAllMotion,
    retryFailedMotion,
    ensureMotionForTime,
    asProvider,
    onMotion(fn) { motionListeners.add(fn); },
    readyMotionNames() { return MOTION_PRIORITY.filter((n) => motionData.has(n)); },
  };
}

const packStore = createPackStore();

// main.js COMPOSITE, reduced to the one active layer.
function compositeMaterial() {
  return new THREE.ShaderMaterial({
    uniforms: {
      tA: { value: null }, dA: { value: null }, wA: { value: 0 }, camA: { value: new THREE.Vector4(0.1, 200, 10, 0) },
      res: { value: new THREE.Vector2(1920, 1080) }, frame: { value: 0 }, bgGlow: { value: new THREE.Vector3(0.5, 0.42, 0.35) },
    },
    vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,
    fragmentShader: `
    #include <packing>
    uniform sampler2D tA, dA; uniform float wA; uniform vec4 camA;
    uniform vec2 res; uniform float frame; uniform vec3 bgGlow;
    varying vec2 vUv;
    float viewZ(sampler2D d, vec2 uv, vec4 cam){ float z = texture2D(d, uv).x; return -perspectiveDepthToViewZ(z, cam.x, cam.y); }
    vec4 layer(sampler2D t, sampler2D d, vec2 uv, vec4 cam){
      if (cam.w <= 0.0) return texture2D(t, uv);
      float z = viewZ(d, uv, cam);
      float coc = clamp(abs(z - cam.z) / max(z, 0.001) * cam.w, 0.0, 14.0);
      if (texture2D(d, uv).x >= 0.99999) coc = 0.0;
      if (coc < 0.6) return texture2D(t, uv);
      vec4 acc = vec4(0.0); float wsum = 0.0;
      for (int i = 0; i < 32; i++) {
        float fi = float(i);
        float r = sqrt((fi + 0.5) / 32.0) * coc;
        float a = fi * 2.39996;
        vec2 o = vec2(cos(a), sin(a)) * r / res;
        acc += texture2D(t, uv + o); wsum += 1.0;
      }
      return acc / wsum;
    }
    float hash(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233)) + frame * 0.618) * 43758.5453); }
    void main(){
      vec4 a = (wA > 0.0) ? layer(tA, dA, vUv, camA) : vec4(0.0);
      float outA = clamp(a.a * wA, 0.0, 1.0);
      vec3 col = (a.a > 0.001) ? (a.rgb / a.a) : vec3(0.0);
      float luma = dot(col, vec3(0.2126, 0.7152, 0.0722));
      col = mix(vec3(luma), col, 0.90);
      gl_FragColor = vec4(col, outA);
      #include <colorspace_fragment>
      gl_FragColor.rgb *= gl_FragColor.a;
    }`,
    depthTest: false, depthWrite: false,
  });
}

function disposeScene(scene) {
  scene.traverse((o) => {
    if (o.geometry) o.geometry.dispose();
    const mats = o.material ? (Array.isArray(o.material) ? o.material : [o.material]) : [];
    for (const m of mats) {
      for (const v of Object.values(m)) if (v && v.isTexture) v.dispose();
      m.dispose();
    }
  });
}

function isInViewport(el) {
  const r = el.getBoundingClientRect();
  return r.width > 0 && r.height > 0 && r.bottom > 0 && r.top < window.innerHeight;
}

async function initPlayer(el) {
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "default" });
  } catch (e) { return false; } // no WebGL: the fallback list stays
  renderer.setClearColor(0x000000, 0);
  renderer.toneMapping = THREE.NoToneMapping;
  const cvs = renderer.domElement;
  cvs.className = "agents-3d-canvas";
  cvs.setAttribute("aria-hidden", "true");
  el.classList.add("is-loading");
  el.appendChild(cvs);

  let rt = null;
  let comp = null;
  let quad = null;
  try {
    const fontsP = loadFonts();
    // Kick off camera-overrides.json in parallel with agents.js and posters.pack.
    const camWarmP = import(CAMERA_KEYS_URL).then((ck) => ck.loadOverride("agents")).catch(() => {});
    const [{ default: shot }, clipsMod] = await Promise.all([
      import(SHOT_URL),
      import(CLIPS_URL),
      packStore.ensureCore(),
      camWarmP,
      Promise.race([fontsP, sleep(FONT_RACE_MS)]),
    ]);

    clipsMod.setClipProvider(packStore.asProvider());
    const D = shot.b - shot.a;

    comp = compositeMaterial();
    quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), comp);
    const quadScene = new THREE.Scene(); quadScene.add(quad);
    const quadCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    quad.frustumCulled = false;

    let built = null, builtKey = null, building = null;
    let cssW = 0, cssH = 0;
    let t = 0, last = performance.now(), visible = isInViewport(el), raf = 0, drawing = false, frameNo = 0, themeDirty = false;
    const pendingDispose = [];
    function scheduleDispose(scene) {
      if (!drawing) disposeScene(scene);
      else pendingDispose.push(scene);
    }

    function applyLayout() {
      const r = el.getBoundingClientRect();
      const w = Math.max(1, Math.round(r.width)), h = Math.max(1, Math.round(r.height));
      const dpr = Math.min(window.devicePixelRatio || 1, DPR_CAP);
      if (w === cssW && h === cssH && renderer.getPixelRatio() === dpr) return;
      cssW = w; cssH = h;
      renderer.setPixelRatio(dpr);
      renderer.setSize(w, h, false);
      const W = Math.round(w * dpr), H = Math.round(h * dpr);
      if (rt) { rt.depthTexture.dispose(); rt.dispose(); }
      rt = new THREE.WebGLRenderTarget(W, H, { type: THREE.HalfFloatType, samples: 4 });
      rt.depthTexture = new THREE.DepthTexture(W, H);
      rt.depthTexture.type = THREE.UnsignedIntType;
      // the film's blur radii are in 1080-line units; keep them relative to the frame height
      comp.uniforms.res.value.set(1080 * w / h, 1080);
      if (built) { built.camera.aspect = w / h; built.camera.updateProjectionMatrix(); }
    }

    async function build(lang, theme) {
      const b = await shot.build({ THREE, lang, theme, W: 1920, H: 1080, renderer, story: "v16" });
      b.camera.aspect = cssW / cssH;
      b.camera.updateProjectionMatrix();
      renderer.compile(b.scene, b.camera);
      return b;
    }

    function ensureBuilt(force = false) {
      const lang = pageLang();
      const theme = pageTheme();
      const key = `${lang}:${theme}`;
      if (!force && built && builtKey === key) return Promise.resolve(built);
      if (!force && building && building.key === key) return building.p;
      const p = build(lang, theme).then((b) => {
        if (`${pageLang()}:${pageTheme()}` !== key) { disposeScene(b.scene); return ensureBuilt(); }
        if (built) scheduleDispose(built.scene);
        built = b; builtKey = key;
        if (building && building.p === p) building = null;
        return b;
      }).catch((err) => {
        if (building && building.p === p) building = null;
        throw err;
      });
      building = { key, p };
      return p;
    }

    async function draw(at) {
      if (drawing) { themeDirty = true; return; }
      drawing = true;
      themeDirty = false;
      try {
        const b = await ensureBuilt();
        if (b.prepare) await b.prepare(at);
        const out = b.update(at, shot.a + at) || {};
        const u = comp.uniforms;
        renderer.setRenderTarget(rt);
        renderer.setClearColor(0x000000, 0);
        renderer.clear(true, true, true);
        renderer.render(b.scene, b.camera);
        renderer.setRenderTarget(null);
        u.tA.value = rt.texture; u.dA.value = rt.depthTexture;
        u.wA.value = reduceMotion() ? 1 : Math.min(range(at, 0, DISSOLVE), 1 - range(at, D - DISSOLVE, D));
        u.camA.value.set(b.camera.near, b.camera.far, out.focus ?? 10, out.aperture ?? 0);
        u.frame.value = frameNo++ % 997;
        renderer.render(quadScene, quadCam);
        if (!el.classList.contains("is-live")) {
          el.classList.remove("is-loading");
          el.classList.add("is-live");
        }
      } finally {
        drawing = false;
        while (pendingDispose.length) disposeScene(pendingDispose.shift());
        if (themeDirty || (builtKey && builtKey !== `${pageLang()}:${pageTheme()}`)) {
          themeDirty = false;
          setTimeout(() => { draw(t).catch(() => {}); }, 0);
        }
      }
    }
    const running = () => visible && !document.hidden && !reduceMotion();
    function frame(now) {
      raf = 0;
      const dt = Math.min(0.1, Math.max(0, (now - last) / 1000));
      last = now;
      if (!drawing) {
        t = (t + dt) % D;
        draw(t).catch(() => {});
      }
      if (running()) raf = requestAnimationFrame(frame);
    }
    function kick() {
      if (raf || !running()) return;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    }
    function still() { if (reduceMotion()) t = STILL_T; return draw(t).catch(() => {}); }

    // Attach asynchronously streamed motion packs onto live Clip instances as they arrive.
    packStore.onMotion((name, payload) => {
      const c = clipsMod.getLoadedClip(name);
      if (c) c.attachMotion(payload.f, payload.u, payload.blobs);
      if (!running() && el.classList.contains("is-live")) still();
    });

    applyLayout();
    if ("ResizeObserver" in window) new ResizeObserver(() => { applyLayout(); if (!running()) still(); }).observe(el);
    else window.addEventListener("resize", () => { applyLayout(); if (!running()) still(); });
    new MutationObserver(() => {
      themeDirty = true;
      ensureBuilt().then(() => { if (!running()) still(); else draw(t).catch(() => {}); }).catch(() => {});
    }).observe(root, { attributes: true, attributeFilter: ["lang", "data-theme"] });
    document.addEventListener("visibilitychange", () => { if (!document.hidden) kick(); });
    if (window.matchMedia) {
      const mq = matchMedia("(prefers-reduced-motion: reduce)");
      const onMq = () => { still(); kick(); };
      mq.addEventListener ? mq.addEventListener("change", onMq) : mq.addListener(onMq);
    }
    cvs.addEventListener("webglcontextlost", (e) => { e.preventDefault(); visible = false; }, false);
    new IntersectionObserver((entries) => {
      visible = entries.some((e) => e.isIntersecting);
      if (visible) {
        kick();
        if (el.classList.contains("is-live")) packStore.retryFailedMotion();
      }
    }, { threshold: 0.02 }).observe(el);
    window.addEventListener("online", () => {
      if (visible && el.classList.contains("is-live")) packStore.retryFailedMotion();
    });

    const hadFontsBeforeBuild = fontsSettled;
    await ensureBuilt();
    if (reduceMotion()) t = STILL_T;
    await draw(t);
    kick();

    // Stream the 4 animated focus clips in playback order once visible (or on reduced motion).
    if (visible || reduceMotion()) packStore.streamAllMotion();

    // If subset fonts finished after our 300ms race, rebuild labels cleanly once (0 network traffic).
    if (!hadFontsBeforeBuild) {
      fontsP.then((loaded) => {
        if (!loaded || !built) return;
        ensureBuilt(true).then(() => { if (!running()) still(); }).catch(() => {});
      });
    }

    // QA hooks (site-preview Playwright checks)
    window.__arkPromoShot = {
      duration: D,
      async setTime(sec, { waitMotion = true } = {}) {
        t = ((sec % D) + D) % D;
        if (waitMotion) await packStore.ensureMotionForTime(t);
        while (drawing) await sleep(10);
        await draw(t);
      },
      state() {
        return {
          t, lang: builtKey, visible, running: !!raf,
          dpr: renderer.getPixelRatio(), size: [cvs.width, cvs.height],
          aspect: built && built.camera.aspect, fov: built && built.camera.fov,
          motionReady: packStore.readyMotionNames(),
        };
      },
    };
    return true;
  } catch (err) {
    el.classList.remove("is-loading");
    if (!el.classList.contains("is-live") && cvs.parentNode === el) el.removeChild(cvs);
    if (rt) { rt.depthTexture?.dispose(); rt.dispose(); }
    if (quad) quad.geometry.dispose();
    if (comp) comp.dispose();
    renderer.dispose();
    throw err;
  }
}

function boot() {
  const el = document.getElementById("agents-3d-stage");
  if (!el) return;

  let initPromise = null;
  let initialized = false;
  let preObs = null;
  let viewObs = null;
  let retryTimer = 0;
  let bootFailures = 0;

  const stopBootObservers = () => {
    if (retryTimer) { clearTimeout(retryTimer); retryTimer = 0; }
    if (preObs) { preObs.disconnect(); preObs = null; }
    if (viewObs) { viewObs.disconnect(); viewObs = null; }
  };

  const ensureStarted = () => {
    if (initialized) return Promise.resolve(true);
    if (initPromise) return initPromise;
    if (retryTimer) { clearTimeout(retryTimer); retryTimer = 0; }
    initPromise = initPlayer(el)
      .then((ok) => {
        if (ok) {
          initialized = true;
          stopBootObservers();
        }
        return ok;
      })
      .catch((e) => {
        console.warn("promo shot unavailable:", e);
        bootFailures++;
        if (bootFailures <= 3) {
          const delay = Math.min(15000, 3000 * Math.pow(2, bootFailures - 1));
          retryTimer = setTimeout(() => {
            retryTimer = 0;
            if (!initialized && isInViewport(el)) ensureStarted();
          }, delay);
        }
        return false;
      })
      .finally(() => {
        if (!initialized) initPromise = null;
      });
    return initPromise;
  };

  // Prefetch tiny core metadata + posters (< 100 KB) after load/idle without contending with Hero.
  const scheduleIdlePrefetch = () => {
    const run = () => { if (!initialized) packStore.prefetchCore(); };
    if ("requestIdleCallback" in window) {
      requestIdleCallback(run, { timeout: 800 });
    } else {
      setTimeout(run, 800);
    }
  };
  if (document.readyState === "complete") scheduleIdlePrefetch();
  else window.addEventListener("load", scheduleIdlePrefetch, { once: true });

  // Also warm immediately on hover/focus/click of any #why or #pillar-team navigation link.
  const isTeamNavLink = (target) => {
    if (!target || typeof target.closest !== "function") return false;
    return !!target.closest('a[href*="#why"], a[href*="#pillar-team"]');
  };
  document.addEventListener("pointerenter", (e) => {
    if (isTeamNavLink(e.target)) packStore.prefetchCore("high");
  }, true);
  document.addEventListener("focusin", (e) => {
    if (isTeamNavLink(e.target)) packStore.prefetchCore("high");
  }, true);
  document.addEventListener("click", (e) => {
    if (isTeamNavLink(e.target)) {
      packStore.prefetchCore("high");
      ensureStarted();
    }
  }, true);

  if (location.hash === "#why" || location.hash === "#pillar-team") {
    packStore.prefetchCore("high");
    ensureStarted();
  }

  window.addEventListener("online", () => {
    if (!initialized && isInViewport(el)) ensureStarted();
  });

  if (!("IntersectionObserver" in window)) { ensureStarted(); return; }
  preObs = new IntersectionObserver((entries) => {
    if (entries.some((e) => e.isIntersecting)) ensureStarted();
  }, { rootMargin: "1200px 0px" });
  preObs.observe(el);
  // Tight viewport observer so scrolling away and back after a transient failure immediately retries.
  viewObs = new IntersectionObserver((entries) => {
    if (!initialized && entries.some((e) => e.isIntersecting)) ensureStarted();
  }, { threshold: 0.02 });
  viewObs.observe(el);
}

if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot, { once: true });
else boot();
