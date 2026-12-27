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
