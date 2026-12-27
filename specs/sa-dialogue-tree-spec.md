# Secret Adventures: Branching Dialogue Decision Tree, Engineering Integration Spec

**Work order:** `WO-SA-T3078U-ARCH` (`WO-SA-T3078U-DIALOGUE-TREE`), Jeremy `t3078u`, Door `M-717447`
**Seat:** Dialogue Lead (Dialogue group, under Hermes). Spec only: no code, no art, no commits.
**For:** Hephaestus's Engineering team.
**Status:** PROPOSED. Nothing here is wired yet. Anything this seat chose that the work order did not fix is tagged `[SPEC CHOICE]`. Where it touches Jeremy's plans, it needs his yes through the usual route (t3547u) before it ships.
**Target platform:** *Secret of The Adventure* is a **Google Play native phone app** (Store-Native Build Rule, t3050u / t5346u / t5347u). Everything below assumes a touch-first phone layout and local saves (`localStorage` slots written by `party.js`). It assumes nothing that only works in a web browser or PWA.

### Scope boundary
- **Data:** `dialogue-tree-data.js` (`window.SA_DIALOGUE_TREE`) is **assembled by Hermes** from 3 specialist packs: camp nodes (Scene & Situation), bonding nodes (Voice) and 28 art decision-tree nodes (Range & Style). This spec does not write or change dialogue text.
- **Engineering (Hephaestus):** wires the runtime hooks, state persistence, choice UI and validation tests described here.
- **Baseline read directly from disk (read-only), 2026-12-24:** repo `/workspace/projects/secret-adventures`, `HEAD` = `e9dbb3f`. `dialogue-tree-data.js` does **not exist yet**. The working tree already had other people's changes (`dialogue-variants.js`, `package-pools-data.js`, `story-data.js` modified, plus `party.js` (the t3078u camp-no-sleep-heal change); untracked `assets-v2/` etc. Line numbers cited for `party.js` match the current working tree.). This spec did not touch them.

| File | sha256 (first 12) | Lines |
|---|---|---|
| `story.js` | `eaff85872a52` | 247 |
| `portraits-data.js` | `4b5ead16b6ec` | 37 |
| `variety.js` | `6db4169c8683` | 118 |
| `talk-picker.js` | `5f790e201cf4` | 190 |
| `dialogue-view.js` | `6105a89982c5` | 50 |
| `story-data.js` | `0e5cb759cf8e` | 94 |
| `package-dialogue.js` | `b72ece52ac10` | 60 |
| `story-gates.js` | `c38b779e4717` | 13 |
| `index.html` | `ae8281add850` | 229 |
| `sw.js` | `95f4dd08fd6b` | 309 |

---

## 1. Live engine map (verified symbols)

