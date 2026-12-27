# WO-SA-V114-QA — Compatibility Track: Secret Adventures v114, S24 Ultra portrait (412x915 DPR-2)

**Overall verdict: FAIL**

- Repo: /workspace/projects/secret-adventures/, commit `07933e528eeba4289fbb6575e7faee3a7baee5e9`, sw.js cache `sa-code-v114` (both checked after the run).
- Run: one consolidated pass of `run_v114_compat.py`, 2026-12-19 06:51:29 to 06:55:34 ET. Headless Chrome 157.0.8103.78, mobile + touch emulation, 412x915 at DPR 2. The app was served by a local ThreadingHTTPServer on 127.0.0.1:54297. WebGL2 ran on SwiftShader.
- Read-only check: `git status` is the same as `git_status_before.txt`, and `sha256sum -c files_before.sha256` passes for every repo file. All writes went to this audit folder.
- No second pass was run, per the steering instruction.

## Results by surface

| # | Surface | Screenshot(s) | Shown | Clipped | Overlaps | Broken imgs | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Title | 01_title.png | 5 | 0 | 2 (visual) | 0 | **FAIL** |
| 2 | Intro (character creation + sick-dad story + cave) | 02a_creation_initial, 02b_creation_scrolled, 02d_creation_bottom, 02_intro, 02c_cave_tap_to_begin | 20/20/27/2/1 | 0/0/1*/0/0 | 2/2/0/0/0 | 0 | **FAIL** (creation) |
| 3 | 3D Maze + Camp Signpost | 03a_maze_entrance, 03_maze_camp, 04a_camp_screen | 13/14/8 | 0 | 0 | 0 | PASS |
| 4 | Dialogue (portrait scenes) | 07_tavern_shop.png (Brannoc portrait), 02_intro.png (Dad), 07b_shop.png | 2 | 0 | 0 | 0 | PASS with caveat |
| 5 | Combat | 05_combat.png | 5 | 0 | 0 | 0 | PASS with caveat |
| 6 | Inventory/Gear | 06a_party, 06_inventory_gear | 13/25 | 0 | 0 | 0 | PASS |
| 7 | Tavern/Shop | 07_tavern_shop, 07b_shop | 2/10 | 0 | 0 | 0 | PASS (see title-layer note) |

\* 02d: `input#ccname` is 32.29% clipped at the top. It sits inside the scroll container `div#s4.open.create` and the view was scrolled to the bottom, so this is normal scrolling, not a layout defect.

## Failures

1. **Title: the Load Game / New Game buttons cover Install app / Check for update.** In 01_title.png, "Load Game" overlaps "Install app" and "New Game" overlaps "Check for update", so both lower labels show through. Measured rects: `#ititle-load` at [12.4, 771, 202, 823], `#ititle-new` at [210, 771, 399.6, 823], `.iinst` "Install app" at [22, 797, 202, 841] (hit target is ititle-load), `.iupd` "Check for update" at [210, 797, 390, 841] (hit target is ititle-new). "Download All for Offline" is fine. The script's automated overlap counter reported 0 here because it skipped pairs where one element is the other's hit target. I confirmed the overlap by looking at the screenshot and the rects.
2. **Character creation: the sticky "Confirm hero" bar covers the Stamina -/+ buttons.** In 02a and 02b the Stamina row's minus and plus buttons are partly hidden behind Confirm hero. Measured: `button.s4pm` "-" and "+" each overlap `#ccgo` "Confirm hero" by 480 px² in the box y 741-751. The same buttons are listed as occluded, with the hit target `#ccgo`. Scrolling to the bottom (02d) shows every stat row, so the controls can still be reached by scrolling. Even so, the gate requires 0 overlaps.

## Caveats

- **04_dialogue.png does not show a dialogue.** The tavern-0 dialogue scan found 0 `.da-person` portraits across 14 sampled story lines, so the script fell back to a maze frame with the "Mira joined the party!" toast. The portrait dialogue layout is still covered: 07_tavern_shop.png and 07b_shop.png show the Brannoc portrait, name plate and dialogue box, and 02_intro.png shows the Dad dialogue box. None of those has clipping, overlap or broken images.
- **05_combat.png shows the fight intro** ("Rat, Giant spider appear!") with the four party HP/MP cards. The combat command menu is not on screen in that frame.
- **Layer note:** the Install app / Check for update / Download All for Offline row (`.iapp`) is also in the DOM under the creation screen. On creation it sits below Confirm hero and does not overlap it.
- `occludedInteractive` entries for maze HUD buttons (compass, map, Party, move, slots) on overlay screens are the maze controls hidden behind the full-screen title or UI sheet. That is expected, so they are not counted as defects.

## Runtime errors (whole run)

- Console errors: 0. Page errors: 0. HTTP 4xx/5xx: 0 (212 responses). Failed requests: 0. Canvas2D warnings: 0.
- Other console warnings: 26, all the same "art6/treasure-room.webp was preloaded ... but not used" preload notice. This is not an error.

## Files

01_title.png, 02_intro.png (+02a/02b/02c/02d), 03_maze_camp.png (+03a), 04_dialogue.png, 04a_camp_screen.png, 05_combat.png, 06_inventory_gear.png (+06a), 07_tavern_shop.png (+07b), compat_v114_results.json, run_v114_compat.py, run_v114_compat.log, SHA256SUMS.txt.
