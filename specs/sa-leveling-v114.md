# Secret Adventures — Lv 1–50 Leveling Curve & Lv 24–45 Tactical Skill Differentiation Spec (`v114`)

- **Date:** 2026-12-19 04:20 EST (America/New_York)
- **Author:** Design · Progression (Aphrodite group, SlimeTrail Productions)
- **Work Order:** `WO-SA-LVL-DESIGN` (Jeremy `t2942u`)
- **Repo Baseline:** `/workspace/projects/secret-adventures/` (`HEAD 07933e5`, 100% read-only on all runtime & test files)
- **Hard Guardrail Rulings Preserved Verbatim:**
  - `t2905u`: Puzzles, rooms, and dialogue completely untouched.
  - `t2358u` / `t2361u` / `t2343u`: Keep **4 stat points every level** (`LEVEL_POINTS = 4`, `START_POINTS = 10`) and **full HP/MP refill on level-up**.
  - `t3335u`: Keep **16 skills per class (64 total)** with the **exact existing stable skill IDs** (preserving rank icons `<id>`, `<id>2`, `<id>3` and old saves), **Ranks 1–3**, and **active 5-skill loadout**.
  - `t2219u`: Zone bands cap combat scaling; XP dampening applies only past each zone's ten-level mark (`ZONE_MAXLVL`).
  - **Standing Rules:** Phone-first (Samsung S24 Ultra portrait touch), offline, no ads/paywalls, credits `Designed and created by SlimeTrail Productions.`
- **Tagging Convention:** Every new design choice, formula, or effect not in an existing source is marked **[INVENTED]**.

---

## Sources Read (Exact Paths, SHA-256 & Line Counts)

| File | SHA-256 (prefix / full) | Lines | Scope Read |
|---|---|---|---|
| `/workspace/projects/secret-adventures/rules.js` | `a6f18cc6a0c4d019aedaf2ca110b99ddcc9623df29c24b5bb42960b949b8e527` | 741 | L1–160, L565–741 (constants, all 64 `SKILLS`, `rankPow`, `rankMp`, `xpNeed`, `pointsEarned`, `gainXp`, `MONSTERS`, `BOSS`, `ZONE_*`, `encounter`, `roomEncounter`, `Fight`, `overlevelExpMul`, `rewards`) |
| `/workspace/projects/secret-adventures/party.js` | `f5f3fc9b5e683a0ca2771a622dd33c34a03fcfa755d6606c1dffa7fcb058a759` | 1,215 | Targeted grep + L280–339 (`skWhat`, `skillScreen`, `SK_SHY`, `skillsPanel`), L461 (`XP next`), L540–599 (`heroMenu`, `doAct`, win `gainXp`), L1082/1208 (restore) |
| `/workspace/projects/secret-adventures/game.js` | `5be3d33bf02d366d446f311d212e9c168fe732d4418cf133c6f119df5b05d8bc` | 338 | Targeted grep confirming zero XP/level/skill consumer logic |
| `/workspace/projects/secret-adventures/econ.js` | `2371f10343008bfcb827df266c4db50aea83d2afa72e77fe685068426bdee573` | 143 | Targeted grep confirming zero XP/level/skill consumer logic |
| `/workspace/projects/secret-adventures/skill-icons.js` | `9782dd3ddf74b48d25fd23f98613a6ba436829c1be977e046725c2114d163a82` | 159 | L1–40 (`NEW_IDS`, `OLD_IDS`, `svg(id, rank)` / `<id>`, `<id>2`, `<id>3` contract) |
| `/workspace/projects/secret-adventures/tests/leveling_exp_test.js` | — | 182 | Full read (L1–182): all `xpNeed`, `overlevelExpMul`, `ZONE_MINLVL/MAXLVL`, `t2358u` Zone 1 pace, and `pointsEarned` assertions |
| `/workspace/projects/secret-adventures/tests/t3335u_phase2_test.js` | — | 242+ | Test index + skill/rank/loadout/icon assertions (L18–242) |
| `/workspace/projects/secret-adventures/tests/t3335u_phase3_test.js` | — | 60+ | Test index (class combos, Golem chip) |
| `/workspace/projects/secret-adventures-scoping/sa_fights_gear_rebalance_spec.md` | `9328c45eaa154a79dd4ae5ddcc737a80fb16ac258257f8af9f47a4b0472b1058` | 431 | Headings & rebalance alignment check |

---

## Section 1 — Live `Lv 1–50` Leveling Curve & Overlevel Dampening Audit (`t2219u`)

### 1.1 Exact Live Constants & Formulas (`rules.js`)

- **Level Cap & Stat Points (`rules.js` L5, L99):**
  - `CAP = 50`, `START_POINTS = 10`, `LEVEL_POINTS = 4`
  - `pointsEarned(level) = START_POINTS + LEVEL_POINTS * (Math.min(level, CAP) - 1)` (46 at Lv 10, 206 at Lv 50)
- **Live XP Requirement (`rules.js` L104):**
  - `xpNeed(level) = level >= CAP ? Infinity : Math.round(5 * level * level + 25 * level + 30)`
  - Cumulative XP Lv 1 → 50 (`capXP`): **234,220 XP**
- **Level-Up Refill (`rules.js` L143–147):**
  - `gainXp(c, n, hpMul)` adds `n` to `c.xp`, loops `while (c.lvl < CAP && c.xp >= xpNeed(c.lvl))` deducting `xpNeed(c.lvl)` and incrementing `c.lvl`, zeroes `c.xp` at `CAP`, and refills `c.hp = maxHp(c, hpMul); c.mp = maxMp(c);` on any level gained (`t2343u`).
- **Zone Bands & Multipliers (`rules.js` L574, L632):**
  - `ZONE_MINLVL = [0, 1, 10, 20, 30, 40]`
  - `ZONE_MAXLVL = [0, 10, 20, 30, 40, 50]`
  - `ZONE_MUL    = [0, 1, 1.3, 1.7, 2.2, 2.8]`
  - `monsterLevel(zone, plvl, cf) = Math.min(ZONE_MAXLVL[zone], Math.max(ZONE_MINLVL[zone], plvl) + Math.round(3 * (cf || 0)))`
- **Overlevel Dampening (`rules.js` L714):**
  - `overlevelExpMul(plvl, zone) = Math.pow(0.5, Math.max(0, plvl - ZONE_MAXLVL[zone]))`
- **Encounter Pack Size & Monster XP Yield (`rules.js` L636, L646, L715):**
  - `encounter()` rolls `k = 1 + Math.floor(r() * 3)` foes (**mean 2.0 foes**, up to 4 only if hallway foes are weak relative to party).
  - Per-monster XP: `Math.round((6 + m.lvl * 4 * ZONE_MUL[m.zone]) * (m.room ? 2 : 1)) * overlevelExpMul(plvl, m.zone)`
  - Room encounters (`roomEncounter`, L646) grant **2× XP** and **2× gold** (`rewards`, L715).
  - Boss (`Iron Golem`, L624–625): `zone: 5, lvl: 50, room: false` → 566 XP (end-of-game boss).

### 1.2 Live Monster XP Yields by Zone (On-Zone, 1 Foe)

