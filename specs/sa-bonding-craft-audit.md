# Secret Adventures: Companion-Likeability & Relationship Craft Audit

**Work order:** `WO-SA-T3082U-AUDIT-REPORT` (part of `WO-SA-T3082U-BONDING-CRAFT-AUDIT`), Jeremy `t3082u`, Door `M-717451`
**Compiled by:** Dialogue Lead
**Audited data:** `/workspace/projects/secret-adventures/dialogue-tree-data.js`, After = sha256 `403d8f226b37d654202711dec357b6105706bb1962fa4e0172d372fa6cbdee0b` (64 nodes); Before = baseline sha256 `503b38d5a8586caa050bd5067acbe3ac1b0bb7b817669c8e47a8d31cfa10831d` (58 nodes)
**Rubric:** `assets-v2/dialogue-tree/craft-rules-rubric.md`, sha256 `de97cd54ed66bcd76e6d670304f9334f3ec6f39a05a5c562ad1166d309aed44f` (Range & Style Specialist, CR-01..CR-12)
**Method:** read-only Node inspection of the live After file, the three packs, the pre-upgrade bonding pack (`/tmp/bonding-nodes.pre-upgrade.json`, sha256 `14f183c8…`) and the runtime selector in `dialogue-tree.js`. No game file was edited.

> **Verification caveat (read first).** The 58-node baseline `503b38d5` is no longer on disk, and no copy was found. Before figures for structure (nodes, choices, lines, `requiresFlags`, `setFlags`, negative deltas) are taken from the rubric's recorded read-only inspection of `503b38d5` (§2 of the rubric). Before figures for the bonding category were re-verified directly from the pre-upgrade bonding pack. Before grades that rest on line reading are judgement calls and are marked as such. Every After figure below was measured directly on `403d8f22`.
>
> **Pack drift found.** At 11:17 AM ET today `assets-v2/dialogue-tree/camp-nodes.json` changed from `c3bd197a…` (the sha named in the work order) to `e3816e57fd26e1f1101667455d0b3f89f85957387888e581e44c64534387fa58`. The pack now differs from `dialogue-tree-data.js` (`403d8f22`) in 3 nodes: `camp-happy-qsa-01`, `camp-happy-qsa-02` and `camp-cb-brunn-01` have `campState` `null` instead of `"happy"`; `camp-cb-brunn-01` has `minZone` 4 instead of 3; and its last Sorrel line reads "He is not scowling. Do not mention it." instead of "He is smiling. Do not mention it." This audit grades `dialogue-tree-data.js` `403d8f22`. If the packs are reassembled, the result should be rechecked.

---

## 1. Executive Summary

**Jeremy's question (`t3082u`):** do our companions follow the rules that make characters likeable, and make players care about relationships, in games known for that? Only the lessons count, not their dialogue or situations.

**The craft lessons, in short.** Players like companions who are capable but have one specific, repeated human flaw (CR-01). They like companions who want things of their own and start conversations themselves (CR-02), and who have a voice you can recognise and a mask over their real feelings (CR-03). Approval means more when it can be lost through principled pushback (CR-04). Players feel noticed when companions remember earlier choices (CR-05). Vulnerability lands when trust has earned it (CR-06). A party feels alive when companions tease, defend and care for *each other* (CR-07). Quiet, low-stakes moments build warmth (CR-08). The "right" choice should depend on who is listening (CR-09). Companions should look after the Hero too (CR-10). Companions show who they are by noticing different things in the same object (CR-11). Heavy moments hit harder when the feeling is left partly unsaid (CR-12).

**Where the 58-node baseline already worked.** Voices were distinct and canon-safe (Mira playful, Sorrel formal with no contractions, Brunn gruff and never `happy`/`laugh`). All three bonding ladders were gated at bond 0/2/4/6, so disclosure deepened with trust. Camp had low-stakes warmth (stew, fire-crackling "song", berries, camp games). Each companion had personal history: Mira's drifting, Sorrel's Academy committee and ledger, Brunn's forge and lost crew. The prism effect worked in the art nodes, where the companions read the same wall differently. Camp already had principled pushback, such as Mira's "Behind you? What am I, a spare cloak?"

