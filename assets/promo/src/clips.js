// v7: game footage as numbered JPEG/WebP frames (assets/clips-v7/<name>/, tools/clips_v7.py).
// A clip keeps its frames as compressed blobs and decodes only the frames a shot asks for:
// shots call `await clip.prepare(i)` from their async prepare(t) before the frame is drawn
// (main.js), then draw the decoded bitmap synchronously in update(t). No <video>, no clock:
// frame n of the film always shows the same footage frame.
//
// In packed site mode (setClipProvider), Clip.load() resolves immediately once metadata +
// poster frame (from posters.pack) are loaded; motion frames stream asynchronously in the
// background via attachMotion(), while pair()/prepare()/bitmap() fall back cleanly to the
// already-decoded poster bitmap until motion arrives.
const BASE = "assets/clips-v7/";
const cache = new Map();
const loadedClips = new Map();
let packProvider = null;

// at most 12 fetches in flight (thousands of frame requests at once overwhelm the local server)
let active = 0; const waiting = [];
async function limited(f) {
  if (active >= 12) await new Promise((ok) => waiting.push(ok));
  active++;
  try { return await f(); } finally { active--; waiting.shift()?.(); }
}

/** Configure progressive pack provider (used by promo-shot-player.js on the site). */
export function setClipProvider(provider) {
  packProvider = provider || null;
}

/** Return an already-loaded Clip instance by name, if any. */
export function getLoadedClip(name) {
  return loadedClips.get(name) || null;
}

export class Clip {
  constructor(name) {
    this.name = name;
    this.loaded = false;
    this.packMode = false;
    this.motionReady = false;
    this.n = 0;
    this.fps = 60;
    this.w = 640;
    this.h = 360;
    this.posterIdx = 0;
    this.posterBlob = null;
    this.posterBm = null;
    this.posterDecoding = null;
    this.frameToSlot = null;
    this.slotFirstFrame = null;
    this.uniqueBlobs = null;
    this.blobs = null;
    this.bm = new Map();
    this.decoding = new Map();
    this.order = [];
  }

  async load() {
    if (this.loaded) return this;
    if (packProvider) {
      const entry = await packProvider.loadClipCore(this.name);
      this.packMode = true;
      this.n = entry.n;
      this.fps = entry.fps;
      this.w = entry.w;
      this.h = entry.h;
      this.posterIdx = entry.poster;
      this.posterBlob = entry.posterBlob;
      this.motionReady = !entry.hasMotion;
      if (entry.hasMotion) {
        const ready = packProvider.getMotion(this.name);
        if (ready) this.attachMotion(ready.f, ready.u, ready.blobs);
      }
      this.loaded = true;
      loadedClips.set(this.name, this);
      return this;
    }

    const metaRes = await fetch(`${BASE}${this.name}/clip.json`);
    if (!metaRes.ok) throw new Error(`missing ${this.name} clip.json: HTTP ${metaRes.status}`);
    const meta = await metaRes.json();
    Object.assign(this, { n: meta.n, fps: meta.fps, w: meta.w, h: meta.h });
    this.blobs = await Promise.all([...Array(this.n).keys()].map((i) => limited(async () => {
      const u = `${BASE}${this.name}/f${String(i).padStart(3, "0")}.jpg`;
      for (let k = 0; ; k++) { // a few retries: the loopback server may refuse a burst
        try { const r = await fetch(u); if (!r.ok) throw new Error(`missing ${this.name} frame ${i}`); return await r.blob(); }
        catch (e) { if (k >= 4) throw e; await new Promise((ok) => setTimeout(ok, 200 * (k + 1))); }
      }
    })));
    this.motionReady = true;
    this.loaded = true;
    loadedClips.set(this.name, this);
    return this;
  }

  /** Attach asynchronously streamed deduplicated motion frames to this clip. */
  attachMotion(f, u, uniqueBlobs) {
    const f2s = new Map();
    const firstFrame = new Map();
    for (let j = 0; j < f.length; j++) {
      const frameIdx = f[j];
      const slot = u[j];
      f2s.set(frameIdx, slot);
      if (slot >= 0 && !firstFrame.has(slot)) firstFrame.set(slot, frameIdx);
    }
    this.frameToSlot = f2s;
    this.slotFirstFrame = firstFrame;
    this.uniqueBlobs = uniqueBlobs;
    this.motionReady = true;
  }

  /** Canonical drawable frame index (falls back to poster until motion arrives, deduplicates identical slots). */
  _resolveIdx(i) {
    if (!this.packMode) return i;
    if (!this.motionReady || !this.frameToSlot) return this.posterIdx;
    const slot = this.frameToSlot.get(i);
    if (slot === undefined || slot < 0) return this.posterIdx;
    const blob = this.uniqueBlobs && this.uniqueBlobs[slot];
    if (!blob || blob.size === 0) return this.posterIdx;
    return this.slotFirstFrame.get(slot) ?? i;
  }

  /** Frame index at clip time t (seconds); loops unless hold is set (then it holds the last frame). */
  index(t, { loop = true } = {}) {
    const i = Math.floor(Math.max(0, t) * this.fps + 1e-6);
    return loop ? i % this.n : Math.min(i, this.n - 1);
  }