| Zone | Level Band | `ZONE_MUL` | 1-Foe Hallway XP (Min / Mid / Max) | 2-Foe Hallway Mean (Min / Mid / Max) | 1-Foe Room XP (2×) (Min / Mid / Max) |
|---|---|---:|---:|---:|---:|
| Zone 1 | Lv 1–10 | 1.0 | 10 / 30 / 46 | 20 / 60 / 92 | 20 / 60 / 92 |
| Zone 2 | Lv 10–20 | 1.3 | 58 / 84 / 110 | 116 / 168 / 220 | 116 / 168 / 220 |
| Zone 3 | Lv 20–30 | 1.7 | 142 / 176 / 210 | 284 / 352 / 420 | 284 / 352 / 420 |
| Zone 4 | Lv 30–40 | 2.2 | 270 / 314 / 358 | 540 / 628 / 716 | 540 / 628 / 716 |
| Zone 5 | Lv 40–50 | 2.8 | 454 / 510 / 566 | 908 / 1,020 / 1,132 | 908 / 1,020 / 1,132 |

### 1.3 Live Fights-Per-Level Audit (Verified via Read-Only Node Simulation Against Live `rules.js`)

Computed for on-zone play (Band 1 = Z1 Lv 1–10, Band 2 = Z2 Lv 11–20, Band 3 = Z3 Lv 21–30, Band 4 = Z4 Lv 31–40, Band 5 = Z5 Lv 41–49), both deterministic 2-foe hallway (`cf = 0` edge and `cf = 0.5` mid-maze) and 200-run Monte Carlo using live `encounter()` + `Fight.rewards()` + `gainXp()`:

| Band | Levels | Zone | Live Avg Fights/Lvl (`cf=0`) | Live Peak Fights/Lvl (`cf=0`) | Live Band Total (`cf=0`) | Live Avg Fights/Lvl (`cf=0.5`) | Live Band Total (`cf=0.5`) | Live MC 200-Run (`cf=0.5`) | Live Room Avg (2× XP) |
|---|---|---|---:|---:|---:|---:|---:|---:|---:|
| Band 1 | Lv 1–10 (10) | Z1 | 5.71 | 8.48 (Lv 10) | 57.1 | 4.62 | 46.2 | 47.1 (4.71/lvl) | 2.31 |
| Band 2 | Lv 11–20 (10) | Z2 | 9.35 | 11.50 (Lv 20) | 93.5 | 8.49 | 84.9 | 85.5 (8.55/lvl) | 4.25 |
| Band 3 | Lv 21–30 (10) | Z3 | 10.92 | 12.57 (Lv 30) | 109.2 | 10.27 | 102.7 | 102.7 (10.27/lvl) | 5.13 |
| Band 4 | Lv 31–40 (10) | Z4 | 11.34 | 12.61 (Lv 40) | 113.4 | 10.83 | 108.3 | 108.1 (10.81/lvl) | 5.42 |
| Band 5 | Lv 41–49 (9) | Z5 | 11.06 | 11.95 (Lv 49) | 99.5 | 10.62 | 95.6 | 95.9 (10.65/lvl) | 5.31 |
| **Total** | **Lv 1 → 50** | **Z1–5** | **9.65 avg** | **12.61** | **472.7** | **8.93 avg** | **437.6** | **439.3** | **218.8** |

### 1.4 Diagnosed Live Curve Pain Points

1. **Mid-to-Late Game Slog (Bands 2–5):** While Zone 1 (`Lv 1–10`) feels crisp and matches Jeremy's `t2358u` pace (40-run `cf=0` real-fight test: Lv 2 in 3.2, Lv 5 in 16.1, Lv 10 in 50.3 fights), `5*L^2` outruns linear intra-zone monster XP (`6 + 4*L*ZONE_MUL[z]`). Band 2 nearly doubles to **8.5–9.4 fights/lvl**, and Bands 3–5 balloon to **10.3–11.3 fights/lvl** (peaking at **12.61 fights** at Lv 40). Total Lv 1 → 50 requires **~439–473 hallway fights**, which drags heavily in portrait mobile sessions—especially in Zones 4–5 where monster mechanics (`charge`, `dive`, `scales`, `stone`, `venom`, `gaze`, `breath`, `regrow`, `veil`) make every single encounter take significantly more turns.
2. **Zone-End Spike Cliff:** At the top of Zones 2, 3, and 4 (`Lv 20, 30, 40`), fights-per-level spikes to **11.50, 12.57, and 12.61** right before dropping ~20% on entering the next zone.
3. **Overlevel Dampening Works Well As-Is:** `overlevelExpMul = 0.5^max(0, plvl - ZONE_MAXLVL[zone])` keeps 100% XP inside the zone's 10-level band, halves XP at +1 over cap (19.8 f/lvl in Z1, 26.7 in Z3), quarters at +2 (45.7–56.7 f/lvl), and crushes +5/+10 farming (`< 0.001×` at +10). It needs **no formula change**, preserving all 12 `t2219u` anti-farming assertions in `tests/leveling_exp_test.js`.

---

## Section 2 — Proposed `Lv 1–50` Leveling Curve & Overlevel Dampening Formula

### 2.1 Formula Comparison Table (Current vs. Proposed)

| Constant / Function | Live (`rules.js`) | Proposed (`v114`) | Status / Rationale |
|---|---|---|---|
| `CAP` | `50` (L5) | `50` | Unchanged |
| `START_POINTS` / `LEVEL_POINTS` | `10` / `4` (L5, L99) | `10` / `4` | Unchanged (`t2358u` / `t2361u`) |
| Level-up HP/MP refill | Full `maxHp` & `maxMp` (L147) | Full `maxHp` & `maxMp` | Unchanged (`t2343u`) |
| `ZONE_MINLVL` | `[0, 1, 10, 20, 30, 40]` (L574) | `[0, 1, 10, 20, 30, 40]` | Unchanged (`t2219u`) |
| `ZONE_MAXLVL` | `[0, 10, 20, 30, 40, 50]` (L574) | `[0, 10, 20, 30, 40, 50]` | Unchanged (`t2219u`) |
| `ZONE_MUL` | `[0, 1, 1.3, 1.7, 2.2, 2.8]` (L574) | `[0, 1, 1.3, 1.7, 2.2, 2.8]` | Unchanged (keeps monster combat stats & gold loot intact) |
| `overlevelExpMul(plvl, zone)` | `Math.pow(0.5, Math.max(0, plvl - ZONE_MAXLVL[zone]))` (L714) | `Math.pow(0.5, Math.max(0, plvl - ZONE_MAXLVL[zone]))` | Unchanged (`t2219u`; clean anti-farming curve) |
| **`xpNeed(level)`** | `level>=CAP?Infinity:Math.round(5*level*level+25*level+30)` (L104) | **`level>=CAP?Infinity:Math.round(3.8*level*level+18*level+38)`** **[INVENTED]** | Cuts Lv 1→50 grind by **23.7%** (~104 fewer hallway fights), caps peak level at **9.55** fights (never ≥ 10), keeps Lv 1 exact (**60 XP**), and passes `t2358u` Zone 1 pace & zone-entry monotonicity verbatim |

### 2.2 Verified 5-Band Fights-Per-Level Comparison (Current vs. Proposed)

All values verified via read-only Node simulation against live `rules.js` `encounter()`, `monsterLevel()`, and `Fight.rewards()`:

