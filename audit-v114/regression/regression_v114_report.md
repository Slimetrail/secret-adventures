# WO-SA-V114-QA — Regression Track — Secret Adventures v114 — regression_v114_report.md

- Seat: QA · Regression Testing. Run: Sat 2026-12-19, 06:24–06:44 ET.
- Mode: read-only on the repo. I made no edits, commits or pushes, did not touch Door or Bot memory, and did not edit status/current.md.
- Door context cited by Themis (not opened by me): M-606068, M-717409, M-792464, M-926665, M-606063, t2905u.

## VERDICT: FAIL

Three checks fail:
1. **The exact credits string `"Designed and created by SlimeTrail Productions"` is not present.** It is not in the Title DOM, not in the page HTML, and not visible on the Title screen.
2. **The `"Check for update"` button on the Title screen is covered by the `New Game` button.** A touch tap at the centre of the update button opened "Make your hero", so the update button cannot be tapped on Title.
3. **Unit tests regressed against v113.** 39 of 57 `node:test` files have failures (433/623 pass, 190 fail). Several files fail more tests than on v113, and `t2273u_journal_test.js` went from passing to failing.

What passes:
- Puzzles and rooms are untouched.
- The 58/58 and 50/50 data guards pass.
- The Title screen renders.
- The camp signpost faces the approach correctly.
- There are 0 runtime errors.

## 1. Git baseline and guardrails vs v113 HEAD 07933e5

- `git rev-parse HEAD` = `07933e528eeba4289fbb6575e7faee3a7baee5e9` ("Secret Adventures v113"). The v114 changes are uncommitted working-tree edits.
- `git status --short --untracked-files=all`: 1085 lines (368 M, 170 D, 547 ??). Saved in `git_status_before.txt` and `git_status_after.txt`. Outside `audit-*`, the two are identical.
- `git diff --stat 07933e5`: 538 files changed, 3553 insertions(+), 3006 deletions(-). Full stat is in `git_diff_stat_vs_07933e5.txt`.
- 170 tracked files are deleted in the working tree: art-intro journal/moods/sickdad art, art6/gear, and music/maze_base.mp3.

**Puzzles and rooms (t2905u): PASS.** Each file was compared by blob hash against 07933e5, and `git diff` is empty for all of them:

| file | result |
|---|---|
| puzzles.js | IDENTICAL |
| puzzle-ui.js | IDENTICAL |
| maze-data.js | IDENTICAL |
| package-rooms.js | IDENTICAL |
| content-cap.js | IDENTICAL |
| map.js | IDENTICAL |
| doors.js | IDENTICAL |
| tests/puzzle_swap_test.js | IDENTICAL |
| tests/t2327u_room_deadends_test.js | IDENTICAL |
| tests/t2766u_puzzle_tiers_test.js | IDENTICAL |

