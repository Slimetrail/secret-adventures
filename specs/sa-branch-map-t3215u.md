# Secret Adventures branch map: target conversation slots grouped by ending branch (WO-SA-T3215U-BRANCH-MAP)

- Prepared by: Dialogue Lead
- Date: 2026-12-24, about 3:40 PM ET
- Source order: Jeremy t3215u (via Game Builder and Hermes). Scope changes: Jeremy t3221u drops the victory type; Jeremy t3223u cuts shopping to 5 per cell.
- **Target mapped: 900 slots** = 7 types x 12 cells x 10 (840) + shopping x 12 cells x 5 (60).
  - The original order said 1,080 (9 types x 12 x 10). Victory is left out of this map completely: no victory rows, slots or counts.
- The 8 types in scope (coverage-t3204u.md section 4): 1 fights, 2 story art, 3 taverns, 4 shopping (5 per cell), 5 camping while hurt, 7 art discussions, 8 favorite-meal boast, 9 meal complaint.
- The 12 cells: Z1 sizes 1/2/3/4, Z2 sizes 2/3/4, Z3 sizes 3/4, Z4 sizes 3/4, Z5 size 4. Each cell holds 75 slots.
- Mode: read-only on the game. This file is the only file written. No .js/.json/.html edits, no git.
- \`[DESIGN CALL]\` marks every split or allocation that the code does not force. Those items need approval before mass writing (Jeremy t3547u: changes to his plans go through GTL/Eve for his yes).

## 0. Summary

- **758 path-neutral + 142 path-specific = 900.**
- The 142 path-specific slots:
  - 108 react to the **progress state so far**: seal-so-far 48, crack-so-far 60. A mid-game line can only know what has been found so far, never the final ending (section 1.3).
  - 34 Z5 slots react to the **dad-reveal state**: none 16, picnic only 4, bedside only 7, both 7.
- **Final-ending variants are extra, on top of the 900.** Only Z5 slots can know the final ending, because all 28 art pieces include the nine Z5 pieces. Proposal: the 10 Z5 tavern slots each get a Restored / Crack / Seal variant. That is 30 written, or **20 more** than the 10 slots. \`[DESIGN CALL]\`
- **Brunn-reason overlay (size 4 only, after he joins at Tavern 4):** the 100 size-4 story-art and art-discussion slots can each get a save-the-world / revenge alternate, adding up to **+100** written. \`[DESIGN CALL]\`
- If both extras are approved, the most written is 900 + 20 + 100 = 1,020.
- Writing gap check:
  - Coverage scenario live+zone+backfill+solo: gap 641, of which victory is 111, leaving 530.
  - With shopping capped at 5, the shopping gap falls from 90 to 30, leaving **470**.
  - The claimed per-cell shopping gaps all match the coverage report. See section 2.5.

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

Backtracking: the seam taverns have tabs for both neighbouring zones (coverage section 5). So a Z1-Z2 slot at size 3 or 4 can play **after** the crack split, which is why those cells carry a small crack-so-far share. \`[DESIGN CALL]\`

### 1.3 Why mid-game slots follow "progress so far", not the ending

The ending depends on art not yet found, including all nine Z5 pieces. So before Z5, and through most of Z5, a line can only react to one of these states:
- \`prog_seal\`: no \`zone3-05\` and no Z4 art. This would be the Seal ending if the game ended now, but it can still become Crack or Restored.
- \`prog_crack\`: \`zone3-05\` or some Z4 art found, but not all 28. This would be the Crack ending now, but it can still become Restored.
- \`prog_restored\`: all 28 found.

Transitions only go one way: seal to crack to restored, or seal straight to restored (for example if \`zone3-05\` and all Z4 art are among the last pieces found). Crack never goes back to seal, and restored is final.

### 1.4 Discrepancies found (reported, not resolved)

- **Dad naming.** The code sets \`s.revealed\` on picnic OR bedside, and the C1 ending tag reads "father already named from zone5-08 OR zone5-09" (\`story.js:110\`). But \`/workspace/dialogue-team/intro-reveal-endings-rewrite.md\` line 37 says "\`zone5-09\` alone ... names no one", and its B1-B3 bedside-first lines name nobody. So **bedside only** should be written as "unsettled, not named", while picnic only and both are "named". \`[DESIGN CALL]\` for whoever owns the locked sheets. This map changes nothing there.
- **Brunn rule in the old sheet.** The same line 37 says Brunn's version keys only on \`zone3-05\` seen before Tavern 4. The live \`story-gates.js\` \`brunnAtJoin\` uses the 2-of-3 kinds rule. This map follows the live code.
- **Save-his-wife.** The sheet says it plays "only on the picnic-first path". The code tag says "BOTH ... either order" (F1, \`story.js:111\`). Noted only.

## 2. Slot allocation (counts)

### 2.1 Allocation rule

- Every target slot is counted **once**. A path-neutral slot counts once, and each path-specific slot is assigned to exactly one progress or dad state. So the columns add back to 900.
- Branch variants that are **extra writing** (final-ending variants, Brunn alternates) are shown separately and are **not** part of the 900.
- \`[DESIGN CALL]\` Which types react to path:
  - **Progress-sensitive:** story art, art discussions, taverns.
  - **Treated as path-neutral:** fights, shopping, camping while hurt, favorite-meal boast, meal complaint. The exception is Z5 fights, which can carry the dad state.
  - **Dad-sensitive (Z5 only):** story art, art discussions, taverns, fights.
- \`[DESIGN CALL]\` Shares for each progress-sensitive group of 10 (neutral / seal / crack):
  - Z1-Z2 at size 1-2 (first pass only, crack not yet possible): 10 / 0 / 0.
  - Z1-Z2 at size 3-4 (backtracking possible): 8 / 1 / 1.
  - Z3 at size 3-4: 4 / 3 / 3.
  - Z4 at size 3-4: 2 / 3 / 5.
- \`[DESIGN CALL]\` Z5 shares (neutral / dad none / picnic / bedside / both):
  - fights 6 / 4 / 0 / 0 / 0
  - story art 0 / 4 / 2 / 2 / 2
  - taverns 0 / 6 / 0 / 2 / 2
  - art discussions 0 / 2 / 2 / 3 / 3
- Shopping is 5 per cell and all path-neutral.

### 2.2 Per cell x type table

Each entry reads **neutral / seal / crack / dad none / picnic / bedside / both**.

| cell | fights | story art | taverns | shopping | hurt camp | art disc. | meal boast | meal complaint | neutral | seal | crack | dad none | picnic | bedside | both | cell total |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Z1 s1 | 10/0/0/0/0/0/0 | 10/0/0/0/0/0/0 | 10/0/0/0/0/0/0 | 5/0/0/0/0/0/0 | 10/0/0/0/0/0/0 | 10/0/0/0/0/0/0 | 10/0/0/0/0/0/0 | 10/0/0/0/0/0/0 | 75 | 0 | 0 | 0 | 0 | 0 | 0 | 75 |
| Z1 s2 | 10/0/0/0/0/0/0 | 10/0/0/0/0/0/0 | 10/0/0/0/0/0/0 | 5/0/0/0/0/0/0 | 10/0/0/0/0/0/0 | 10/0/0/0/0/0/0 | 10/0/0/0/0/0/0 | 10/0/0/0/0/0/0 | 75 | 0 | 0 | 0 | 0 | 0 | 0 | 75 |
| Z1 s3 | 10/0/0/0/0/0/0 | 8/1/1/0/0/0/0 | 8/1/1/0/0/0/0 | 5/0/0/0/0/0/0 | 10/0/0/0/0/0/0 | 8/1/1/0/0/0/0 | 10/0/0/0/0/0/0 | 10/0/0/0/0/0/0 | 69 | 3 | 3 | 0 | 0 | 0 | 0 | 75 |
| Z1 s4 | 10/0/0/0/0/0/0 | 8/1/1/0/0/0/0 | 8/1/1/0/0/0/0 | 5/0/0/0/0/0/0 | 10/0/0/0/0/0/0 | 8/1/1/0/0/0/0 | 10/0/0/0/0/0/0 | 10/0/0/0/0/0/0 | 69 | 3 | 3 | 0 | 0 | 0 | 0 | 75 |
| Z2 s2 | 10/0/0/0/0/0/0 | 10/0/0/0/0/0/0 | 10/0/0/0/0/0/0 | 5/0/0/0/0/0/0 | 10/0/0/0/0/0/0 | 10/0/0/0/0/0/0 | 10/0/0/0/0/0/0 | 10/0/0/0/0/0/0 | 75 | 0 | 0 | 0 | 0 | 0 | 0 | 75 |
| Z2 s3 | 10/0/0/0/0/0/0 | 8/1/1/0/0/0/0 | 8/1/1/0/0/0/0 | 5/0/0/0/0/0/0 | 10/0/0/0/0/0/0 | 8/1/1/0/0/0/0 | 10/0/0/0/0/0/0 | 10/0/0/0/0/0/0 | 69 | 3 | 3 | 0 | 0 | 0 | 0 | 75 |
| Z2 s4 | 10/0/0/0/0/0/0 | 8/1/1/0/0/0/0 | 8/1/1/0/0/0/0 | 5/0/0/0/0/0/0 | 10/0/0/0/0/0/0 | 8/1/1/0/0/0/0 | 10/0/0/0/0/0/0 | 10/0/0/0/0/0/0 | 69 | 3 | 3 | 0 | 0 | 0 | 0 | 75 |
| Z3 s3 | 10/0/0/0/0/0/0 | 4/3/3/0/0/0/0 | 4/3/3/0/0/0/0 | 5/0/0/0/0/0/0 | 10/0/0/0/0/0/0 | 4/3/3/0/0/0/0 | 10/0/0/0/0/0/0 | 10/0/0/0/0/0/0 | 57 | 9 | 9 | 0 | 0 | 0 | 0 | 75 |
| Z3 s4 | 10/0/0/0/0/0/0 | 4/3/3/0/0/0/0 | 4/3/3/0/0/0/0 | 5/0/0/0/0/0/0 | 10/0/0/0/0/0/0 | 4/3/3/0/0/0/0 | 10/0/0/0/0/0/0 | 10/0/0/0/0/0/0 | 57 | 9 | 9 | 0 | 0 | 0 | 0 | 75 |
| Z4 s3 | 10/0/0/0/0/0/0 | 2/3/5/0/0/0/0 | 2/3/5/0/0/0/0 | 5/0/0/0/0/0/0 | 10/0/0/0/0/0/0 | 2/3/5/0/0/0/0 | 10/0/0/0/0/0/0 | 10/0/0/0/0/0/0 | 51 | 9 | 15 | 0 | 0 | 0 | 0 | 75 |
| Z4 s4 | 10/0/0/0/0/0/0 | 2/3/5/0/0/0/0 | 2/3/5/0/0/0/0 | 5/0/0/0/0/0/0 | 10/0/0/0/0/0/0 | 2/3/5/0/0/0/0 | 10/0/0/0/0/0/0 | 10/0/0/0/0/0/0 | 51 | 9 | 15 | 0 | 0 | 0 | 0 | 75 |
| Z5 s4 | 6/0/0/4/0/0/0 | 0/0/0/4/2/2/2 | 0/0/0/6/0/2/2 | 5/0/0/0/0/0/0 | 10/0/0/0/0/0/0 | 0/0/0/2/2/3/3 | 10/0/0/0/0/0/0 | 10/0/0/0/0/0/0 | 41 | 0 | 0 | 16 | 4 | 7 | 7 | 75 |
| **Total** | 116/0/0/4/0/0/0 | 74/16/20/4/2/2/2 | 74/16/20/6/0/2/2 | 60/0/0/0/0/0/0 | 120/0/0/0/0/0/0 | 74/16/20/2/2/3/3 | 120/0/0/0/0/0/0 | 120/0/0/0/0/0/0 | **758** | **48** | **60** | **16** | **4** | **7** | **7** | **900** |

### 2.3 Grand totals (checked by script from the table above)

| bucket | slots |
|---|---|
| Path-neutral | 758 |
| Progress seal-so-far | 48 |
| Progress crack-so-far | 60 |
| Dad none (Z5) | 16 |
| Dad picnic only | 4 |
| Dad bedside only | 7 |
| Dad both | 7 |
| **Total** | **900** |

Path-specific = 48 + 60 + 16 + 4 + 7 + 7 = **142**. Neutral 758 + 142 = **900**. Also 12 cells x 75 = 900.

Per type (neutral / seal / crack / dad none / picnic / bedside / both = total):
- fights: 116 / 0 / 0 / 4 / 0 / 0 / 0 = 120
- story art: 74 / 16 / 20 / 4 / 2 / 2 / 2 = 120
- taverns: 74 / 16 / 20 / 6 / 0 / 2 / 2 = 120
- shopping: 60 / 0 / 0 / 0 / 0 / 0 / 0 = 60
- camping while hurt: 120 neutral
- art discussions: 74 / 16 / 20 / 2 / 2 / 3 / 3 = 120
- favorite-meal boast: 120 neutral
- meal complaint: 120 neutral

7 x 120 + 60 = 900.

### 2.4 Per-ending view

No slot before the ending can be tied to a final ending (section 1.3). The table maps each state to the ending it leads to:

| ending | slots written for the state that leads to it | note |
|---|---|---|
| The Unfinished Seal | 48 seal-so-far | This ending happens only if no crack art is ever found. |
| The Remaining Crack | 60 crack-so-far | Can still become Restored. |
| The Restored Crystal | 0 mid-game | Knowable only once all 28 are found, in Z5 or later. Covered by the extra Z5 ending variants below. |
| (Z5 dad states, any ending) | 34 | These overlap with the ending, because the ending lines already vary by \`s.revealed\` (C1) and \`s.wifeMotive\` (F1). |

Extra final-ending variants \`[DESIGN CALL]\`: 10 Z5 tavern slots x 3 endings = 30 written, which is 20 more than the 10 slots.

Brunn overlay \`[DESIGN CALL]\`: the size-4 cells are Z1 s4, Z2 s4, Z3 s4, Z4 s4 and Z5 s4. That is 5 cells x (10 story art + 10 art discussions) = 100 slots. Each alternate adds 1 written conversation, so up to +100. A Brunn slot keeps its progress or dad bucket in the 900; the alternate is extra.

### 2.5 Writing gap context (coverage-t3204u.md, scenario live+zone+backfill+solo)

Shopping: existing per cell, and the gap against a target of 5.

| cell | shopping existing | gap at 5 | claimed | match |
|---|---|---|---|---|
| Z1 s1 | 0 | 5 | 5 | yes |
| Z1 s2 | 2 | 3 | 3 | yes |
| Z1 s3 | 3 | 2 | 2 | yes |
| Z1 s4 | 3 | 2 | 2 | yes |
| Z2 s2 | 2 | 3 | 3 | yes |
| Z2 s3 | 3 | 2 | 2 | yes |
| Z2 s4 | 3 | 2 | 2 | yes |
| Z3 s3 | 3 | 2 | 2 | yes |
| Z3 s4 | 3 | 2 | 2 | yes |
| Z4 s3 | 2 | 3 | 3 | yes |
| Z4 s4 | 3 | 2 | 2 | yes |
| Z5 s4 | 3 | 2 | 2 | yes |
| **Total** | 30 | **30** | **30** | yes |

Overall gap per cell (victory excluded, shopping at 5): Z1 s1 64, Z1 s2 60, Z1 s3 37, Z1 s4 36, Z2 s2 56, Z2 s3 34, Z2 s4 33, Z3 s3 33, Z3 s4 32, Z4 s3 32, Z4 s4 28, Z5 s4 25. The sum is **470** = 641 - 111 - (90 - 30). Verified, with no mismatch.

Gap by type: fights 30, story art 62, taverns 26, shopping 30, hurt camp 75, art discussions 7, meal boast 120, meal complaint 120. The sum is 470.

The gap counts new writing still needed. The 900 counts target slots, including the ones already filled. The branch shares above apply to target slots. This map does not fix how many of the 470 new slots fall in each branch. \`[DESIGN CALL]\`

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
- **These stay locked as written.** The branch slots converge into them, and this map rewrites none of them. The dad-naming discrepancy in 1.4 is only reported.

## 5. Not checked

- No playthrough. Reachability and backtracking come from code reading and the coverage report's maze BFS.
- Whether the 48 zone/back-fill nodes get merged later, and how that changes which slots exist.
- Whether new engine flags would survive save/load. That is for Technical to test.
- Which locked-sheet version Jeremy approved.
- The allocation shares and type sensitivity are judgement, not measured from play.
- Memory lookups were not made; Dialogue Lead routes memory through Hermes.

## 6. Input SHA-256 manifest

| input | start (3:30 PM ET) | end (3:35 PM ET) |
|---|---|---|
| /workspace/status/continuity-reports/coverage-t3204u.md | 52d64aed598331d091ed865cee55925852f66bcc729b59a454b898baabab5de0 | unchanged (same sha) |
| story-gates.js | c38b779e47175427504efda88f649cfcdbf2281a7ecbe0c102e2b07defbeefe0 | unchanged (same sha) |
| story.js | 4e28187382165c21c5e739932c7fb984c1cbc4ff2f655c28973e3745be988046 | unchanged (same sha) |
| story-data.js | 0e5cb759cf8ea9c82557db96aef652b4fdac69dab00e2133b246554afc4736dc | unchanged (same sha) |
| dialogue-tree.js | 2e09cf50d9acefabc8f024944cc4abb27fd38ddd8f6d04806a9ce018440650d5 | unchanged (same sha) |
| dialogue-tree-data.js | 1fb6cb3303cf65f8f339c9f423e74dd7bac5ccfe7452ff817faf756510b1f3a5 | unchanged (same sha) |
| party.js | 92b3f9ea4ac2d6998501cadd795bc994ba9c035007b179444cca66061589b0d6 | unchanged (same sha) |
| specs/sa-dialogue-tree-spec.md | 2af4eadf8a480fc119b7333bc03849ab6c51fe6de739981427fc5455d96c89e0 | unchanged (same sha) |
| package-story-data.js (secondary) | 71742da8a8da16c09cd007bc4af0d194c6c5efe23f6e826d9438c1381ff27d7f | unchanged (same sha) |
| package-rooms.js (secondary) | 0d2e0fb1925f243585796172a517341d180dd4b795ba46288e79655a023b318a | unchanged (same sha) |
| package-dialogue.js (secondary) | b72ece52ac10fb44f215b8ae8ecfd1678616827e0efd4833a026470ae30a03df | unchanged (same sha) |
| /workspace/dialogue-team/intro-reveal-endings-rewrite.md (secondary) | 6824a5d0d840838f0414cb02c0578dc4e98ec2efa2d65054c4acd51bb4cd8990 | unchanged (same sha) |
| /workspace/dialogue-team/reveal-and-endings.md (secondary) | 1397279d0ee7d1605a618822966701c41aff1cb2982309222833af3048d1b2ad | unchanged (same sha) |