| Band | Levels | Zone | Live Avg (`cf=0`) | **Prop Avg (`cf=0`)** | Live Peak (`cf=0`) | **Prop Peak (`cf=0`)** | Live Avg (`cf=0.5`) | **Prop Avg (`cf=0.5`)** | Live MC 200 (`cf=0.5`) | **Prop MC 200 (`cf=0.5`)** | Delta |
|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Band 1 | Lv 1–10 (10) | Z1 | 5.71 | **4.59** | 8.48 | **6.50** | 4.62 | **3.68** | 47.1 (4.71/lvl) | **37.6 (3.76/lvl)** | -20.1% |
| Band 2 | Lv 11–20 (10) | Z2 | 9.35 | **7.11** | 11.50 | **8.72** | 8.49 | **6.45** | 85.5 (8.55/lvl) | **64.9 (6.49/lvl)** | -24.1% |
| Band 3 | Lv 21–30 (10) | Z3 | 10.92 | **8.27** | 12.57 | **9.52** | 10.27 | **7.78** | 102.7 (10.27/lvl) | **78.2 (7.82/lvl)** | -23.8% |
| Band 4 | Lv 31–40 (10) | Z4 | 11.34 | **8.58** | 12.61 | **9.55** | 10.83 | **8.20** | 108.1 (10.81/lvl) | **81.8 (8.18/lvl)** | -24.3% |
| Band 5 | Lv 41–49 (9) | Z5 | 11.06 | **8.38** | 11.95 | **9.05** | 10.62 | **8.04** | 95.9 (10.65/lvl) | **72.4 (8.05/lvl)** | -24.4% |
| **Total** | **Lv 1 → 50** | **Z1–5** | **472.7** | **360.9** | **12.61** | **9.55** | **437.6** | **333.4** | **439.3** | **335.1** | **-23.7%** |

- **Cumulative `capXP` (Lv 1 → 50):** Live `234,220 XP` → Proposed **`177,527 XP`** (`-24.2%`).
- **Zone-Entry Monotonicity (`leveling_exp_test.js` L17–25, `cf=0`, 2 foes):**
  - Live: `3.00 < 6.72 < 8.91 < 9.78 < 9.94`
  - Proposed: **`3.00 < 5.16 < 6.75 < 7.40 < 7.53`** (strictly increasing — invariant passes untouched!).
- **`t2358u` Zone 1 Real-Fight Pace (`leveling_exp_test.js` L161–171, 40 runs, `cf=0`):**
  - Required windows: Lv 2 in `[1.5, 4]`, Lv 5 in `[10, 20]`, Lv 10 in `[38, 55]`.
  - Proposed: **Lv 2 = 3.2, Lv 5 = 14.3, Lv 10 = 41.0** — passes verbatim!

### 2.3 Key Milestone Levels & Overlevel Dampening Verification

| Level | Zone | Live `xpNeed` | Prop `xpNeed` | Live Fights (`cf=0` / `0.5`) | **Prop Fights (`cf=0` / `0.5`)** |
|---:|---|---:|---:|---:|---:|
| Lv 1 | Z1 | 60 | **60** | 3.00 / 1.67 | **3.00 / 1.67** |
| Lv 2 | Z1 | 100 | **89** | 3.57 / 2.27 | **3.18 / 2.02** |
| Lv 5 | Z1 | 280 | **223** | 5.38 / 4.12 | **4.29 / 3.28** |
| Lv 10 | Z1 | 780 | **598** | 8.48 / 8.48 | **6.50 / 6.50** |
| Lv 15 | Z2 | 1,530 | **1,163** | 9.11 / 8.14 | **6.92 / 6.19** |
| Lv 20 | Z2 | 2,530 | **1,918** | 11.50 / 11.50 | **8.72 / 8.72** |
| Lv 25 | Z3 | 3,780 | **2,863** | 10.74 / 9.95 | **8.13 / 7.53** |
| Lv 30 | Z3 | 5,280 | **3,998** | 12.57 / 12.57 | **9.52 / 9.52** |
| Lv 35 | Z4 | 7,030 | **5,323** | 11.19 / 10.59 | **8.48 / 8.02** |
| Lv 40 | Z4 | 9,030 | **6,838** | 12.61 / 12.61 | **9.55 / 9.55** |
| Lv 45 | Z5 | 11,280 | **8,543** | 11.06 / 10.60 | **8.38 / 8.03** |
| Lv 49 | Z5 | 13,260 | **10,044** | 11.95 / 11.71 | **9.05 / 8.87** |

**Overlevel Dampening with Proposed `xpNeed` (`overlevelExpMul = 0.5^over` unchanged):**
- `+0` over cap (`1.0000×`): Z1 Lv 10 = `6.5 f/lvl`, Z3 Lv 30 = `9.5 f/lvl`
- `+1` over cap (`0.5000×`): Z1 Lv 11 = `15.1 f/lvl`, Z3 Lv 31 = `20.2 f/lvl`
- `+2` over cap (`0.2500×`): Z1 Lv 12 = `34.8 f/lvl`, Z3 Lv 32 = `42.9 f/lvl`
- `+3` over cap (`0.1250×`): Z1 Lv 13 = `79.5 f/lvl`, Z3 Lv 33 = `90.9 f/lvl`
- `+5` over cap (`0.0313×`): Z1 Lv 15 = `404.5 f/lvl`, Z3 Lv 35 = `405.6 f/lvl`

### 2.4 Backward-Compatible Save Rollover Rule **[INVENTED]**

Because `propXpNeed(L) <= liveXpNeed(L)` for all `1 <= L <= 49`, an existing save loaded after updating `rules.js` may hold `c.xp >= xpNeed(c.lvl)` (e.g., `c.lvl = 10, c.xp = 700 > 598`).
- **UI Hazard Caught:** `party.js` L461 renders `["XP next", c.lvl >= R.CAP ? "max" : R.xpNeed(c.lvl) - c.xp]`. Without rollover or clamping, `XP next` would briefly display a negative number until the next fight.
- **Safe Rollover Rule:** On save load (`restore()` / `loadSlot()` in `party.js`), call `R.gainXp(c, 0, hpMul())` for every party member with `c.lvl < R.CAP && c.xp >= R.xpNeed(c.lvl)` (and guard `party.js` L461 with `Math.max(0, R.xpNeed(c.lvl) - c.xp)`). `gainXp`'s existing `while` loop (`rules.js` L144) cleanly grants the earned level(s), refills HP/MP, preserves excess XP, and unlocks any reached stat points & skill picks with zero data loss.

---

## Section 3 — Live Audit of `Lv 24–45` Skills & Existing Combat Effect Handlers

### 3.1 Existing Combat Effect Handlers in Live `rules.js`

| Handler / Primitive | Live `rules.js` Line(s) | Exact Live Behavior | Live Consumers |
|---|---|---|---|
| `fx: "break"` | L666, L671, L676, L711 | Sets `mfx.get(f).brk = 3` on surviving foes; reduces target `def` by 30% (`* 0.7`) for 3 turns | `sunder` (W15), `piercing` (A15) |
| `fx: "poison"` | L676, L711 | Sets `mfx.get(f).psn = 3`; deals `6%` monster max HP/turn (`3%` on bosses: `mm.boss ? 0.5 : 1`) for 3 turns | `poison` (R1), `venomfang` (R24) |
| `fx: "stagger"` | L676, L701, L711 | Sets `mfx.get(f).stg = 1`; reduces monster `atk` by 20% (`* 0.8`) for 1 turn | `bash` (W1), `pin` (A1), `frost` (M1) |
| `fx: "bulwark"` | L670, L701, L711 | Guard skill; `gbuf[ci] = {fx:"bulwark", t:3}` → `+25%` caster DEF for 3 turns | `bulwark` (W21) |
| `fx: "eagle"` | L655, L670, L711 | Guard skill; `gbuf[ci] = {fx:"eagle", t:3}` → `+20%` crit chance for 3 turns (capped 95%) | `eagle` (A21) |
| `fx: "ward"` | L670, L701, L711 | Guard skill; `gbuf[ci] = {fx:"ward", t:3}` → reflects `25%` of incoming damage back to attacker for 3 turns | `ward` (M24) |
| `fx: "vanish"` + `hide: 1` | L660, L670 | Rogue guard skill; hides rogue with `hiddenMul[ci] = 2.3` (vs `HIDE_MUL = 2.0`) and cures venom/burn | `vanish` (R21) |
| `k: "heal"` | L668–669 | Heals chosen ally (or lowest HP%) for `Math.round(magicPower(c) * sp)` and cures venom/burn | `mend` (M1), `renew` (M18), `greatmend` (M33) |
| `all: 1` | L671 | Applies skill to all living foes | AoE skills across all 4 classes |

