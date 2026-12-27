# Secret Adventures `v114` (`WO-SA-V114-QA`) — Security · Build Integrity Report

- **Verdict:** **PASS (with 1 pre-existing credits-wording finding noted below)**
- **Target (read-only):** `/workspace/projects/secret-adventures/` (`v114` worktree vs `v113` `HEAD` `07933e5`)
- **Date:** 2026-12-19 (America/New_York)
- **Door context cited:** `M-606068`, `M-717409`, `M-792464`, `M-926665`, `M-792454`
- **Artifacts written:**
  - `/workspace/projects/secret-adventures/audit-v114/security-build/SHA256SUMS.txt` (`651` runtime files, `63,849 B`, SHA-256 `272c7820f3ecc92bd3aa933760864c8d92bfb159cd1b5e64dc20a00356eacef8`)
  - `/workspace/projects/secret-adventures/audit-v114/security-build/security_v114_report.md`

---

## 1. Option 2 Compression, 3-Tier Split-Cache SW & Parity

- **Split-cache configuration (`sw.js:5-8`):**
  - `VER = "114"`, `CODE_CACHE = "sa-code-v114"`, `MEDIA_CACHE = "sa-media-v1"`.
  - Tier-1 install caches code into `sa-code-v114` and starter media into persistent `sa-media-v1`; `activate` migrates legacy `sota-s1-*` cached media into `sa-media-v1` and deletes old caches without touching save storage; `fetch` serves Range-safe audio (`serveRangeFromCached`) and lazy-caches media into `sa-media-v1`.
- **`index.html` <-> `sw.js` `CODE_SHELL` query-string parity:**
  - **`58 / 58` exact match** across all `.js`/`.css` refs with `?v=` query strings (`0` missing from `CODE_SHELL`, `0` stale in `CODE_SHELL`, `0` duplicates).
  - `CODE_SHELL` total: `64` entries (`"./"` + `63` unique files on disk, `1,357,913 B`, `0` missing, `0` duplicates).
- **`MEDIA_TIER1` parity:**
  - `166 / 166` unique files on disk (`23,928,432 B`, `0` missing, `0` duplicates, `0` overlap with `CODE_SHELL` or `MEDIA_TIER2`).
- **`Download All` (`MEDIA_TIER2`) manifest parity:**
  - **`421 / 421` exact match** on disk (`58,546,542 B`, `0` missing, `0` stale, `0` duplicates, `0` overlap with `CODE_SHELL` or `MEDIA_TIER1`).
  - Matches `boot.js` `off.total = 421` (`DOWNLOAD_ALL_OFFLINE` / `CANCEL_DOWNLOAD_ALL` / `GET_OFFLINE_STATUS`).
- **Exact byte sizes:**
  - `CODE_SHELL` (`63` files): `1,357,913 B` (`1.30 MiB`)
  - `MEDIA_TIER1` (`166` files): `23,928,432 B` (`22.82 MiB`)
  - `sw.js` (`1` file): `33,519 B` (`0.03 MiB`)
  - **Cold install (`CODE_SHELL` + `MEDIA_TIER1`, excl. `sw.js`):** `229` files, **`25,286,345 B` (`24.11 MiB`)** (`230` files / **`25,319,864 B` (`24.15 MiB`)** incl. `sw.js`).
  - **Tier-2/3 `Download All` (`MEDIA_TIER2`):** `421` files, **`58,546,542 B` (`55.83 MiB`)**.
  - **Total runtime (`CODE_SHELL` + `MEDIA_TIER1` + `MEDIA_TIER2` + `sw.js`):** **`651` unique files, `83,866,406 B` (`79.98 MiB`)**.
- **Dangling runtime references to deleted/pruned files:**
  - Worktree has `170` deleted tracked files vs `07933e5` (`88` `art-intro/`, `81` `art6/`, `1` `music/` — covering the `89` pruned files plus converted/replaced assets).
  - Exact-path scan across all runtime HTML/JS/CSS/JSON files: **`0` dangling runtime references**.
  - Unique-basename check flagged `9` substring hits, all verified false positives (`art6/gear/anchors.json:696` doc comment mentioning `held-bow-32x48.png`; `intro-art-data.js` and `sw.js` matching `dad-*.webp` as substrings of valid `moods/z2/l*-dad-*.webp` paths).
