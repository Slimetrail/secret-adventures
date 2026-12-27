# Secret Adventures (`v112`, `t2905u`) — Guardrail & Packaging Audit (`WO-SA2-QA-UPGRADE`)

- **Date:** 2026-12-18 (ET)
- **Author:** Security · Build Integrity
- **Work Order:** `WO-SA2-QA-UPGRADE` (Security · Build Integrity Track)
- **Door Context (cited by Themis):** `M-606055`, `M-792449`, `M-792445`, `t2905u`
- **Target:** `/workspace/projects/secret-adventures/` (HEAD `a136824`, local working tree `sw.js` `VER="112"`; strictly read-only, zero edits, zero pushes)
- **OVERALL VERDICT:** **PASS** (with 1 non-blocking pre-existing credits note under the `intro.js` hard guardrail, and 1 strict non-runtime staging exclusion list below)

## 1. Hard Guardrails (`git diff HEAD --`) — **PASS (0 bytes diff)**

Verified `0` modifications across all **35** matching guardrail files vs. HEAD `a136824`:
- **Puzzles (2):** `puzzles.js`, `puzzle-ui.js` — `0` diff
- **Rooms / Layouts (4):** `maze-data.js`, `package-rooms.js`, `content-cap.js`, `map.js` — `0` diff
- **Story (8):** `story-data.js`, `story-gates.js`, `story-journal-generator.js`, `story-journal-hold.js`, `story-journal-install.js`, `story-journal-pages.js`, `story-journal-split.js`, `story.js` — `0` diff
- **Dialogue (4):** `dialogue-art-data.js`, `dialogue-art.js`, `dialogue-variants.js`, `dialogue-view.js` — `0` diff
- **Batch talks (14):** `batch1-talks.js` through `batch14-talks.js` — `0` diff
- **Intro & Portraits (3):** `intro-art-data.js`, `intro.js`, `portraits-data.js` — `0` diff

## 2. Runtime Integrity — **PASS**

- **Service Worker (`sw.js`):**
  - `sw.js:1` sets `VER="112"`, `CACHE="sota-s1-v"+VER` (`sota-s1-v112`); `sw.js:5` evicts older `sota-s1-*` caches on `activate`; `sw.js:4` uses all-or-nothing install.
  - `sw.js:2` `SHELL` contains **629** entries (`./` + **628/628** unique existing files; `0` duplicates, `0` missing).
  - Covers `maze-pbr.js`, `maze-gl.js`, **25/25** runtime `assets-v2/maze-pbr/*.webp`, and **37/37** `art6/camp/camp-*.webp` (`13,796,496 B` = `13.80 MB` decimal / `13.16 MiB`).
  - `runtime_SHA256SUMS.txt` (SHA-256 `01f5690391cf9c2c620ea37d43f0d93ef676d042dc0ffa21af1a48caf9638950`) covers all **629** runtime files (`628` precached files + `sw.js`) and verifies **629/629 OK** via `sha256sum -c`.
- **CSP & Offline Compliance:**
  - `index.html:3` has valid `<meta http-equiv="Content-Security-Policy">` (`default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; connect-src 'self'`) — no `frame-ancestors` in `<meta>`.
  - `0` ads, trackers, external CDNs, or new debug/cheat hooks in `git diff HEAD`, `maze-pbr.js`, and `maze-gl.js`.
- **Credits Note (Non-Blocking — Guardrail-Locked):**
  - Exact string `"Designed and created by SlimeTrail Productions"` does not appear in runtime files. Existing credits live in `intro.js:101` (`["Music: SlimeTrail Production","Art: SlimeTrail Production","Game Design: SlimeTrail Production"]`, per `t2393u/t2394u`) and `index.html:203` (`"SlimeTrail Production"`). Because `intro.js` is under the `t2905u` Hard Guardrail (`0` diff), this is logged as a pre-existing baseline note for Game Builder/Themis, not a v112 regression.

## 3. Exact Staging vs. Non-Runtime Exclusion List

### Runtime Files to Stage for `v112` Publish (**71 files**)
- **7 modified root files:** `econ.js`, `game.js`, `gear.js`, `index.html`, `party.js`, `rules.js`, `sw.js`
- **2 new root JS files:** `maze-gl.js`, `maze-pbr.js`
- **37 modified camp assets:** `art6/camp/camp-*.webp` (`13,796,496 B`)
- **25 new PBR assets:** `assets-v2/maze-pbr/*.webp` **except** `door_runes_atlas.webp`

### Non-Runtime Files to EXCLUDE from Publish Commit (**71 untracked files** + `audit-v112/`, plus **4 modified test files**)
1. **`assets-v2/camp-relight/` — 40 untracked files (`15,323,897 B`):** 37 duplicate relit `.webp` copies, `SHA256SUMS.txt`, `manifest_camp_relight.json`, `sa_camp_relight_before_after_contact_sheet.png`.
2. **`assets-v2/maze-pbr/` non-runtime — 30 untracked files (`4,971,805 B` + `80794 B`):**
   - 27 `.png` source/contact-sheet images (all `assets-v2/maze-pbr/*.png`, including `sa_maze_pbr_contact_sheet.png`)
   - `assets-v2/maze-pbr/SHA256SUMS.txt`
   - `assets-v2/maze-pbr/manifest_maze_pbr.json`
   - `assets-v2/maze-pbr/door_runes_atlas.webp` (`80794 B` — unreferenced in runtime JS and not in `sw.js` `SHELL`)
3. **`game-export/t2419u-zone4/page-errors.txt` — 1 untracked file (`33 B`).**
4. **`audit-v112/`** — Assurance audit output folder (exclude completely).
5. **Modified tracked test files (4 files, `44,652 B`):** `tests/shop_trim_t2793u_test.js`, `tests/t2645u_looks_test.js`, `tests/t2759u_special_gear_party_test.js`, `tests/t2759u_special_gear_rules_test.js` (not runtime; commit separately from runtime if needed, never ship to runtime bundle).

## Verified Myself

- Ran `git diff HEAD --` across all 35 guardrail files (`0` bytes diff).
- Parsed `sw.js:2` `SHELL` across all concatenated arrays: verified 629 entries (`./` + 628 unique existing files, `0` missing, `0` duplicates), `maze-pbr.js`, `maze-gl.js`, 25/25 `assets-v2/maze-pbr/*.webp`, and 37/37 `art6/camp/camp-*.webp` (`13,796,496 B`).
- Generated `runtime_SHA256SUMS.txt` (629 files) and verified `sha256sum -c` 629/629 OK.
- Swept `git diff HEAD`, `maze-pbr.js`, and `maze-gl.js` for debug/cheat hooks, external URLs/CDNs, ads, and trackers (`0` hits).
- Verified `index.html:3` CSP, `intro.js:101` credits, and classified every untracked/modified file in `git status --porcelain=v1 -uall`.

## Not Checked

- Live browser or Samsung S24 Ultra runtime execution, WebGL rendering of `maze-gl.js` / `maze-pbr.js`, and airplane-mode offline play.
- Full line-by-line review of unchanged pre-existing JS files from HEAD `a136824`.
- Live hosting target and server-side HTTP headers.

## Door Lesson for Themis

When an upgrade adds a new asset folder (`assets-v2/maze-pbr/`) alongside source PNGs, contact sheets, and an unused `.webp` (`door_runes_atlas.webp`), deriving the publish staging list directly from `sw.js` `SHELL` plus `sw.js` itself prevents accidental staging of `~20.3 MB` of non-runtime scratch/source artifacts.
