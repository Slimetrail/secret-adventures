# WO-SA2-QA-UPGRADE (Functional Track): Secret Adventures v112 functional verification

Auditor: QA · Functional Testing. Run: Fri 2026-12-18, 23:05–23:07 ET. Mode: read-only on the repo (no edits, no commits, no pushes, no Door, no Bot memory).

## Overall verdict: PASS on the scoped v112 functional checks, with 3 legacy-test anomalies to note

- `verify_live.py`: 128 ok / 0 FAIL, exit 0, `errors=0; PASS`.
- The 4 updated unit tests: 37/37 pass, all exit 0.
- Legacy tests: `t2759u_special_gear_wiring_test.js` fails 1/5, which is the known `VER="110"` pin. It hides a second stale pin behind it (`game.js?v=27`, but the live pin is `v=28`). `t2295u_maze_slots_test.js` fails 2/17: the known full-MP ether assertion, plus one failure that was **not** listed as known. That one is the art-whitelist check at line 96, tripped by 128 changed or untracked image files (37 modified `art6/camp/*.webp`, 38 `assets-v2/camp-relight/*`, 53 `assets-v2/maze-pbr/*`).
- These failures are stale test pins and working-tree art changes. None of them contradicts a scoped functional requirement.

## 0. Read-only integrity

- HEAD before and after: `a136824a9ea6b1f29c3f7c0d829d3bb538f50cc5` (committed 2026-11-20 14:37 ET). The v112 changes are **uncommitted working-tree edits**: `econ.js`, `game.js`, `gear.js`, `index.html`, `party.js`, `rules.js`, `sw.js` and 4 tests are modified, and `maze-gl.js`, `maze-pbr.js`, `assets-v2/`, `game-export/` and `audit-v112/` are untracked. The tree was already dirty before this audit started.
- Target SHA-256, identical before and after (`logs/targets_SHA256_before.txt` / `logs/targets_SHA256_after.txt`):

| file | sha256 |
|---|---|
| rules.js | a6f18cc6a0c4d019aedaf2ca110b99ddcc9623df29c24b5bb42960b949b8e527 |
| econ.js | 2371f10343008bfcb827df266c4db50aea83d2afa72e77fe685068426bdee573 |
| gear.js | 5f1ceb842a2579b78f90507cc13de4d75d4b197612d58768a8de7ffb0fd23361 |
| party.js | f5f3fc9b5e683a0ca2771a622dd33c34a03fcfa755d6606c1dffa7fcb058a759 |
| maze-gl.js | 32354fa799d70ae7c0a9619e1e05e1dc76dc9ace7b1dd5e15d417bb49cf2f330 |
| game.js | 5be3d33bf02d366d446f311d212e9c168fe732d4418cf133c6f119df5b05d8bc |

- The 6 test files and `verify_live.py` also hash the same before and after (`logs/tests_SHA256_*.txt`).
- I hashed every file in the repo (excluding `.git`) before and after. Outside `audit-v112/` the tree is byte-identical.
- `git status --short --untracked-files=all` changed only by new files under `audit-v112/functional/` (mine) and `audit-v112/playtest/` (another seat working at the same time).
- `verify_live.py` does write, but only to `/workspace/scratch/wo-sa2-impl/live/`, where it copies the 3 live files (lines 44–45). It never writes into the repo. Those copies had the same hashes as the repo files before and after my run.

## 1. verify_live.py (log: `verify_live.log`)

I read the script first (153 lines). It runs `tools/sim_core.js` (static + mc) and `tools/room_zone.js`, which only read files. Result: **128 `ok`, 0 `FAIL`, exit 0**. The 128 includes input-hash and integrity checks.

| Scope claim | Observed | Evidence in log |
|---|---|---|
| 0 buy/sell arbitrage | 0 violations across 77 priced items + class gear × 5 zones | "zero-profit buy/sell ... violations=0" |
| 0 craft/cook arbitrage | baseline 15 → live 0 | "craft/cook sell arbitrage: baseline 15 -> live 0 []" |
| 0 dominated skills | baseline 8 → live 0; rank 1→3 drops 0 | "Fix 4 dominated skills ... live 0" |
| 0 Normal/Hard zone-gear Monster Room one-shots | Normal zone+kit = 0 in 10/10 cells; Hard zone gear = 0 in 10/10 cells | acceptance-bands room lines |
| 100% Z1–Z5 zone-gear win rate | 100.0% in 10/10 party zone cells (entry + cap) | MC table |
| ether = 50% MP | mp=0.5, mana alias 0.5, restored 24/48 | "Fix 1 ether ..." |
| salts in all 4 taverns | yes | "Fix 2 salts in basic stock of taverns 1-4" |
| Z1–Z5 gear slot coverage | helmet/gloves/boots/offhand present in every zone pool; R10 slot-gap items z1..z5 defined | slot-coverage + 5 R10 lines |

