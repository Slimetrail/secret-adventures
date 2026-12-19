/* Checked sequential batch 3; register only, sharing the earlier lifecycle slots. */
(function(root){"use strict";
const TALKS=[
 {
  "id": "C13",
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
    "Ow! My legs forgot how to be legs. They just sat here and turned to boards."
   ],
   [
    "S",
    "calm",
    "You sat without moving for an hour. Stiff joints are the obvious result."
   ],
   [
    "Q",
    "laugh",
    "That's rude of sitting, honestly. We were getting along great until now."
   ]
  ]
 },
 {
  "id": "C14",
  "context": "camp",
  "speakers": [
   "Q",
   "A"
  ],
  "gate": null,
  "lines": [
   [
    "Q",
    "tired",
    "There's a lump under my bedroll. A rock, or my elbow. I keep losing track."
   ],
   [
    "A",
    "angry",
    "Stop thrashing. You make more racket lying down than walking."
   ],
   [
    "Q",
    "angry",
    "I'm trying to sleep! This stone floor keeps poking back."
   ],
   [
    "A",
    "calm",
    "The floor isn't moving. You are. Lie still."
   ]
  ]
 },
 {
  "id": "C15",
  "context": "camp",
  "speakers": [
   "S",
   "A"
  ],
  "gate": null,
  "lines": [
   [
    "S",
    "calm",
    "Fasten your pack straps. Loose kit scatters the moment we move."
   ],
   [
    "A",
    "angry",
    "I know how a buckle works. Spare me the lesson."
   ],
   [
    "S",
    "thinking",
    "Your flasks are already tilting out the side. Look down."
   ],
   [
    "A",
    "tired",
    "I'll shove them back. Stop narrating every tilt."
   ]
  ]
 },
 {
  "id": "C16",
  "context": "camp",
  "speakers": [
   "S",
   "Q"
  ],
  "gate": null,
  "lines": [
   [
    "S",
    "calm",
    "The stop is over. Sitting longer will not buy any more rest."
   ],
   [
    "Q",
    "tired",
    "It might! My head's still in the bedroll. My boots haven't caught up."
   ],
   [
    "S",
    "thinking",
    "You are already awake. Standing up is the only useful step left."
   ],
   [
    "Q",
    "sad",
    "Useful. Cold. Mean. I'm up—just don't expect me to smile yet."
   ]
  ]
 },
 {
  "id": "C17",
  "context": "camp",
  "speakers": [
   "Q",
   "A"
  ],
  "gate": "rations",
  "lines": [
   [
    "Q",
    "happy",
    "Here. Dry rations. Nothing fancy, but they're yours if you want them."
   ],
   [
    "A",
    "angry",
    "Charity? As if handing me hardtack makes you useful."
   ],
   [
    "Q",
    "shock",
    "It's dinner, {A}! You don't have to turn a cracker into a brawl."
   ],
   [
    "A",
    "tired",
    "Keep the pity. I'll eat when I'm hungry."
   ]
  ]
 },
 {
  "id": "C18",
  "context": "camp",
  "speakers": [
   "Q",
   "S"
  ],
  "gate": null,
  "lines": [
   [
    "Q",
    "scared",
    "That draft keeps finding the back of my neck. It's very committed."
   ],
   [
    "S",
    "thinking",
    "It will pull the fire sideways and drop the heat before dawn."
   ],
   [
    "Q",
    "tired",
    "Great. I was hoping you'd say it was just being dramatic."
   ]
  ]
 },
 {
  "id": "A13",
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
    "Look at that—even my knuckles came out wearing the floor. It's everywhere."
   ],
   [
    "S",
    "calm",
    "Wipe the grit off before you touch your gear. It works into the seams."
   ],
   [
    "Q",
    "tired",
    "Ugh—so it's ugly and it's going to stick. Lovely."
   ]
  ]
 },
 {
  "id": "A14",
  "context": "after-fight",
  "speakers": [
   "Q",
   "A"
  ],
  "gate": null,
  "lines": [
   [
    "Q",
    "happy",
    "You held your ground when it slammed back. That was solid."
   ],
   [
    "A",
    "angry",
    "Save the applause. You cheer the flashy bits and miss the rest."
   ],
   [
    "Q",
    "angry",
    "I watched you take the hit, {A}. Giving credit doesn't make me blind."
   ],
   [
    "A",
    "calm",
    "Keep your credit. I didn't brace so you could clap."
   ]
  ]
 },
 {
  "id": "A15",
  "context": "after-fight",
  "speakers": [
   "S",
   "A"
  ],
  "gate": null,
  "lines": [
   [
    "S",
    "calm",
    "We gave up a pace of ground. The rush forced it."
   ],
   [
    "A",
    "angry",
    "I hate giving ground. We shouldn't have budged an inch."
   ],
   [
    "S",
    "thinking",
    "One step back kept the line intact. Standing flat meant getting bowled over."
   ],
   [
    "A",
    "sad",
    "We bought footing with ground. That trade still sits sour."
   ]
  ]
 },
 {
  "id": "A16",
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
    "Of course I dropped it right in the middle of the mess. Very helpful."
   ],
   [
    "S",
    "tired",
    "Pick it up now. Leaving kit on the floor wastes the whole breather."
   ],
   [
    "Q",
    "happy",
    "Got it, got it! Can't let it sulk on the flagstones without me."
   ],
   [
    "S",
    "calm",
    "Check the clasp while you are down there."
   ]
  ]
 },
 {
  "id": "A17",
  "context": "after-fight",
  "speakers": [
   "Q",
   "A"
  ],
  "gate": null,
  "lines": [
   [
    "Q",
    "tired",
    "I'm sitting. Right here. The floor is close enough."
   ],
   [
    "A",
    "angry",
    "Dropping already? Couldn't even keep your knees locked past the last blow."
   ],
   [
    "Q",
    "angry",
    "The fight's over! Taking a breath isn't falling apart."
   ],
   [
    "A",
    "calm",
    "Close enough. Stand up before it becomes a habit."
   ]
  ]
 },
 {
  "id": "A18",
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
    "There is a nick near the tip of your blade. Still usable."
   ],
   [
    "A",
    "angry",
    "Quit hovering over my steel. I don't need a report on every scratch."
   ],
   [
    "S",
    "calm",
    "An ignored nick splits on the next hard parry. That is why I spoke."
   ],
   [
    "A",
    "tired",
    "Heard you. Still cuts. Leave it."
   ]
  ]
 },
 {
  "id": "T10",
  "context": "tavern",
  "speakers": [
   "Q",
   "S"
  ],
  "gate": null,
  "lines": [
   [
    "Q",
    "happy",
    "Oh! The air in here actually likes people. My fingers just noticed."
   ],
   [
    "S",
    "calm",
    "Keep them near the cup. You lost more heat on the walk than you admit."
   ],
   [
    "Q",
    "laugh",
    "Hey, I admit everything! Mostly that I missed having feeling in my thumbs."
   ],
   [
    "S",
    "happy",
    "A rare admission. Hold onto the warmth while we have it."
   ]
  ]
 },
 {
  "id": "T11",
  "context": "tavern",
  "speakers": [
   "Q",
   "A"
  ],
  "gate": null,
  "lines": [
   [
    "Q",
    "laugh",
    "Hi—oh, not to you. I waved at the room. I'm pretty sure it waved back."
   ],
   [
    "A",
    "angry",
    "Grin at strangers and see what it buys you. Easy marks smile first."
   ],
   [
    "Q",
    "shock",
    "It's a wave, {A}! I can be friendly without handing over my purse."
   ],
   [
    "A",
    "tired",
    "Keep your hands down. Friendliness reads like an invitation."
   ]
  ]
 },
 {
  "id": "T12",
  "context": "tavern",
  "speakers": [
   "S",
   "A"
  ],
  "gate": "restock",
  "lines": [
   [
    "S",
    "thinking",
    "Our packs are light. This counter still has stock we can replace."
   ],
   [
    "A",
    "angry",
    "So I stand around while you shop? Keep the errand quick."
   ],
   [
    "S",
    "calm",
    "Skipping the counter now means running dry two halls from here."
   ],
   [
    "A",
    "tired",
    "Buy what we need. Spare me the inventory."
   ]
  ]
 },
 {
  "id": "T13",
  "context": "craft-wait",
  "speakers": [
   "Q",
   "S"
  ],
  "gate": null,
  "lines": [
   [
    "Q",
    "thinking",
    "I'm tracing the table grain into tiny roads. Gives my hands a job."
   ],
   [
    "S",
    "tired",
    "Your roads will not move the craft along any faster, {Q}."
   ],
   [
    "Q",
    "happy",
    "I know! They're just so I don't start counting your blinks instead."
   ]
  ]
 },
 {
  "id": "T14",
  "context": "craft-wait",
  "speakers": [
   "Q",
   "A"
  ],
  "gate": null,
  "lines": [
   [
    "Q",
    "happy",
    "That has to be almost done. Can't have much left now."
   ],
   [
    "A",
    "angry",
    "You've never guessed a clock right in your life. Saying so won't finish it."
   ],
   [
    "Q",
    "angry",
    "I said it looked close! Doesn't take a scholar to see the last seam."
   ],
   [
    "A",
    "tired",
    "Looks the same as ten minutes ago. Keep your guesses."
   ]
  ]
 },
 {
  "id": "T15",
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
    "The hammering has not slowed. They are nowhere near the finish."
   ],
   [
    "A",
    "angry",
    "I have ears. I don't need you announcing the racket."
   ],
   [
    "S",
    "calm",
    "Listen for the pitch to drop. That is when the work actually ends."
   ],
   [
    "A",
    "tired",
    "You listen for it. I'm done tracking every clang."
   ]
  ]
 }
];
const seenKey=id=>"batch3-"+id;
function install(S,R,H,M){
 const seq=S.rpg.s6.sequential;
 function gate(t,s,l){switch(t.gate){
  case "rations":return l.party.some(c=>(c.bag||[]).includes("ration"));
  // No existing sitting-stiffness, camp morning, weather, or indoor warmth
  // observation exists. Darkness, tent wear, music and invented flags are not substitutes.
  case "stiffness":case "morning":case "weather":case "indoor-warmth":return false;
  case "restock":{
   const p=S.state&&S.state(),i=p&&M?M.taverns.findIndex(c=>c[0]===p.x&&c[1]===p.y):-1;
   if(i<0||!S.rpg.s5||!S.rpg.s5.shopCounts)return false;
   // Same per-tavern remaining consumable/ingredient stock used by the shop.
   // shopCounts initializes its existing base counts; no gold/payment requirement.
   const q=S.rpg.s5.shopCounts(i);
   return Object.keys(q).some(id=>R.ITEMS[id]&&q[id]>0);
  }
  default:return true;
 }}
 seq.add(TALKS,seenKey,gate);
 return {gate};
}
if(typeof module!=="undefined"&&module.exports)module.exports={TALKS,seenKey,install};
if(root.SOTA&&root.SOTA.rpg&&root.SOTA.rpg.s6)install(root.SOTA,root.RPG,root.S6H,root.MAZE);
})(typeof window!=="undefined"?window:globalThis);
