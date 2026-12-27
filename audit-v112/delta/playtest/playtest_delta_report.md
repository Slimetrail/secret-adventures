# WO-SA2-QA-UPGRADE-DELTA — Secret Adventures v112 D1 Tavern Sign Orientation Delta Gate (Playtest & Visual Track)

**Verdict: PASS — orientation 6/6 upright and un-mirrored.**

- Run: 2026-12-18 23:49–23:52 ET, headless Google Chrome (Playwright), 915×412 CSS, DPR-2 (canvas backing 1830×824), WebGL2 confirmed (WebGL 2.0, SwiftShader). #rotn hidden in the page session only.
- Target: /workspace/projects/secret-adventures/, served read-only on 127.0.0.1:19462. maze-gl.js SHA-256 6d8c626483458840e80d924a13567eea99b4db1d8d993cb699721f41e4b35260 (matches the patched target), checked before and after the run.
- Setup and view poses reused from audit-v112/playtest/run_sa2_v112.py (one cell back from each arch face, facing the arch).
- Chrome and the HTTP server were shut down after the run.

## Orientation (visual inspection of every tile in 08_tavern_sign_orientation_sheet_delta.png)
Expected, per reference assets-v2/maze-pbr/tavern_sign_emblem.webp: wall bracket LEFT, lantern RIGHT, mug handle RIGHT.

| Face | Pose | Bracket | Lantern | Mug handle | Result |
|---|---|---|---|---|---|
| 05_arch0_prev | Zone 1 cell 14,50 facing N | LEFT | RIGHT | RIGHT | upright |
| 05_arch0_next | Zone 2 cell 14,47 facing S | LEFT | RIGHT | RIGHT | upright |
| 05_arch2_prev | Zone 3 cell 51,13 facing S | LEFT | RIGHT | RIGHT | upright (baseline: MIRRORED) |
| 05_arch2_next | Zone 4 cell 51,16 facing N | LEFT | RIGHT | RIGHT | upright |
| 05_arch3_prev | Zone 4 cell 48,48 facing W | LEFT | RIGHT | RIGHT | upright |
| 05_arch3_next | Zone 5 cell 45,48 facing E | LEFT | RIGHT | RIGHT | upright (baseline: MIRRORED) |

Tally: **6/6**. Supplementary check: template match of the reference board+mug crop, normal vs mirrored — all 6 faces match normal best (0.980–0.982) over mirrored (0.819–0.828). This supports, but does not replace, the visual inspection.

## Budget and cleanliness
| View | glStats draws / tris | hook max draws / tris |
|---|---|---|
| arch0 prev | 19 / 112,564 | 19 / 112,564 |
| arch0 next | 18 / 112,358 | 19 / 112,564 |
| arch2 prev | 19 / 112,716 | 19 / 113,500 |
| arch2 next | 18 / 113,512 | 19 / 113,512 |
| arch3 prev | 23 / 113,622 | 23 / 113,622 |
| arch3 next | 22 / 113,452 | 23 / 113,622 |
| (extra) arch1 prev | 16 / 113,476 | 18 / 113,476 |
| (extra) arch1 next | 18 / 113,500 | 18 / 113,500 |

- Max draw calls 23 (limit 60); max triangles 113,622 (limit 120,000). PASS.
- Console errors 0, page errors 0, HTTP 4xx/5xx 0 (server log: 108/108 requests HTTP 200; Playwright responses: 0 bad, 0 failed). maze-pbr assets 25/25 HTTP 200; painted textures state done, 0 failed, sign texture loaded.
- Console warnings only: Playwright service-worker block, and repeated "treasure-room.webp preloaded but not used" notices. Not errors.

## Files
- 05_arch{0,2,3}_{prev,next}_sign_915x412.png — the 6 required faces
- 05_arch1_{prev,next}_sign_915x412.png — extra seam-1 captures
- 08_tavern_sign_orientation_sheet_delta.png — reference + 6 zoomed crops, labelled
- 00_landscape_rotate_notice_asshipped_915x412.png — extra, from the reused setup
- playtest_delta_telemetry.json, run_sa2_v112_delta.py, http_server.log, SHA256SUMS.txt

## Checked vs not checked
Checked: the 6 required sign faces (orientation, visually, each tile); draw calls/tris for all arch views; console/page/HTTP errors; maze-gl.js hash; outputs' checksums.
Not checked: seam 1 faces (05_arch1_prev, 05_arch1_next) — the sign is still not in frame (close wall view), so seam 1 orientation remains unverified; portrait orientation; real S24 Ultra; frame rate; other v112 gate items outside this delta (camp art, rune doors, hearth).
Repo integrity: this seat wrote only into audit-v112/delta/playtest/. Files under assets-v2/portraits-3d/ changed between 23:49 and 23:54 ET during the run; another process wrote them (portrait renders), not this seat.

## Door lesson (for Themis to log)
Problem: v112 D1 — tavern sign mirrored on arch2_prev and arch3_next. Attempt: patch maze-gl.js (SHA 6d8c62...), re-capture the same 6 visible faces from the same poses. Result: 6/6 upright and un-mirrored, budgets and errors clean. Lesson: a delta re-check must re-capture every previously failing face and every previously passing face from identical poses, because a UV flip fix on one branch can flip a face that was correct before; seam 1 is still unseen at 915x412 landscape and needs a different camera pose before it can be signed off.
