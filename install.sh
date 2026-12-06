#!/usr/bin/env bash
# ARK Studio one-command installer for Linux/macOS servers and remote worker nodes.
#
# Installs the single self-contained `ark-server` binary (which includes both
# `ark-server serve` and `ark-server worker`), optionally configures and starts
# systemd --user services for:
#   - ark-server@<instance>.service  (ARK Studio web/API server)
#   - ark-worker@<name>.service      (Remote workstation/GPU worker bridge)
#
# Examples:
#   # 1) Install binary only (~/.local/bin/ark-server)
#   curl -fsSL https://masteryip.github.io/ark-studio-site/install.sh | bash
#
#   # 2) New server: install & start ark-server (systemd --user)
#   curl -fsSL https://masteryip.github.io/ark-studio-site/install.sh | bash -s -- \
#     --mode server --port 8890 --public-url https://ark.example.com
#
#   # 3) New worker node: install & connect a remote directory to an existing ARK server
#   curl -fsSL https://masteryip.github.io/ark-studio-site/install.sh | bash -s -- \
#     --mode worker --worker-server https://ark.example.com \
#     --worker-token "$ARK_TOKEN" --worker-dir /data/workspace --worker-name gpu-node-1
#
#   # 4) Both ark-server + ark-worker on the same new server (multiple --worker-dir supported)
#   curl -fsSL https://masteryip.github.io/ark-studio-site/install.sh | bash -s -- \
#     --mode both --port 8890 --public-url https://ark.example.com \
#     --worker-server https://ark.example.com --worker-token "$ARK_TOKEN" \
#     --worker-dir /data/workspace --worker-name gpu-node-1

set -euo pipefail

REPO="${ARK_RELEASE_REPO:-MasterYip/ARK-Studio}"
VERSION="${ARK_VERSION:-latest}"
MODE="binary"            # binary | server | worker | both
BIN_DIR="${ARK_BIN_DIR:-$HOME/.local/bin}"
CONFIG_DIR="${ARK_CONFIG_DIR:-$HOME/.config/arkstudio}"
SYSTEMD_DIR="${ARK_SYSTEMD_DIR:-$HOME/.config/systemd/user}"
LOCAL_BINARY=""
FROM_SOURCE=""

# Server options
SERVER_INSTANCE="main"
SERVER_ROOT="${ARK_ROOT:-$HOME/ark/projects}"
SERVER_PRIVATE="${ARK_PRIVATE_DIR:-$HOME/ark/private}"
SERVER_HOST="127.0.0.1"
SERVER_PORT="8890"
SERVER_PUBLIC_URL=""
SERVER_AUTH_USER="admin"
SERVER_AUTH_PASSWORD=""
SERVER_TRUST_PROXY="true"

# Worker options
WORKER_SERVER="${ARK_URL:-}"
WORKER_TOKEN="${ARK_TOKEN:-}"
WORKER_NAME=""
WORKER_DIRS=()
WORKER_READ_ONLY="false"
WORKER_NO_EXEC="false"
WORKER_INSECURE="false"
WORKER_SYNC_MS="250"

NO_START="false"
DRY_RUN="false"

