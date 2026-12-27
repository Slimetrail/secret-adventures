# WO-SA-V114-QA: Edge Case & Crash Hunting, Secret Adventures v114

**Overall verdict: FAIL (incomplete).** Probe 1 passes with one offline finding, Probe 2 passes, Probe 3 is inconclusive, and Probe 4 was not checked.

| Probe | Verdict |
|---|---|
| 1. Split-cache SW, legacy cleanup, Download All interrupt/resume, offline reload | PASS with finding |
| 2. Rapid gear/helmet swaps (human-rogue) | PASS |
| 3. Rapid / multi-kill Shadow-Smoke Shatter | INCONCLUSIVE |
| 4. Dialogue Phase 2 banter skips/unlocks | NOT CHECKED |

## Setup
- Target: `/workspace/projects/secret-adventures/`, served from the repo root (`index.html` and `sw.js` are at the root). Git: branch `main`, HEAD `07933e528eeba4289fbb6575e7faee3a7baee5e9`. The HEAD commit message says v113, but the uncommitted working tree is the v114 candidate (`sw.js:1`, `VER="114"`). The tree was already dirty before this run (676 status lines).
- Browser: Playwright with headless Google Chrome 157, 412x915, DPR 2, SwiftShader.
- Server: my own threaded Python server on 127.0.0.1:51775, PID 2424165. An earlier single-threaded `http.server` (PID 2395787) stalled under load, so I stopped that PID and replaced it.
- Read-only: no repo source edits, no git writes, no pushes, Door not touched.