- **`node --check` syntax verification:**
  - **`66 / 66` passed (`0` failed)** across all `34` modified JS files (including `sw.js`, `boot.js`, `intro.js`, `maze-gl.js`, `party.js`, `rules.js`, talks/data/test files) and all runtime JS files.

---

## 2. CSP, Update Button, Credits & Security / Regression Checks

- **CSP (`index.html:3`):**
  - `default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; connect-src 'self'`
  - Valid `<meta>` CSP (`script-src 'self'` with no `'unsafe-inline'`, no `frame-ancestors`, no external origins).
- **Visible Update button:**
  - `"Check for update"` button in `intro.js:19` (`LAB.idle = "Check for update"`), plus `#updb` (`"New version ready - tap to restart"`, `index.html:217`) wired in `boot.js` (`sw.register("sw.js", {updateViaCache: "none"})`).
- **Credits (pre-existing finding — carried forward from `v112`/`v113` `HEAD` `07933e5`):**
  - Exact string `"Designed and created by SlimeTrail Productions"` is **not present** in `index.html` or `intro.js`.
  - Pre-existing text still reads `"Music: SlimeTrail Production"`, `"Art: SlimeTrail Production"`, `"Game Design: SlimeTrail Production"` (`intro.js:101`) and `aria-label="SlimeTrail Production. Tap to start"` / `alt="SlimeTrail Production"` (`index.html:203`). Flagged for Themis/Game Builder to decide whether to normalize to `"Designed and created by SlimeTrail Productions"` before publish or keep as pre-existing.
- **Leaks, debug/cheat hooks, ads/trackers, external URLs:**
  - `0` leaked secrets/keys/passwords, `0` ads/trackers, `0` external `http(s)://` URLs, `0` `eval`/`new Function`/`document.write` across all runtime files.
  - `0` newly introduced debug/cheat hooks (the `3` `window.__*` identifiers — `boot.js:97` `__sotaLock`, `game.js:188` `__SOTA_PIX`, `party.js:791` `__S4_MAGIC_HOLD` — are pre-existing in `07933e5`).
- **XSS & save-parsing regression check (`git diff 07933e5` on `index.html`, `boot.js`, `intro.js`, `maze-gl.js`, `party.js`, `rules.js`, `sw.js`):**
  - `0` new `innerHTML`/`outerHTML`/`insertAdjacentHTML` sinks (`boot.js` Download All UI uses `btn.textContent = txt`).
  - `0` unguarded `localStorage` or `JSON.parse` additions (`boot.js` wraps `localStorage.getItem("sota.party")` in `try/catch`; `intro.js` `pickEnding` wraps `s6` access in `try/catch`).

---

## 3. Checked vs. Not Checked

- **Checked (direct read-only inspection on `/workspace/projects/secret-adventures/`):**
  - Full `651`-file runtime SHA-256 inventory and tier byte sizes (`CODE_SHELL`, `MEDIA_TIER1`, `MEDIA_TIER2`, `sw.js`).
  - `58/58` `index.html` <-> `sw.js` `CODE_SHELL` query-string parity, `166/166` `MEDIA_TIER1` parity, `421/421` `MEDIA_TIER2` (`Download All`) parity, and zero cross-tier overlap.
  - Exact-path and basename dangling-reference scans against all `170` deleted tracked files vs `07933e5`.
  - `node --check` on all `66` modified + runtime JS files.
  - `<meta>` CSP, `"Check for update"` / `#updb`, credits wording, static secret/hook/ad/URL/eval scans, and `git diff` XSS/save-parsing review on all modified core JS/HTML files.
- **Not checked (outside this read-only static build-integrity gate):**
  - Live browser / S24 Ultra SW install/migration from `sota-s1-*` to `sa-code-v114` + `sa-media-v1`, live resumable `"Download All for Offline"` pause/resume/cancel flow, Range audio playback, and runtime gameplay/FPS testing.

## 4. What Is New & Why It Beats `v113` (`07933e5`)

- Option 2 compression + 3-tier split-cache (`sa-code-v114` + persistent `sa-media-v1`) drops cold install to `24.11 MiB` (`229` files excl. `sw.js`) and total runtime to `79.98 MiB` (`651` files), preserves `58/58` code query-string parity and `421/421` resumable `Download All` parity with `0` dangling references to deleted assets, `66/66` `node --check` passes, and `0` XSS/save-parsing regressions.