**Live Bug Caught (`rules.js` L676–677):** L676 appends `t += ". Armor broken!" / ". Poisoned!" / ". Staggered!"`, and then L677 immediately overwrites `t = c.name + ...`, silently discarding the status message! Hephaestus should append the status suffix *after* building `t` on L677.

### 3.2 Complete Live Audit of All 28 `Lv 24–45` Skills (`rules.js` L25–28)

Live scaling formulas: `rankPow(s, r) = s.p * (1 + 0.2*(r-1))` (L42); `rankMp(s, r) = s.mp + Math.floor(s.mp * 0.05*(r-1) + 1e-9)` (L41).

| Class (Line) | Lv | Stable `id` | Name | `k` | Target | Live `fx` | Live `rankPow` (R1/R2/R3) | Live `rankMp` (R1/R2/R3) | Audit Verdict |
|---|---:|---|---|---|---|---|---:|---:|---|
| Warrior (L25) | 24 | `crush` | Skull Crusher | `phys` | 1 foe | none | 3.5 / 4.2 / 4.9 | 10 / 10 / 11 | **CLONE** (plain multiplier) |
| Warrior (L25) | 27 | `earth` | Earthsplitter | `phys` | All | none | 2.4 / 2.88 / 3.36 | 12 / 12 / 13 | **CLONE** (plain AoE) |
| Warrior (L25) | 30 | `lion` | Lion Strike | `phys` | 1 foe | none | 3.6 / 4.32 / 5.04 | 12 / 12 / 13 | **CLONE** (plain multiplier) |
| Warrior (L25) | 33 | `steelstorm` | Storm of Steel | `phys` | All | none | 2.8 / 3.36 / 3.92 | 13 / 13 / 14 | **CLONE** (plain AoE) |
| Warrior (L25) | 36 | `colossus` | Colossus Blow | `phys` | 1 foe | none | 4.0 / 4.8 / 5.6 | 13 / 13 / 14 | **CLONE** (plain multiplier) |
| Warrior (L25) | 39 | `warlord` | Warlord's Wrath | `phys` | All | none | 3.2 / 3.84 / 4.48 | 15 / 15 / 16 | **CLONE** (plain AoE) |
| Warrior (L25) | 45 | `worldbreaker` | Worldbreaker | `phys` | 1 foe | none | 4.8 / 5.76 / 6.72 | 16 / 16 / 17 | **CLONE** (plain multiplier) |
| Rogue (L26) | 24 | `venomfang` | Venom Fang | `phys` | 1 foe | `poison` | 3.0 / 3.6 / 4.2 | 9 / 9 / 9 | Has `poison` (no rank/combo scaling) |
| Rogue (L26) | 27 | `nightblades` | Night Blades | `phys` | All | none | 2.3 / 2.76 / 3.22 | 10 / 10 / 11 | **CLONE** (plain AoE) |
| Rogue (L26) | 30 | `heartseeker` | Heartseeker | `phys` | 1 foe | none | 3.6 / 4.32 / 5.04 | 11 / 11 / 12 | **CLONE** (plain multiplier) |
| Rogue (L26) | 33 | `shadowdance` | Shadow Dance | `phys` | All | none | 2.7 / 3.24 / 3.78 | 12 / 12 / 13 | **CLONE** (plain AoE) |
| Rogue (L26) | 36 | `deathmark` | Death Mark | `phys` | 1 foe | none | 4.0 / 4.8 / 5.6 | 12 / 12 / 13 | **CLONE** (plain multiplier) |
| Rogue (L26) | 39 | `eclipse` | Eclipse Cut | `phys` | All | none | 3.2 / 3.84 / 4.48 | 14 / 14 / 15 | **CLONE** (plain AoE) |
| Rogue (L26) | 45 | `nightfall` | Nightfall | `phys` | 1 foe | none | 4.8 / 5.76 / 6.72 | 16 / 16 / 17 | **CLONE** (plain multiplier) |
| Archer (L27) | 24 | `longshot` | Longshot | `phys` | 1 foe | none | 3.5 / 4.2 / 4.9 | 9 / 9 / 9 | **CLONE** (plain multiplier) |
| Archer (L27) | 27 | `thorns` | Thorn Rain | `phys` | All | none | 2.3 / 2.76 / 3.22 | 10 / 10 / 11 | **CLONE** (plain AoE) |
| Archer (L27) | 30 | `huntmark` | Hunter's Mark | `phys` | 1 foe | none | 3.6 / 4.32 / 5.04 | 11 / 11 / 12 | **CLONE** (plain multiplier) |
| Archer (L27) | 33 | `tempest` | Arrow Tempest | `phys` | All | none | 2.7 / 3.24 / 3.78 | 12 / 12 / 13 | **CLONE** (plain AoE) |
| Archer (L27) | 36 | `sunshot` | Sun Arrow | `phys` | 1 foe | none | 4.0 / 4.8 / 5.6 | 12 / 12 / 13 | **CLONE** (plain multiplier) |
| Archer (L27) | 39 | `meteor` | Meteor Volley | `phys` | All | none | 3.2 / 3.84 / 4.48 | 14 / 14 / 15 | **CLONE** (plain AoE) |
| Archer (L27) | 45 | `comet` | Comet Arrow | `phys` | 1 foe | none | 4.8 / 5.76 / 6.72 | 16 / 16 / 17 | **CLONE** (plain multiplier) |
| Mage (L28) | 24 | `ward` | Arcane Ward | `guard` | Self/Party | `ward` | 1.0 / 1.2 / 1.4 | 6 / 6 / 6 | Has `ward` (no rank scaling) |
| Mage (L28) | 27 | `fallstar` | Falling Star | `magic` | 1 foe | none | 3.2 / 3.84 / 4.48 | 10 / 10 / 11 | **CLONE** (plain multiplier) |
| Mage (L28) | 30 | `blizzard` | Blizzard | `magic` | All | none | 2.5 / 3.0 / 3.5 | 11 / 11 / 12 | **CLONE** (plain AoE) |
| Mage (L28) | 33 | `greatmend` | Great Mend | `heal` | 1 ally | none | 3.4 / 4.08 / 4.76 | 13 / 13 / 14 | Plain bigger `Mend` (no splash) |
| Mage (L28) | 36 | `sunfire` | Sunfire | `magic` | 1 foe | none | 4.0 / 4.8 / 5.6 | 12 / 12 / 13 | **CLONE** (plain multiplier) |
| Mage (L28) | 39 | `maelstrom` | Maelstrom | `magic` | All | none | 3.2 / 3.84 / 4.48 | 15 / 15 / 16 | **CLONE** (plain AoE) |
| Mage (L28) | 45 | `starfall` | Starfall | `magic` | 1 foe | none | 4.8 / 5.76 / 6.72 | 16 / 16 / 17 | **CLONE** (plain multiplier) |