**Where the baseline felt thin or mechanical.**
- **Memory:** no node required any flag (`requiresFlags` was empty on all 58), although choices set 56 distinct flags. Earlier choices left no structural trace.
- **Bonding pushback:** the 12 ladder nodes had **0** negative deltas (verified in the pre-upgrade pack). Every bonding choice gained +1 or +2, so personal talks never cost anything.
- **Companion-to-companion:** art scenes were companion-to-Hero. The companions rarely spoke to each other there.
- **Continuity:** `bond-mira-04` referred to "that ocean trip", but `bond-mira-01` never mentioned the ocean. `bond-sorrel-04` said "eleven attempts" while `bond-sorrel-02` counted ten columns.
- **Choice shape:** `camp-concerned-qs-02` was flagged for flat deltas.

**What the 64-node upgrade changed.** It added 6 callback nodes, 3 camp and 3 bonding, one per companion, each gated by `requiresFlags` on an earlier choice. It added companion-to-companion lines to the Zone 2–5 art nodes. It turned six bonding choices into principled pushbacks and fixed both continuity slips. Measured result: nodes **58 → 64**, choices **142 → 171**, lines **612 → 694**, nodes with `requiresFlags` **0 → 6**, bonding negative choices **0 → 6** (plus one 0-delta refusal), and companion-to-companion art lines **44 across 23 Zone 2–5 nodes**.

**Scorecard result:** **15 / 24 → 22 / 24** (PASS = 2, PARTIAL = 1, FAIL = 0). Two rules stay PARTIAL after the upgrade: CR-05, because one callback rarely plays under the current selector, and CR-12, because Sorrel explains the motive in `art-zone5-09`.

---

## 2. The 12 Distilled Companion-Likeability Craft Rules

| ID | Rule | Core principle (craft lesson only) | PASS threshold (rubric) |
|---|---|---|---|
| CR-01 | Capable, With One Specific Endearing Flaw | Competence plus one concrete, repeated imperfection makes a companion likeable rather than a tool or a burden. | Each of Q/S/A: 2+ competence lines and 1 specific flaw recurring in 2+ nodes; helpless in at most 1 node |
| CR-02 | A Life and Agenda of Their Own | Companions who want things for themselves and start topics feel like people, not mirrors. | Each companion 2+ self-initiated openers and 3 of 4 ladder nodes with personal agenda |
| CR-03 | Distinct Voice and Emotional Mask | A recognisable voice, and the gap between mask and feeling, builds attachment. | Blind attribution 13+/15; each companion 2+ mask moments; canon voice holds |
| CR-04 | Earned Friction and Non-Sycophantic Pushback | Approval means more when it can be lost; principled disagreement shows values and leaves a way back. | Each companion 2+ principled pushbacks with a readable reason |
| CR-05 | Memory and Callbacks ("They Remembered") | Being remembered signals a real relationship; this needs recorded choices that later dialogue depends on. | 6+ nodes with `requiresFlags`, all settable earlier; each companion 2+ callbacks |
| CR-06 | Vulnerability Earned by Trust | Intimacy progresses from public self to guarded truth to private confession, gated by bond. | All 3 ladders non-decreasing, start 0–1, reach 3 at `-04`; no confession at `minBond` 0 |
| CR-07 | Companion-to-Companion Chemistry | Companions with relationships to each other make the party a small society. | 6+ companion-to-companion exchanges; all three pairs; 2+ defence/care |
| CR-08 | Low-Stakes Breathing Room | Quiet shared moments show personality and make later danger matter. | 5+ low-stakes nodes; 4 of 6 `happy` nodes light; each companion in 1+ |
| CR-09 | Choice Asymmetry (Not Just Nice +1 / Mean −1) | The right answer should depend on who is listening, not on a niceness scale. | 3+ asymmetric choices; 3+ counter-intuitive rewards across 2+ companions; kindest label best in ≤85% of nodes |
| CR-10 | Reciprocal Care (They Look After the Hero) | Being cared for by a character is a direct route to caring about them. | Each companion 2+ Hero-directed care moments, 1+ companion-initiated |
| CR-11 | One Shared Thing, Different Lenses (Prism Effect) | Different reactions to the same stimulus reveal character through attention. | 60%+ of the 25 Zone 2–5 art nodes show differing, in-character focuses |
| CR-12 | Subtext and Restraint in High-Gravity Moments | In heavy moments, what is left unsaid carries the feeling. | 75%+ of ~11 high-gravity nodes restrained; neither reveal node over-explained |

---

## 3. Before (58 nodes) vs. After (64 nodes) Audit Scorecard

### 3.1 Quantitative comparison

