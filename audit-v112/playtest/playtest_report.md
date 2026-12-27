# WO-SA2-QA-UPGRADE — Secret Adventures v112 (t2905u) — Playtest Simulation report

**Verdict: FAIL** — 1 defect (D1). Everything else in scope passed.
Seat: QA · Playtest Simulation. Run: 2026-12-18 23:13–23:16 ET, headless Chrome, 915×412, DPR-2.
Target read-only: `/workspace/projects/secret-adventures/` served on 127.0.0.1:19420 (server stopped afterwards).
Door context cited by Themis: t2905u, M-606055, M-606051, M-792449, M-792448. I did not open Door or Bot memory (chain rule); nothing from those entries was read directly.

## Defect
**D1 — Tavern hanging sign `tavern_sign_emblem` is mirrored on 2 of the 8 arch faces.**
- Reference asset: wall bracket on the LEFT, lantern hanging on the RIGHT, mug handle on the RIGHT.
- Mirrored (bracket on the RIGHT, lantern on the LEFT, mug handle on the LEFT):
  - `05_arch2_prev_sign_915x412.png` — seam 2, Zone 3 side, cell 51,13 facing S
  - `05_arch3_next_sign_915x412.png` — seam 3, Zone 5 side, cell 45,48 facing E
- Correct (matches the asset): `05_tavern_archway_915x412.png`, `05_arch0_prev_sign_915x412.png`, `05_arch0_next_sign_915x412.png`, `05_arch2_next_sign_915x412.png`, `05_arch3_prev_sign_915x412.png`.
- Not visible: seam 1 faces (`05_arch1_prev_sign_915x412.png`, `05_arch1_next_sign_915x412.png`). From the adjacent cell the sign sits above the top of the 915×412 landscape frame, and the cell one step back faces a wall. Seam 1 orientation is **not checked**.
- Source (read-only): `maze-gl.js` lines 615–616 build both faces of a north–south seam with the same vertex order and the same UVs (`u0` at `a0`), so one of the two viewing directions sees the sign reversed. The comment on line 614 says "checked on screen", but the screen shows otherwise. The east–west branch (lines 643–644) reverses the vertex order on side 1.
- Evidence sheet: `08_tavern_sign_orientation_sheet.png`.

## Observation (not counted as a defect)
**O1 —** At 915×412 landscape, the shipped build shows the portrait-only notice "Turn your phone upright" (`#rotn` computed display = flex; `00_landscape_rotate_notice_asshipped_915x412.png`). To inspect the 3D features at the requested landscape size, the test page hid `#rotn` with an injected style tag. No repo file was changed. Whether a landscape viewport is meant to be playable is a product question for Themis.

## 1. 3D Maze PBR and cardinal features (visual inspection with Read)
| Shot | Result |
|---|---|
| 01_maze_pbr_corridor_915x412.png | PASS. Vaulted PBR stone corridor with depth and warm light; compass button, compass rose and map button present. Canvas backing 1830×824 (CSS 915×412, DPR 2); PNG 1830×824. WebGL2 confirmed (`gl instanceof WebGL2RenderingContext` = true, "WebGL 2.0 ... SwiftShader"). |
| 02_rune_door_closed_915x412.png + 02z2..02z5 | PASS. Closed glowing rune doors for zones 1–5, each with a distinct glowing rune emblem, crisp. Layers door_z1..z5 (15–19) all uploaded. |
| 03_open_door_threshold_915x412.png | PASS. Warm lit room behind the open door, no black void. Threshold region (px 560,120–1120,640): mean luminance 171.5, p5 100.4, min 22.3, pure-black pixels 0.0%, pixels below 16 luminance 0.0%. |
| 04_campfire_hearth_915x412.png | PASS. 3D stone fire-ring hearth with flame, `camp_hearth_stone` layer 20. |
| 05_tavern_archway_915x412.png + seam shots | **FAIL (D1).** Archway with `tavern_timber` and the hanging sign is present and lit, but the sign is mirrored on 2 faces. |

Painted status: state done, 25/25 uploaded, 0 failed, sign texture loaded.

## 2. Budget and runtime
- Draw calls / triangles, 17 maze views. Counted two ways: a hook on `drawElements`/`drawArrays` of WebGL2RenderingContext (peak per frame) and the game's own `SOTA.glStats()`.
- **Peak: 23 draw calls (limit 60), 113,622 triangles (limit 120,000).** PASS.
- Per view (hook draws / hook tris): corridor 17/80,564; door z1 17/80,564; z2 17/113,454; z3 16/113,454; z4 19/80,506; z5 22/113,358; open door 22/113,358; hearth 20/112,576; archways 18–23 / 112,358–113,622.
- Console errors 0, page errors 0, HTTP 4xx/5xx 0, over 110 responses. PASS. Console warnings: 9, all benign (service worker registration blocked by Playwright; unused preload of art6/treasure-room.webp).
- maze-pbr HTTP: **25/25 distinct `assets-v2/maze-pbr/*.webp` returned 200**, matching the 25 uploaded. The directory holds **26** .webp files; the 26th is `door_runes_atlas.webp`, which no .js/.html file references and which was not requested at runtime. The 25 are: door_z1..z5 × {albedo, normal, rme} (15), camp_hearth_stone ×3, tavern_timber ×3, door_open_threshold ×3, tavern_sign_emblem (1).

## 3. Relit camp art
- Pillow check: **37/37** `art6/camp/camp-*.webp` decode as valid WebP; **37/37** non-black/relit. Mean luminance 81.4–81.9, p95 166.5–179.4, max share of pixels below 16 luminance 1.33%. Sizes 870×1152, 841×1218, 840×1259, 1005×1256.
- `06_camp_screen_915x412.png`: PASS. Live camp screen (Camp 2) shows `camp-celebrating-human.webp` (HTTP 200), warm and lit, with Cook/Eat/Rest/Save/Return tabs. In landscape the portrait art is shown pillarboxed between dark side panels.
- HUD: `07_hud_compass_map_check.png` shows the map open with the player marker and N arrow; compass and map buttons visible in 01. PASS.

## Screenshots (all 1830×824 except the evidence sheet)
00_landscape_rotate_notice_asshipped_915x412.png, 01_maze_pbr_corridor_915x412.png, 02_rune_door_closed_915x412.png, 02z2_rune_door_zone2_closed_915x412.png, 02z3_rune_door_zone3_closed_915x412.png, 02z4_rune_door_zone4_closed_915x412.png, 02z5_rune_door_zone5_closed_915x412.png, 03_open_door_threshold_915x412.png, 04_campfire_hearth_915x412.png, 05_tavern_archway_915x412.png, 05_arch{0..3}_{prev,next}_sign_915x412.png, 06_camp_screen_915x412.png, 07_hud_compass_map_check.png, 08_tavern_sign_orientation_sheet.png.

## Checked vs not checked
Checked: all items above, by live run plus visual inspection of every listed PNG; `git status` excluding `audit-v112/` is identical before and after the run (no repo edits). Some `assets-v2/portraits-3d/textures/*.png` files changed during the run; another process wrote them, not this seat.
Not checked: seam 1 sign orientation (not visible at 915×412 landscape); portrait-orientation rendering; real S24 Ultra device; frame rate / 60 fps soak; audio.

## Door lesson (for Themis to log)
A source comment saying a texture orientation was "checked on screen" is not evidence. Two faces of the same quad built with identical vertex order and UVs will mirror one viewing direction. Check every face of every seam against the source asset (bracket side, hanging side) in rendered screenshots before passing an "upright, un-mirrored" requirement.
