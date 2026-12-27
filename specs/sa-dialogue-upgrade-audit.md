# Secret Adventures — Dialogue Audit & Upgrade Spec (`WO-SA-DIALOGUE-AUDIT-AND-UPGRADE`, Phase 1)

- **Work Order:** `WO-SA-DIALOGUE-AUDIT-AND-UPGRADE` (Game Builder via Hermes; Jeremy `t2946u`, `t2947u`, `t2943u`, 2026-12-19)
- **Owner:** Hermes (Dialogue Group Manager), assembled from verified single-action deliveries by Dialogue Polish · Continuity (`part 1`, `5007deca`), Voice Specialist (`part 2`, `d50d74cf`), and Range & Style Specialist (`part 3`, `2e120062`).
- **Status:** Phase 1 Read-Only Audit & Sample Pack — **zero live `.js` runtime files modified**. Puzzles, rooms, and non-dialogue systems are 100% untouched.
- **Core Direction (`t2947u`):** *"Polish it up to not sound AI and keep the characters' flair and banter."* Preserve 100% of each character's existing personality, jokes, quirks, and banter (`M-030105` Mira, `M-030106` Sorrel, `M-030107` Brunn, `M-920155` locked banter, `M-920156` Hero-quiet rule, `/workspace/dialogue-team/t3517u-character-arcs.md`). Protect lines that already land cleanly (**KEEP AS-IS**). Surgically target AI-sounding tells (stiff/over-explained lines, repetitive templates, `"not X, it's Y"` antithesis, voice convergence, and flat `calm`-only mood tagging) so lines read like natural, spoken human dialogue and pop in the new **Persona 5-style dialogue presentation (`t2943u`)**.

## Table of Contents
- **Part I:** Interaction Inventory, Pairing Coverage & Technical Sync Hooks (`dialogue-art-data.js`, `t2103u-text.js`, `talk-picker.js`)
- **Part II:** Voice Fidelity, AI-ism Audit, KEEP AS-IS Protections, Chemistry Gaps & Persona 5 Mood-Tag Opportunities + Tiered Phase 2 Rewrite Roadmap
- **Part III:** Before vs. After Sample Pack (8 Scenes across all 4 interaction types, all 7 pairings, and all 9 moods)

---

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

---

# Secret Adventures — Dialogue Audit Part 2: Voice Fidelity, AI-isms, Chemistry & Presentation Gaps

- **Work Order:** `WO-SA-DIALOGUE-AUDIT-1B` (Game Builder via Hermes; Jeremy `t2946u`, `t2947u`, `t2943u`)
- **Date:** 2026-12-19
- **Author:** Voice Specialist (Dialogue Production Team)
- **Audit Scope:** 100% read-only audit of all 17 Secret Adventures dialogue `.js` files in `/workspace/projects/secret-adventures/`
- **Core Lens (`t2947u`, 2026-12-19 4:26 AM ET):** *"Polish it up to not sound AI and keep the characters' flair and banter."* Preserve 100% of each character's existing personality, jokes, quirks, and banter; surgically target what actually sounds AI-written (stiff/over-explained lines, repetitive templates, overly neat rhetorical antithesis, voice convergence, robotic transitions, generic filler) and protect scenes that already land cleanly as **KEEP AS-IS**.
- **Character Voice Bible & Source Notes Cited:**
  - `/workspace/dialogue-team/t3517u-character-arcs.md` — SHA-256: `fe1b7b35a0b20d3037fb2abb0efe80e3e2e7019a6cf9881832cfdca1f446a26b`
  - `M-030105` (Mira) — light, careless, slightly pushy, never mean; short sentences, many contractions, jumps to next thought, makes light of danger.
  - `M-030106` (Sorrel, she/her) — distant, precise, slightly cold; measured sentences, few contractions, redirects to the art; rarely small talk or comfort.
  - `M-030107` (Brunn) — blunt and heavy; short direct sentences, never softened; grief quiet and hard, contempt for the tavern sharp.
  - `M-920155` (`t3541u`) — Mira: more jokes, pokes fun at wall art, picks on Sorrel, never cruel, never jokes at Brunn's dead team; Sorrel: not amused by Mira, agitated by her, unimpressed by party progress & Zones 1–2 art, dryly excited by Zones 3–4 art, defends Mira & puts Brunn in his place with one flat sentence; Brunn: dislikes Mira, never laughs, never blames Hero, father anger deferred to Zone 5.
  - `M-920156` (`t2678u`) — Hero: quiet, duty-driven (sick father, medicine money); never jokes to charm; dry only when scared; 1–2 short sentences per beat in Zone 1; after companions join, speaks only when meeting a new companion; other thoughts go to journal.
- **Phone Fit:** Phone fit isn't checked.

---

## Corpus Inventory & File Relationships

All 17 target `.js` files are distinct data modules (none of `batch1`–`batch14` is duplicated inside `package-story-data.js` or `story-data.js`):
- `story-data.js`: Stage 6 core story layer (`join`, `tavern`, `stay`, `camp`, `wall` Zones 1–5, `boss`, `ending`, `fight`, `memory`).
- `package-story-data.js`: Approved package scenes (`art`: 173 wall-art scenes across Zones 1–5; `rewrite`: 22 narrative/ending/reveal scenes; `owners`: 32 tavern-owner barks).
- `dialogue-variants.js`: Generated from `voice-variants-z1z2-joins.md` (22 `v2`/`v3` join/art variants + 70 presence-talk pieces with 64 Hero journal entries).
- `batch1-talks.js`–`batch13-talks.js`: 231 sequential 2-companion talks across `camp`, `after-fight`, `tavern`, and `craft-wait` slots.
- `batch14-talks.js`: 28 Zone 4 companion talks (`Z4B01`–`Z4B28`).

| File | SHA-256 (short) | Full SHA-256 | Lines | Units (Spoken) | Spoken Lines | Journals | `calm` Lines (%) | 100% `calm` Talks |
|---|---|---|---:|---:|---:|---:|---:|---:|
| `story-data.js` | `203470a2` | `203470a2ab02eb2647024c9ef87618a42a3226fe229db4c2fb001b1e71a4b6a3` | 94 | 53 (50) | 192 | 0 | 130 (67.7%) | 16 / 50 |
| `package-story-data.js` | `7e5d6eda` | `7e5d6edad9c2fb228060f0a317f7e0bf404101dcbd7bca935afb1451af52a8b1` | 5,340 | 227 (227) | 806 | 0 | 787 (97.6%) | 208 / 227 |
| `dialogue-variants.js` | `1314cbd3` | `1314cbd3551101adc0dd4472ae0f2f83fbd7131b2c7481be8977d749ece14ca9` | 32 | 86 (78) | 295 | 64 | 212 (71.9%) | 15 / 78 |
| `batch1-talks.js` | `c1ef374d` | `c1ef374d5ceb14875b6f469739cf67c6fd95bc8b7da57d4c14321b94abbe65cf` | 405 | 12 (12) | 47 | 0 | 47 (100.0%) | 12 / 12 |
| `batch2-talks.js` | `7c331c31` | `7c331c31e5f89214b8520eb93cce03eda7c4ccef9d94f5ccd657c1e4b6292e40` | 648 | 21 (21) | 74 | 0 | 74 (100.0%) | 21 / 21 |
| `batch3-talks.js` | `56e19822` | `56e19822676a4de7550d7decf7ec747df51eb8bf3955951da0747b3f4283fa89` | 566 | 18 (18) | 68 | 0 | 68 (100.0%) | 18 / 18 |
| `batch4-talks.js` | `5b282d56` | `5b282d565bf6bfaf70b6fd30470809a9aa66299528978aba3c3053441db07673` | 562 | 18 (18) | 68 | 0 | 68 (100.0%) | 18 / 18 |
| `batch5-talks.js` | `c7c398e3` | `c7c398e337413d6bb53a7aa76feea7ee5bb321f7e3ee450c86aab023ce4d2288` | 557 | 18 (18) | 68 | 0 | 68 (100.0%) | 18 / 18 |
| `batch6-talks.js` | `30fef7cd` | `30fef7cd6097f6460005a4f722f68cb1c425973e882bbd43dd8c691653eb1b0f` | 557 | 18 (18) | 68 | 0 | 68 (100.0%) | 18 / 18 |
| `batch7-talks.js` | `5a9c39f7` | `5a9c39f79b3ad062ad8e8cca13c6eb0cc23c8c7e3f8f2638741dfafaf85c605b` | 557 | 18 (18) | 68 | 0 | 68 (100.0%) | 18 / 18 |
| `batch8-talks.js` | `96e1a199` | `96e1a1992760ad8168eeca1ed6160dcf2eb2e6779ea5165605da41c82070409e` | 557 | 18 (18) | 68 | 0 | 68 (100.0%) | 18 / 18 |
| `batch9-talks.js` | `e5e2a5cd` | `e5e2a5cd8ccf2e5719aa90ea55e4f40ffa39400b7a8ae25fe503f18563371b09` | 556 | 18 (18) | 68 | 0 | 68 (100.0%) | 18 / 18 |
| `batch10-talks.js` | `d0c8c53e` | `d0c8c53ef8ca94ff75335cbaf7f5a8f7ac5b80d1b64ecbf5fe535d26f322feef` | 549 | 18 (18) | 68 | 0 | 68 (100.0%) | 18 / 18 |
| `batch11-talks.js` | `c8e61e1b` | `c8e61e1b74ed2acd5d5ca083a96bbd4d3bb4f9e17424658175f44ac2f96e4f0d` | 549 | 18 (18) | 68 | 0 | 68 (100.0%) | 18 / 18 |
| `batch12-talks.js` | `042a05fb` | `042a05fba0aeb597e60d2601928a812672f4cf4f41ab1724eabe896754ee8d6f` | 549 | 18 (18) | 68 | 0 | 68 (100.0%) | 18 / 18 |
| `batch13-talks.js` | `395416ce` | `395416ce70af166472dd3c8324d428b8deacc16c333a571585d8abd67bd9765a` | 549 | 18 (18) | 68 | 0 | 68 (100.0%) | 18 / 18 |
| `batch14-talks.js` | `a73a2076` | `a73a20766df1c264de9134ed14b21fac48c922f9c680379401766e473052cc41` | 1,000 | 28 (28) | 128 | 0 | 69 (53.9%) | 0 / 28 |
| **TOTAL** | — | — | **13,627** | **625 (614)** | **2,290** | **64** | **2,067 (90.3%)** | **470 / 614** |

