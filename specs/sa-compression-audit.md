# Secret Adventures Compression & Streaming Audit (`WO-SA-COMPRESSION-AUDIT`)

- **Date:** 2026-12-19 (America/New_York)
- **Baseline:** `/workspace/projects/secret-adventures/` at `HEAD 07933e5` (`v113`), `970` tracked files = **`311,686,377` B** (**311.69 MB (297.25 MiB)**); `sw.js` `SHELL` = `629` entries = **`305,110,790` B** (**305.11 MB (290.98 MiB)**; `305.145 MB` counting `./` as `index.html`) downloaded up front on first visit.
- **Audit Mode:** 100% read-only on repo (`611/611` art files + `21/21` music files SHA-256 verified untouched). All tests executed in `/workspace/scratch/sa-compress-audit/`.
- **Permanent Standing Team:** `Compression and Streaming` (`Asset Compression`, `Streaming Pipeline`, `Audio Chunking`, `Footprint Budgeting`).
- **Source Reports:**
  - `/workspace/scratch/sa-compress-audit/art_report.md` (`sha256: 17c8f5ae73999ee0e810c3a8e2e4611e6f995d39c6a87666739fe54d9706bdd3`)
  - `/workspace/scratch/sa-compress-audit/streaming_report.md` (`sha256: 3c42484150aae3f3f3fd69ed1cc07f6e92d79bd25f793011e23cfbe44d1bd15f`)
  - `/workspace/scratch/sa-compress-audit/audio_report.md` (`sha256: 34ea31b6185406205543683b65934c6c771749a80684fc79c49d157d7d96f9d2`)
  - `/workspace/scratch/sa-compress-audit/footprint_report.md` (`sha256: e006aec710ed047ae02a3070936124da7724c4110cdf40236a6e1e0b85490984`)
  - Visual quality proof sheet: `/workspace/scratch/sa-compress-audit/art/quality_crops.png` (`sha256: 3aacb9b958513e9840adf4f8d3577c938b49868dfe8310fa5c4124e41c93995b`)

---

## 1. Executive Summary — Combined Before vs. After (Zero Double-Counting)

Every byte below is computed per-file from the exact 970-file `HEAD 07933e5` inventory, 462-file Pillow WebP benchmark, 21-track FFmpeg audio benchmark, and 629-entry `sw.js` `SHELL` partition.

| Package Option | Total Repo Size | Total Repo Savings | First-Load Download (Tier-1 SW, 11 core tracks) | First-Load Download (Tier-1 SW, 2 starter tracks) | First-Load Savings |
|---|---:|---:|---:|---:|---:|
| **Baseline (`HEAD 07933e5` / `v113`)** | **311.69 MB (297.25 MiB)** | — | **305.11 MB (290.98 MiB)** | **305.11 MB (290.98 MiB)** | — |
| **Option 4: Tier-1 SW Streaming Only** (zero re-encode, zero prune) | 311.69 MB (297.25 MiB) | 0.00% | 34.75 MB (33.14 MiB) | 30.81 MB (29.38 MiB) | **-89.90%** |
| **Option 1: Safe Zero-Prune** (WebP `q=90` keep-smaller + MP3 `-V5` + Tier-1 SW, keep all 970 files) | **93.76 MB (89.42 MiB)** | **-69.92%** | **24.56 MB (23.42 MiB)** | **21.82 MB (20.80 MiB)** | **-92.85%** |
| **Option 2: RECOMMENDED** (WebP `q=90` keep-smaller + MP3 `-V5` + Prune 96 dead + 75 unused + Tier-1 SW) | **81.24 MB (77.48 MiB)** | **-73.94%** | **24.56 MB (23.42 MiB)** | **21.82 MB (20.80 MiB)** | **-92.85%** |
| **Option 3: Aggressive** (WebP `q=85` keep-smaller + MP3 `-V5` + Prune 96 dead + 75 unused + Tier-1 SW) | **67.58 MB (64.45 MiB)** | **-78.32%** | **20.97 MB (19.99 MiB)** | **18.22 MB (17.38 MiB)** | **-94.03%** |

