# Secret Adventures branch map, rev 2: target conversation slots grouped by ending branch (WO-SA-T3215U-BRANCH-MAP rev 2)

- Prepared by: Dialogue Lead
- Date: 2026-12-24, about 3:45 PM ET
- Revises r1 `/workspace/projects/secret-adventures/specs/sa-branch-map-t3215u.md` (sha d848efd31eb7d238bc8a9dad8c3174a72dcbcb8cb5b8d9ce0230eb869b1914d5), which stays unchanged. r1's content is copied forward and revised here.
- Rulings applied: Game Builder's rulings 1-6 for rev 2 (listed in section 0.1).
- Target in force: Jeremy t3221u drops victory; Jeremy t3223u cuts shopping to 5 per cell. **Target = 7 types x 12 cells x 10 (840) + shopping 12 x 5 (60) = 900.** Victory is left out completely.
- The 8 types in scope, with the coverage report's exact names: fights, story art, taverns, shopping, camping while hurt, art discussions, favorite-meal boast, meal complaint.
- Mode: read-only on everything else. This new file is the only file created.

## 0. Summary

- **738 path-neutral + 162 path-specific = 900.**
- Path-specific 162 = seal-so-far 48 + crack-so-far 80 + Z5 dad states 34 (none 16, picnic only 4, bedside only 7, both 7).
- No extras. The total stays exactly 900. The r1 extras are **dropped per Game Builder ruling**: the +20 Restored/Crack/Seal versions of the Z5 tavern slots, and the up-to-+100 Brunn save/revenge alternates.
- Still to write: **470** = neutral 415 + seal 12 + crack 40 + dad none 3 + picnic 0 + bedside 0 + both 0. This matches the overall gap of 470 (section 2.6).

### 0.1 Rulings applied

1. **Path-reactive types are only story art, art talks, taverns and hurt camp.** Name mapping to the coverage report:
   - "story art" = **story art**.
   - "taverns" = **taverns**.
   - "art talks" = **art discussions**. This is a wording difference only; the coverage report's type 7 is "discussions/debates about art".
   - "hurt camp" = **camping while hurt**.
   - Every other type stays fully neutral: **fights**, **shopping**, **favorite-meal boast**, **meal complaint**.
   - Change from r1: r1 had camping while hurt neutral, and Z5 fights dad-sensitive. Now camping while hurt is reactive, and fights are neutral everywhere.
2. **Split per 10 in reactive cells:**
   - Z1-Z2 are all neutral, **except returning parties of size 3-4, which get 2 of 10 as crack (8 neutral / 0 seal / 2 crack)**.
   - "Returning" is defined exactly as in r1: the Z1-Z2 size 3-4 cells, meaning **Z1 size 3, Z1 size 4, Z2 size 3, Z2 size 4**. Size 3-4 in Z1-Z2 only happens by going back after later zones.
   - Z1 size 1, Z1 size 2 and Z2 size 2 are all neutral.
   - Z3-Z4 reactive cells split **4 neutral / 3 seal / 3 crack**: Z3 size 3, Z3 size 4, Z4 size 3, Z4 size 4.
3. **Z5 dad-state shares stay as in r1:** none 16, picnic 4, bedside 7, both 7 (34 total). See 2.2 for how the Z5 reactive types are split.
4. **No extras:** exactly 900.
5. **Sheet-vs-code notes:** superseded by t2191u (see 1.4).
6. **Resolved `[DESIGN CALL]` items removed.** The ones still open are listed in section 5.

## 1. Split points: where paths diverge and when each becomes knowable

### 1.1 Gates as written in code (verified)