Notes:
- `verify_live.py` never reads `party.js`, so the "single Mana row in party.js:416" part of that claim is **not** covered by it. I checked it directly (see section 3).
- The Hard one-shot counts for **kit-only** gear are not zero: Z4 entry 15, Z4 cap 42, Z5 entry 72, Z5 cap 79. The scope limits the claim to zone gear, so this is informational only.
- Party **kit** win rates dropped from baseline in several cells (for example Z4 entry 99.4 → 81.9, Z5 cap 95.0 → 89.4). All stay inside the 80–100 band.
- Iron Golem L50 zone: 100.0% win, 4.04 turns. L50 kit: 31.3%.

Independent cross-checks (`logs/crosschecks.log`), run without `verify_live.py`:
- `rules.js:158`: `ether:{n:"Mana potion",...,mana:0.5,mp:0.5,v:10}`.
- `econ.js:65`: `stock(t)` basic = `["ration","potion","ether","salts","tent"]`. Calling `E.stock(0..3)` showed salts in taverns 1–4.
- `sw.js:1`: `const VER="112",CACHE="sota-s1-v"+VER;`.

## 2. Unit tests (`unit_tests.log`, `legacy_tests.log`)

| test | tests | pass | fail | exit |
|---|---|---|---|---|
| shop_trim_t2793u_test.js | 3 | 3 | 0 | 0 |
| t2645u_looks_test.js | 14 | 14 | 0 | 0 |
| t2759u_special_gear_rules_test.js | 9 | 9 | 0 | 0 |
| t2759u_special_gear_party_test.js | 11 | 11 | 0 | 0 |
| **4 updated, total** | **37** | **37** | **0** | |
| legacy t2759u_special_gear_wiring_test.js | 5 | 4 | 1 | 1 |
| legacy t2295u_maze_slots_test.js | 17 | 15 | 2 | 1 |

- The 4 updated tests pin `VER="112"`: `shop_trim_t2793u_test.js:85` and `t2645u_looks_test.js:30`.
- **Wiring legacy failure:** the test is declared at `tests/t2759u_special_gear_wiring_test.js:45`. Line 46 asserts `/^const VER="110",/`, and the actual value is `const VER="112"`. This is the known pin.
  - Because line 46 fails first, lines 47–52 never run. I evaluated them directly:
    - `game.js?v=27` appears **0** times in index.html and **0** times in sw.js. The live pin is `game.js?v=28` in both, so **this assertion would also fail**. It is a second stale pin.
    - gear v1, econ v21, party v50, map v18 and puzzle-ui v23 each appear once in both files. The wait text is present in game.js. story-data.js, art6/seam/tints.json and econ-held-crafts.js are unchanged from 33306be.
- **t2295u legacy failure 1:** the test is declared at `tests/t2295u_maze_slots_test.js:46`. Line 47 asserts `target.mp === maxMp` and got **15 !== 30**. This is the known 100%-MP pin, and 15/30 = 50% matches the new behaviour.
- **t2295u legacy failure 2 (not in the known list):** the test is declared at line 93 and fails at line 96 with "Only approved journal book and t2364u title art may change". The cause is 128 changed or untracked images outside that whitelist: 37 modified `art6/camp/*.webp`, 38 untracked `assets-v2/camp-relight/*` and 53 untracked `assets-v2/maze-pbr/*`. The other assertions in that test (slot grid CSS, font, text-only slot art) come before line 96 and were not the reported failure.

## 3. Direct source spot-checks