### Why Option 2 Is Recommended (Honoring Jeremy's `t2417u` Quality Guardrail)
- **Total repo shrinks by `73.94%` (`311.69 MB` → `81.24 MB` / `297.25 MiB` → `77.48 MiB`)** — saving **`230.45 MB`**.
- **First-load download shrinks by `92.85%` (`305.11 MB` → `21.82 MB` / `290.98 MiB` → `20.80 MiB`)** — saving **`283.30 MB`** on initial PWA install, while preserving full offline play via next-zone background prefetch + a resumable "Download all for offline" button.
- **Zero visual art quality loss:** Original pixel dimensions kept (`0` files downscaled), lossless alpha (`alpha_quality=100`, **`0` MAE / `0` max-diff** across all `240` transparent cutouts), **`>= 40.43 dB` visible PSNR** and **`>= 0.9582` visible SSIM** across all `462/462` WebPs, directly visually verified in `quality_crops.png`.

---

## 2. Pillar 1 — Art Compression (`Asset Compression`, 462/462 WebPs)

- **Root cause of bloat:** **`307/462` WebPs (`255.86 MB`, 86.9% of art bytes)** are encoded as **lossless `VP8L`** (`146` in `art-intro/`, `116` in `art-dialogue/`, `45` in `art6/tavern/`).
- **Keep-smaller rule:** Re-encoding already-lossy `VP8` files at `q=90` grew `64` files (`56` at `q=85`), almost all in `art6/` root and `camp/`. Gating with keep-smaller preserves originals whenever a re-encode is larger.
- **Folder breakdown (exact 462-file corpus, `Pillow 12.3.0`, `method=6, alpha_quality=100`):**

| Folder | Original | Tier A1 (`q=90`, orig dims) | Tier A2 (`q=85`, orig dims) |
|---|---:|---:|---:|
| `art-intro/` (191 WebPs) | 150.40 MB | **30.83 MB** (-79.5%) | 23.76 MB (-84.2%) |
| `art-dialogue/` (134 WebPs) | 110.66 MB | **27.14 MB** (-75.5%) | 20.95 MB (-81.1%) |
| `art6/tavern/` (45 WebPs, all VP8L) | 13.29 MB | **2.45 MB** (-81.6%) | 1.95 MB (-85.3%) |
| `art6/camp/` (37 WebPs, all VP8) | 13.80 MB | **13.46 MB** (-2.5%) | 10.81 MB (-21.6%) |
| `art6/` root + `shop/` (55 WebPs) | 6.12 MB | **5.92 MB** (-3.3%) | 5.68 MB (-7.2%) |
| **Total (462 WebPs)** | **294.27 MB** (`280.63 MiB`) | **79.79 MB** (`76.09 MiB`, **-72.9%**) | **63.15 MB** (`60.23 MiB`, **-78.5%**) |

- **Tier B (Phone-Right-Sized):** `0` files exceed `1920px` (`0 B` saved). Capping the `288` files `> 1440px` to `1440px` saves only `6.91 MB` extra at `q=90` (`72.87 MB` vs `79.79 MB`) — **not recommended** under `t2417u`.
- **Visible Quality Proof:** Composited over white & black (avoiding hidden `alpha=0` RGB noise):
  - Tier A1 (`q=90`): PSNR min `40.43 dB` / p05 `41.16 dB` / mean `44.04 dB`; SSIM min `0.9582` / p05 `0.9714` / mean `0.9862`.
  - Tier A2 (`q=85`): PSNR min `37.31 dB` / p05 `37.87 dB` / mean `41.49 dB`; SSIM min `0.9309` / p05 `0.9576` / mean `0.9766`.
  - Direct visual inspection of 6 worst-case 1:1 256×256 crops (`quality_crops.png`): Original, `q=90`, and `q=85` are visually indistinguishable; zero blocking, banding, or alpha haloing.

---

## 3. Pillar 2 — Service Worker Tiered Streaming (`Streaming Pipeline`, 629 `SHELL` entries)