| Symbol | Where | What it is |
|---|---|---|
| `live()` | `story.js:7` | `S.rpg.live()`, the live save object `l`. |
| `st()` | `story.js:23-25` | Returns `l.story`. Creates `l.story={v:1}` if missing. Ensures `seen`, `walls`, `told` are objects. Runs `Object.assign(s,G.naming(s.walls,ROOM_ART))`, which sets `s.revealed` and `s.wifeMotive`. |
| `who(code)` | `story.js:26-27` | `"H"` gives the hero. `Q`/`S`/`A` give the party member whose `role` is `quirky`/`scholar`/`angry` (`ROLE`, `story.js:8`). Returns `null` when that companion is not in the party. "Present" means in the party. KO does not remove a member. |
| `fill(t)` | `story.js:28` | Replaces `{H}` `{Q}` `{S}` `{A}` with names. A missing member becomes `"friend"`. Then applies `CompanionDisplay.rewrite`. |
| `talkPresent(lines,deps)` | `story.js:32-33` | t2270u: a talk that has or needs a missing companion does not play at all. |
| `PARTIAL_OK` | `story.js:34` | `{opening, wall, "art-room", boss, ending}`. Only these kinds may drop absent speakers. |
| `resolve(lines)` | `story.js:35-36` | Drops lines whose speaker is a missing `Q`/`S`/`A`. Keeps `N`, `D` and `K1`-`K4`. Sets `e:e\|\|"calm"` and runs `fill`. |
| `zoneNow()` / `dark()` | `story.js:37-38` | `S.state().zone\|\|1`. `dark()` is `zoneNow()>=4`. |
| `play(kind,lines,opt)` | `story.js:51` | Queues a scene. If the kind is not `PARTIAL_OK` and `talkPresent` fails, it calls `opt.done` and returns `false`. Returns `false` on empty resolved lines too. |
| `adv()` | `story.js:56-57` | After the last line, `opt.end` keeps the box open on the last line with `cur.ending=true`. Otherwise it plays the next queued scene or closes, then calls `opt.done`. |
| `tap(e)` | `story.js:75` | A tap advances only when the line has finished typing and `!cur.ending`. Taps on `.s6btns button` are ignored. |
| `btns(list)` | `story.js:78` | Renders `[label, fn, id, off]` buttons into `.s6btns` using `pointerdown`. Used today by the boss door (`story.js:163`). |
| `.s6btns` CSS | `story.js:242` | `display:flex;gap:8px;justify-content:flex-end`. |
| `H.camp` | `story.js:125` | Base camp scene. |
| `H.wall` | `story.js:127-135` | Wall-art scene (details in §6b). |
| `partyCodes()` | `story.js:126` | `["Q","S","A"].filter(c=>who(c)).join("")`, for example `"QS"`. |
| `ROOM_ART` | `story.js:18` | `room id -> [piece index, art stem]`. |
| `LETTER_KEYS` | `story.js:180-181` | `crack` = room of `zone3-05-crystal-cracked-smoke` (room 36). `picnic` = room 80, `wizard` = 62, `council` = 83. |
| `naming(walls,rooms)` | `story-gates.js:8` | `revealed = picnic (zone5-08) found OR bedside (zone5-09) found`. |
| `reading` | `story-gates.js:10-11` | `half` once `zone3-05` or any `zone4-0x` is found. |
| `presentOnly(lines)` | `variety.js:73` | `lines.filter(l=>!/^[QSA]$/.test(l[0])\|\|!!api.who(l[0]))`. Exposed as `Variety.presentOnly` (`variety.js:74`). |
| `Variety.flushJournal(k)` | `variety.js:101-103` | Writes queued variant journal notes at camp. It is called by the camp wrapper `wrapCampLast` (`variety.js:105-106`). |
| Camp trigger source | `party.js:53` and `party.js:1039` | `party.js:1039`: `campRest` ends with `h6("camp",k)` after Rest (mana only since t3078u). `party.js:53`: inside the save routine: `if(!start&&!endOk&&tavIdx(p.x,p.y)<0)h6("camp",M.camps.findIndex(...))`. Line 52: "Camp scene gates observe arrival injuries; seen flags enter this save. Saving never rests." The save is then serialized at `party.js:54-55`. |
| Wall trigger source | `party.js:837` | `else if(r.k==="story")h6("wall",id)`. Revisit: `party.js:839` `h6("wallAgain",id)`. |
| `h6` | `party.js:8` | Calls `window.S6H[k]`. Swallows errors with `try/catch`. |
| `maxHp` / `hpMul` | `rules.js:132` / `party.js:30` | Max HP is `R.maxHp(c,hpMul())`. KO is `c.hp<=0` (`party.js:562`, `599`). |
| `campRest` | `party.js:1037` | t3078u: rest restores mana only, never HP. |
| `dialogue-view.js` | whole file | **Sample-only viewer** (t2065u). Line 20: `if(!window.SOTA_DEV_DIALOGUE)return;`. It is **not** the in-game dialogue box and must not be used for tree choices. The in-game box is `story.js` (`.s6d` / `.s6btns`). |

### 1.1 Camp and wall wrapper chain (script order)
Each later script wraps `S6H.camp` / `S6H.wall`, so the **last loaded wrapper runs first**:

1. `story.js` (base) `H.camp` `story.js:125`, `H.wall` `story.js:127`
2. `variety.js`: camp order `variety.js:70`, wall variants `variety.js:80-88`, then the journal-flush wrapper `variety.js:105` (installed on `load`)
3. `batch1-talks.js`: sequential registry. `batch1-talks.js:397` `H.camp=k=>{if(!run("camp"))return oldCamp(k);}`. `api.sequential` is set at `batch1-talks.js:396`.
4. `package-dialogue.js:28` `H.camp=k=>{if(api.sequential.select('camp'))return oldCamp(k);...}`
5. `zone4-banter.js:86-87`: zone 4 only
6. `talk-picker.js:146-147` camp: `t.rest=(t.rest|0)+1`, then the sequential check, then a t38 talk, else the old chain. `talk-picker.js:140-142` wall (first find adds an art-room talk). `talk-picker.js:143-144` `H.wallAgain`.