**Wider hard-guardrail list** (the 35 files from the v112 security-build report, plus doors.js, so 36): **18/36 IDENTICAL, 18/36 CHANGED.** File-by-file blob hashes are in `guardrail_check_vs_07933e5.txt`.
- Changed: story-data.js (21/21 lines; mood/emotion tags changed), dialogue-variants.js, batch1-talks.js through batch14-talks.js (all 14), intro-art-data.js, and intro.js (the v114 ending-mood lookup fix).
- Also changed: all 134 tracked art-dialogue/*.webp files.
- If t2905u also covers dialogue, as the specs say ("Puzzles, rooms, and dialogue completely untouched"), then **the dialogue guardrail is NOT met**. The dialogue text and mood changes may be approved v114 dialogue work. I could not check that, because I do not open Door. Themis should confirm.

**Zero edits by this run:** `files_before.sha256` and `files_after.sha256` each list 1287 files (tracked plus untracked, excluding audit-*), and they are byte-identical (`cmp`).

## 2. Guards and unit tests

**Data guards** (checked with a read-only Node script in scratch; no test file was modified):
- `dialogue-art-data.js` **58/58**: 58 entries. 47/47 batch1-talks frames match `lineText` exactly. 11/11 dialogue-view sample frames are unchanged from v113, and their text is present in the unchanged dialogue-view.js. v113 gives the same 58/58.
- `t2103u-text.js` **50/50**: 12/12 intro and 38/38 endings mood strings appear verbatim in `package-story-data.js` `rewrite`. v113 gives the same 50/50.

**Existing guard test scripts:**
- `tests/dialogue_art_test.js`: **cannot run (ERROR)**. It stops with ENOENT because the fixture `/workspace/secret-adventures/game-export/t2076u-dialogue-art/manifest.json` is missing. v113 fails the same way.
- `tests/t2103u_test.js`: **FAIL** on its first check, the story-data.js lock. The actual hash is a98f1671…, the expected hash is 222fb309…. v113 fails the same way, and v113's own story-data hash (203470a2…) also differs from the lock, so this failure predates v114.

**All non-browser tests under tests/** (per-file results in `unit_summary_v114.tsv`):
- `node --test` files: 57 files, 623 tests, **433 pass, 190 fail**. 18 files fully pass and 39 have failures.
- Plain `node` scripts: 21. 7 exit 0 (dialogue_view_test, journal_split_test 19/0, balance7, and 4 playtest sims). 13 exit non-zero: alden_swap, batch1–batch9 talks tests, dialogue_art_test, t2103u_test, t2327u_room_deadends_test. `treasure_scene_test.js` was killed at the 300 s timeout (rc 137).
- Non-browser Python: 11 files, all fail. mutations.py–mutations7.py fail with "anchor missing", and t2255u_sickdad, t2262u_camp_art and t2273u_journal_art fail.
- Browser test files (`*browser*`, stage*, run_tests.py, perf*, and similar): 56 files, **not run**.

**Change from v113:** the v113 baseline run was cut short by the parent's stop order, so it covers only part of the suite. Within the covered part:
- More failures on v114: package_dialogue_test 1→14, package_scenes_test 2→8, t3335u_phase2 9→15, t2615u_levelminus 1→4, t2295u_maze_slots 1→3, t2675u_variety 2→4, and +1 each in journal_install, t2255u_intro, t2309u, t2370u_zone3, t2645u_looks, t2667u_zone4_banter and t3335u_shop_talk.
- `t2273u_journal_test.js`: 4/4 pass on v113, 3/4 on v114.
- Fewer failures on v114: t2759u special_gear_party 2→0, t2759u special_gear_rules 1→0, shop_trim 2→1.
- I did not diagnose the causes of the new failures.

## 3. Live browser check

Setup: headless Google Chrome via Playwright, 412×915, device_scale_factor 2, touch and mobile emulation. The repo root was served, because there is no dist/ and `sw.js` is `VER` v114. The server ran on an ephemeral port in a thread inside `unshare -rn` with loopback up. Raw data is in `browser_results.json`.

| check | result | evidence |
|---|---|---|
| Title renders | PASS | `01_title_412x915_dpr2.png`: "SECRET OF THE ADVENTURE" on the stone wall, with Load Game, New Game and Download All for Offline. Visually inspected. |
| Exact credits "Designed and created by SlimeTrail Productions" | **FAIL** | `exactInDOM=false`, `exactInHTML=false`. The only SlimeTrail strings are the splash `aria-label` "SlimeTrail Production. Tap to start" and the logo `alt` "SlimeTrail Production", and the splash is hidden on Title. No credits text is visible on Title. |
| "Check for update" visible and clickable on Title | **FAIL** | The button `button.ink.s4b.small.iupd`, text "Check for update", has rect [210, 797, 180, 44], display block, visibility visible, opacity 1. But `elementFromPoint` at its centre returns `BUTTON#ititle-new` (New Game), so hitIsSelf=false. A touch tap there opened hero creation (`01b_title_after_update_tap_412x915_dpr2.png`). Visually, "Load Game" covers "Install app" and "New Game" covers "Check for update". The button is visible and tappable later, on the hero-creation screen. |
| Camp signpost orientation (M-606063) | PASS | `02_camp_signpost_412x915_dpr2.png`: HUD "Zone 1 cell 15,51 facing N", the camp approach used by the playtest. `maze-gl.js` has a v114 change, WO-SA-CAMP-SIGN-ORIENT. In the crops `02b_camp_signpost_crop.png` and `02c_camp_signpost_closeup.png`, the sign board shows its broad face square to the camera, with wood grain and darker rim strips. It is not edge-on. The wrought-iron lantern glows amber below the board. The board carries no text or arrows, so "readability" applies only to seeing the board face. Visually inspected. |
| Runtime errors | PASS | 109 requests: console errors 0, page errors 0, HTTP ≥400 / 404 0, failed requests 0. |

Screenshots, all visually inspected with Read:
- `/workspace/projects/secret-adventures/audit-v114/regression/01_title_412x915_dpr2.png`
- `/workspace/projects/secret-adventures/audit-v114/regression/01b_title_after_update_tap_412x915_dpr2.png`
- `/workspace/projects/secret-adventures/audit-v114/regression/02_camp_signpost_412x915_dpr2.png`
- `/workspace/projects/secret-adventures/audit-v114/regression/02b_camp_signpost_crop.png`
- `/workspace/projects/secret-adventures/audit-v114/regression/02c_camp_signpost_closeup.png`
- `/workspace/projects/secret-adventures/audit-v114/regression/03_maze_412x915_dpr2.png` (maze reached after New Game, hero creation and the intro; HUD "Zone 1 cell 0,64 facing N")

## Checked vs not checked
Checked:
- HEAD, status and diff stat.
- Blob-level guardrail comparison.
- Before/after SHA-256.
- The 58/58 and 50/50 data guards.
- All non-browser tests under tests/.
- Title, credits, the update button, the camp signpost, and runtime errors in headless Chrome at 412×915 DPR-2.

Not checked:
- The 56 browser test files under tests/.
- The causes of the new unit failures.
- A full v113 baseline for the files after t3338u (the baseline run was cut short).
- Signpost orientation from the E/W/S approaches or at other camps (only camp 1 from the south, facing N).
- Credits on a separate Credits screen (none was opened).
- Real S24 Ultra device, audio, performance.
- Whether the dialogue changes are approved.

## Door lesson (for Themis to log)
On v114 the puzzle and room files are byte-identical to v113, and the 58/58 and 50/50 data guards hold. But 18 of the 36 wider guardrail files changed, including all 14 batch talks and story-data.js, so the dialogue part of t2905u needs a ruling. The Title screen fails two standing requirements: the exact credits string is absent, and New Game covers "Check for update" so it cannot be tapped. The unit suite has more failures than v113. Before claiming a guard passes, check that the guard's own test script can run: dialogue_art_test.js cannot, because its fixture path is missing.
