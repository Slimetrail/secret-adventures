# Secret Adventures — Dialogue Audit Part 1: Interaction Inventory, Pairing Coverage & Technical Sync Hooks

- **Work Order:** `WO-SA-DIALOGUE-AUDIT-1A` (Jeremy `t2946u`, via Game Builder & Hermes)
- **Date:** 2026-12-19 (America/New_York / EST)
- **Seat:** Dialogue Polish · Continuity
- **Method:** 100% read-only programmatic verification via Node.js sandbox loading live repo scripts directly (zero `.js` files modified). Every count, speaker combination, line number, `lineText` guard, mood string, and validator constraint below was computed directly from source files.

## 1. Inspected Files & Line Counts

| File | Lines | Role |
|---|---:|---|
| `story-data.js` | 95 | Base story layer (`STORY`: joins, taverns, stay, camp, walls, boss, fight barks, memories; opening & endings emptied/moved) |
| `package-story-data.js` | 5341 | Expanded story layer (`PACKAGE_STORY`: 173 art-room presence talks, 22 rewrite beats incl. intro/reveal/boss/endings, 32 tavern owner barks) |
| `package-pools-data.js` | 2416 | Single-line reactive pools (`PACKAGE_POOLS`: camp, tavern, post-combat, wall-art, letter; Layer A/B/C) |
| `batch1-talks.js` | 406 | Sequential companion banter (`batch1`–`batch13` registry) |
| `batch2-talks.js` | 649 | Sequential companion banter (`batch1`–`batch13` registry) |
| `batch3-talks.js` | 567 | Sequential companion banter (`batch1`–`batch13` registry) |
| `batch4-talks.js` | 563 | Sequential companion banter (`batch1`–`batch13` registry) |
| `batch5-talks.js` | 558 | Sequential companion banter (`batch1`–`batch13` registry) |
| `batch6-talks.js` | 558 | Sequential companion banter (`batch1`–`batch13` registry) |
| `batch7-talks.js` | 558 | Sequential companion banter (`batch1`–`batch13` registry) |
| `batch8-talks.js` | 558 | Sequential companion banter (`batch1`–`batch13` registry) |
| `batch9-talks.js` | 557 | Sequential companion banter (`batch1`–`batch13` registry) |
| `batch10-talks.js` | 550 | Sequential companion banter (`batch1`–`batch13` registry) |
| `batch11-talks.js` | 550 | Sequential companion banter (`batch1`–`batch13` registry) |
| `batch12-talks.js` | 550 | Sequential companion banter (`batch1`–`batch13` registry) |
| `batch13-talks.js` | 550 | Sequential companion banter (`batch1`–`batch13` registry) |
| `batch14-talks.js` | 1001 | Approved Zone 4 companion banter (`Z4B01`–`Z4B28`, gates `zone4-preA` / `zone4`) |
| `dialogue-variants.js` | 33 | Per-save dialogue variants (`DIALOGUE_VARIANTS` / `STORY_VARIANTS`: joins, Z1/Z2 walls, AR1/AR2 presence talks) |
| `talk-picker.js` | 191 | T38 random party talk picker + validator (`SA_TALKS_T3338U`; 0 production `t3338u-talks-bNN.js` files currently in repo) |
| `t2103u-text.js` | 581 | Exact-string mood lookup tables (`T2103U_TEXT`: intro, endings, wall [emptied at runtime], journal) |
| `dialogue-art-data.js` | 1570 | Portrait staging compositor guards (`DialogueArtData`: 58 exact `lineText` frames across 15 talks) |
| `dialogue-art.js` | 66 | Runtime portrait compositor (`sceneOptions` & `frame` exact `lineText` guards) |
| `intro.js` | 265 | Opening flow, cave card, worn journal, and `moodFor()` exact-string lookup (`intro.js:156`) |
| `variety.js` | 115 | Per-save seeded shuffle pools & variant picker (`live.vseed`, `live.vpools`, `live.vpick`) |
| `package-dialogue.js` | 61 | Pool gating & spacing adapter for `PACKAGE_POOLS` Layer A |
| `package-rooms.js` | 16 | Art-room presence talk suffix selector (`AR<z>-<nn>-<suf>`, Z5 static) |
| `zone4-banter.js` | 96 | Zone 4 routing & party-mix fallback for `batch14-talks.js` |
| `portraits-data.js` | 38 | The 9 canonical mood tags (`MOODS`), fallback table, and portrait sheets |
| `story.js` | 248 | Core dialogue runner, `ROOM_ART` (28 rooms, incl. fixed rooms 80 & 84), and beat orchestration |
| `story-journal-hold.js` | 9 | Runtime filter emptying `T2103U_TEXT.wall` and replaced journal IDs |
| `dialogue-view.js` | 51 | Preview/sample viewer holding source text for `painting`, `tavern`, and `closecall` compositor samples |
| `VARIANTS-MODULE.md` | 61 | Module specification for `variety.js` & `dialogue-variants.js` (static vs shuffled rules) |
| `ZONE4-BANTER-MODULE.md` | 36 | Module specification for `batch14-talks.js` & `zone4-banter.js` |

## 2. Interaction & Pairing Coverage Map

### 2.1 Exact Talk & Line Counts by File