usage() {
  cat <<'EOF'
ARK Studio one-command installer (ark-server + ark-worker)

Usage:
  install.sh [options]

General options:
  --mode <binary|server|worker|both>  What to install & configure (default: binary)
  --version <latest|vX.Y.Z>           Release tag to download (default: latest)
  --repo <owner/repo>                 GitHub repo for releases (default: MasterYip/ARK-Studio)
  --bin-dir <dir>                     Install directory for ark-server (default: ~/.local/bin)
  --binary <path>                     Use an existing local ark-server binary instead of downloading
  --from-source <repo-dir>            Build ark-server from a local checkout (requires Go)
  --no-start                          Write config & systemd units without starting services
  --dry-run                           Print planned actions without changing files
  -h, --help                          Show this help

Server options (--mode server | both):
  --instance <name>                   systemd instance name (default: main)
  --root <dir>                        Projects root directory (default: ~/ark/projects)
  --private-dir <dir>                 Private credentials directory (default: ~/ark/private)
  --host <addr>                       Listen host (default: 127.0.0.1)
  --port <port>                       Listen port (default: 8890)
  --public-url <url>                  External HTTPS URL behind reverse proxy (optional)
  --auth-user <name>                  Initial admin username (default: admin)
  --auth-password <pass>              Initial admin password (auto-generated if omitted)
  --no-trust-proxy                    Set trust_proxy=false in server config

Worker options (--mode worker | both):
  --worker-server <url>               ARK server URL to connect to (default: $ARK_URL or --public-url)
  --worker-token <arka_...>           Personal ARK agent token (default: $ARK_TOKEN)
  --worker-dir <path>                 Local workspace directory to expose (repeatable; default: $PWD)
  --worker-name <name>                Display name / systemd instance prefix (default: hostname)
  --worker-read-only                  Mirror local files without applying server edits back
  --worker-no-exec                    Disable remote non-blocking command execution
  --worker-insecure                   Skip TLS verification (self-signed staging servers only)
  --worker-sync-ms <ms>               Delta sync poll interval in ms (default: 250)
EOF
}

log()  { printf '[ark-install] %s\n' "$*"; }
warn() { printf '[ark-install] WARN: %s\n' "$*" >&2; }
die()  { printf '[ark-install] ERROR: %s\n' "$*" >&2; exit 1; }

run_cmd() {
  if [ "$DRY_RUN" = "true" ]; then
    printf '[dry-run] %s\n' "$*"
  else
    "$@"
  fi
}

json_escape() {
  printf '%s' "$1" | sed -e 's/\\/\\\\/g' -e 's/"/\\"/g'
}

slugify() {
  printf '%s' "$1" | tr '[:upper:]' '[:lower:]' | sed -E 's/[^a-z0-9._-]+/-/g; s/^-+//; s/-+$//'
}

while [ $# -gt 0 ]; do
  case "$1" in
    --mode)               MODE="$2"; shift 2 ;;
    --version)            VERSION="$2"; shift 2 ;;
    --repo)               REPO="$2"; shift 2 ;;
    --bin-dir)            BIN_DIR="$2"; shift 2 ;;
    --binary)             LOCAL_BINARY="$2"; shift 2 ;;
    --from-source)        FROM_SOURCE="$2"; shift 2 ;;
    --instance)           SERVER_INSTANCE="$2"; shift 2 ;;
    --root)               SERVER_ROOT="$2"; shift 2 ;;
    --private-dir)        SERVER_PRIVATE="$2"; shift 2 ;;
    --host)               SERVER_HOST="$2"; shift 2 ;;
    --port)               SERVER_PORT="$2"; shift 2 ;;
    --public-url)         SERVER_PUBLIC_URL="$2"; shift 2 ;;
    --auth-user)          SERVER_AUTH_USER="$2"; shift 2 ;;
    --auth-password)      SERVER_AUTH_PASSWORD="$2"; shift 2 ;;
    --no-trust-proxy)     SERVER_TRUST_PROXY="false"; shift ;;
    --worker-server)      WORKER_SERVER="$2"; shift 2 ;;
    --worker-token)       WORKER_TOKEN="$2"; shift 2 ;;
    --worker-dir)         WORKER_DIRS+=("$2"); shift 2 ;;
    --worker-name)        WORKER_NAME="$2"; shift 2 ;;
    --worker-read-only)   WORKER_READ_ONLY="true"; shift ;;
    --worker-no-exec)     WORKER_NO_EXEC="true"; shift ;;
    --worker-insecure)    WORKER_INSECURE="true"; shift ;;
    --worker-sync-ms)     WORKER_SYNC_MS="$2"; shift 2 ;;
    --no-start)           NO_START="true"; shift ;;
    --dry-run)            DRY_RUN="true"; shift ;;
    -h|--help)            usage; exit 0 ;;
    *)                    die "Unknown option: $1 (use --help for usage)" ;;
  esac
done

case "$MODE" in
  binary|server|worker|both) ;;
  *) die "Invalid --mode '$MODE' (expected: binary, server, worker, both)" ;;
esac

