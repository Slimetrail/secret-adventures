# Secret Adventures `v114` — End-to-End S24 Ultra Portrait Playtest Report (`WO-SA-V114-QA`)

- **Work Order:** `WO-SA-V114-QA` (Playtest Track)
- **Target:** `/workspace/projects/secret-adventures/` (`sw.js` `VER="114"`, read-only — zero repo edits, zero commits, zero pushes)
- **Environment:** Local Python HTTP server (`127.0.0.1`, ephemeral port), single headless Chrome (`/usr/bin/google-chrome`) at **`412×915` DPR-2** (Samsung S24 Ultra portrait, `device_scale_factor=2`, `has_touch=True`, `is_mobile=True`, WebGL2 via ANGLE/SwiftShader)
- **Door Context:** `M-606068`, `M-717409`, `M-792464`, `M-926665`, `M-792461`, `M-717407`, `M-606063`
- **Date:** 2026-12-19 (ET)

---

## Overall Verdict: **FAIL** (1 Blocking Portrait UI Defect: `D1`)

Runtime cleanliness, WebGL2 budgets, 3D Maze + Camp Signpost (`M-606063`), Intro, Dialogue, Combat (`4×` equipped heroes + `512 px` `Cave crayfish` + lethal defeat/victory), Level-up/Skills, Inventory/Gear, and Tavern/Shop all ran with **`0` console errors, `0` page errors, `0` HTTP 4xx/5xx errors across `212` HTTP `200` requests**, **`#rotn` naturally hidden (`display: none`)** across every surface, and **`0` gameplay stalls**.

However, direct visual inspection + DOM bounding-box verification of the **Title Screen (`01_title_412x915.png`)** caught **`D1`**, a blocking portrait UI overlap where the bottom action buttons (`Load Game`, `New Game`) physically collide with `Install app` and `Check for update` (`180×26 px` overlap on each pair), obscuring the `Check for update` label completely and colliding on tap targets.

---

## Key Metrics Summary

| Metric | Result | Gate |
|---|---|---|
| Console errors | **`0`** | `0` (PASS) |
| Page errors | **`0`** | `0` (PASS) |
| HTTP 4xx/5xx (404s) | **`0`** (`212` HTTP `200`) | `0` (PASS) |
| Portrait `#rotn` overlay | **Hidden (`display: none`)** on all 8 surfaces | Hidden (PASS) |
| WebGL2 Canvas Backing | **`824×1830`** (`412×915` CSS @ DPR-2) | Native DPR-2 (PASS) |
| WebGL2 Draw Calls (3D Maze) | **`7–20`** (`7` corridor / `17–20` camp signpost) | `<= 60` (PASS) |
| WebGL2 Triangles (3D Maze) | **`28,448–113,080`** (`28.4k–80.7k` corridor / `80.7k–113.1k` camp) | `<= 120,000` (PASS) |
| New `512 px` Zone Monster | **`art6/fight/z1-crayfish.png`** HTTP `200`, **`512×229 px`** | `>= 512 px` & HTTP 200 (PASS) |
| Gameplay Stalls | **`0`** across all 8 transitions | `0` (PASS) |
| Visual/UI Defects | **`1` blocking (`D1` Title button overlap)** | `0` (**FAIL**) |

---

## Defect Register

### `D1` (Blocking) — Title Screen Button Overlap in `412×915` S24 Ultra Portrait
- **Surface:** Title (`01_title_412x915.png`)
- **Visual Evidence:** `Load Game` (`#ititle-load`) sits directly on top of `Install app` (`.iinst`), and `New Game` (`#ititle-new`) sits directly on top of `Check for update` (`.iupd`), completely covering the `Check for update` text. The new `v114` `Download All for Offline` button sits below them in the bottom bar, pushing the lower button row up into the `Load Game` / `New Game` row.
- **Exact DOM Bounding Boxes (CSS px at `412×915`):**
  - `Load Game` (`#ititle-load`): `x=12, y=771, r=202, b=823 (190×52)`
  - `Install app` (`.iinst`): `x=22, y=797, r=202, b=841 (180×44)` → **overlap `180×26 px`**
  - `New Game` (`#ititle-new`): `x=210, y=771, r=400, b=823 (190×52)`
  - `Check for update` (`.iupd`): `x=210, y=797, r=390, b=841 (180×44)` → **overlap `180×26 px`**