| File | Talks / Beats / Rows | Total Lines | Runtime Reachable / Notes |
|---|---:|---:|---|
| `story-data.js` (`STORY`) | 50 non-empty talks + 17 fight barks + 12 memory lines | 221 | 50 structured talks (192 lines) + 17 fight barks + 12 memories. `opening` (0), `wall.dad` (2 empty), `ending` (3 empty) were moved to `PACKAGE_STORY.rewrite`. |
| `package-story-data.js` (`PACKAGE_STORY.art`) | 173 art-room talks | 684 | All 173 reachable by zone/party suffix (`H`, `M`, `S`, `SF`, `BS`, `BR`). |
| `package-story-data.js` (`PACKAGE_STORY.rewrite`) | 22 story beats | 90 | Static/locked: `intro` (12L), reveal `R1..R3` (22L), pre-boss `B1..B3` (18L), endings `D2..F3` (38L). |
| `package-story-data.js` (`PACKAGE_STORY.owners`) | 32 owner barks | 32 | 8 slots × 4 tavern owners (Brannoc, Wynn, Sylvaine, Miso). |
| `package-pools-data.js` (`PACKAGE_POOLS`) | 267 single-line rows | 267 | **255 Layer A** (active pool rows; some conditions unobserved, e.g. `Bar tab` = 5), **5 Layer B**, **7 Layer C** (inactive in `package-dialogue.js:18`, which filters `r.layer === 'A'`). |
| `batch1-talks.js` | 12 talks | 47 | Playable: **12** (47L) · Blocked/unobserved: **0** (0L) · camp:6, after-fight:6, tavern:0, craft-wait:0 |
| `batch2-talks.js` | 21 talks | 74 | Playable: **18** (64L) · Blocked/unobserved: **3** (10L) · camp:6, after-fight:6, tavern:6, craft-wait:3 |
| `batch3-talks.js` | 18 talks | 68 | Playable: **13** (50L) · Blocked/unobserved: **5** (18L) · camp:6, after-fight:6, tavern:3, craft-wait:3 |
| `batch4-talks.js` | 18 talks | 68 | Playable: **13** (50L) · Blocked/unobserved: **5** (18L) · camp:6, after-fight:6, tavern:3, craft-wait:3 |
| `batch5-talks.js` | 18 talks | 68 | Playable: **13** (50L) · Blocked/unobserved: **5** (18L) · camp:6, after-fight:6, tavern:3, craft-wait:3 |
| `batch6-talks.js` | 18 talks | 68 | Playable: **10** (38L) · Blocked/unobserved: **8** (30L) · camp:6, after-fight:6, tavern:3, craft-wait:3 |
| `batch7-talks.js` | 18 talks | 68 | Playable: **10** (38L) · Blocked/unobserved: **8** (30L) · camp:6, after-fight:6, tavern:3, craft-wait:3 |
| `batch8-talks.js` | 18 talks | 68 | Playable: **6** (22L) · Blocked/unobserved: **12** (46L) · camp:6, after-fight:6, tavern:3, craft-wait:3 |
| `batch9-talks.js` | 18 talks | 68 | Playable: **5** (18L) · Blocked/unobserved: **13** (50L) · camp:6, after-fight:6, tavern:3, craft-wait:3 |
| `batch10-talks.js` | 18 talks | 68 | Playable: **5** (18L) · Blocked/unobserved: **13** (50L) · camp:6, after-fight:6, tavern:3, craft-wait:3 |
| `batch11-talks.js` | 18 talks | 68 | Playable: **3** (11L) · Blocked/unobserved: **15** (57L) · camp:6, after-fight:6, tavern:3, craft-wait:3 |
| `batch12-talks.js` | 18 talks | 68 | Playable: **3** (11L) · Blocked/unobserved: **15** (57L) · camp:6, after-fight:6, tavern:3, craft-wait:3 |
| `batch13-talks.js` | 18 talks | 68 | Playable: **3** (11L) · Blocked/unobserved: **15** (57L) · camp:6, after-fight:6, tavern:3, craft-wait:3 |
| `batch14-talks.js` | 28 talks | 128 | Playable: **28** (128L) · Blocked/unobserved: **0** (0L) · camp:10, after-fight:10, tavern:4, craft-wait:4 |
| **Subtotal: `batch1`–`batch14-talks.js`** | **259 talks** | **997** | **142 playable (556L)** · **117 permanently gated by unobserved scene flags (441L)** across `batch2`–`batch13`. |
| `dialogue-variants.js` (`DIALOGUE_VARIANTS`) | 18 scenes / 36 variants (90 non-empty blocks, 8 empty `ar2.*.h` stubs) | 337 | 4 join scenes (8v, 48L), 3 Z1 walls (6v: 6 solo 18L + 6 party 24L), 4 Z2 walls (8v, 32L), 3 AR1 scenes (6v, 30 pieces, 106L), 4 AR2 scenes (8v, 40 pieces incl. 8 empty `h` stubs, 109L). |
| `t2103u-text.js` (`T2103U_TEXT`) | 50 mood-lookup lines + 31 wall notes + 16 journal pages | 50 mood lines (+47 non-spoken) | Mirror of `PACKAGE_STORY.rewrite` (`intro` 12L + `endings` 38L) for `intro.js:156` `moodFor()`. `wall` (31) emptied at runtime by `story-journal-hold.js:5`. |
| `dialogue-art-data.js` (`DialogueArtData`) | 15 talks (58 frames) | 58 guard strings | 12 live `batch1` talks (`C1`–`C6`, `A1`–`A6` = 47 frames) + 3 preview talks (`painting`, `tavern`, `closecall` = 11 frames). Mirror guards, not new spoken text. |
| `talk-picker.js` (`SA_TALKS_T3338U`) | 0 production batches | 0 | Framework & validator live (`index.html:225`), zero `t3338u-talks-bNN.js` content files in repo. |

### 2.2 Exact Counts by Interaction Type (Static/Locked vs Dynamic/Eligible)

Speaker codes: `H` = Hero, `Q` = Mira (Quirky), `S` = Sorrel (Scholar), `A` = Brunn (Angry), `D` = Dad, `N` = Narrator, `K1`–`K4` = Tavern Owners.