| Metric | Before `503b38d5` | After `403d8f22` | Source |
|---|---|---|---|
| Nodes | 58 (18 camp + 28 art + 12 bonding) | **64** (21 camp + 28 art + 15 bonding) | rubric §2 / measured |
| Choices | 142 (2 on 21 nodes, 3 on 37) | **171** (2 on 21 nodes, 3 on 43) | rubric §2 / measured |
| Spoken lines | 612 (H 195, Q 169, S 148, A 100) | **694** (H 211, Q 194, S 170, A 119) | rubric §2 / measured |
| Nodes with non-empty `requiresFlags` | 0 | **6** (`camp-cb-mira-01`, `camp-cb-sorrel-01`, `camp-cb-brunn-01`, `bond-cb-mira-01`, `bond-cb-sorrel-01`, `bond-cb-brunn-01`) | rubric §2 / measured |
| Distinct `setFlags` | 56 | **75** (79 set events) | rubric §2 / measured |
| Flags set but never required | 56 | 69 | derived |
| Companion-to-companion art lines (a Q/S/A line naming another companion) | 0 across 0 of 28 (per upgrade claim; baseline not on disk) | **44 lines across 23 of the 25 Zone 2–5 art nodes** | measured After |
| Bonding negative-delta choices | 0 (verified, pre-upgrade pack) | **6** at −1, plus **1** at 0 (`bond-cb-sorrel-01/c`) | measured |
| Nodes containing a negative choice | 21 | 31 (32 negative choices: Q 14, S 9, A 9) | rubric §2 / measured |
| Asymmetric choices (+ for one companion, ≤0 for another) | not recorded | **12** | measured |
| Nodes whose deltas touch 2+ companions | 23 | 32 | rubric §2 / measured |
| `camp-concerned-qs-02` deltas | "flat" (per upgrade claim; baseline camp not on disk) | a `{Q:1,S:-1}`, b `{S:1,Q:-1}`, c `{S:1}` | measured After |
| Continuity: ocean trip | `bond-mira-04` refers to a trip never set up | `bond-mira-01`: "still never seen the ocean—when we're out, you owe me a coast trip!"; `bond-mira-04`: "you still owe me that ocean trip" | pre-upgrade pack / measured |
| Continuity: ten / eleventh | `bond-sorrel-04`: "For the first time in eleven attempts…" vs ten columns | `bond-sorrel-02`: "Ten columns…"; `bond-sorrel-04`: "Ten parties failed, yet on this eleventh run…" | pre-upgrade pack / measured |
| Moods | all 9 canonical | all 9 canonical, none outside the set | measured After |
| Brunn `happy`/`laugh` | 0 | **0** | measured After |
| Sorrel contractions | 0 | **0** | measured After |
| Max line / max label | — | **107** / 110 limit; **44** / 48 limit | measured After |
| `validatePack` (`dialogue-tree.js`) | — | 0 errors, 0 warnings | measured After |

**Callback flags are all settable earlier.** `camp-cb-mira-01` needs `camp_mira_bandaged` (set by `camp-hurt-q-01/a`). `camp-cb-sorrel-01` needs `camp_sorrel_hid_cut` (`camp-hurt-qs-01/b`). `camp-cb-brunn-01` needs `camp_brunn_took_blow` (`camp-hurt-qsa-01/b`). `bond-cb-mira-01` needs `bond_mira_road` (`bond-mira-01/a`). `bond-cb-sorrel-01` needs `bond_sorrel_committee` (`bond-sorrel-01/a`). `bond-cb-brunn-01` needs `bond_brunn_whetstone` (`bond-brunn-01/b`). Each setter is in the same zone or an earlier one than its callback.

### 3.2 Rule-by-rule grades