detect_platform() {
  local uos uarch
  uos="$(uname -s | tr '[:upper:]' '[:lower:]')"
  uarch="$(uname -m)"
  case "$uos" in
    linux)  OS="linux" ;;
    darwin) OS="darwin" ;;
    *)      die "Unsupported OS: $uos (use Windows zip from GitHub Releases)" ;;
  esac
  case "$uarch" in
    x86_64|amd64)  ARCH="amd64" ;;
    aarch64|arm64) ARCH="arm64" ;;
    *)             die "Unsupported architecture: $uarch" ;;
  esac
}

resolve_version() {
  if [ "$VERSION" != "latest" ]; then
    TAG="$VERSION"
    case "$TAG" in v*) ;; *) TAG="v$TAG" ;; esac
    VER="${TAG#v}"
    return
  fi
  if [ "$DRY_RUN" = "true" ]; then
    TAG="v2.1.15"
    VER="2.1.15"
    return
  fi
  command -v curl >/dev/null 2>&1 || die "curl is required to download releases"
  local api="https://api.github.com/repos/${REPO}/releases/latest"
  TAG="$(curl -fsSL "$api" | sed -n 's/.*"tag_name"[[:space:]]*:[[:space:]]*"\([^"]*\)".*/\1/p' | head -n1)"
  [ -n "$TAG" ] || die "Could not resolve latest release tag from $api (pass --version vX.Y.Z or --binary <path>)"
  VER="${TAG#v}"
}

install_binary() {
  detect_platform
  run_cmd mkdir -p "$BIN_DIR"
  local target="$BIN_DIR/ark-server"

  if [ -n "$LOCAL_BINARY" ]; then
    [ -f "$LOCAL_BINARY" ] || [ "$DRY_RUN" = "true" ] || die "Local binary not found: $LOCAL_BINARY"
    log "Installing ark-server from local binary: $LOCAL_BINARY -> $target"
    run_cmd install -m 0755 "$LOCAL_BINARY" "$target"
  elif [ -n "$FROM_SOURCE" ]; then
    log "Building ark-server from source: $FROM_SOURCE -> $target"
    if [ "$DRY_RUN" = "true" ]; then
      printf '[dry-run] (cd "%s/ark_studio/server" && go generate ./internal/webui && go build -o "%s" ./cmd/ark-server)\n' "$FROM_SOURCE" "$target"
    else
      command -v go >/dev/null 2>&1 || die "Go toolchain not found on PATH"
      (cd "$FROM_SOURCE/ark_studio/server" && go generate ./internal/webui && go build -o "$target.new" ./cmd/ark-server)
      chmod 0755 "$target.new"
      mv "$target.new" "$target"
    fi
  else
    resolve_version
    local archive="ark-server-${VER}-${OS}-${ARCH}.tar.gz"
    local base_url="https://github.com/${REPO}/releases/download/${TAG}"
    log "Downloading ${archive} (${TAG})..."
    if [ "$DRY_RUN" = "true" ]; then
      printf '[dry-run] curl -fsSL "%s/%s" -o /tmp/%s && verify SHA256SUMS.txt && install -m 0755 ark-server "%s"\n' "$base_url" "$archive" "$archive" "$target"
    else
      local tmpdir
      tmpdir="$(mktemp -d)"
      trap 'rm -rf "$tmpdir"' EXIT
      curl -fsSL "${base_url}/${archive}" -o "${tmpdir}/${archive}"
      if curl -fsSL "${base_url}/SHA256SUMS.txt" -o "${tmpdir}/SHA256SUMS.txt" 2>/dev/null; then
        if command -v sha256sum >/dev/null 2>&1; then
          (cd "$tmpdir" && sha256sum -c SHA256SUMS.txt --ignore-missing)
        elif command -v shasum >/dev/null 2>&1; then
          local expected actual
          expected="$(awk -v f="$archive" '$2 == f || $2 == "*"f {print $1}' "${tmpdir}/SHA256SUMS.txt" | head -n1)"
          actual="$(shasum -a 256 "${tmpdir}/${archive}" | awk '{print $1}')"
          [ -z "$expected" ] || [ "$expected" = "$actual" ] || die "SHA256 mismatch for $archive"
        fi
      else
        warn "SHA256SUMS.txt not available; skipping checksum verification"
      fi
      tar -xzf "${tmpdir}/${archive}" -C "$tmpdir"
      local extracted
      extracted="$(find "$tmpdir" -maxdepth 3 -type f -name ark-server | head -n1)"
      [ -n "$extracted" ] || die "ark-server binary not found inside $archive"
      install -m 0755 "$extracted" "$target.new"
      mv "$target.new" "$target"
      rm -rf "$tmpdir"
      trap - EXIT
    fi
  fi

  # Also expose a convenience symlink for `ark-worker` pointing to a tiny wrapper
  # so users can run either `ark-server worker ...` or `ark-worker ...`.
  local worker_wrap="$BIN_DIR/ark-worker"
  if [ "$DRY_RUN" = "true" ]; then
    printf '[dry-run] write wrapper %s -> exec "%s" worker "$@"\n' "$worker_wrap" "$target"
  else
    cat >"$worker_wrap" <<EOF
#!/usr/bin/env sh
exec "${target}" worker "\$@"
EOF
    chmod 0755 "$worker_wrap"
  fi

  if [ "$DRY_RUN" != "true" ]; then
    log "Installed: $("$target" version 2>/dev/null || echo "$target")"
  fi
  case ":$PATH:" in
    *":$BIN_DIR:"*) ;;
    *) warn "$BIN_DIR is not in PATH. Add: export PATH=\"$BIN_DIR:\$PATH\"" ;;
  esac
}