  /** The two frames around clip time t and the weight of the second: 30 fps footage drawn
   *  in a 60 fps film is blended, so it moves on every film frame instead of every other one.
   *  Holds the last frame at the end (no loop: a clip that restarts inside a shot is a jump). */
  pair(t) {
    const x = Math.max(0, t) * this.fps;
    // native 60 fps footage: the nearest frame, never a blend (a blend of two frames doubles moving edges)
    if (this.fps >= 60) {
      const i = this._resolveIdx(Math.min(Math.round(x), this.n - 1));
      return [i, i, 0];
    }
    const rawI = Math.min(Math.floor(x + 1e-6), this.n - 1);
    const rawJ = Math.min(rawI + 1, this.n - 1);
    const i = this._resolveIdx(rawI), j = this._resolveIdx(rawJ);
    return [i, j, i === j ? 0 : x - Math.floor(x + 1e-6)];
  }

  async preparePair(t) {
    const [i, j] = this.pair(t);
    if (i === j) { await this.prepare(i); return; }
    await Promise.all([this.prepare(i), this.prepare(j)]);
  }

  /** Draw the blended frame at clip time t into (x, y, w, h). Returns false if not decoded yet. */
  drawAt(g, t, x, y, w, h) {
    const [i, j, k] = this.pair(t);
    const a = this.bitmap(i), b = this.bitmap(j);
    if (!a) return false;
    g.drawImage(a, x, y, w, h);
    if (b && b !== a && k > 0.02) { g.save(); g.globalAlpha = k; g.drawImage(b, x, y, w, h); g.restore(); }
    return true;
  }

  async _ensurePoster() {
    if (this.posterBm) return this.posterBm;
    if (!this.posterBlob || this.posterBlob.size === 0) return null;
    if (!this.posterDecoding) {
      this.posterDecoding = createImageBitmap(this.posterBlob)
        .then((b) => { this.posterBm = b; return b; })
        .catch(() => null)
        .finally(() => { this.posterDecoding = null; });
    }
    return this.posterDecoding;
  }

  async prepare(i) {
    if (this.packMode) {
      if (!this.posterBm) await this._ensurePoster();
      if (!this.motionReady || !this.frameToSlot) return;
      const slot = this.frameToSlot.get(i);
      if (slot === undefined || slot < 0) return;
      if (this.bm.has(slot)) return;
      const blob = this.uniqueBlobs && this.uniqueBlobs[slot];
      if (!blob || blob.size === 0) return;
      if (!this.decoding.has(slot)) {
        const dp = createImageBitmap(blob).then((b) => {
          this.bm.set(slot, b);
          this.order.push(slot);
          while (this.order.length > 8) {
            const k = this.order.shift();
            if (k !== slot) { this.bm.get(k)?.close(); this.bm.delete(k); }
          }
        }).catch(() => {}).finally(() => { this.decoding.delete(slot); });
        this.decoding.set(slot, dp);
      }
      await this.decoding.get(slot);
      return;
    }

    if (this.bm.has(i)) return;
    const blob = this.blobs && this.blobs[i];
    if (!blob || blob.size === 0) return;
    try {
      const b = await createImageBitmap(blob);
      this.bm.set(i, b); this.order.push(i);
      while (this.order.length > 8) { const k = this.order.shift(); if (k !== i) { this.bm.get(k)?.close(); this.bm.delete(k); } }
    } catch {}
  }

  /** The decoded frame i, or the pinned poster / nearest decoded one. */
  bitmap(i) {
    if (this.packMode) {
      if (this.motionReady && this.frameToSlot) {
        const slot = this.frameToSlot.get(i);
        if (slot !== undefined && slot >= 0 && this.bm.has(slot)) return this.bm.get(slot);
      }
      if (this.posterBm) return this.posterBm;
      for (const b of this.bm.values()) return b;
      return null;
    }

    if (this.bm.has(i)) return this.bm.get(i);
    let best = null, d = 1e9;
    for (const [k, b] of this.bm) if (Math.abs(k - i) < d) { d = Math.abs(k - i); best = b; }
    return best;
  }
}

export function clip(name) {
  if (!cache.has(name)) {
    const p = new Clip(name).load().catch((err) => {
      cache.delete(name);
      throw err;
    });
    cache.set(name, p);
  }
  return cache.get(name);
}

export async function still(name) {
  const r = await fetch(`${BASE}stills/${name}.jpg`);
  if (!r.ok) throw new Error(`missing still ${name}`);
  return createImageBitmap(await r.blob());
}

/** Draw an image into (x, y, w, h) like object-fit: cover (crop the overflow) or contain. */
export function drawFit(g, img, x, y, w, h, mode = "cover") {
  if (!img) return;
  const s = mode === "cover" ? Math.max(w / img.width, h / img.height) : Math.min(w / img.width, h / img.height);
  const dw = img.width * s, dh = img.height * s;
  g.drawImage(img, x + (w - dw) / 2, y + (h - dh) / 2, dw, dh);
}
