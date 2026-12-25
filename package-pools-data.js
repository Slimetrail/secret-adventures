(function(root){const data={
 "camp": [
  {
   "id": "5",
   "layer": "A",
   "speaker": "Quirky",
   "mood": "happy",
   "condition": "Stamina food cooked",
   "text": "You’re spoiling me again.",
   "backup": "Third time this week.",
   "notes": "Core (Jeremy t1905u example)"
  },
  {
   "id": "6",
   "layer": "B",
   "speaker": "Scholar",
   "mood": "tired",
   "condition": "Scholar present + stamina food",
   "text": "She always gets the good portions.",
   "backup": "",
   "notes": "Insert (Jeremy t1905u example)"
  },
  {
   "id": "7",
   "layer": "A",
   "speaker": "Any",
   "mood": {"H": "thinking"},
   "condition": "None",
   "text": "That’s the third stamina meal in a row.",
   "backup": "",
   "notes": "Core (Jeremy t1903u example)"
  },
  {
   "id": "20",
   "layer": "A",
   "speaker": "Any",
   "mood": {"H": "tired"},
   "condition": "None",
   "text": "Let's rest while we've got the chance.",
   "backup": "Sit down. The next stretch can wait.",
   "notes": "Core — rest. Alternative rest opener; if another rest-now line is already playing in this cascade, pass."
  },
  {
   "id": "21",
   "layer": "A",
   "speaker": "Any",
   "mood": {"H": "tired"},
   "condition": "Beat-up",
   "text": "We look rough, yeah. Still got legs under us.",
   "backup": "We're banged up. Sit down and breathe.",
   "notes": "Core — injury. Backup recast (t1931u) so it does not treat the whole roster as present."
  },
  {
   "id": "22",
   "layer": "A",
   "speaker": "Any",
   "mood": {"H": "tired"},
   "condition": "Rations only",
   "text": "Rations barely take the edge off.",
   "backup": "Dry rations again. Better than nothing.",
   "notes": "Core — rations"
  },
  {
   "id": "23",
   "layer": "A",
   "speaker": "Any",
   "mood": {"H": "happy"},
   "condition": "Good food cooked",
   "text": "Hot food makes the whole camp quieter.",
   "backup": "You can feel a real meal working right away.",
   "notes": "Core — good cooking"
  },
  {
   "id": "24",
   "layer": "A",
   "speaker": "Any",
   "mood": {"H": "calm"},
   "condition": "None",
   "text": "Fire's up. Good enough for tonight.",
   "backup": "Warm fire, dry ground. That'll do.",
   "notes": "Core — camp rest"
  },
  {
   "id": "25",
   "layer": "A",
   "speaker": "Any",
   "mood": {"H": "sad"},
   "condition": "After dad reveal",
   "text": "Eat anyway. We still need our strength after what we learned.",
   "backup": "Get some food in you. Tomorrow's still coming.",
   "notes": "Core — dad reveal, no joke on the news"
  },
  {
   "id": "26",
   "layer": "A",
   "speaker": "Quirky",
   "mood": "sad",
   "condition": "Beat-up",
   "text": "Hey, sit down before you keel over on me.",
   "backup": "We can act tough once we're done bleeding, okay?",
   "notes": "Core — injury"
  },
  {
   "id": "27",
   "layer": "A",
   "speaker": "Quirky",
   "mood": "happy",
   "condition": "None",
   "text": "C'mon, eat before it goes cold. I'm starving.",
   "backup": "Food first, brooding later. Deal?",
   "notes": "Core — food, next thing"
  },
  {
   "id": "28",
   "layer": "A",
   "speaker": "Quirky",
   "mood": "happy",
   "condition": "Good food cooked",
   "text": "See? Real food! You're already perking right back up.",
   "backup": "Told you hot cooking's worth the trouble.",
   "notes": "Core — cooking boosts spirits"
  },
  {
   "id": "29",
   "layer": "A",
   "speaker": "Quirky",
   "mood": "angry",
   "condition": "Rations only",
   "text": "Ugh, rations again? Don't expect me to smile about it.",
   "backup": "Same dry bricks. I'm eating it, I'm just whining first.",
   "notes": "Core — rations"
  },
  {
   "id": "30",
   "layer": "A",
   "speaker": "Quirky",
   "mood": "happy",
   "condition": "None",
   "text": "Go on, sleep. I'll poke you if anything catches fire.",
   "backup": "Get some shut-eye. I'll keep an ear out for us.",
   "notes": "Core — rest"
  },
  {
   "id": "31",
   "layer": "A",
   "speaker": "Scholar",
   "mood": "tired",
   "condition": "None",
   "text": "Rest first. The next chambers can wait until morning.",
   "backup": "We ought to sleep. The rooms ahead will still be there at dawn.",
   "notes": "Core — rest. Alternative rest opener; if another rest-now line is already playing in this cascade, pass."
  },
  {
   "id": "32",
   "layer": "A",
   "speaker": "Scholar",
   "mood": "calm",
   "condition": "Beat-up",
   "text": "Those wounds will only worsen if we march on them now.",
   "backup": "Walk another mile like this and those cuts will split right open.",
   "notes": "Core — injury"
  },
  {
   "id": "33",
   "layer": "A",
   "speaker": "Scholar",
   "mood": "happy",
   "condition": "Good food cooked",
   "text": "Now that was properly cooked. Infinitely better than dry rations.",
   "backup": "A decent meal at last. That will actually restore our strength.",
   "notes": "Core — cooking"
  },
  {
   "id": "34",
   "layer": "A",
   "speaker": "Scholar",
   "mood": "tired",
   "condition": "Rations only",
   "text": "Eat what we have. Complaining will not improve dry provisions.",
   "backup": "Hardly a banquet, though it will keep us on our feet.",
   "notes": "Core — rations"
  },
  {
   "id": "35",
   "layer": "A",
   "speaker": "Scholar",
   "mood": "calm",
   "condition": "None",
   "text": "I will take the watch. Small talk is entirely unnecessary.",
   "backup": "I have first watch. Kindly get some rest.",
   "notes": "Core — companion talk / silence"
  },
  {
   "id": "36",
   "layer": "A",
   "speaker": "Scholar",
   "mood": "calm",
   "condition": "After dad reveal",
   "text": "Eat first. We can examine what those later pieces meant afterward.",
   "backup": "Sit and eat. We will discuss the wall art once you have rested.",
   "notes": "Core — dad reveal, redirect to art"
  },
  {
   "id": "37",
   "layer": "A",
   "speaker": "Angry",
   "mood": "calm",
   "condition": "None",
   "text": "Eat. Then we move.",
   "backup": "Fill your gut. We march at dawn.",
   "notes": "Core — food then job"
  },
  {
   "id": "38",
   "layer": "A",
   "speaker": "Angry",
   "mood": "calm",
   "condition": "Beat-up",
   "text": "Sit down. Standing there won't knit a wound.",
   "backup": "Get off your feet before you drop.",
   "notes": "Core — injury"
  },
  {
   "id": "39",
   "layer": "A",
   "speaker": "Angry",
   "mood": "calm",
   "condition": "Good food cooked",
   "text": "Good stew. Shut up and eat it.",
   "backup": "That hit the spot. Now keep quiet.",
   "notes": "Core — cooking"
  },
  {
   "id": "40",
   "layer": "A",
   "speaker": "Angry",
   "mood": "tired",
   "condition": "Rations only",
   "text": "Dry grub. Chew it and get moving.",
   "backup": "Swallow it. We still got work.",
   "notes": "Core — rations"
  },
  {
   "id": "41",
   "layer": "A",
   "speaker": "Angry",
   "mood": "calm",
   "condition": "None",
   "text": "Sleep. I'll watch the fire.",
   "backup": "I got the fire. Shut your eyes.",
   "notes": "Core — rest"
  },
  {
   "id": "42",
   "layer": "A",
   "speaker": "Angry",
   "mood": "angry",
   "condition": "After dad reveal",
   "text": "My grudge is with him. Leave yourself out of it.",
   "backup": "Get some sleep. Tomorrow we settle what he left.",
   "notes": "Core — dad reveal, not blaming the son"
  },
  {
   "id": "43",
   "layer": "A",
   "speaker": "Quirky",
   "mood": "happy",
   "condition": "Quirky's favored buff meal several times",
   "text": "Keep cooking like this and I'm never leaving you.",
   "backup": "My favorite again? You're trying to win me over, aren't you?",
   "notes": "Core. Topic: Repeat favored meal (t1908u). Voice batch 1. Condition is this speaker only (t1924u). Recast to drop 'Another stamina meal' so it does not restate Jeremy's third-meal samples in one cascade (t1926u)."
  },
  {
   "id": "44",
   "layer": "A",
   "speaker": "Quirky",
   "mood": "tired",
   "condition": "None",
   "text": "Camp's up, my feet hurt, and I'm not budging for a bit.",
   "backup": "Good, a fire. Don't even think about making me walk yet.",
   "notes": "Core. Topic: Settling in. Voice batch 1"
  },
  {
   "id": "45",
   "layer": "A",
   "speaker": "Angry",
   "mood": "calm",
   "condition": "None",
   "text": "We're stopped. Patch your gear and rest.",
   "backup": "Take the breather while you've got it.",
   "notes": "Core. Topic: Settling in. Voice batch 1"
  },
  {
   "id": "46",
   "layer": "A",
   "speaker": "Quirky",
   "mood": "happy",
   "condition": "Not another companion's favored meal",
   "text": "I'll take it! I'm not picky tonight. Mostly.",
   "backup": "Hey, if it's warm, I'm not arguing.",
   "notes": "Core. Topic: What the food is. Voice batch 1. Should not play when someone else is being fed the good option most (t1924u)."
  },
  {
   "id": "47",
   "layer": "A",
   "speaker": "Scholar",
   "mood": "thinking",
   "condition": "Rations only",
   "text": "Rations this meager will not stretch far if we grow careless.",
   "backup": "",
   "notes": "Core. Topic: What the food is. Voice batch 1. Gated to rations so it does not fight a good-meal line."
  },
  {
   "id": "48",
   "layer": "A",
   "speaker": "Angry",
   "mood": "angry",
   "condition": "None",
   "text": "It's food. Put it down your throat.",
   "backup": "Eat it and quit staring at the bowl.",
   "notes": "Core. Topic: What the food is. Voice batch 1"
  },
  {
   "id": "49",
   "layer": "A",
   "speaker": "Scholar",
   "mood": "happy",
   "condition": "Scholar's favored buff meal several times",
   "text": "You keep preparing the dish that suits me best. Yes, I have noticed.",
   "backup": "I am quite aware you cooked that one for me. Good taste.",
   "notes": "Core. Topic: Repeat favored meal (t1908u). Voice. Condition is this speaker only (t1924u)."
  },
  {
   "id": "50",
   "layer": "A",
   "speaker": "Angry",
   "mood": "calm",
   "condition": "Angry's favored buff meal several times",
   "text": "My meal again. I won't forget that.",
   "backup": "You cooked mine again. Good.",
   "notes": "Core. Topic: Repeat favored meal (t1908u). Voice. Condition is this speaker only (t1924u)."
  },
  {
   "id": "51",
   "layer": "A",
   "speaker": "Scholar",
   "mood": "calm",
   "condition": "None",
   "text": "Make proper use of this halt. The rooms ahead will only grow harsher.",
   "backup": "Rest while we may. The maze ahead offers no kindness.",
   "notes": "Core. Topic: Settling in. Voice cascade batch 2"
  },
  {
   "id": "52",
   "layer": "A",
   "speaker": "Quirky",
   "mood": "happy",
   "condition": "None",
   "text": "You gonna brood over there all night? Come sit by the fire.",
   "backup": "",
   "notes": "Core — rest, next thing"
  },
  {
   "id": "53",
   "layer": "A",
   "speaker": "Quirky",
   "mood": "tired",
   "condition": "Beat-up",
   "text": "Ugh, I know, everything hurts. Stay put and let me fuss.",
   "backup": "",
   "notes": "Core — injury"
  },
  {
   "id": "54",
   "layer": "A",
   "speaker": "Quirky",
   "mood": "happy",
   "condition": "Good food cooked",
   "text": "Whoever that meal was for, enjoy it. I'm only a little jealous.",
   "backup": "",
   "notes": "Core — cooking helps who it favors"
  },
  {
   "id": "55",
   "layer": "A",
   "speaker": "Quirky",
   "mood": "tired",
   "condition": "None",
   "text": "Drop the pack already. You're making me tired just watching you.",
   "backup": "",
   "notes": "Core — rest"
  },
  {
   "id": "56",
   "layer": "A",
   "speaker": "Quirky",
   "mood": "sad",
   "condition": "Rations only",
   "text": "Yeah, it's sad food. Still beats marching on an empty stomach.",
   "backup": "",
   "notes": "Core — rations"
  },
  {
   "id": "57",
   "layer": "A",
   "speaker": "Quirky",
   "mood": "sad",
   "condition": "After dad reveal",
   "text": "Hey. You don't have to explain a thing tonight. Just eat, okay?",
   "backup": "",
   "notes": "Core — dad reveal, comfort"
  },
  {
   "id": "58",
   "layer": "A",
   "speaker": "Quirky",
   "mood": "sad",
   "condition": "None",
   "text": "Can't sleep? Talk to me. Or don't. I'm right here either way.",
   "backup": "",
   "notes": "Core — companion talk"
  },
  {
   "id": "59",
   "layer": "A",
   "speaker": "Quirky",
   "mood": "tired",
   "condition": "None",
   "text": "Tomorrow's gonna be rough. Steal some sleep while we've got the fire.",
   "backup": "",
   "notes": "Core — rest"
  },
  {
   "id": "60",
   "layer": "A",
   "speaker": "Scholar",
   "mood": "calm",
   "condition": "None",
   "text": "A brief halt now will spare us a far costlier delay tomorrow.",
   "backup": "Rest briefly now, or pay for it later.",
   "notes": "Core — rest. Alternative rest opener; if another rest-now line is already playing in this cascade, pass."
  },
  {
   "id": "61",
   "layer": "A",
   "speaker": "Scholar",
   "mood": "calm",
   "condition": "Beat-up",
   "text": "Bind those cuts properly before you lie down.",
   "backup": "",
   "notes": "Core — injury"
  },
  {
   "id": "62",
   "layer": "A",
   "speaker": "Scholar",
   "mood": "calm",
   "condition": "Good food cooked",
   "text": "Let the meal settle before we begin plotting the next rooms.",
   "backup": "Give the food a moment to do its work before we move on.",
   "notes": "Core — cooking helps who it favors. Recast so a cascade after 54 does not restate who the meal was for (t1926u)."
  },
  {
   "id": "63",
   "layer": "A",
   "speaker": "Scholar",
   "mood": "calm",
   "condition": "None",
   "text": "If you wish to think in peace, I shall certainly not interrupt.",
   "backup": "",
   "notes": "Core — companion talk / silence"
  },
  {
   "id": "64",
   "layer": "A",
   "speaker": "Scholar",
   "mood": "sad",
   "condition": "After dad reveal",
   "text": "We need not untangle all of it tonight.",
   "backup": "",
   "notes": "Core — dad reveal"
  },
  {
   "id": "65",
   "layer": "A",
   "speaker": "Angry",
   "mood": "angry",
   "condition": "None",
   "text": "Quit fidgeting. Sleep keeps you alive.",
   "backup": "",
   "notes": "Core — rest"
  },
  {
   "id": "66",
   "layer": "A",
   "speaker": "Angry",
   "mood": "calm",
   "condition": "Beat-up",
   "text": "Staying on your feet proves nothing. Sit.",
   "backup": "",
   "notes": "Core — injury"
  },
  {
   "id": "67",
   "layer": "A",
   "speaker": "Angry",
   "mood": "angry",
   "condition": "Good food cooked",
   "text": "Quit talking and eat.",
   "backup": "If that bowl was for you, finish it.",
   "notes": "Core — cooking helps who it favors. Recast so a cascade after 54 does not restate who the meal was for (t1926u)."
  },
  {
   "id": "68",
   "layer": "A",
   "speaker": "Angry",
   "mood": "calm",
   "condition": "None",
   "text": "Stay by the fire and mend up. No wandering off.",
   "backup": "",
   "notes": "Core — rest"
  },
  {
   "id": "69",
   "layer": "A",
   "speaker": "Any",
   "mood": {"H": "tired"},
   "condition": "None",
   "text": "We can spare a short rest here. Then we go.",
   "backup": "Take a breather. We move soon.",
   "notes": "Core — rest. Alternative rest opener; if another rest-now line is already playing in this cascade, pass."
  },
  {
   "id": "70",
   "layer": "A",
   "speaker": "Any",
   "mood": {"H": "tired"},
   "condition": "Rations only",
   "text": "Split it even. Nothing fancy tonight.",
   "backup": "",
   "notes": "Core — rations"
  },
  {
   "id": "71",
   "layer": "A",
   "speaker": "Quirky",
   "mood": "angry",
   "condition": "Rations only or not a group meal",
   "text": "Ugh, not again! This barely counts as food.",
   "backup": "I wanted a real meal. Trail bricks again, seriously?",
   "notes": "Core. Topic: Repeated rations / not a group meal (t1924u). Voice. Alternative opener; do not play in the same cascade as other rations openers, or with Camp 72 or 73."
  },
  {
   "id": "72",
   "layer": "A",
   "speaker": "Scholar",
   "mood": "tired",
   "condition": "Rations only or not a group meal",
   "text": "Dry provisions once more. Hardly worthy of being called supper.",
   "backup": "Cold rations again. How terribly uninspired.",
   "notes": "Core. Topic: Repeated rations / not a group meal (t1924u). Voice. Alternative opener; do not play in the same cascade as other rations openers, or with Camp 71 or 73."
  },
  {
   "id": "73",
   "layer": "A",
   "speaker": "Angry",
   "mood": "tired",
   "condition": "Rations only or not a group meal",
   "text": "Dry scraps again. Great.",
   "backup": "Stale rations. Chew it anyway.",
   "notes": "Core. Topic: Repeated rations / not a group meal (t1924u). Voice. Alternative opener; do not play in the same cascade as other rations openers, or with Camp 71 or 72."
  },
  {
   "id": "74",
   "layer": "A",
   "speaker": "Quirky",
   "mood": "tired",
   "condition": "None",
   "text": "Ugh, smoke's right in my eyes and I'm still not moving.",
   "backup": "",
   "notes": "Core — rest"
  },
  {
   "id": "75",
   "layer": "A",
   "speaker": "Quirky",
   "mood": "happy",
   "condition": "None",
   "text": "Boots off! Who're we trying to impress out here anyway?",
   "backup": "",
   "notes": "Core — rest"
  },
  {
   "id": "76",
   "layer": "A",
   "speaker": "Quirky",
   "mood": "calm",
   "condition": "Beat-up",
   "text": "Hold still, I'll wrap what I can reach. Don't whine at me.",
   "backup": "",
   "notes": "Core — injury"
  },
  {
   "id": "77",
   "layer": "A",
   "speaker": "Quirky",
   "mood": "scared",
   "condition": "None",
   "text": "If I shriek, it's just a spark from the fire. Probably.",
   "backup": "",
   "notes": "Core — companion talk"
  },
  {
   "id": "78",
   "layer": "A",
   "speaker": "Scholar",
   "mood": "thinking",
   "condition": "None",
   "text": "I shall record what we observed once you are settled.",
   "backup": "",
   "notes": "Core — redirect to art"
  },
  {
   "id": "79",
   "layer": "A",
   "speaker": "Scholar",
   "mood": "calm",
   "condition": "None",
   "text": "Keep the packs within the firelight, please.",
   "backup": "",
   "notes": "Core — rest / practical"
  },
  {
   "id": "80",
   "layer": "A",
   "speaker": "Angry",
   "mood": "angry",
   "condition": "None",
   "text": "You taking watch? Speak up. I don't guess.",
   "backup": "",
   "notes": "Core — companion talk"
  },
  {
   "id": "81",
   "layer": "A",
   "speaker": "Angry",
   "mood": "calm",
   "condition": "None",
   "text": "Dry your boots. Wet feet slow the march.",
   "backup": "",
   "notes": "Core — rest"
  },
  {
   "id": "82",
   "layer": "A",
   "speaker": "Angry",
   "mood": "angry",
   "condition": "save-the-world join",
   "text": "Didn't come here to toast my boots. What's ahead has to stop.",
   "backup": "Fire's warm enough. Job's still waiting out there.",
   "notes": "Later reaction matching the tavern-4 save-the-world version (t1953u). Voice draft on Scene's gate. Locked at tavern 4 by zone3-05-crystal-cracked-smoke, not flipped by Zone 4/5 art. Alternative opener with camp 84; do not stack two save-the-world later lines in one cascade. Do not leak the dad reveal, dad hints, endings, or the letter."
  },
  {
   "id": "83",
   "layer": "A",
   "speaker": "Angry",
   "mood": "sad",
   "condition": "team-died join",
   "text": "Left my team behind once. Won't happen twice.",
   "backup": "I ran once. Never again.",
   "notes": "Later reaction matching the tavern-4 team-died version (t1953u). Voice draft on Scene's gate. Locked at tavern 4, not flipped by Zone 4/5 art. Alternative opener with camp 85; do not stack two team-died later lines in one cascade. Do not leak the dad reveal, dad hints, endings, or the letter."
  },
  {
   "id": "84",
   "layer": "A",
   "speaker": "Angry",
   "mood": "angry",
   "condition": "save-the-world join",
   "text": "Let that mess spread and nowhere stays safe. We move at dawn.",
   "backup": "I came to put an end to this, plain and simple.",
   "notes": "Later reaction, save-the-world version (t1953u). Voice draft. Alternative opener with camp 82; do not stack two save-the-world later lines in one cascade. Do not leak the dad reveal, dad hints, endings, or the letter."
  },
  {
   "id": "85",
   "layer": "A",
   "speaker": "Angry",
   "mood": "sad",
   "condition": "team-died join",
   "text": "That golem butchered my team. I carry that every day.",
   "backup": "They died on that thing. I walked out.",
   "notes": "Later reaction, team-died version (t1953u). Voice draft. Alternative opener with camp 83; do not stack two team-died later lines in one cascade. Do not leak the dad reveal, dad hints, endings, or the letter."
  }
 ],
 "tavern": [
  {
   "id": "8",
   "layer": "A",
   "speaker": "Any",
   "mood": {"H": "tired"},
   "condition": "None",
   "text": "We made it. Barely.",
   "backup": "",
   "notes": "Core (Jeremy t1903u example)"
  },
  {
   "id": "30",
   "layer": "A",
   "speaker": "Any",
   "mood": {"H": "tired"},
   "condition": "Beat-up",
   "text": "Grab a bench before one of us drops.",
   "backup": "Find a seat. We're barely upright.",
   "notes": "Core — beat-up arrival"
  },
  {
   "id": "31",
   "layer": "A",
   "speaker": "Any",
   "mood": {"H": "tired"},
   "condition": "Long crafting stay",
   "text": "Still at the workbench. The room can wait.",
   "backup": "Same tavern noise, another hour gone.",
   "notes": "Core — crafting stay"
  },
  {
   "id": "32",
   "layer": "A",
   "speaker": "Any",
   "mood": {"H": "tired"},
   "condition": "Bar tab",
   "text": "Pretty sure we owe them for that chair.",
   "backup": "That bar tab's going to sting.",
   "notes": "Core — funny consequence"
  },
  {
   "id": "33",
   "layer": "A",
   "speaker": "Any",
   "mood": {"H": "calm"},
   "condition": "Tavern 3",
   "text": "No new faces this time. Just us.",
   "backup": "",
   "notes": "Core — nobody joins at tavern 3"
  },
  {
   "id": "34",
   "layer": "A",
   "speaker": "Quirky",
   "mood": "happy",
   "condition": "None",
   "text": "Don't just stand in the doorway, c'mon!",
   "backup": "Sit or move, you're blocking the breeze.",
   "notes": "Core — arrival response"
  },
  {
   "id": "35",
   "layer": "A",
   "speaker": "Quirky",
   "mood": "happy",
   "condition": "Beat-up",
   "text": "Sit down before you drip on their floor! They'll charge us extra.",
   "backup": "Hey, you're swaying. Park it.",
   "notes": "Core — beat-up"
  },
  {
   "id": "36",
   "layer": "A",
   "speaker": "Quirky",
   "mood": "tired",
   "condition": "Long crafting stay",
   "text": "Still tinkering? Fine, I'll people-watch and try to behave.",
   "backup": "Take your time. Just don't blame me if I get bored.",
   "notes": "Core — crafting stay"
  },
  {
   "id": "37",
   "layer": "A",
   "speaker": "Quirky",
   "mood": "shock",
   "condition": "Bar tab",
   "text": "Hey, that chair was already wobbly! I barely touched it.",
   "backup": "I'll chip in for the tab. Right after I sit down.",
   "notes": "Core — funny consequence"
  },
  {
   "id": "38",
   "layer": "A",
   "speaker": "Quirky",
   "mood": "happy",
   "condition": "Tavern 1 + first join",
   "text": "Heading back in already? Good, I was dying of boredom here.",
   "backup": "Count me in! Sitting around this place was getting real old.",
   "notes": "Core — Mira joins at tavern 1"
  },
  {
   "id": "39",
   "layer": "A",
   "speaker": "Scholar",
   "mood": "calm",
   "condition": "None",
   "text": "Let us offload this clutter and restock rations while we are here.",
   "backup": "Sell the junk, buy provisions, then we may sit.",
   "notes": "Core — downtime, junk and rations"
  },
  {
   "id": "40",
   "layer": "A",
   "speaker": "Scholar",
   "mood": "calm",
   "condition": "Beat-up",
   "text": "Sit down. Conversation can wait until the bleeding stops.",
   "backup": "Tend the wounds first. Talk afterward.",
   "notes": "Core — beat-up"
  },
  {
   "id": "41",
   "layer": "A",
   "speaker": "Scholar",
   "mood": "calm",
   "condition": "Long crafting stay",
   "text": "Take all the time you require at the bench. I shall keep to the table.",
   "backup": "I will wait at the table until your work is finished.",
   "notes": "Core — crafting stay"
  },
  {
   "id": "42",
   "layer": "A",
   "speaker": "Scholar",
   "mood": "calm",
   "condition": "Bar tab",
   "text": "We had best pay for what we broke before we depart.",
   "backup": "Settle the damages cleanly, then we leave.",
   "notes": "Core — consequence"
  },
  {
   "id": "43",
   "layer": "A",
   "speaker": "Scholar",
   "mood": "calm",
   "condition": "Tavern 2 + first join",
   "text": "I will accompany you. The deeper chambers are the only ones worth seeing.",
   "backup": "",
   "notes": "Core — Sorrel joins at tavern 2"
  },
  {
   "id": "44",
   "layer": "A",
   "speaker": "Angry",
   "mood": "angry",
   "condition": "None",
   "text": "Don't get cozy in here.",
   "backup": "Quick stop. We've still got a job.",
   "notes": "Core — arrival response. Also the reply after row 8 so Voice B is not duplicated."
  },
  {
   "id": "45",
   "layer": "A",
   "speaker": "Angry",
   "mood": "tired",
   "condition": "Beat-up",
   "text": "Let 'em stare. Grab a bench.",
   "backup": "Ignore the gawkers. Sit down.",
   "notes": "Core — beat-up"
  },
  {
   "id": "46",
   "layer": "A",
   "speaker": "Angry",
   "mood": "angry",
   "condition": "Long crafting stay",
   "text": "Finish your gear. I ain't here to drink.",
   "backup": "Gear first. Everything else waits.",
   "notes": "Core — crafting stay"
  },
  {
   "id": "47",
   "layer": "A",
   "speaker": "Angry",
   "mood": "angry",
   "condition": "Bar tab",
   "text": "Vultures charge for breathing in here. Toss 'em the coin.",
   "backup": "Pay the leeches and let's go.",
   "notes": "Core — consequence, tavern contempt"
  },
  {
   "id": "48",
   "layer": "A",
   "speaker": "Angry",
   "mood": "angry",
   "condition": "Tavern 4 + first join",
   "text": "They can rot in their seats. I'm coming with you.",
   "backup": "",
   "notes": "Core — Brunn joins at tavern 4. Version-neutral join. If tavern 84 or 85 is already playing in this cascade, pass (do not stack two join lines)."
  },
  {
   "id": "49",
   "layer": "A",
   "speaker": "Any",
   "mood": {"H": "sad"},
   "condition": "After dad reveal",
   "text": "Room feels smaller after what we just learned.",
   "backup": "",
   "notes": "Core — dad reveal gravity"
  },
  {
   "id": "50",
   "layer": "A",
   "speaker": "Quirky",
   "mood": "sad",
   "condition": "After dad reveal",
   "text": "Hey, you okay? Sit with me a second.",
   "backup": "I'm right here. We don't have to talk it to death.",
   "notes": "Core — dad reveal, comfort"
  },
  {
   "id": "51",
   "layer": "A",
   "speaker": "Scholar",
   "mood": "thinking",
   "condition": "After dad reveal",
   "text": "Those later wall pieces were pointing straight to this all along.",
   "backup": "The last works were already leading us here.",
   "notes": "Core — dad reveal, redirect to art"
  },
  {
   "id": "52",
   "layer": "A",
   "speaker": "Angry",
   "mood": "angry",
   "condition": "After dad reveal",
   "text": "Save your coin. I'm not drinking with you over him.",
   "backup": "I came to end his mess. Keep the ale.",
   "notes": "Core — dad reveal, anger at the dad not the son"
  },
  {
   "id": "53",
   "layer": "A",
   "speaker": "Quirky",
   "mood": "happy",
   "condition": "None",
   "text": "We made it! See? Told you we'd be fine. Mostly told you.",
   "backup": "Still alive! I'm calling that a win.",
   "notes": "Alternative opener if Quirky is picked; do not play as a reply after row 8. Voice batch 1"
  },
  {
   "id": "54",
   "layer": "A",
   "speaker": "Scholar",
   "mood": "tired",
   "condition": "None",
   "text": "We reached the tavern, though the margin was uncomfortably thin.",
   "backup": "Getting through the door does not mean we are out of danger.",
   "notes": "Alternative opener if Scholar is picked; do not play as a reply after row 8, and do not pair with close-call 59–61. Voice batch 1"
  },
  {
   "id": "55",
   "layer": "A",
   "speaker": "Angry",
   "mood": "calm",
   "condition": "None",
   "text": "We're inside. Good.",
   "backup": "Through the door. That'll do.",
   "notes": "Alternative opener if Angry is picked; do not play as a reply after row 8. Dropped Barely so it does not echo row 8. Voice batch 1"
  },
  {
   "id": "56",
   "layer": "A",
   "speaker": "Quirky",
   "mood": "thinking",
   "condition": "None",
   "text": "We're still the crazy ones heading back out there, right?",
   "backup": "Tell me we're not getting stuck in here forever.",
   "notes": "Core. Topic: People staying put. Voice batch 1. Recast so a cascade does not restate that the others are settled (t1926u)."
  },
  {
   "id": "57",
   "layer": "A",
   "speaker": "Scholar",
   "mood": "calm",
   "condition": "None",
   "text": "Let them linger over their mugs. What we need lies outside these doors.",
   "backup": "This room is merely a brief pause before the real work.",
   "notes": "Core. Topic: People staying put. Voice batch 1"
  },
  {
   "id": "58",
   "layer": "A",
   "speaker": "Angry",
   "mood": "angry",
   "condition": "None",
   "text": "Soft seats are all this crowd wants. Suits them.",
   "backup": "Didn't haul myself in here to sit around.",
   "notes": "Core. Topic: People staying put. Voice batch 1. Recast so a cascade does not restate that they will remain (t1926u)."
  },
  {
   "id": "59",
   "layer": "A",
   "speaker": "Quirky",
   "mood": "shock",
   "condition": "None",
   "text": "That was close. I'm fine! You're fine. We're fine.",
   "backup": "Still standing! That's the important part.",
   "notes": "Core. Topic: Close call. Voice batch 1. Alternative close-call opener; do not play as a reply after row 8."
  },
  {
   "id": "60",
   "layer": "A",
   "speaker": "Scholar",
   "mood": "tired",
   "condition": "None",
   "text": "Blind luck is hardly a strategy.",
   "backup": "Relying on narrow escapes is terribly sloppy.",
   "notes": "Core. Topic: Close call. Voice batch 1. Recast so a cascade after 59 does not restate the near-miss (t1926u). Alternative close-call opener; do not play as a reply after row 8."
  },
  {
   "id": "61",
   "layer": "A",
   "speaker": "Angry",
   "mood": "angry",
   "condition": "None",
   "text": "Next time we hit harder and end it quick.",
   "backup": "Don't bet your neck on luck twice.",
   "notes": "Core. Topic: Close call. Voice batch 1. Recast so a cascade after 59 does not restate the near-miss (t1926u). Alternative close-call opener; do not play as a reply after row 8."
  },
  {
   "id": "62",
   "layer": "B",
   "speaker": "Quirky",
   "mood": "happy",
   "condition": "Quirky present",
   "text": "See? Told you we'd make it! Mostly told you.",
   "backup": "Alive again! I'm counting that as a win.",
   "notes": "Insert. Reply after We made it. Voice cascade batch 2"
  },
  {
   "id": "63",
   "layer": "B",
   "speaker": "Scholar",
   "mood": "calm",
   "condition": "Scholar present",
   "text": "Do not get ahead of yourself. The danger has scarcely passed.",
   "backup": "Hardly cause for a celebration just yet.",
   "notes": "Insert. Reply after We made it. Voice cascade batch 2"
  },
  {
   "id": "64",
   "layer": "A",
   "speaker": "Quirky",
   "mood": "happy",
   "condition": "None",
   "text": "If you're gonna brood, at least steal a good chair first.",
   "backup": "",
   "notes": "Core — arrival / settle"
  },
  {
   "id": "65",
   "layer": "A",
   "speaker": "Quirky",
   "mood": "happy",
   "condition": "None",
   "text": "Order something! You're allowed to unwind for five minutes.",
   "backup": "",
   "notes": "Core — downtime"
  },
  {
   "id": "66",
   "layer": "A",
   "speaker": "Quirky",
   "mood": "happy",
   "condition": "Long crafting stay",
   "text": "I'll grab us a bite while you tinker. Don't vanish on me.",
   "backup": "",
   "notes": "Core — crafting stay"
  },
  {
   "id": "67",
   "layer": "A",
   "speaker": "Quirky",
   "mood": "sad",
   "condition": "After dad reveal",
   "text": "Hey, we can just sit a minute. You don't have to pretend you're fine.",
   "backup": "",
   "notes": "Core — dad reveal, comfort"
  },
  {
   "id": "68",
   "layer": "A",
   "speaker": "Quirky",
   "mood": "scared",
   "condition": "None",
   "text": "Loud in here, huh? Stick close so I don't lose you.",
   "backup": "Stay where I can spot you in this crowd, okay?",
   "notes": "Core — tavern room"
  },
  {
   "id": "69",
   "layer": "A",
   "speaker": "Scholar",
   "mood": "thinking",
   "condition": "After dad reveal",
   "text": "He must have been a powerful person.",
   "backup": "",
   "notes": "Core — dad reveal, filed Scholar note"
  },
  {
   "id": "70",
   "layer": "A",
   "speaker": "Scholar",
   "mood": "thinking",
   "condition": "None",
   "text": "I would far rather review what we saw on those walls than drink.",
   "backup": "",
   "notes": "Core — redirect to art"
  },
  {
   "id": "71",
   "layer": "A",
   "speaker": "Scholar",
   "mood": "thinking",
   "condition": "None",
   "text": "We can plan the next chambers from a table just as well as from camp.",
   "backup": "",
   "notes": "Core — downtime"
  },
  {
   "id": "72",
   "layer": "A",
   "speaker": "Scholar",
   "mood": "tired",
   "condition": "None",
   "text": "A tavern serves its purpose, nothing more.",
   "backup": "Sit if you must, though we should soon be back to work.",
   "notes": "Core — not lingering. Alternative opener; if another not-lingering line is already playing in this cascade, pass."
  },
  {
   "id": "73",
   "layer": "A",
   "speaker": "Angry",
   "mood": "angry",
   "condition": "None",
   "text": "They grin 'til your purse is dry. Remember that.",
   "backup": "",
   "notes": "Core — tavern contempt"
  },
  {
   "id": "74",
   "layer": "A",
   "speaker": "Angry",
   "mood": "angry",
   "condition": "None",
   "text": "Too many mouths flapping. Keep a hand on your coin.",
   "backup": "Watch your purse in this crowd.",
   "notes": "Core — tavern room"
  },
  {
   "id": "75",
   "layer": "A",
   "speaker": "Angry",
   "mood": "angry",
   "condition": "None",
   "text": "This place sells soft beds. I got no use for it.",
   "backup": "I didn't come in here to get soft.",
   "notes": "Core — not lingering. Recast so a cascade after 76 does not restate that the stop should be short (t1926u). Alternative opener; if another not-lingering line is already playing in this cascade, pass."
  },
  {
   "id": "76",
   "layer": "A",
   "speaker": "Any",
   "mood": {"H": "calm"},
   "condition": "None",
   "text": "Let's not stay longer than we need to.",
   "backup": "Quick stop, then back out.",
   "notes": "Core — not lingering. Alternative opener; if another not-lingering line is already playing in this cascade, pass."
  },
  {
   "id": "77",
   "layer": "A",
   "speaker": "Any",
   "mood": {"H": "thinking"},
   "condition": "None",
   "text": "Warm room. Cold work still waiting outside.",
   "backup": "",
   "notes": "Core — downtime"
  },
  {
   "id": "78",
   "layer": "A",
   "speaker": "Any",
   "mood": {"H": "sad"},
   "condition": "After dad reveal",
   "text": "Nobody in here knows what we know. Probably for the best.",
   "backup": "",
   "notes": "Core — dad reveal gravity"
  },
  {
   "id": "79",
   "layer": "A",
   "speaker": "Quirky",
   "mood": "happy",
   "condition": "None",
   "text": "If we're stocking up, tell me what you want. I'll grab it.",
   "backup": "",
   "notes": "Core — downtime"
  },
  {
   "id": "80",
   "layer": "A",
   "speaker": "Quirky",
   "mood": "happy",
   "condition": "Bar tab",
   "text": "I'll turn on the charm. You handle the coin.",
   "backup": "",
   "notes": "Core — funny consequence backup"
  },
  {
   "id": "81",
   "layer": "A",
   "speaker": "Quirky",
   "mood": "happy",
   "condition": "None",
   "text": "Alright, boss. What's the next move?",
   "backup": "Your call! I'm ready whenever you are.",
   "notes": "Core — not lingering. Recast so a cascade after 76 does not restate that the stop should be short (t1926u). Alternative opener; if another not-lingering line is already playing in this cascade, pass."
  },
  {
   "id": "82",
   "layer": "A",
   "speaker": "Scholar",
   "mood": "thinking",
   "condition": "Tavern 4 first visit + Zone 3 cracked crystal seen",
   "text": "That piece ties it together. Something gave way, and it will not stay sealed.",
   "backup": "I can place it now. Whatever ruptured there is still loose, and these walls will not hold it.",
   "notes": "Core — tavern 4 split (t1953u). Voice draft. First visit only, so a crystal found after a team-died join cannot replay this opposite the locked Brunn version. Thoughts about the finding, not a picture description. Do not leak the dad reveal, dad hints, endings, or the letter. Speaker presence via speaker tag (t1931u)."
  },
  {
   "id": "83",
   "layer": "A",
   "speaker": "Scholar",
   "mood": "thinking",
   "condition": "Tavern 4 first visit + Zone 3 cracked crystal missed",
   "text": "These pieces refuse to align. A link is missing, and I cannot force the rest to fit.",
   "backup": "There is a glaring gap in what we found. I cannot draw a proper conclusion from this.",
   "notes": "Core — tavern 4 split (t1953u). Voice draft. First visit only, locked to whether the crystal had been seen at the join, not to a later find. Frustrated or confused. Do not name the skipped piece or leak the dad reveal, dad hints, endings, or the letter. Speaker presence via speaker tag (t1931u)."
  },
  {
   "id": "84",
   "layer": "A",
   "speaker": "Angry",
   "mood": "angry",
   "condition": "first join + Zone 3 cracked crystal seen",
   "text": "If this spreads, they can hide in here. I'm going with you.",
   "backup": "Somebody has to stop it. I'm not waiting for this room to grow a spine.",
   "notes": "Core — tavern 4 join reason, save-the-world version (t1953u). Recast so it can play without tavern 82 (t1926u flow). If 82 just played, this is the reply; if Scholar passed, it still states the join on its own. If this plays, do not also play tavern 48 in the same cascade (both are joins). Answers one speaker, not Mira and Sorrel together (t1934u). Do not leak the dad reveal, dad hints, endings, or the letter. Speaker presence via speaker tag (t1931u)."
  },
  {
   "id": "85",
   "layer": "A",
   "speaker": "Angry",
   "mood": "sad",
   "condition": "first join + Zone 3 cracked crystal missed",
   "text": "My team died to that golem. I ran. Won't do it again.",
   "backup": "The golem killed 'em. I walked away. This time I finish it.",
   "notes": "Core — tavern 4 join reason, team-died version (t1953u). Voice draft on Scene's gates. His own reason; he does not pick up a save-the-world motive from Sorrel's confusion. If this plays, do not also play tavern 48 in the same cascade (both are joins). Do not leak the dad reveal, dad hints, endings, or the letter. Speaker presence via speaker tag (t1931u)."
  },
  {
   "id": "86",
   "layer": "A",
   "speaker": "Angry",
   "mood": "angry",
   "condition": "save-the-world join + already joined",
   "text": "I signed on to stop this mess. Another mug won't get it done.",
   "backup": "The rot's out in the maze. That's why I left my stool.",
   "notes": "Later reaction after he has joined, save-the-world version (t1953u). Voice draft. Second condition blocks a first-join cascade beside 84 or 48. Alternative opener with other save-the-world later lines; do not stack two of the same motive in one cascade. Do not leak the dad reveal, dad hints, endings, or the letter."
  }
 ],
 "post-combat": [
  {
   "id": "1",
   "layer": "A",
   "speaker": "Any",
   "mood": {"H": "shock"},
   "condition": "Fight start",
   "text": "Here they come.",
   "backup": "Eyes up—they're on us.",
   "notes": "Core — fight start. Alternative opener; do not play two start lines in one cascade. No companion named."
  },
  {
   "id": "2",
   "layer": "A",
   "speaker": "Any",
   "mood": {"H": "calm"},
   "condition": "Fight end",
   "text": "That's the last of them. For now.",
   "backup": "They're down.",
   "notes": "Core — fight end. Alternative opener; do not play two end lines in one cascade. No companion named."
  },
  {
   "id": "3",
   "layer": "A",
   "speaker": "Any",
   "mood": {"H": "thinking"},
   "condition": "After fight",
   "text": "What now?",
   "backup": "Your call.",
   "notes": "Core — after-fight prompt. Neutral; does not pick a direction. No companion named. Opener only; if a direction-pull line is already playing in this cascade, pass."
  },
  {
   "id": "4",
   "layer": "A",
   "speaker": "Any",
   "mood": {"H": "tired"},
   "condition": "Fight end",
   "text": "Catch your breath. Then we move.",
   "backup": "Give it a second, then go.",
   "notes": "Core — fight end. Alternative opener to other end lines. No companion named."
  },
  {
   "id": "5",
   "layer": "A",
   "speaker": "Quirky",
   "mood": "happy",
   "condition": "Fight start + Quirky present",
   "text": "Okay, we've got this! Try to look cool.",
   "backup": "Stick with me! This'll be quick.",
   "notes": "Core — fight start. Alternative opener. Makes light of danger without mocking anyone in it."
  },
  {
   "id": "6",
   "layer": "A",
   "speaker": "Quirky",
   "mood": "happy",
   "condition": "Fight start + Quirky present",
   "text": "C'mon, together! Don't leave me hanging.",
   "backup": "I've got your back. Let's go!",
   "notes": "Core — fight start. Alternative opener. Does not name another companion."
  },
  {
   "id": "7",
   "layer": "A",
   "speaker": "Quirky",
   "mood": "happy",
   "condition": "Fight start + Quirky present",
   "text": "Don't overthink it, just move!",
   "backup": "Alright, here we go!",
   "notes": "Core — fight start. Alternative opener."
  },
  {
   "id": "8",
   "layer": "A",
   "speaker": "Quirky",
   "mood": "happy",
   "condition": "Fight end + Quirky present",
   "text": "Still standing! Pretty impressive, right?",
   "backup": "Hey, we pulled through! Barely broke a sweat.",
   "notes": "Core — fight end. Alternative opener."
  },
  {
   "id": "9",
   "layer": "A",
   "speaker": "Quirky",
   "mood": "scared",
   "condition": "Fight end + Quirky present",
   "text": "Hey, you still in one piece?",
   "backup": "You okay over there?",
   "notes": "Core — fight end. Alternative opener. Question only; wait for Brunn to answer before Mira says Good enough. After 9, pick an Angry fight-end line (24 or 25), then allow a follow-up pick for 30 even though Quirky already spoke. Do not insert a third speaker between 9 and that answer. Speaks to the hero, not an absent companion."
  },
  {
   "id": "10",
   "layer": "A",
   "speaker": "Quirky",
   "mood": "tired",
   "condition": "After fight + Quirky present",
   "text": "Hey, breather first. We can be gloomy later.",
   "backup": "Sit down a second, would you?",
   "notes": "Core — direction pull: rest / needle gloom. Alternative opener for this pull. Does not name another companion."
  },
  {
   "id": "11",
   "layer": "A",
   "speaker": "Quirky",
   "mood": "angry",
   "condition": "After fight + Quirky present",
   "text": "Ugh, don't start the doom talk already.",
   "backup": "Ease up! We literally just lived.",
   "notes": "Core — direction pull: needle gloom. Alternative opener for this pull."
  },
  {
   "id": "12",
   "layer": "A",
   "speaker": "Quirky",
   "mood": "tired",
   "condition": "After fight + Quirky present",
   "text": "Let's catch our breath before we go hunting for more bruises.",
   "backup": "Rest a minute, then we'll pick a direction.",
   "notes": "Core — direction pull: rest. Alternative opener for this pull."
  },
  {
   "id": "13",
   "layer": "A",
   "speaker": "Quirky",
   "mood": "tired",
   "condition": "After fight + Quirky present",
   "text": "You're allowed to be wiped. That fight was nasty.",
   "backup": "Take a second. The maze isn't running off.",
   "notes": "Core — direction pull: rest / needle gloom. Alternative opener for this pull."
  },
  {
   "id": "14",
   "layer": "A",
   "speaker": "Scholar",
   "mood": "calm",
   "condition": "Fight start + Scholar present",
   "text": "Mind the flanks.",
   "backup": "Observe the whole room.",
   "notes": "Core — fight start. Alternative opener."
  },
  {
   "id": "15",
   "layer": "A",
   "speaker": "Scholar",
   "mood": "calm",
   "condition": "Fight start + Scholar present",
   "text": "Do not lunge blindly on the first stroke.",
   "backup": "Take their measure first.",
   "notes": "Core — fight start. Alternative opener."
  },
  {
   "id": "16",
   "layer": "A",
   "speaker": "Scholar",
   "mood": "calm",
   "condition": "Fight end + Scholar present",
   "text": "They are down. Do not mistake that for safety.",
   "backup": "That bout is finished. Our peril remains.",
   "notes": "Core — fight end. Alternative opener."
  },
  {
   "id": "17",
   "layer": "A",
   "speaker": "Scholar",
   "mood": "thinking",
   "condition": "Fight end + Scholar present",
   "text": "Survey the room before you lower your guard.",
   "backup": "Ensure the space is clear first.",
   "notes": "Core — fight end. Alternative opener."
  },
  {
   "id": "18",
   "layer": "A",
   "speaker": "Scholar",
   "mood": "calm",
   "condition": "After fight + Scholar present",
   "text": "Chasing another brawl right now is an invitation to die.",
   "backup": "Pursuing them further will get us all killed.",
   "notes": "Core — direction pull: another fight will get us killed. Alternative opener for this pull. Does not name another companion."
  },
  {
   "id": "19",
   "layer": "A",
   "speaker": "Scholar",
   "mood": "thinking",
   "condition": "After fight + Scholar present",
   "text": "We would be foolish to go looking for another fight.",
   "backup": "Another engagement now would be a grave error.",
   "notes": "Core — direction pull: caution. Alternative opener for this pull."
  },
  {
   "id": "20",
   "layer": "A",
   "speaker": "Scholar",
   "mood": "tired",
   "condition": "After fight + Scholar present",
   "text": "Pick another fight right now and we will not walk away.",
   "backup": "We would scarcely survive another round this soon.",
   "notes": "Core — direction pull: another fight will get us killed. Alternative opener for this pull."
  },
  {
   "id": "21",
   "layer": "A",
   "speaker": "Scholar",
   "mood": "calm",
   "condition": "After fight + Scholar present",
   "text": "Caution keeps us breathing. Reckless hunting will end us.",
   "backup": "Preserve our strength first. Forget the chase.",
   "notes": "Core — direction pull: caution. Alternative opener for this pull."
  },
  {
   "id": "22",
   "layer": "A",
   "speaker": "Angry",
   "mood": "angry",
   "condition": "Fight start + Angry present",
   "text": "Hit 'em hard. Don't wait.",
   "backup": "Move. Now.",
   "notes": "Core — fight start. Alternative opener."
  },
  {
   "id": "23",
   "layer": "A",
   "speaker": "Angry",
   "mood": "angry",
   "condition": "Fight start + Angry present",
   "text": "No flinching. Strike.",
   "backup": "Put 'em down.",
   "notes": "Core — fight start. Alternative opener."
  },
  {
   "id": "24",
   "layer": "A",
   "speaker": "Angry",
   "mood": "calm",
   "condition": "Fight end + Angry present",
   "text": "Done. Check your wounds.",
   "backup": "They're finished.",
   "notes": "Core — fight end. Alternative opener."
  },
  {
   "id": "25",
   "layer": "A",
   "speaker": "Angry",
   "mood": "calm",
   "condition": "Fight end + Angry present",
   "text": "Up. Fight's over.",
   "backup": "On your feet. It's done.",
   "notes": "Core — fight end. Alternative opener."
  },
  {
   "id": "26",
   "layer": "A",
   "speaker": "Angry",
   "mood": "angry",
   "condition": "After fight + Angry present",
   "text": "Let's kill another one.",
   "backup": "Go find the next one.",
   "notes": "Core — direction pull: kill another. Alternative opener for this pull. Does not name another companion."
  },
  {
   "id": "27",
   "layer": "A",
   "speaker": "Angry",
   "mood": "angry",
   "condition": "After fight + Angry present",
   "text": "Cut down the rest before they circle back.",
   "backup": "Don't let 'em regroup.",
   "notes": "Core — direction pull: kill another. Alternative opener for this pull."
  },
  {
   "id": "28",
   "layer": "A",
   "speaker": "Angry",
   "mood": "angry",
   "condition": "After fight + Angry present",
   "text": "There's more out there. Hunt 'em.",
   "backup": "Keep moving. Kill another.",
   "notes": "Core — direction pull: kill another. Alternative opener for this pull."
  },
  {
   "id": "29",
   "layer": "A",
   "speaker": "Angry",
   "mood": "angry",
   "condition": "After fight + Angry present",
   "text": "Rest later. Next target first.",
   "backup": "We ain't done 'til we find the next one.",
   "notes": "Core — direction pull: kill another. Alternative opener for this pull."
  },
  {
   "id": "30",
   "layer": "A",
   "speaker": "Quirky",
   "mood": "calm",
   "condition": "Fight end + after Angry fight-end line",
   "text": "Good enough.",
   "backup": "Okay. We're okay.",
   "notes": "Core — fight end reply (Jeremy, dialogue team room). Plays after Brunn has answered; do not attach this to the question in the same line. Needs a follow-up pick after the Angry fight-end line, even if Quirky already used an earlier slot for 9. If Brunn is missing, pass. Speaks to the hero, not an absent companion."
  }
 ],
 "wall-art": [
  {
   "id": "1",
   "layer": "A",
   "speaker": "Any",
   "mood": {"H": "shock"},
   "condition": "None",
   "text": "This one’s in blood.",
   "backup": "He didn’t have time to clean it.",
   "notes": "Core (Jeremy t1905u example)"
  },
  {
   "id": "2",
   "layer": "B",
   "speaker": "Scholar",
   "mood": "thinking",
   "condition": "Scholar present",
   "text": "The strokes are shaky.",
   "backup": "",
   "notes": "Insert (Jeremy t1905u example)"
  },
  {
   "id": "3",
   "layer": "B",
   "speaker": "Quirky",
   "mood": "happy",
   "condition": "Quirky present",
   "text": "Still prettier than the last camp.",
   "backup": "",
   "notes": "Insert (Jeremy t1905u example)"
  },
  {
   "id": "4",
   "layer": "C",
   "speaker": "Any",
   "mood": {"H": "thinking"},
   "condition": "High art count",
   "text": "…He was documenting it.",
   "backup": "",
   "notes": "Modifier (Jeremy t1905u example)"
  },
  {
   "id": "10",
   "layer": "A",
   "speaker": "Any",
   "mood": {"H": "thinking"},
   "condition": "Zone 2",
   "text": "All charcoal on this one.",
   "backup": "He was still working it out.",
   "notes": "Core — zone 2 charcoal"
  },
  {
   "id": "11",
   "layer": "A",
   "speaker": "Any",
   "mood": {"H": "thinking"},
   "condition": "Zone 3",
   "text": "Only two tones here.",
   "backup": "He kept the colors tight on purpose.",
   "notes": "Core — zone 3 two-tone"
  },
  {
   "id": "12",
   "layer": "A",
   "speaker": "Any",
   "mood": {"H": "tired"},
   "condition": "Zone 4",
   "text": "The paint went on in a rush.",
   "backup": "Never got a second pass on the color.",
   "notes": "Core — zone 4 hasty color"
  },
  {
   "id": "13",
   "layer": "A",
   "speaker": "Any",
   "mood": {"H": "happy"},
   "condition": "Zone 5",
   "text": "Full color on this one.",
   "backup": "He had time here—or made it.",
   "notes": "Core — zone 5 vibrant"
  },
  {
   "id": "14",
   "layer": "A",
   "speaker": "Any",
   "mood": {"H": "calm"},
   "condition": "None",
   "text": "Found another one.",
   "backup": "Another piece left on the wall.",
   "notes": "Core — new find"
  },
  {
   "id": "15",
   "layer": "C",
   "speaker": "Any",
   "mood": {"H": "thinking"},
   "condition": "High art count",
   "text": "The later pieces answer the early ones.",
   "backup": "Those first marks make more sense now.",
   "notes": "Modifier — moved from Layer A, high art count"
  },
  {
   "id": "16",
   "layer": "C",
   "speaker": "Any",
   "mood": {"H": "thinking"},
   "condition": "High puzzle count",
   "text": "Every room we crack shows a little more of him.",
   "backup": "Each puzzle clears up what we're looking at.",
   "notes": "Modifier — moved from Layer A, high puzzle count"
  },
  {
   "id": "17",
   "layer": "A",
   "speaker": "Any",
   "mood": {"H": "sad"},
   "condition": "Zone 5 last two arts",
   "text": "This one's about more than the maze.",
   "backup": "It's asking something the earlier ones never did.",
   "notes": "Core — dad-hint gravity; backup for t1925u"
  },
  {
   "id": "18",
   "layer": "A",
   "speaker": "Any",
   "mood": {"H": "thinking"},
   "condition": "None",
   "text": "These aren't random scratches.",
   "backup": "This piece belongs with the rest.",
   "notes": "Core — pattern, no trail leak"
  },
  {
   "id": "19",
   "layer": "A",
   "speaker": "Quirky",
   "mood": "happy",
   "condition": "None",
   "text": "Ooh, c'mon—let's see what he painted here!",
   "backup": "",
   "notes": "Core — next thing"
  },
  {
   "id": "20",
   "layer": "A",
   "speaker": "Quirky",
   "mood": "shock",
   "condition": "Zone 1",
   "text": "Ew, blood again? Okay, fine, I'm looking.",
   "backup": "",
   "notes": "Core — zone 1"
  },
  {
   "id": "21",
   "layer": "A",
   "speaker": "Quirky",
   "mood": "thinking",
   "condition": "Zone 2",
   "text": "Charcoal this time. Guess he's still figuring the place out.",
   "backup": "",
   "notes": "Core — zone 2"
  },
  {
   "id": "22",
   "layer": "A",
   "speaker": "Quirky",
   "mood": "laugh",
   "condition": "Zone 3",
   "text": "Only two colors? Look at Mr. Picky over here.",
   "backup": "",
   "notes": "Core — zone 3"
  },
  {
   "id": "23",
   "layer": "A",
   "speaker": "Quirky",
   "mood": "laugh",
   "condition": "Zone 4",
   "text": "He slapped that paint on and bolted. Honestly, fair.",
   "backup": "",
   "notes": "Core — zone 4"
  },
  {
   "id": "24",
   "layer": "A",
   "speaker": "Quirky",
   "mood": "shock",
   "condition": "Zone 5",
   "text": "Whoa, this one's bright! He really took his time.",
   "backup": "",
   "notes": "Core — zone 5"
  },
  {
   "id": "25",
   "layer": "A",
   "speaker": "Quirky",
   "mood": "happy",
   "condition": "None",
   "text": "Don't stare all day—there's more past this one!",
   "backup": "Okay, we've seen it! Let's see what's ahead.",
   "notes": "Core — redirect next"
  },
  {
   "id": "26",
   "layer": "A",
   "speaker": "Quirky",
   "mood": "scared",
   "condition": "None",
   "text": "Ugh, I don't like how quiet this room is.",
   "backup": "",
   "notes": "Core — room mood"
  },
  {
   "id": "27",
   "layer": "C",
   "speaker": "Quirky",
   "mood": "happy",
   "condition": "High art count",
   "text": "We're finding a whole lot of him now. Keep going!",
   "backup": "",
   "notes": "Modifier — moved from Layer A, high art count"
  },
  {
   "id": "28",
   "layer": "A",
   "speaker": "Quirky",
   "mood": "sad",
   "condition": "Zone 5 last two arts",
   "text": "Hey... stay with this one. It really matters.",
   "backup": "This one's different. Give it a minute, okay?",
   "notes": "Core — dad-hint, no joke; backup for t1925u"
  },
  {
   "id": "29",
   "layer": "A",
   "speaker": "Scholar",
   "mood": "calm",
   "condition": "None",
   "text": "Examine this before we move on.",
   "backup": "Pause a moment and look closely before we leave.",
   "notes": "Core — redirect to art"
  },
  {
   "id": "30",
   "layer": "A",
   "speaker": "Scholar",
   "mood": "thinking",
   "condition": "Zone 1",
   "text": "He used blood deliberately. Crude, yes, though plainly intentional.",
   "backup": "",
   "notes": "Core — zone 1"
  },
  {
   "id": "31",
   "layer": "A",
   "speaker": "Scholar",
   "mood": "thinking",
   "condition": "Zone 2",
   "text": "Charcoal. Mere rough drafting while he mapped out the problem.",
   "backup": "",
   "notes": "Core — zone 2"
  },
  {
   "id": "32",
   "layer": "A",
   "speaker": "Scholar",
   "mood": "happy",
   "condition": "Zone 3",
   "text": "Only two tones, and deliberately chosen. Now that is intriguing.",
   "backup": "",
   "notes": "Core — zone 3"
  },
  {
   "id": "33",
   "layer": "A",
   "speaker": "Scholar",
   "mood": "thinking",
   "condition": "Zone 4",
   "text": "The pigment was applied in obvious haste. Look at that brushwork.",
   "backup": "",
   "notes": "Core — zone 4"
  },
  {
   "id": "34",
   "layer": "A",
   "speaker": "Scholar",
   "mood": "happy",
   "condition": "Zone 5",
   "text": "Full color at last. He stopped holding back.",
   "backup": "",
   "notes": "Core — zone 5"
  },
  {
   "id": "35",
   "layer": "A",
   "speaker": "Scholar",
   "mood": "thinking",
   "condition": "None",
   "text": "We have not seen this motif before. Hold still a moment.",
   "backup": "",
   "notes": "Core — new find"
  },
  {
   "id": "36",
   "layer": "C",
   "speaker": "Scholar",
   "mood": "thinking",
   "condition": "High art count",
   "text": "Taken together, these form an unmistakable sequence.",
   "backup": "",
   "notes": "Modifier — moved from Layer A, high art count"
  },
  {
   "id": "37",
   "layer": "C",
   "speaker": "Scholar",
   "mood": "thinking",
   "condition": "High puzzle count",
   "text": "Every chamber we solve sharpens the meaning of the next piece.",
   "backup": "",
   "notes": "Modifier — moved from Layer A, high puzzle count"
  },
  {
   "id": "38",
   "layer": "A",
   "speaker": "Scholar",
   "mood": "shock",
   "condition": "Zone 5 last two arts",
   "text": "The subject has shifted. This reaches far beyond the maze itself.",
   "backup": "Stop reading it as a map. Look at what it actually depicts.",
   "notes": "Core — dad-hint; backup for t1925u"
  },
  {
   "id": "39",
   "layer": "A",
   "speaker": "Angry",
   "mood": "calm",
   "condition": "None",
   "text": "He put it on the wall for a reason. Read it.",
   "backup": "",
   "notes": "Core — job, no trail leak"
  },
  {
   "id": "40",
   "layer": "A",
   "speaker": "Angry",
   "mood": "sad",
   "condition": "Zone 1",
   "text": "Blood. He didn't sugarcoat the cost.",
   "backup": "",
   "notes": "Core — zone 1"
  },
  {
   "id": "41",
   "layer": "A",
   "speaker": "Angry",
   "mood": "calm",
   "condition": "Zone 2",
   "text": "Charcoal. Still hadn't cracked it yet.",
   "backup": "",
   "notes": "Core — zone 2"
  },
  {
   "id": "42",
   "layer": "A",
   "speaker": "Angry",
   "mood": "calm",
   "condition": "Zone 3",
   "text": "Two colors. Didn't waste a drop more.",
   "backup": "",
   "notes": "Core — zone 3"
  },
  {
   "id": "43",
   "layer": "A",
   "speaker": "Angry",
   "mood": "calm",
   "condition": "Zone 4",
   "text": "Rushed paint. He didn't stick around.",
   "backup": "",
   "notes": "Core — zone 4"
  },
  {
   "id": "44",
   "layer": "A",
   "speaker": "Angry",
   "mood": "tired",
   "condition": "Zone 5",
   "text": "All that paint and we're still not done.",
   "backup": "",
   "notes": "Core — zone 5, job"
  },
  {
   "id": "45",
   "layer": "A",
   "speaker": "Angry",
   "mood": "angry",
   "condition": "None",
   "text": "Quit guessing. Read the wall and move.",
   "backup": "",
   "notes": "Core — job"
  },
  {
   "id": "46",
   "layer": "C",
   "speaker": "Angry",
   "mood": "sad",
   "condition": "High art count",
   "text": "He put it all down. We got here too late.",
   "backup": "",
   "notes": "Modifier — moved from Layer A, high art count"
  },
  {
   "id": "47",
   "layer": "A",
   "speaker": "Angry",
   "mood": "sad",
   "condition": "None",
   "text": "Good folk died before anyone bothered to look.",
   "backup": "",
   "notes": "Core — grief as a hard statement"
  },
  {
   "id": "48",
   "layer": "A",
   "speaker": "Angry",
   "mood": "sad",
   "condition": "Zone 5 last two arts",
   "text": "This is more than the maze.",
   "backup": "Do not look away from this one.",
   "notes": "Core — dad-hint, no name; Eve locked this wording. Do not flip again unless Eve or Jeremy sends new wording. Last two arts hint must not name the father."
  },
  {
   "id": "49",
   "layer": "A",
   "speaker": "Angry",
   "mood": "sad",
   "condition": "Zone 1",
   "text": "Blood. He ran out of time.",
   "backup": "",
   "notes": "Core. Topic: Blood / rushed piece. Voice batch 1. Gated to zone 1 so it cannot fire on later looks."
  },
  {
   "id": "50",
   "layer": "A",
   "speaker": "Quirky",
   "mood": "thinking",
   "condition": "Zone 4",
   "text": "He was totally rushing this one. Quick look, then let's go.",
   "backup": "",
   "notes": "Core. Topic: Hurried marks. Voice batch 1. Gated to zone 4 so it does not contradict careful zone-5 work."
  },
  {
   "id": "51",
   "layer": "A",
   "speaker": "Scholar",
   "mood": "happy",
   "condition": "Zone 4",
   "text": "Fascinating—the linework frays right toward the outer edge.",
   "backup": "",
   "notes": "Core. Topic: Hurried marks. Voice batch 1. Gated to zone 4 so it does not contradict careful zone-5 work."
  },
  {
   "id": "52",
   "layer": "A",
   "speaker": "Angry",
   "mood": "calm",
   "condition": "Zone 4",
   "text": "He hurried.",
   "backup": "",
   "notes": "Core. Topic: Hurried marks. Voice batch 1. Gated to zone 4 so it does not contradict careful zone-5 work."
  },
  {
   "id": "53",
   "layer": "A",
   "speaker": "Angry",
   "mood": "tired",
   "condition": "Not zone 5",
   "text": "Nobody ever finishes what they start down here.",
   "backup": "",
   "notes": "Core. Topic: Familiar pattern. Voice batch 1. Gated off zone 5 so it does not land on careful finished work."
  },
  {
   "id": "54",
   "layer": "A",
   "speaker": "Any",
   "mood": {"H": "thinking"},
   "condition": "Zone 1",
   "text": "The earliest ones are the roughest.",
   "backup": "He was just finding his footing here.",
   "notes": "Core — zone 1"
  },
  {
   "id": "55",
   "layer": "A",
   "speaker": "Any",
   "mood": {"H": "thinking"},
   "condition": "None",
   "text": "Hold on a second. Look at this one.",
   "backup": "Don't walk past it yet.",
   "notes": "Core — attention"
  },
  {
   "id": "56",
   "layer": "A",
   "speaker": "Any",
   "mood": {"H": "tired"},
   "condition": "Zone 4",
   "text": "You can feel the rush in this one.",
   "backup": "He wasn't taking his time anymore.",
   "notes": "Core — zone 4, serious tone"
  },
  {
   "id": "57",
   "layer": "A",
   "speaker": "Any",
   "mood": {"H": "happy"},
   "condition": "Zone 5",
   "text": "He took real care with this piece.",
   "backup": "He gave this one time.",
   "notes": "Core — zone 5"
  },
  {
   "id": "58",
   "layer": "A",
   "speaker": "Any",
   "mood": {"H": "calm"},
   "condition": "None",
   "text": "Another mark. Let's not blow past it.",
   "backup": "",
   "notes": "Core — new find"
  },
  {
   "id": "59",
   "layer": "A",
   "speaker": "Any",
   "mood": {"H": "thinking"},
   "condition": "Zone 2",
   "text": "He was still trying to make sense of the place.",
   "backup": "The maze was still a riddle to him here.",
   "notes": "Core — zone 2"
  },
  {
   "id": "60",
   "layer": "A",
   "speaker": "Any",
   "mood": {"H": "thinking"},
   "condition": "Zone 3",
   "text": "Just a couple of colors here.",
   "backup": "Two tones, placed with care.",
   "notes": "Core — zone 3"
  },
  {
   "id": "61",
   "layer": "A",
   "speaker": "Any",
   "mood": {"H": "sad"},
   "condition": "Zone 5 last two arts",
   "text": "This one weighs heavier than the rest.",
   "backup": "Don't brush this one off like the others.",
   "notes": "Core — dad-hint, no name; backup for t1925u"
  },
  {
   "id": "62",
   "layer": "A",
   "speaker": "Any",
   "mood": {"H": "calm"},
   "condition": "None",
   "text": "Worth stopping for.",
   "backup": "Take a second look.",
   "notes": "Core — attention"
  },
  {
   "id": "63",
   "layer": "A",
   "speaker": "Any",
   "mood": {"H": "thinking"},
   "condition": "Zone 1",
   "text": "Raw work on this one.",
   "backup": "He hadn't settled on a style yet.",
   "notes": "Core — zone 1"
  },
  {
   "id": "64",
   "layer": "A",
   "speaker": "Any",
   "mood": {"H": "tired"},
   "condition": "Zone 4",
   "text": "He hurried, and it shows.",
   "backup": "No second pass. No spare time.",
   "notes": "Core — zone 4"
  },
  {
   "id": "65",
   "layer": "A",
   "speaker": "Any",
   "mood": {"H": "happy"},
   "condition": "Zone 5",
   "text": "The color's way fuller than anything earlier.",
   "backup": "He stopped rationing the paint.",
   "notes": "Core — zone 5"
  },
  {
   "id": "66",
   "layer": "A",
   "speaker": "Scholar",
   "mood": "thinking",
   "condition": "None",
   "text": "This is someone determined.",
   "backup": "",
   "notes": "Core — filed Scholar hint"
  },
  {
   "id": "67",
   "layer": "A",
   "speaker": "Scholar",
   "mood": "thinking",
   "condition": "Zone 1",
   "text": "Primitive as these first marks are, there was intent behind them.",
   "backup": "",
   "notes": "Core — zone 1"
  },
  {
   "id": "68",
   "layer": "A",
   "speaker": "Scholar",
   "mood": "thinking",
   "condition": "Zone 2",
   "text": "Mere sketching. He was still puzzling out the maze itself.",
   "backup": "",
   "notes": "Core — zone 2"
  },
  {
   "id": "69",
   "layer": "A",
   "speaker": "Scholar",
   "mood": "happy",
   "condition": "Zone 3",
   "text": "Restricting himself to two tones shows real discipline. Clever.",
   "backup": "",
   "notes": "Core — zone 3"
  },
  {
   "id": "70",
   "layer": "A",
   "speaker": "Scholar",
   "mood": "thinking",
   "condition": "Zone 4",
   "text": "Urgency transformed the brushwork here. Study it closely.",
   "backup": "",
   "notes": "Core — zone 4, serious tone"
  },
  {
   "id": "71",
   "layer": "A",
   "speaker": "Scholar",
   "mood": "happy",
   "condition": "Zone 5",
   "text": "At last he had time for true precision. Remarkable.",
   "backup": "",
   "notes": "Core — zone 5"
  },
  {
   "id": "72",
   "layer": "A",
   "speaker": "Scholar",
   "mood": "calm",
   "condition": "None",
   "text": "Kindly give this piece your full attention.",
   "backup": "Look here first. Then we may proceed.",
   "notes": "Core — redirect to art"
  },
  {
   "id": "73",
   "layer": "A",
   "speaker": "Scholar",
   "mood": "thinking",
   "condition": "Zone 5 last two arts",
   "text": "Look again. This piece serves an altogether different purpose.",
   "backup": "What he painted here belongs to another category entirely.",
   "notes": "Core — dad-hint, no name; backup for t1925u"
  },
  {
   "id": "74",
   "layer": "A",
   "speaker": "Any",
   "mood": {"H": "thinking"},
   "condition": "None",
   "text": "The pressure shifts across the wall.",
   "backup": "He bore down harder on some strokes.",
   "notes": "Core — observing marks"
  },
  {
   "id": "75",
   "layer": "A",
   "speaker": "Any",
   "mood": {"H": "sad"},
   "condition": "Zone 1",
   "text": "Blood soaked straight into the stone grain.",
   "backup": "Dried right there before anyone touched it.",
   "notes": "Core — zone 1"
  },
  {
   "id": "76",
   "layer": "A",
   "speaker": "Any",
   "mood": {"H": "thinking"},
   "condition": "Zone 2",
   "text": "Charcoal's smudged where a palm dragged across it.",
   "backup": "Looks like he was thinking aloud with it.",
   "notes": "Core — zone 2"
  },
  {
   "id": "77",
   "layer": "A",
   "speaker": "Any",
   "mood": {"H": "thinking"},
   "condition": "Zone 3",
   "text": "Sharp break between the two tones.",
   "backup": "He kept the two colors clean and separate.",
   "notes": "Core — zone 3"
  },
  {
   "id": "78",
   "layer": "A",
   "speaker": "Any",
   "mood": {"H": "sad"},
   "condition": "Zone 4",
   "text": "The strokes don't taper off. They just cut short.",
   "backup": "",
   "notes": "Core — zone 4, serious tone"
  },
  {
   "id": "79",
   "layer": "A",
   "speaker": "Any",
   "mood": {"H": "happy"},
   "condition": "Zone 5",
   "text": "Color clear out to the edges on this one.",
   "backup": "He didn't leave an inch plain.",
   "notes": "Core — zone 5"
  },
  {
   "id": "80",
   "layer": "A",
   "speaker": "Any",
   "mood": {"H": "thinking"},
   "condition": "None",
   "text": "Even the rough lines have a steady hand behind them.",
   "backup": "",
   "notes": "Core — observing marks"
  },
  {
   "id": "81",
   "layer": "A",
   "speaker": "Any",
   "mood": {"H": "thinking"},
   "condition": "None",
   "text": "Dust from the work's still clinging to the wall.",
   "backup": "",
   "notes": "Core — observing marks"
  },
  {
   "id": "82",
   "layer": "A",
   "speaker": "Any",
   "mood": {"H": "sad"},
   "condition": "Zone 5 last two arts",
   "text": "Stay with this one a little longer.",
   "backup": "Give this piece more time than the last.",
   "notes": "Core — dad-hint gravity; backup for t1925u"
  },
  {
   "id": "83",
   "layer": "A",
   "speaker": "Any",
   "mood": {"H": "thinking"},
   "condition": "Zone 2",
   "text": "The lines wander, then snap back on track.",
   "backup": "He was feeling his way as he drew.",
   "notes": "Core — zone 2"
  },
  {
   "id": "84",
   "layer": "A",
   "speaker": "Scholar",
   "mood": "thinking",
   "condition": "None",
   "text": "Observe how the hand matures from one stretch to the next.",
   "backup": "",
   "notes": "Core — observing marks"
  },
  {
   "id": "85",
   "layer": "A",
   "speaker": "Scholar",
   "mood": "thinking",
   "condition": "Zone 1",
   "text": "Blood leaves a far coarser edge than proper pigment.",
   "backup": "",
   "notes": "Core — zone 1"
  },
  {
   "id": "86",
   "layer": "A",
   "speaker": "Scholar",
   "mood": "thinking",
   "condition": "Zone 2",
   "text": "Charcoal betrays hesitation as plainly as a signature.",
   "backup": "",
   "notes": "Core — zone 2"
  },
  {
   "id": "87",
   "layer": "A",
   "speaker": "Scholar",
   "mood": "happy",
   "condition": "Zone 3",
   "text": "Two tones force the eye to study the structure itself. Well played.",
   "backup": "",
   "notes": "Core — zone 3"
  },
  {
   "id": "88",
   "layer": "A",
   "speaker": "Scholar",
   "mood": "thinking",
   "condition": "Zone 4",
   "text": "You can read his haste in the sheer width of the strokes.",
   "backup": "",
   "notes": "Core — zone 4, serious tone"
  },
  {
   "id": "89",
   "layer": "A",
   "speaker": "Scholar",
   "mood": "happy",
   "condition": "Zone 5",
   "text": "Every layer of color here was laid down with genuine patience.",
   "backup": "",
   "notes": "Core — zone 5"
  },
  {
   "id": "90",
   "layer": "A",
   "speaker": "Scholar",
   "mood": "thinking",
   "condition": "None",
   "text": "It has something to do with the center.",
   "backup": "",
   "notes": "Core — filed Scholar hint"
  },
  {
   "id": "91",
   "layer": "A",
   "speaker": "Scholar",
   "mood": "calm",
   "condition": "None",
   "text": "Quiet for a moment. Look first.",
   "backup": "We may speak once we have properly looked.",
   "notes": "Core — redirect to art"
  },
  {
   "id": "92",
   "layer": "A",
   "speaker": "Scholar",
   "mood": "sad",
   "condition": "Zone 5 last two arts",
   "text": "This belongs to a far more personal record.",
   "backup": "Keep this piece in mind. It stands apart from the maze studies.",
   "notes": "Core — dad-hint; backup for t1925u"
  },
  {
   "id": "93",
   "layer": "A",
   "speaker": "Scholar",
   "mood": "thinking",
   "condition": "Zone 1",
   "text": "An unforgiving medium to begin with, to put it mildly.",
   "backup": "",
   "notes": "Core — zone 1"
  },
  {
   "id": "94",
   "layer": "A",
   "speaker": "Quirky",
   "mood": "thinking",
   "condition": "None",
   "text": "Hey, wait—this one's totally trying to tell us something.",
   "backup": "",
   "notes": "Core — attention"
  },
  {
   "id": "95",
   "layer": "A",
   "speaker": "Quirky",
   "mood": "shock",
   "condition": "Zone 1",
   "text": "Yikes, that's rough work. Still can't stop looking, though.",
   "backup": "",
   "notes": "Core — zone 1"
  },
  {
   "id": "96",
   "layer": "A",
   "speaker": "Quirky",
   "mood": "laugh",
   "condition": "Zone 2",
   "text": "Charcoal everywhere—bet his fingers were filthy.",
   "backup": "",
   "notes": "Core — zone 2"
  },
  {
   "id": "97",
   "layer": "A",
   "speaker": "Quirky",
   "mood": "happy",
   "condition": "Zone 3",
   "text": "Two tones again! Okay, he's definitely sticking to a plan.",
   "backup": "",
   "notes": "Core — zone 3"
  },
  {
   "id": "98",
   "layer": "A",
   "speaker": "Quirky",
   "mood": "sad",
   "condition": "Zone 4",
   "text": "He didn't clean these strokes up at all. Guess he didn't have time.",
   "backup": "",
   "notes": "Core — zone 4, serious tone"
  },
  {
   "id": "99",
   "layer": "A",
   "speaker": "Quirky",
   "mood": "shock",
   "condition": "Zone 5",
   "text": "Whoa, all that color... don't rush past this one.",
   "backup": "",
   "notes": "Core — zone 5"
  },
  {
   "id": "100",
   "layer": "A",
   "speaker": "Quirky",
   "mood": "happy",
   "condition": "None",
   "text": "C'mon, one quick look, then we're moving!",
   "backup": "One more glance, then let's go.",
   "notes": "Core — redirect next"
  },
  {
   "id": "101",
   "layer": "A",
   "speaker": "Angry",
   "mood": "calm",
   "condition": "None",
   "text": "Wall doesn't lie. Read it.",
   "backup": "",
   "notes": "Core — observing marks"
  },
  {
   "id": "102",
   "layer": "A",
   "speaker": "Angry",
   "mood": "calm",
   "condition": "Zone 5",
   "text": "He spent good paint here. Don't skip it.",
   "backup": "",
   "notes": "Core — zone 5"
  }
 ],
 "letter": [
  {
   "id": "1",
   "layer": "A",
   "speaker": "Any",
   "mood": {"H": "scared"},
   "condition": "letter warning",
   "text": "It's a warning. Whatever's guarding the crystal won't stand down.",
   "backup": "Whoever wrote this left a warning about the golem. Rest is unclear.",
   "notes": "Core — warning reading (t1956u/t1959u). Opener-only; if a character line for this reading is already playing, pass. Do not name the dad."
  },
  {
   "id": "2",
   "layer": "A",
   "speaker": "Quirky",
   "mood": "sad",
   "condition": "letter warning",
   "text": "That's a lot to read right before we walk in. I'm still going if you are.",
   "backup": "Turn back or end it. That's a hard choice to leave on a page.",
   "notes": "Core — warning reading (t1956u/t1959u). Recast so it does not restate Any 1's “will not stand down” (t1926u). Comfort and willingness to go on, not another warning about the golem. Do not name the dad."
  },
  {
   "id": "3",
   "layer": "A",
   "speaker": "Scholar",
   "mood": "thinking",
   "condition": "letter warning",
   "text": "Treat this as instruction. Something is leaking, and the guard has a single command.",
   "backup": "The warning is practical. Something is leaking, and this is what was left to contain it.",
   "notes": "Core — warning reading (t1956u/t1959u). Recast so it does not restate Any 1's “will not stop” or Angry 4's “does not know why” (t1926u). Reacts to the note without connecting it to unearned wall-art keys. Do not name the dad."
  },
  {
   "id": "4",
   "layer": "A",
   "speaker": "Angry",
   "mood": "sad",
   "condition": "letter warning",
   "text": "Thing doesn't even know why it swings. My team died to an order.",
   "backup": "Killed by a blind command. It never even knew why.",
   "notes": "Core — warning reading (t1956u/t1959u). Voice draft on Scene's gates. Death-ending understanding always has team-died Brunn. Grief about his team, not a save-the-world motive. Do not name the dad or another companion."
  },
  {
   "id": "5",
   "layer": "A",
   "speaker": "Any",
   "mood": {"H": "sad"},
   "condition": "letter half-confession",
   "text": "Someone tried to plug the breach. Barely held.",
   "backup": "The page owns the failure. Leaves out why.",
   "notes": "Core — half-confession reading (t1956u/t1959u). Opener-only; if a character line for this reading is already playing, pass. Do not name the dad. Works with either Brunn version."
  },
  {
   "id": "6",
   "layer": "A",
   "speaker": "Quirky",
   "mood": "sad",
   "condition": "letter half-confession",
   "text": "I'm glad we read it, and I really hate what it's asking.",
   "backup": "Whoever wrote this sounded cornered. That's heavy.",
   "notes": "Core — half-confession (t1956u/t1959u). Recast so it does not restate Any 5's tried-and-failed or Scholar 7's guardian (t1926u). Feeling about the note, not another account of the failure. Do not name the dad."
  },
  {
   "id": "7",
   "layer": "A",
   "speaker": "Scholar",
   "mood": "sad",
   "condition": "letter half-confession",
   "text": "A record of a failed seal. He stayed when the others fled, then built a guardian to hold the breach.",
   "backup": "Someone tried to mend the breach and failed. The golem was merely the fallback.",
   "notes": "Core — half-confession (t1956u/t1959u). Voice draft on Scene's gates. Connects the note to earlier findings without describing pictures or naming the dad."
  },
  {
   "id": "8",
   "layer": "A",
   "speaker": "Angry",
   "mood": "angry",
   "condition": "letter half-confession + save-the-world join",
   "text": "Whatever's leaking still has to be stopped. We end it.",
   "backup": "Didn't march this far to fold over a scrap of paper.",
   "notes": "Core — half-confession, save-the-world Brunn only (t1956u/t1959u). Recast so it does not restate Scholar 7's failed seal (t1926u). New beat is the motive to stop what is still leaking. Do not play with row 9. Do not name the dad."
  },
  {
   "id": "9",
   "layer": "A",
   "speaker": "Angry",
   "mood": "sad",
   "condition": "letter half-confession + team-died join",
   "text": "My team walked straight into that order. That's what killed 'em.",
   "backup": "My people still died to it.",
   "notes": "Core — half-confession, team-died Brunn only (t1956u/t1959u). Recast so it does not restate Scholar 7's built-a-guard-because-they-failed (t1926u). New beat is the cost to his team. Do not play with row 8. Do not name the dad or another companion."
  },
  {
   "id": "10",
   "layer": "A",
   "speaker": "Any",
   "mood": {"H": "sad"},
   "condition": "letter apology",
   "text": "This was meant for you. He's telling you what he left in that room.",
   "backup": "That warning was about more than the golem.",
   "notes": "Core — apology reading (t1956u/t1959u, full-fix keys). Opener-only; if a character line for this reading is already playing, pass."
  },
  {
   "id": "11",
   "layer": "A",
   "speaker": "Quirky",
   "mood": "sad",
   "condition": "letter apology",
   "text": "That's your dad. He tried, and it cost him everything. I'm right here, okay?",
   "backup": "Hey. He's asking you to walk away or finish it. You don't have to carry that alone.",
   "notes": "Core — apology reading (t1956u/t1959u). Voice draft on Scene's gates. Comfort for the hero after the dad connection is earned. Does not describe the note's drawing."
  },
  {
   "id": "12",
   "layer": "A",
   "speaker": "Scholar",
   "mood": "sad",
   "condition": "letter apology",
   "text": "The late pieces and this page tell one account. Your father stayed when the others ran.",
   "backup": "He could not close the breach. This page completes the record he left behind.",
   "notes": "Core — apology reading (t1956u/t1959u). Voice draft on Scene's gates. The party knows it was the hero's dad, why he did it, and what it cost. Thoughts about findings, not picture descriptions. Do not recast Tavern 69."
  },
  {
   "id": "13",
   "layer": "A",
   "speaker": "Angry",
   "mood": "calm",
   "condition": "letter apology",
   "text": "Your father built that golem. We're ending what he left. None of that's on you.",
   "backup": "He wrote the order. We end it. I don't hold his mess against you.",
   "notes": "Core — apology reading (t1956u/t1959u). Voice draft on Scene's gates. Full-fix always has save-the-world Brunn. Angry at the dad, not the son."
  }
 ]
};root.PACKAGE_POOLS=data;if(typeof module!=="undefined")module.exports=data;})(typeof window!=="undefined"?window:globalThis);
