# WO-SA2-QA-UPGRADE-DELTA — Secret Adventures (`v112`) Delta Verification Report (`D1` + `F1`)

- **Verdict:** **SHIP**
- **Date:** 2026-12-18 (America/New_York)
- **Target:** `/workspace/projects/secret-adventures/` (`sw.js` `VER="112"`, `maze-gl.js` SHA-256 `6d8c626483458840e80d924a13567eea99b4db1d8d993cb699721f41e4b35260`, `package-story-data.js:4334`, `t2103u-text.js:46`; strictly read-only, zero edits, zero pushes)
- **Door Reference:** `M-913913` (supersedes HOLD `M-913911`; incorporates `M-606061` & `M-926663`)

## Verified Delta Scope (2/2 PASS)
1. **`D1` (`maze-gl.js:615`, `QA · Playtest Simulation` PASS + Direct Visual Inspection by Themis):**
   - Directly inspected `/workspace/projects/secret-adventures/audit-v112/delta/playtest/08_tavern_sign_orientation_sheet_delta.png`: **`6/6` visible tavern hanging sign faces** (`05_arch0_prev`, `05_arch0_next`, `05_arch2_prev`, `05_arch2_next`, `05_arch3_prev`, `05_arch3_next`) render upright and un-mirrored (bracket LEFT, lantern RIGHT, mug handle RIGHT, matching reference `tavern_sign_emblem.webp`).
   - Budget & cleanliness at `915×412` DPR-2 WebGL2: peak **`23` draw calls** (`<= 60`), **`113,622` tris** (`<= 120k`), **`0` console/page/HTTP errors** (`108/108` HTTP `200`, `25/25` `maze-pbr` loaded). `SHA256SUMS.txt` `14/14` OK (`e1f33d1c…`).
2. **`F1` (`package-story-data.js:4334` + `t2103u-text.js:46`, Directly Verified by Themis):**
   - `node --check` PASS on `maze-gl.js`, `package-story-data.js`, and `t2103u-text.js`.
   - Exact 2-line gender-neutral diff verified in both files (`"Leave it there. That one's mine to carry, not yours to figure out."`).
   - Exact `moodFor()` opening-line parity verified across all **`12/12`** lines (`PACKAGE_STORY.rewrite.intro[i].line[2] === T2103U_TEXT.intro[i].text`, patched index `4` exact match, `0` mismatches).
   - `35/35` hard-guardrail files remain `0`-byte diff.

## Exact Runtime Stage List (73 Files)
- Stage strictly the **71** runtime files from `M-913911` (with patched `maze-gl.js` `6d8c6264…`) + `package-story-data.js` + `t2103u-text.js` = **73 runtime files** (`0` leaks; continue excluding the 71 untracked non-runtime files ~`20.3 MB` + `audit-v112/`).

## What Was Not Checked
- Seam 1 (`arch1_prev`, `arch1_next`) sign orientation (above `915×412` frame from adjacent cell), portrait `412×915`, real Samsung S24 Ultra device & 60 fps thermal soak, and non-delta `v112` items already cleared in `M-913911`.