gen_password() {
  if command -v openssl >/dev/null 2>&1; then
    openssl rand -base64 24 | tr -d '\n'
  elif [ -r /dev/urandom ]; then
    LC_ALL=C tr -dc 'A-Za-z0-9_@#%+-' </dev/urandom | head -c 24
  else
    date +%s%N
  fi
}

setup_server() {
  local cfg="$CONFIG_DIR/${SERVER_INSTANCE}.json"
  local pwfile="$CONFIG_DIR/${SERVER_INSTANCE}.password"
  local generated_pw="false"

  run_cmd mkdir -p "$CONFIG_DIR" "$SERVER_ROOT" "$SERVER_PRIVATE"
  if [ "$DRY_RUN" != "true" ]; then
    chmod 0700 "$CONFIG_DIR" "$SERVER_PRIVATE" 2>/dev/null || true
  fi

  if [ -z "$SERVER_AUTH_PASSWORD" ] && [ ! -f "$pwfile" ]; then
    SERVER_AUTH_PASSWORD="$(gen_password)"
    generated_pw="true"
  fi

  if [ -n "$SERVER_AUTH_PASSWORD" ]; then
    if [ "$DRY_RUN" = "true" ]; then
      printf '[dry-run] write password file %s (mode 0600)\n' "$pwfile"
    else
      (umask 077; printf '%s' "$SERVER_AUTH_PASSWORD" >"$pwfile")
    fi
  fi

  local pub_url="$SERVER_PUBLIC_URL"
  if [ -z "$pub_url" ]; then
    pub_url="http://${SERVER_HOST}:${SERVER_PORT}"
  fi

  if [ "$DRY_RUN" = "true" ]; then
    printf '[dry-run] write server config %s (root=%s, host=%s, port=%s, public_url=%s)\n' \
      "$cfg" "$SERVER_ROOT" "$SERVER_HOST" "$SERVER_PORT" "$pub_url"
  else
    cat >"$cfg" <<EOF
{
  "root": "$(json_escape "$SERVER_ROOT")",
  "private_dir": "$(json_escape "$SERVER_PRIVATE")",
  "host": "$(json_escape "$SERVER_HOST")",
  "port": ${SERVER_PORT},
  "auth_user": "$(json_escape "$SERVER_AUTH_USER")",
  "auth_password_file": "$(json_escape "$pwfile")",
  "public_url": "$(json_escape "$pub_url")",
  "trust_proxy": ${SERVER_TRUST_PROXY}
}
EOF
    chmod 0600 "$cfg"
    log "Wrote server config: $cfg"
  fi

  if [ "$OS" = "linux" ] && command -v systemctl >/dev/null 2>&1; then
    run_cmd mkdir -p "$SYSTEMD_DIR"
    local unit="$SYSTEMD_DIR/ark-server@.service"
    if [ "$DRY_RUN" = "true" ]; then
      printf '[dry-run] write systemd unit %s and enable ark-server@%s.service\n' "$unit" "$SERVER_INSTANCE"
    else
      cat >"$unit" <<EOF
[Unit]
Description=ARK Studio server (%i)
After=network-online.target
Wants=network-online.target
StartLimitIntervalSec=60
StartLimitBurst=5

[Service]
Type=simple
WorkingDirectory=%h
ExecStart=${BIN_DIR}/ark-server serve --config ${CONFIG_DIR}/%i.json
Restart=on-failure
RestartSec=3
TimeoutStopSec=20
KillMode=control-group
UMask=0077

[Install]
WantedBy=default.target
EOF
      if [ "$NO_START" != "true" ]; then
        if systemctl --user daemon-reload >/dev/null 2>&1; then
          systemctl --user enable --now "ark-server@${SERVER_INSTANCE}.service"
          loginctl enable-linger "$USER" >/dev/null 2>&1 || true
          sleep 1
          if curl -fsS "http://${SERVER_HOST}:${SERVER_PORT}/api/health" >/dev/null 2>&1; then
            log "ark-server@${SERVER_INSTANCE}.service is UP at http://${SERVER_HOST}:${SERVER_PORT}/api/health"
          else
            warn "Service started; check logs with: journalctl --user -u ark-server@${SERVER_INSTANCE} -n 30"
          fi
        else
          warn "systemd user session unavailable (e.g. non-login shell). Start manually:"
          printf '  %s/ark-server serve --config %s\n' "$BIN_DIR" "$cfg"
        fi
      fi
    fi
  else
    log "Run server manually: ${BIN_DIR}/ark-server serve --config ${cfg}"
  fi

  if [ "$generated_pw" = "true" ] && [ "$DRY_RUN" != "true" ]; then
    log "Initial admin login: user='${SERVER_AUTH_USER}', password saved in ${pwfile}"
  fi
}

