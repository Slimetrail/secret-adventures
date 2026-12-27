# WO-SA2-QA-UPGRADE — Secret Adventures (`v112`, `t2905u`) Assurance Gate Report

- **Verdict:** **HOLD (1 surgical 1-line blocker `D1`)**
- **Date:** 2026-12-18 (America/New_York)
- **Target:** `/workspace/projects/secret-adventures/` (HEAD `a136824` + uncommitted local working tree `sw.js` `VER="112"`; strictly read-only, zero edits, zero pushes)
- **Door Reference:** `M-913911` (prior context: `M-606055`, `M-606051`, `M-792449`, `M-792448`, `M-792445`)

## Seat Matrix (2 PASS / 1 FAIL)

| Seat | Verdict | Key Evidence | Report |
|---|---|---|---|
| `Security · Build Integrity` | **PASS** | `35/35` hard-guardrail files `0`-byte diff; `sw.js` `VER="112"` `628/628` precache parity (`0` missing/dups); `37/37` relit camp WebPs (`13.80 MB`); `25/25` runtime `maze-pbr/*.webp`; `0` ads/trackers/debug hooks; exact 71-file runtime stage list & 71-file (`~20.3 MB`) non-runtime exclusion list | `audit-v112/security-build/security_build_report.md` (`b0aa763b…`) |
| `QA · Functional Testing` | **PASS** | `verify_live.py` `128/128` PASS (`0` arbitrage, `0` dominated skills, `0` Normal/Hard zone-gear Monster Room one-shots, `100%` Z1–Z5 zone-gear win rate, `ITEMS.ether` 50% MP, `salts` in 4 taverns, full Z1–Z5 slot coverage); `37/37` updated unit tests PASS; `party.js:416` single Mana row; `pick()`/`zbuf()`/`archDrawn()`/compass/map HUD hooks intact | `audit-v112/functional/functional_report.md` |
| `QA · Playtest Simulation` | **FAIL (1 Blocker `D1`)** | `23` peak draw calls (`<= 60`), `113,622` peak tris (`<= 120k`), `0` console/page/HTTP errors, `25/25` PBR WebPs HTTP `200`, `37/37` camp WebPs valid/relit, warm lit open-door threshold (`0.0%` pure-black), **BUT `D1`: `tavern_sign_emblem` horizontally mirrored on `3/6` visible N–S arch faces (`maze-gl.js:615–616`)** | `audit-v112/playtest/playtest_report.md` (`SHA256SUMS.txt` `25/25` OK) |

## Sole Blocker (`D1` — Directly Verified in Code & Screenshot)
- **`D1` (`maze-gl.js:615–616`):** Both `side===0` and `side===1` of the N–S tavern hanging sign emit the exact same vertex order `[a0,yB,zo],[a1,yB,zo],[a1,yT,zo],[a0,yT,zo]` with identical `0,1,1,0` UVs (unlike the E–W branch at `maze-gl.js:643–644`, which swaps `a0`/`a1` on `side===1`).
- **Visual proof (`audit-v112/playtest/08_tavern_sign_orientation_sheet.png`, directly inspected by Themis):** Reference `tavern_sign_emblem.webp` has bracket LEFT / lantern RIGHT / mug handle RIGHT. `3/6` visible faces (`05_arch0_next`, `05_arch2_prev`, `05_arch3_next`) render mirrored (bracket RIGHT / lantern LEFT / mug handle LEFT), while `05_arch0_prev`, `05_arch2_next`, and `05_arch3_prev` render upright and un-mirrored.
- **Fix:** Swap `a0`/`a1` vertex order on the mirrored `side` branch at `maze-gl.js:615–616` (1-line fix).

## Exact Build Integrity Stage vs. Exclude List (for Publish Commit)
- **STAGE strictly these 71 runtime files:** 7 modified root files (`econ.js`, `game.js`, `gear.js`, `index.html`, `party.js`, `rules.js`, `sw.js`), 2 new root JS files (`maze-gl.js`, `maze-pbr.js`), 37 modified `art6/camp/camp-*.webp` (`13,796,496 B` = `13.80 MB`), and 25 new `assets-v2/maze-pbr/*.webp` (**excluding** unreferenced `door_runes_atlas.webp`).
- **EXCLUDE these 71 untracked non-runtime files (`~20.3 MB`) + `audit-v112/`:**
  1. `assets-v2/camp-relight/` (`40` files, `15,323,897 B`)
  2. `assets-v2/maze-pbr/` non-runtime (`30` files: `27` `.png` sources/contact sheet + `SHA256SUMS.txt` + `manifest_maze_pbr.json` = `4,971,805 B`, plus unreferenced `assets-v2/maze-pbr/door_runes_atlas.webp`)
  3. `game-export/t2419u-zone4/page-errors.txt` (`33 B`)
  4. `audit-v112/` (Assurance output folder)
- **Modified tracked test files (`4` files, non-runtime):** `tests/shop_trim_t2793u_test.js`, `tests/t2645u_looks_test.js`, `tests/t2759u_special_gear_party_test.js`, `tests/t2759u_special_gear_rules_test.js`.

## Non-Blocking Notes
- **Legacy tests:** `t2759u_special_gear_wiring_test.js` has a hidden second stale pin at `:47` (`game.js?v=27` vs live `game.js?v=28`) behind `:46` (`VER="110"`); `t2295u_maze_slots_test.js` also trips at `:96` (art-whitelist check seeing the 128 new/relit camp & PBR art files) alongside `:47` (`ether` 50% MP).
- **Credits:** Exact string `"Designed and created by SlimeTrail Productions"` is not in runtime files because `intro.js:101` (`"SlimeTrail Production"`) is under the `t2905u` Hard Guardrail.
- **Landscape rotate notice:** At `915×412` landscape, `#rotn` ("Turn your phone upright") displays as shipped; Playtest hid `#rotn` in-page only (zero repo edits) to inspect the 3D scene at `915×412`.

## What Was Not Checked
- Real Samsung S24 Ultra hardware / 60 fps thermal soak / audio / airplane-mode offline play / live hosting HTTP headers.
- Portrait `412×915` rendering and Seam 1 tavern sign orientation (sits above the `915×412` frame from adjacent cell; one step back faces a wall).
- Unchanged legacy test files outside the 6 scoped test files (one spot check of `t2342u_camp_craft_test.js` threw `S.setMazeSlots is not a function`, uninvestigated).