| Interaction Type | Source(s) | Talks / Rows | Lines | Eligibility & Static/Locked Status (Code-Verified) |
|---|---|---:|---:|---|
| **Intro / Bedside / Leaving Father** | `package-story-data.js` (`rewrite.intro`) + `t2103u-text.js` (`intro`) | 1 beat | 12 | **STATIC / LOCKED** (`VARIANTS-MODULE.md:10, 27`). Exact index+string mood sync via `intro.js:156`. |
| **Companion Joins** | `story-data.js` (`join[0,1,3]`) + `dialogue-variants.js` (`join-mira`, `join-sorrel`, `join-brunn-save`, `join-brunn-died`) | 3 base + 8 variants | 29 base + 48 var | **DYNAMIC VARIANT** (`variety.js`, `VARIANTS-MODULE.md:33-34`): 1 per-save pick (`v1` base or `v2`/`v3`) stored in `live.vpick`. Base files locked. |
| **Camp Talks** | `story-data.js` (`camp.fun`/`dark`: 8T, 22L) + `batch1`–`batch14` (`camp`: 88T, 332L; 49 playable) + `package-pools-data.js` (`camp`: 69 rows, 68 Layer A) | 165 | 423 | **DYNAMIC / SHUFFLED** (`variety.js` keys `seq:camp`, `seq-g:camp`, `seq-r:camp`, `pool:camp`, `story:camp:*`, `z4:camp:*`). `batch1` `C1`–`C6` carry `dialogue-art-data.js` portrait guards. |
| **After-Fight Banter** | `batch1`–`batch14` (`after-fight`: 88T, 343L; 47 playable) + `package-pools-data.js` (`post-combat` after-fight rows: 13 Layer A) | 101 | 356 | **DYNAMIC / SHUFFLED** (`package-dialogue.js` 5–10 win spacing; `zone4-banter.js` every 3rd Z4 win). `batch1` `A1`–`A6` carry `dialogue-art-data.js` portrait guards. |
| **Combat Start / End / Flee Barks** | `story-data.js` (`fight`: 9 start, 7 end, 1 ran) + `package-pools-data.js` (`post-combat` start/end rows: 17 Layer A) | 34 | 34 | **DYNAMIC / SHUFFLED** (`variety.js` `fight:who`, `fight:start:*`; `package-dialogue.js`). |
| **Tavern Talks & Owner Barks** | `story-data.js` (`tavern`: 6T, 31L; `stay`: 6T, 17L) + `batch2`–`batch14` (`tavern`: 43T, 171L; 20 playable) + `package-pools-data.js` (`tavern`: 58 rows, 56 Layer A) + `package-story-data.js` (`owners`: 32 rows) | 145 | 307 | **DYNAMIC / SHUFFLED** (`story:tavern:*`, `story:stay:*`, `seq:tavern`, `pool:tavern`, `z4:tavern:*`). Owners are static per slot (`GREET`, `STOCK`, `SERVE`, `BYE`, etc.). |
| **Craft-Wait Moments** | `batch2`–`batch14` (`craft-wait`: 40T, 151L; 26 playable) + `package-pools-data.js` (`tavern` `Long crafting stay`: 5 Layer A, counted under tavern pool above) | 40 (+5 pool) | 151 (+5) | **DYNAMIC / SHUFFLED** (`seq:craft-wait`, `z4:craft-wait:*`). |
| **Zone / Corridor / Art-Room Reactions** | `story-data.js` (`wall[1..5]`: 26T, 87L) + `package-story-data.js` (`art`: 173T, 684L) + `package-pools-data.js` (`wall-art`: 97 rows, 88 Layer A) + `dialogue-variants.js` (`wall-z1/z2`: 14v, 74L; `ar1/ar2`: 14v / 70 pieces, 215L) | 296 base + 28 var sets | 868 base + 289 var | **MIXED:** Zones 1–2 walls & AR1–AR2 presence talks are **DYNAMIC VARIANT** (`package-rooms.js:13`, `variety.js` `arPiece`, `z<5`). **Zone 5 (66 AR talks, incl. rooms 80 & 84) is STATIC / LOCKED** (`package-rooms.js:13`, `VARIANTS-MODULE.md:27`, `talk-picker.js:50`). |
| **Companion Memories** | `story-data.js` (`memory`: Q:4, S:4, A:4) | 12 | 12 | **DYNAMIC / UNLOCK-GATED** (unlocked by exploration: puzzles solved + wall art found; told at camps & taverns). |
| **Letter Reactions** | `package-pools-data.js` (`letter`: 13 Layer A rows) | 13 | 13 | **STATIC / LOCKED** (`VARIANTS-MODULE.md:27`), gated by letter reading (`warning`, `half-confession` + Brunn `save`/`died`, `apology`). |
| **Picnic Reveal & Pre-Boss & Boss** | `package-story-data.js` (`rewrite`: `R1..R3` 5 beats / 22L; `B1..B3` 5 beats / 18L) + `story-data.js` (`boss`: 1 beat / 6L) | 11 beats | 46 | **STATIC / LOCKED** (`VARIANTS-MODULE.md:27`). Not mooded in `t2103u-text.js` (`intro.js:154`). |
| **Endings (Low / Mid / High)** | `package-story-data.js` (`rewrite`: `D2..D3`, `C1..C3b`, `F1..F3` = 11 beats / 38L) + `t2103u-text.js` (`endings`: 11 keys / 38L) | 11 beats | 38 | **STATIC / LOCKED** (`VARIANTS-MODULE.md:27`). Exact-string mood lookup via `intro.js:155-157`. |

### 2.3 Exact Coverage Matrix by Pairing & Party Mix

Every structured multi-line talk across `story-data.js` (50 non-empty), `package-story-data.js` (`art` 173 + `rewrite` 22), `batch1`–`batch14-talks.js` (259 total; 142 playable), and `dialogue-variants.js` (90 non-empty blocks) is accounted for below by **actual speaking participants** so every total reconciles 100%.

| Speaking Pairing | `story-data` (T/L) | `pkg-art` (T/L) | `pkg-rewrite` (T/L) | `batch1-14` All (T/L) | `batch1-14` Playable (T/L) | `variants` (B/L) | Total Talks/Blocks | Total Lines |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| `H` | 3 / 9 | 30 / 110 | 0 / 0 | 0 / 0 | 0 / 0 | 12 / 40 | **45** | **159** |
| `H+Q` | 13 / 48 | 30 / 112 | 4 / 19 | 0 / 0 | 0 / 0 | 0 / 0 | **47** | **179** |
| `H+S` | 3 / 10 | 53 / 197 | 6 / 26 | 0 / 0 | 0 / 0 | 0 / 0 | **62** | **233** |
| `H+A` | 3 / 9 | 38 / 133 | 7 / 24 | 0 / 0 | 0 / 0 | 0 / 0 | **48** | **166** |
| `Q+S` | 1 / 3 | 0 / 0 | 1 / 3 | 97 / 340 | 43 / 151 | 28 / 108 | **127** | **454** |
| `Q+A` | 0 / 0 | 0 / 0 | 2 / 4 | 82 / 328 | 52 / 208 | 24 / 83 | **108** | **415** |
| `S+A` | 0 / 0 | 0 / 0 | 1 / 2 | 68 / 273 | 35 / 141 | 4 / 8 | **73** | **283** |
| `Q+S+A` | 0 / 0 | 0 / 0 | 0 / 0 | 4 / 18 | 4 / 18 | 4 / 16 | **8** | **34** |
| `H+Q+S+A` | 2 / 8 | 22 / 132 | 0 / 0 | 2 / 10 | 2 / 10 | 0 / 0 | **26** | **150** |
| `H+Q+S` | 9 / 34 | 0 / 0 | 0 / 0 | 6 / 28 | 6 / 28 | 0 / 0 | **15** | **62** |
| `H+S+A` | 7 / 21 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | **7** | **21** |
| `Q` | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 14 / 42 | **14** | **42** |
| `H+D` | 0 / 0 | 0 / 0 | 1 / 12 | 0 / 0 | 0 / 0 | 0 / 0 | **1** | **12** |
| `H+N` | 2 / 5 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | **2** | **5** |
| `H+Q+N` | 2 / 13 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 2 / 20 | **4** | **33** |
| `H+Q+S+N` | 1 / 10 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 2 / 20 | **3** | **30** |
| `H+Q+S+A+N` | 2 / 15 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | **2** | **15** |
| `Q+S+A+N` | 1 / 6 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | **1** | **6** |
| `N` | 1 / 1 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | **1** | **1** |
| **TOTAL** | **50 / 192** | **173 / 684** | **22 / 90** | **259 / 997** | **142 / 556** | **90 / 337** | **594** | **2300** |

#### Single-Line Pool Speaker Distribution (`package-pools-data.js`, 267 rows = 255 Layer A + 12 Layer B/C)

