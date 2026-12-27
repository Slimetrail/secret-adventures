# WO-SA-V114-QA — Independent Assurance Gate Rollup (Secret Adventures `v114`)

- **Date / Time (ET):** 2026-12-19 07:24 AM EST (`America/New_York`)
- **Target (read-only):** `/workspace/projects/secret-adventures/` (`v114` working tree vs `v113` `HEAD` `07933e5`)
- **Door context:** `M-606068`, `M-717409`, `M-792464`, `M-926665`, `M-792461`, `M-717407`, `M-792454`, `M-606063`, `t2905u`
- **Verdict:** **HOLD** (`2` surgical SHIP blockers — `D1`, `D2`; all core `v114` features verified working with `0` console/page/404 errors online & full-offline)

## Surgical SHIP Blockers (Fix -> Fast Delta Re-Check -> SHIP)
1. **`D1` — Title Screen Button Overlap & Occluded `"Check for update"` at `412×915` S24 Ultra Portrait (4-seat corroboration + Themis direct visual verification of `01_title_412x915_dpr2.png`):**
   - Adding `"Download All for Offline"` increased the fixed bottom utility bar height without raising the `#ititle` CTA row clearance.
   - `Load Game` (`#ititle-load`, `y=771..823`) overlaps `Install app` (`.iinst`, `y=797..841`) by **`180×26 px`**.
   - `New Game` (`#ititle-new`, `y=771..823`) overlaps and completely occludes `Check for update` (`.iupd`, `y=797..841`) by **`180×26 px`**; tapping `Check for update` center hits `New Game` and opens Character Creation instead.
   - **Fix:** Raise `#ititle` CTA row bottom clearance above the 2-row utility bar (`Install app`/`Check for update` + `Download All for Offline`) so all 5 Title buttons have `0` overlap at `412×915` DPR-2.
2. **`D2` — `art6/gear/anchors.json` in `MEDIA_TIER2` (`sw.js:12`) Instead of Tier-1 (verified directly in `sw.js:12` + Edge Case partial-offline probe):**
   - Opening the Party screen offline after a partial `"Download All"` (`136/421`) fires `party.js:406` fetch for `art6/gear/anchors.json`, producing **`1` `console.error` + `1` `requestfailed` (`net::ERR_FAILED`)**.
   - **Fix:** Move `art6/gear/anchors.json` from `MEDIA_TIER2` to Tier-1 (`CODE_SHELL` or `MEDIA_TIER1`) and update `boot.js` `off.total` (`421 -> 420`) if moved out of `MEDIA_TIER2`.

## CEO Disclosures / Rulings (Confirm or Bundle in Delta)
- **`R1` — Persona 5 9-Mood Portraits (`portraits-data.js:12–17`):** All 9 mood tags (`calm, happy, laugh, thinking, sad, scared, shock, angry, tired`) reach the dialogue DOM, but `portraits-data.js:17` intentionally keeps `PARTY={H:null,Q:null,S:null,A:null}` (`"Mira's new sheet is NOT cleared yet (Eve reviews first)"`), routing 5 moods via `MOOD_FALLBACK` to the 4 legacy `240×240` faces. Confirm this 4-face fallback is expected for `v114`.
- **`R2` — Credits Wording (pre-existing from `v112`/`v113` `07933e5`):** Exact string `"Designed and created by SlimeTrail Productions"` is absent on Title; `index.html:203` (`#isplash`) and `intro.js:101` still read `"SlimeTrail Production"` (singular).
- **`R3` — `t2905u` Guardrail & Legacy Unit Tests:** Puzzles & rooms (`puzzles.js`, `puzzle-ui.js`, `maze-data.js`, `package-rooms.js`, `content-cap.js`, `map.js`, `doors.js`) have **`0`-byte diff** vs `07933e5` (PASS). `18` dialogue/intro files changed as expected for Dialogue Phase 2 (`M-926665`), which also drifted legacy `node --test` assertions (`package_dialogue_test`, `t3335u_phase2`, `t2615u_levelminus`, etc.).
- **Non-blocking polish notes:** (a) On Character Creation (`02a_creation_initial.png`), the tall bottom sticky bar slightly clips the Stamina row before scrolling (scrolls cleanly clear); (b) `party.js:667` `drawHero()` uses `Math.sin(t/570+i)` when `F && !F.over` (defensive guard `i||0` avoids `NaN` if `figure(c)`/`portrait(c)` runs during combat); (c) character screen class/gear switch can show stale sprite until redraw.

## Verified PASS Matrix (`6/6` Seats Run Read-Only)
1. **Security · Build Integrity — PASS:** `sa-code-v114` + `sa-media-v1`, `58/58` `index.html`↔`sw.js` `CODE_SHELL` query-string parity, `166/166` `MEDIA_TIER1`, `421/421` `MEDIA_TIER2`, cold install `25,286,345 B` (`24.11 MiB`) / total `83,866,406 B` (`79.98 MiB`), `0` dangling refs to all `170` deleted files, `66/66` `node --check`, valid CSP, `0` leaks/ads/XSS/save regressions.
2. **QA · Playtest Simulation — FAIL on `D1` only (all other 7 surfaces PASS, visually verified):** `0` console/page/404 errors across `212` requests; 3D Maze `7–20` draw calls / `28,448–113,080` tris; Camp Signpost upright & square (`M-606063`); Combat `4×` heroes + `512 px` Cave crayfish + Shadow-Smoke Shatter hit-stop & Victory; Level-up/Skills, Inventory/Gear, Tavern/Shop all clean.
3. **QA · Functional Testing — PASS on Gates 1, 2, 4; FAIL on Gate 3 (`R1`):** `81/81` `art6/gear/` PNGs HTTP `200`, `14/14` composites, `human-rogue` helmet `[-5, 9]`; `15/15` new monsters HTTP `200`, Shadow-Smoke Shatter canvas frames (`178 ms` smoke -> `469 ms` shatter -> `742 ms` clear), XP curve `-24.205%` (`177,527` vs `234,220`), `28` Lv 24–45 skills; `115` unlocked banter talks + `+9` 3-way beats; `"Download All for Offline"` `421/421` (`587` entries in `sa-media-v1`) + full offline reload `0` errors.
4. **QA · Regression Testing — FAIL on `D1`, `R2`, `R3`:** Puzzles & rooms `0`-byte diff PASS, `58/58` `dialogue-art-data.js` & `50/50` `t2103u-text.js` guards PASS, Camp Signpost closeup PASS, `0` runtime/404 errors.
5. **QA · Compatibility QA — FAIL on `D1` (and Character Creation sticky-bar scroll overlap):** `0%` clipping, `0` broken images, `0` errors across 3D Maze, Dialogue portraits, Combat, Inventory/Gear, Tavern/Shop.
6. **QA · Edge Case and Crash Hunting — FAIL on `D2` (Probes 3 & 4 harness-incomplete):** Legacy `sota-s1-*` purge + `6/6` save keys byte-identical PASS; Download All interrupt/resume `421/421` PASS; full offline reload `0` errors PASS; `human-rogue` `32` helmet + `16` chest real touch swaps PASS.

## Not Checked
- Physical Samsung S24 Ultra hardware (20-min thermal/60 fps sustain), live multi-kill real-UI Victory shatter & camp-save banter skip stress (Edge Case Probes 3 & 4 harness-incomplete), Boss death FX variant, and audio playback.