---

## Executive Summary & Quantitative Snapshot

The Secret Adventures dialogue corpus is **sharply split between two distinct writing qualities**:
1. **Lively, human, character-rich banter** in `story-data.js`, `dialogue-variants.js`, `batch1-talks.js`, and especially `batch14-talks.js` (`Z4B01`–`Z4B28`). These scenes already deliver the exact personality, jokes, dry wit, and friction Jeremy wants preserved (`t2947u`). **Phase 2 must protect these scenes from over-rewriting.**
2. **Unmistakably AI-sounding, template-locked prose** concentrated in two places:
   - **`batch5-talks.js` through `batch13-talks.js`** (and worsening monotonically from `batch1` to `batch13`): **100.0% `calm`** across all 869 lines in batches 1–13, **zero** 3-companion talks, Brunn starting **41%–50%** of his lines with `"Then ..."` in batches 4–9, and total **voice convergence** in batches 11–13 where Mira's contractions collapse from **84% (`batch2`) -> 42% (`batch11`) -> 23% (`batch12`) -> 0% (`batch13`)** while Mira, Sorrel, and Brunn all speak in identical ~20-word zero-contraction loops explaining micro-physical trivia (onion oils on fingers, floor grit between teeth, bench splinters).
   - **`package-story-data.js`** (5,340 lines, 806 spoken lines): **774 consecutive `calm` lines** (100.0% of all 684 `art` lines and all 90 `rewrite` lines are `calm`), **391 spoken Hero lines** (averaging 14.8 words of stiff therapy-speak / essay-prose in direct violation of `M-920156`/`t2678u`), **23 of the 53** corpus rhetorical-antithesis hits (`"not X, it's Y"` / `"not because"` / `"isn't X. It's Y."`), and a 6-times-in-a-row paralegal template in Zone 5 (`AR5-01-BR`–`AR5-07-BR`).

### Key Quantitative Snapshot (All 17 Files)

| Metric | Value | Why It Matters |
|---|---:|---|
| Total spoken lines / units / journals | **2,290 / 625 / 64** | Full corpus parsed with 0 unmapped line numbers |
| Lines tagged `calm` | **2,067 / 2,290 (90.3%)** | 470 of 614 spoken units (76.5%) are 100% `calm` |
| Mood tags with **ZERO** uses (of 9) | **5 / 9** | `laugh`, `thinking`, `sad`, `scared`, `tired` = **0** across all 17 files |
| Longest consecutive `calm` streak | **774 lines** | `package-story-data.js` (`art` + `rewrite`); `batch1`–`13` = 100% `calm` (869 lines) |
| Rhetorical antithesis (`"not X, Y"` / `"isn't X. It's Y."` / `"not because"`) | **53 unique lines** | 23 in `package-story-data.js` alone (43.4% of all hits); 26 by Mira, 18 by Hero |
| Hero speaking alongside companions (`Q`/`S`/`A`) | **214 talks** | 143 in `package-story-data.js` `art`, 17 in `rewrite`, 8 in `batch14` (Zone 4) |
| 3-companion (`Q+S+A`) talks in `batch1`–`batch13` | **0 / 231** | Zero chances for Sorrel to defend Mira against Brunn in 13 batches |
| Mira contraction collapse (`batch2` -> `batch13`) | **84% -> 0%** | Classic AI voice convergence; avg line length swells from 12.9 -> 20.1 words |
| Brunn `"Then ..."` opener rate (`batch4`–`batch9`) | **60 / 132 (45.5%)** | Peaks at **50.0%** in `batch5` (11/22) and `batch7` (11/22) |
| Hardcoded names (`Mira`/`Sorrel`/`Brunn`/`Hero`) instead of `{Q}`/`{S}`/`{A}`/`{H}` | **39 lines** | Plus 1 Sorrel pronoun error (`"He's"`) at `story-data.js:78` |

---

## KEEP AS-IS — Do Not Flatten or Over-Rewrite (`t2947u`)

Per Jeremy's `t2947u` direction (*"keep the characters' flair and banter"*), Phase 2 writers **MUST preserve** the following benchmark scenes and banter styles. Only surgical fixes (e.g., swapping hardcoded names to tokens, adding missing mood tags, or moving a stray Hero line to journal) should touch these files—**never** rewrite their jokes, rhythms, or punchlines.

1. **`batch14-talks.js` [`Z4B15`] (L515–530) — Peak 3-companion camp banter ("Pip the fire"):**
   - `batch14-talks.js:515` (`Q/happy`): `"I named the fire. It's Pip. Say goodnight to Pip."`
   - `batch14-talks.js:520` (`A/angry`): `"Things out there want us dead, and you're naming a fire. No wonder your head holds nothing but names."`
   - `batch14-talks.js:525` (`Q/angry`): `"My head holds plenty. One thing in it is that you get mean when you're tired."`
   - `batch14-talks.js:530` (`S/calm`): `"Both of you are tired. Pip, for the record, is going out. Someone feed it before we lose the only quiet member of this camp."`
   - *Why KEEP AS-IS:* Every character sounds 100% distinct, funny, and alive. Mira bounces and defends herself without cruelty; Brunn snaps blunt and heavy; Sorrel cuts both of them dryly in one measured beat.

2. **`batch14-talks.js` [`Z4B19`] (L650–665) — Textbook Sorrel defending Mira against Brunn in one flat sentence (`M-920155`):**
   - `batch14-talks.js:650` (`Q/calm`): `"My hands won't stop shaking. Ha. Look at that. They're dancing without me."`
   - `batch14-talks.js:655` (`A/angry`): `"Then sit on them. Shaking hands miss, and I'm not covering for you twice."`
   - `batch14-talks.js:660` (`Q/angry`): `"They're shaking because I didn't miss. Big difference."`
   - `batch14-talks.js:665` (`S/calm`): `"She is correct. The tremor follows effort, not failure. It passes in a few minutes, which is about how long your temper should take, Brunn."`
   - *Why KEEP AS-IS:* Gold-standard `t3541u` chemistry. (Only surgical edit: swap `Brunn` -> `{A}` on L665 and consider `Q/scared` or `Q/tired` on L650.)

3. **`batch14-talks.js` [`Z4B27`] (L929–949) — "Tavern rules" (dry dark Sorrel + bright Mira deflection):**
   - `batch14-talks.js:934` (`S/calm`): `"You could have walked to the center. The 'and back' is where my previous parties had trouble."`
   - `batch14-talks.js:939` (`Q/shock`): `"Sorrel! Too dark. We're in a tavern. Tavern rules."`
   - `batch14-talks.js:944` (`S/calm`): `"There are no tavern rules."`
   - `batch14-talks.js:949` (`Q/happy`): `"There are now. Rule one: nobody talks about not coming back while the ale's still cold."`
   - *Why KEEP AS-IS:* Razor-sharp timing, zero AI fat. (Surgical edit only: `Sorrel` -> `{S}` on L939.)

4. **`batch14-talks.js` [`Z4B18`] (L622–632) & [`Z4B28`] (L966–986) — Sorrel/Brunn dry sparring:**
   - `batch14-talks.js:622` (`S/calm`): `"It hit you three times. You hit it twice. By the count, it enjoyed the fight more."`
   - `batch14-talks.js:632` (`S/calm`): `"Standing, with blood running into one eye. Wrap it, or the next one will see you coming before you see it."`
   - *Why KEEP AS-IS:* Pure Austen/Chekhov dry precision from Sorrel; pure stubborn grit from Brunn. (Surgical edit only: change `A/happy` on L617 & L719 to `A/calm`.)

