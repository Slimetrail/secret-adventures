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