setup_workers() {
  if [ -z "$WORKER_SERVER" ]; then
    if [ -n "$SERVER_PUBLIC_URL" ]; then
      WORKER_SERVER="$SERVER_PUBLIC_URL"
    elif [ "$MODE" = "both" ]; then
      WORKER_SERVER="http://${SERVER_HOST}:${SERVER_PORT}"
    else
      die "--worker-server <https://ark.example.com> (or ARK_URL) is required for --mode $MODE"
    fi
  fi
  if [ -z "$WORKER_TOKEN" ] && [ "$DRY_RUN" != "true" ]; then
    die "--worker-token <arka_...> (or ARK_TOKEN env) is required for --mode $MODE (create one in ARK Settings -> Tokens)"
  fi
  if [ ${#WORKER_DIRS[@]} -eq 0 ]; then
    WORKER_DIRS=("$PWD")
  fi
  local base_name="${WORKER_NAME:-$(hostname -s 2>/dev/null || hostname)}"
  local extra_flags="--sync-ms ${WORKER_SYNC_MS}"
  [ "$WORKER_READ_ONLY" = "true" ] && extra_flags="${extra_flags} --read-only"
  [ "$WORKER_NO_EXEC" = "true" ]   && extra_flags="${extra_flags} --no-exec"
  [ "$WORKER_INSECURE" = "true" ]  && extra_flags="${extra_flags} --insecure"

  run_cmd mkdir -p "$CONFIG_DIR"
  if [ "$OS" = "linux" ] && command -v systemctl >/dev/null 2>&1; then
    run_cmd mkdir -p "$SYSTEMD_DIR"
    local unit="$SYSTEMD_DIR/ark-worker@.service"
    if [ "$DRY_RUN" = "true" ]; then
      printf '[dry-run] write systemd unit %s\n' "$unit"
    else
      cat >"$unit" <<EOF
[Unit]
Description=ARK Studio remote worker (%i)
After=network-online.target
Wants=network-online.target
StartLimitIntervalSec=60
StartLimitBurst=10

[Service]
Type=simple
WorkingDirectory=%h
EnvironmentFile=${CONFIG_DIR}/worker-%i.env
ExecStart=/bin/sh -lc 'exec "${BIN_DIR}/ark-server" worker --server "\$ARK_URL" --dir "\$ARK_WORKER_DIR" --name "\${ARK_WORKER_NAME:-%i}" \${ARK_WORKER_EXTRA_FLAGS:-}'
Restart=always
RestartSec=3
TimeoutStopSec=15
KillMode=control-group
UMask=0077

[Install]
WantedBy=default.target
EOF
    fi
  fi

  local idx=0
  for wdir in "${WORKER_DIRS[@]}"; do
    idx=$((idx + 1))
    local abs_dir="$wdir"
    if [ "$DRY_RUN" != "true" ]; then
      mkdir -p "$wdir"
      abs_dir="$(cd "$wdir" && pwd)"
    fi
    local display_name="$base_name"
    local inst
    if [ ${#WORKER_DIRS[@]} -gt 1 ]; then
      local dir_slug
      dir_slug="$(slugify "$(basename "$abs_dir")")"
      [ -n "$dir_slug" ] || dir_slug="$idx"
      display_name="${base_name}/${dir_slug}"
      inst="$(slugify "${base_name}-${dir_slug}")"
    else
      inst="$(slugify "$base_name")"
    fi
    [ -n "$inst" ] || inst="default"

    local envfile="$CONFIG_DIR/worker-${inst}.env"
    if [ "$DRY_RUN" = "true" ]; then
      printf '[dry-run] write worker env %s (server=%s, dir=%s, name=%s, flags=%s)\n' \
        "$envfile" "$WORKER_SERVER" "$abs_dir" "$display_name" "$extra_flags"
      printf '[dry-run] systemctl --user enable --now ark-worker@%s.service\n' "$inst"
    else
      (
        umask 077
        cat >"$envfile" <<EOF
ARK_URL=${WORKER_SERVER}
ARK_TOKEN=${WORKER_TOKEN}
ARK_WORKER_DIR=${abs_dir}
ARK_WORKER_NAME=${display_name}
ARK_WORKER_EXTRA_FLAGS=${extra_flags}
EOF
      )
      log "Wrote worker env: $envfile (dir=$abs_dir -> $WORKER_SERVER)"
      if [ "$OS" = "linux" ] && command -v systemctl >/dev/null 2>&1 && [ "$NO_START" != "true" ]; then
        if systemctl --user daemon-reload >/dev/null 2>&1; then
          systemctl --user enable --now "ark-worker@${inst}.service"
          loginctl enable-linger "$USER" >/dev/null 2>&1 || true
          log "ark-worker@${inst}.service enabled & started (logs: journalctl --user -u ark-worker@${inst} -f)"
        else
          warn "systemd user session unavailable. Start worker manually:"
          printf '  ARK_TOKEN="<token>" %s/ark-server worker --server "%s" --dir "%s" --name "%s" %s\n' \
            "$BIN_DIR" "$WORKER_SERVER" "$abs_dir" "$display_name" "$extra_flags"
        fi
      else
        log "Start worker manually: ARK_TOKEN='<token>' ${BIN_DIR}/ark-server worker --server '${WORKER_SERVER}' --dir '${abs_dir}' --name '${display_name}' ${extra_flags}"
      fi
    fi
  done
}

install_binary
case "$MODE" in
  server) setup_server ;;
  worker) setup_workers ;;
  both)   setup_server; setup_workers ;;
esac

log "Done! Next steps:"
if [ "$MODE" = "server" ] || [ "$MODE" = "both" ]; then
  printf '  - Server health:  curl -s http://%s:%s/api/health\n' "$SERVER_HOST" "$SERVER_PORT"
  printf '  - Server logs:    journalctl --user -u ark-server@%s -f\n' "$SERVER_INSTANCE"
fi
if [ "$MODE" = "worker" ] || [ "$MODE" = "both" ]; then
  printf '  - Worker status:  systemctl --user list-units "ark-worker@*"\n'
fi