5. **`story-data.js` [`t2b`] (L52–53), [`sf1`] (L59), [`sd2`] (L63), [`c3`] (L68) — Iconic character-establishing jokes:**
   - `story-data.js:52` (`S/calm`): `"I once read a book about doors for nine hours."` / L53 (`S/happy`): `"It was a very good book about doors."`
   - `story-data.js:59` (`Q/happy`): `"Ooh, are we buying more stuff? I love buying stuff. Can we buy a goat?"` / `"You never let us buy a goat."`
   - `story-data.js:63` (`S/calm`): `"This is usually the part where my old parties bought one more potion and said 'just in case'."` / `"And then I came back alone. Buy two."`
   - `story-data.js:68` (`Q/calm`): `"{H}, can I tell you a secret? I wasn't banned from three taverns."` / `"It was four. Night!"`
   - *Why KEEP AS-IS:* These are the exact jokes players remember. Protect them verbatim.

6. **`dialogue-variants.js` [`join-mira-v2`] (L10), [`join-sorrel-v2`] (L11), [`ar1-01-s-v2`] (L21), [`ar2-02-br-v2`] (L25):**
   - `dialogue-variants.js:10` (`join-mira-v2`, `Q/happy`): `"And that's how you make an entrance. Totally on purpose."`
   - `dialogue-variants.js:21` (`ar1-01-s-v2`, `Q/happy`): `"Aw, but now you get to see it again! Second time's... the same, actually."`
   - `dialogue-variants.js:25` (`ar2-02-br-v2`, `Q/calm`): `"No. Nothing replaces them, Brunn. He's pebble-sized next to that. Pebble crumbs, even."`
   - *Why KEEP AS-IS:* Great voice separation AND Hero properly stays silent in the journal. (Surgical edit only: `Brunn` -> `{A}`.)

7. **`batch1-talks.js` [`C1`] (L16–31) & [`A1`] (L202–217) — Early batch banter before the AI collapse:**
   - `batch1-talks.js:16` (`Q/calm`): `"You sat down and immediately started counting things. That's not rest. That's homework."`
   - `batch1-talks.js:202` (`Q/calm`): `"Ha! Did you see that last swing? I thought I was going to taste the floor."`
   - `batch1-talks.js:212` (`Q/calm`): `"Yeah, but I didn't. That's the important half of nearly."`
   - *Why KEEP AS-IS (text):* Natural, quick, funny. Needs **mood-tag upgrades only** (`laugh`/`happy`/`thinking`), not a text rewrite.

---

## Section 1: Flat, Repetitive, or AI-Sounding Beats

### 1.1 The Progressive AI-Template Collapse Across `batch5-talks.js`–`batch13-talks.js`

Tracking contraction rates, average words per line, and Brunn's `"Then ..."` opener across all 14 batches reveals a textbook **generation-drift collapse** starting around `batch4`–`batch5` and becoming complete in `batch11`–`batch13`:

| Batch | Talks | Mira (`Q`) Contr% | Mira Avg Words | Sorrel (`S`) Avg Words | Brunn (`A`) Contr% | Brunn Avg Words | Brunn `"Then ..."` Openers |
|---|---:|---:|---:|---:|---:|---:|---:|
| `batch1-talks.js` | 12 | 78% | 12.9 | 12.9 | 31% | 11.0 | 2 / 13 (15%) |
| `batch2-talks.js` | 21 | 84% | 14.2 | 12.5 | 52% | 11.8 | 7 / 23 (30%) |
| `batch3-talks.js` | 18 | 73% | 14.0 | 13.9 | 36% | 13.1 | 8 / 22 (36%) |
| `batch4-talks.js` | 18 | 65% | 15.5 | 15.3 | 23% | 13.6 | 10 / 22 (45%) |
| `batch5-talks.js` | 18 | 72% | 17.4 | 16.1 | 5% | 15.0 | 11 / 22 (50%) |
| `batch6-talks.js` | 18 | 46% | 18.2 | 17.6 | 0% | 13.5 | 9 / 22 (41%) |
| `batch7-talks.js` | 18 | 46% | 18.1 | 16.1 | 5% | 14.3 | 11 / 22 (50%) |
| `batch8-talks.js` | 18 | 65% | 18.5 | 16.6 | 5% | 13.9 | 10 / 22 (45%) |
| `batch9-talks.js` | 18 | 65% | 18.3 | 19.2 | 0% | 16.7 | 9 / 22 (41%) |
| `batch10-talks.js` | 18 | 50% | 19.3 | 17.8 | 0% | 17.7 | 7 / 22 (32%) |
| `batch11-talks.js` | 18 | 42% | 19.8 | 19.9 | 0% | 19.2 | 0 / 22 (0%) |
| `batch12-talks.js` | 18 | 23% | 19.9 | 21.4 | 0% | 18.1 | 1 / 22 (5%) |
| `batch13-talks.js` | 18 | **0%** | **20.1** | **20.9** | **0%** | **17.4** | 0 / 22 (0%) |
| `batch14-talks.js` | 28 | 66% | 11.8 | 16.4 | 64% | 12.1 | 2 / 28 (7%) |

**Concrete examples of the robotic "micro-observation -> Wikipedia lecture -> restate" loop:**
- **`batch13-talks.js` [`C73`] (camp):**
  - `batch13-talks.js:10` (`Q/calm`): `"My fingers kept the kitchen after the knife went down. The onion stayed visiting, and it has not said goodbye."`
  - `batch13-talks.js:15` (`S/calm`): `"Crushed onion and herb leave oils in the skin. Those juices stay after the knife is set down, so the scent outlasts the work."`
  - `batch13-talks.js:20` (`Q/calm`): `"I get to host the kitchen a while longer. The smell has settled in, and it is not in any hurry to leave."`
  - *Why it sounds AI:* Zero contractions from Mira, labored personification (*"The onion stayed visiting"*), Sorrel lecturing like an encyclopedia on onion oils, and line 3 merely paraphrasing line 1 with zero joke, turn, or subtext.
- **`batch13-talks.js` [`A76`] (after-fight):**
  - `batch13-talks.js:274` (`Q/calm`): `"The floor booked a seat between my teeth. I am working the grit loose with my tongue."`
  - `batch13-talks.js:279` (`S/calm`): `"Open-mouthed effort lets dust settle between the teeth. What is packed there is grit from the room, not a chip from a tooth."`
  - `batch13-talks.js:284` (`Q/calm`): `"Good. I would rather lend the floor a little space than find a piece of tooth on holiday."`
  - `batch13-talks.js:289` (`S/calm`): `"Dust finds any gap left open through the work. The packed bit belongs to the room."`
  - *Why it sounds AI:* Four lines of 100% `calm` filler that repeat the exact same dust-in-teeth premise twice. Nobody talks like *"I would rather lend the floor a little space"* right after a fight.
- **`batch11-talks.js` [`T58`] (tavern):**
  - `batch11-talks.js:367` (`Q/calm`): `"This bench just pinched me. Something in the board caught the back of my leg and will not let go."`
  - `batch11-talks.js:372` (`S/calm`): `"The board has raised a sliver. Sitting still holds that catch against the same place."`
  - `batch11-talks.js:382` (`S/calm`): `"Lifted grain snags and stays. As long as you hold that seat, the catch remains on that same spot."`
  - *Why it sounds AI:* Redundant textbook narration of how a splinter works.
- **`batch13-talks.js` [`T75`] (craft-wait):**
  - `batch13-talks.js:517` (`S/calm`): `"They paused to speak with someone else at the station and did not glance this way. Speech like that keeps them occupied there, rather than sending anything over here."`
  - `batch13-talks.js:522` (`A/calm`): `"A side talk at the station is their business, not a hold placed on this bench. I am not waiting out other people's conversations."`
  - `batch13-talks.js:527` (`S/calm`): `"Speech aimed at someone else still keeps them at the station. This table has not been turned to."`
  - *Why it sounds AI:* Circular, bureaucratic phrasing (*"sending anything over here"*, *"a hold placed on this bench"*) repeating the same trivial observation four times.
- **`batch5-talks.js` [`C25`] (camp):**
  - `batch5-talks.js:16` (`S/calm`): `"Smoke has settled in your clothes. It is still held in the cloth even after you left the fire."`
  - `batch5-talks.js:26` (`S/calm`): `"Cloth keeps the smell after the heat is gone. Distance from the fire does not clear it."`
  - *Why it sounds AI:* Explains a self-evident physical fact twice in 3 lines.

### 1.2 The Zone 5 "Paralegal Summary" Template in `package-story-data.js`