**Today `talk-picker.js` is the outermost camp and wall wrapper** (loaded last, `index.html:228`).

---

## 2. Module format, file location and load order

### 2.1 Data file format
`/workspace/projects/secret-adventures/dialogue-tree-data.js` must use the same wrapper as `portraits-data.js:13` and `portraits-data.js:36`:

```js
(function(root){"use strict";
const NODES=[ /* node objects, §3 */ ];
const API={v:1,partySubsetMode:"at_least",nodes:NODES};
root.SA_DIALOGUE_TREE=API;if(typeof module!=="undefined"&&module.exports)module.exports=API;
})(typeof window!=="undefined"?window:globalThis);
```

- `story-data.js` is different: it assigns plain `window.STORY={...}` (`story-data.js:4`) with no IIFE. Follow the `portraits-data.js` pattern, as the work order says.
- `[SPEC CHOICE]` The container is `{v:1, partySubsetMode:"at_least", nodes:[...]}`. The runtime must also accept a bare array, so a pack delivered as `[...]` still works: `const nodes = Array.isArray(T) ? T : (T && Array.isArray(T.nodes) ? T.nodes : [])`.

### 2.2 Script insertion point in `index.html`
`index.html:222` loads, in order: `... portraits-data.js?v=1 ... story-gates.js?v=2 ... story.js?v=27 ... talk-picker.js?v=3` (end of line 228).

- Insert `<script src="dialogue-tree-data.js?v=1"></script>` **right after `portraits-data.js?v=1`** and before `story-data.js?v=16`. It is data only and depends on nothing.
- Add the runtime module `<script src="dialogue-tree.js?v=1"></script>` **after `talk-picker.js?v=3`**, as the last dialogue script. It then becomes the outermost `H.camp` / `H.wall` / `H.wallAgain` wrapper (§6).
- `sw.js:10` `CODE_SHELL` must list both new files with the same `?v=` strings, or the offline phone install will not cache them. Bump the service-worker cache version the way earlier script additions did.

### 2.3 Graceful no-op
If `window.SA_DIALOGUE_TREE` is `undefined`, not an object or array, or has an empty node list, or if every node fails validation, then `dialogue-tree.js` **must not wrap anything**. Camp and wall behave exactly as today. A node that fails validation at load is dropped and logged with `console.warn`. It never throws, because `h6` would swallow the error and could hide other hook failures.

---

## 3. Data schema (`window.SA_DIALOGUE_TREE`)

Node:
```
{ id, category ("camp"|"art"|"bonding"), trigger, partySubset (e.g. "Q"|"QS"|"QSA"|"any"),
  campState ("hurt"|"happy"|"concerned"|null), artId (exact ROOM_ART[id][1] key, e.g. "zone1-01-rat-entrance", or null),
  companion ("Q"|"S"|"A"|null), minBond (0..6), minZone (1..5), maxZone (1..5),
  requiresRevealed (bool|null), requiresFlags ([]),
  opener: [[speaker, mood, text], ...],
  choices: [{ id, label, tone, bondDelta: {Q?,S?,A?}, setFlags: [], reply: [[speaker, mood, text], ...] }] }
```