**Summary:** **25 of 28** `Lv 24–45` skills are pure power-multiplier clones (7/7 Warrior, 6/7 Rogue, 7/7 Archer, 5/7 Mage), and the remaining 3 (`venomfang`, `ward`, `greatmend`) have zero rank-scaled tactical depth. Worse, Warrior, Rogue, and Archer have identical Lv 36 (`p: 4.0`), Lv 39 (`p: 3.2 all`), and Lv 45 (`p: 4.8`) stats with zero mechanical distinction!

---

## Section 4 — Proposed `Lv 24–45` Tactical Skill Differentiation (All 4 Classes) **[INVENTED]**

### 4.1 Schema & Compatibility Contract
- **100% Preserved Verbatim:** All 64 stable `id`s (16 per class), `n` (preserving `SK_SHY` soft-hyphenation in `party.js` L305–308 and all 192 icons in `skill-icons.js`), `k`, `lv`, `all`, `hide` (only `smoke` and `vanish`), base `p`, and base `mp`.
- **Zero New Save Fields:** Every tactical effect lives statically on `SKILLS[cls]` via `fx` (existing property) plus optional `hits` (`2` or `3` for multi-hit skills) and optional secondary tag `fx2` (only for `worldbreaker` and `huntmark`). Effect strength scales from the character's already-saved `skillRank(c, s.id)` (`1..3`).
- **Loadout Compatibility:** Because `p`, `k`, `all`, and `hide` are unchanged, `skillScore`, `strongest5`, `autoSlot`, `migrateSkills`, and `t3335u_phase2_test.js` L81/L240–241 stay 100% compatible.
- **No Cooldowns Added:** Secret Adventures combat is MP-gated (no cooldown bar on the S24 Ultra portrait fight menu). All pacing stays cleanly governed by `rankMp` and buff/debuff turn durations (`t` in `mfx` / `gbuf`).

### 4.2 Tactical Effect Primitives (Reused + Minimal New Hooks) **[INVENTED]**

| `fx` Key | Status | Exact Mechanical Rule (Rank 1 / Rank 2 / Rank 3) |
|---|---|---|
| `break` | Existing (extended) | Reduces surviving target `def` by `30%` (`* 0.7`) for `2 / 3 / 3` turns (AoE) or `3 / 4 / 4` turns (single-target). |
| `poison` | Existing (extended) | Deals `6%` monster max HP/turn (`3%` on bosses) for `2 / 3 / 3` turns (AoE) or `3 / 4 / 4` turns (single). **Venom Fang combo:** `+20% / +30% / +40%` direct hit damage if target is already poisoned (`mfx.psn > 0`). |
| `stagger` | Existing (extended) | Reduces surviving target `atk` by `20% / 25% / 30%` for `1 / 1 / 2` turns (store `{stg: turns, stgMul: 0.8/0.75/0.7}` in `mfx`). |
| `ward` | Existing (extended) | Guard skill. Reflects `25% / 35% / 45%` of incoming damage for `3` turns. Target scope: **R1** caster; **R2** caster + lowest-HP ally; **R3** whole party! |
| `execute` | **New** | Deals `+25% / +35% / +45%` bonus damage to targets at `<= 40%` max HP (counters enraged Ogre Warlord & Iron Golem core blaze). On `comet`, also ignores `guarded()` (`shell`/`veil` 0.5× shield). |
| `crit` | **New** | Adds `+20% / +30% / +40%` bonus crit chance on this skill (`phys` uses `CRIT_MUL = 1.75`; `magic` uses `MCRIT_MUL = 1.5`, capped at `0.95`). On `heartseeker` from hiding, adds `+0.25` to hidden crit multiplier. |
| `drain` | **New** | Heals caster for `20% / 25% / 30%` of total damage dealt (capped at `maxHp`). At **R3**, also cures caster's venom/burn. |
| `pierce` | **New** | Ignores `40% / 55% / 70%` of target `def`. Physical `pierce` bypasses `stone` skill blunting (`STONE_SKILL`); magic `pierce` (`starfall`) bypasses `scales` spell-reflect (`REFLECT_KEEP/BACK`). On `nightfall` from hiding, also refunds `30%` MP. |
| `siphon` | **New** | Refunds `25% / 35% / 45%` of skill MP cost (rounded) on hit, plus `+15%` bonus MP refund if any target is defeated by the skill. |
| `multi` | **New** (`hits: 2|3`) | Splits strike into `hits` independent hits per target (each rolling variance & crit separately): `hits: 2` uses `0.52 / 0.55 / 0.58 × rankPow` per hit; `hits: 3` uses `0.36 / 0.38 / 0.40 × rankPow` per hit. |
| `fortify` | **New** | Offensive tanking: deals full damage and grants caster existing `gbuf` `bulwark` (`+25%` DEF) for `1 / 2 / 3` turns. |
| `splash` | **New** (Heal) | Heals chosen ally for full `magicPower * sp` (curing venom/burn) PLUS heals all other living allies for `35% / 45% / 55%` of that heal (and cures their venom/burn at **R2+**). |

### 4.3 Warrior (`Lv 24–45` — 7 Skills) **[INVENTED]**

| Lv | `id` / Name | Tactical Role | `rules.js` Fields Added | R1 / R2 / R3 Effect Scaling | `rankPow` (R1/2/3) | `rankMp` (R1/2/3) | Short Card Note (`skWhat`, ≤ 44 chars) |
|---:|---|---|---|---|---:|---:|---|
| 24 | `crush` Skull Crusher | Boss/elite ATK mitigator | `fx:"stagger"` | `-20% / -25% / -30%` foe ATK (`1/1/2t`) | 3.5 / 4.2 / 4.9 | 10 / 10 / 11 | `Hits 1 foe · Staggers (-ATK)` |
| 27 | `earth` Earthsplitter | Pack armor shredder | `fx:"break"` | `-30%` DEF on **all** foes (`2/3/3t`) | 2.4 / 2.88 / 3.36 | 12 / 12 / 13 | `Hits all foes · Breaks armor (-30% DEF)` |
| 30 | `lion` Lion Strike | Frontline sustain bruiser | `fx:"drain"` | Heals self `20% / 25% / 30%` dmg (R3 cures) | 3.6 / 4.32 / 5.04 | 12 / 12 / 13 | `Hits 1 foe · Drains HP to heal self` |
| 33 | `steelstorm` Storm of Steel | Twin-hit crit AoE | `fx:"multi",hits:2` | 2 hits/foe (`0.52/0.55/0.58×`), each crits | 2.8 / 3.36 / 3.92 | 13 / 13 / 14 | `Hits all foes twice · Separate crit rolls` |
| 36 | `colossus` Colossus Blow | Stone/Golem armor breaker | `fx:"pierce"` | Ignores `40/55/70%` DEF + `stone` resist | 4.0 / 4.8 / 5.6 | 13 / 13 / 14 | `Hits 1 foe · Pierces DEF & stone skin` |
| 39 | `warlord` Warlord's Wrath | Offensive tanking AoE | `fx:"fortify"` | AoE + grants self `bulwark` (`+25% DEF, 1/2/3t`) | 3.2 / 3.84 / 4.48 | 15 / 15 / 16 | `Hits all foes · Grants +25% DEF` |
| 45 | `worldbreaker` Worldbreaker | Capstone boss finisher | `fx:"execute",fx2:"break"` | `+25/35/45%` vs `<=40%` HP + `break` (`3t`) | 4.8 / 5.76 / 6.72 | 16 / 16 / 17 | `Hits 1 foe · Execute <=40% HP + Break` |

### 4.4 Rogue (`Lv 24–45` — 7 Skills) **[INVENTED]**