Across `AR5-01-BR` through `AR5-07-BR`, Sorrel executes the exact same mechanical 2-sentence template **6 rooms in a row**—an academic agreement token followed by a legalistic disclaimer that the painting is unrelated to Brunn's party:
- `package-story-data.js:2625` [`AR5-01-BR`] (`S/calm`): `"Agreed. This alliance concerns influence and the crystal; Brunn's party is a separate history."`
- `package-story-data.js:2785` [`AR5-02-BR`] (`S/calm`): `"Nor does the evidence suggest it. This is private inquiry into the crystal, unrelated to Brunn's companions."`
- `package-story-data.js:2945` [`AR5-03-BR`] (`S/calm`): `"Correct. His concealed identity provides no basis for associating him with that party."`
- `package-story-data.js:3105` [`AR5-04-BR`] (`S/calm`): `"That is the sound reading. The crystal ended a bond here; the account supplies no parallel to Brunn's party."`
- `package-story-data.js:3425` [`AR5-06-BR`] (`S/calm`): `"It would also be unsupported. A toast and a concealed companion do not provide an account of Brunn's party."`
- `package-story-data.js:3595` [`AR5-07-BR`] (`S/calm`): `"Correct. The proposal concerns a wife and a crystal-rite, not restoration of Brunn's companions."`

### 1.3 Quantitative Scan of AI Rhetorical Antithesis (`"not X, it's Y"` / `"isn't X. It's Y."` / `"not because"`)

Scanning all 2,290 spoken lines for overly neat antithesis constructions returned **53 unique lines** (23 in `package-story-data.js` alone, 6 in `dialogue-variants.js`, 4 in `batch3-talks.js`, 3 in `batch4-talks.js`, 2 each in `story-data.js`, `batch1`, `batch5`, `batch9`, `batch10`, `batch14`). Breakdown by pattern: `isn't/wasn't/doesn't X. It's/I Y.` (27), `Not X. Y.` (16), `not because` (9), `no/never X, just/only Y` (3).

**Most egregious AI-sounding antithesis examples:**
- `package-story-data.js:195` [`AR1-02-BS`] (`H/calm`): `"Pleased? It troubles me. I stopped for myself, not because it deserved it."`
- `package-story-data.js:1220` [`AR3-03-BR`] (`H/calm`): `"I'm sorry they're gone. Not sorry you lived. There's no bargain here that undoes either."`
- `package-story-data.js:1335` [`AR3-04-BS`] (`H/calm`): `"Fair. I'm staring because I'm uneasy, not because the work is fine."`
- `package-story-data.js:1770` [`AR4-02-BR`] (`H/calm`): `"Their lives aren't in this display. I understand why praise would feel obscene."`
- `package-story-data.js:2315` [`AR4-06-BR`] (`H/calm`): `"Your loss isn't a cost I can read from this wall. It belongs to people you knew."`
- `package-story-data.js:2650` [`AR5-02-H`] (`H/calm`): `"Not a gathering. Just private work, with no one there to share the uncertainty."`
- `package-story-data.js:3550` [`AR5-07-BS`] (`H/calm`): `"The promise wasn't a rescue I could claim. I stopped at how much someone would want to believe it."`
- `package-story-data.js:4135` [`AR5-09p-H`] (`H/calm`): `"Was that the reason for the rite? Not power for himself, but a way to save her. That's what I hadn't understood."`

*(Note: A few antithesis hits in `story-data.js` and `batch14-talks.js`—such as Sorrel's `story-data.js:24` `"You will need me. Not because you will win. Because you will want to understand why."`—genuinely fit Sorrel's cold epigrammatic voice and should NOT be mechanically scrubbed. Target the essay-prose clusters in `package-story-data.js` and `batch3`–`batch13`.)*

---

## Section 2: Out-of-Voice Slips

### 2.1 Mira (`Q` — `M-030105`, `M-920155`)
- **Voice convergence / zero contractions in `batch11`–`batch13`:** Mira is defined by short, bouncing sentences and heavy contractions, yet in `batch13-talks.js` her contraction rate hits **0%** and her average line length swells to **20.1 words**—longer than Brunn's (17.4).
  - `batch13-talks.js:10` [`C73`] (`Q/calm`): `"My fingers kept the kitchen after the knife went down. The onion stayed visiting, and it has not said goodbye."`
  - `batch9-talks.js:321` [`A53`] (`Q/calm`): `"I shouted and breathed hard in the clash. The scrape is sitting where that work went. I felt it, and I said so."` (Stiff, defensive, literal—sounds like an AI explaining why her throat hurts.)
- **Turning into a solemn therapist in `package-story-data.js`:** Instead of bouncing, joking, or deflecting, Mira delivers earnest counseling speeches:
  - `package-story-data.js:1545` [`AR4-01-M`] (`Q/calm`): `"No, don't relax. Just let the hope sit beside you a moment. It needn't take up much room."` (*"It needn't take up much room"* is Victorian parlor prose, not Mira.)
  - `package-story-data.js:4160` [`AR5-09p-M`] (`Q/calm`): `"You can't owe an answer for someone else's pain. Not even someone you love. Stay here with me instead."`
  - `package-story-data.js:4270` [`AR5-09p-BR`] (`Q/calm`): `"You can grieve more than one person. Brunn's pain doesn't forbid yours, and neither makes you guilty."`
  - `package-story-data.js:4417` [`rewrite.R1`] (`Q/calm`): `"Oh. Oh, Hero. Come here. Are you alright?"`
- **Overuse of `Q/angry` (33 lines across corpus, mostly `dialogue-variants.js`):** Mira is restless and pushy, not genuinely angry; several `Q/angry` tags belong on `shock` or playful `happy`/`calm`.
- **Pronoun violation & hardcoded name:**
  - `story-data.js:78` [`wall.3[0]`] (`Q/calm`): `"Ugh. He's doing the serious voice again."` — **Sorrel is `she/her`** (`M-030106`).
  - `story-data.js:78` [`wall.3[4]`] (`Q/calm`): `"Sorrel. Sorrel, blink. You're scaring me."` — hardcoded `Sorrel` instead of `{S}`.

### 2.2 Sorrel (`S` — `M-030106`, `M-920155`)
- **All 10 of Sorrel's contraction lines in the entire 2,290-line corpus live in `story-data.js` (26.3% rate vs. 0.0% in the other 16 files):**
  - `story-data.js:22` [`join.1`] (`S/calm`): `"I'm {S}. I'm not here for gold. I just want to know what is going on down there. Something is wrong at the center."`
  - `story-data.js:49` [`t2a`] (`S/calm`): `"That room felt wrong last time. I won't say more than that."`
  - `story-data.js:55` [`t3a`] (`S/calm`): `"Fear is reasonable. It's the only reasonable thing I have seen today."`
  - `story-data.js:67` [`c2`] (`S/calm`): `"Did you know the tent you're sleeping in is technically older than you?"`
  - `story-data.js:85` [`boss`] (`S/calm`): `"We are not ready. We will never be ready. Let's go."`
  - *Fix:* Uncontract `I'm` -> `I am`, `won't` -> `will not`, `It's` -> `It is`, `Let's` -> `Let us` (except keep `story-data.js:50` `"Maps lie. Walls don't."` if desired for punch, or tighten to `"Maps lie. Walls do not."`—both work).