### 3.1 Field contract
| Field | Type / allowed values | Rule |
|---|---|---|
| `id` | non-empty string, unique across all nodes | Key in `s.treeSeen`. |
| `category` | `"camp"`, `"art"`, `"bonding"` | Decides the hook (§6). |
| `trigger` | string | `[SPEC CHOICE]` Informational label from the packs. The runtime selects by `category`. The validator warns if `trigger` is missing. It must not gate on `trigger` unless Hermes defines its values. |
| `partySubset` | `"any"`, or a non-empty string of `Q`/`S`/`A` in that order (`Q`, `S`, `A`, `QS`, `QA`, `SA`, `QSA`) | Locked to **`"at_least"`** (`partySubsetMode: "at_least"`): every companion code listed in `partySubset` must be present in `partyCodes()` (`story.js:126`), with `"any"` matching all parties (including hero alone). For `camp` nodes, prefer the most specific matching subset first (`QSA` beats `QS` beats `Q` beats `"any"`, §6.0). On `partySubset: "any"` art nodes, the runtime ignores any `bondDelta` keys for companions not currently in the party (§4.3). |
| `campState` | `"hurt"`, `"happy"`, `"concerned"`, `null` | `null` matches any state. Otherwise it must equal the derived state (§5). For `art` nodes it is normally `null`. |
| `artId` | one of the 28 stems in §3.2, or `null` | Required (non-null) for `category:"art"`. Must be `null` for `camp` / `bonding`. |
| `companion` | `"Q"`, `"S"`, `"A"`, `null` | If set, that companion must be present, and `s.bond[companion] >= minBond`. If `null`, `minBond` applies to the lowest bond among present companions. With no companions present, `minBond` must be 0. |
| `minBond` | integer 0..6 | See `companion`. |
| `minZone` / `maxZone` | integers 1..5, `minZone <= maxZone` | Inclusive, against `zoneNow()`. |
| `requiresRevealed` | `true`, `false`, `null` | `true`: `s.revealed` must be true. `false`: must be false. `null`: ignore. |
| `requiresFlags` | array of strings | Every flag must be truthy in `s.treeFlags`. `[]` means no requirement. |
| `opener` | non-empty array of `[speaker, mood, text]` | Same tuple shape as `story-data.js:2`. |
| `choices` | array of 2 to 4 choice objects `[SPEC CHOICE]` on the count | Each `id` is unique within the node. |
| `choices[].label` | non-empty string | Button text. It goes through `fill` (§3.3). Keep it short enough for a phone button. |
| `choices[].tone` | string | `[SPEC CHOICE]` Informational (for authoring and QA). No gameplay effect unless Hermes defines one. |
| `choices[].bondDelta` | object with optional integer `Q`, `S`, `A` | Applied per §4.2. |
| `choices[].setFlags` | array of strings | Each flag is set to `true` in `s.treeFlags`. |
| `choices[].reply` | array of tuples | May be empty only if the packs allow it. `[SPEC CHOICE]` An empty reply ends the node after the commit. |

**Speakers** (verified in `story-data.js:2` and `story.js:35-36`): `H` hero, `Q` Mira (quirky), `S` Sorrel (scholar), `A` Brunn (angry), `N` narration/note, `D` Dad, `K1`-`K4` tavern owners. `[SPEC CHOICE]` Tree lines allow `H`, `Q`, `S`, `A`, `N`. `D` and `K1`-`K4` are rejected by the validator unless Hermes approves them.

**Moods:** one of the 9 in §8.

### 3.2 The 28 `ROOM_ART` keys
Source: `story.js:18` (`const ROOM_ART={...}`), one line. `WALL_ART_ROOMS=28` at `story.js:10`. Counted: 28 entries. Listed by piece index.

| Room id | Piece | `ROOM_ART[id][1]` |
|---|---|---|
| 4 | 0 | `zone1-01-rat-entrance` |
| 5 | 1 | `zone1-02-slime` |
| 1 | 2 | `zone1-03-spider-toward-tavern` |
| 9 | 3 | `zone2-01-no-way-out` |
| 13 | 4 | `zone2-02-maze-guy-question-mark` |
| 15 | 5 | `zone2-03-maze-guy-xs` |
| 17 | 6 | `zone2-04-maze-xs-guy-outside` |
| 26 | 7 | `zone3-01-crystal-defined-monsters` |
| 23 | 8 | `zone3-02-crystal-monsters-eyes-forming` |
| 22 | 9 | `zone3-03-crystal-hands-and-monster-shapes` |
| 29 | 10 | `zone3-04-crystal-hands-only` |
| 36 | 11 | `zone3-05-crystal-cracked-smoke` |
| 37 | 12 | `zone4-01-robed-circle-crystal` |
| 46 | 13 | `zone4-02-robed-circle-raised-hands` |
| 38 | 14 | `zone4-03-robed-circle-purple-tendrils` |
| 50 | 15 | `zone4-04-dark-robes-purple-tendrils` |
| 55 | 16 | `zone4-05-dark-robes-cracked-crystal` |
| 57 | 17 | `zone4-06-dark-robes-cracked-smoke` |
| 42 | 18 | `zone4-07-figures-thrown-back-smoke` |
| 60 | 19 | `zone5-01-handshake-crystal` |
| 69 | 20 | `zone5-02-figure-holding-book` |
| 58 | 21 | `zone5-03-figure-hood-down` |
| 67 | 22 | `zone5-04-crystal-between-two-figures` |
| 83 | 23 | `zone5-05-figure-before-council` |
| 78 | 24 | `zone5-06-tavern-toast` |
| 62 | 25 | `zone5-07-shop-glowing-stones` |
| 80 | 26 | `zone5-08-picnic-farthest` |
| 84 | 27 | `zone5-09-bedside-center` |

The wall image path is `"art6/"+ROOM_ART[id][1]+".webp"` (`wallArt`, `story.js:114`).