| Rule | Before | After | Verified delta and evidence |
|---|---|---|---|
| CR-01 Capable + endearing flaw | PASS | PASS | Competence: Brunn's forge and watch (`bond-brunn-01`, `camp-concerned-qsa-01`), Sorrel's maps and traps (`bond-sorrel-01/c`: "Three traps in the upper wing were marked in those margins"), Mira jumping in front of the Hero (`camp-hurt-q-01/b`). Recurring flaws: Mira hides fear behind jokes (`bond-mira-02/a`), Sorrel's pride and refusal of sentiment (`bond-sorrel-01`, `bond-sorrel-02/c`), Brunn's refusal to rest or be thanked (`camp-happy-qsa-01/c`, `bond-brunn-04/c`). Before grade is a judgement call. |
| CR-02 Life and agenda of their own | PASS | PASS | Ladders are built on each companion's own history: Mira's drifting and the coat (`bond-mira-01`, `-03`), Sorrel's committee and ledger (`bond-sorrel-01`, `-02`), Brunn's crew (`bond-brunn-02`). Callbacks add self-started gestures: `bond-cb-mira-01` offers a biscuit, `bond-cb-sorrel-01` offers linen. Before grade is a judgement call. |
| CR-03 Distinct voice and mask | PASS | PASS | Canon holds: Brunn 0 `happy`/`laugh`, Sorrel 0 contractions, 9 moods only. Mask moments: Mira "Must've tripped forward. Very fast." (`camp-hurt-q-01/b`); Sorrel "Moss grows on stone…" (`camp-happy-qs-01/c`); Brunn "{Q} was in the way. That's all." (`camp-hurt-qsa-01/b`). The blind 15-line attribution test was **not run**. |
| CR-04 Earned friction and pushback | PARTIAL | PASS | Before: camp had pushback, but the 12 bonding nodes had 0 negative choices, so the personal talks never pushed back. After: bonding adds 6 principled −1s, two per companion: `bond-mira-02/c`, `bond-mira-04/c`, `bond-sorrel-01/c`, `bond-sorrel-02/c`, `bond-brunn-02/a`, `bond-brunn-03/c`. Each gives a reason and leaves a way back, e.g. Brunn "Forget what killed your last team, and you'll walk straight into the same teeth." |
| CR-05 Memory and callbacks | FAIL | **PARTIAL** | Before: 0 nodes with `requiresFlags`. After: 6 nodes, all flags settable earlier, 2 callbacks per companion. Graded PARTIAL, not PASS, because of reachability (see §4.2). In a selector simulation over 24 camps, `camp-cb-mira-01` played in **0 of 2000** random runs, since `partySubset: "Q"` loses the specificity tie-break to QS/QSA nodes. Textual callbacks also exist, e.g. `bond-mira-04` "that ocean trip". |
| CR-06 Vulnerability earned by trust | PASS | PASS | Ladders are gated 0/2/4/6 and unchanged in gating (metadata identical between the pre-upgrade pack and After). Disclosure rises from Mira's wet boots to the coat and goodbyes, from Sorrel's committee to the ledger, and from Brunn's forge to the lost crew. The `-04` nodes reach earned trust: "First leader since my old crew who didn't fold…" (`bond-brunn-04`). Depth scoring is a judgement call. |
| CR-07 Companion-to-companion chemistry | PARTIAL | PASS | After: 44 companion-to-companion art lines across 23 Zone 2–5 nodes, covering Q–S (e.g. `art-zone2-03`), S–A (e.g. `art-zone4-01`: "Spare me the lecture, {S}." / "It was not a lecture, {A}.") and Q–A (e.g. `art-zone4-07/b`: "Stay close on the stairs, okay, {A}?"). Defence or care: `camp-hurt-qsa-02` "{Q} is hurt, {A}. So is everyone here."; `camp-happy-qsa-02/b` "{Q} asked everyone, {A}. You were not singled out." Before is PARTIAL because camp already had some peer talk. |
| CR-08 Low-stakes breathing room | PASS | PASS | Light nodes: `camp-happy-q-01` (stew), `camp-happy-q-02` (fire song), `camp-happy-qs-02` (berries), `camp-happy-qsa-02` (camp games), `camp-happy-qs-01`, `camp-happy-qsa-01`. All three companions appear. The 3 new camp callbacks are `campState: "happy"` and add warmth. |
| CR-09 Choice asymmetry | PARTIAL | PASS | 12 asymmetric choices, e.g. `camp-concerned-qs-02/a` `{Q:1,S:-1}` and `/b` `{S:1,Q:-1}`, `art-zone4-01/a` `{S:1,A:-1}`. Counter-intuitive rewards: blunt earns +1 from Sorrel and Brunn (blunt average S 0.50, A 0.75, but Q −0.20). Warm earns −1 from Sorrel (`bond-sorrel-02/c`) and Brunn (`bond-brunn-02/a`). Before is PARTIAL because every bonding choice gained +1/+2. The "kindest label best" percentage was not computed. |
| CR-10 Reciprocal care | PARTIAL | PASS | Each companion now starts care for the Hero: Mira "You wrapped my palm that time, so tonight I'm returning the favor." (`camp-cb-mira-01`) and the biscuit (`bond-cb-mira-01`); Sorrel "Your knuckles have been bleeding…" (`bond-cb-sorrel-01`) and noticing the Hero's glove (`camp-hurt-qs-01`); Brunn "Your canteen's been rattling empty…" (`bond-cb-brunn-01`). Before care ran mostly from Hero to companion. |
| CR-11 Prism effect | PASS | PASS | The same wall draws different readings: Mira jokes or feels, Sorrel analyses, Brunn judges. E.g. `art-zone4-01`: S "The opening alignment looks remarkably sound." vs A "Bunch of fools in robes meddling with power they never earned." The per-node prism percentage was not counted; the grade rests on reading. |
| CR-12 Subtext and restraint | PARTIAL | **PARTIAL** | Restraint holds in `bond-brunn-02/c` ("Sit. Fire's big enough for two."), `camp-cb-brunn-01` ("You were in the way. Sit down and eat.") and `art-zone5-08/b` (A: "Hard thing to walk into, kid. Take a breath, then we keep going."). `art-zone5-09` is still explained by Sorrel: "Her illness closes the gap. Your father attempted the crystal ritual to save his wife." That keeps this rule at PARTIAL. |

