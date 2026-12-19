/* Checked sequential batch 4; register only, sharing the earlier lifecycle slots. */
(function(root){"use strict";
const TALKS=[
 {
  "id": "C19",
  "context": "camp",
  "speakers": [
   "Q",
   "S"
  ],
  "gate": null,
  "lines": [
   [
    "Q",
    "laugh",
    "My boots won't shut up. Every step is squelch, squelch. Very chatty today."
   ],
   [
    "S",
    "calm",
    "Set them by the stones to dry. Damp leather pulls heat out of your feet."
   ],
   [
    "Q",
    "tired",
    "Fine, fine. Guess they won't cheer up just because I asked nicely."
   ]
  ]
 },
 {
  "id": "C20",
  "context": "camp",
  "speakers": [
   "Q",
   "A"
  ],
  "gate": null,
  "lines": [
   [
    "Q",
    "happy",
    "Oops—didn't mean to hum. The tune just sneaked out on its own."
   ],
   [
    "A",
    "angry",
    "Even your quiet leaks. That noise is as empty as your head."
   ],
   [
    "Q",
    "angry",
    "It's three notes under my breath, {A}. Didn't realize quiet had a guard."
   ],
   [
    "A",
    "tired",
    "Keep it bottled. I sat down for rest, not a recital."
   ]
  ]
 },
 {
  "id": "C21",
  "context": "camp",
  "speakers": [
   "S",
   "A"
  ],
  "gate": null,
  "lines": [
   [
    "S",
    "thinking",
    "Bank the coals. Left open, we burn through the last dry wood by midnight."
   ],
   [
    "A",
    "angry",
    "Bank them yourself. I don't need a lesson on tending a fire."
   ],
   [
    "S",
    "calm",
    "Your boot is six inches from the spade. Mine is not."
   ],
   [
    "A",
    "tired",
    "Spare me the geometry. Hand me the ash scoop."
   ]
  ]
 },
 {
  "id": "C22",
  "context": "camp",
  "speakers": [
   "Q",
   "S"
  ],
  "gate": null,
  "lines": [
   [
    "Q",
    "shock",
    "Ow—there's a pebble in my boot! One tiny rock, and now it owns my whole foot."
   ],
   [
    "S",
    "tired",
    "Shake it out now. Leave it in and you will limp by the third turn."
   ],
   [
    "Q",
    "happy",
    "Already on it! Didn't realize the little pest had ambitions."
   ],
   [
    "S",
    "calm",
    "Check the lining too before you lace up."
   ]
  ]
 },
 {
  "id": "C23",
  "context": "camp",
  "speakers": [
   "Q",
   "A"
  ],
  "gate": null,
  "lines": [
   [
    "Q",
    "thinking",
    "Tell me one story, {A}. Just once. Doesn't even have to be long."
   ],
   [
    "A",
    "angry",
    "I'm not a bard. I don't talk so you have something to clap at."
   ],
   [
    "Q",
    "sad",
    "Wasn't asking for a show. Just wanted to hear your voice when you're not mad."
   ],
   [
    "A",
    "calm",
    "Sit with the quiet. Nothing I have is meant for you."
   ]
  ]
 },
 {
  "id": "C24",
  "context": "camp",
  "speakers": [
   "Q",
   "S"
  ],
  "gate": null,
  "lines": [
   [
    "Q",
    "thinking",
    "Look at this flask. It's more air than water now. Very spacious."
   ],
   [
    "S",
    "calm",
    "Stop shaking it and cap it. What is left has to cover the next hall."
   ],
   [
    "Q",
    "sad",
    "Right. Good thing I didn't take that heroic extra gulp."
   ]
  ]
 },
 {
  "id": "A19",
  "context": "after-fight",
  "speakers": [
   "S",
   "Q"
  ],
  "gate": null,
  "lines": [
   [
    "S",
    "thinking",
    "Stop shaking your head. That ringing is just pressure from the clash."
   ],
   [
    "Q",
    "shock",
    "Oh! Good—I thought my ears had started their own little beehive."
   ],
   [
    "S",
    "tired",
    "Give it a minute to clear. Joking at it will not quiet the echo."
   ],
   [
    "Q",
    "laugh",
    "Hey, my bees like a good audience! Okay, okay—waiting."
   ]
  ]
 },
 {
  "id": "A20",
  "context": "after-fight",
  "speakers": [
   "Q",
   "A"
  ],
  "gate": null,
  "lines": [
   [
    "Q",
    "scared",
    "Look at my hands. They're still dancing. Nobody even asked them to."
   ],
   [
    "A",
    "angry",
    "Shaking already. One rough bout and you come apart at the wrists."
   ],
   [
    "Q",
    "angry",
    "I didn't drop a thing, {A}. Shaking hands still landed every hit."
   ],
   [
    "A",
    "calm",
    "Steady them before you fumble the next simple move."
   ]
  ]
 },
 {
  "id": "A21",
  "context": "after-fight",
  "speakers": [
   "S",
   "A"
  ],
  "gate": null,
  "lines": [
   [
    "S",
    "thinking",
    "That dropped faster than expected. Its guard broke early."
   ],
   [
    "A",
    "angry",
    "Too fast. I still had swing left in me when it hit the stone."
   ],
   [
    "S",
    "calm",
    "Dead is dead. Save the extra swing for whatever waits past the door."
   ],
   [
    "A",
    "tired",
    "Left me with heat and nowhere to put it. Sits wrong."
   ]
  ]
 },
 {
  "id": "A22",
  "context": "after-fight",
  "speakers": [
   "Q",
   "S"
  ],
  "gate": null,
  "lines": [
   [
    "Q",
    "shock",
    "Well! My sleeve has a brand-new window. Don't remember ordering that."
   ],
   [
    "S",
    "calm",
    "Stitch it at the next stop, or the whole cuff will tear off on a catch."
   ],
   [
    "Q",
    "happy",
    "Got it—I won't admire the breeze. Needle and thread at camp."
   ]
  ]
 },
 {
  "id": "A23",
  "context": "after-fight",
  "speakers": [
   "Q",
   "A"
  ],
  "gate": null,
  "lines": [
   [
    "Q",
    "laugh",
    "Ugh, dust in my hair. I must look like I lost a fight with the floor."
   ],
   [
    "A",
    "angry",
    "You fuss over dirt on your head and miss everything that mattered."
   ],
   [
    "Q",
    "angry",
    "I can brush off dust and still remember what tried to bite us—I'm not blind."
   ],
   [
    "A",
    "tired",
    "Quit preening. Dirt's the only trophy you picked up."
   ]
  ]
 },
 {
  "id": "A24",
  "context": "after-fight",
  "speakers": [
   "S",
   "A"
  ],
  "gate": null,
  "lines": [
   [
    "S",
    "tired",
    "Cover your mouth a moment. The dust cloud is still hanging thick."
   ],
   [
    "A",
    "angry",
    "I can see the haze. Don't need you calling the weather."
   ],
   [
    "S",
    "calm",
    "Suit yourself. Coughing down here carries two rooms over."
   ],
   [
    "A",
    "thinking",
    "Point taken. Let it settle."
   ]
  ]
 },
 {
  "id": "T16",
  "context": "tavern",
  "speakers": [
   "Q",
   "S"
  ],
  "gate": null,
  "lines": [
   [
    "Q",
    "laugh",
    "This table has opinions. Every time I set my cup down, it goes walking."
   ],
   [
    "S",
    "calm",
    "Short front leg. Put your cup toward the center before it spills."
   ],
   [
    "Q",
    "happy",
    "Aha! So the cup isn't haunted—the carpenter just got bored."
   ],
   [
    "S",
    "happy",
    "Likely. Keep it off the edge."
   ]
  ]
 },
 {
  "id": "T17",
  "context": "tavern",
  "speakers": [
   "Q",
   "A"
  ],
  "gate": null,
  "lines": [
   [
    "Q",
    "happy",
    "The room already had a beat. My fingers just joined in. They do that."
   ],
   [
    "A",
    "angry",
    "Tapping like a child. Can't hear a sound without adding a worse one."
   ],
   [
    "Q",
    "angry",
    "Hate the tapping if you want, {A}. Just don't talk down to me."
   ],
   [
    "A",
    "tired",
    "Keep your knuckles still. This place is loud enough."
   ]
  ]
 },
 {
  "id": "T18",
  "context": "tavern",
  "speakers": [
   "S",
   "A"
  ],
  "gate": null,
  "lines": [
   [
    "S",
    "thinking",
    "That price board is steep for what it buys. We can do better later."
   ],
   [
    "A",
    "angry",
    "Stop reading the wall at me. I didn't ask you to count my coin."
   ],
   [
    "S",
    "calm",
    "I am counting ours. Overpaying here leaves us short deeper in."
   ],
   [
    "A",
    "tired",
    "Keep the ledger to yourself. I can hate a price without your math."
   ]
  ]
 },
 {
  "id": "T19",
  "context": "craft-wait",
  "speakers": [
   "Q",
   "S"
  ],
  "gate": null,
  "lines": [
   [
    "Q",
    "tired",
    "Tip any farther and this bench catches my chin. I'm halfway asleep."
   ],
   [
    "S",
    "calm",
    "Do not slump on the table. You will only wake up with a stiff neck."
   ],
   [
    "Q",
    "happy",
    "Tell that to my eyelids, {S}. They're already voting for a nap."
   ]
  ]
 },
 {
  "id": "T20",
  "context": "craft-wait",
  "speakers": [
   "Q",
   "A"
  ],
  "gate": null,
  "lines": [
   [
    "Q",
    "laugh",
    "Closest cup to that stain wins. Watch out—it's a very serious contest."
   ],
   [
    "A",
    "angry",
    "A kid's game. You invent nonsense because you can't sit still."
   ],
   [
    "Q",
    "happy",
    "Beats staring at the wall! Come on, you're losing by two inches."
   ],
   [
    "A",
    "tired",
    "Play by yourself. I've already seen more of this than I wanted."
   ]
  ]
 },
 {
  "id": "T21",
  "context": "craft-wait",
  "speakers": [
   "S",
   "A"
  ],
  "gate": null,
  "lines": [
   [
    "S",
    "thinking",
    "The hearth heat is still high. They are not near the cooling step yet."
   ],
   [
    "A",
    "angry",
    "I can feel the sweat on my neck. Don't remind me we're stuck beside it."
   ],
   [
    "S",
    "calm",
    "Watch the tongs, not the door. It will go faster if you stop pacing."
   ],
   [
    "A",
    "tired",
    "Easy for you to say. I'm done baking on this bench."
   ]
  ]
 }
];
const seenKey=id=>"batch4-"+id;
function install(S,R,H,M){
 const seq=S.rpg.s6.sequential;
 function gate(t,s,l){switch(t.gate){
  // No existing damp-boots/hems, boot-grit, or sticky/wobbly-table observation.
  // Inventory tracks whole supplies, not flask levels: do not invent a low threshold
  // or reuse the earlier drink/ration/food gates.
  case "damp-boots":case "boot-grit":case "low-supply":case "table":return false;
  // shopList renders prices without buying, but dispatches no sequential hook.
  // Tavern-open runs before that listing; H.shop observes payment only. Neither
  // always-available price data nor payment is a listed-price scene observation.
  case "listed-price":return false;
  default:return true;
 }}
 seq.add(TALKS,seenKey,gate);
 return {gate};
}
if(typeof module!=="undefined"&&module.exports)module.exports={TALKS,seenKey,install};
if(root.SOTA&&root.SOTA.rpg&&root.SOTA.rpg.s6)install(root.SOTA,root.RPG,root.S6H,root.MAZE);
})(typeof window!=="undefined"?window:globalThis);