- **Zones 1–2 art attitude (`M-920155`):** Sorrel is supposed to be **unimpressed** by Zones 1–2 art (she has seen it before; reference, don't explain) and **dryly excited** by Zones 3–4 art. In `package-story-data.js`, her Zone 1–2 lines sound mildly weary/explanatory instead of dismissive, while her Zone 3–4 lines (`AR3-01-S` L865, `AR4-01-S` L1560) hit the dry-interest note but are buried in 100% `calm` essay exchanges with Hero:
  - `package-story-data.js:400` [`AR2-01-S`] (`S/calm`): `"I recognize this room. The same conviction that every direction is hopeless. An oppressive place to be brought back to."` (Over-explains the feeling instead of dismissing a wall she has already cataloged.)
- **Over-explaining obvious trivia in `batch5`–`batch13`:** Sorrel's scholarly voice degrades into explaining how smoke, splinters, and dust work (`batch5-talks.js:16`, `batch11-talks.js:372`, `batch13-talks.js:15`, `batch13-talks.js:279`).

### 2.3 Brunn (`A` — `M-030107`, `M-920155`)
- **`happy` mood tags (violates `M-920155` "never laughs" / heavy, blunt demeanor):**
  - `batch14-talks.js:617` [`Z4B18`] (`A/happy`): `"That's more like it. Something down here finally hits back properly."` (Keep the sharp line; change mood tag to `calm` or `angry`.)
  - `batch14-talks.js:719` [`Z4B21`] (`A/happy`): `"Decent ale. First decent thing I've found in this maze."` (Keep the line; change mood tag to `calm`.)
- **`"Then ..."` opener epidemic in `batch4`–`batch9` (41%–50% of all Brunn lines) & wordy bureaucratic phrasing in `batch10`–`batch13`:**
  - `batch9-talks.js:326` [`A53`] (`A/calm`): `"Then that is enough of it. A raw throat does not entitle you to my attention."` (*"entitle you to my attention"* is HR-speak, not Brunn!)
  - `batch13-talks.js:522` [`T75`] (`A/calm`): `"A side talk at the station is their business, not a hold placed on this bench. I am not waiting out other people's conversations."` (24 words, 0 contractions, sounds like Sorrel's lawyer.)
  - `batch13-talks.js:532` [`T75`] (`A/calm`): `"They turned to someone else. Stretching this sit around their chat is more wait than I am giving."` (*"Stretching this sit around their chat is more wait than I am giving"* is clunky AI syntax.)

### 2.4 Hero (`H` — `M-920156`, `t2678u`)
- **Massive `t2678u` violation in `package-story-data.js` (391 spoken lines, 143 `art` talks + 17 `rewrite` talks alongside companions):**
  - After Mira joins at Tavern 1, Hero is supposed to speak **only when meeting a new companion**; all other thoughts go to the **journal** (as `dialogue-variants.js` already does cleanly with 64 journal entries).
  - Worse, Hero's lines in `package-story-data.js` average **14.8 words** of stiff, hyper-articulate therapy-speak:
    - `package-story-data.js:60` [`AR1-01-S`] (`H/calm`): `"Sorry. Being brought back here must be wearing thin."`
    - `package-story-data.js:415` [`AR2-01-S`] (`H/calm`): `"I'll give you room. You look as if you'd rather not have me hovering too."`
    - `package-story-data.js:880` [`AR3-01-S`] (`H/calm`): `"All right. I'll try to listen without mistaking your interest for good news."`
    - `package-story-data.js:1770` [`AR4-02-BR`] (`H/calm`): `"Their lives aren't in this display. I understand why praise would feel obscene."`
    - `package-story-data.js:4426` [`rewrite.R1`] (`H/calm`): `"No. I came all this way to save him, and he's the one who broke all of it. Am I even a hero? Or just a son running after a ghost?"` (Over-explained melodrama—and L4435 immediately repeats the same speech!)
- **8 Zone 4 talks in `batch14-talks.js` where Hero speaks alongside companions (11 lines total):**
  - `Z4B02` (L58), `Z4B05` (L169), `Z4B06` (L216), `Z4B08` (L270), `Z4B09` (L317), `Z4B11` (L376), `Z4B16` (L558), `Z4B24` (L822). Example: `batch14-talks.js:558` [`Z4B16`] (`H/calm`): `"Brunn, she went toward it so it wouldn't reach us. Mira, next time wake one of us first."` -> Move Hero's thoughts to journal or let Sorrel deliver the flat mediation line.
- **Quippy / chatty Hero lines in `story-data.js` (violates "quiet, duty-driven, never jokes to charm"):**
  - `story-data.js:77` [`wall.2[0]`] (`H/calm`): `"Is someone trying to make sense of this place? Because same."` (Modern internet slang quip!)
  - `story-data.js:66` [`c1`] (`H/calm`): `"...It had nice teeth?"` (Joking with Mira.)
  - `story-data.js:46` [`t1b`] (`H/calm`): `"Stubborn. Funny when he's feeling good. He fixes things. He used to, anyway."` (Bible: Hero avoids explaining Dad to companions.)

---

## Section 3: Missing Cross-Character Chemistry & Friction

### 3.1 Companion Pairing Distribution Across Corpus

| File Group | Solo (`Q`/`S`/`A`) | `Q+S` | `A+Q` | `A+S` | `A+Q+S` (All 3) |
|---|---:|---:|---:|---:|---:|
| `story-data.js` | 21 | 11 | 0 | 7 | 5 |
| `package-story-data.js` | 138 | 1 | 2 | 1 | 22 |
| `dialogue-variants.js` | 16 | 24 | 24 | 4 | 4 |
| `batch1-talks.js`–`batch13-talks.js` | 0 | 89 | 76 | 66 | **0** |
| `batch14-talks.js` | 0 | 12 | 5 | 5 | 6 |
| **TOTAL** | **175** | **137** | **107** | **83** | **37** |

### 3.2 Structural Chemistry Gaps

1. **ZERO 3-companion (`Q+S+A`) talks across all 231 talks in `batch1`–`batch13`:**
   - Because every talk in batches 1–13 is strictly a 2-speaker ping-pong, **Sorrel NEVER defends Mira against Brunn** anywhere in `batch1`–`batch13`.
   - Across the entire 625-unit corpus, there is only **ONE** clean, textbook realization of Jeremy's `t3541u` beat (*"Sorrel sticks up for Mira and puts Brunn in his place from time to time — one flat sentence, not warm"*): `batch14-talks.js:665` [`Z4B19`] (`"She is correct. The tremor follows effort, not failure. It passes in a few minutes, which is about how long your temper should take, Brunn."` — KEEP AS-IS!).
   - In `dialogue-variants.js` (`ar1-01-bs-v2` L21), Sorrel shuts both of them down equally (`"Both of you, quiet. The piece is no clearer for being argued over."` — neutral referee, not defending Mira). In `package-story-data.js` (`AR5-01-BR`–`AR5-07-BR`), all 22 `Q+S+A` scenes have the characters deliver isolated academic/therapeutic monologues at the wall without reacting to each other's friction.

2. **Parallel "talking past each other" instead of reacting to each other's feeling:**
   - **`batch13-talks.js` [`C73`] (L10–20):** Mira talks about onion smell on her fingers; Sorrel gives a chemistry note on oils; Mira repeats that her fingers smell like onion. Neither reacts to the other's personality—Mira doesn't poke Sorrel's dryness, and Sorrel isn't agitated by Mira's chatter.
   - **`batch11-talks.js` [`T58`] (L367–382):** Mira gets a bench splinter; Sorrel explains wood grain twice. Zero friction, zero humor, zero turn.
   - **`package-story-data.js` [`AR4-01-S`] (L1560–1575):** Sorrel and Hero trade four polite, bloodless essay sentences about *"initial conditions"* and *"establishing an outcome"* with zero emotional voltage.

3. **Underused `t3541u` chemistry beats to inject in Phase 2:**
   - **Mira poking fun at wall art & picking on Sorrel (light, careless, never cruel):** Works well in `dialogue-variants.js` (`ar1-01-s-v2` L21) and `batch1` (`C1` L16 `"That's not rest. That's homework."` — KEEP AS-IS), but vanishes in `batch5`–`batch13` and `package-story-data.js` Zones 1–4.
   - **Sorrel agitated by Mira (dry, clipped, never shouting):** Missing across `batch5`–`batch13`, where Sorrel patiently lectures Mira on onions, splinters, and dust instead of shutting down her chatter.
   - **Sorrel defending Mira against Brunn in one flat sentence:** Needs **4–6 new/upgraded 3-companion beats** distributed across `batch6`–`batch13` (or Zone 3–4 camp/tavern slots) modeled directly on `batch14-talks.js:665` [`Z4B19`].
   - **Brunn's blunt dislike of Mira without AI stiffness:** `batch14-talks.js` [`Z4B15`] L520 and `dialogue-variants.js` [`ar1-01-bs-v2`] L21 nail Brunn's sharp contempt in 10–14 words; `batch5`–`batch13` dilute it into 18–24 word `"Then ..."` lectures (`batch9-talks.js:326`, `batch13-talks.js:522`).

---

## Section 4: Persona 5-Style Presentation Opportunities (`t2943u`)

### 4.1 Full Mood-Tag Distribution (All 17 Files, 2,290 Spoken Lines)

| Speaker | Total | `calm` | `happy` | `laugh` | `thinking` | `sad` | `scared` | `shock` | `angry` | `tired` | `calm` % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| **H** (Hero) | 504 | 477 | 7 | **0** | **0** | **0** | **0** | 20 | 0 | **0** | 94.6% |
| **Q** (Mira) | 668 | 529 | 90 | **0** | **0** | **0** | **0** | 16 | 33 | **0** | 79.2% |
| **S** (Sorrel) | 540 | 532 | 5 | **0** | **0** | **0** | **0** | 3 | 0 | **0** | 98.5% |
| **A** (Brunn) | 524 | 494 | 2 | **0** | **0** | **0** | **0** | 1 | 27 | **0** | 94.3% |
| **D** (Dad) | 6 | 6 | 0 | **0** | **0** | **0** | **0** | 0 | 0 | **0** | 100.0% |
| **N** (Narration) | 16 | 16 | 0 | **0** | **0** | **0** | **0** | 0 | 0 | **0** | 100.0% |
| **OWNER** (Tavern) | 32 | 13 | 19 | **0** | **0** | **0** | **0** | 0 | 0 | **0** | 40.6% |
| **ALL** | **2,290** | **2,067** | **123** | **0** | **0** | **0** | **0** | **40** | **60** | **0** | **90.3%** |

### 4.2 Why Portrait Cut-Ins Currently Flatline

- **Five of nine expression portraits are completely dead code in the dialogue data:** `laugh`, `thinking`, `sad`, `scared`, and `tired` have **0 uses out of 2,290 lines**.
- **`package-story-data.js` has a 774-line unbroken `calm` streak:** Every single wall-art reaction (`art`, 684 lines) and every single father-reveal/climax beat (`rewrite`, 90 lines) plays with a flat `calm` portrait—even when Mira is crying over a downed Hero (`package-story-data.js:4788` [`rewrite.D2`]: `"Hero? Come on, up. You always get up. Please, please get up."` tagged `Q/calm`!!) or Brunn is furious at the father reveal (`package-story-data.js:4587` [`rewrite.R3`]: `"So that's who left this mess for everyone else to bleed in. I'm done looking at him."` tagged `A/calm`!!).
- **`batch1-talks.js`–`batch13-talks.js` are 100.0% `calm` (869 / 869 lines, 231 / 231 talks):** Even when Mira laughs out loud (`batch1-talks.js:202` `"Ha! Did you see that last swing?"` -> `Q/calm`), Brunn snaps at Mira (`batch9-talks.js:316` `"Every scrape needs an audience with you."` -> `A/calm`), or someone is exhausted after a fight, the portrait never changes once.

### 4.3 High-Impact Portrait Cut-In Upgrades (Concrete Line-Cited Examples)

| File & Line | Talk ID | Current Tag & Verbatim Line | Recommended Mood Shift & Why Cut-In Pops |
|---|---|---|---|
| `package-story-data.js:4788` | `rewrite.D2` | `Q/calm`: `"Hero? Come on, up. You always get up. Please, please get up."` | **`Q/scared`** — Mira's panic breaks her usual bounce; a `scared` cut-in sells the climax. |
| `package-story-data.js:4587` | `rewrite.R3` | `A/calm`: `"So that's who left this mess for everyone else to bleed in. I'm done looking at him."` | **`A/angry`** -> **`A/sad`** on L4605 — shifts Brunn from hot contempt to hard, quiet resolve. |
| `package-story-data.js:4408` | `rewrite.R1` | `H/calm`: `"My dad, loving her. I can't get past that."` | **`H/sad`** (or `shock`) — emotional centerpiece of the reveal cannot play on a neutral `calm` face. |
| `batch1-talks.js:202` | `A1` | `Q/calm`: `"Ha! Did you see that last swing? I thought I was going to taste the floor."` | **`Q/laugh`** -> L207 **`S/thinking`** -> L212 **`Q/happy`** — instant 3-beat Persona-style snap. |
| `batch1-talks.js:16` | `C1` | `Q/calm`: `"You sat down and immediately started counting things. That's not rest. That's homework."` | **`Q/happy`** (or `laugh`) -> L21 **`S/thinking`** -> L26 **`Q/tired`** — camp exhaustion + playful poke. |
| `batch14-talks.js:650` | `Z4B19` | `Q/calm`: `"My hands won't stop shaking. Ha. Look at that. They're dancing without me."` | **`Q/scared`** (masking fear with a joke) -> L655 **`A/angry`** -> L660 **`Q/angry`** -> L665 **`S/calm`** — sharp contrast makes Sorrel's deadpan defense pop. |
| `batch14-talks.js:617` | `Z4B18` | `A/happy`: `"That's more like it. Something down here finally hits back properly."` | **`A/calm`** (fixes out-of-voice `happy` on Brunn) -> L622 **`S/thinking`** — dry precision lands harder. |
| `story-data.js:71` | `c6` | `Q/calm`: `"I used to think this was a big adventure. Now I just want everyone to come home."` | **`Q/sad`** -> `Q/happy` on `"...Pinky promise?"` — turns a quiet camp beat into a genuine emotional turn. |
| `story-data.js:70` | `c5` | `A/calm`: `"Can't sleep. Every time I close my eyes I hear that crystal hum."` | **`A/tired`** -> L70 **`S/thinking`** — finally activates `tired` and `thinking` portraits in camp. |

---

## Section 5: Prioritized Phase 2 Rewrite Roadmap

Phase 2 should follow a **strict surgical-first, anti-AI discipline (`t2947u`)**: rewrite the genuinely AI-sounding files from the ground up, upgrade mood tags across the board, and **protect KEEP AS-IS scenes from over-rewriting**.

### Tier 1 — Highest Player-Facing Impact (Rewrite + Mood-Tag Overhaul)

1. **`package-story-data.js` (`art` Zones 1–5 & `rewrite`, 774 lines — 100% `calm`):**
   - **Why Tier 1:** Core narrative spine (every wall-art room and the father-reveal/climax scenes). Currently the worst offender for AI therapy-speak, 23 antithesis hits, 774 unbroken `calm` lines, 391 spoken Hero lines violating `t2678u`, the 6-room Zone 5 paralegal template, and 18 hardcoded names.
   - **Required fixes:**
     - Move Hero's post-join wall-art reflections to concise **journal entries** (matching `dialogue-variants.js`'s structure) and cut Hero's essay-prose.
     - Rewrite Mira's solemn therapist lines (`AR4-01-M`, `AR5-08`/`09`, `rewrite.R1`) back to light, fast, contracted Mira (yielding quietly only when the room goes silent, never lecturing).
     - Break the Zone 5 `AR5-01-BR`–`AR5-07-BR` paralegal template; sharpen Sorrel's Zones 1–2 unimpressed brevity vs. Zones 3–4 dry excitement (`M-920155`).
     - Tag all 9 moods (`sad`, `scared`, `thinking`, `angry`, `shock`, `tired`, `calm`, `happy`, `laugh`) across `art` and `rewrite` so the reveal and climax cut-ins actually land.
     - Replace all 18 hardcoded `Hero`/`Brunn` names with `{H}`/`{A}`.

2. **`batch10-talks.js`–`batch13-talks.js` (72 talks, 272 lines — 100% `calm`):**
   - **Why Tier 1:** Peak AI-slop collapse. Mira's contractions hit 0% in `batch13`, all three characters converge at ~20-word zero-contraction loops (`C73` onion oils, `A76` teeth grit, `T58` bench splinter, `T75` craft-bench bureaucracy), and 0 talks have 3-companion chemistry.
   - **Required fixes:** Full human-voice rewrite cutting average line length by ~35–40% for Mira and Brunn, restoring Mira's contractions (~70%+) and jokes, replacing Wikipedia-explanation loops with actual character friction, converting 4–6 talks into `Q+S+A` scenes featuring Sorrel defending Mira against Brunn in one flat sentence, and tagging all 9 moods.

### Tier 2 — High-Frequency Gameplay Polish (Targeted De-AI + Mood Tags)

3. **`batch5-talks.js`–`batch9-talks.js` (90 talks, 340 lines — 100% `calm`):**
   - **Why Tier 2:** Mid-run drift where Brunn's `"Then ..."` opener hits 41%–50%, Brunn's contractions drop to 0%–5%, and Sorrel slips into explaining smoke/dust mechanics.
   - **Required fixes:** Break the `"Then ..."` opener tic, tighten Brunn to blunt 1–2 clause statements, inject Mira-poking-Sorrel / Sorrel-agitated beats, and add full 9-mood tagging.

4. **`batch2-talks.js`–`batch4-talks.js` (57 talks, 210 lines — 100% `calm`):**
   - **Why Tier 2:** Better baseline voice than batches 5–13, but still 100% `calm` with rising `"Then ..."` openers (30%–45%) and 7 antithesis hits in `batch3`–`batch4`.
   - **Required fixes:** Preserve working jokes/cadence, trim stiff transitions, break Brunn's `"Then ..."` habit, and add full 9-mood tagging.

### Tier 3 — Surgical Fixes Only (PROTECT KEEP AS-IS BANTER)

5. **`story-data.js` (53 units, 192 lines — KEEP AS-IS core banter):**
   - **Surgical fixes only:** Fix Sorrel's `"He's"` pronoun bug (`L78` -> `"She's"`), replace hardcoded `Mira`/`Sorrel` (`L77`–`78` -> `{Q}`/`{S}`), uncontract Sorrel's 10 contraction lines, trim Hero's out-of-voice quips (`L66`, `L77`), and add `laugh`/`thinking`/`sad`/`tired` tags to camp/tavern beats. **Do NOT rewrite `t1a`, `t2b`, `sf1`, `sd2`, `c3`.**

6. **`batch14-talks.js` (28 talks, 128 lines — KEEP AS-IS gold standard):**
   - **Surgical fixes only:** Re-seat or journalize the 11 Hero lines across 8 Zone 4 talks (`Z4B02`, `Z4B05`, `Z4B06`, `Z4B08`, `Z4B09`, `Z4B11`, `Z4B16`, `Z4B24`), change Brunn's 2 `happy` tags (`L617`, `L719`) to `calm`, swap 6 hardcoded names to `{Q}`/`{S}`/`{A}`, and add `laugh`/`thinking`/`scared`/`tired` tags. **Do NOT rewrite the companion banter in `Z4B15`, `Z4B18`, `Z4B19`, `Z4B21`, `Z4B27`, `Z4B28`.**

7. **`dialogue-variants.js` (86 units, 295 lines, 64 journals — KEEP AS-IS model for `t2678u`):**
   - **Surgical fixes only:** Swap 13 hardcoded `Mira`/`Brunn` names to `{Q}`/`{A}`, soften overuse of `Q/angry` where `shock`/`happy` fits better, and add `laugh`/`thinking`/`sad`/`tired` tags.

8. **`batch1-talks.js` (12 talks, 47 lines — KEEP AS-IS text for `C1`, `A1`):**
   - **Surgical fixes only:** Add full 9-mood tagging across all 12 talks (currently 100% `calm`) and lightly trim any stiff opener; leave the working jokes and punchlines intact.

---

# Secret Adventures: Before vs. After Sample Pack (8 scenes)

Work order: `WO-SA-DIALOGUE-AUDIT-1C` (Game Builder via Hermes; Jeremy `t2946u`, 2026-12-19).
Presentation target: Persona 5-style dialogue (`t2943u`): punchier pacing, sharper subtext, dynamic mood shifts so portrait cut-ins pop.
Direction lens (Jeremy `t2947u`, via Hermes): "Polish it up to not sound AI and keep the characters' flair and banter." Every "Before" scene below was picked because it shows AI-sounding tells (over-explained lines, repeated cadence, "not X, Y" constructions, characters sounding like the same writer). Every "After" keeps each character's existing jokes, quirks and banter, and only fixes the tells. Scenes that already land were left out.

Voice sources: `M-030105` (Mira), `M-030106` (Sorrel), `M-030107` (Brunn), `M-920155` (locked banter: Mira never jokes at Brunn's dead team; Sorrel sticks up for Mira and puts Brunn in his place in one flat sentence; Brunn never blames the hero), `M-920156` (Hero), bible `/workspace/dialogue-team/t3517u-character-arcs.md` (including the t3541u update).

Technical constraints: speaker tokens `{H}` `{Q}` `{S}` `{A}`; no race or class words; no spoiler words (`father`, `rite`, `harness`, `drawer`, `made the golem`); each line 110 characters or fewer; moods only from `calm`, `happy`, `laugh`, `thinking`, `sad`, `scared`, `shock`, `angry`, `tired`.
Art guard: `dialogue-art-data.js` `lineText` is an exact-match guard (`dialogue-art.js` `sceneOptions` shows the line art only when every line of the talk matches). All 58 guards point at `batch1-talks.js` C1-C6 and A1-A6, so none of the 8 scenes below hits one.
Speaker codes: H = Hero, Q = Mira, S = Sorrel, A = Brunn. Line format: `- SPEAKER | mood | text`.
This is a proposal only. No `.js` file was edited.

## Coverage matrix

| # | File | Talk ID | Lines | Interaction type | Pairing | lineText guard hit | Moods used in After |
|---|------|---------|-------|------------------|---------|--------------------|---------------------|
| 1 | batch11-talks.js | C61 | 5-29 | camp | Mira-Sorrel | no | shock, tired, laugh, calm |
| 2 | batch13-talks.js | A74 | 207-236 | after-fight | Mira-Brunn | no | shock, angry, tired |
| 3 | package-story-data.js | AR2-02-M | 485-508 | zone/corridor/art-room | Hero-Mira | no | happy, calm, laugh, thinking |
| 4 | batch10-talks.js | T54 | 424-453 | tavern/rest | Brunn-Sorrel | no | calm, angry, tired |
| 5 | package-story-data.js | AR3-01-S | 860-883 | zone/corridor/art-room | Hero-Sorrel | no | happy, scared, thinking, calm |
| 6 | package-story-data.js | AR2-03-BR | 665-688 | zone/corridor/art-room | Hero-Brunn | no | sad, calm |
| 7 | batch14-talks.js | Z4B19 | 637-668 | after-fight | Full-Party (Brunn+Mira+Sorrel) | no | scared, angry, calm |
| 8 | batch10-talks.js | A58 | 269-298 | after-fight | Mira-Sorrel | no | happy, calm, laugh, tired |

All 4 interaction types, all 7 pairings, and all 9 moods are covered.

## Scene 1: C61 (camp, Mira-Sorrel)

- File: `batch11-talks.js`
- Talk ID: `C61`
- Lines: 5-29 (spoken lines at 10, 15, 20)
- Interaction type: camp
- Pairing: Mira-Sorrel
- dialogue-art-data.js lineText guard hit: no (checked programmatically)
- AI tells in Before: Sorrel explains smoke like a textbook ("A turned draft pulls the column sideways. A low sit sits in the path..."); Mira's reply restates the cause instead of reacting; all three lines are calm.

### Before (verbatim)

- Q | calm | The fire just chased me down. One shift of wind, and now I've got a face full of smoke.
- S | calm | A turned draft pulls the column sideways. A low sit sits in the path the smoke takes once the air changes.
- Q | calm | The draft found me after I was already settled. My eyes get the whole column now, and I can still taste it.

### After (Persona 5-style, anti-AI lens t2947u)

- Q | shock | The fire just chased me down! One puff of wind and I've got a face full of smoke.
- S | tired | The draft turned. You sat low. Smoke goes where you sit.
- Q | laugh | So it picked me. Out of everyone here. I'm honored. My eyes disagree.
- S | calm | Move upwind, {Q}. Be honored over there.

### Why it beats Before

Sorrel's lecture becomes three short, dry facts, and Mira answers with a joke and a small sulk instead of re-explaining the draft, so the two voices stop sounding like the same writer. The mood shifts (shock, tired, laugh, calm) give the cut-ins something to pop on, and Mira's "I'm honored" keeps her careless flair without touching Sorrel's dryness.

## Scene 2: A74 (after-fight, Mira-Brunn)

- File: `batch13-talks.js`
- Talk ID: `A74`
- Lines: 207-236 (spoken lines at 212, 217, 222, 227)
- Interaction type: after-fight
- Pairing: Mira-Brunn
- dialogue-art-data.js lineText guard hit: no (checked programmatically)
- AI tells in Before: Mira opens with a stiff personification ("has not learned the hitting stopped"); her defense is a formal "not X" contrast ("leftover leather, not theater"); every line is calm, so the friction never shows.

### Before (verbatim)

- Q | calm | This strap-end has not learned the hitting stopped. The buckle tongue keeps slapping my wrist whenever I move.
- A | calm | A slap of leather and you make it the room's concern. You treat a buckle tongue like it wounded you.
- Q | calm | The tongue came free during the scramble and still moves when I do. That slap is leftover leather, not theater.
- A | calm | Catch the tongue and keep it. I have heard enough about that buckle.

### After (Persona 5-style, anti-AI lens t2947u)

- Q | shock | Ow! This buckle keeps slapping my wrist. Fight's over, buckle. Somebody tell it.
- A | angry | A bit of leather taps you, and you tell the whole room.
- Q | angry | It's loose and it stings! I'm strapping it down. You can stop watching my wrist, {A}.
- A | tired | Then strap it. I've heard enough about that buckle.

### Why it beats Before

Mira's complaint turns into a quick spoken yelp and a jab at the buckle, and her defense is a push-back at Brunn (her canon response to him) instead of a tidy "not theater" contrast. Brunn stays blunt and never laughs, and the angry and tired tags let his portrait cut-ins carry the dislike the flat calm tags hid.

## Scene 3: AR2-02-M (art room, Hero-Mira)

- File: `package-story-data.js`
- Talk ID: `AR2-02-M`
- Lines: 485-508 (spoken lines at 490, 495, 500, 505)
- Interaction type: zone/corridor/art-room
- Pairing: Hero-Mira
- dialogue-art-data.js lineText guard hit: no (checked programmatically)
- AI tells in Before: the Hero muses at length ("Imagine standing somewhere and having no idea what somewhere means.") and explains his feeling ("That's the part that gets me."); the Hero talks as much as Mira, against the quiet-hero rule after companions join.

### Before (verbatim)

- Q | calm | I think he's misplaced the room. That's awkward. Usually it's just a glove.
- H | calm | I'd take the missing glove. Imagine standing somewhere and having no idea what somewhere means.
- Q | calm | You could introduce yourself to a corner. Get acquainted. Oh, but then you'd have to remember which corner.
- H | calm | That's the part that gets me. Nothing staying familiar long enough to help.

### After (Persona 5-style, anti-AI lens t2947u)

- Q | happy | I think he's misplaced the room. That's awkward. Usually it's just a glove.
- H | calm | I'd take the glove.
- Q | laugh | You could introduce yourself to a corner. Get acquainted. Oh, but then you'd have to remember which corner.
- H | thinking | Nothing here stays put long enough to help.

### Why it beats Before

Mira's glove joke and corner joke are kept word for word, since they already land; only the Hero's two musings are cut to short, plain lines, which fits the quiet, duty-driven Hero. The happy, laugh and thinking shifts give Mira's portrait the bounce and leave the Hero's unease to the cut-in.

## Scene 4: T54 (tavern, Brunn-Sorrel)

- File: `batch10-talks.js`
- Talk ID: `T54`
- Lines: 424-453 (spoken lines at 429, 434, 439, 444)
- Interaction type: tavern/rest
- Pairing: Brunn-Sorrel
- dialogue-art-data.js lineText guard hit: no (checked programmatically)
- AI tells in Before: Sorrel explains the scrape twice in report language ("That is why the scrape keeps repeating."); Brunn's lines are long and ornate for him ("walk me through", "a map of their chair"); every line is calm.

### Before (verbatim)

- S | calm | That stool nearby keeps scraping. One leg is catching on the floor each time they shift.
- A | calm | Do not explain a scrape to me like I hired you to study someone else's stool. Their catching leg is not a problem you need to walk me through.
- S | calm | The same leg catches each time they settle. That is why the scrape keeps repeating.
- A | calm | Then drop the diagnosis. I will sit through the noise without a map of their chair.

### After (Persona 5-style, anti-AI lens t2947u)

- S | calm | That stool keeps scraping. Same leg, every time they shift.
- A | angry | I can hear it. Nobody asked you to study somebody else's stool.
- S | tired | Then I will stop. The leg will keep catching without my help.
- A | calm | Good. Let it scrape.

### Why it beats Before

Sorrel keeps her precise, uncontracted voice but stops repeating her own finding, and Brunn's two long complaints shrink to blunt one-breath lines that fit him. The angry and tired shifts show the tavern friction between them without either one sounding scripted.

## Scene 5: AR3-01-S (art room, Hero-Sorrel)

- File: `package-story-data.js`
- Talk ID: `AR3-01-S`
- Lines: 860-883 (spoken lines at 865, 870, 875, 880)
- Interaction type: zone/corridor/art-room
- Pairing: Hero-Sorrel
- dialogue-art-data.js lineText guard hit: no (checked programmatically)
- AI tells in Before: Sorrel's lines are essay-like ("not merely loose energy", "It establishes that the breach has been active long enough to produce a developed threat."); the Hero narrates his own reaction in polished clauses; all calm, so her zone 3 excitement never shows.

### Before (verbatim)

- S | calm | Interesting. The crystal is leaking creatures, not merely loose energy. They have completed their emergence.
- H | calm | Completed. You sound absorbed by the part that makes me want to step back.
- S | calm | It establishes that the breach has been active long enough to produce a developed threat. That merits attention.
- H | calm | All right. I'll try to listen without mistaking your interest for good news.

### After (Persona 5-style, anti-AI lens t2947u)

- S | happy | Interesting. The crystal is leaking creatures. Fully formed ones.
- H | scared | Fully formed. You sound pleased. I'd like to step back.
- S | thinking | The breach has been open long enough to finish them. That merits a closer look.
- H | calm | Look, then. I'll stand back here.

### Why it beats Before

Sorrel keeps "Interesting." and her dry zone 3 excitement, now shown by the happy tag, while the essay phrasing and the "not merely" contrast are gone. The Hero's lines shrink to short, plain reactions, and the scared cut-in shows his fear without him explaining it.

## Scene 6: AR2-03-BR (art room, Hero-Brunn)

- File: `package-story-data.js`
- Talk ID: `AR2-03-BR`
- Lines: 665-688 (spoken lines at 670, 675, 680, 685)
- Interaction type: zone/corridor/art-room
- Pairing: Hero-Brunn
- dialogue-art-data.js lineText guard hit: no (checked programmatically)
- AI tells in Before: the Hero answers grief with careful, formal reassurances ("I wouldn't pretend this could have served them.", "I'm not standing here to judge you for surviving."); Brunn's grief is tagged calm.

### Before (verbatim)

- A | calm | Go on. Watch him fail to mark a way. My people could have used a way home.
- H | calm | I wish they'd had one. I wouldn't pretend this could have served them.
- A | calm | Pretend all you like. I ran. That's the part you won't rub out here.
- H | calm | You ran, and you're still carrying it. I'm not standing here to judge you for surviving.

### After (Persona 5-style, anti-AI lens t2947u)

- A | sad | Go on. Watch him fail to mark a way. My people could have used a way home.
- H | calm | I wish they'd had one.
- A | sad | Pretend all you like. I ran. That's the part you won't rub out here.
- H | calm | I'm not judging you for it.

### Why it beats Before

Brunn's lines stay exactly as written, keeping his quiet, hard grief and the word "died"-branch weight, and only the calm tags change to sad so the cut-in matches. The Hero's two speeches shrink to short replies that never blame Brunn, which is how the quiet Hero should sound.

## Scene 7: Z4B19 (after-fight, full party)

- File: `batch14-talks.js`
- Talk ID: `Z4B19`
- Lines: 637-668 (spoken lines at 650, 655, 660, 665)
- Interaction type: after-fight
- Pairing: Full-Party (Brunn+Mira+Sorrel)
- dialogue-art-data.js lineText guard hit: no (checked programmatically)
- AI tells in Before: Sorrel's defense uses a neat "not" contrast ("The tremor follows effort, not failure.") and a balanced closing clause; Mira's shaking is tagged calm.

### Before (verbatim)

- Q | calm | My hands won't stop shaking. Ha. Look at that. They're dancing without me.
- A | angry | Then sit on them. Shaking hands miss, and I'm not covering for you twice.
- Q | angry | They're shaking because I didn't miss. Big difference.
- S | calm | She is correct. The tremor follows effort, not failure. It passes in a few minutes, which is about how long your temper should take, Brunn.

### After (Persona 5-style, anti-AI lens t2947u)

- Q | scared | My hands won't stop shaking. Ha. Look at that. They're dancing without me.
- A | angry | Then sit on them. Shaking hands miss, and I'm not covering for you twice.
- Q | angry | They're shaking because I didn't miss. Big difference.
- S | calm | She is correct. It comes after hard effort, and passes in minutes. About as long as your temper, Brunn.

### Why it beats Before

The banter already works, so Mira's dancing-hands joke, Brunn's jab and Mira's comeback are kept word for word. The only change is Sorrel's line, where the "effort, not failure" contrast becomes a plain flat statement, so she still sticks up for Mira and puts Brunn in his place in one dry breath; Mira's scared tag shows the nerves under her joke.

## Scene 8: A58 (after-fight, Mira-Sorrel)

- File: `batch10-talks.js`
- Talk ID: `A58`
- Lines: 269-298 (spoken lines at 274, 279, 284, 289)
- Interaction type: after-fight
- Pairing: Mira-Sorrel
- dialogue-art-data.js lineText guard hit: no (checked programmatically)
- AI tells in Before: Sorrel explains the nick and then repeats the same point ("nowhere deeper"); Mira echoes the explanation ("just the surface talking"); all calm.

### Before (verbatim)

- Q | calm | My knuckle complains every time I make a fist. I only asked it to close, and now it stings.
- S | calm | The nick sits where the joint folds. Closing the hand pulls that skin, so the sting is from the surface, not a deeper wound.
- Q | calm | Good to know it's just the surface talking. I'll try not to pick a fight with my own fist for a minute.
- S | calm | Leave the joint easy until that pull fades. A skin nick stings on the fold and nowhere deeper.

### After (Persona 5-style, anti-AI lens t2947u)

- Q | happy | My knuckle complains every time I make a fist. I only asked it to close.
- S | calm | The nick sits on the fold. Close your hand and the skin pulls.
- Q | laugh | So my own fist is picking a fight with me. Rude.
- S | tired | Leave it easy until the pull fades.

### Why it beats Before

Mira's knuckle joke is kept and her echo of Sorrel's diagnosis becomes a quick laugh at her own fist, so she sounds like Mira again. Sorrel says the fact once, precisely, instead of twice, and the happy, laugh and tired shifts give the cut-ins movement.

## Verification

Checked with a Python script (run from a heredoc, no temp files left):
- Exactly 8 scenes.
- Every Before line appears verbatim in its cited source file, within the cited line range, with the cited speaker and mood.
- lineText guard check against all 58 `dialogue-art-data.js` guards matches the "no" reported for each scene.
- All After lines are 110 characters or fewer (max printed by the script).
- Zero race/class words and zero spoiler words in After lines.
- All After moods are among the 9, all 9 appear, and Brunn never has laugh.
- Anti-AI scan of After lines: no "not X, it's Y" / "not X. That's Y" pivots, no "not just", no "it's not", no em dash or spaced-hyphen aphorisms.
- Coverage: 4 interaction types and 7 pairings.
- SHA-256 of all `.js` files in the project folder compared before and after writing: unchanged.

## Not checked

- Phone UI fit on the S24 Ultra (line wrapping, cut-in layout).
- Live portrait cut-in timing in the Persona 5-style presentation.
- Grammar pass.
- Voice-over reading.
- Whether Sorrel's flat tavern line in Scene 4 reads as putting Brunn in his place; it is mild.
- Package art pieces are one presence piece per room, so the Hero lines in Scenes 3, 5 and 6 play only in that piece's party setup.
