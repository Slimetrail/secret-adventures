/* Approved sequential batch 13. Same shared registry; no invented scene flags. */
(function(root){"use strict";
const TALKS=[
 {
  "id": "C73",
  "lines": [
   [
    "Q",
    "sad",
    "My fingers still smell like chopped onion. Even the camp smoke won't cover it."
   ],
   [
    "S",
    "calm",
    "Rub them on cold steel under water. It lifts the oil faster than soap."
   ],
   [
    "Q",
    "happy",
    "Whoa, really? Look at {S} knowing secret kitchen tricks!"
   ]
  ],
  "context": "camp",
  "speakers": [
   "Q",
   "S"
  ],
  "gate": null
 },
 {
  "id": "C74",
  "lines": [
   [
    "Q",
    "shock",
    "Ow! A thorn reached right out and got my arm. Didn't even see it there."
   ],
   [
    "A",
    "angry",
    "Watch where you walk. You're acting like a bramble ambushed you."
   ],
   [
    "Q",
    "laugh",
    "It totally did! Sneaky bush had it out for me."
   ],
   [
    "A",
    "tired",
    "Dab some water on it and stay on the cleared path."
   ]
  ],
  "context": "camp",
  "speakers": [
   "Q",
   "A"
  ],
  "gate": null
 },
 {
  "id": "C75",
  "lines": [
   [
    "S",
    "tired",
    "That spare cloak slid off its peg into the dirt."
   ],
   [
    "A",
    "angry",
    "Not my cloak. I'm not playing laundry boy."
   ],
   [
    "S",
    "calm",
    "It is yours, {A}. The grey wool with the frayed hem."
   ],
   [
    "A",
    "calm",
    "...Fine. Give me a second."
   ]
  ],
  "context": "camp",
  "speakers": [
   "S",
   "A"
  ],
  "gate": null
 },
 {
  "id": "C76",
  "lines": [
   [
    "S",
    "calm",
    "Step back when you lift the lid. Steam is fogging the whole space between us."
   ],
   [
    "Q",
    "laugh",
    "Hey, private camp weather! I'm disappearing into the mist, {S}!"
   ],
   [
    "S",
    "tired",
    "You are going to scald your knuckles if you keep waving them in it."
   ],
   [
    "Q",
    "happy",
    "Okay, okay, lid back on. Smells good in there, though!"
   ]
  ],
  "context": "camp",
  "speakers": [
   "S",
   "Q"
  ],
  "gate": null
 },
 {
  "id": "C77",
  "lines": [
   [
    "Q",
    "angry",
    "This pouch toggle won't stay in its loop. Stay shut, you little traitor!"
   ],
   [
    "A",
    "tired",
    "Loop's stretched out. Twist it twice before you push the peg through."
   ],
   [
    "Q",
    "happy",
    "Hey, that actually held! Don't tell anyone you helped me, {A}, it'll ruin your image."
   ],
   [
    "A",
    "calm",
    "Keep walking before I untie it."
   ]
  ],
  "context": "camp",
  "speakers": [
   "Q",
   "A"
  ],
  "gate": null
 },
 {
  "id": "C78",
  "lines": [
   [
    "Q",
    "laugh",
    "Every time I get comfy, this slope scoots me downhill. I'm practically in the fire."
   ],
   [
    "S",
    "calm",
    "You sat on loose gravel. Move up beside the flat stone."
   ],
   [
    "Q",
    "happy",
    "Nah, at this rate I'll slide right over to the stew pot without standing up."
   ]
  ],
  "context": "camp",
  "speakers": [
   "Q",
   "S"
  ],
  "gate": null
 },
 {
  "id": "A73",
  "lines": [
   [
    "Q",
    "sad",
    "My eyes are watering like crazy from all that dust. Swear I'm not tearing up."
   ],
   [
    "S",
    "calm",
    "Dry grit stings once the air settles. Blink it clear and do not rub."
   ],
   [
    "Q",
    "tired",
    "Easier said than done. This room's got it out for my eyes."
   ]
  ],
  "context": "after-fight",
  "speakers": [
   "Q",
   "S"
  ],
  "gate": null
 },
 {
  "id": "A74",
  "lines": [
   [
    "Q",
    "shock",
    "Ow! This buckle keeps slapping my wrist. Fight's over, buckle. Somebody tell it."
   ],
   [
    "A",
    "angry",
    "A bit of leather taps you, and you tell the whole room."
   ],
   [
    "Q",
    "angry",
    "It's loose and it stings! I'm strapping it down. You can stop watching my wrist, {A}."
   ],
   [
    "A",
    "tired",
    "Then strap it. I've heard enough about that buckle."
   ]
  ],
  "context": "after-fight",
  "speakers": [
   "Q",
   "A"
  ],
  "gate": null
 },
 {
  "id": "A75",
  "lines": [
   [
    "S",
    "thinking",
    "Tin cups and plates spilled off that shelf during the fight. Half the floor is covered."
   ],
   [
    "A",
    "angry",
    "Leave them. I'm not stacking someone else's dishes."
   ],
   [
    "S",
    "calm",
    "Step carefully, then. Tin clangs loud if anything is listening down the hall."
   ],
   [
    "A",
    "sad",
    "Yeah. Noise brings company we don't need."
   ]
  ],
  "context": "after-fight",
  "speakers": [
   "S",
   "A"
  ],
  "gate": null
 },
 {
  "id": "A76",
  "lines": [
   [
    "Q",
    "scared",
    "Ugh, grit between my teeth! Tell me that's floor dust and I didn't chip a molar."
   ],
   [
    "S",
    "calm",
    "Dust from the scuffle. Rinse with a mouthful of water and spit."
   ],
   [
    "Q",
    "happy",
    "Phew! Teeth all accounted for. Would've hated explaining a missing bite."
   ],
   [
    "S",
    "tired",
    "Keep your mouth shut while swinging next time."
   ]
  ],
  "context": "after-fight",
  "speakers": [
   "Q",
   "S"
  ],
  "gate": null
 },
 {
  "id": "A77",
  "lines": [
   [
    "Q",
    "tired",
    "Got half the floor jammed under one fingernail. Hang on, I'm flicking it out."
   ],
   [
    "A",
    "angry",
    "We're still in a live hall and you're grooming your nails."
   ],
   [
    "Q",
    "angry",
    "It's pinching my thumb, {A}! Takes two seconds. Done! Happy now?"
   ],
   [
    "A",
    "calm",
    "Never. Move out."
   ]
  ],
  "context": "after-fight",
  "speakers": [
   "Q",
   "A"
  ],
  "gate": null
 },
 {
  "id": "A78",
  "lines": [
   [
    "S",
    "thinking",
    "That bronze bowl is still humming from the knock it took."
   ],
   [
    "A",
    "tired",
    "Let it ring. It'll stop on its own."
   ],
   [
    "S",
    "calm",
    "Sound carries down stone halls. Put a palm on it."
   ],
   [
    "A",
    "calm",
    "Quiet now. Better?"
   ]
  ],
  "context": "after-fight",
  "speakers": [
   "S",
   "A"
  ],
  "gate": null
 },
 {
  "id": "T70",
  "lines": [
   [
    "Q",
    "thinking",
    "I'm catching half the gossip at the next table, then losing the juicy part."
   ],
   [
    "S",
    "calm",
    "Good. Other people's trouble rarely pays for the ears that catch it."
   ],
   [
    "Q",
    "laugh",
    "Oh come on, {S}! Somebody just mentioned a missing goat. I need the ending!"
   ],
   [
    "S",
    "tired",
    "The goat wandered off. Drink your cider."
   ]
  ],
  "context": "tavern",
  "speakers": [
   "Q",
   "S"
  ],
  "gate": null
 },
 {
  "id": "T71",
  "lines": [
   [
    "Q",
    "shock",
    "Hey! This table splinter just grabbed my sleeve! Easy, easy, don't rip..."
   ],
   [
    "A",
    "angry",
    "Keep your arms off rough wood. You snag everything you touch."
   ],
   [
    "Q",
    "angry",
    "It's a tavern table, {A}, where else am I supposed to put my elbows?"
   ],
   [
    "S",
    "calm",
    "The edge is split right where she sits, {A}. Your sleeve caught it first."
   ]
  ],
  "context": "tavern",
  "speakers": [
   "Q",
   "S",
   "A"
  ],
  "gate": null
 },
 {
  "id": "T72",
  "lines": [
   [
    "S",
    "thinking",
    "That mug on the shelf is still rocking from the bump. One more wobble and it drops."
   ],
   [
    "A",
    "tired",
    "Not my mug, not my shelf."
   ],
   [
    "S",
    "calm",
    "It sits directly above your pack, {A}."
   ],
   [
    "A",
    "shock",
    "Tch... caught it. Could've led with that."
   ]
  ],
  "context": "tavern",
  "speakers": [
   "S",
   "A"
  ],
  "gate": null
 },
 {
  "id": "T73",
  "lines": [
   [
    "Q",
    "thinking",
    "I'm down to counting the last three bubbles in this cup. Riveting afternoon."
   ],
   [
    "S",
    "calm",
    "Two. The small one just popped."
   ],
   [
    "Q",
    "laugh",
    "Ha! Caught you watching 'em too, {S}! Don't pretend you're above cup bubbles."
   ]
  ],
  "context": "craft-wait",
  "speakers": [
   "Q",
   "S"
  ],
  "gate": null
 },
 {
  "id": "T74",
  "lines": [
   [
    "Q",
    "tired",
    "Ow, I've got a crick in my neck from staring at that bench so long."
   ],
   [
    "A",
    "angry",
    "Then look somewhere else. Nobody chained your chin to the counter."
   ],
   [
    "Q",
    "laugh",
    "True, I could stare at your sunny face instead. That'll cure any stiff neck!"
   ],
   [
    "A",
    "tired",
    "Keep looking at the counter."
   ]
  ],
  "context": "craft-wait",
  "speakers": [
   "Q",
   "A"
  ],
  "gate": null
 },
 {
  "id": "T75",
  "lines": [
   [
    "S",
    "thinking",
    "They stopped to talk to another customer. Our piece is still on the rack."
   ],
   [
    "A",
    "angry",
    "I don't mind waiting on craft. I mind waiting on gossip."
   ],
   [
    "S",
    "calm",
    "He is pointing at a cracked haft. Likely another rush job."
   ],
   [
    "A",
    "tired",
    "Great. Five more minutes of staring at sawdust."
   ]
  ],
  "context": "craft-wait",
  "speakers": [
   "S",
   "A"
  ],
  "gate": null
 }
];
const seenKey=id=>"batch13-"+id;
function install(S,R,H,M){const seq=S.rpg.s6.sequential;
function gate(t){return !t.gate;} // observation prerequisites are not simulated by this build
seq.add(TALKS,seenKey,gate);return {gate};}
if(typeof module!=="undefined"&&module.exports)module.exports={TALKS,seenKey,install};
if(root.SOTA&&root.SOTA.rpg&&root.SOTA.rpg.s6)install(root.SOTA,root.RPG,root.S6H,root.MAZE);
})(typeof window!=="undefined"?window:globalThis);