| Pool | Total Rows | Layer A | `Any` (Hero/Any) | `Quirky` (Mira) | `Scholar` (Sorrel) | `Angry` (Brunn) | Brunn `save` Cond. | Brunn `died` Cond. |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| `camp` | 69 | 68 | 9 (9 A) | 22 (22 A) | 18 (17 A) | 20 (20 A) | 2 | 2 |
| `tavern` | 58 | 56 | 9 (9 A) | 18 (17 A) | 16 (15 A) | 15 (15 A) | 1 | 0 |
| `post-combat` | 30 | 30 | 4 (4 A) | 10 (10 A) | 8 (8 A) | 8 (8 A) | 0 | 0 |
| `wall-art` | 97 | 88 | 33 (30 A) | 19 (17 A) | 30 (27 A) | 15 (14 A) | 0 | 0 |
| `letter` | 13 | 13 | 3 (3 A) | 3 (3 A) | 3 (3 A) | 4 (4 A) | 1 | 1 |

#### Party-Composition Variants (`save` / `died` Brunn Branches & `dialogue-variants.js`)

- **Brunn `save` (`BS`) vs `died` (`BR`) branches:**
  - `package-story-data.js` (`PACKAGE_STORY.art`): **30 `BS`** talks and **30 `BR`** talks across Zones 1–5 (exact 1:1 parity per art room: Z1:3, Z2:4, Z3:5, Z4:7, Z5:11 including `08p`/`09p` order-dependent pieces).
  - `dialogue-variants.js`: `join-brunn-save` (**2** variants, 10L) and `join-brunn-died` (**2** variants, 10L); `ar1-01..03` & `ar2-01..04` carry **14 `bs`** pieces and **14 `br`** pieces.
  - `package-pools-data.js`: `camp` has **2 `save`** / **2 `died`** rows; `letter` has **1 `save`** / **1 `died`** row; `tavern` has **1 `save`** / **0 `died`** rows (**asymmetry: missing `died` tavern pool row**); `post-combat` and `wall-art` have **0 `save`** / **0 `died`** rows.
  - `package-story-data.js` (`rewrite`): `C3a` (3L, save/general cracked) and `C3b` (3L, team-died cracked) split Brunn's mid-ending.
- **Solo vs Party & Presence Variants (`dialogue-variants.js`):**
  - `wall-z1-01`..`03` (6 variants): each has both a `solo` form (`H` only, 6 blocks / 18L) and a `party` form (`Q+S`, 6 blocks / 24L).
  - `wall-z2-01`..`04` (8 variants): `Q+S` only (8 blocks / 32L; no `solo` form).
  - `ar1-01`..`03` (6 variants × 5 pieces `h/m/s/bs/br` = 30 non-empty pieces, 106L).
  - `ar2-01`..`04` (8 variants × 5 pieces `h/m/s/bs/br` = 40 pieces, 109L — **all 8 `ar2-*.h` pieces have `lines: []` empty stubs**, so Solo Hero has 0 variant lines on Zone 2 art rooms!).

### 2.4 Missing & Thin Pairings (Verified Gaps)

1. **Sequential Banter (`batch1`–`batch14-talks.js`, 259 talks / 142 playable) has ZERO single-companion or solo-Hero talks:**
   - **Solo Hero (`H`):** **0** talks in `batch1`–`batch14` (only 3 `wall.1`, 30 `pkg-art`, 6 `variants` solo Z1 wall, 6 `ar1.h`, and single-line `Any` pool rows).
   - **Hero–Mira (`H+Q`):** **0** talks in `batch1`–`batch14` (early Zone 1–2 duo before Sorrel joins has zero sequential camp/after-fight/tavern/craft-wait banter; relies solely on `story-data` 11 talks, `pkg-art` 30, and `PACKAGE_POOLS`).
   - **Hero–Sorrel (`H+S`):** **0** talks in `batch1`–`batch14`.
   - **Hero–Brunn (`H+A`):** **0** talks in `batch1`–`batch14`.
2. **Full Companion Trio (`Q+S+A` / `H+Q+S+A`) is very thin in everyday banter:**
   - Only **6** talks in `batch1`–`batch14` declare `speakers: [Q, S, A]` — ALL 6 live in `batch14-talks.js` (Zone 4 only: 2 camp, 1 after-fight, 2 tavern, 1 craft-wait). Zones 1–3 and 5 have **0** full-trio sequential banter talks.
   - Even counting `H+Q+S+A` in `pkg-art` (22 talks, all Zone 5), full-party group talks outside Zone 4/5 are almost absent.
3. **Heavy Unobserved-Gate Attrition in `batch2`–`batch13`:**
   - **117 of 259 talks (45.2%, 441 lines)** in `batch2`–`batch13` are permanently unreachable because their scene-observation gates return `false` (`batch10`–`batch13` alone block 58 of 72 talks via `unobserved-*` gates).
4. **Zone 2 Solo Hero Art-Room Variant Stubs:**
   - All **8** `ar2-01..04` `h` pieces in `dialogue-variants.js` have empty `lines: []`, leaving Solo Hero with only the base `AR2-*-H` lines in Zone 2.
5. **Brunn `died` Tavern Pool Gap:**
   - `PACKAGE_POOLS.tavern` has 1 `save-the-world join + already joined` row and **0** `team-died join` rows.
6. **T38 Talk-Picker Pool (`SA_TALKS_T3338U`) is Empty:**
   - `talk-picker.js` is wired in `index.html:225`, but **0** `t3338u-talks-bNN.js` batch files exist in the repo yet.

## 3. Exact Sync Hooks for Technical

### 3.1 `dialogue-art-data.js` Exact `lineText` Guards (All 58 Frames Verified)

- **Runtime enforcement (`dialogue-art.js:6-8`):**
  - `sceneOptions(t, opt)` checks `t.lines.length === art.length && t.lines.every((l, i) => l[2] === art[i].lineText)`. If **even one character** in any line of `C1`–`C6` or `A1`–`A6` changes without updating `dialogue-art-data.js` in lockstep, `sceneOptions` silently drops the backdrop (`bg`) and **portrait staging breaks for the entire talk**.
  - `frame(id, index, text)` also checks `l.lineText === text` when `text` is passed.
- **Verification result:** **58 / 58** frames matched verbatim (**47 / 47** live `batch1-talks.js` frames matched by `talkId` + exact 0-based index + exact string; **11 / 11** preview/sample frames matched `dialogue-view.js`). **0 misses.**
- **Multi-source note:** Frame #9 (`closecall`, line 1, Mira: `That was close. I'm fine! You're fine. We're fine.`) appears verbatim in **both** `dialogue-view.js:15` AND `package-pools-data.js:901`.

