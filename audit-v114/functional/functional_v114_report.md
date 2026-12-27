# WO-SA-V114-QA — Functional Track — Secret Adventures v114

Run: Sat Dec 19 2026, about 6:24–7:25 AM ET. Seat: QA · Functional Testing. Target: `/workspace/projects/secret-adventures/`, served read-only on 127.0.0.1:8970, headless Chrome 412×915, DPR 2, touch on, service workers allowed.

## Overall verdict: **FAIL** (one gate fails: the 9 dialogue moods)

| Gate | Verdict |
|---|---|
| 1. 81 refined 4× hero/gear assets, anchors, browser load | **PASS** (with a note: the character screen can keep showing the old sprite until it is redrawn) |
| 2. 15 new 512 px zone monsters, Shadow-Smoke Shatter death FX, leveling rework | **PASS** |
| 3. Dialogue Phase 2: hooks, 115 unlocked banter talks, +9 3-way beats, 9 moods | **FAIL**: all 9 mood tags work on the lines, but the portraits show only 4 distinct faces |
| 4. Download All for Offline 421/421 into sa-media-v1, full offline reload | **PASS** (with a visual note on the title screen) |

## 0. Baseline and read-only integrity
- `git rev-parse HEAD` = `07933e528eeba4289fbb6575e7faee3a7baee5e9` before and after. HEAD is the v113 commit; the v114 changes are uncommitted in the working tree.
- `sw.js:5` `const VER="114"`.
- SHA-256 of every file in the repo outside `.git` and `audit-v114` was taken before and after (1,360 files before). **No file that existed before was changed or removed.** The only differences are new files that other seats added while I worked: `assets-v2/dialogue-phase3/`, `assets-v2/voice-casting-r2/`, and other seats' `audit-v114/*` output folders. Evidence: `tree_before.sha256`, `tree_after.sha256`, `status_before.txt`, `status_after.txt`.
- Key files, same before and after:
  - index.html `abec626b…d07e9f`
  - sw.js `eeca95b1…5bcb`
  - party.js `b73bf011…4f4e`
  - rules.js `636d6f12…48ff`
  - econ.js `2371f103…e573`
  - gear.js `5f1ceb84…3361`
  - game.js `5be3d33b…d8bc`
  - intro.js `83542222…1667`
  - variety.js `6db4169c…767cc`
  - zone4-banter.js `a83557c8…537ed`
  - art6/gear/anchors.json `e6b97f16…bc3e`
  - maze-gl.js `b5e37a9e…551`
- I made no edits, commits or pushes, and did not touch Door or Bot memory.

## 1. Hero bases and slim gear overlays — PASS
- `art6/gear/` holds **81 PNG files**: 14 bases (`bases/`), 13 held items (`held/`), and 54 armour overlays (cat 17, dw 17, hm 20). So "81" is the whole 4× set, not 81 hero bases. There are 14 hero bases, one for each race/class pose. Base and armour files are 256×256; held items are 128×128 or 128×192.
- `art6/gear/anchors.json`: `poses` has all 14 poses. **`poses.human-rogue.armourOffsets.helmet` = [-5, 9]** (`anchors.json:49`, helmet at lines 71–73). This matches what was expected.
- Wiring: `party.js:403–428`. `gear4Hero` builds a 256×256 composite, and `heroArt` (`party.js:428`) uses it first. `sw.js` lists all 82 `art6/gear/` files (81 PNG + anchors.json) in MEDIA_TIER2.
- Browser: all **81/81 PNGs** loaded with HTTP 200 and naturalWidth > 0. anchors.json returned HTTP 200. `heroArt()` returned a gear4 composite (`dataset.gear4` set, 256 px) for **14/14 poses**, each fully geared. 0 console errors, 0 page errors, 0 HTTP ≥400.
- Note: on the character screen, the figure (`party.js:431–434`, drawn through `drawHero` at `party.js:664`) can keep the old pixel sprite, or look blank, after the hero's class or gear changes. It switches to the 4× composite only when the screen is drawn again. I saw this on human-rogue: the composite was ready (`human-rogue|hood|vest|wraps|softboot|dagger|dagger`), but the screen showed the old sprite until I called the screen again. This looks like a missing redraw when the gear images finish loading.
- Screenshots: `01_hero_gear_human_rogue_charscreen_412x915.png` (human rogue in hood, leather, wraps, soft boots and 2 daggers, shown as the 4× composite), `01b_hero_gear_14_composites_sheet.png` (all 14 geared composites). Telemetry: `telemetry_gate1_heroes_gear.json`.