| Lv | `id` / Name | Tactical Role | `rules.js` Fields Added | R1 / R2 / R3 Effect Scaling | `rankPow` (R1/2/3) | `rankMp` (R1/2/3) | Short Card Note (`skWhat`, ≤ 44 chars) |
|---:|---|---|---|---|---:|---:|---|
| 24 | `venomfang` Venom Fang | Poison payoff combo | `fx:"poison"` (keep + combo) | Poison `3/4/4t` + `+20/30/40%` vs poisoned | 3.0 / 3.6 / 4.2 | 9 / 9 / 9 | `Hits 1 foe · Poison; bonus vs poisoned` |
| 27 | `nightblades` Night Blades | Pack poison spreader | `fx:"poison"` | Poison `6%/t` (`3%` boss) to **all** (`2/3/3t`) | 2.3 / 2.76 / 3.22 | 10 / 10 / 11 | `Hits all foes · Poisons all targets` |
| 30 | `heartseeker` Heartseeker | Crit / stealth burst | `fx:"crit"` | `+20/30/40%` crit (`+0.25×` if hidden) | 3.6 / 4.32 / 5.04 | 11 / 11 / 12 | `Hits 1 foe · High crit; boosted in stealth` |
| 33 | `shadowdance` Shadow Dance | MP tempo engine AoE | `fx:"siphon"` | Refunds `25/35/45%` MP (`+15%` on kill) | 2.7 / 3.24 / 3.78 | 12 / 12 / 13 | `Hits all foes · Refunds MP (+kill bonus)` |
| 36 | `deathmark` Death Mark | Enrage/boss finisher | `fx:"execute"` | `+25/35/45%` dmg vs targets `<=40%` HP | 4.0 / 4.8 / 5.6 | 12 / 12 / 13 | `Hits 1 foe · Execute bonus <=40% HP` |
| 39 | `eclipse` Eclipse Cut | Pack-wide disruptor | `fx:"stagger"` | `-20/25/30%` ATK to **all** foes (`1/1/2t`) | 3.2 / 3.84 / 4.48 | 14 / 14 / 15 | `Hits all foes · Staggers all (-ATK)` |
| 45 | `nightfall` Nightfall | Capstone stealth piercer | `fx:"pierce"` | Ignores `40/55/70%` DEF + `stone`; `30%` MP back if hidden | 4.8 / 5.76 / 6.72 | 16 / 16 / 17 | `Hits 1 foe · Pierces DEF; stealth refund` |

### 4.5 Archer (`Lv 24–45` — 7 Skills) **[INVENTED]**

| Lv | `id` / Name | Tactical Role | `rules.js` Fields Added | R1 / R2 / R3 Effect Scaling | `rankPow` (R1/2/3) | `rankMp` (R1/2/3) | Short Card Note (`skWhat`, ≤ 44 chars) |
|---:|---|---|---|---|---:|---:|---|
| 24 | `longshot` Longshot | Armor-piercing snipe | `fx:"pierce"` | Ignores `40/55/70%` DEF + `stone` resist | 3.5 / 4.2 / 4.9 | 9 / 9 / 9 | `Hits 1 foe · Pierces DEF & stone skin` |
| 27 | `thorns` Thorn Rain | Barbed AoE DoT | `fx:"poison"` | Poison `6%/t` (`3%` boss) to **all** (`2/3/3t`) | 2.3 / 2.76 / 3.22 | 10 / 10 / 11 | `Hits all foes · Barbs poison all foes` |
| 30 | `huntmark` Hunter's Mark | Team setup + self crit | `fx:"break",fx2:"eagle"` | `break` (`-30% DEF, 3/4/4t`) + `eagle` (`+20% crit, 1/2/2t`) | 3.6 / 4.32 / 5.04 | 11 / 11 / 12 | `Hits 1 foe · Breaks DEF + Eagle crit` |
| 33 | `tempest` Arrow Tempest | 3-hit crit-fishing AoE | `fx:"multi",hits:3` | 3 hits/foe (`0.36/0.38/0.40×`), each crits | 2.7 / 3.24 / 3.78 | 12 / 12 / 13 | `Hits all foes 3× · Separate crit rolls` |
| 36 | `sunshot` Sun Arrow | Precision crit nuke | `fx:"crit"` | `+20/30/40%` bonus crit (stacks w/ Eagle) | 4.0 / 4.8 / 5.6 | 12 / 12 / 13 | `Hits 1 foe · High crit (stacks w/ Eagle)` |
| 39 | `meteor` Meteor Volley | Concussive AoE control | `fx:"stagger"` | `-20/25/30%` ATK to **all** foes (`1/1/2t`) | 3.2 / 3.84 / 4.48 | 14 / 14 / 15 | `Hits all foes · Staggers all (-ATK)` |
| 45 | `comet` Comet Arrow | Shield-bypass finisher | `fx:"execute"` | `+25/35/45%` vs `<=40%` HP + bypasses `shell/veil` | 4.8 / 5.76 / 6.72 | 16 / 16 / 17 | `Hits 1 foe · Execute; ignores shields` |

### 4.6 Mage (`Lv 24–45` — 7 Skills) **[INVENTED]**

| Lv | `id` / Name | Tactical Role | `rules.js` Fields Added | R1 / R2 / R3 Effect Scaling | `rankPow` (R1/2/3) | `rankMp` (R1/2/3) | Short Card Note (`skWhat`, ≤ 44 chars) |
|---:|---|---|---|---|---:|---:|---|
| 24 | `ward` Arcane Ward | Scaling party reflect | `fx:"ward"` (keep + scale) | Reflects `25/35/45%` dmg (`3t`); R1 self, R2 +lowest, R3 party | 1.0 / 1.2 / 1.4 | 6 / 6 / 6 | `Guards party · Reflects dmg (R3 all)` |
| 27 | `fallstar` Falling Star | Arcane armor shatter | `fx:"break"` | `break` (`-30% DEF, 3/4/4t`) on target | 3.2 / 3.84 / 4.48 | 10 / 10 / 11 | `Magic, 1 foe · Breaks armor (-30% DEF)` |
| 30 | `blizzard` Blizzard | Pack freeze control | `fx:"stagger"` | `-20/25/30%` ATK to **all** foes (`1/1/2t`) | 2.5 / 3.0 / 3.5 | 11 / 11 / 12 | `Magic, all foes · Staggers all (-ATK)` |
| 33 | `greatmend` Great Mend | Party splash healer | `fx:"splash"` | Full heal + cure 1 ally; `35/45/55%` splash to others (R2+ cures all) | 3.4 / 4.08 / 4.76 | 13 / 13 / 14 | `Heals 1 ally + splashes & cures party` |
| 36 | `sunfire` Sunfire | Spell-crit nuke | `fx:"crit"` | `+20/30/40%` spell crit (`1.5×`, stacks w/ combo) | 4.0 / 4.8 / 5.6 | 12 / 12 / 13 | `Magic, 1 foe · High spell crit chance` |
| 39 | `maelstrom` Maelstrom | MP-sustaining AoE | `fx:"siphon"` | Refunds `25/35/45%` MP (`+15%` on kill) | 3.2 / 3.84 / 4.48 | 15 / 15 / 16 | `Magic, all foes · Refunds MP (+kill)` |
| 45 | `starfall` Starfall | Anti-reflect capstone | `fx:"pierce"` | Ignores `40/55/70%` DEF + bypasses `scales` reflect | 4.8 / 5.76 / 6.72 | 16 / 16 / 17 | `Magic, 1 foe · Pierces DEF & scales` |

### 4.7 5-Skill Loadout Synergy Verification (Lv 30 / Lv 40 / Lv 50)