- **Single Mana row:** `party.js:416` reads `if(it.mana)o.push(["Mana",...]);if(it.mp&&!it.mana&&it.slot!=="acc")o.push(["Mana",...]);`. I ran the real `itemQuick` from party.js in a vm: ether gives `[["Type","Potion"],["Mana","50% MP"],["Weight","0 kg"],["Sells for","4 gold"]]`, which is **1 Mana row**. `itemDesc("ether")` gives "Use it to feel better: +50% mana" (via `econ.js:102` `useText`).
- **ether is 50% everywhere it is used:**
  - `rules.js:150-154` `useEffect`: `if(it.mp)who.mp=Math.min(mm,who.mp+Math.round(mm*it.mp))`.
  - Live calls for all 4 classes at L1/L10/L25/L50: from 0 MP the result is exactly 50% (warrior 10/20, 19/38, 34/68, 59/118; mage 13/26, 22/44, 37/74, 62/124). From max−1 it caps at max.
  - Combat `R.Fight.act(0,"item","ether",0)` (`rules.js:679`): warrior 0 → 10/20, mage 0 → 13/26.
  - Maze item box `party.js:148` and character-screen Use `party.js:487` both call `R.useEffect`.
  - Stale comments still say "full MP": `rules.js:149` and `party.js:148`. The code does 50%. This is cosmetic.
- **pick / zbuf / archDrawn** live in **game.js**, not maze-gl.js:
  - Declarations: `pickCol/pickY0/pickY1/pickArch` at `game.js:179`, `ensurePick` at `:180`, `zbuf` at `:185`, `archDrawn` at `:192`.
  - GL path: `game.js:203-218` fills pick arrays and zbuf (`:214`) and counts arches (`:215`). 2D fallback: `:235`, `:233`.
  - Exports on `window.SOTA`: `archDrawn` at `game.js:327`, `pick` and `zbuf` at `:330`.
  - Tap hit-testing uses them at `game.js:323`.
  - maze-gl.js exports `root.SOTA_GL={init,render,resize,dispose,isActive,stats,paintedStatus,paintedReady}` (`maze-gl.js:915`). It is loaded from `index.html` as `maze-gl.js?v=2` after `maze-pbr.js?v=2`. game.js calls `SOTA_GL.init` at `game.js:183`, `resize` at `:187` and `render` at `:217`. `maze-gl.js:746` says it matches the game.js perspective "for crisp picking alignment".
  - `git diff HEAD -- game.js` shows the GL branch was added and the old hooks were kept; `glStats` was added at `:337`.
- **Compass / map HUD:**
  - `#cmp` is at `index.html:205`, `#map` at `index.html:210`.
  - `cmpEl` is at `game.js:296`, `loadCompass` at `:300-305`, `updCompass` at `:306-307`, `updHud` calls `updCompass` at `:291`.
  - `SOTA.compass` is exported at `game.js:337`.
  - `SOTA.mapOpen`, `SOTA.onStep` and `SOTA.resetMapLayer` are at `map.js:194`; `SOTA.map` is at `map.js:195`.
  - `mapOpen` guards are at `game.js:147` and `:285`.
  - None of these lines appears in the game.js diff against HEAD.
- **Version consistency:** `sw.js:1` is `VER="112"` (HEAD had 110). The index.html and sw.js pins agree: game v28, party v50, rules v30, econ v21, gear v1, maze-gl v2, maze-pbr v2, map v18.

## Checked vs not checked

Checked:
- git HEAD and status before and after; SHA-256 of the 6 targets and 6 tests.
- The verify_live.py source and its run.
- The 4 updated tests and the 2 legacy tests.
- ether in the definition, useEffect, combat, maze slot and character Use paths, itemQuick and itemDesc.
- salts stock.
- pick/zbuf/archDrawn and compass/map hooks by reading the source.
- VER and script pins.

Not checked:
- Browser or phone (S24 Ultra) rendering. There was no live WebGL run, so GL-path picking and compass behaviour were checked in source only.
- The full test suite. I ran `t2342u_camp_craft_test.js` once as a side check: 28/28 fail with `TypeError: S.setMazeSlots is not a function`. That looks like a harness/setup problem, and I did not investigate it (`logs/extra_t2342u_camp_craft_test.log`).
- Other tests that mention ether.
- Balance beyond what verify_live covers.

## Proposed Door lesson

- **Problem:** Legacy tests can fail for more reasons than the "known" list says, and an early assertion can hide later stale pins.
- **Attempt:** I ran both legacy tests in full and evaluated the assertions that never ran, one by one.
- **Result:** The wiring test hides a second stale pin (`game.js?v=27` vs live v28). t2295u has an unlisted second failure from the art whitelist, caused by working-tree camp/PBR art.
- **Lesson:** When a legacy test is "known failing", list every failing test case and check the assertions after the first failure before calling the rest clean. Also record whether the target version is committed: v112 here is uncommitted working-tree state on HEAD a136824.
