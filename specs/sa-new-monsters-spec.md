# Secret Adventures — +3 New Monsters per Maze Zone (15 total) — Design Spec

**Work order:** `WO-SA-NEW-MONSTERS-SPEC` — Jeremy's ruling t2953u (via Aphrodite; WO-SA-NEW-MONSTERS-SPEC)
**Also cited:** t2905u (leave puzzles, rooms and dialogue untouched) and Jeremy t2219u (zone level bands cap combat scaling; `rules.js:631-632`, `ZONE_MINLVL=[0,1,10,20,30,40]`, `ZONE_MAXLVL=[0,10,20,30,40,50]` at `rules.js:574`).
**Seat:** Design · Rules and Systems. Spec only: no code, no art, no commits.
**Status:** PROPOSED for Aphrodite / Hephaestus. Nothing here is wired. Every name, stat, mechanic, drop note and art detail invented by this seat is tagged `[INVENTED]`.

---

## 1. Header, Scope, Live Baseline and Guardrails

### 1.1 Scope
- Add **3 new monsters to each of Zones 1–5**: 7 → **10 per zone**, 35 → **50** total in `rules.js` `MONSTERS` / `ROLES`.
- The 15 new monsters are **appended** at per-zone slot indices **7, 8, 9**. Existing slots 0–6 keep their index, name, role, multipliers and mechanic.
- Out of scope and untouched: puzzles, rooms, dialogue (t2905u), zone level bands (t2219u), boss (Iron Golem), economy recipes and prices.

### 1.2 Live baseline (read directly from disk, read-only)
- Repo: `/workspace/projects/secret-adventures`, `git rev-parse HEAD` = `07933e528eeba4289fbb6575e7faee3a7baee5e9`.
- Pre-existing working-tree state before this spec (not made by this seat): modified `tests/shop_trim_t2793u_test.js`, `tests/t2645u_looks_test.js`, `tests/t2759u_special_gear_party_test.js`, `tests/t2759u_special_gear_rules_test.js`; untracked `assets-v2/`, `audit-v112/`, `game-export/`, `specs/`.

| File | SHA-256 | Bytes | Lines |
|---|---|---|---|
| `rules.js` | `a6f18cc6a0c4d019aedaf2ca110b99ddcc9623df29c24b5bb42960b949b8e527` | 98,786 | 741 |
| `econ.js` | `2371f10343008bfcb827df266c4db50aea83d2afa72e77fe685068426bdee573` | 18,982 | 143 |
| `party.js` | `f5f3fc9b5e683a0ca2771a622dd33c34a03fcfa755d6606c1dffa7fcb058a759` | 179,714 | 1,215 |
| `intro.js` | `8ef220213173b61d988c48af89c909571cb5dd88888639ac6e34feef91e3bc30` | 36,145 | 264 |
| `story-journal-generator.js` | `d331665da60c6b719e07c64f2997348d88583b6aa9ba93acba185710700fab90` | 6,934 | 42 |
| `sw.js` | `689a21e62b7a7d1dfd7b15099379865b4d06fb2eec6b5262e17d52c99ada3e2c` | 22,587 | 8 |