### 3.3 Placeholders
Allowed tokens in text and labels: `{H}`, `{Q}`, `{S}`, `{A}` (`fill`, `story.js:28`). Any other `{...}` token is a validation error. Because `fill` turns a missing companion into `"friend"`, a line or label that uses `{X}` for a companion `X` counts as needing `X` present (§6c).

---

## 4. Persistent state and backward-compatible saves (`l.story`)

### 4.1 Fields
Added to `l.story`, which is saved as part of `live` by `party.js:54-55` (`JSON.stringify(next)` into the slot):

| Field | Shape | Meaning |
|---|---|---|
| `s.bond` | `{Q:0, S:0, A:0}`, integers | Bond per companion. |
| `s.treeSeen` | `{ [node.id]: n }`, `n` = times completed (integer ≥ 1) | A node counts as seen when `s.treeSeen[node.id]` is truthy. Storing a count also allows `true`. |
| `s.treeFlags` | `{ [flag]: true }` | Flags set by choices. |

### 4.2 Lazy hydration (save-safe)
Extend the normalizer in `st()` (`story.js:24`), or add an equivalent `treeState(s)` helper that every tree entry point calls right after `st()`:

```js
if(!s.bond||typeof s.bond!=="object"||Array.isArray(s.bond))s.bond={};
["Q","S","A"].forEach(c=>{const v=s.bond[c];s.bond[c]=Number.isFinite(v)?Math.max(0,Math.min(6,Math.round(v))):0;});
if(!s.treeSeen||typeof s.treeSeen!=="object"||Array.isArray(s.treeSeen))s.treeSeen={};
if(!s.treeFlags||typeof s.treeFlags!=="object"||Array.isArray(s.treeFlags))s.treeFlags={};
```

- Old saves have none of these keys. They load with bond 0, nothing seen and no flags. No other field is changed, and `s.v` stays 1.
- All three are plain JSON objects, so they survive `JSON.stringify` / `clone`.
- Unknown keys inside them are kept, not deleted.

### 4.3 Applying `bondDelta`
For each of `Q`, `S`, `A`: if the companion is **present** (`who(c)`) and `bondDelta[c]` is a finite number, then `s.bond[c] = clamp(s.bond[c] + Math.round(bondDelta[c]), 0, 6)`. Absent companions are ignored. Unknown keys are ignored.

### 4.4 When it reaches disk
The camp hook runs **inside** the save (`party.js:53`), before the write (`party.js:55`). A player's choice is tapped **after** that write. So bond, flags and seen marks from a camp choice reach disk only at the **next** successful save, like any progress made between saves. Do not write `localStorage` directly from the tree. Wall-art choices follow the same rule.

---

## 5. Camp-state derivation

```js
function campStateNow(){
  const s=st(), l=live(); if(!s||!l) return null;
  const max=c=>R.maxHp(c,hpMul());               // rules.js:132, party.js:30 (hpMul not exported: use R.DIFF[l.diff].hp)
  const ko=l.party.some(c=>c.hp<=0);
  const hurtLiving=l.party.some(c=>c.hp>0 && c.hp < 0.55*max(c));
  if(ko||hurtLiving) return "hurt";
  const crack=!!s.walls[api.LETTER_KEYS.crack];   // story.js:180, room 36 zone3-05
  if(dark() || s.revealed || crack) return "concerned";   // dark(): story.js:38
  if(l.party.every(c=>c.hp >= 0.80*max(c))) return "happy";
  return null;                                    // neutral gap
}
```

| State | Rule (work order) | Grounding |
|---|---|---|
| `hurt` | Any living member below 55% HP, or any KO | `c.hp<=0` is KO. Compare against `R.maxHp(c,hpMul())`. |
| `concerned` | `dark()` (Zone 4-5), or `s.revealed`, or post-crack / Zone 5 reveal | `dark()` `story.js:38`. `s.revealed` is set by `story-gates.js:8` via `story.js:25`. Post-crack = `s.walls[LETTER_KEYS.crack]`. The Zone 5 reveal is already covered by `s.revealed` and by `dark()` in Zone 5. |
| `happy` | Every party member at 80% HP or more, `!dark()`, no crisis | Reached only when neither `hurt` nor `concerned` matched. |
| `null` | Neutral gap: not hurt, not concerned, and at least one member has 55% ≤ HP < 80% | Only nodes with `campState:null` match. |