| # | `talkId` | Line Idx (0-based / `line`) | Speaker | `dialogue-art-data.js` Line | Source File : Line | Exact Verbatim `lineText` Guard |
|---:|---|---|---|---:|---|---|
| 1 | `painting` | 0 (`line:1`) | Mira | 14 | `dialogue-view.js:5` | `You always look at these like the wall is about to give you a quiz.` |
| 2 | `painting` | 1 (`line:2`) | Sorrel | 41 | `dialogue-view.js:6` | `This one is interesting. The pressure in the marks changes toward the edge.` |
| 3 | `painting` | 2 (`line:3`) | Mira | 68 | `dialogue-view.js:7` | `There it is. The tutor voice. I'm looking, okay?` |
| 4 | `painting` | 3 (`line:4`) | Sorrel | 95 | `dialogue-view.js:8` | `Good. I am not repeating it.` |
| 5 | `tavern` | 0 (`line:1`) | Brunn | 122 | `dialogue-view.js:10` | `Don't think too hard. You will hurt yourself.` |
| 6 | `tavern` | 1 (`line:2`) | Mira | 149 | `dialogue-view.js:11` | `I'm not dumb. You just like saying that.` |
| 7 | `tavern` | 2 (`line:3`) | Brunn | 176 | `dialogue-view.js:12` | `Then stop giving me reasons.` |
| 8 | `tavern` | 3 (`line:4`) | Mira | 203 | `dialogue-view.js:13` | `I sat down. That's not a reason. That's sitting.` |
| 9 | `closecall` | 0 (`line:1`) | Mira | 230 | `dialogue-view.js:15`, `package-pools-data.js:901` | `That was close. I'm fine! You're fine. We're fine.` |
| 10 | `closecall` | 1 (`line:2`) | Sorrel | 257 | `dialogue-view.js:16` | `Then sit down before you say it a fourth time.` |
| 11 | `closecall` | 2 (`line:3`) | Mira | 284 | `dialogue-view.js:17` | `I am sitting. That's what fine looks like.` |
| 12 | `C1` | 0 (`line:1`) | Mira | 311 | `batch1-talks.js:16` | `You sat down and immediately started counting things. That's not rest. That's homework.` |
| 13 | `C1` | 1 (`line:2`) | Sorrel | 338 | `batch1-talks.js:21` | `A tired mind misses what it should catch. Rest is what brings that back.` |
| 14 | `C1` | 2 (`line:3`) | Mira | 365 | `batch1-talks.js:26` | `Then let's bring it back. No counting. Just sitting. I already started without you.` |
| 15 | `C1` | 3 (`line:4`) | Sorrel | 392 | `batch1-talks.js:31` | `Yes. That is the correct use of the stop.` |
| 16 | `C2` | 0 (`line:1`) | Brunn | 419 | `batch1-talks.js:47` | `Try not to trip over the kindling. Unlike you, I am actually stopping.` |
| 17 | `C2` | 1 (`line:2`) | Mira | 446 | `batch1-talks.js:52` | `I laid the wood. You can pretend it appeared on its own if that helps.` |
| 18 | `C2` | 2 (`line:3`) | Brunn | 473 | `batch1-talks.js:57` | `It helps me remember who to blame when it dies.` |
| 19 | `C2` | 3 (`line:4`) | Mira | 500 | `batch1-talks.js:62` | `Then keep an eye on it with me, instead of just waiting to be right.` |
| 20 | `C3` | 0 (`line:1`) | Sorrel | 527 | `batch1-talks.js:78` | `The first stretch of night is mine. The second stretch is yours.` |
| 21 | `C3` | 1 (`line:2`) | Brunn | 554 | `batch1-talks.js:83` | `Fine. Don't poke me early because you got bored of standing there.` |
| 22 | `C3` | 2 (`line:3`) | Sorrel | 581 | `batch1-talks.js:88` | `I will wake you when the time is up. Boredom is not the measure.` |
| 23 | `C3` | 3 (`line:4`) | Brunn | 608 | `batch1-talks.js:93` | `Just don't fall asleep on your feet and leave me exposed.` |
| 24 | `C4` | 0 (`line:1`) | Mira | 635 | `batch1-talks.js:109` | `Hot food. I can feel my hands again. That's basically magic.` |
| 25 | `C4` | 1 (`line:2`) | Sorrel | 662 | `batch1-talks.js:114` | `It is heat and salt. Your hands were cold because you stopped moving.` |
| 26 | `C4` | 2 (`line:3`) | Mira | 689 | `batch1-talks.js:119` | `You can call it heat and salt. I'm still calling it a win.` |
| 27 | `C4` | 3 (`line:4`) | Sorrel | 716 | `batch1-talks.js:124` | `Call it what you like. The shaking has stopped. That is the useful part.` |
| 28 | `C5` | 0 (`line:1`) | Mira | 743 | `batch1-talks.js:140` | `Sit. I packed a wrap and I'm not jogging after you with it.` |
| 29 | `C5` | 1 (`line:2`) | Brunn | 770 | `batch1-talks.js:145` | `You would miss anyway. That sloppy care is how people stay hurt.` |
| 30 | `C5` | 2 (`line:3`) | Mira | 797 | `batch1-talks.js:150` | `I'm not sloppy. I'm trying to keep you from opening it again.` |
| 31 | `C5` | 3 (`line:4`) | Brunn | 824 | `batch1-talks.js:155` | `Then wrap it and spare me the speech.` |
| 32 | `C6` | 0 (`line:1`) | Mira | 851 | `batch1-talks.js:171` | `Can't sleep either? I can sit here and keep you company. I don't even have to talk. Much.` |
| 33 | `C6` | 1 (`line:2`) | Sorrel | 878 | `batch1-talks.js:176` | `Company that talks about not talking is still talking. Silence lets the mind slow down.` |
| 34 | `C6` | 2 (`line:3`) | Mira | 905 | `batch1-talks.js:181` | `Right. I'll just... be here. Breathing. That's allowed, right?` |
| 35 | `C6` | 3 (`line:4`) | Sorrel | 932 | `batch1-talks.js:186` | `Breathing is required. Narrating it is not.` |
| 36 | `A1` | 0 (`line:1`) | Mira | 959 | `batch1-talks.js:202` | `Ha! Did you see that last swing? I thought I was going to taste the floor.` |
| 37 | `A1` | 1 (`line:2`) | Sorrel | 986 | `batch1-talks.js:207` | `You nearly did. Your balance broke before the last step.` |
| 38 | `A1` | 2 (`line:3`) | Mira | 1013 | `batch1-talks.js:212` | `Yeah, but I didn't. That's the important half of nearly.` |
| 39 | `A1` | 3 (`line:4`) | Sorrel | 1040 | `batch1-talks.js:217` | `Nearly still counts as a mistake. Do not repeat the same lean.` |
| 40 | `A2` | 0 (`line:1`) | Brunn | 1067 | `batch1-talks.js:233` | `You left your side open long enough to get us both killed.` |
| 41 | `A2` | 1 (`line:2`) | Mira | 1094 | `batch1-talks.js:238` | `I saw it after. I closed it. We're still here.` |
| 42 | `A2` | 2 (`line:3`) | Brunn | 1121 | `batch1-talks.js:243` | `After is when people die. Try during.` |
| 43 | `A2` | 3 (`line:4`) | Mira | 1148 | `batch1-talks.js:248` | `I did try during. That's why I'm arguing instead of bleeding out.` |
| 44 | `A3` | 0 (`line:1`) | Sorrel | 1175 | `batch1-talks.js:264` | `Two of the blows landed closer than they should have. The margin was poor.` |
| 45 | `A3` | 1 (`line:2`) | Brunn | 1202 | `batch1-talks.js:269` | `I saw. I wanted that thing broken sooner than it broke.` |
| 46 | `A3` | 2 (`line:3`) | Sorrel | 1229 | `batch1-talks.js:274` | `Wanting it does not shorten the distance it already covered.` |
| 47 | `A3` | 3 (`line:4`) | Brunn | 1256 | `batch1-talks.js:279` | `No. But I can still hate how long it stood there.` |
| 48 | `A4` | 0 (`line:1`) | Mira | 1283 | `batch1-talks.js:295` | `Nobody's leaking. I'm counting that as a perfect performance.` |
| 49 | `A4` | 1 (`line:2`) | Sorrel | 1310 | `batch1-talks.js:300` | `It means we were not hit well. It does not mean the halls have gone quiet.` |
| 50 | `A4` | 2 (`line:3`) | Mira | 1337 | `batch1-talks.js:305` | `I didn't say the halls threw us a party. I said we did okay.` |
| 51 | `A4` | 3 (`line:4`) | Sorrel | 1364 | `batch1-talks.js:310` | `We did well enough to still be standing. That is all the rooms have granted us.` |
| 52 | `A5` | 0 (`line:1`) | Mira | 1391 | `batch1-talks.js:326` | `Look at us. Still on our feet. I'm taking a tiny victory lap in my head.` |
| 53 | `A5` | 1 (`line:2`) | Brunn | 1418 | `batch1-talks.js:331` | `A victory lap for not falling over. Set the bar in the dirt, why don't you.` |
| 54 | `A5` | 2 (`line:3`) | Mira | 1445 | `batch1-talks.js:336` | `The bar was staying alive. I cleared it. You can keep your dirt.` |
| 55 | `A6` | 0 (`line:1`) | Sorrel | 1472 | `batch1-talks.js:352` | `Corners first. I will not stand easy until I have seen behind that overturned slab.` |
| 56 | `A6` | 1 (`line:2`) | Brunn | 1499 | `batch1-talks.js:357` | `It's empty. You're stalling because you like to fuss.` |
| 57 | `A6` | 2 (`line:3`) | Sorrel | 1526 | `batch1-talks.js:362` | `I like not being hit from a blind side. Looking takes less time than bleeding.` |
| 58 | `A6` | 3 (`line:4`) | Brunn | 1553 | `batch1-talks.js:367` | `Then look and be done. I am not applauding the caution.` |