| Gate | Code | Condition (data terms) |
|---|---|---|
| "The Restored Crystal" (\`apology\`, ending key \`high\`) | \`story-gates.js\` \`reading()\`; \`story.js:40\` \`endingFor()\` maps warning/half/apology to low/mid/high | \`allArt\`: \`ROOM_ART\` has exactly 28 ids and every id is truthy in \`s.walls\`. |
| "The Remaining Crack" (\`half\`, \`mid\`) | same | Not all 28, AND (\`s.walls[36]\`, the room for \`zone3-05-crystal-cracked-smoke\`, OR any of \`zone4-01..07\`, rooms 37, 46, 38, 50, 55, 57, 42). |
| "The Unfinished Seal" (\`warning\`, \`low\`) | same | No \`zone3-05\` and no \`zone4-01..07\`. |
| Brunn join reason | \`story-gates.js\` \`brunnKinds\`/\`brunnAtJoin\`; stored in \`s.brunnJoin\` at \`story.js:120\` and \`package-dialogue.js:32\`; \`story.js:184\` \`brunnVer()\` | \`save\` (save-the-world) if at least 2 of 3 picture kinds were found: cracked = \`zone3-01..05\` or \`zone4-05..06\`; bright = \`zone4-01..02\`; flight = \`zone4-07\`. Otherwise \`died\` (team-died / revenge). **Game Builder's summary is confirmed.** |
| Dad reveal | \`story-gates.js\` \`naming()\`; copied into \`s.revealed\` / \`s.wifeMotive\` at \`story.js:25\` and \`:133\` | \`revealed\` = picnic (\`zone5-08\`, room 80) OR bedside (\`zone5-09\`, room 84). \`wifeMotive\` = both. **Confirmed.** |

\`s.walls\` is keyed by **room id** (numbers), not by art stem. The stem is \`ROOM_ART[id][1]\` (\`story.js:18\`). \`s.walls[id]\` is set on entry to that story room (\`story.js:132\`).

### 1.2 Split points in play order

1. **Crack split, earliest in Z3 at \`zone3-05\` (room 36).** Before this piece and before any Z4 art, the progress state is "seal so far". Finding \`zone3-05\`, or any \`zone4-01..07\`, moves it to "crack so far". Z1 and Z2 hold none of these pieces, so on a first pass through Z1-Z2 the state is always "seal so far".
2. **Z4:** every Z4 art piece is a crack trigger. A player can reach Z4 without \`zone3-05\` and still be "seal so far" until the first Z4 art.
3. **Brunn reason, at Tavern 4 (\`t===3\`), before Z5.** It is computed from the art found up to then and then **frozen** in \`s.brunnJoin\` (\`story.js:120\`, \`:184\`). Later finds never change it. Brunn is present only at size 4. Size 4 in Z1-Z4 happens only by backtracking after Tavern 4 (coverage section 5), so **every size-4 slot plays after the Brunn reason is fixed.**
4. **Restored becomes possible only in Z5,** because all 28 pieces include \`zone5-01..09\`. It becomes known only when the 28th piece is found. That can happen in Z5, or in an earlier zone revisited after the Z5 art.
5. **Dad reveal, in Z5 at \`zone5-08\` / \`zone5-09\`.** The states are none, picnic only, bedside only, and both. Order matters for the locked scenes: \`bedsideLines()\` returns nothing if the picnic was already found (\`story.js:101\`), and the AR add-on uses \`08p\`/\`09p\` order variants (\`package-rooms.js:11-12\`).
6. **The final ending is computed only at the end** (\`showEnding\`, \`story.js:189\`, sets \`s.ending\`). The boss-door letter (\`story.js:185\`, \`:188\`) reads the same \`letterReading()\`.

Backtracking: the seam taverns have tabs for both neighbouring zones (coverage section 5). So a Z1-Z2 slot at size 3 or 4 can play **after** the crack split, which is why the returning Z1-Z2 size 3-4 cells carry a crack-so-far share (ruling 2).

### 1.3 Why mid-game slots follow "progress so far", not the ending

The ending depends on art not yet found, including all nine Z5 pieces. So before Z5, and through most of Z5, a line can only react to one of these states:
- \`prog_seal\`: no \`zone3-05\` and no Z4 art. This would be the Seal ending if the game ended now, but it can still become Crack or Restored.
- \`prog_crack\`: \`zone3-05\` or some Z4 art found, but not all 28. This would be the Crack ending now, but it can still become Restored.
- \`prog_restored\`: all 28 found.

Transitions only go one way: seal to crack to restored, or seal straight to restored (for example if \`zone3-05\` and all Z4 art are among the last pieces found). Crack never goes back to seal, and restored is final.

### 1.4 Sheet-vs-code notes from r1: superseded

All three notes r1 raised about `/workspace/dialogue-team/intro-reveal-endings-rewrite.md` line 37 are **superseded by t2191u (Jeremy, Nov 8): code is right**.
- **Dad naming:** either picnic (`zone5-08`) or bedside (`zone5-09`) names the dad, as `s.revealed` does in code. The bedside-only state counts as "named".
- **Save-his-wife:** needs both pictures, in either order, as `s.wifeMotive` does in code.
- **Brunn reason:** uses the 2-of-3 picture-kinds rule in `story-gates.js` `brunnAtJoin`.

The locked rewrite sheet was not edited.

## 2. Slot allocation (counts)

### 2.1 Allocation rule

- Every target slot is counted once. Neutral slots count once, and each path-specific slot sits in exactly one state, so the columns add back to 900.
- No extra variants are counted (ruling 4).
- Reactive types: story art, taverns, camping while hurt, art discussions. Neutral types: fights, shopping, favorite-meal boast, meal complaint.
- Shares per reactive group (neutral / seal / crack):
  - Z1 s1, Z1 s2, Z2 s2: 10 / 0 / 0.
  - Returning Z1 s3, Z1 s4, Z2 s3, Z2 s4: 8 / 0 / 2.
  - Z3 s3, Z3 s4, Z4 s3, Z4 s4: 4 / 3 / 3.

### 2.2 Z5 split (ruling 3)

Z5 dad states stay at none 16 / picnic 4 / bedside 7 / both 7 = 34.

- **Unchanged from r1:**
  - story art: 0 neutral, dad none 4 / picnic 2 / bedside 2 / both 2.
  - taverns: 0 neutral, dad none 6 / picnic 0 / bedside 2 / both 2.
  - art discussions: 0 neutral, dad none 2 / picnic 2 / bedside 3 / both 3.
- **Changed by ruling 1:** fights become fully neutral, 10 neutral. In r1, fights carried 6 neutral + dad none 4.
- **Changed by ruling 1:** camping while hurt becomes reactive. To keep dad none at 16, it takes the 4 dad-none slots that fights carried in r1: **6 neutral + dad none 4**.
- **Unchanged:** shopping 5, favorite-meal boast 10 and meal complaint 10, all neutral.
- Z5 totals: neutral 41 (fights 10 + hurt 6 + shopping 5 + boast 10 + complaint 10), dad 34. The cell totals 75.
- **`[OPEN]`** Moving those 4 dad-none slots from fights to camping while hurt is my reconciliation of ruling 1 with ruling 3. Game Builder has not confirmed it.
  - If instead Z5 hurt camp stays neutral, dad none would fall to 12 and the dad total to 30, which breaks ruling 3.

### 2.3 Per cell x type table

Each entry reads **neutral / seal / crack / dad none / picnic / bedside / both**.

| cell | fights | story art | taverns | shopping | camping while hurt | art discussions | favorite-meal boast | meal complaint | neutral | seal | crack | dad none | picnic | bedside | both | cell total |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Z1 s1 | 10/0/0/0/0/0/0 | 10/0/0/0/0/0/0 | 10/0/0/0/0/0/0 | 5/0/0/0/0/0/0 | 10/0/0/0/0/0/0 | 10/0/0/0/0/0/0 | 10/0/0/0/0/0/0 | 10/0/0/0/0/0/0 | 75 | 0 | 0 | 0 | 0 | 0 | 0 | 75 |
| Z1 s2 | 10/0/0/0/0/0/0 | 10/0/0/0/0/0/0 | 10/0/0/0/0/0/0 | 5/0/0/0/0/0/0 | 10/0/0/0/0/0/0 | 10/0/0/0/0/0/0 | 10/0/0/0/0/0/0 | 10/0/0/0/0/0/0 | 75 | 0 | 0 | 0 | 0 | 0 | 0 | 75 |
| Z1 s3 | 10/0/0/0/0/0/0 | 8/0/2/0/0/0/0 | 8/0/2/0/0/0/0 | 5/0/0/0/0/0/0 | 8/0/2/0/0/0/0 | 8/0/2/0/0/0/0 | 10/0/0/0/0/0/0 | 10/0/0/0/0/0/0 | 67 | 0 | 8 | 0 | 0 | 0 | 0 | 75 |
| Z1 s4 | 10/0/0/0/0/0/0 | 8/0/2/0/0/0/0 | 8/0/2/0/0/0/0 | 5/0/0/0/0/0/0 | 8/0/2/0/0/0/0 | 8/0/2/0/0/0/0 | 10/0/0/0/0/0/0 | 10/0/0/0/0/0/0 | 67 | 0 | 8 | 0 | 0 | 0 | 0 | 75 |
| Z2 s2 | 10/0/0/0/0/0/0 | 10/0/0/0/0/0/0 | 10/0/0/0/0/0/0 | 5/0/0/0/0/0/0 | 10/0/0/0/0/0/0 | 10/0/0/0/0/0/0 | 10/0/0/0/0/0/0 | 10/0/0/0/0/0/0 | 75 | 0 | 0 | 0 | 0 | 0 | 0 | 75 |
| Z2 s3 | 10/0/0/0/0/0/0 | 8/0/2/0/0/0/0 | 8/0/2/0/0/0/0 | 5/0/0/0/0/0/0 | 8/0/2/0/0/0/0 | 8/0/2/0/0/0/0 | 10/0/0/0/0/0/0 | 10/0/0/0/0/0/0 | 67 | 0 | 8 | 0 | 0 | 0 | 0 | 75 |
| Z2 s4 | 10/0/0/0/0/0/0 | 8/0/2/0/0/0/0 | 8/0/2/0/0/0/0 | 5/0/0/0/0/0/0 | 8/0/2/0/0/0/0 | 8/0/2/0/0/0/0 | 10/0/0/0/0/0/0 | 10/0/0/0/0/0/0 | 67 | 0 | 8 | 0 | 0 | 0 | 0 | 75 |
| Z3 s3 | 10/0/0/0/0/0/0 | 4/3/3/0/0/0/0 | 4/3/3/0/0/0/0 | 5/0/0/0/0/0/0 | 4/3/3/0/0/0/0 | 4/3/3/0/0/0/0 | 10/0/0/0/0/0/0 | 10/0/0/0/0/0/0 | 51 | 12 | 12 | 0 | 0 | 0 | 0 | 75 |
| Z3 s4 | 10/0/0/0/0/0/0 | 4/3/3/0/0/0/0 | 4/3/3/0/0/0/0 | 5/0/0/0/0/0/0 | 4/3/3/0/0/0/0 | 4/3/3/0/0/0/0 | 10/0/0/0/0/0/0 | 10/0/0/0/0/0/0 | 51 | 12 | 12 | 0 | 0 | 0 | 0 | 75 |
| Z4 s3 | 10/0/0/0/0/0/0 | 4/3/3/0/0/0/0 | 4/3/3/0/0/0/0 | 5/0/0/0/0/0/0 | 4/3/3/0/0/0/0 | 4/3/3/0/0/0/0 | 10/0/0/0/0/0/0 | 10/0/0/0/0/0/0 | 51 | 12 | 12 | 0 | 0 | 0 | 0 | 75 |
| Z4 s4 | 10/0/0/0/0/0/0 | 4/3/3/0/0/0/0 | 4/3/3/0/0/0/0 | 5/0/0/0/0/0/0 | 4/3/3/0/0/0/0 | 4/3/3/0/0/0/0 | 10/0/0/0/0/0/0 | 10/0/0/0/0/0/0 | 51 | 12 | 12 | 0 | 0 | 0 | 0 | 75 |
| Z5 s4 | 10/0/0/0/0/0/0 | 0/0/0/4/2/2/2 | 0/0/0/6/0/2/2 | 5/0/0/0/0/0/0 | 6/0/0/4/0/0/0 | 0/0/0/2/2/3/3 | 10/0/0/0/0/0/0 | 10/0/0/0/0/0/0 | 41 | 0 | 0 | 16 | 4 | 7 | 7 | 75 |
| **Total** |  |  |  |  |  |  |  |  | **738** | **48** | **80** | **16** | **4** | **7** | **7** | **900** |

### 2.4 Grand totals (script-checked from the tables)

| bucket | slots |
|---|---|
| Path-neutral | 738 |
| Progress seal-so-far | 48 |
| Progress crack-so-far | 80 |
| Dad none (Z5) | 16 |
| Dad picnic only | 4 |
| Dad bedside only | 7 |
| Dad both | 7 |
| **Total** | **900** |

Path-specific = 48 + 80 + 34 = **162**. Neutral 738 + 162 = **900**. Also 12 cells x 75 = 900.

Per type (neutral / seal / crack / dad none / picnic / bedside / both = total):
- fights: 120 neutral
- story art: 78 / 12 / 20 / 4 / 2 / 2 / 2 = 120
- taverns: 78 / 12 / 20 / 6 / 0 / 2 / 2 = 120
- shopping: 60 neutral
- camping while hurt: 84 / 12 / 20 / 4 / 0 / 0 / 0 = 120
- art discussions: 78 / 12 / 20 / 2 / 2 / 3 / 3 = 120
- favorite-meal boast: 120 neutral
- meal complaint: 120 neutral

Check: neutral = 120 + 78 + 78 + 60 + 84 + 78 + 120 + 120 = 738. Seal = 12 x 4 = 48. Crack = 20 x 4 = 80. Dad = 34. Total 900.

### 2.5 Per-ending view

No slot before the ending can be tied to a final ending (section 1.3). The table maps each state to the ending it leads to:

| ending | slots written for the state that leads to it | note |
|---|---|---|
| The Unfinished Seal | 48 seal-so-far | This ending happens only if no crack art is ever found. |
| The Remaining Crack | 80 crack-so-far | Can still become Restored. |
| The Restored Crystal | 0 mid-game | Knowable only once all 28 are found. With the r1 extras dropped per Game Builder ruling, no slot is set aside for Restored. |
| (Z5 dad states, any ending) | 34 | These overlap with the ending, because the ending lines already vary by `s.revealed` (C1) and `s.wifeMotive` (F1). |

Dropped per Game Builder ruling: the +20 Z5 tavern ending versions and the up-to-+100 Brunn alternates from r1.

### 2.6 Writer-ready table: zone x size x type, with slots still to write

**Existing written** comes from coverage-t3204u.md, scenario live+zone+backfill+solo. It is capped at the target, so a surplus does not reduce other rows. The capped existing count across all rows is 430, and 900 - 430 = 470.

**Rule for placing existing talks into splits (assumption):** existing talks count as **neutral first**. Whatever is left over fills seal, then crack, then dad none, picnic, bedside, both, in that order. This assumes the existing talks were not written for a branch. If some existing talks already react to a branch, the per-split "still to write" numbers would shift, but the row totals would not.

| zone | size | type | target | split neutral/seal/crack/dad none/picnic/bedside/both | existing written | still to write neutral/seal/crack/dad none/picnic/bedside/both | still to write total |
|---|---|---|---|---|---|---|---|
| Z1 | 1 | fights | 10 | 10/0/0/0/0/0/0 | 0 | 10/0/0/0/0/0/0 | 10 |
| Z1 | 1 | story art | 10 | 10/0/0/0/0/0/0 | 3 | 7/0/0/0/0/0/0 | 7 |
| Z1 | 1 | taverns | 10 | 10/0/0/0/0/0/0 | 1 | 9/0/0/0/0/0/0 | 9 |
| Z1 | 1 | shopping | 5 | 5/0/0/0/0/0/0 | 0 | 5/0/0/0/0/0/0 | 5 |
| Z1 | 1 | camping while hurt | 10 | 10/0/0/0/0/0/0 | 0 | 10/0/0/0/0/0/0 | 10 |
| Z1 | 1 | art discussions | 10 | 10/0/0/0/0/0/0 | 7 | 3/0/0/0/0/0/0 | 3 |
| Z1 | 1 | favorite-meal boast | 10 | 10/0/0/0/0/0/0 | 0 | 10/0/0/0/0/0/0 | 10 |
| Z1 | 1 | meal complaint | 10 | 10/0/0/0/0/0/0 | 0 | 10/0/0/0/0/0/0 | 10 |
| Z1 | 2 | fights | 10 | 10/0/0/0/0/0/0 | 0 | 10/0/0/0/0/0/0 | 10 |
| Z1 | 2 | story art | 10 | 10/0/0/0/0/0/0 | 3 | 7/0/0/0/0/0/0 | 7 |
| Z1 | 2 | taverns | 10 | 10/0/0/0/0/0/0 | 1 | 9/0/0/0/0/0/0 | 9 |
| Z1 | 2 | shopping | 5 | 5/0/0/0/0/0/0 | 2 | 3/0/0/0/0/0/0 | 3 |
| Z1 | 2 | camping while hurt | 10 | 10/0/0/0/0/0/0 | 2 | 8/0/0/0/0/0/0 | 8 |
| Z1 | 2 | art discussions | 10 | 10/0/0/0/0/0/0 | 7 | 3/0/0/0/0/0/0 | 3 |
| Z1 | 2 | favorite-meal boast | 10 | 10/0/0/0/0/0/0 | 0 | 10/0/0/0/0/0/0 | 10 |
| Z1 | 2 | meal complaint | 10 | 10/0/0/0/0/0/0 | 0 | 10/0/0/0/0/0/0 | 10 |
| Z1 | 3 | fights | 10 | 10/0/0/0/0/0/0 | 25 (surplus, 10 counted) | 0/0/0/0/0/0/0 | 0 |
| Z1 | 3 | story art | 10 | 8/0/2/0/0/0/0 | 3 | 5/0/2/0/0/0/0 | 7 |
| Z1 | 3 | taverns | 10 | 8/0/2/0/0/0/0 | 15 (surplus, 10 counted) | 0/0/0/0/0/0/0 | 0 |
| Z1 | 3 | shopping | 5 | 5/0/0/0/0/0/0 | 3 | 2/0/0/0/0/0/0 | 2 |
| Z1 | 3 | camping while hurt | 10 | 8/0/2/0/0/0/0 | 2 | 6/0/2/0/0/0/0 | 8 |
| Z1 | 3 | art discussions | 10 | 8/0/2/0/0/0/0 | 11 (surplus, 10 counted) | 0/0/0/0/0/0/0 | 0 |
| Z1 | 3 | favorite-meal boast | 10 | 10/0/0/0/0/0/0 | 0 | 10/0/0/0/0/0/0 | 10 |
| Z1 | 3 | meal complaint | 10 | 10/0/0/0/0/0/0 | 0 | 10/0/0/0/0/0/0 | 10 |
| Z1 | 4 | fights | 10 | 10/0/0/0/0/0/0 | 77 (surplus, 10 counted) | 0/0/0/0/0/0/0 | 0 |
| Z1 | 4 | story art | 10 | 8/0/2/0/0/0/0 | 3 | 5/0/2/0/0/0/0 | 7 |
| Z1 | 4 | taverns | 10 | 8/0/2/0/0/0/0 | 40 (surplus, 10 counted) | 0/0/0/0/0/0/0 | 0 |
| Z1 | 4 | shopping | 5 | 5/0/0/0/0/0/0 | 3 | 2/0/0/0/0/0/0 | 2 |
| Z1 | 4 | camping while hurt | 10 | 8/0/2/0/0/0/0 | 3 | 5/0/2/0/0/0/0 | 7 |
| Z1 | 4 | art discussions | 10 | 8/0/2/0/0/0/0 | 15 (surplus, 10 counted) | 0/0/0/0/0/0/0 | 0 |
| Z1 | 4 | favorite-meal boast | 10 | 10/0/0/0/0/0/0 | 0 | 10/0/0/0/0/0/0 | 10 |
| Z1 | 4 | meal complaint | 10 | 10/0/0/0/0/0/0 | 0 | 10/0/0/0/0/0/0 | 10 |
| Z2 | 2 | fights | 10 | 10/0/0/0/0/0/0 | 0 | 10/0/0/0/0/0/0 | 10 |
| Z2 | 2 | story art | 10 | 10/0/0/0/0/0/0 | 4 | 6/0/0/0/0/0/0 | 6 |
| Z2 | 2 | taverns | 10 | 10/0/0/0/0/0/0 | 2 | 8/0/0/0/0/0/0 | 8 |
| Z2 | 2 | shopping | 5 | 5/0/0/0/0/0/0 | 2 | 3/0/0/0/0/0/0 | 3 |
| Z2 | 2 | camping while hurt | 10 | 10/0/0/0/0/0/0 | 2 | 8/0/0/0/0/0/0 | 8 |
| Z2 | 2 | art discussions | 10 | 10/0/0/0/0/0/0 | 9 | 1/0/0/0/0/0/0 | 1 |
| Z2 | 2 | favorite-meal boast | 10 | 10/0/0/0/0/0/0 | 0 | 10/0/0/0/0/0/0 | 10 |
| Z2 | 2 | meal complaint | 10 | 10/0/0/0/0/0/0 | 0 | 10/0/0/0/0/0/0 | 10 |
| Z2 | 3 | fights | 10 | 10/0/0/0/0/0/0 | 25 (surplus, 10 counted) | 0/0/0/0/0/0/0 | 0 |
| Z2 | 3 | story art | 10 | 8/0/2/0/0/0/0 | 4 | 4/0/2/0/0/0/0 | 6 |
| Z2 | 3 | taverns | 10 | 8/0/2/0/0/0/0 | 16 (surplus, 10 counted) | 0/0/0/0/0/0/0 | 0 |
| Z2 | 3 | shopping | 5 | 5/0/0/0/0/0/0 | 3 | 2/0/0/0/0/0/0 | 2 |
| Z2 | 3 | camping while hurt | 10 | 8/0/2/0/0/0/0 | 4 | 4/0/2/0/0/0/0 | 6 |
| Z2 | 3 | art discussions | 10 | 8/0/2/0/0/0/0 | 14 (surplus, 10 counted) | 0/0/0/0/0/0/0 | 0 |
| Z2 | 3 | favorite-meal boast | 10 | 10/0/0/0/0/0/0 | 0 | 10/0/0/0/0/0/0 | 10 |
| Z2 | 3 | meal complaint | 10 | 10/0/0/0/0/0/0 | 0 | 10/0/0/0/0/0/0 | 10 |
| Z2 | 4 | fights | 10 | 10/0/0/0/0/0/0 | 77 (surplus, 10 counted) | 0/0/0/0/0/0/0 | 0 |
| Z2 | 4 | story art | 10 | 8/0/2/0/0/0/0 | 4 | 4/0/2/0/0/0/0 | 6 |
| Z2 | 4 | taverns | 10 | 8/0/2/0/0/0/0 | 41 (surplus, 10 counted) | 0/0/0/0/0/0/0 | 0 |
| Z2 | 4 | shopping | 5 | 5/0/0/0/0/0/0 | 3 | 2/0/0/0/0/0/0 | 2 |
| Z2 | 4 | camping while hurt | 10 | 8/0/2/0/0/0/0 | 5 | 3/0/2/0/0/0/0 | 5 |
| Z2 | 4 | art discussions | 10 | 8/0/2/0/0/0/0 | 19 (surplus, 10 counted) | 0/0/0/0/0/0/0 | 0 |
| Z2 | 4 | favorite-meal boast | 10 | 10/0/0/0/0/0/0 | 0 | 10/0/0/0/0/0/0 | 10 |
| Z2 | 4 | meal complaint | 10 | 10/0/0/0/0/0/0 | 0 | 10/0/0/0/0/0/0 | 10 |
| Z3 | 3 | fights | 10 | 10/0/0/0/0/0/0 | 25 (surplus, 10 counted) | 0/0/0/0/0/0/0 | 0 |
| Z3 | 3 | story art | 10 | 4/3/3/0/0/0/0 | 5 | 0/2/3/0/0/0/0 | 5 |
| Z3 | 3 | taverns | 10 | 4/3/3/0/0/0/0 | 16 (surplus, 10 counted) | 0/0/0/0/0/0/0 | 0 |
| Z3 | 3 | shopping | 5 | 5/0/0/0/0/0/0 | 3 | 2/0/0/0/0/0/0 | 2 |
| Z3 | 3 | camping while hurt | 10 | 4/3/3/0/0/0/0 | 4 | 0/3/3/0/0/0/0 | 6 |
| Z3 | 3 | art discussions | 10 | 4/3/3/0/0/0/0 | 11 (surplus, 10 counted) | 0/0/0/0/0/0/0 | 0 |
| Z3 | 3 | favorite-meal boast | 10 | 10/0/0/0/0/0/0 | 0 | 10/0/0/0/0/0/0 | 10 |
| Z3 | 3 | meal complaint | 10 | 10/0/0/0/0/0/0 | 0 | 10/0/0/0/0/0/0 | 10 |
| Z3 | 4 | fights | 10 | 10/0/0/0/0/0/0 | 77 (surplus, 10 counted) | 0/0/0/0/0/0/0 | 0 |
| Z3 | 4 | story art | 10 | 4/3/3/0/0/0/0 | 5 | 0/2/3/0/0/0/0 | 5 |
| Z3 | 4 | taverns | 10 | 4/3/3/0/0/0/0 | 41 (surplus, 10 counted) | 0/0/0/0/0/0/0 | 0 |
| Z3 | 4 | shopping | 5 | 5/0/0/0/0/0/0 | 3 | 2/0/0/0/0/0/0 | 2 |
| Z3 | 4 | camping while hurt | 10 | 4/3/3/0/0/0/0 | 5 | 0/2/3/0/0/0/0 | 5 |
| Z3 | 4 | art discussions | 10 | 4/3/3/0/0/0/0 | 17 (surplus, 10 counted) | 0/0/0/0/0/0/0 | 0 |
| Z3 | 4 | favorite-meal boast | 10 | 10/0/0/0/0/0/0 | 0 | 10/0/0/0/0/0/0 | 10 |
| Z3 | 4 | meal complaint | 10 | 10/0/0/0/0/0/0 | 0 | 10/0/0/0/0/0/0 | 10 |
| Z4 | 3 | fights | 10 | 10/0/0/0/0/0/0 | 31 (surplus, 10 counted) | 0/0/0/0/0/0/0 | 0 |
| Z4 | 3 | story art | 10 | 4/3/3/0/0/0/0 | 7 | 0/0/3/0/0/0/0 | 3 |
| Z4 | 3 | taverns | 10 | 4/3/3/0/0/0/0 | 14 (surplus, 10 counted) | 0/0/0/0/0/0/0 | 0 |
| Z4 | 3 | shopping | 5 | 5/0/0/0/0/0/0 | 2 | 3/0/0/0/0/0/0 | 3 |
| Z4 | 3 | camping while hurt | 10 | 4/3/3/0/0/0/0 | 4 | 0/3/3/0/0/0/0 | 6 |
| Z4 | 3 | art discussions | 10 | 4/3/3/0/0/0/0 | 15 (surplus, 10 counted) | 0/0/0/0/0/0/0 | 0 |
| Z4 | 3 | favorite-meal boast | 10 | 10/0/0/0/0/0/0 | 0 | 10/0/0/0/0/0/0 | 10 |
| Z4 | 3 | meal complaint | 10 | 10/0/0/0/0/0/0 | 0 | 10/0/0/0/0/0/0 | 10 |
| Z4 | 4 | fights | 10 | 10/0/0/0/0/0/0 | 81 (surplus, 10 counted) | 0/0/0/0/0/0/0 | 0 |
| Z4 | 4 | story art | 10 | 4/3/3/0/0/0/0 | 7 | 0/0/3/0/0/0/0 | 3 |
| Z4 | 4 | taverns | 10 | 4/3/3/0/0/0/0 | 44 (surplus, 10 counted) | 0/0/0/0/0/0/0 | 0 |
| Z4 | 4 | shopping | 5 | 5/0/0/0/0/0/0 | 3 | 2/0/0/0/0/0/0 | 2 |
| Z4 | 4 | camping while hurt | 10 | 4/3/3/0/0/0/0 | 7 | 0/0/3/0/0/0/0 | 3 |
| Z4 | 4 | art discussions | 10 | 4/3/3/0/0/0/0 | 23 (surplus, 10 counted) | 0/0/0/0/0/0/0 | 0 |
| Z4 | 4 | favorite-meal boast | 10 | 10/0/0/0/0/0/0 | 0 | 10/0/0/0/0/0/0 | 10 |
| Z4 | 4 | meal complaint | 10 | 10/0/0/0/0/0/0 | 0 | 10/0/0/0/0/0/0 | 10 |
| Z5 | 4 | fights | 10 | 10/0/0/0/0/0/0 | 77 (surplus, 10 counted) | 0/0/0/0/0/0/0 | 0 |
| Z5 | 4 | story art | 10 | 0/0/0/4/2/2/2 | 13 (surplus, 10 counted) | 0/0/0/0/0/0/0 | 0 |
| Z5 | 4 | taverns | 10 | 0/0/0/6/0/2/2 | 40 (surplus, 10 counted) | 0/0/0/0/0/0/0 | 0 |
| Z5 | 4 | shopping | 5 | 5/0/0/0/0/0/0 | 3 | 2/0/0/0/0/0/0 | 2 |
| Z5 | 4 | camping while hurt | 10 | 6/0/0/4/0/0/0 | 7 | 0/0/0/3/0/0/0 | 3 |
| Z5 | 4 | art discussions | 10 | 0/0/0/2/2/3/3 | 17 (surplus, 10 counted) | 0/0/0/0/0/0/0 | 0 |
| Z5 | 4 | favorite-meal boast | 10 | 10/0/0/0/0/0/0 | 0 | 10/0/0/0/0/0/0 | 10 |
| Z5 | 4 | meal complaint | 10 | 10/0/0/0/0/0/0 | 0 | 10/0/0/0/0/0/0 | 10 |
| **Total** | | | **900** | **738/48/80/16/4/7/7** | | **415/12/40/3/0/0/0** | **470** |

**Still to write per split:** neutral 415, seal 12, crack 40, dad none 3, picnic 0, bedside 0, both 0. Sum = **470**, which equals the overall gap of 470.

## 3. Gates in data terms, and whether the tree can express them

### 3.1 What the tree supports today (verified)

- \`dialogue-tree.js:253-256\`: \`requiresFlags\` passes only if **every** listed flag is truthy in \`s.treeFlags\`. That is AND only, with no NOT, no OR and no count.
- \`s.treeFlags\` is written **only** by choice \`setFlags\` (\`dialogue-tree.js:300\`). No engine code writes it. A grep of \`*.js\` finds it only at \`dialogue-tree.js:31\`, \`:255\` and \`:300\`, plus the \`story.js:25\` hydration. So no art find sets a tree flag.
- The art-node flags that do exist depend on the choice, so they are not reliable "seen" markers:
  - \`art-zone3-05\` sets \`art_z3_origin_seen\` only on choice a.
  - \`art-zone4-05\` sets \`art_z4_seal_question\` only on choice b.
  - \`art-zone4-07\` sets \`art_z4_survivor_wonder\` only on choice a.
  - \`zone4-01..04\` and \`zone4-06\` set nothing.
- \`requiresRevealed\` (\`dialogue-tree.js:251-252\`) can test \`s.revealed\` as true or false, meaning "picnic or bedside found" against "neither". It cannot tell picnic from bedside, or both from one. All 64 live nodes have \`requiresRevealed: null\`.
- \`dialogue-tree-data.js\` has 64 nodes (21 camp, 28 art, 15 bonding). The 48 zone and back-fill nodes in \`assets-v2/dialogue-tree/\` are not merged into it.

### 3.2 Branch by branch

| branch | data condition | expressible today? |
|---|---|---|
| \`prog_seal\` | \`s.walls[36]\` not set AND none of rooms 37, 46, 38, 50, 55, 57, 42 | **No** (needs NOT) |
| \`prog_crack\` | (\`s.walls[36]\` OR any Z4 art) AND not all 28 | **No** (needs OR and NOT) |
| \`prog_restored\` / Restored ending | all 28 \`s.walls\` ids set | **No** (needs a count) |
| Crack ending | \`prog_crack\` at the end | **No** |
| Seal ending | \`prog_seal\` at the end | **No** |
| Brunn save-the-world | \`s.brunnJoin === 'save'\` | **No** (not in \`treeFlags\`) |
| Brunn revenge | \`s.brunnJoin === 'died'\` | **No** |
| Dad none | neither picnic nor bedside | Partly: \`requiresRevealed: false\` |
| Dad any reveal | picnic OR bedside | Partly: \`requiresRevealed: true\` |
| Dad picnic only / bedside only / both | combinations of rooms 80 and 84 | **No** |

### 3.3 Flags Technical must add

These are engine-set flags, mirrored into \`s.treeFlags\`.

- Each state gets its own positive flag, because there is no NOT.
- A flag that can change must be **cleared** when it stops being true. \`setFlags\` never clears, so the engine has to do it.
- Recompute all of them on load in \`st()\` (\`story.js:25\`), so old saves work.

| flag | set when / where | can change later? |
|---|---|---|
| \`prog_seal\` (same value as \`path_seal\`) | True while \`G.reading()\` is \`warning\`. True at new game; recomputed at the end of \`H.wall\` (\`story.js:132-133\`). | Yes. It turns off when crack art is found or all 28 are found. |
| \`prog_crack\` (same value as \`path_crack\`) | True while \`G.reading()\` is \`half\`. Recomputed in \`H.wall\` after \`s.walls[id]=1\`. | Yes. It turns off when all 28 are found, and never goes back to seal. |
| \`prog_restored\` / \`path_restored\` | True when \`G.allArt()\` is true. Set in \`H.wall\` on the 28th find. | No. It stays true. |
| \`brunn_saveworld\` | When \`s.brunnJoin === 'save'\`. Set where \`s.brunnJoin\` is stored: the Tavern 4 join (\`story.js:120\`, \`package-dialogue.js:32\`) and \`brunnVer()\` (\`story.js:184\`). | No. It is frozen at join. |
| \`brunn_revenge\` | When \`s.brunnJoin === 'died'\`, in the same places. | No. It is frozen. |
| \`dad_none\` | Neither room 80 nor 84 is in \`s.walls\`. Set on load and cleared in \`H.wall\` when either is found. \`requiresRevealed: false\` already covers this. | Yes. It turns off. |
| \`dad_picnic\` | Room 80 found, 84 not. Set in \`H.wall\` after recording, alongside \`G.naming\`. | Yes. It becomes \`dad_both\`. |
| \`dad_bedside\` | Room 84 found, 80 not. Same place. | Yes. It becomes \`dad_both\`. |
| \`dad_both\` | Both found (\`s.wifeMotive\`). Same place. | No. It stays true. |

\`path_seal\`, \`path_crack\` and \`path_restored\` are the same conditions as the three \`prog_\` flags, read at the ending. One flag per state is enough.

An alternative for Technical is to extend \`requiresFlags\` so it reads \`s.walls\` and \`s.brunnJoin\` directly. The list above assumes the smaller change of mirroring into \`s.treeFlags\`.

## 4. Convergence

- All branches meet at two points:
  - the **boss-door letter**: \`bossNote\`, \`story.js:188\`, with \`LETTER_POOL\` at \`story.js:166-176\`, keyed by \`letterReading()\` (\`story.js:185\`);
  - the **ending**: \`showEnding\`, \`story.js:189\`, with \`endingLines(k)\` at \`story.js:108-111\`.
- The ending titles are in \`story-data.js:86\`: low "The Unfinished Seal", mid "The Remaining Crack", high "The Restored Crystal". The \`lines\` there are empty.
- The spoken ending and reveal lines come from \`PACKAGE_STORY.rewrite\` in \`package-story-data.js\`, under keys R1-R3, B1-B3, D2-D3, C1-C3 and F1-F3.
- The source sheets are \`/workspace/dialogue-team/intro-reveal-endings-rewrite.md\` and \`/workspace/dialogue-team/reveal-and-endings.md\`. \`story.js:81\` calls them "Dialogue Lead's checked intro / reveal-and-endings sheets".
- **These stay locked as written.** The branch slots converge into them, and this map rewrites none of them. The r1 dad-naming note in 1.4 is superseded by t2191u: code is right.

## 5. Open items and not checked

### 5.1 Still open

- **`[OPEN]` Z5 dad-none placement.** Ruling 1 makes fights neutral and camping while hurt reactive. To keep the Z5 dad-none share at 16 (ruling 3), the 4 dad-none slots that r1 put on Z5 fights are placed on Z5 camping while hurt (6 neutral + 4 dad none). Game Builder should confirm this (section 2.2).
- **Writer assumption:** existing talks count as neutral first (section 2.6). This affects only how the 470 is split, not the total.

Resolved and removed: which types react to the path; the Z1-Z2 and Z3-Z4 shares; the returning-party crack share; the extras; the sheet-vs-code notes.

### 5.2 Not checked

- No playthrough. Reachability and backtracking come from code reading and the coverage report's maze BFS.
- Whether existing talks already react to a branch. They are treated as neutral first.
- Whether the 48 zone/back-fill nodes get merged later.
- Whether new engine flags would survive save/load. That is for Technical to test.
- Memory lookups were not made; Dialogue Lead routes memory through Hermes.

## 6. Input SHA-256 manifest

| input | r2 start (3:37 PM ET) | r2 end (3:38 PM ET) |
|---|---|---|
| r1 specs/sa-branch-map-t3215u.md | d848efd31eb7d238bc8a9dad8c3174a72dcbcb8cb5b8d9ce0230eb869b1914d5 | unchanged (same sha) |
| /workspace/status/continuity-reports/coverage-t3204u.md | 52d64aed598331d091ed865cee55925852f66bcc729b59a454b898baabab5de0 | unchanged (same sha) |
| story-gates.js | c38b779e47175427504efda88f649cfcdbf2281a7ecbe0c102e2b07defbeefe0 | unchanged (same sha) |
| story.js | 4e28187382165c21c5e739932c7fb984c1cbc4ff2f655c28973e3745be988046 | unchanged (same sha) |
| story-data.js | 0e5cb759cf8ea9c82557db96aef652b4fdac69dab00e2133b246554afc4736dc | unchanged (same sha) |
| dialogue-tree.js | 2e09cf50d9acefabc8f024944cc4abb27fd38ddd8f6d04806a9ce018440650d5 | unchanged (same sha) |
| dialogue-tree-data.js | 1fb6cb3303cf65f8f339c9f423e74dd7bac5ccfe7452ff817faf756510b1f3a5 | unchanged (same sha) |
| party.js | 92b3f9ea4ac2d6998501cadd795bc994ba9c035007b179444cca66061589b0d6 | unchanged (same sha) |
| specs/sa-dialogue-tree-spec.md | 2af4eadf8a480fc119b7333bc03849ab6c51fe6de739981427fc5455d96c89e0 | unchanged (same sha) |
| /workspace/dialogue-team/intro-reveal-endings-rewrite.md (locked, not edited) | 6824a5d0d840838f0414cb02c0578dc4e98ec2efa2d65054c4acd51bb4cd8990 | unchanged (same sha) |