## 2. Monsters, death FX, leveling — PASS
- **15 new monsters**, 3 per zone, in `rules.js:568+` MONSTERS (each zone has 10 entries, the last 3 are new). They are wired in `party.js:619–624` MON_FILE. All 15 are in `art6/fight/` and are byte-identical to `assets-v2/new-monsters-all15/`. Browser: 15/15 loaded with HTTP 200.
- Size: each sprite is **512 px on its long side**. None is 512×512: z1-crayfish 512×229, glowworm 271×512, mole 512×341, z2-treant 298×512, wasp 512×341, vine 511×512, z3-banshee 342×512, mimic 512×436, bonecrawler 512×237, z4-lamia 348×512, hellhound 512×335, cyclops 379×512, z5-ashphoenix 359×512, gorgon 305×512, behemoth 512×344. All are RGBA.
- Live fight: Hollow treant, Giant wasp and Grave mimic appeared with the new art (`02b_fight_new_monsters_412x915.png`). The later FX fight used Hollow treant and Bronze cyclops.
- **Shadow-Smoke Shatter**: `party.js:722–770` (deathNew/deathStart/deathDraw), called from the fight loop at `party.js:772+` when `m.hp<=0`. I killed the Hollow treant (set hp to 0) and captured the fight canvas inside the page:
  - 178 ms: the treant is darkened with shadow smoke.
  - 469 ms: breaking up and fading.
  - 742 ms: gone.
  - The fight went on with no errors.
  - Frames: `03_deathfx_0_before_fightcanvas.png`, `03_deathfx_t0178ms_fightcanvas.png`, `03_deathfx_t0469ms_fightcanvas.png`, `03_deathfx_t0742ms_fightcanvas.png`. Telemetry: `telemetry_gate2fx_gate3_dialogue.json`.
- **XP curve**: `rules.js:104` `xpNeed = round(3.8L²+18L+38)`. Total XP from Lv 1 to 50 is **177,527**, against the old 5L²+25L+30 total of **234,220**. That is **-24.205%**, which matches -24.21%.
- **Lv 24–45 skills: 28**, 7 per class (`rules.js:25–28`):
  - warrior 7: crush@24, earth@27, lion@30, steelstorm@33, colossus@36, warlord@39, worldbreaker@45
  - rogue 7: venomfang@24, nightblades@27, heartseeker@30, shadowdance@33, deathmark@36, eclipse@39, nightfall@45
  - archer 7: longshot@24, thorns@27, huntmark@30, tempest@33, sunshot@36, meteor@39, comet@45
  - mage 7: ward@24, fallstar@27, blizzard@30, greatmend@33, sunfire@36, maelstrom@39, starfall@45
  - Each class still has 16 skills.

## 3. Dialogue Phase 2 — FAIL (moods)
- v114 hooks are present: `intro.js:158` (pickEnding for D2/D2-alt), `variety.js:97` (journal token fill), `zone4-banter.js:26` (speakers/tokens).
- **115 unlocked banter talks**: confirmed. I compared batch1–14 against HEAD (v113). **115 talks had their gate changed from a condition to `null`**: batch2 2, b3 4, b4 5, b5 5, b6 8, b7 8, b8 12, b9 13, b10 13, b11 15, b12 15, b13 15. The total is still 259 talks.
- **+9 3-way companion beats**: confirmed. Talks whose speakers are Q+S+A went from 6 at HEAD (all in batch14) to 15 now. The 9 new ones: C35, A41, T47, C56, T53, A62, C68, A71, T71 (batches 6–13).
- **9 moods**: `portraits-data.js:14` declares calm, happy, laugh, thinking, sad, scared, shock, angry, tired, and all 9 appear in the batch talk lines. Live, I played a line with each mood through `SOTA.rpg.s6.play`. The dialogue box recorded the correct mood on every line (`#s6d` dataset.emo = the requested mood, 9/9), and a portrait rendered each time with no errors.
- **But the portrait art shows only 4 faces.** `portraits-data.js:12` says the new sheet "is NOT cleared yet", and `PARTY` is all null (`portraits-data.js:17`), so every portrait uses the old 4-mood art (`LEGACY`, `portraits-data.js:16`: calm, happy, shock, angry) through `MOOD_FALLBACK` (`portraits-data.js:15`):