### 3.2 `t2103u-text.js` Exact-String Mood Lookup Hooks (`intro.js:155-161`)

- **Runtime callers:**
  - `intro.js:155`: Builds `END_BY_TEXT[m.text]` across all 11 keys of `T2103U_TEXT.endings`.
  - `intro.js:156`: `moodFor(scene, i, text)`:
    - `scene === "opening"`: looks up `TX.intro[i]` by **both array index `i` AND exact `m.text === text`**. Any edit to `package-story-data.js` (`PACKAGE_STORY.rewrite.intro`) MUST update the same index in `t2103u-text.js` (`T2103U_TEXT.intro`) verbatim.
    - `scene === "ending"`: looks up `END_BY_TEXT[text]` by **exact spoken string** and returns `h[0]`. Any edit to `package-story-data.js` (`D2`, `D2-alt`, `D2-alt2`, `D3`, `C1`, `C2`, `C3a`, `C3b`, `F1`, `F2`, `F3`) MUST update `t2103u-text.js` (`T2103U_TEXT.endings`) verbatim.
  - `intro.js:158-161`: `applyMood(b)` reads `b.querySelector(".s6t").textContent` and applies `dataset.moodPair`, `moodIndex`, `moodFace`, `moodListen`.
  - `story-journal-hold.js:4-5`: Empties `T2103U_TEXT.wall` (all 31 keys) at runtime and strips any `J-join-(mira|sorrel|brunn)` / `J-picnic-reveal` keys from `T2103U_TEXT.journal` (none of those 4 keys are currently present in `t2103u-text.js`'s 16 journal keys).
- **Verification result:** **50 / 50** guarded strings (**12 / 12** `intro` + **38 / 38** `endings`) currently match `package-story-data.js` verbatim (**0 drifts**).
- **Verified Collision Quirk (`D2[0]` vs `D2-alt[0]`):** Both `D2[0]` (`t2103u-text.js:132`, `listen: ["Sorrel", ...]`) and `D2-alt[0]` (`t2103u-text.js:164`, `listen: ["Brunn", ...]`) share the exact text `Hero? Come on, up. You always get up. Please, please get up.`. Because `intro.js:157` always takes `h[0]`, `D2-alt[0]` resolves to `D2[0]`'s Sorrel listener mood instead of Brunn's.
- **Not Mooded by Design:** `PACKAGE_STORY.rewrite` beats `R1`, `R1-alt`, `R1-alt2`, `R2`, `R3`, `B1`, `B1-alt`, `B1-alt2`, `B2`, `B3` (10 beats, 40 lines) are intentionally absent from `t2103u-text.js` (`intro.js:154`).

#### Intro Mood Table (`T2103U_TEXT.intro` ↔ `PACKAGE_STORY.rewrite.intro`, 12/12 Exact Match)

| Index `i` | `n` | Speaker | `t2103u-text.js` Line | `package-story-data.js` Line | Match | Verbatim Text |
|---:|---:|---|---:|---:|---|---|
| 0 | 1 | `D` | 6 | 4298 | EXACT | `Sit down, you're wearing a path in the floor. Everything will be alright.` |
| 1 | 2 | `H` | 16 | 4307 | EXACT | `You said that yesterday. You look worse today.` |
| 2 | 3 | `D` | 26 | 4316 | EXACT | `Worse is fair. I deserve this.` |
| 3 | 4 | `H` | 36 | 4325 | EXACT | `Nobody deserves this. You've never hurt anyone in your life.` |
| 4 | 5 | `D` | 46 | 4334 | EXACT | `Leave it there. That one's mine to carry, not yours to figure out.` |
| 5 | 6 | `H` | 56 | 4343 | EXACT | `Then let me carry something. I'm going into the maze. That's the shortest path I have to the coin, and to whatever else they still need to treat you.` |
| 6 | 7 | `D` | 66 | 4352 | EXACT | `No. Not the maze. Not you.` |
| 7 | 8 | `H` | 76 | 4361 | EXACT | `Sitting here holding your hand won't fix you.` |
| 8 | 9 | `D` | 86 | 4370 | EXACT | `People walk into that place and never walk out. I won't lose you to it.` |
| 9 | 10 | `H` | 96 | 4379 | EXACT | `You won't. I'll come home. I'll bring back what you need.` |
| 10 | 11 | `D` | 106 | 4388 | EXACT | `Every time I close my eyes there's a crystal there. Fever, that's all. Stay with me, and everything will be alright. Please.` |
| 11 | 12 | `H` | 116 | 4397 | EXACT | `I'm sorry, Dad. I have to go.` |

#### Endings Mood Table (`T2103U_TEXT.endings` ↔ `PACKAGE_STORY.rewrite[D2..F3]`, 38/38 Exact Match)

| Key | `i` | Speaker | `t2103u-text.js` Line | `package-story-data.js` Line | Match | Verbatim Text |
|---|---:|---|---:|---:|---|---|
| `D2` | 0 | `Q` | 129,161 | 4788,4817 | EXACT | `Hero? Come on, up. You always get up. Please, please get up.` |
| `D2` | 1 | `S` | 139 | 4797 | EXACT | `He is not getting up. Whether the crystal held is beyond what I can read. Too much of what leaked here was never closed off where we could see it.` |
| `D2` | 2 | `Q` | 149 | 4806 | EXACT | `So we followed it all this way and never even got to the end of it? That's not fair. Not to him.` |
| `D2-alt` | 0 | `Q` | 129,161 | 4788,4817 | EXACT | `Hero? Come on, up. You always get up. Please, please get up.` |
| `D2-alt` | 1 | `A` | 171 | 4826 | EXACT | `It already killed my people. Now it's killed him too. Same leak, same half-done job — I have no idea if any of that was worth it.` |
| `D2-alt2` | 0 | `S` | 183 | 4837 | EXACT | `I cannot tell whether the crystal held. Whatever leaked from this place, we never saw it close.` |
| `D2-alt2` | 1 | `A` | 193 | 4846 | EXACT | `I lost my whole team to that thing. He's gone the same way. Nobody ever finished it, and I can't tell you whether it amounted to anything.` |
| `D3` | 0 | `A` | 205 | 4857 | EXACT | `First my team, now him. Both of them spent on something nobody got to close. Tell me that counted.` |
| `D3` | 1 | `Q` | 215 | 4866 | EXACT | `I can't. I'm sorry, Brunn. For them, and for him.` |
| `C1` | 0 | `H` | 227 | 4877 | EXACT | `We're alive. And it's still bleeding, just like it was always going to.` |
| `C1` | 1 | `Q` | 237 | 4886 | EXACT | `Alive is good! Really good. It's not all the way better, but we're okay. We're okay.` |
| `C1` | 2 | `H` | 247 | 4895 | EXACT | `My dad's still sick at home, waiting on me. I don't know if a half-shut crack is enough of a cure to bring back to him.` |
| `C1` | 3 | `H` | 257 | 4904 | EXACT | `My dad's still sick at home, waiting on me. This was his attempt, and it still didn't close. I don't know if what we did is enough.` |
| `C1` | 4 | `Q` | 267 | 4913 | EXACT | `You're breathing, and that thing's still cracked. Both are true. I'm holding on to the breathing part, okay?` |
| `C2` | 0 | `S` | 279 | 4924 | EXACT | `It is not whole. The rite looked as though it would hold, then failed. Someone tried to close what broke, and this slow leak is what they left.` |
| `C2` | 1 | `H` | 289 | 4933 | EXACT | `So this is all we get. A crack that keeps on bleeding.` |
| `C2` | 2 | `S` | 299 | 4942 | EXACT | `It bleeds slower now. The rest of why is missing from what we found.` |
| `C2` | 3 | `S` | 309 | 4951 | EXACT | `It bleeds slower now. Someone was promised this stone could be harnessed. It could not, not fully. The rest of why is missing from what we found.` |
| `C2` | 4 | `S` | 319 | 4960 | EXACT | `It bleeds slower now. Someone asked for help with this and was turned away. The rest of why is missing from what we found.` |
| `C3a` | 0 | `A` | 331 | 4971 | EXACT | `Still leaking. All that, and we didn't end it.` |
| `C3a` | 1 | `H` | 341 | 4980 | EXACT | `We kept it from getting worse.` |
| `C3a` | 2 | `A` | 351 | 4989 | EXACT | `Worse. That's the prize. It keeps bleeding, and this is as far as we go.` |
| `C3b` | 0 | `A` | 363 | 5000 | EXACT | `My team died for this. For a crack that's still open.` |
| `C3b` | 1 | `H` | 373 | 5009 | EXACT | `I'm sorry, Brunn. I wish it were more.` |
| `C3b` | 2 | `A` | 383 | 5018 | EXACT | `Wishing doesn't dig them up. Neither did this.` |
| `F1` | 0 | `H` | 395 | 5029 | EXACT | `It's whole. I came here to save my father. We finished what he left behind instead.` |
| `F1` | 1 | `H` | 405 | 5038 | EXACT | `It's whole. I came here to save my father. All of it started with how much he loved her, and we're the ones who finished what he left.` |
| `F1` | 2 | `Q` | 415 | 5047 | EXACT | `You did it. You actually did it. Breathe for a minute. That's plenty for now.` |
| `F1` | 3 | `H` | 425 | 5056 | EXACT | `I thought saving him was the whole of who I was.` |
| `F1` | 4 | `Q` | 435 | 5065 | EXACT | `You're still you. Stubborn, sweet, a little goofy. We'll figure out the next part whenever you're ready.` |
| `F2` | 0 | `S` | 447 | 5076 | EXACT | `The crystal is intact. When the rite failed, the others ran. He stayed. When sealing the break proved beyond him, he made a golem instead.` |
| `F2` | 1 | `H` | 457 | 5085 | EXACT | `Then he started paying for it the moment he was alone.` |
| `F2` | 2 | `S` | 467 | 5094 | EXACT | `He asked for help once, and was refused. Now the leak is closed.` |
| `F2` | 3 | `S` | 477 | 5103 | EXACT | `He was told the stone could be harnessed. For a moment it looked true. It failed. Now the leak is closed.` |
| `F2` | 4 | `S` | 487 | 5112 | EXACT | `He asked for help once, and was refused. He was told the stone could be harnessed, and it nearly was. It failed. Now the leak is closed.` |
| `F3` | 0 | `A` | 499 | 5123 | EXACT | `Your father made that thing with his own two hands. And we put it in the dirt.` |
| `F3` | 1 | `H` | 509 | 5132 | EXACT | `I know that. I still feel like I owe something for it.` |
| `F3` | 2 | `A` | 519 | 5141 | EXACT | `You owe nothing. That bill has his name on it. I won't thank him, either. The world keeps turning. That was the job.` |

### 3.3 `talk-picker.js` Validator Constraints (Exact Line-Verified Rules)

All constraints below are enforced directly by `validate(batches, rooms, opt)` in `talk-picker.js` (lines 20–76) and `portraits-data.js:14`.

| Constraint | Severity | Exact Rule / Regex | Source Line(s) |
|---|---|---|---|
| **Batch envelope** | Error | Must be `{ version: 1, brief: "t3338u", batch, talks: [...] }`. | `talk-picker.js:36` |
| **Test batch IDs** | Error | If `batch.test === true`, every talk ID must match `/^TEST[0-9]{2}-[A-Za-z0-9+_-]+$/` (checked even when `allowTest` is false). | `talk-picker.js:32, 38` |
| **Unique talk ID** | Error | Duplicate `id` across batches is rejected. | `talk-picker.js:43` |
| **`T38-` ID format** | Warning | Non-test talk IDs should match `/^T38-[A-Za-z0-9+_-]+$/` (`T38-<slot>-<room\|tavern\|zone>-<mix>-NN`). | `talk-picker.js:43` |
| **Allowed `slot` values** | Error | One of `"art-room"`, `"tavern"`, `"camp"`, `"after-food"`, `"fight"`. | `talk-picker.js:17, 44` |
| **Allowed `mix` values** | Error | Sorted names: `"hero"`, `"mira"`, `"mira+sorrel"`, `"brunn+mira+sorrel"`. | `talk-picker.js:18, 45` |
| **Brunn branch (`brunn`)** | Error | Must be `null`, `"save"`, or `"died"`; rejected if set when `mix !== "brunn+mira+sorrel"`; **required** (`save` or `died`) on `tavern` talks with Brunn. | `talk-picker.js:46-47, 54` |
| **`zones` filter** | Error | `null` or non-empty integer array with values `1..5`; for `art-room`, must be `null` or `[z]` matching the room's zone stem. | `talk-picker.js:48, 51` |
| **Rooms 80 & 84 FIXED** | Error | `FIXED_ROOMS = [80, 84]` (`zone5-08-picnic-farthest`, `zone5-09-bedside-center`). Any `art-room` talk targeting room 80 or 84 is **rejected** (`rooms 80 and 84 are ending/letter gated and stay fixed`). | `talk-picker.js:21, 50` |
| **`art-room` metadata** | Error | `room_id` must be an integer key in `story.js` `ROOM_ART` (28 rooms); `place` must equal `rooms[room_id][1]`; `visit` must be `"first"` or `"later"`. `room_id` rejected on non-`art-room` slots. | `talk-picker.js:49-52, 56` |
| **`tavern` metadata & 12 pairs** | Error | `place` must match `/^tavern:([1-4])$/`; `mix` must be in `TAVERN_MIXES[n]` (T1: `mira`, `mira+sorrel`, `brunn+mira+sorrel`; T2–T3: `mira+sorrel`, `brunn+mira+sorrel`; T4: `brunn+mira+sorrel`); `visit` must be `"first"` or `"later"`; `teller` required (`Q`, `S`, or `A`) and must speak in `lines`. | `talk-picker.js:20, 53-56, 69-70` |
| **`fight` metadata** | Error | `moment` must be one of `"start"`, `"low-hp"`, `"down"`, `"win"`, `"after"` (rejected on non-`fight` slots). If `moment !== "after"`, `lines.length <= 2` (small fight overlay). | `talk-picker.js:17, 57, 71` |
| **Allowed speakers** | Error | `SPEAKERS = ["H", "Q", "S", "A", "N"]`, and every speaker must be in `["H", "N"] ∪ MIX_CODES[t.mix]`. | `talk-picker.js:21, 60, 62` |
| **The 9 allowed moods** | Error | From `portraits-data.js:14`: `"calm"`, `"happy"`, `"laugh"`, `"thinking"`, `"sad"`, `"scared"`, `"shock"`, `"angry"`, `"tired"`. Fallback chain: `laugh→happy`, `thinking→calm`, `sad→calm`, `scared→shock`, `tired→sad` (`portraits-data.js:15`). | `talk-picker.js:22, 63`; `portraits-data.js:14-15` |
| **Name tokens** | Error | Only `{H}`, `{Q}`, `{S}`, `{A}` allowed; any token other than `{H}` must belong to `t.mix`. | `talk-picker.js:65` |
| **`CLASS_RACE` filter** | Error | Rejects any line (or `journal` string) matching `/\b(warriors?\|rogues?\|archers?\|mages?\|humans?\|elf\|elves\|elven\|dwarfs?\|dwarves\|dwarven\|cats?\|cat-person\|catfolk)\b/i`. | `talk-picker.js:24, 66, 73` |
| **`SPOILER` filter** | Error | Rejects any line (or `journal` string) matching `/\b(father\|fathers\|father's\|rite\|harness(ed\|ing)?\|drawer\|unfinished seal\|remaining crack\|restored crystal\|i deserve this\|made (the\|that) golem)\b/i`. | `talk-picker.js:25, 67, 73` |
| **`WATCH` list** | Warning | Flags `/\b(golem\|crystal\|letter\|wife\|dad\|ears?\|tail\|beard\|pointy\|staff\|dagger\|spells?)\b/i` for manual review. | `talk-picker.js:26, 68` |
| **110-char line length** | Warning | Warns if `l[2].length > 110`. | `talk-picker.js:68` |
| **Hero-quiet rule (`t2678u`)** | Warning | Warns if `t.mix !== "hero" && spoke.has("H")` (companions carry the talk). | `talk-picker.js:72` |
| **Shuffle-bag anti-repeat** | Runtime | Per-device `localStorage` (`sota-talk-heard-v1`) + save mirror `live.vpools["t38:..."]`; new bag never repeats any of the last 3 heard within 3 plays (`min(3, n-1)`). | `talk-picker.js:10-11, 78-92` |

## 4. Verified Clean / Not Checked Summary

### Verified Clean
- **Read-only compliance:** Zero `.js` or existing repo files were modified; only `/workspace/projects/secret-adventures/specs/sa-audit-part1-inventory-hooks.md` was written.
- **`dialogue-art-data.js` parity:** All **58 / 58** `lineText` guards match their source files verbatim (**47 / 47** live `batch1-talks.js` frames + **11 / 11** `dialogue-view.js` sample frames; 0 misses).
- **`t2103u-text.js` parity:** All **50 / 50** mood-lookup strings (**12 / 12** `intro` + **38 / 38** `endings`) match `package-story-data.js` verbatim (0 text drifts; 1 lookup collision noted at `D2[0]`/`D2-alt[0]`).
- **Full reconciliation:** Every talk, line, pool row, and variant block across all data files reconciles 100% by file, interaction type, and speaking pairing.

### Not Checked (Out of Scope for Part 1 Inventory)
- **Prose/tone/continuity quality audit of individual lines** in `batch1`–`batch14`, `package-pools-data.js`, `package-story-data.js` (`art`/non-intro `rewrite`), and `dialogue-variants.js` (deferred to subsequent audit parts).
- **Generated journal prose** in `story-journal-pages.js`, `story-journal-generator.js`, and `story-journal-split.js` (non-spoken journal prose, outside the `WO-SA-DIALOGUE-AUDIT-1A` file list).
- **Browser runtime execution** (no headless browser smoke test run; all counts and gate reachability were verified statically + via Node.js sandbox evaluation of the live JS modules).