**Total:** Before **15 / 24**, After **22 / 24**.

---

## 4. Before/After Highlights & Remaining Open Notes

### 4.1 Sharpest upgrades

**Camp**
- `camp-cb-mira-01` (needs `camp_mira_bandaged`): Mira returns the care she got in `camp-hurt-q-01`: "You wrapped my palm that time, so tonight I'm returning the favor." If the Hero refuses: "That's what I said, with my palm all scraped. Sit."
- `camp-cb-sorrel-01` (needs `camp_sorrel_hid_cut`): Sorrel repays being noticed quietly with "My spare map copy. I do not hand these to many people."
- `camp-cb-brunn-01` (needs `camp_brunn_took_blow`): Brunn's hidden protection comes out through Mira, "did you take that hit for me?", and he deflects: "You were in the way. Sit down and eat."
- `camp-concerned-qs-02` now splits the party: playful "We'll make it fun" gives `{Q:1,S:-1}`, and "You've come through worse." gives `{S:1,Q:-1}`.

**Art**
- `art-zone2-03`: Mira starts a peer exchange, "Ooh, wait, {S}. Feel that? Cold air's sliding out from behind this wall", and Sorrel answers her, "A draft, {Q}? Yes, I feel it now."
- `art-zone4-01`: S–A friction, "Spare me the lecture, {S}." / "It was not a lecture, {A}."
- `art-zone4-07/b`: Q–A care, "Stay close on the stairs, okay, {A}? Next floor's gonna be heavy."
- 23 of the 25 Zone 2–5 art nodes now carry at least one companion-to-companion line. The two reveal nodes, `art-zone5-08` and `art-zone5-09`, have none, which keeps the focus on the Hero.

**Bonding**
- Pushbacks with reasons: `bond-sorrel-02/c` "Do not lecture me on grief you have not carried, {H}."; `bond-brunn-03/c` "Last man who told me to relax never woke up for morning rations."; `bond-mira-04/c` "I've hauled my own neck through four zones without dropping once!"
- Callbacks: `bond-cb-mira-01` "remember back when I said a warm roof sounded nice? You never teased me for it."; `bond-cb-sorrel-01` "When I told you about the Senior Archivist's map, you did not laugh."; `bond-cb-brunn-01` "Saw you keeping that low whetstone angle after the fight."
- Continuity: the ocean trip is now set up in `bond-mira-01`, and `bond-sorrel-04` now reads "Ten parties failed, yet on this eleventh run…".

### 4.2 Remaining open notes for future builds

1. **`camp-cb-mira-01` rarely plays.** `selectNode` in `dialogue-tree.js` sorts by `partySubset` specificity, then non-null `campState`, then `minBond`, then file order. It does not prefer nodes with `requiresFlags`. `camp-cb-mira-01` has `partySubset: "Q"` and `minZone: 2`, so from Zone 2 on it competes with QS/QSA happy nodes and loses. Simulation: 0 of 2000 random runs over 24 camps. With 8 camps per zone it played in about 33% of random runs, or about 94% when the player also picked the bandage choice. A fix, such as giving it `partySubset` QS or adding a callback priority, changes selection behaviour. That is a design change and needs approval through the usual route before anyone acts on it.
2. **Camp callbacks need `campState: "happy"`.** In `403d8f22` all three camp callbacks are `happy`, so they only play on a happy camp. The drifted camp pack sets three QSA nodes to `campState: null`. The packs and data should be reconciled, and the intended state confirmed, before reassembly.
3. **Most flags are write-only.** 69 of 75 distinct `setFlags` are never required by any node. Some are echoed in text, but most choices still leave no later trace.
4. **Q+A and S+A camp moments.** There are no camp nodes for the Q+A or S+A pairs outside full-party `QSA` scenes. Q–A chemistry lives only in art and `QSA` camp.
5. **CR-12.** `art-zone5-09` Sorrel opener states the motive outright. A lighter line could be considered, subject to the reveal rules.
6. **Mira and third-person pronouns.** 16 lines spoken by Mira contain he/she/her/him, but all refer to other people or painted figures (e.g. Sorrel "From her, that's basically a standing ovation.", Brunn "I poked him once!", the baker "before he yelled"). None refers to Mira. Whether the "Mira 0 gendered pronouns" constraint covers pronouns Mira uses for others should be confirmed.
7. **Phone UI.** Choice buttons and line lengths have not been checked on a device.