- **Warrior:**
  - *Lv 30:* `earth` (AoE break) + `lion` (self-sustain) + `crush` (boss stagger) + `bulwark` (guard) + `whirl`/`sunder` → zero overlap.
  - *Lv 40:* `warlord` (AoE + fortify) + `colossus` (stone/DEF pierce) + `steelstorm` (2-hit crit AoE) + `lion` (drain) + `earth` (AoE break).
  - *Lv 50:* `worldbreaker` (execute + break) + `colossus` (Golem DEF pierce) + `warlord` (AoE + fortify) + `lion` (sustain) + `crush` or `steelstorm` (stagger vs. pack crit).
- **Rogue:**
  - *Lv 30:* `vanish` (2.3× stealth + cure) + `heartseeker` (stealth crit burst) + `nightblades` (AoE poison) + `venomfang` (poison combo) + `assassin`.
  - *Lv 40:* `vanish` + `deathmark` (execute) + `eclipse` (AoE stagger) + `shadowdance` (MP siphon) + `heartseeker` or `venomfang`.
  - *Lv 50:* `vanish` + `nightfall` (stealth DEF pierce + MP refund) + `deathmark` (execute) + `eclipse` (AoE stagger) + `shadowdance` (MP engine).
- **Archer:**
  - *Lv 30:* `eagle` (+20% crit guard) + `huntmark` (break + eagle) + `longshot` (DEF pierce) + `thorns` (AoE poison) + `scatter`.
  - *Lv 40:* `meteor` (AoE stagger) + `tempest` (3-hit crit AoE) + `sunshot` (crit nuke) + `huntmark` (break + eagle) + `longshot` (pierce).
  - *Lv 50:* `comet` (execute + shield bypass) + `sunshot` (crit nuke) + `meteor` (AoE stagger) + `tempest` (3-hit AoE) + `huntmark` (setup).
- **Mage:**
  - *Lv 30:* `ward` (reflect guard) + `blizzard` (AoE stagger) + `fallstar` (DEF break) + `renew` (heal) + `chain`.
  - *Lv 40:* `greatmend` (party splash heal) + `maelstrom` (MP siphon AoE) + `sunfire` (spell crit) + `blizzard` (AoE stagger) + `ward` (R2/R3 party reflect).
  - *Lv 50:* `greatmend` (party heal/cure) + `starfall` (anti-scales DEF pierce) + `maelstrom` (MP AoE) + `sunfire` (spell crit) + `ward` (R3 full-party reflect vs. Golem sweep).

---

## Section 5 — Implementation Handoff Checklist for Hephaestus

### 5.1 Exact Edits in `/workspace/projects/secret-adventures/rules.js`
1. **`xpNeed(level)` (L104):**
   - Replace `Math.round(5*level*level+25*level+30)` with `Math.round(3.8*level*level+18*level+38)`.
   - **Keep exact prefix** `function xpNeed(level){return level>=CAP?Infinity:` so `tests/mutations4.py` L9 stays intact.
2. **`SKILLS` (L25–28):**
   - Add the `fx` (and `hits` / `fx2` where specified) fields from Section 4.3–4.6 to the 28 `Lv 24–45` skill objects. Do **not** alter `id`, `n`, `k`, `p`, `mp`, `all`, `lv`, or `hide`.
3. **`Fight.prototype.crit` & `Fight.prototype.spell` (L655, L658):**
   - Accept optional `bonusCrit` parameter (`0` default) so `fx: "crit"` adds `+0.20 / +0.30 / +0.40` cleanly on the existing `this.cr` RNG stream (zero RNG drift when `bonusCrit === 0`).
4. **`Fight.prototype.act` (L667–677):**
   - Read `const rk = skillRank(c, s.id);` once per skill cast.
   - **Heal branch (L668–669):** if `s.fx === "splash"`, also heal all other living allies for `Math.round(h * [0, 0.35, 0.45, 0.55][rk])` and cure their venom/burn when `rk >= 2`.
   - **Guard branch (L670):** for `s.fx === "ward"`, store `{fx: "ward", t: 3, pct: [0, 0.25, 0.35, 0.45][rk]}` on caster (R1), caster + lowest-HP living ally (R2), or all living allies (R3).
   - **Damage branch (L671–677):**
     - Handle `fx: "pierce"` (effective `def * (1 - [0, 0.40, 0.55, 0.70][rk])`, skip `STONE_SKILL` on `phys`, skip `scales` reflect on `magic`).
     - Handle `fx: "multi"` (`hits: 2` → `[0, 0.52, 0.55, 0.58][rk]`; `hits: 3` → `[0, 0.36, 0.38, 0.40][rk]` per hit, looping `hits` times per living target).
     - Handle `fx: "execute"` (`f.hp <= f.max * 0.4` → multiply hit by `[1, 1.25, 1.35, 1.45][rk]`; if `s.id === "comet"`, skip `guarded(this, f)` 0.5× reduction).
     - Handle `fx: "poison"` combo on `venomfang` (`mfx.get(f)?.psn > 0` → `[1, 1.2, 1.3, 1.4][rk]`).
     - Handle `fx: "crit"` (pass `[0, 0.2, 0.3, 0.4][rk]` to `crit`/`spell`; on `heartseeker` with `wasHid`, add `+0.25` to hidden crit multiplier).
     - Handle `fx: "drain"` (heal caster `Math.round(tot * [0, 0.20, 0.25, 0.30][rk])`, cure caster if `rk === 3`).
     - Handle `fx: "siphon"` (refund `Math.round(paidMp * ([0, 0.25, 0.35, 0.45][rk] + (anyKill ? 0.15 : 0)))` capped at `maxMp(c)`; also `nightfall` with `wasHid` refunds `Math.round(paidMp * 0.30)`).
     - Handle `fx: "fortify"` (set `gbuf[ci] = {fx: "bulwark", t: rk}`) and `fx2: "eagle"` on `huntmark` (set `gbuf[ci] = {fx: "eagle", t: rk >= 2 ? 2 : 1}`).
     - Handle `mfx` application for `break` (`s.all ? (rk >= 2 ? 3 : 2) : (rk >= 2 ? 4 : 3)`), `poison` (same), `stagger` (`stg: rk === 3 ? 2 : 1, stgMul: [1, 0.8, 0.75, 0.7][rk]`), and `fx2: "break"` on `worldbreaker`.
     - **Fix live L676–677 log bug:** append status text (`Armor broken!`, `Poisoned!`, `Staggered!`, `Drained +X HP`, `+X MP`) *after* constructing `t` on L677!
5. **`Fight.prototype.monstersTurn` (L701, L711):**
   - Use `mfx.get(m).stgMul || 0.8` for stagger ATK reduction (L701).
   - Use `gbuf[ci].pct || 0.25` for ward reflect share (L701).

### 5.2 Minimal Optional Hooks in `/workspace/projects/secret-adventures/party.js`
- **Save XP Rollover (L461 & `restore()`/`loadSlot()`):** Run `R.gainXp(c, 0, hpMul())` on load if `c.lvl < R.CAP && c.xp >= R.xpNeed(c.lvl)`, and display `Math.max(0, R.xpNeed(c.lvl) - c.xp)` at L461.
- **Skill Pick Card Copy (L291, `skWhat`):** Pass `fx` (and `hits`) from `d` into `skWhat()` so phone players see a concise ≤ 44-char tactical note (column 8 of Section 4.3–4.6) on each pick card.