- **Current state:** `sw.js` precaches all `629` entries (`305.145 MB`) with `cache: "reload"` on every install/bump, wiping and re-downloading ~305 MB on routine code updates.
- **Proposed 3-Tier Cache Architecture:**
  - **Split Caches:** `sa-code-v<VER>` (Tier-1 shell/code) + `sa-media-v1` (persistent media), with one-time migration from `sota-s1-*` so code bumps stop wiping ~305 MB of unchanged media.
  - **Tier 1 (Core Boot Precache):** `224` entries (`34.78 MB` raw → **`24.56 MB`** after WebP `q=90` + MP3 `-V5`, or **`21.82 MB`** with 2 starter music tracks). Adds chosen hero intro pack (`0.37–0.96 MB` raw) on hero selection.
  - **Tier 2 (On-Demand Cache-First + Next-Zone Prefetch):** `312` entries (`198.40 MB` raw) — dialogue art, endings, Z2–Z5 journal/tavern/wall/monster art, Z2–Z5 music.
  - **Tier 3 (Resumable "Download All for Offline"):** User-triggered background fetch with progress bar, preserving full offline play and visible Update button.
  - **Redundancy flagged:** `16` byte-identical file groups inside `SHELL` total `20.75 MB` redundant bytes (e.g., `music/maze_base.mp3` == `maze_zone1.mp3`).

---

## 4. Pillar 3 — Audio Compression & Lazy Streaming (`Audio Chunking`, 21 `music/` tracks)

- **Baseline:** `21` VBR MP3s, 48 kHz stereo, average `94.0 kbps`, `12.073 MB` (`11.513 MiB`). Forcing fixed `112k`/`128k` MP3 or `96k` Opus **inflates** file size.
- **Recommended codec:** **MP3 VBR `-V5`** (`8.627 MB` / `8.228 MiB`, **`-28.54%`**, universal browser/iOS/S24 Ultra playback; fallback `-V4` at `10.154 MB` / `-15.89%` if S24 Ultra listening test flags artifacts). Opus `64k` constrained VBR `.ogg` (`8.346 MB`, `-30.86%`) only saves `2.32` percentage points more while adding iOS fallback complexity.
- **Dead duplicate:** `music/maze_base.mp3` (`342,548 B`) is never played by live code and is byte-identical to `music/maze_zone1.mp3`.
- **Two-tier music precaching:** Blocking install only for `title_intro` + `maze_zone1` (`0.98 MB` at `-V5`, **`-91.87%`** upfront audio reduction) with non-blocking background prefetch for remaining tracks.

---

## 5. Pillar 4 — Repo Footprint & Dead Asset Audit (`Footprint Budgeting`, 970 tracked files)

| Bucket | Files | Bytes | MiB | Decimal MB | % of Repo |
|---|---:|---:|---:|---:|---:|
| **Active Runtime** (`sw.js` `SHELL`, incl. `assets-v2/maze-pbr/` = active) | 629 | 305,129,281 | 290.994 | 305.129 | 97.90% |
| **Unreferenced / Dead Art** (14 `sickdad/scene-*` + 82 `art6/gear/*`) | 96 | 4,694,180 | 4.477 | 4.694 | 1.51% |
| **Non-Runtime Dev/Test/Tools** (`tests/`, `tools/`, docs) | 245 | 1,864,235 | 1.778 | 1.864 | 0.60% |
| **Total (`HEAD 07933e5`)** | **970** | **311,687,696** | **297.249** | **311.688** | **100.00%** |

- **Critical finding — 75 "precached-only" files (`64.94 MB` / `61.93 MiB`, 20.84% of repo):** Downloaded at install via `sw.js` `SHELL`, never loaded by gameplay code: `48` `art-intro/moods/intro/*.webp` (`44.88 MB`), `19` `art-intro/sickdad/` (`backdrop` + `dad-*` + `hero-*`, `18.05 MB`), `7` `art-intro/journal/` (`page.webp` + 6 tab images, `1.67 MB`), and `1` `music/maze_base.mp3` (`0.34 MB`). *(Plus `art-intro/cave/backdrop.webp`, `1.92 MB`, checked by `has()` in `intro.js` but never drawn — flagged for optional review.)*
- **GitHub Pages:** Live site serves `969/970` tracked files (everything except `.gitignore`), including dead art and `tests/`/`tools/`.

---

## 6. Not Checked (Explicitly Disclosed)
- Physical Samsung S24 Ultra decode/load-time & audio listening test (especially looping `-V5` maze tracks).
- Live browser test of the proposed 3-tier `sw.js` prototype, audio `Range` requests, and offline fallback UX.
- `cwebp` CLI comparison (not installed; Pillow 12.3.0 `method=6` used instead).
- Runtime execution confirmation that the 75 precached-only files are never dynamically requested (verified via static + dynamic string-concatenation audit).