- **Precedence:** `hurt` > `concerned` > `happy` > `null`. A hurt party in Zone 4 is `hurt`.
- `hpMul` is private to `party.js`. Use `R.DIFF[l.diff].hp`, which is what `party.js:30` returns.
- HP is read at the moment of the hook. At camp that is arrival HP (`party.js:52`).
- `[SPEC CHOICE]` Boundary comparisons use exact ratios (`< 0.55`, `>= 0.80`) on unrounded HP.

---

## 6. Trigger hooks and node selection

### 6.0 Common eligibility
A node is eligible when all of these hold:
1. It passed load validation.
2. `partySubset` matches `partyCodes()` under `"at_least"` (every companion code listed in `partySubset` is present in `partyCodes()`, with `"any"` matching all parties).
3. `companion` is `null` or present, and the `minBond` test passes (§3.1).
4. `minZone <= zoneNow() <= maxZone`.
5. `requiresRevealed` is satisfied, and every `requiresFlags` entry is set.
6. For camp and bonding: `campState` is `null` or equals `campStateNow()`.
7. `!s.treeSeen[node.id]`.
8. It passes the `presentOnly` safety check (§6c).

**Tie-break:** among eligible nodes, prefer the most specific matching `partySubset` first (longest code string first: `QSA` beats `QS`/`QA`/`SA` beats `Q`/`S`/`A` beats `"any"` — required for `camp` nodes), then a non-null `campState`, then the higher `minBond`, then data order. The pick is deterministic, with no RNG.

### 6a. Camp trigger (`camp` + `bonding`)
- **Where:** wrap `S6H.camp` in `dialogue-tree.js`, loaded after `talk-picker.js`, so it is the outermost wrapper. The trigger is fired by the camp save at `party.js:53`.
- **Priority `[SPEC CHOICE]`:**
  1. If `api.sequential && api.sequential.select("camp")` is truthy, call the previous `H.camp` unchanged. Scripted sequential beats keep priority, the same rule `talk-picker.js:146` and `package-dialogue.js:28` use.
  2. Otherwise pick an eligible **bonding** node. If there is none, pick an eligible **camp** node.
  3. If there is none of either, call the previous `H.camp`, which runs today's chain: t38 talks, zone 4 banter, package pool, sequential, story camp.
- **Fallback:** when no tree node matches, or every eligible node is already in `s.treeSeen`, today's camp talk plays unchanged. Seen nodes never replay `[SPEC CHOICE]`.
- **Bookkeeping when the tree plays instead of the previous chain:**
  - Call `Variety.flushJournal(k)` if it exists (`variety.js:101`). Otherwise queued journal notes would wait an extra camp, because `wrapCampLast` sits below this wrapper.
  - Increment `live.t38.rest` the way `talk-picker.js:146` does (`if(l.t38)l.t38.rest=(l.t38.rest|0)+1`). Otherwise the art-room "once per rest" rule (`talk-picker.js:144`) would not reset.
  - Do **not** call the previous `H.camp`, so no second talk is queued.
- **Background:** `play("camp", opener, {bg: S.rpg.s5.campBg()})`. Note that painted camp scenes hide the portrait (`story.js:228-229`, `.s6d.camp-scene .s6pf{display:none}`). **Open point for Engineering/QA:** with a camp background the mood portraits will not show. Decide whether tree camp nodes use the camp background anyway. This spec does not change camp art.

### 6b. Art-discovery trigger (`wall`)
- **Where:** `H.wall` (`story.js:127-135`), fired from `party.js:837`. Wrap it outermost, after `talk-picker.js:140`.
- **Existing behavior:**
  - A first find records `s.walls[id]=1` (`story.js:132`) and plays the fixed piece (`story.js:135`).
  - It may add `PackageRooms` lines as `art-room`.
  - `talk-picker` may then queue a t38 art-room talk (`talk-picker.js:141-142`).
  - A revisit plays only when a newly joined companion has not heard it (`story.js:128-129`).
  - `H.wallAgain` (`talk-picker.js:143`) handles revisits.
- **Rule:**
  1. Record `const before = !!s.walls[id]`, then call the previous `H.wall(id)`.
  2. After it returns, if `s.walls[id]` is now set and the visit was a first find (`!before`), look up `stem = api.roomArt()[id][1]` (`roomArt` is exported at `story.js:223`).
  3. Pick an eligible `category:"art"` node with `node.artId === stem`.
  4. If found, queue it with `play("tree", opener, {wall:"art6/"+stem+".webp"})`. It plays after the fixed piece and today's add-ons, because `play` queues.