### 5.3 Save-Compatibility & Unit/Monte Carlo Verification Targets
- **Existing Tests Requiring Formula Expectation Update:**
  - `tests/leveling_exp_test.js` L140–143: update exact formula assertion from `5*l*l + 25*l + 30` / `[60, 100, 280, 780]` to `3.8*l*l + 18*l + 38` / `[60, 89, 223, 598]`. (Keep L12–14, L17–25, L39–41, L95, L144–145, and L161–171 `t2358u` pace assertions **unchanged** — all pass!)
  - `tests/t2370u_zone3_test.js` L106: update `Math.round(5*L*L+25*L+30)` to `Math.round(3.8*L*L+18*L+38)`.
- **New Unit Tests to Add (`tests/sa_leveling_v114_test.js`):**
  1. `xpNeed` monotonicity, `xpNeed(50) === Infinity`, exact values at L1/L10/L20/L30/L40/L49, and old-save XP rollover (`c.lvl=10, c.xp=700` → `c.lvl=11, c.xp=102`, full HP/MP).
  2. All 28 `Lv 24–45` skills carry non-empty `fx`, preserve all 64 stable IDs and `skill-icons.js` R1–R3 coverage, and trigger their exact R1/R2/R3 mechanics (`execute`, `crit`, `drain`, `pierce`, `siphon`, `multi`, `fortify`, `splash`, scaled `ward`, `venomfang` combo, `comet` shield-bypass, `starfall` reflect-bypass, L676–677 status log text).
- **Monte Carlo Verification Targets:**
  1. **Pacing Sim (200 runs, `cf=0.5`):** Total Lv 1 → 50 within **320–350** hallway fights; Band 1 `3.5–4.1/lvl`, Band 2 `6.1–6.9/lvl`, Band 3 `7.4–8.2/lvl`, Band 4 `7.8–8.6/lvl`, Band 5 `7.6–8.5/lvl`; zero levels ≥ 10 avg fights.
  2. **Boss & Zone 4–5 Balance Sim:** Re-run `tests/t2732u_golem_balance_sim.js` and `tests/t3335u_boss_sim.js`: attack-only L50 Iron Golem win rate must stay **~5%** (`4–6.5%`), while tactical skill-using L50 parties hold **90–98%** win rate (not trivializing Hard mode, not bricking Normal).

---

## Section 6 — Clashes, Open Questions, Delivery Note & Not Checked

### 6.1 Clashes & Pre-Existing Repo Discrepancies Flagged
1. **`rankMp` Formula Clash (Pre-Existing):** `rules.js` L41 implements `s.mp + Math.floor(s.mp * 0.05 * ((r||1) - 1) + 1e-9)`, while `rules.js` L33 comment and `tests/t3335u_phase2_test.js` L38–41 still expect `Math.ceil(s.mp * (1 + 0.4 * (r-1)) - 1e-9)` (which requires MP to strictly increase at every rank). Hephaestus should reconcile L33 + `t3335u_phase2_test.js` L38–41 with Game Builder's approved `rankMp` curve.
2. **`vanish` Multiplier Clash (Pre-Existing):** `rules.js` L670 sets `hiddenMul[ci] = 2.3` (plus cures venom), while `tests/t3335u_phase2_test.js` L94 still describes Vanish as `x2.0`.
3. **Status Log Overwrite Bug (Live `rules.js` L676–677):** L676 appends `". Armor broken!"` / `". Poisoned!"` / `". Staggered!"` to `t` right before L677 overwrites `t`. Fixed in Section 5.1 #4.
4. **Dirty Working Tree Observed (Not Touched by Us):** `git status` at `HEAD 07933e5` already had 4 modified test files (`shop_trim_t2793u_test.js`, `t2645u_looks_test.js`, `t2759u_special_gear_party_test.js`, `t2759u_special_gear_rules_test.js`) and untracked asset/audit folders from other seats. Zero files were modified by Design · Progression.

### 6.2 Open Questions for Aphrodite / Game Builder
1. **`rankMp` Escalation:** Should `rankMp` stay at the live gentle `+5%/rank` (`rules.js` L41, where `mp=9` stays `9/9/9`) or move to `+10–15%/rank` (guaranteed `+1 MP` per rank) to give Rank 2/3 upgrades a clearer MP tradeoff alongside the new tactical scaling?
2. **`skillScore` / `autoSlot` Weighting:** Should `autoSlot` keep pure `rankPow * (all ? 2 : 1)` (keeping `t3335u_phase2_test.js` L81/L241 green untouched), or add a small tactical bonus for `fx` skills in a follow-up pass?
3. **Copy Pass:** Should the 28 short `skWhat` card strings in Section 4.3–4.6 go through Dialogue/Copy review before Hephaestus wires `party.js` L291?

### 6.3 Delivery Note
- **What is new:** Complete `Lv 1–50` leveling curve audit + verified `xpNeed(L) = Math.round(3.8*L^2 + 18*L + 38)` formula, backward-compatible save XP rollover rule, full 28-skill `Lv 24–45` live clone audit, 28 differentiated tactical skill specs (with R1/R2/R3 scaling and loadout synergy at Lv 30/40/50), and a line-cited Hephaestus implementation checklist.
- **What was tried and dropped:**
  - *Sub-quadratic power laws (`22*L^1.65+38`, `18*L^1.70+42`, `15*L^1.75+45`):* Dropped — all failed `leveling_exp_test.js` zone-entry monotonicity (Zone 5 entry fell below Zone 4) and/or exceeded `t2358u`'s 55-fight Zone 1 ceiling.
  - *Flat-quadratic (`3.0*L^2 + 40*L + 20`, `2.8*L^2 + 45*L + 15`):* Dropped — linear term dominated too heavily at Lv 30–40, inverting Zone 4 → Zone 5 entry pace.
  - *Adding per-skill cooldowns:* Dropped — adds a new UI counter to the tight S24 Ultra portrait fight menu when MP + turn-duration buffs/debuffs already pace combat cleanly.
- **Why it beats live `rules.js`:** Cuts the Lv 1 → 50 hallway grind by **23.7%** (**439.3 → 335.1** MC fights, capping every level below 10 average fights) while preserving Jeremy's `t2358u` Zone 1 pace, `t2219u` overlevel dampening, and all 64 skill IDs/icons; and eliminates **25 of 28** `Lv 24–45` plain multiplier clones so every class gains distinct late-game tactical answers to Zone 4–5 mechanics and the Iron Golem.
- **`[INVENTED]` Summary (11 items):** (1) `xpNeed` formula `3.8*L^2 + 18*L + 38`; (2) save-load `gainXp(c, 0, hpMul)` rollover + non-negative `XP next` guard; (3) `fx: "execute"` (incl. `comet` shield-bypass); (4) `fx: "crit"` (incl. `heartseeker` stealth bonus); (5) `fx: "drain"`; (6) `fx: "pierce"` (incl. `stone`/`scales` bypass & `nightfall` stealth refund); (7) `fx: "siphon"`; (8) `fx: "multi"` (`hits: 2|3`); (9) `fx: "fortify"`; (10) `fx: "splash"` on `greatmend`; (11) rank-scaled `ward` (R2 +lowest, R3 party), `stagger` (`-20/25/30%`, R3 2t), `venomfang` poison combo, and `huntmark`/`worldbreaker` secondary `fx2` tags.

### 6.4 Not Checked
- Did not read `party.js` lines outside the targeted grep/read ranges (L280–339, L461, L540–599, L1082, L1208).
- Did not run the full `tests/` suite or browser E2E tests (100% read-only design spec; no runtime files edited).
- Did not simulate combat win-rate deltas for the 28 new `Lv 24–45` tactical effects against Zone 4–5 monsters and the Iron Golem (handed off to Hephaestus's Math/Engineering Monte Carlo verification in Section 5.3).

Designed and created by SlimeTrail Productions.