- **Likely Root Cause:** The `v114` addition of the `Download All for Offline` button in `boot.js` increased the bottom utility bar height without raising the `#ititle` `Load Game` / `New Game` row clearance above it.

### Non-Blocking Observations
1. **Shadow-Smoke Shatter Death FX Verified:** `05b_combat_shadow_smoke_shatter_412x915.png` visually captures Beat 1 of the procedural Shadow-Smoke Shatter (`0–110 ms` crimson/white hit-stop silhouette flash on `Cave crayfish` at `0 HP` upon `Hero hits Cave crayfish for 33`), and `05c_combat_victory_412x915.png` confirms complete post-shatter monster dissipation (`+22 XP +6 gold Found: Old tooth, Bug shell, Berries`) with `0` errors and clean combat exit.
2. **Defensive Note (`party.js:667`):** `drawHero()` computes `Math.sin(t/570+i)` when `F && !F.over`; if `figure(c)` or `portrait(c)` (which omit parameter `i`) are ever invoked while a fight object `F` is still active, `i === undefined` yields `NaN` coordinates. Once combat exits cleanly (`F === null`), both `figure(c)` and all 4 `portrait(c)` thumbnails render cleanly (verified in `07_inventory_gear_412x915.png`).

---

## Surface-by-Surface Verification (All 11 Screenshots Visually Inspected)

1. **Title (`01_title_412x915.png`) — FAIL (`D1`):**
   - Portrait stone-wall backdrop and *Secret of the Adventure* title typography render crisply; `#rotn` hidden; `0` broken images.
   - **FAIL:** `Load Game` / `New Game` overlap `Install app` / `Check for update` by `180×26 px` each (`D1`).
2. **Intro (`02_intro_412x915.png`) — PASS:**
   - Hero creation (`Make your hero` — spending 10 stat points, picking starting skill, confirming Normal difficulty) and opening story scene (`Dad`: *"Sit down, you're wearing a path in the floor. Everything will be alright."*, `Skip` button top-left, candlelit stone-room art) render cleanly in portrait and advance into the 3D Maze in `22` taps with `0` stalls.
3. **3D Maze + Camp Signpost `M-606063` (`03_maze_3d_412x915.png`, `03b_camp_signpost_412x915.png`) — PASS:**
   - Native DPR-2 WebGL2 canvas (`824×1830` backing for `412×915` CSS).
   - Vaulted PBR stone corridor, glowing rune door, top HUD (Map, `Zone 1 cell 13,58 facing W`, Party, Compass), and bottom D-pad + 4 quick slots render cleanly with zero clipping.
   - **Camp Signpost (`M-606063`):** At `(15, 51)` facing North toward Camp 1 `(15, 50)`, the 3D stone campfire hearth + glowing embers + flickering flame + upright 3D wooden Safe signpost with broad wooden board facing the approach and warm glowing wrought-iron lantern render crisply within budget (`17–20` draw calls, `80,732–113,080` tris).
4. **Dialogue (`04_dialogue_412x915.png`) — PASS:**
   - Live campfire party dialogue (`Quill`: *"Here. A grand, generous sip. Well, a sip. Take it before I oversell it."*) renders cleanly over the relit 4-companion campfire scene with `▼` advance prompt and closes cleanly on tap with `0` stalls.
5. **Combat (`05_combat_party_monster_412x915.png`, `05b_combat_shadow_smoke_shatter_412x915.png`, `05c_combat_victory_412x915.png`) — PASS:**
   - All **`4×` equipped heroes** (`Hero`, `Quill`, `Sorrel`, `Alder`) render cleanly with their `4×` `art6/gear/` slim gear composites on `#fcv` (`824×1830` DPR-2).
   - New `512 px` Zone-1 monster **`Cave crayfish`** (`art6/fight/z1-crayfish.png`, HTTP `200`, `512×229 px`) renders sharply on the left with HP bar and `Cave crayfish appear!` banner.
   - Lethal attack (`Hero hits Cave crayfish for 33`) triggers the procedural Shadow-Smoke Shatter (`05b` Beat 1 crimson/white hit-stop silhouette flash at `0 HP` -> `05c` full dissipation on Victory: `+22 XP +6 gold Found: Old tooth, Bug shell, Berries`) and exits combat (`figsNull: true`) without stalling.