- The tree **never replaces** the fixed wall piece or today's add-ons. It only adds to them.
- `[SPEC CHOICE]` Art nodes trigger on the **first find** only. Revisits (`H.wallAgain`) do not start art nodes, unless Hermes asks for it. Rooms 80 and 84 keep their fixed scenes, and an art node for them may still be appended.
- If `showArtOnly` ran (`story.js:134`, `G.namingHeld`, which returns `false` today at `story-gates.js:9`), do not append a tree node.
- The kind `"tree"` is **not** in `PARTIAL_OK` (`story.js:34`). So `play` itself refuses a tree scene that names a missing companion, which is a second safety net behind §6c.

### 6c. `presentOnly` safety
- **Today:**
  - `talkPresent` (`story.js:32`) blocks a whole talk that names a missing companion.
  - `resolve` (`story.js:35`) silently drops missing speakers only for `PARTIAL_OK` kinds.
  - `Variety.presentOnly` (`variety.js:73`) filters lines.
- **Tree rule (strict, never leave a fragment):** a node is **ineligible** if any of these is true:
  1. A `Q`/`S`/`A` speaker in `opener` or in **any** choice's `reply` is not present.
  2. A `{Q}`/`{S}`/`{A}` token in any opener line, reply line or choice label names a companion who is not present.
  3. `opener` is empty.
  4. A non-empty `reply` would become empty after filtering.
- Do **not** filter lines out of a tree node. Skip the node and let the next candidate, or the fallback, play. That matches t2270u ("does not play at all, never a leftover fragment").
- Every choice is checked, not only the one the player will pick, so no choice can lead to an orphan reply.
- `bondDelta` for absent companions is ignored (§4.3), including on `partySubset: "any"` art nodes.
- `partySubset` `"at_least"` matching guarantees every listed companion is present; this check defends against absent speakers or tokens on `"any"` nodes or mis-authored lines.

---

## 7. Choice UI and playback

The state machine, using the existing `story.js` box:

1. **Opener.** `play("tree", opener, {bg|wall, end: showChoices})`. Lines advance by tap as usual, and only after each line has fully typed (`story.js:75`).
2. **Choices.** After the last opener line, `adv()` calls `opt.end` and keeps the box open (`story.js:56`). `showChoices` renders the buttons with the same pattern as `btns` (`story.js:78`):
   - Put the buttons in their own container `.s6tree` under `.s6t`, or in `.s6btns` restyled. Stack them **vertically, full width**, with `min-height:48px`, at least `8px` gap, and a visible border. Today's `.s6btns` is a right-aligned row (`story.js:242`) and is too cramped for 2-4 sentence labels on a phone.
   - Respect `env(safe-area-inset-bottom)`, as `.s6box` does (`story.js:232`).
   - Label text goes through `fill`.
   - Each button gets `data-tree-choice=<choice id>` for tests.
3. **Double-tap guard.** On the first `pointerdown` on a choice, set a `locked` flag on the scene and disable all choice buttons. Later taps do nothing. The flag resets when the reply starts.
4. **Commit, once, in this order:**
   1. Apply `bondDelta` (§4.3).
   2. Set each `setFlags` entry in `s.treeFlags`.
   3. `s.treeSeen[node.id] = (s.treeSeen[node.id]|0)+1`.
   
   If the app is closed while the choices are showing, nothing is committed and the node can come up again later `[SPEC CHOICE]`.
5. **Reply.** Remove the choice buttons. Play the chosen `reply` with `play("tree", reply, sameOpts)`. Moods are sanitized first (§8). If the reply is empty, skip to step 6.
6. **Finish.** When the reply ends, `play` continues the queue or closes (`story.js:57`). Any outer `done` runs once.

Banter cannot be skipped (`story.js:3`), and the tree follows that. There is no cancel button, so the player must pick a choice.

---

## 8. Strict 9-mood portrait contract

- `portraits-data.js:14`: `const MOODS=["calm","happy","laugh","thinking","sad","scared","shock","angry","tired"]`, exported as `SA_PORTRAITS.MOODS`.
- `MOOD_FALLBACK` (`portraits-data.js:15`) and `moodFor` (`portraits-data.js:26-27`) handle **missing art**. They turn an unknown mood into `"calm"`. They do not enforce character rules.
- **Static validation (build/test error):**
  - Every mood in every `opener` and `reply` must be in `MOODS`.
  - Any line with speaker `"A"` (Brunn) and mood `"happy"` or `"laugh"` is an **error**.
