/* Checked sequential batch 7; register only, sharing the earlier lifecycle slots. */
(function(root){"use strict";
const TALKS=[
 {
  "id": "C37",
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
    "Hey! The fire just spat at my sleeve! That thing's got opinions!"
   ],
   [
    "S",
    "calm",
    "Pull your blanket back. Pine knots pop, and wool catches fast."
   ],
   [
    "Q",
    "laugh",
    "Got it—I'm scooting back before I turn into a campfire snack."
   ]
  ]
 },
 {
  "id": "C38",
  "context": "camp",
  "speakers": [
   "Q",
   "A"
  ],
  "gate": null,
  "lines": [
   [
    "Q",
    "sad",
    "Aww, my tin's gone lukewarm. It was piping hot two minutes ago."
   ],
   [
    "A",
    "angry",
    "Fussing over a cool cup like it betrayed you."
   ],
   [
    "Q",
    "happy",
    "Cold broth's a tragedy, {A}! Don't pretend you like it chilly."
   ],
   [
    "A",
    "calm",
    "Drink it and stop whining."
   ]
  ]
 },
 {
  "id": "C39",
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
    "That lantern wick is set too high. We are burning oil for nothing."
   ],
   [
    "A",
    "angry",
    "Quit rationing the light over my shoulder."
   ],
   [
    "S",
    "calm",
    "You are welcome to walk the next hall in the dark if you prefer."
   ],
   [
    "A",
    "tired",
    "Turn it down yourself and leave me be."
   ]
  ]
 },
 {
  "id": "C40",
  "context": "camp",
  "speakers": [
   "S",
   "Q"
  ],
  "gate": null,
  "lines": [
   [
    "S",
    "thinking",
    "Night bird past the tree line. Same two-note call."
   ],
   [
    "Q",
    "happy",
    "Ooh, maybe it's the round fluffy kind that asks the same question all night!"
   ],
   [
    "S",
    "calm",
    "It is a bird, {Q}. It is not asking you anything."
   ],
   [
    "Q",
    "laugh",
    "Still gonna answer it. Hoo-hoo! See? We're friends now."
   ]
  ]
 },
 {
  "id": "C41",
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
    "Ugh, this cork's stuck tight! Come on, twist, you stubborn little thing."
   ],
   [
    "A",
    "angry",
    "Can't even open your own waterskin. Pathetic."
   ],
   [
    "Q",
    "happy",
    "Bet you can't pop it one-handed either, {A}! Go on, prove me wrong."
   ],
   [
    "A",
    "calm",
    "Hand it over before you snap the neck."
   ]
  ]
 },
 {
  "id": "C42",
  "context": "camp",
  "speakers": [
   "Q",
   "S"
  ],
  "gate": null,
  "lines": [
   [
    "Q",
    "happy",
    "Listen—the pot lid's chattering! Sounds like it's gossiping about us."
   ],
   [
    "S",
    "calm",
    "It is boiling over. Lift it before we lose half the stew."
   ],
   [
    "Q",
    "shock",
    "Oh! Good catch! Didn't mean to let dinner walk out on us."
   ]
  ]
 },
 {
  "id": "A37",
  "context": "after-fight",
  "speakers": [
   "Q",
   "S"
  ],
  "gate": null,
  "lines": [
   [
    "Q",
    "tired",
    "Whoa... my legs've turned into two heavy logs. Talk about late notice."
   ],
   [
    "S",
    "calm",
    "You sprinted half the room. Sit for thirty seconds before you buckle."
   ],
   [
    "Q",
    "laugh",
    "Hey, I don't buckle! I dramatically recline!"
   ]
  ]
 },
 {
  "id": "A38",
  "context": "after-fight",
  "speakers": [
   "Q",
   "A"
  ],
  "gate": null,
  "lines": [
   [
    "Q",
    "shock",
    "Look at that bruise—didn't even show up till just now!"
   ],
   [
    "A",
    "angry",
    "Counting every mark like a fragile kid keeping score."
   ],
   [
    "Q",
    "happy",
    "It's shaped like a turnip, {A}! You'd show it off too if yours had art."
   ],
   [
    "A",
    "tired",
    "Put your sleeve down."
   ]
  ]
 },
 {
  "id": "A39",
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
    "We finished forty paces past where we started. That thing pushed us back."
   ],
   [
    "A",
    "angry",
    "Don't map my footing back to me. I know where I stood."
   ],
   [
    "S",
    "calm",
    "Good. Next time hold the door so we do not give up the whole hall."
   ],
   [
    "A",
    "calm",
    "Next time it won't get past my shield."
   ]
  ]
 },
 {
  "id": "A40",
  "context": "after-fight",
  "speakers": [
   "Q",
   "S"
  ],
  "gate": null,
  "lines": [
   [
    "Q",
    "scared",
    "My heart's still hammering like it didn't hear we won."
   ],
   [
    "S",
    "calm",
    "Breathe out slow. The room is clear."
   ],
   [
    "Q",
    "tired",
    "Easy for you to say—your pulse probably runs on a pocket watch."
   ],
   [
    "S",
    "thinking",
    "It runs fast enough. I simply do not announce it."
   ]
  ]
 },
 {
  "id": "A41",
  "context": "after-fight",
  "speakers": [
   "Q",
   "S",
   "A"
  ],
  "gate": null,
  "lines": [
   [
    "Q",
    "shock",
    "Ow—I bit the inside of my cheek! My own mouth jumped me!"
   ],
   [
    "A",
    "angry",
    "Even your teeth can't find the right target."
   ],
   [
    "Q",
    "angry",
    "Hey, I took a shoulder to the jaw! Let's see your teeth stay polite!"
   ],
   [
    "S",
    "calm",
    "She took that blow so it missed your flank, {A}, so leave her cheek alone."
   ]
  ]
 },
 {
  "id": "A42",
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
    "That crate tipped into the doorway. Someone will catch a shin on it."
   ],
   [
    "A",
    "angry",
    "Stop handing out chores after a fight, {S}."
   ],
   [
    "S",
    "calm",
    "Leave it there if you like. I am only betting on who swears first."
   ],
   [
    "A",
    "tired",
    "Move it yourself if it offends you."
   ]
  ]
 },
 {
  "id": "T34",
  "context": "tavern",
  "speakers": [
   "Q",
   "S"
  ],
  "gate": null,
  "lines": [
   [
    "Q",
    "shock",
    "Whoa, the table jumped! Somebody's taking that corner way too wide."
   ],
   [
    "S",
    "calm",
    "Move your mug inward. The aisle is narrow and nobody here watches their elbows."
   ],
   [
    "Q",
    "happy",
    "Safe and sound! Nobody's spilling my drink on my watch."
   ],
   [
    "S",
    "tired",
    "You knocked it over yourself ten minutes ago."
   ]
  ]
 },
 {
  "id": "T35",
  "context": "tavern",
  "speakers": [
   "Q",
   "A"
  ],
  "gate": null,
  "lines": [
   [
    "Q",
    "shock",
    "Whoa—this mug's heavier than it looked! Almost dropped it on my lap."
   ],
   [
    "A",
    "angry",
    "Complaining about the weight of a cup now."
   ],
   [
    "Q",
    "laugh",
    "It's practically a brick with a handle! Good arm workout though."
   ],
   [
    "A",
    "calm",
    "Use both hands and quit talking."
   ]
  ]
 },
 {
  "id": "T36",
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
    "The candle is leaning. Wax will hit your sleeve in half a minute."
   ],
   [
    "A",
    "angry",
    "Let it drip. A candle doesn't need a warden."
   ],
   [
    "S",
    "calm",
    "Suit yourself. Scraping tallow off leather takes longer than moving an elbow."
   ],
   [
    "A",
    "tired",
    "Fine. Moved. Drop it."
   ]
  ]
 },
 {
  "id": "T37",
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
    "I'm counting my breaths to pass the time. Twelve... thirteen..."
   ],
   [
    "S",
    "tired",
    "Counting them out loud passes the time slower for everyone else."
   ],
   [
    "Q",
    "happy",
    "Fourteen! Come on, {S}, bet you don't even know what number you're on."
   ]
  ]
 },
 {
  "id": "T38",
  "context": "craft-wait",
  "speakers": [
   "Q",
   "A"
  ],
  "gate": null,
  "lines": [
   [
    "Q",
    "shock",
    "Ow—my foot fell asleep! It's all pins and needles now!"
   ],
   [
    "A",
    "angry",
    "Can't even survive sitting on a bench without falling apart."
   ],
   [
    "Q",
    "laugh",
    "Says the guy who hasn't uncrossed his arms since noon!"
   ],
   [
    "A",
    "calm",
    "Sit on the pins and keep quiet."
   ]
  ]
 },
 {
  "id": "T39",
  "context": "craft-wait",
  "speakers": [
   "S",
   "A"
  ],
  "gate": null,
  "lines": [
   [
    "S",
    "calm",
    "Still no wave from the bench. They are taking their time."
   ],
   [
    "A",
    "angry",
    "Talking about a missing wave won't make 'em move faster."
   ],
   [
    "S",
    "thinking",
    "Neither will glaring at their backs, yet you have not stopped."
   ],
   [
    "A",
    "tired",
    "Just sit still, {S}."
   ]
  ]
 }
];
const seenKey=id=>"batch7-"+id;
function install(S,R,H,M){
 const seq=S.rpg.s6.sequential;
 function gate(t,s,l){switch(t.gate){
  // These scene observations do not exist; retain the lines without inventing flags.
  case "fire-sparks":case "lantern-high":case "night-sound":case "stuck-stopper":
  case "lid-rattle":case "knocked-crate":case "table-bumped":case "candle-drip":return false;
  default:return true;
 }}
 seq.add(TALKS,seenKey,gate);
 return {gate};
}
if(typeof module!=="undefined"&&module.exports)module.exports={TALKS,seenKey,install};
if(root.SOTA&&root.SOTA.rpg&&root.SOTA.rpg.s6)install(root.SOTA,root.RPG,root.S6H,root.MAZE);
})(typeof window!=="undefined"?window:globalThis);