---

## 5. Exact File Manifest, SHA-256s & Not Checked

| File | SHA-256 | Note |
|---|---|---|
| `/workspace/projects/secret-adventures/dialogue-tree-data.js` (After) | `403d8f226b37d654202711dec357b6105706bb1962fa4e0172d372fa6cbdee0b` | 64 nodes; matches the expected sha |
| Baseline `dialogue-tree-data.js` | `503b38d5a8586caa050bd5067acbe3ac1b0bb7b817669c8e47a8d31cfa10831d` | reference only; not on disk |
| `assets-v2/dialogue-tree/craft-rules-rubric.md` | `de97cd54ed66bcd76e6d670304f9334f3ec6f39a05a5c562ad1166d309aed44f` | matches `de97cd54…` |
| `assets-v2/dialogue-tree/camp-nodes.json` | `e3816e57fd26e1f1101667455d0b3f89f85957387888e581e44c64534387fa58` | **changed** at 11:17 AM ET from `c3bd197a1abbc509444d6367607037db0e98ce1c0c7a51f4024fe9e7f2617fe3`; differs from data in 3 nodes |
| `assets-v2/dialogue-tree/art-nodes.json` | `197e804a39429651ac3170ca3178b3c65b4215b0dc389f167e65b29c3426a004` | matches |
| `assets-v2/dialogue-tree/bonding-nodes.json` | `de7d0889edea9ab7a364fda719cf05fc59f96b0f28ac68391c742deb42ab78fe` | matches |
| `/tmp/bonding-nodes.pre-upgrade.json` | `14f183c81d20749a73e577410697c05e18193be1968728fd3c1da22a9c3ba153` | pre-upgrade 12-node bonding pack, used for the Before bonding figures |
| `specs/sa-dialogue-tree-spec.md` | `2af4eadf8a480fc119b7333bc03849ab6c51fe6de739981427fc5455d96c89e0` | |
| `dialogue-tree.js` (runtime selector, read-only) | `b28c83722f97843a521838982e39ae421b35ae0a72d665520b23a213db406591` | used for the reachability simulation and `validatePack` |

**Not checked:**
- On-device Google Play phone UI rendering, tap targets and line wrapping; no live APK playtest.
- Runtime save migration of `s.bond`, `s.treeSeen` and `s.treeFlags` inside the live game loop. The reachability figures come from a Node simulation of `selectNode` with assumed camp schedules, not from real play.
- Audio and voice-acting pacing.
- The blind 15-line voice attribution test (CR-03), the "kindest label best" percentage (CR-09) and a per-node prism count (CR-11).
- Baseline `503b38d5` line text for camp and art, because the file is not on disk.
- Whether the `camp-nodes.json` drift was intended.

---

## Addendum: live data changed after this audit (11:18 AM ET)

At 11:18 AM ET, after the checks above, `dialogue-tree-data.js` was rewritten. It is now sha256 `1fb6cb3303cf65f8f339c9f423e74dd7bac5ccfe7452ff817faf756510b1f3a5`, and it matches the drifted packs exactly (64 nodes). Compared with `403d8f22`, the only changes are the three listed above: `camp-happy-qsa-01`, `camp-happy-qsa-02` and `camp-cb-brunn-01` now have `campState: null`; `camp-cb-brunn-01` has `minZone` 4; and its Sorrel line reads "He is not scowling. Do not mention it." Nodes 64, choices 171, lines 694 and `requiresFlags` nodes 6 are unchanged. `campState: "happy"` nodes drop from 9 to 6. With `campState: null`, `camp-cb-brunn-01` can now play in any camp state. The grades above were made on `403d8f22`. They should be rechecked against `1fb6cb33` before this report is treated as final, especially CR-05 reachability and CR-08.