### 1.3 Live hooks and exact line citations
| Hook | Where | What it does today |
|---|---|---|
| `MONSTERS` | `rules.js:567-573` (comment 567, rows 569–573) | 5 zone arrays × 7 names. |
| `ROLES` | `rules.js:575-581` | Rows align with `MONSTERS`: `[role, HP mul, ATK mul, DEF mul, optional pierce]` (comment at 575). |
| Zone scales and bands | `rules.js:574` | `ZONE_HP_SCALE`, `ZONE_ATK_SCALE`, `ZONE_MUL`, `ZONE_TOUGH`, `ZONE_MINLVL`, `ZONE_MAXLVL`. |
| `MECH` / `ARMOR` | `rules.js:586` | `MECH={4:[...7 keys],5:[...7 keys]}`, index = kind. `ARMOR={scales:.5,stone:.45,shell:.5,hide:.5,iron:.5}`. Zones 1–3 have no mechanics (comment `rules.js:585`). |
| `MECH_TEXT` | `rules.js:603-605` | Hit/shield lines. `guarded` names the Giant scorpion; `veiled` names the Shadow drake. |
| Hard-coded mechanic lines | `rules.js:690` ("The Ogre warlord roars!"), `rules.js:703-706` (charge/gaze/breath warnings use `m.n`) | `warcry` roar text names the Ogre warlord. |
| `makeMonster` | `rules.js:633-634` | **`k=idx%7`** — wraps any index ≥ 7 back to 0–6. `mech` from `(MECH[zone]||[])[k]`. |
| `encounter` | `rules.js:636-644` | **`Math.floor(r()*7)`** at 636 and **`Math.floor(r2()*7)`** at 643 (pack rule t1965u/t1966u). |
| `roomEncounter` | `rules.js:646-647` | Calls `encounter` (derived seed, t1850u); inherits the `*7` roll. |
| `monsterLevel` / bands | `rules.js:631-632` | t2219u bands; unchanged by this spec. |
| `loot` (gold + junk) | `rules.js:648` | Per **zone**, not per monster. |
| Rewards | `rules.js:715` | XP per monster from level and zone; junk from `loot(zone)`. |
| `BOSS` / `makeBoss` | `rules.js:623-624` | Iron Golem `kind:7`, `mech:"iron"`. Sprite chosen by `m.boss` first (`party.js:601`), so kind 7 is safe for the boss. |
| `PARTS` | `econ.js:32-33` | Zone part pools: see 1.5. |
| `FOOD` drops | `econ.js:35` | Per zone. |
| `drops(zone,seed)` | `econ.js:136-138` | Per **zone** part pool (75%) and zone food (45%); called at `party.js:583`. |
| `MON_FILE` | `party.js:593-597` | Monster **name** → sprite id `zN-name`. |
| `FIGHT_ART` | `party.js:598` | Preloads every `MON_FILE` value from `art6/fight/<id>.png`. |
| `monKey` | `party.js:601` | Boss → `boss-golem`; else by name, fallback by `(zone, kind)`, else `z1-rat`. |
| Beasts journal record | `party.js:530` | Records `MON_FILE[m.n]` only if it matches `/^z[1-4]-/` (zone 5 deliberately not recorded; `tests/t2419u_zone4_test.js:125`). |
| Beasts journal lists | `intro.js:178` (`JOURNAL_MONSTERS` zones 1–2), `intro.js:180` (`BEASTS_Z3`), `intro.js:182` (`BEASTS_Z4`), combined at `intro.js:196` | Hard-coded 7 per zone. |
| Journal facts | `story-journal-generator.js:8-14` (`MONSTER_FACTS`) | 7 per zone, name + strength + weakness. |
| Service worker | `sw.js:1` `VER="113"`; `sw.js:2` precaches all 35 `art6/fight/zN-*.png` plus `rules.js?v=30`, `econ.js?v=21`, `party.js?v=50` | Offline cache. |

### 1.4 `art6/fight/` naming convention (verified by listing)
- `z<zone>-<shortname>.png`, lowercase, no separators inside the short name (e.g. `z1-bigbug`, `z2-hobgoblin`, `z4-lizardman`, `z5-shadowdrake`). 35 monster sprites + `boss-golem.png` + 14 `p-<race>-<class>.png` hero sprites.
- Canvas: long side 98 px (e.g. `z1-rat` 98×67, `z3-skeleton` 93×98, `z5-salamander` 98×50). Transparent background, pixel art, dark outline.
- Orientation (checked by viewing `z5-dragon`, `z3-harpy`, `z4-griffin`, `z2-goblin`): side view, **facing right**, toward the party drawn on the right (`party.js:589`: "big foes left, small party right"). `z1-bat` is front-facing with wings spread.

### 1.5 Existing 35 monsters (untouched) — inventory for overlap checks
Format: slot · name · role · [HP, ATK, DEF, pierce] · mechanic · dominant sprite colours (seen on the contact sheet of `art6/fight/`).

**Zone 1** (backdrop `ZC` warm ochre `[150,112,60]`, `party.js:590`). Parts: Spider silk, Bug shell, Bone shard (`econ.js:32`).
- 0 · Rat · scavenger · [.65,.78,.40] · — · grey-brown, pink tail
- 1 · Slime · gel tank · [1.55,.62,1.30] · — · yellow
- 2 · Big bug · shell guard · [1.05,.85,1.80] · — · dark blue-black, tan horn
- 3 · Cave bat · darting hunter · [.70,1.12,.55] · — · purple-brown
- 4 · Giant spider · ambusher · [.90,1.35,.80] · — · brown, yellow bands
- 5 · Mud toad · bulwark · [1.35,.80,1.55] · — · brown
- 6 · Fungus creeper · spore caster · [.85,1.10,.65,.45] · — · tan cap, cream stalk

**Zone 2** (backdrop green `[92,108,62]`). Parts: Bone shard, Boar hide, Goblin ear (`econ.js:32-33`).
- 0 · Goblin · raider · [.95,1.02,.90] · — · green skin, brown leather
- 1 · Orc · berserker · [1.25,1.28,.70] · — · orange-brown skin
- 2 · Fairy · spell striker · [.65,1.20,.55,.55] · — · blonde, pale blue wings, green dress
- 3 · Kobold · skirmisher · [.80,1.05,1.15] · — · green, spear
- 4 · Wild boar · charger · [1.30,1.35,.65] · — · dark brown
- 5 · Pixie swarm · arcane swarm · [.70,1.45,.40,.35] · — · purple
- 6 · Hobgoblin brute · brute tank · [1.65,.95,1.65] · — · grey armour, red cloth, bow

