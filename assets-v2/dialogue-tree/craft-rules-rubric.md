# Secret Adventures: Companion Likability & Relationship-Investment Craft Rules Rubric

**Work order:** `WO-SA-T3082U-CRAFT-RULES` (part of `WO-SA-T3082U-BONDING-CRAFT-AUDIT`), Jeremy `t3082u`, Door `M-717451`
**Seat:** Range & Style Specialist (Hermes's Dialogue Polish team, led by Dialogue Lead)
**Single verb:** distill. This file defines the rubric only. It does **not** grade any node.
**Audit target (for the next step):** `/workspace/projects/secret-adventures/dialogue-tree-data.js` (`window.SA_DIALOGUE_TREE`, `v: 1`, `partySubsetMode: "at_least"`), read-only, sha256 `503b38d5a8586caa050bd5067acbe3ac1b0bb7b817669c8e47a8d31cfa10831d`.
**Rule count:** 12 (`CR-01` .. `CR-12`)

Jeremy's directive (`t3082u`): *"Have them look at other games that were well known for making characters seem likeable and have people care about their relationships and see if theirs copy the rule those made to give this impression. Not their dialogs or situation just the lesson on what made them great."*

**Content boundary:** every rule below is a craft principle. No dialogue, plot, scene, quest, location or character situation from any reference game is reproduced or paraphrased here. Reference games are named only to say *which structural principle* they demonstrate.

---

## 1. Purpose

Turn "why do players like companions and care about their relationships?" into 12 distinct, objectively gradable rules. The next audit step uses them to grade Secret Adventures' 58-node branching dialogue tree and to find where the tree falls short of the craft of the best-known companion games. Per Jeremy's "Not to meet have to beat" and "never stagnate" standards, a rule is met only when the PASS threshold is reached. A merely adequate showing is graded PARTIAL, not PASS.

## 2. Schema baseline (read-only inspection of `dialogue-tree-data.js`)

| Item | Value found |
|---|---|
| Nodes | **58** = 18 `camp` + 28 `art` + 12 `bonding` |
| Triggers | `camp` (18), `wall_art` (28), `camp_bond` (12) |
| `partySubset` | `Q` 10, `QS` 6, `QSA` 6, `S` 4, `A` 4, `any` 28 (all 28 art nodes are `any`) |
| `campState` | `hurt` 6, `happy` 6, `concerned` 6, `null` 40 |
| `companion` | `Q` 14, `S` 8, `A` 8, `null` 28 |
| `minBond` | 0: 42, 1: 7, 2: 3, 4: 3, 6: 3 (bond clamps 0..6) |
| Bonding ladders | `bond-mira-01..04`, `bond-sorrel-01..04`, `bond-brunn-01..04`, gated at `minBond` 0 / 2 / 4 / 6 |
| `requiresFlags` | **0 flags required anywhere: every node's `requiresFlags` is `[]`** |
| `setFlags` | 56 distinct flags set by choices |
| Choices | 2 choices on 21 nodes, 3 on 37 nodes. 142 choices in total |
| Choice `tone` | curious 24, blunt 18, warm 16, guarded 15, solemn 15, steady 13, dry 11, open 9, direct 8, teasing 7, gentle 6, protective 5, scholarly 4, playful 2 |
| `bondDelta` | `Q:1` 56, `Q:-1` 10, `S:1` 50, `S:-1` 5, `A:1` 29, `A:-1` 6, `Q:0`/`S:0` 1 each, `+2` 8 each for Q/S/A. 21 nodes contain at least one negative choice; 23 nodes have a `bondDelta` touching 2+ companions |
| Lines | 612 spoken lines: `H` 195, `Q` 169, `S` 148, `A` 100. All 9 moods used |

**Node fields:** `id`, `category`, `trigger`, `partySubset`, `campState`, `artId`, `companion`, `minBond`, `minZone`, `maxZone`, `requiresRevealed`, `requiresFlags`, `opener`, `choices`.
**Choice fields:** `id`, `label`, `tone`, `bondDelta`, `setFlags`, `reply`.
**Line tuple:** `[speaker, mood, text]`, speakers `H` (Hero), `Q` (Mira), `S` (Sorrel), `A` (Brunn).
**Runtime facts the criteria rely on** (`dialogue-tree.js`, `specs/sa-dialogue-tree-spec.md`): a node plays once (`treeSeen`); `minBond` is checked against `companion`'s bond, or against the lowest present companion's bond when `companion` is `null`; `requiresFlags` must all be set in `s.treeFlags`; `setFlags` persist in `s.treeFlags`; `partySubset` is `"at_least"`; `presentOnly` drops lines of absent companions, so every opener/reply must still read cleanly after filtering; on `partySubset: "any"` art nodes, `bondDelta` for absent companions is ignored.
**Canon voice constraints (apply to every rule):** 9 moods only (`calm`, `happy`, `laugh`, `thinking`, `sad`, `scared`, `shock`, `angry`, `tired`); Brunn never `happy`/`laugh`; Sorrel uses no contractions; lines at most 110 characters; no race/class words; no Dad/wife reveal before `zone5-08`/`zone5-09`.

## 3. How to grade `dialogue-tree-data.js`

1. **Scale per rule:** **PASS** = meets the rule's PASS threshold. **PARTIAL** = meets the PARTIAL band but not PASS. **FAIL** = meets the FAIL condition, or falls below PARTIAL.
2. **Evidence:** every grade cites node IDs (and choice IDs like `camp-hurt-q-01/c` where relevant), quotes or paraphrases the counted lines, and names the schema fields inspected. No grade without node IDs.
3. **Counting units:** a "node" is one of the 58. A "companion-scene" is a node in which that companion speaks. A "ladder" is one companion's four bonding nodes (`-01` .. `-04`).
4. **presentOnly check:** where a criterion says "reads cleanly", evaluate the node with each legally absent companion removed (Zone 1: `H`/`Q`; Zones 2–3: `H`/`Q`/`S`; Zones 4–5: `H`/`Q`/`S`/`A`; hero alone is legal on `any`).
5. **Voice gate:** if a rule's evidence lines break a canon voice constraint, note it separately. It does not by itself fail the craft rule unless the criterion says so.
6. **Overall score suggestion:** PASS = 2, PARTIAL = 1, FAIL = 0, out of 24. Report per-rule grades, not only the total.
7. **Not in scope of grading by this rubric:** phone UI fit, live engine behaviour, grammar.

---

## CR-01: Capable, With One Specific Endearing Flaw

### 1. Rule ID & Crisp Name
**CR-01: Capable, With One Specific Endearing Flaw**

### 2. Underlying Craft Lesson
Players like companions who are good at something and need someone for something. A companion who is only competent feels like a tool. A companion who is only needy feels like a burden. Likability comes from a capable person with one or two specific, human imperfections: a habit, a pride, a fear, a blind spot. That flaw should be concrete and repeatable, so the player learns to recognise it and starts to feel fond of it. The flaw should never erase the companion's competence. Instead it should show where they are vulnerable, which gives the player a reason to care.

### 3. Reference Games (Principle-Level Only)
- **Mass Effect (trilogy):** squad members are introduced through what they are exceptionally good at, and their later personal arcs expose a specific weakness or blind spot tied to that strength.
- **Fire Emblem (supports):** support conversations often pair a unit's battlefield competence with a small personal quirk or insecurity, revealed gradually across support ranks.
- **Baldur's Gate 3:** each companion has a dedicated writer, which keeps a consistent core strength and a consistent personal weakness for each character across very different branches.

### 4. Objective Pass / Fail Audit Criteria for *Secret Adventures* (`dialogue-tree-data.js`)
**Fields inspected:** `companion`, `category`, `opener`, `choices[].reply`, mood tags.
**Checks:**
- For each companion (`Q`, `S`, `A`), list the lines that show **competence** (skill, knowledge, courage, reliability in action) and the lines that show a **specific flaw or vulnerability** (a named habit, pride, fear or blind spot, not generic sadness).
- A flaw counts as *specific* only if it can be named in 1–3 words and recurs in at least 2 nodes.

| Grade | Threshold |
|---|---|
| **PASS** | Each of Q, S, A has at least 2 competence lines **and** at least 1 specific flaw that recurs in 2+ nodes, and no companion is shown as helpless in more than 1 node. |
| **PARTIAL** | All three companions show competence, but at least one has only a generic or non-recurring flaw. |
| **FAIL** | Any companion has 0 competence lines, or any companion's flaw is absent or never recurs, or a companion is written as helpless across most of their scenes. |

---

## CR-02: A Life and Agenda of Their Own

### 1. Rule ID & Crisp Name
**CR-02: A Life and Agenda of Their Own**

### 2. Underlying Craft Lesson
Players care more about a companion who wants something for themselves: a goal, a question, a person they miss, a future they are planning. When a companion brings up their own concerns, makes their own observations and steers a conversation, they feel like a person rather than a mirror for the protagonist. Companion-initiated topics also give the player something to respond to, which makes the relationship feel two-sided.

### 3. Reference Games (Principle-Level Only)
- **Fallout: New Vegas:** companions carry personal goals and unresolved business that they raise themselves and that the player can choose to help with, which makes them feel like people with histories.
- **Persona 5:** relationship ranks advance through the other person's own problems and ambitions, not only through the protagonist's needs.
- **Mass Effect (trilogy):** companions initiate conversations about their own pasts, loyalties and plans between missions.

### 4. Objective Pass / Fail Audit Criteria for *Secret Adventures* (`dialogue-tree-data.js`)
**Fields inspected:** `opener` (who speaks first and what they raise), `category`, `companion`, `choices[].reply`.
**Checks:**
- Count **companion-initiated openers**: nodes where a companion's first line introduces a topic about their own past, wish, worry, interest or plan, without the Hero prompting it.
- Count **personal-agenda content** in each bonding ladder: nodes that reveal something the companion wants or fears for themselves.

| Grade | Threshold |
|---|---|
| **PASS** | Each companion has 2+ companion-initiated openers across the tree, and at least 3 of their 4 bonding-ladder nodes reveal a personal want, fear or plan of their own. |
| **PARTIAL** | Each companion has at least 1 companion-initiated opener, and at least 2 ladder nodes per companion carry personal-agenda content. |
| **FAIL** | Any companion never initiates a topic of their own, or any ladder is mostly about the Hero or the mission with fewer than 2 personal-agenda nodes. |

---

## CR-03: Distinct Voice and Emotional Mask

### 1. Rule ID & Crisp Name
**CR-03: Distinct Voice and Emotional Mask**

### 2. Underlying Craft Lesson
Players recognise and grow attached to characters they can "hear" without a name tag. A distinct voice is more than word choice. It includes sentence rhythm, what the character talks about first, and how they hide feelings: joking, formality, gruffness, silence. The gap between the mask and the true feeling is where affection grows, because the player learns to read past the surface and feels let in on the secret.

### 3. Reference Games (Principle-Level Only)
- **Dragon Age / Mass Effect (BioWare):** companions are split among writers, each the "voice holder" for their character, so each keeps a consistent personality and voice across the game.
- **Hades:** each character has a clear personality and interests and comments on events in their own characteristic way, so characters feel alive rather than interchangeable.
- **Fire Emblem (supports):** paired conversations lean on contrasting speech styles, which makes personality differences audible.

### 4. Objective Pass / Fail Audit Criteria for *Secret Adventures* (`dialogue-tree-data.js`)
**Fields inspected:** all line text and mood tags per speaker; canon voice rules.
**Checks:**
- **Blind attribution test:** take 15 companion lines at random (5 per companion, seeded or listed), strip speaker codes, and attribute each to Q, S or A by voice alone. Record accuracy.
- **Mask vs feeling:** for each companion, find at least 1 node where the spoken words and the mood tag or follow-up line disagree in a readable way (for example, a joke tagged `tired`, or a formal dismissal followed by a softer admission).

| Grade | Threshold |
|---|---|
| **PASS** | Blind attribution is at least 13/15 correct; each companion shows a readable mask-vs-feeling moment in 2+ nodes; canon voice rules hold (Sorrel 0 contractions, Brunn never `happy`/`laugh`). |
| **PARTIAL** | Attribution is 10–12/15, or one companion lacks a mask-vs-feeling moment. |
| **FAIL** | Attribution is below 10/15, or two or more companions lack any mask-vs-feeling moment, or voices break canon constraints in 3+ lines. |

---

## CR-04: Earned Friction and Non-Sycophantic Pushback

### 1. Rule ID & Crisp Name
**CR-04: Earned Friction and Non-Sycophantic Pushback**

### 2. Underlying Craft Lesson
Approval means more when it can be lost. A companion who agrees with everything reads as a servant, not a friend. When a companion disagrees on principle, sets a boundary, or bristles at being treated a certain way, the player learns what that person values. Later warmth then feels earned. Friction should come from character and values, not random hostility, and it should leave a way back.

### 3. Reference Games (Principle-Level Only)
- **Baldur's Gate 3:** companions approve or disapprove of the player's choices according to their own values, so the same action can please one companion and offend another.
- **Fallout: New Vegas:** companions react to the player's conduct and can withdraw their trust when it crosses their principles.
- **Mass Effect (trilogy):** squad members argue with the protagonist and with each other over values, which makes their later loyalty feel chosen.

### 4. Objective Pass / Fail Audit Criteria for *Secret Adventures* (`dialogue-tree-data.js`)
**Fields inspected:** `choices[].bondDelta`, `choices[].tone`, `choices[].reply` moods (`angry`, `guarded`), `companion`, `partySubset`.
**Checks:**
- For each companion, count choices where that companion's `bondDelta` is negative **and** the reply shows a principled reason (a value, boundary or pride), not just irritation.
- Check that pushback replies still leave the relationship open (no permanent rupture, still in character).
- Check that negative deltas are not all attached to one tone in a predictable "be mean = -1" pattern (see CR-09).

| Grade | Threshold |
|---|---|
| **PASS** | Each of Q, S, A has 2+ principled pushback moments with a negative `bondDelta`, and each pushback reply states or clearly implies the companion's reason. |
| **PARTIAL** | Each companion has at least 1 principled pushback moment, or one companion's pushback lacks a readable reason. |
| **FAIL** | Any companion never pushes back, or negative deltas exist only as unexplained mood swings. |

---

## CR-05: Memory and Callbacks ("They Remembered")

### 1. Rule ID & Crisp Name
**CR-05: Memory and Callbacks ("They Remembered")**

### 2. Underlying Craft Lesson
Being remembered is one of the strongest signals that a relationship is real. When a character later refers to something the player said or did, even something small, the player feels noticed. Recurring callbacks and shared jokes build a private history between player and companion. Structurally, this needs the game to record earlier choices and to let later dialogue depend on them.

### 3. Reference Games (Principle-Level Only)
- **Hades:** characters notice and comment on small changes in the player's state and behaviour, and the writing leans on that responsiveness to make characters feel attentive and alive.
- **Mass Effect (trilogy):** earlier decisions carry forward and are acknowledged later, and players reacted strongly when late choices failed to reflect what they had invested in characters.
- **Fire Emblem (supports):** support ranks build on earlier conversations between the same pair, so the relationship accumulates history.

### 4. Objective Pass / Fail Audit Criteria for *Secret Adventures* (`dialogue-tree-data.js`)
**Fields inspected:** `choices[].setFlags`, `requiresFlags`, `minBond`, later `opener`/`reply` text that refers to earlier events.
**Checks:**
- **Structural memory:** count nodes whose `requiresFlags` is non-empty, and check that each required flag is set by some earlier choice's `setFlags`.
- **Textual callbacks:** count later nodes whose lines refer back to a specific earlier choice or shared moment (by topic), even if no flag gates them.
- **Orphan flags:** count `setFlags` values that no later node reads or echoes.

| Grade | Threshold |
|---|---|
| **PASS** | At least 6 nodes have non-empty `requiresFlags`, every required flag is settable earlier, and each companion has 2+ later callbacks to an earlier shared moment or choice. |
| **PARTIAL** | 1–5 nodes use `requiresFlags`, or flags are unused but each companion has 2+ textual callbacks. |
| **FAIL** | No node uses `requiresFlags` **and** fewer than 2 companions have any callback, so earlier choices leave no trace the player can notice. |

---

## CR-06: Vulnerability Earned by Trust

### 1. Rule ID & Crisp Name
**CR-06: Vulnerability Earned by Trust**

### 2. Underlying Craft Lesson
Intimacy works as a progression. At low trust, people show a public self. At middle trust, they admit guarded truths. At high trust, they share something private. If a companion reveals their deepest hurt on first meeting, it feels unearned and cheap. If they never open up, the relationship feels stuck. Gating revelation behind bond makes each new disclosure feel like a reward for the player's care.

### 3. Reference Games (Principle-Level Only)
- **Persona 5:** confidant relationships unlock story beats rank by rank, with deeper personal truths at higher ranks.
- **Fire Emblem (supports):** support levels progress from light acquaintance talk to personal and emotional disclosure at the highest rank.
- **Baldur's Gate 3:** companion approval and story progression gate more personal conversations, so trust builds over time.

### 4. Objective Pass / Fail Audit Criteria for *Secret Adventures* (`dialogue-tree-data.js`)
**Fields inspected:** `minBond`, `minZone`, `companion`, `category: "bonding"`, disclosure content of `opener`/`reply`, mood tags (`sad`, `scared`, `tired`).
**Checks:**
- For each ladder (`bond-*-01` at `minBond` 0, `-02` at 2, `-03` at 4, `-04` at 6), rate disclosure depth: **0 = surface**, **1 = guarded hint**, **2 = honest admission**, **3 = private confession**.
- Check that the depth is non-decreasing along the ladder and strictly increases at least twice.
- Check that no `minBond` 0 node (bonding, camp or art) contains a private confession.

| Grade | Threshold |
|---|---|
| **PASS** | All 3 ladders are non-decreasing, each reaches depth 3 at `-04`, each starts at depth 0–1, and no `minBond` 0 node contains a private confession. |
| **PARTIAL** | Two ladders meet the PASS pattern, or all ladders rise but the top stays at depth 2. |
| **FAIL** | Any ladder decreases in depth, any ladder starts with a private confession at `minBond` 0, or a companion never goes beyond guarded hints. |

---

## CR-07: Companion-to-Companion Chemistry

### 1. Rule ID & Crisp Name
**CR-07: Companion-to-Companion Chemistry**

### 2. Underlying Craft Lesson
A party feels alive when its members have relationships with each other, not only with the protagonist. When companions tease, defend, disagree with or quietly look after one another, the group becomes a small society the player enjoys watching. These exchanges also reveal character from a second angle, because people behave differently with peers than with a leader.

### 3. Reference Games (Principle-Level Only)
- **Mass Effect (trilogy) / Dragon Age:** party members banter with each other while travelling, and writers collaborated when their characters interacted so both voices stayed true.
- **Baldur's Gate 3:** companions comment on each other in camp and on the road, which builds inter-party relationships.
- **Fire Emblem (supports):** the support system is built on relationships between pairs of units, many of whom are not the protagonist.

### 4. Objective Pass / Fail Audit Criteria for *Secret Adventures* (`dialogue-tree-data.js`)
**Fields inspected:** `partySubset` (`QS`, `QSA`), `category: "camp"`, `opener`/`reply` speaker sequences, `bondDelta` touching 2+ companions.
**Checks:**
- Count **companion-to-companion exchanges**: a line by Q, S or A that directly addresses or responds to another companion (not the Hero), within multi-companion nodes.
- Count exchanges where one companion **defends, teases, corrects or cares for** another.
- Check `presentOnly` safety: removing one companion must not leave the other answering a dropped line.

| Grade | Threshold |
|---|---|
| **PASS** | At least 6 companion-to-companion exchanges across the multi-companion nodes (`QS` 6 + `QSA` 6 camp nodes, plus multi-speaker art nodes), covering all three pairs (Q–S, Q–A, S–A) at least once, with at least 2 exchanges showing defence or care. |
| **PARTIAL** | 3–5 exchanges, or all three pairs not covered. |
| **FAIL** | Fewer than 3 exchanges, or companions only ever speak to the Hero. |

---

## CR-08: Low-Stakes Breathing Room

### 1. Rule ID & Crisp Name
**CR-08: Low-Stakes Breathing Room**

### 2. Underlying Craft Lesson
Players bond with characters in quiet moments: sharing food, resting, joking, doing small ordinary things. Low-stakes scenes let personality show without plot pressure, and they give warmth that makes later danger matter more. The contrast between danger and rest is what makes the party feel like people who live together, not just a combat unit.

### 3. Reference Games (Principle-Level Only)
- **Final Fantasy VII:** quiet rest and campfire-style conversations between story beats let party members talk about themselves and each other outside combat.
- **Baldur's Gate 3:** camp is a recurring social space where companions talk, bicker and open up between adventures.
- **Persona 5:** everyday hangouts outside the main conflict build the relationships that the high-stakes story later draws on.

### 4. Objective Pass / Fail Audit Criteria for *Secret Adventures* (`dialogue-tree-data.js`)
**Fields inspected:** `category`, `campState` (`happy`, `hurt`, `concerned`), `trigger`, mood tags (`laugh`, `happy`, `calm`), topic of lines.
**Checks:**
- Count **low-stakes nodes**: camp nodes whose topic is ordinary shared life (food, rest, jokes, small habits, teasing) rather than injury, danger or plot.
- Check the `campState: "happy"` nodes (6) for genuine everyday warmth or humour.
- Check that each companion appears in at least 1 low-stakes node.

| Grade | Threshold |
|---|---|
| **PASS** | At least 5 low-stakes nodes, at least 4 of the 6 `happy` camp nodes are genuinely light or warm, and each of Q, S, A appears in 1+ low-stakes node. |
| **PARTIAL** | 3–4 low-stakes nodes, or one companion missing from low-stakes scenes. |
| **FAIL** | Fewer than 3 low-stakes nodes, or camp scenes are almost entirely about injury, worry or plot. |

---

## CR-09: Choice Asymmetry (Not Just Nice +1 / Mean −1)

### 1. Rule ID & Crisp Name
**CR-09: Choice Asymmetry (Not Just Nice +1 / Mean −1)**

### 2. Underlying Craft Lesson
Choices feel meaningful when the "right" answer depends on who is listening. Different people value different things: one wants honesty, another wants humour, another respects restraint or bluntness. If kindness always raises bond and rudeness always lowers it, the player stops role-reading and starts picking the obvious button. When companions reward different approaches, the player pays attention to each person, and approval feels personal.

### 3. Reference Games (Principle-Level Only)
- **Baldur's Gate 3:** the same choice can raise one companion's approval and lower another's, because approval follows each companion's values.
- **Fallout: New Vegas:** companions judge the player's actions through their own beliefs, so pleasing everyone is not always possible.
- **Mass Effect (trilogy):** dialogue options express attitude, and companions respond according to their own outlook rather than a single niceness scale.

### 4. Objective Pass / Fail Audit Criteria for *Secret Adventures* (`dialogue-tree-data.js`)
**Fields inspected:** `choices[].tone`, `choices[].bondDelta`, `choices[].label`, `companion`, multi-companion `bondDelta` (23 nodes touch 2+ companions).
**Checks:**
- Build a tone × companion table: for each `tone`, the average `bondDelta` for Q, S and A.
- Count **asymmetric choices**: choices where one companion's `bondDelta` is positive and another's is negative or zero in the same choice.
- Count **"counter-intuitive" rewards**: a non-warm tone (`blunt`, `dry`, `teasing`, `guarded`) that earns `+1` or `+2` from a companion who values it; and a warm/protective tone that earns a negative delta from a companion who dislikes being fussed over.
- Check whether the kindest-sounding label is the best bond outcome in more than 85% of nodes (a sign of a niceness scale).

| Grade | Threshold |
|---|---|
| **PASS** | At least 3 asymmetric multi-companion choices, at least 3 counter-intuitive rewards spread across at least 2 companions, and the kindest label is best in 85% or fewer of nodes. |
| **PARTIAL** | 1–2 asymmetric choices, or counter-intuitive rewards exist for only 1 companion. |
| **FAIL** | No asymmetric choices and no counter-intuitive rewards, so bond follows a uniform nice/mean scale. |

---

## CR-10: Reciprocal Care (They Look After the Hero)

### 1. Rule ID & Crisp Name
**CR-10: Reciprocal Care (They Look After the Hero)**

### 2. Underlying Craft Lesson
Relationships go both ways. If the protagonist is always the one listening, helping and comforting, companions become patients rather than friends. When a companion notices the Hero's tiredness, worry or wound, asks how the Hero is doing, or offers practical help, the player feels cared for. Feeling cared for by a character is a direct route to caring about that character.

### 3. Reference Games (Principle-Level Only)
- **Hades:** characters notice small things about the player and show that they care, which the writer describes as part of what makes them feel attentive.
- **Mass Effect (trilogy):** crew members check in on the protagonist during and after hard stretches, which makes the ship feel like a community.
- **Disco Elysium:** a partner who quietly keeps the protagonist steady and notices their state becomes deeply valued precisely because the care runs toward the player character.

### 4. Objective Pass / Fail Audit Criteria for *Secret Adventures* (`dialogue-tree-data.js`)
**Fields inspected:** `opener`/`reply` lines by Q, S, A that address `{H}` or the Hero's state; `campState: "concerned"`/`"hurt"`; `category`.
**Checks:**
- Count **Hero-directed care lines**: a companion asks about, notices, reassures or practically helps the Hero (for example offering watch, food, first aid or a check-in).
- Separate care for the Hero from care for other companions.
- Check that care fits each voice (Mira playful, Sorrel formal, Brunn gruff).

| Grade | Threshold |
|---|---|
| **PASS** | Each of Q, S, A has 2+ Hero-directed care moments, at least 1 of which is companion-initiated (in an `opener`). |
| **PARTIAL** | Each companion has at least 1 Hero-directed care moment. |
| **FAIL** | Any companion never shows care toward the Hero, or care flows only from Hero to companions. |

---

## CR-11: One Shared Thing, Different Lenses (Prism Effect)

### 1. Rule ID & Crisp Name
**CR-11: One Shared Thing, Different Lenses (Prism Effect)**

### 2. Underlying Craft Lesson
Character is revealed by interpretation. When several companions react to the same object, place or event, and each notices something different, the player sees who each person is through what they pay attention to. The shared stimulus makes the comparison clear, and the differences make each companion distinct and memorable.

### 3. Reference Games (Principle-Level Only)
- **Hades:** different characters comment on the same player circumstances, each through their own interests, so one situation produces several distinct character reactions.
- **Baldur's Gate 3:** companions react to the same events and locations according to their own histories and values.
- **Dragon Age:** companions were designed to react to each game's central themes from their own perspectives.

### 4. Objective Pass / Fail Audit Criteria for *Secret Adventures* (`dialogue-tree-data.js`)
**Fields inspected:** `category: "art"`, `artId`, `partySubset: "any"`, `minZone`/`maxZone`, speaker of each line, content focus of each companion's lines.
**Checks:**
- For each multi-companion art node (Zones 2–5, where 2+ companions can be present), classify what each speaking companion focuses on: craft/detail, danger, story/lore, people, humour, self-reference, and so on.
- A node **shows the prism** if at least 2 companions speak and their focuses differ in a way that fits their character.
- Check that art replies still read cleanly under `presentOnly` filtering.

| Grade | Threshold |
|---|---|
| **PASS** | At least 60% of the 25 art nodes in Zones 2–5 show the prism, and each companion's focus pattern is consistent with their character across nodes. |
| **PARTIAL** | 35–59% of those nodes show the prism. |
| **FAIL** | Below 35%, or companions mostly restate the same observation about the painting. |

---

## CR-12: Subtext and Restraint in High-Gravity Moments

### 1. Rule ID & Crisp Name
**CR-12: Subtext and Restraint in High-Gravity Moments**

### 2. Underlying Craft Lesson
In the heaviest moments, explaining a feeling often weakens it. Strong writing lets emotion show through what is left unsaid: a short sentence, a change of subject, a practical gesture, a pause. Restraint trusts the player to read the feeling, and that act of reading creates closeness. Over-explaining turns grief or revelation into a summary.

### 3. Reference Games (Principle-Level Only)
- **Final Fantasy VII:** key emotional beats often rely on understatement and behaviour rather than long explanations of feeling.
- **Disco Elysium:** character writing uses implication and small reactions to carry emotional weight.
- **Fire Emblem (supports):** the best high-rank supports often let a gesture or a short admission carry the feeling instead of a speech.
- **Quiet-drama tradition (Chekhov, as a literary reference):** everyday understatement carries grief more strongly than declaration.

### 4. Objective Pass / Fail Audit Criteria for *Secret Adventures* (`dialogue-tree-data.js`)
**Fields inspected:** high-gravity nodes: `art-zone5-08`, `art-zone5-09`, `campState: "concerned"` nodes, `minBond` 6 bonding nodes (`bond-*-04`), mood tags (`sad`, `scared`, `shock`).
**Checks:**
- List the high-gravity nodes (expected 2 reveal art nodes + 6 concerned camp nodes + 3 top-bond bonding nodes = about 11).
- Mark a node as **restrained** if its emotional peak is carried by understatement, deflection, a short line, silence or a practical gesture, and no line spells out the feeling in abstract emotion words ("I feel sad/ashamed/afraid...") unless immediately undercut.
- Mark a node as **over-explained** if two or more lines state the emotion directly or summarise its meaning for the player.

| Grade | Threshold |
|---|---|
| **PASS** | At least 75% of high-gravity nodes are restrained, and neither `art-zone5-08` nor `art-zone5-09` is over-explained. |
| **PARTIAL** | 50–74% restrained, with at most one reveal node over-explained. |
| **FAIL** | Below 50% restrained, or both reveal nodes over-explained. |

---

## 4. Summary Grading Checklist

| Rule | Name | What to check (fields) | PASS threshold |
|---|---|---|---|
| CR-01 | Capable, with one specific endearing flaw | Competence vs flaw lines per companion (`opener`, `reply`) | Each of Q/S/A: 2+ competence lines and 1 specific flaw recurring in 2+ nodes; helpless in at most 1 node |
| CR-02 | A life and agenda of their own | Companion-initiated `opener`s; bonding ladder content | Each companion 2+ self-initiated openers and 3 of 4 ladder nodes with personal agenda |
| CR-03 | Distinct voice and emotional mask | Blind attribution of 15 lines; mask-vs-feeling moments; canon voice rules | 13+/15 attributed; each companion 2+ mask moments; canon voice holds |
| CR-04 | Earned friction and pushback | Negative `bondDelta`, reply reasons and moods | Each companion 2+ principled pushbacks with readable reason |
| CR-05 | Memory and callbacks | `requiresFlags`, `setFlags`, textual callbacks | 6+ nodes with `requiresFlags` (all settable earlier); each companion 2+ callbacks |
| CR-06 | Vulnerability earned by trust | `minBond` ladders 0/2/4/6; disclosure depth 0–3 | All 3 ladders non-decreasing, start 0–1, reach 3 at `-04`; no confession at `minBond` 0 |
| CR-07 | Companion-to-companion chemistry | `QS`/`QSA` nodes, speaker sequences | 6+ companion-to-companion exchanges; all three pairs; 2+ defence/care |
| CR-08 | Low-stakes breathing room | `category: camp`, `campState: happy`, topics | 5+ low-stakes nodes; 4/6 `happy` nodes light; each companion in 1+ |
| CR-09 | Choice asymmetry | `tone` × `bondDelta` per companion; multi-companion deltas | 3+ asymmetric choices; 3+ counter-intuitive rewards across 2+ companions; kindest label best in ≤85% of nodes |
| CR-10 | Reciprocal care | Companion lines directed at Hero's state | Each companion 2+ Hero-directed care moments, 1+ companion-initiated |
| CR-11 | Prism effect | Art nodes Zones 2–5, per-companion focus | 60%+ of 25 nodes show differing, in-character focuses |
| CR-12 | Subtext and restraint | `art-zone5-08/09`, concerned camp, `bond-*-04` | 75%+ of ~11 high-gravity nodes restrained; neither reveal node over-explained |

**Schema observation for the auditor (not a grade):** at inspection time, all 58 nodes had `requiresFlags: []` while 56 distinct flags were set by choices. CR-05 should confirm this directly before grading.