- **Runtime defense:** before `play`, map each tuple `[w,e,t]`:
  - If `e` is not in `SA_PORTRAITS.MOODS`, use `"calm"`.
  - If `w==="A"` and `e` is `"happy"` or `"laugh"`, use `"calm"`.
  - If `SA_PORTRAITS` is missing, check against the literal 9-item list above.

---

## 9. Engineering verification and test plan

Suggested Node tests in `tests/`, following the existing `tests/*_test.js` style:

1. **Schema validator** (`tools/check-dialogue-tree.js` or a test): checks every field in §3.1, unique node ids, unique choice ids, allowed speakers, allowed placeholders, 2-4 choices, and `artId` null or non-null by category.
2. **28 `ROOM_ART` key check:** every `art` node's `artId` is in `Object.values(ROOM_ART).map(v=>v[1])` from `story.js:18`, and the table has exactly 28 entries. Report which of the 28 stems have no art node.
3. **Mood check:** all moods are in the 9. No Brunn `happy` or `laugh`. A runtime test feeds bad moods and asserts the portrait mood becomes `calm`.
4. **`presentOnly` orphan check:** for every party subset (`""`, `Q`, `S`, `A`, `QS`, `QA`, `SA`, `QSA`), no node that plays has an absent `Q`/`S`/`A` speaker or token in its opener, any reply or any label. No played scene is empty.
5. **Save backward compatibility:**
   - Load a fixture save from before this change, with no `bond` / `treeSeen` / `treeFlags`. Assert hydration gives the defaults and leaves every other `story` field byte-equal.
   - Save, reload, and assert the bond, seen and flags persist.
   - Assert malformed values (array, string, `NaN`, out of range) are repaired.
6. **Camp-state boundaries:**
   - 54.9% gives `hurt`, and exactly 55% does not.
   - A KO gives `hurt`.
   - Zone 4, `s.revealed`, and the crack found each give `concerned`.
   - Exactly 80% with all well gives `happy`.
   - 79% gives `null`.
   - Hurt in Zone 4 gives `hurt`.
7. **Camp hook:**
   - With a sequential camp beat eligible, no tree node plays.
   - Bonding beats camp.
   - With no match, or all seen, today's camp talk plays.
   - `t38.rest` still increments and journal notes still flush when the tree plays.
   - With `SA_DIALOGUE_TREE` missing, behavior is identical to today.
8. **Bonding gates:** `minBond` with and without `companion`, and `requiresFlags`.
9. **Wall hook:**
   - A first find of each of the 28 rooms appends the matching art node after the fixed piece.
   - A revisit does not.
   - A non-matching stem appends nothing.
   - The fixed piece and add-ons are unchanged.
10. **Choice flow:**
    - The buttons appear after the last opener line.
    - A double tap commits once.
    - Bond clamps at 0 and 6.
    - Flags are set and the node is marked seen.
    - The reply plays, then the box closes or the next queued scene plays.
11. **Regression:** run the existing suite (`tests/run_tests.py`) and confirm the camp, wall, talk-picker and variety tests are unchanged.
12. **Phone check:** on a phone-sized viewport, choice buttons are at least 48px tall, do not overlap the text, and sit above the safe-area inset.

### Files Hephaestus will touch
| File | Change |
|---|---|
| `dialogue-tree-data.js` | New. Assembled by Hermes. Engineering only reads it. |
| `dialogue-tree.js` | New runtime: validation, hydration, camp state, selection, outermost `H.camp` / `H.wall` wrappers, choice UI, mood defense. |
| `story.js` | Optional: hydrate the 3 fields in `st()` (`story.js:24`). Export `btns` only if the runtime needs it. Otherwise no change. |
| `index.html` | Two `<script>` tags (§2.2). |
| `sw.js` | Add both files to `CODE_SHELL` (`sw.js:10`) and bump the cache version. |
| `tests/`, `tools/` | New tests and validator (§9). |
| `dialogue-view.js` | **No change.** Sample-only viewer. |

---

## 10. Open points (not decided by this spec)
1. **Resolved (`WO-SA-T3078U-ARCH-FIX`):** `partySubset` matching is locked to `"at_least"` (§2.1, §3.1, §6.0).
2. The allowed values of `trigger` and `tone` (§3.1).
3. Whether tree camp nodes keep the painted camp background, which hides portraits (§6a).
4. Whether art nodes should also trigger on revisits (§6b).
5. Whether seen nodes may ever replay (§6a).