**Zone 3** (backdrop blue `[70,92,124]`). Parts: Bone shard, Wolf pelt, Ghoul fang (`econ.js:33`).
- 0 · Centaur · lancer · [1.05,1.15,.85] · — · tan, brown
- 1 · Werewolf · ravager · [1.25,1.35,.65] · — · grey
- 2 · Skeleton · bone guard · [.85,.90,1.90] · — · bone white, sword and shield
- 3 · Ghoul · devourer · [1.40,1.05,.75] · — · grey-blue
- 4 · Harpy · winged striker · [.75,1.35,.55] · — · purple feathers
- 5 · Dire wolf · pack hunter · [.90,1.45,.70] · — · black
- 6 · Wraith · spectral caster · [.70,1.10,1.30,.65] · — · blue hood

**Zone 4** (backdrop red `[128,52,50]`). Parts: Griffin feather, Minotaur horn (`econ.js:33`).
- 0 · Minotaur · breaker · [1.20,1.25,.80] · charge · brown, axe
- 1 · Griffin · diver · [.95,1.40,.75] · dive · grey, gold
- 2 · Lizard man · scale guard · [1.10,1.00,1.65] · scales · red
- 3 · Stone gargoyle · stone tank · [1.65,.75,2.00] · stone · grey
- 4 · Manticore · barbed ambusher · [.85,1.45,.65] · venom · red lion
- 5 · Ogre warlord · warlord · [1.50,1.15,1.20] · warcry · green, club
- 6 · Giant scorpion · pincer guard · [1.00,1.10,1.80] · shell · tan

**Zone 5** (backdrop purple `[96,62,128]`). Parts: Drake scale, Chimera claw (`econ.js:33`).
- 0 · Basilisk · gaze caster · [.90,1.10,1.10,.50] · gaze · green
- 1 · Dragon · fire devastator · [1.25,1.45,1.20,.25] · breath · purple, gold
- 2 · Hydra · many-headed tank · [1.80,1.10,.90] · regrow · teal
- 3 · Wyvern · sky assassin · [.85,1.55,.70] · dive · red
- 4 · Chimera · hybrid striker · [1.15,1.25,1.30] · hide · tan lion, goat
- 5 · Salamander · flame caster · [.80,1.30,.85,.60] · burn · orange
- 6 · Shadow drake · shadow hunter · [1.00,1.40,1.00,.40] · veil · dark purple

### 1.6 Guardrails for wiring
1. Append only. Never reorder, rename or renumber slots 0–6.
2. Change the three hard-coded 7s in `rules.js:633`, `636`, `643` to the zone's roster length (`MONSTERS[zone].length`), so slots 7–9 can be rolled. Without this the new monsters can never appear.
3. Changing the roll range changes which monster a given seed produces. Seeded encounter composition will differ from today for many seeds; balance sims and any seed-pinned expectations must be re-run (Section 4).
4. Keep t2219u level bands, zone scales, XP and drop rules as they are.
5. Puzzles, rooms and dialogue: no change (t2905u).

---

## 2. All 15 New Monsters (+3 per zone, Zones 1–5; 35 → 50) [INVENTED]

### 2.1 Master table [INVENTED]
Multipliers are `[HP, ATK, DEF]` plus pierce where shown, in the live `ROLES` order (`rules.js:575`). Every value sits inside its zone's existing min–max range, so no new monster is tougher or weaker than the zone's current extremes. Loot is the zone pool from `econ.js` (drops are per zone, `econ.js:136-138`, `rules.js:648`), so no new item is added.