## Totals across all probes
- Uncaught exceptions (`pageerror`): **0**
- `console.error`: **1**. This was `Failed to load resource: net::ERR_FAILED` for `art6/gear/anchors.json`, during the partial-download offline reload when the party screen was opened.
- Crashes: **0**
- HTTP 404 / other HTTP >= 400: **0** (the seed page's `favicon.ico` 404 came from my own harness and is excluded)
- `requestfailed`: **1**, the same `anchors.json` offline miss
- Corrupt saves: **0**

## Probe 1: SW split cache (PASS with finding)
- **Legacy cleanup and save integrity.** Before the v114 SW registered, I seeded `sota-s1-v99`, `sota-s1-media`, `sota-s1-code-v113` and `sa-code-v113`, plus the zone-4 save fixture (6 localStorage keys). After activation the SW was `activated` and controlling the page. Caches were `sa-code-v114` (64 entries) and `sa-media-v1` (216). All legacy `sota-s1-*` caches and `sa-code-v113` were purged. Legacy media was migrated (`camp-eating.webp` and `menu.mp3` are in `sa-media-v1`; `index.html` was not copied, as intended). All 6 save keys were byte-identical. Refs: `sw.js:40-55`, `sw.js:57-82`.
- **Interrupt.** Media responses were delayed 0.25 s each. Download All was started through `window.SOTA_OFFLINE.start()` (`boot.js:94`). At 42/421 the context went offline. Within about 0.8 s the status became `downloading:false, paused:true, error:"Failed to fetch"`, and the label read "Offline paused (69/421) — retry online". The page stayed responsive: a turn input changed facing 0 to 1. Refs: `sw.js:272-276`, `sw.js:287`, `boot.js:13`.
- **Resume.** After going back online, the status was 70/421 paused. Download All was re-triggered and finished at 421/421, `done:true`. `sa-media-v1` held 587 entries (166 Tier-1 + 421 Tier-2).
- **Partial offline reload (136/421, 32%).** The title loaded offline under the SW controller. Continue entered the game at zone 4, cell 46,47, with party Tess/Mira/Sorrel. Turning and stepping offline worked, and the party screen opened. There were 0 broken images.
  - **Finding:** opening the party screen logged one console error and one failed request for `art6/gear/anchors.json`. That file is Tier-2 media (`sw.js:12`) fetched by `party.js:406`, and it was not cached yet after the partial download. The portraits still rendered, so the fallback worked, but the failure is logged as an error.
- **Full offline reload (421/421).** The title loaded and showed "Offline Ready (100%)". Continue entered the game, walking worked, and the party screen opened. There were 0 console errors, 0 failed requests and 0 broken images.
- **Saves.** `sota.party`, its slots, `sota.rooms` and `sota.items` were byte-identical. `sota.stage1.save` changed only in position, facing and trail (x 46→47, f 0→1, trail "1"), because the probe moved while offline. All saves were valid JSON, so this is not corruption.
- Harness note: in sessions C/D the Continue tap hit a hidden duplicate "Continue" button, so `p1_C_*_ingame.png` and `p1_D_*ingame/after_walk.png` show the title screen. The `p1b_*` shots show the offline game.

## Probe 2: gear/helmet swaps on human-rogue (PASS)
- Hero: RogueQA, human rogue. I made 32 touch helmet swaps across 8 helmets/hoods, plus 16 chest swaps, with 48 compare-confirms.
- The equipped helmet matched the requested one every time (0 mismatches, 0 missing options). At most 1 figure canvas existed at a time, so there were no duplicate figures, and the figure was never missing.
- Screenshots show the helmet or hood sitting on the head with no detached or missing piece. Refs: `party.js:419`, anchors `art6/gear/anchors.json:49-75` (head [22,19], helmet offset [-5,9]).
- A burst of 24 synthetic PointerEvents did not change the helmet (it stayed `w_helm`). Real touch swaps did change it, so I treat this as a harness limitation.
- 0 errors, 0 404s, save JSON valid. NaN/Inf was not read directly; this is a visual check only.

## Probe 3: death FX (INCONCLUSIVE)
- I ran 8 multi-kill rounds (3, 5, 6, 4, 5, 3, 6 and 5 monsters), setting every monster's hp to 0 in one JS turn, plus 6 sequential kills done the same way.
- The monsters were gone after the FX window, and there were 0 errors. Heap went from 113 MB to 103 MB, and there were 2 canvases.
- The shatter itself was not captured mid-animation. Because hp was poked directly, `Fight.check` (`rules.js:739`) never ran, so `over` stayed null and the fight stayed open in all rounds. Responsiveness after a multi-kill was therefore not shown.
- One real UI attack kill reached Victory and closed cleanly, and turning worked afterwards.
- Refs: `party.js:722-769`, `party.js:775-780`. A follow-up using real resolution (probe 3b) was stopped unfinished and is not counted.

## Probe 4: banter (NOT CHECKED)
- I loaded the zone-4 save at Camp 26 and went camp → Save → slot picker, for 8 rounds. I repeated it with tents added, for 10 rounds.
- Banter opened **0** times. The picker stayed on `save-picker` and the slot was never committed, so `H.camp` (`story.js:125`, called from `party.js:53`) never ran. I suspect a harness problem and have not established a game bug.
- Camp open/return churn, reload and turn input all worked. There were 0 errors and saves stayed valid JSON.
- Banter skip spam, unlocks and unlock persistence were **not exercised**.

## Repo integrity
- HEAD is unchanged (`main` / `07933e52`).
- All 1360 files present before the run are byte-identical afterwards (sha256).
- The only additions outside this output folder are `assets-v2/dialogue-phase3/` and `assets-v2/voice-casting-r2/`, created by other agents at 07:11 ET.

## Not checked
- Probe 4 banter skips, advances and unlock persistence.
- Probe 3: shatter mid-animation frames, particle/NaN instrumentation, boss death FX, and responsiveness after a real multi-kill resolution.
- Probe 2: direct NaN/Inf transform read.
- Download All through a tap on the visible button, and tap-to-pause.
- Real S24 device.

## Suggested Door lesson
- Offline and partial-download checks should open the party/gear screen, because `anchors.json` is Tier-2 and is only fetched there.
- Drive kills through real combat commands. Poking `hp` skips `Fight.check`, so the fight never resolves.
- Camp save needs tents, and the save-slot buttons listen for `click`. Verify the slot is committed before expecting camp banter.
- The title screen has a hidden duplicate "Continue" button, so tap the visible one.
- Use a threaded local server; the single-threaded `http.server` stalled under load.