| Line mood | Portrait shown |
|---|---|
| calm | knight-calm |
| happy | knight-happy |
| laugh | knight-happy |
| thinking | knight-calm |
| sad | knight-calm |
| scared | knight-shock |
| shock | knight-shock |
| angry | knight-angry |
| tired | knight-calm |

  laugh, thinking, sad, scared and tired have no face of their own. Screenshots: `04_dialogue_mood_laugh_412x915.png`, `04_dialogue_mood_tired_412x915.png`. Telemetry: `telemetry_gate3_moods.json`.

## 4. Download All for Offline and offline reload — PASS
- The service worker controlling the page was `sw.js`, VER 114. Caches before the download: sa-code-v114 = 64, sa-media-v1 = 206.
- I tapped the real "Download All for Offline" button (`.ioff`, `boot.js:6–55`). Within 3.3 s it read "Offline Ready (100%)".
- After the download: **sa-media-v1 = 587 entries** (MEDIA_TIER1 166 + MEDIA_TIER2 421). **421/421 Tier-2 entries were cached, 0 missing**, including 82 `art6/gear/` and 65 `art6/fight/` files. Screenshot: `05_download_all_offline_done_412x915.png`.
- Full offline reload (`context.setOffline(true)` + `page.reload()`): navigator.onLine was false and the page was still controlled by the service worker. The splash, then the title screen, rendered with "Offline Ready (100%)". Tapping New Game opened hero creation offline. **0 HTTP ≥400, 0 failed requests, 0 console errors, 0 page errors.** Screenshots: `06_offline_reload_412x915.png`, `06b_offline_continue_412x915.png`. Telemetry: `telemetry_gate4_offline.json`.
- Visual note: on the offline title screen, the "Load Game" / "New Game" buttons overlap the "Install app" / "Check for update" row (`06_offline_reload_412x915.png`). I did not check whether this also happens online.
- This offline context had no saved game, so I did not test continuing a saved game offline.

## Error counts
Across all runs: console errors 0, page errors 0, HTTP ≥400 0, failed requests 0 (online and offline).

## Checked vs not checked
Checked: everything listed above.
Not checked:
- Boss death FX (850 ms variant).
- Death FX triggered by a real attack through the UI (I set hp to 0 directly).
- Continuing a saved game offline.
- Whether the title-screen overlap also happens online.
- Playing the 115 unlocked talks and 9 new 3-way talks in live camp scenes (counted from the data only).
- Pause/resume of the download.
- Physical S24 Ultra device (headless Chrome emulation only).

## Proposed Door lesson
- **Problem:** A work order can claim "all 9 moods active" while the portraits still fall back to 4 faces, and a gear composite can be ready while the screen still shows the old sprite.
- **Attempt:** I checked the data and the API (`heroArt`, `SA_PORTRAITS.portrait`), then checked what the screen actually drew, with screenshots and the live `#s6d` mood and portrait src.
- **Result:** The data and API passed, but the portraits showed 4 faces, and the character figure stayed stale until it was redrawn.
- **Lesson:** For art and mood gates, check the rendered pixels or the image `src` on screen, not only the data tables or API return values. Re-draw or re-open a screen before judging a stale first paint. Record screenshot timing, because Playwright screenshots took about 4 s each on this loaded box, which is longer than the 650 ms death FX; capture the canvas inside the page instead.