| Zone | Slot | Sprite ID | Display name | Role tag | HP / ATK / DEF (/ pierce) | MECH hook | Loot / part drop (zone pool) | Vertical slice |
|---|---|---|---|---|---|---|---|---|
| 1 | 7 | `z1-crayfish` | Cave crayfish | claw snapper | 1.05 / 1.00 / 1.45 | none (zones 1–3) | silk, bug shell, bone shard | no |
| 1 | 8 | `z1-glowworm` | Glowworm | lumen caster | 0.80 / 1.15 / 0.60 / .40 | none | silk, bug shell, bone shard | **YES** |
| 1 | 9 | `z1-mole` | Blind cave mole | burrower | 1.20 / 0.90 / 1.20 | none | silk, bug shell, bone shard | no |
| 2 | 7 | `z2-treant` | Hollow treant | root tank | 1.50 / 0.85 / 1.50 | none | bone shard, boar hide, goblin ear | **YES** |
| 2 | 8 | `z2-wasp` | Giant wasp | stinging darter | 0.75 / 1.30 / 0.60 | none | bone shard, boar hide, goblin ear | no |
| 2 | 9 | `z2-vine` | Strangle vine | grasping caster | 0.90 / 1.10 / 1.00 / .30 | none | bone shard, boar hide, goblin ear | no |
| 3 | 7 | `z3-banshee` | Pale banshee | keen caster | 0.75 / 1.20 / 1.10 / .50 | none | bone shard, wolf pelt, ghoul fang | no |
| 3 | 8 | `z3-mimic` | Grave mimic | lure guard | 1.15 / 0.95 / 1.70 | none | bone shard, wolf pelt, ghoul fang | **YES** |
| 3 | 9 | `z3-bonecrawler` | Bone crawler | crypt scavenger | 0.95 / 1.25 / 0.80 | none | bone shard, wolf pelt, ghoul fang | no |
| 4 | 7 | `z4-lamia` | Lamia | coil striker | 1.00 / 1.30 / 1.10 | `scales` (reuse) | griffin feather, minotaur horn | **YES** |
| 4 | 8 | `z4-hellhound` | Ember hellhound | ember hunter | 0.90 / 1.40 / 0.75 | `venom` (reuse) | griffin feather, minotaur horn | no |
| 4 | 9 | `z4-cyclops` | Bronze cyclops | one-eyed breaker | 1.45 / 0.95 / 1.55 | `stone` (reuse) | griffin feather, minotaur horn | no |
| 5 | 7 | `z5-ashphoenix` | Ash phoenix | cinder caster | 0.90 / 1.40 / 0.85 / .35 | `burn` (reuse) | drake scale, chimera claw | **YES** |
| 5 | 8 | `z5-gorgon` | Gorgon | serpent gaze | 1.05 / 1.20 / 1.05 / .45 | `gaze` (reuse) | drake scale, chimera claw | no |
| 5 | 9 | `z5-behemoth` | Grave behemoth | plated bulk | 1.60 / 1.15 / 1.15 | `hide` (reuse) | drake scale, chimera claw | no |

Role tags are new and unique within each zone, so `tests/stage7_tests.py:21` ("zone roles not distinct") can be kept as a distinctness check once its expected count moves from 7 to 10.

**Proposed appended data rows** (for Hephaestus; not applied):
```
MONSTERS[1] += ["Cave crayfish","Glowworm","Blind cave mole"]
MONSTERS[2] += ["Hollow treant","Giant wasp","Strangle vine"]
MONSTERS[3] += ["Pale banshee","Grave mimic","Bone crawler"]
MONSTERS[4] += ["Lamia","Ember hellhound","Bronze cyclops"]
MONSTERS[5] += ["Ash phoenix","Gorgon","Grave behemoth"]
ROLES[1] += [["claw snapper",1.05,1.00,1.45],["lumen caster",.80,1.15,.60,.40],["burrower",1.20,.90,1.20]]
ROLES[2] += [["root tank",1.50,.85,1.50],["stinging darter",.75,1.30,.60],["grasping caster",.90,1.10,1.00,.30]]
ROLES[3] += [["keen caster",.75,1.20,1.10,.50],["lure guard",1.15,.95,1.70],["crypt scavenger",.95,1.25,.80]]
ROLES[4] += [["coil striker",1.00,1.30,1.10],["ember hunter",.90,1.40,.75],["one-eyed breaker",1.45,.95,1.55]]
ROLES[5] += [["cinder caster",.90,1.40,.85,.35],["serpent gaze",1.05,1.20,1.05,.45],["plated bulk",1.60,1.15,1.15]]
MECH[4]  += ["scales","venom","stone"]
MECH[5]  += ["burn","gaze","hide"]
```
No new `MECH` key, `ARMOR` value or `MECH_TEXT` line is needed: all six Zone 4–5 hooks reuse existing keys whose player-facing text uses `m.n` or generic wording. `shell`, `veil` and `warcry` are deliberately **not** reused, because their lines name the Giant scorpion (`rules.js:604`), the Shadow drake (`rules.js:605`) and the Ogre warlord (`rules.js:690`).

### 2.2 Zone 1 — warm ochre cave halls [INVENTED]
Existing 7 (untouched): Rat, Slime, Big bug, Cave bat, Giant spider, Mud toad, Fungus creeper.

**Slot 7 · `z1-crayfish` · Cave crayfish** — claw snapper, [1.05, 1.00, 1.45]
- Silhouette: low, long body with two big raised pincers held forward and a fan tail; reads as wide and horizontal, unlike the round Big bug or the leggy spider.
- Palette: blue-grey shell with pale teal joints and rust-red pincer tips. No existing Zone 1 monster is blue.
- Combat feel: mid HP, modest attack, high DEF — a plain-Attack slog that rewards skills, without a mechanic (zones 1–3 have none).