6. **Level-up / Skills (`06_levelup_skills_412x915.png`) — PASS:**
   - Leveling Hero from Lv 1 → Lv 3 surfaces `8` stat points + `1` pending skill pick. Opening `Skills` → `1 pick ready` renders `Hero - skill pick` cleanly with crisp skill icons (`Cleave` Upgrade to R2, `Rally`, `Shield Bash`) and `Back` navigation.
7. **Inventory / Gear (`07_inventory_gear_412x915.png`) — PASS:**
   - Character sheet & gear slots render cleanly with all 4 hero portraits (`Hero`, `Quill`, `Sorrel`, `Alder`), center hero figure, stats (`HP 95/95`, `ATK 37`, `DEF 20`), Skills tab (`1 pick ready`), and Backpack weight (`17.6 / 42 kg`).
   - Live weapon equip swap verified: `axe` → `sword` (`Iron sword`), updating stats and hero equipment cleanly with `0` errors.
8. **Tavern / Shop (`08_tavern_shop_412x915.png`, `08b_shop_buy_412x915.png`) — PASS:**
   - `Tavern 1` renders cleanly with all 4 companions toasting around the tavern table and `Zone 1` / `Shop` / `Zone 2` navigation after Brannoc's arrival greeting.
   - `Brannoc · Shop` renders cleanly with `Gold 500`, Brannoc's portrait & dialogue (*"Have a look at my stock. Take your time."*), `Recipes` / `Food` / `Craft` / `Sell` / `Done` buttons, and exits cleanly back to the 3D Maze.

---

## Checked vs. Not Checked

- **Checked:**
  - Live headless Chrome S24 Ultra portrait (`412×915` DPR-2) playthrough across all 8 required surfaces (Title, Intro, 3D Maze + Camp Signpost `M-606063`, Dialogue, Combat with `4×` equipped heroes + `512 px` `Cave crayfish`, Level-up/Skills, Inventory/Gear swap, Tavern/Shop + exit).
  - Direct visual inspection of all 12 captured PNGs (`01_title` through `08b_shop_buy`, including `05b` Shadow-Smoke Shatter Beat 1 & `05c` post-shatter Victory).
  - Exact DOM bounding-box overlap check on Title screen (`D1`), `#rotn` portrait visibility check, console/page/HTTP error tracking (`0/0/0` across `212` HTTP `200` responses), WebGL2 draw-call & triangle counts, and `SHA256SUMS.txt` integrity verification.
- **Not Checked:**
  - Mid-shard-dispersal frame (`110–420 ms` window) of Shadow-Smoke Shatter (Beat 1 hit-stop silhouette flash in `05b` and complete dissipation in `05c` were visually verified, along with `party.js:722` procedural shard/smoke code).
  - Zones 2–5 monsters (other 14 new `512 px` monsters), full Boss fight, real Samsung S24 Ultra hardware thermal/60 fps sustain, and offline Service Worker cache install cycle.

---

## Door Lesson for Themis to Log

- **Problem:** Adding the `v114` `Download All for Offline` button to the bottom utility bar on the Title screen caused `Load Game` and `New Game` to overlap `Install app` and `Check for update` by `180×26 px` each in `412×915` S24 Ultra portrait.
- **Attempt:** Automated DOM bounding-box intersection check paired with direct visual inspection of `01_title_412x915.png` at `412×915` DPR-2.
- **Result:** Caught `D1` immediately despite `0` console/page/HTTP errors and clean rendering across all other 7 surfaces.
- **Lesson:** Whenever a new button is added to a fixed bottom utility bar (like `Download All for Offline`), always run a portrait `412×915` button bounding-box overlap assertion alongside visual inspection on the Title screen so lower-bar growth cannot silently collide with primary CTA buttons.