**Slot 8 · `z1-glowworm` · Glowworm** — lumen caster, [0.80, 1.15, 0.60, pierce .40] — **Vertical slice**
- Silhouette: upright, curved segmented worm rearing from a small coil, with a bright lantern lure on its head; a tall thin S-curve, unlike any Zone 1 shape.
- Palette: deep blue-black body with cyan-white glowing segments and lure.
- Combat feel: fragile but its light-bite slips past some DEF (pierce .40, same idea as the Fungus creeper's .45).

**Slot 9 · `z1-mole` · Blind cave mole** — burrower, [1.20, 0.90, 1.20]
- Silhouette: squat heavy body, huge pale shovel claws forward, tiny eyes, star-shaped nose; broader and lower than the Rat, heavier than the Mud toad's round lump.
- Palette: charcoal-black fur, bone-pale claws, pink star nose.
- Combat feel: sturdy all-rounder, slow dull hits.

### 2.3 Zone 2 — green halls [INVENTED]
Existing 7 (untouched): Goblin, Orc, Fairy, Kobold, Wild boar, Pixie swarm, Hobgoblin brute.

**Slot 7 · `z2-treant` · Hollow treant** — root tank, [1.50, 0.85, 1.50] — **Vertical slice**
- Silhouette: tall walking trunk with a split hollow face, branch arms and root feet; the only tall vertical plant shape in Zone 2.
- Palette: grey-brown bark, dark moss green, faint amber glow in the hollow.
- Combat feel: high HP and DEF, weak swing — a wall to wear down with skills.

**Slot 8 · `z2-wasp` · Giant wasp** — stinging darter, [0.75, 1.30, 0.60]
- Silhouette: narrow waist, long stinger, two clear wings swept back; sharper and thinner than the Fairy.
- Palette: black and amber-yellow stripes, smoky wings, red eyes.
- Combat feel: fast, hard-hitting, fragile.

**Slot 9 · `z2-vine` · Strangle vine** — grasping caster, [0.90, 1.10, 1.00, pierce .30]
- Silhouette: a rooted tangle of twisting vines rising into several grasping tendrils with thorn tips; no face, no limbs.
- Palette: dark olive vines, blood-red thorns, small bone-white buds.
- Combat feel: balanced stats with light pierce.

### 2.4 Zone 3 — blue halls [INVENTED]
Existing 7 (untouched): Centaur, Werewolf, Skeleton, Ghoul, Harpy, Dire wolf, Wraith.

**Slot 7 · `z3-banshee` · Pale banshee** — keen caster, [0.75, 1.20, 1.10, pierce .50]
- Silhouette: floating woman shape with long streaming white hair and trailing ragged dress, mouth open in a wail; hair mass makes it wider at the top than the hooded Wraith.
- Palette: bone-white hair, silver-lilac dress, cold white glow.
- Combat feel: light body, keening strike that pierces DEF.

**Slot 8 · `z3-mimic` · Grave mimic** — lure guard, [1.15, 0.95, 1.70] — **Vertical slice**
- Silhouette: a squat stone sarcophagus / coffer cracked open, rows of teeth in the lid gap, a purple tongue, small clawed feet; boxy, unlike every Zone 3 figure.
- Palette: weathered grey stone, tarnished brass bands, dark red mouth, violet tongue.
- Combat feel: very high DEF, moderate everything else — punishes plain Attacks.

**Slot 9 · `z3-bonecrawler` · Bone crawler** — crypt scavenger, [0.95, 1.25, 0.80]
- Silhouette: long low centipede built from ribs and vertebrae, skull head with mandibles; horizontal and many-legged.
- Palette: yellowed bone, dark grey gaps, faint green grave-light in the skull eyes.
- Combat feel: quick biter, light armour.

### 2.5 Zone 4 — red halls, strategy mechanics [INVENTED]
Existing 7 (untouched): Minotaur, Griffin, Lizard man, Stone gargoyle, Manticore, Ogre warlord, Giant scorpion.

**Slot 7 · `z4-lamia` · Lamia** — coil striker, [1.00, 1.30, 1.10] · `scales` — **Vertical slice**
- Silhouette: woman torso rising from a long coiled serpent tail, curved blade in hand; S-curve base unlike any Zone 4 monster.
- Palette: deep teal-green scales, copper jewellery, dark plum hair, bronze blade.
- Mechanic: `scales` — plain Attack damage ×.5 (`ARMOR.scales`, `rules.js:586`, `666`); spells do half and reflect (`REFLECT_KEEP=.5`, `REFLECT_BACK=.3`, `rules.js:592`); weapon skills work best. Text: "Its scales turn plain blows. Skills get through!" / "Its scales throw the spell back! Weapon skills work best." (`rules.js:603-604`).

**Slot 8 · `z4-hellhound` · Ember hellhound** — ember hunter, [0.90, 1.40, 0.75] · `venom`
- Silhouette: lean hound, head lowered, mane of flame along the spine, smoke trailing; lower and leaner than the black Dire wolf of Zone 3 and not red-bodied like the Manticore.
- Palette: charcoal-black coat, glowing orange cracks, yellow ember eyes.
- Mechanic: `venom` reused as a lingering burning bite: after a hit the target keeps taking `VENOM_PCT=.06` of max HP per round for `VENOM_ROUNDS=3`, never knocked out by it, cured by any heal (`rules.js:586`, `687`, `702`). The log line says "Venom burns …" (`rules.js:687`); see open question OQ-3.

**Slot 9 · `z4-cyclops` · Bronze cyclops** — one-eyed breaker, [1.45, 0.95, 1.55] · `stone`
- Silhouette: hulking one-eyed giant with a round bronze shield and a stone hammer; single central eye is the read.
- Palette: ruddy clay skin, tarnished bronze shield and helm, slate hammer.
- Mechanic: `stone` — plain Attack ×.45 (`ARMOR.stone`), physical skills ×`STONE_SKILL=.8`, magic full (`rules.js:586`). Text: "Stone skin! Plain blows barely scratch it. Magic works best."

### 2.6 Zone 5 — purple halls, strategy mechanics [INVENTED]
Existing 7 (untouched): Basilisk, Dragon, Hydra, Wyvern, Chimera, Salamander, Shadow drake.

**Slot 7 · `z5-ashphoenix` · Ash phoenix** — cinder caster, [0.90, 1.40, 0.85, pierce .35] · `burn` — **Vertical slice**
- Silhouette: tall bird with wings raised high and a long trailing flame tail; vertical wingspan unlike the low wyvern/dragon profiles.
- Palette: ash-grey body, white-gold flame edges, ember-orange core.
- Mechanic: `burn` — like venom, `BURN_PCT=.07` of max HP for `BURN_ROUNDS=3`, cured by heal (`rules.js:597`, `600`, `687`).

**Slot 8 · `z5-gorgon` · Gorgon** — serpent gaze, [1.05, 1.20, 1.05, pierce .45] · `gaze`
- Silhouette: humanoid woman with a crown of rearing snakes for hair, bow drawn; snake crown is the read. Distinct from the green lizard Basilisk.
- Palette: olive skin, black-green snakes, tarnished gold circlet, dark crimson cloth.
- Mechanic: `gaze` — warned party-wide blow every third round at `GAZE=.75`; Defend/Rally halve it (`rules.js:594`, `600`, `693`, `705`). Warning uses `m.n` (`rules.js:705`), so it reads "The Gorgon's eyes start to glow…".

**Slot 9 · `z5-behemoth` · Grave behemoth** — plated bulk, [1.60, 1.15, 1.15] · `hide`
- Silhouette: massive four-legged beast with bone plates along the back and heavy tusks, head low; bulky quadruped, unlike the reptile bodies of Zone 5.
- Palette: slate-grey hide, ivory bone plates, dull violet undertone.
- Mechanic: `hide` — plain blows do half (`ARMOR.hide=.5`), skills get through (`rules.js:586`, `595`). Text: "Its thick hide turns plain blows. Skills get through!"

---

## 3. Vertical Slice Sample Set (5 featured monsters, 1 per zone) for Art · Pixel Art — `sa_new_monsters_vslice.png`

Featured: **`z1-glowworm`**, **`z2-treant`**, **`z3-mimic`**, **`z4-lamia`**, **`z5-ashphoenix`**.
Common format for all five: transparent PNG, long side 98 px like the installed `art6/fight/` sprites, side view facing **right** toward the party, pixel art with dark outline, readable at phone size on the Samsung S24 Ultra. Style guard: stylized grounded dark fantasy, crisp 2D fantasy linework and shading, realistic proportions, non-chunky; not cartoony kid mode. Hex values below are `[INVENTED]` suggestions.

### 3.1 `z1-glowworm` — Glowworm [INVENTED]
- Pose and facing: rearing up in an S-curve from a low coil, head turned right, lure hanging forward-right.
- Silhouette read: tall thin S with a bright dot at the top; nothing else in Zone 1 is thin and vertical.
- Palette: body #1B2436, segment bands #2E4A66, glow #7FF4E6, lure core #E8FFFB, outline #0B0E14.
- Materials: wet segmented grub skin with soft inner glow; light spill on nearby segments.
- Contrast: cyan glow stands out on the warm ochre Zone 1 backdrop.

### 3.2 `z2-treant` — Hollow treant [INVENTED]
- Pose and facing: standing, weight on root feet, one branch arm reaching right, hollow face turned right.
- Silhouette read: tall trunk column with jagged branch crown and root spread at the base.
- Palette: bark #5A4632, bark shadow #34271C, moss #3E5A2E, hollow glow #E0A23A, outline #140F0A.
- Materials: cracked dry bark, hanging moss, splintered branch fingers.
- Contrast: warm bark and amber hollow separate it from the green Zone 2 backdrop and the green-skinned Goblin/Kobold.

### 3.3 `z3-mimic` — Grave mimic [INVENTED]
- Pose and facing: coffer lid lifted, body tilted slightly right, tongue curling out to the right, small clawed feet braced.
- Silhouette read: boxy trapezoid with an open jaw gap; the only rectangular monster in Zone 3.
- Palette: stone #7C7F86, stone shadow #4A4D55, brass #8C6E34, mouth #5A1418, tongue #7A3FA0, teeth #E6DFC8, outline #121015.
- Materials: chipped carved stone, tarnished brass straps, wet teeth.
- Contrast: brass and violet accents pop on the blue Zone 3 backdrop.

### 3.4 `z4-lamia` — Lamia [INVENTED]
- Pose and facing: coiled tail base, torso upright and turned right, curved blade held forward-right.
- Silhouette read: human upper body over a wide serpent coil; S-curve base.
- Palette: scales #1F6B63, scale shadow #123F3B, belly scales #C9B98A, copper #B06A3C, hair #4A2340, blade #8A7A55, outline #0E1210.
- Materials: glossy overlapping scales, hammered copper ornaments, worn bronze blade.
- Contrast: teal-green is the only cool colour among the red/brown/grey Zone 4 roster and backdrop.

### 3.5 `z5-ashphoenix` — Ash phoenix [INVENTED]
- Pose and facing: wings raised high, head turned right, talons reaching forward, flame tail trailing down-left.
- Silhouette read: tall V of raised wings with a long flame tail.
- Palette: ash body #5C5A60, ash light #8A868E, flame edge #F2E3A0, flame core #F08A2A, eye #FFF4C2, outline #161418.
- Materials: soot-dark feathers with glowing ember edges, drifting ash flecks.
- Contrast: white-gold flame edges separate it from the purple Zone 5 backdrop and the purple Dragon / dark Shadow drake.

---

## 4. Hephaestus Wiring and Test-Impact Checklist (M-717311 spec-vs-implementation diff and file hooks)

Nothing below has been changed. This is the list of edits Hephaestus would need, with the live lines that are affected today.

### 4.1 `rules.js`
- [ ] `MONSTERS` `rules.js:569-573`: append the 3 names per zone from 2.1. Slots 0–6 unchanged.
- [ ] `ROLES` `rules.js:577-581`: append the 3 rows per zone from 2.1.
- [ ] `MECH` `rules.js:586`: append `["scales","venom","stone"]` to zone 4 and `["burn","gaze","hide"]` to zone 5.
- [ ] `ARMOR` `rules.js:586`, `MECH_TEXT` `rules.js:603-605`: no change.
- [ ] **`rules.js:633`** `k=idx%7` → `k=idx%MONSTERS[zone].length`.
- [ ] **`rules.js:636`** `Math.floor(r()*7)` → `Math.floor(r()*MONSTERS[zone].length)`.
- [ ] **`rules.js:643`** `Math.floor(r2()*7)` → `Math.floor(r2()*MONSTERS[zone].length)`.
- [ ] `roomEncounter` `rules.js:646-647`: no direct change; follows `encounter`.
- [ ] `monsterLevel`, `ZONE_MINLVL`, `ZONE_MAXLVL` (`rules.js:574`, `632`): no change (t2219u).
- [ ] `makeBoss` `rules.js:624` `kind:7`: no change; `monKey` checks `m.boss` first (`party.js:601`).
- [ ] `index.html:219` `rules.js?v=30` pin: bump with the change.

### 4.2 `party.js`
- [ ] `MON_FILE` `party.js:593-597`: add 15 name → id entries: `"Cave crayfish":"z1-crayfish"`, `"Glowworm":"z1-glowworm"`, `"Blind cave mole":"z1-mole"`, `"Hollow treant":"z2-treant"`, `"Giant wasp":"z2-wasp"`, `"Strangle vine":"z2-vine"`, `"Pale banshee":"z3-banshee"`, `"Grave mimic":"z3-mimic"`, `"Bone crawler":"z3-bonecrawler"`, `"Lamia":"z4-lamia"`, `"Ember hellhound":"z4-hellhound"`, `"Bronze cyclops":"z4-cyclops"`, `"Ash phoenix":"z5-ashphoenix"`, `"Gorgon":"z5-gorgon"`, `"Grave behemoth":"z5-behemoth"`. `FIGHT_ART` (`party.js:598`) picks them up automatically.
- [ ] Beasts record `party.js:530`: `/^z[1-4]-/` already matches new z1–z4 ids; zone 5 stays unrecorded as today.
- [ ] `party.js?v=50` pin: bump with the change.

### 4.3 `art6/fight/`
- [ ] 15 new sprites: `z1-crayfish.png`, `z1-glowworm.png`, `z1-mole.png`, `z2-treant.png`, `z2-wasp.png`, `z2-vine.png`, `z3-banshee.png`, `z3-mimic.png`, `z3-bonecrawler.png`, `z4-lamia.png`, `z4-hellhound.png`, `z4-cyclops.png`, `z5-ashphoenix.png`, `z5-gorgon.png`, `z5-behemoth.png`.
- [ ] Vertical slice sheet `sa_new_monsters_vslice.png` (5 featured). It is a review sheet, not a fight sprite; do not add it to the precache unless Hephaestus decides it ships.

### 4.4 `sw.js`
- [ ] `sw.js:2`: add the 15 new `art6/fight/zN-*.png` paths to `SHELL`.
- [ ] `sw.js:1`: bump `VER` (currently `"113"`) so installed copies refresh the offline cache.
- [ ] Update the `?v=` pins for `rules.js` and `party.js` in `sw.js:2` together with `index.html:219`.

### 4.5 Journal / Beasts (flag only; journal text is story content and is not changed by this spec)
- [ ] `intro.js:178`, `180`, `182`, `196`: Beasts lists are hard-coded to 7 per zone (zones 1–4). New z1–z4 monsters would be recorded in `live.beasts` but **not listed** until these lists grow.
- [ ] `art-intro/journal/monsters/`: 28 sketches (z1–z4 × 7) exist; new z1–z4 monsters would need sketches if listed.
- [ ] `story-journal-generator.js:8-14` `MONSTER_FACTS`: 7 per zone; journal monster-drawing notes use these.

### 4.6 `econ.js`
- [ ] No change needed. Drops are per zone (`econ.js:136-138`, `rules.js:648`), and new monsters fight in their own zone, so part pools, recipes (`econ.js` `CRAFTS`), tent parts and prices are unaffected. `econ.js?v=21` stays.

### 4.7 `tests/` impact (exact citations)
| Test | Line | Today | Impact |
|---|---|---|---|
| `tests/t2721u_zone5_test.js` | 30–31 | `MECH[4]`/`MECH[5]` deepEqual 7 keys | Fails after MECH append; extend expected arrays. |
| `tests/t2721u_zone5_test.js` | 32 | `MONSTERS[5]` deepEqual 7 names | Fails; extend expected array (prefix unchanged). |
| `tests/t2721u_zone5_test.js` | 33 | loops `k<7` checking mech | Still passes for slots 0–6; add 7–9 coverage. |
| `tests/stage7_tests.py` | 19 | `RPG.MONSTERS.slice(1)==NAMES`, "35 names/order changed" | Fails; update `NAMES` by appending. |
| `tests/stage7_tests.py` | 21–22 | `length:7`, roles distinct ==7, stat triples distinct ==7 | Count becomes 10; distinct checks need new monsters distinct (they are, by design). |
| `tests/stage4_tests.py` | 132–133 | `len(names)==35` | Fails; expect 50. |
| `tests/journal_install_test.js` | 39 | "35 fact-file monsters", `lines.length==7`, `MONSTER_FACTS[z]` equals `MONSTERS[z]` | Fails if `MONSTER_FACTS` is not extended too; ties to 4.5. |
| `tests/t2370u_zone3_test.js` | 70–71 | zone 3 encounters use the 7 zone 3 monsters; sprite key regex `(z3-[a-z]+)` | Seen-set grows to 10 once rolls change; sprite keys still match `[a-z]+`. |
| `tests/t2419u_zone4_test.js` | 69 | zone 4 seen-set equals `MONSTERS[4]` | Seen-set grows to 10; passes if all 10 appear in 400 seeds. |
| `tests/t2404u_combined_test.js` | 57–59 | loops `k<7` stat formulas | Still passes for 0–6; extend to 7–9. |
| `tests/t2419u_zone4_test.js` | 73, 180 | loops `k<7` zones 1–3 no mech | Still passes for 0–6. |
| `tests/t3335u_phase3_test.js` | 56 | loops `k<7`, not boss | Still passes for 0–6. |
| `tests/t2287u_first_slice_bugs_test.js` | 61 | matches `"Rat":"z1-rat"` | Passes (entry unchanged). |
| Balance / playtest sims | `tests/balance7.js`, `tests/t2721u_playtest_zone5.js`, `tests/t2419u_playtest_zone4.js`, `tests/t2370u_playtest_zone3.js` | seeded encounters | Encounter composition shifts with the roll-range change; re-run and compare win rates. Not run by this seat. |

### 4.8 Zero-touch confirmation
- Puzzles, rooms and dialogue: not touched (t2905u). This seat wrote only this spec file.
- All 35 existing monsters, their indices, names, roles, multipliers and mechanics: unchanged by design.
- Zone level bands (t2219u): unchanged.

### 4.9 Open questions and [INVENTED] assumptions for Aphrodite / Hephaestus
- **OQ-1:** Should the new monsters be rolled at the same odds as old ones (uniform 1/10)? This spec assumes uniform [INVENTED]. A weighted roll could protect the old feel but needs a ruling.
- **OQ-2:** Should new z1–z4 monsters appear in the Beasts journal (4.5)? That needs journal lists, sketches and facts, which touch story content.
- **OQ-3:** Ember hellhound reuses `venom`, whose log line says "Venom burns …" (`rules.js:687`). Accept, or add a named variant line?
- **OQ-4:** Seeded encounter composition changes when the `*7` rolls become `*length`. Confirm that is acceptable for balance baselines.
- **OQ-5:** All 15 names, stats, role tags, palettes and the 5 featured picks are [INVENTED] and await approval.
