/* Checked sequential batch 9; register only, sharing the earlier lifecycle slots. */
(function(root){"use strict";
const TALKS=[
 {
  "id": "C49",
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
    "Hey! That branch drip picked me! Same spot on my shoulder three times!"
   ],
   [
    "S",
    "calm",
    "Shift six inches left, {Q}. Water always gathers on the lowest twig."
   ],
   [
    "Q",
    "laugh",
    "Done! Ha—missed me! Take that, tree!"
   ]
  ]
 },
 {
  "id": "C50",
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
    "Bootlace came undone again. I'd better tie it before I faceplant."
   ],
   [
    "A",
    "angry",
    "Any fool can tie a knot that holds past dusk."
   ],
   [
    "Q",
    "happy",
    "It's a slippery lace, {A}! I'll double-knot it so you don't lose sleep."
   ],
   [
    "A",
    "calm",
    "Tie it tight and drop it."
   ]
  ]
 },
 {
  "id": "C51",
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
    "A stone rolled out of the fire ring. Sparks will jump the gap."
   ],
   [
    "A",
    "angry",
    "Put it back yourself. I'm not your errand boy."
   ],
   [
    "S",
    "calm",
    "Your bedroll sits directly across from that gap, {A}."
   ],
   [
    "A",
    "tired",
    "Fine. Kicked it back. Quit hovering."
   ]
  ]
 },
 {
  "id": "C52",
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
    "Dusk gnats are swarming your face, {Q}."
   ],
   [
    "Q",
    "shock",
    "Ack—shoo! Back off, tiny fan club! I didn't sign up for this!"
   ],
   [
    "S",
    "tired",
    "Flailing only pulls them back into the warm air around you. Step into the smoke."
   ],
   [
    "Q",
    "tired",
    "Smoke in my eyes or bugs in my nose... camping's glamorous."
   ]
  ]
 },
 {
  "id": "C53",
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
    "Loose thread on my cuff keeps snagging my fingers. Come here, you..."
   ],
   [
    "A",
    "angry",
    "Quit picking at string. You're going to unravel the whole sleeve."
   ],
   [
    "Q",
    "happy",
    "I'm snapping it clean, watch—there! Problem solved!"
   ],
   [
    "A",
    "tired",
    "Took you long enough."
   ]
  ]
 },
 {
  "id": "C54",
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
    "Listen to that log hissing at us! It really doesn't want to burn."
   ],
   [
    "S",
    "thinking",
    "Green wood. Half the fire's heat is going straight into steam."
   ],
   [
    "Q",
    "laugh",
    "No wonder it sounds so grumpy—I'd hiss too if I were soaking wet!"
   ]
  ]
 },
 {
  "id": "A49",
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
    "Ow... my shoulder decided it lives up by my ear now. Won't come down."
   ],
   [
    "S",
    "calm",
    "Drop your arm and roll it backward once. Holding a guard locks the joint."
   ],
   [
    "Q",
    "happy",
    "Ooh, that popped! Weirdly satisfying. Still sore though, can't lie."
   ]
  ]
 },
 {
  "id": "A50",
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
    "Wait—a button just popped off my coat! Survived the fight and quit after!"
   ],
   [
    "A",
    "angry",
    "A brawl ends and you're fussing over a button."
   ],
   [
    "Q",
    "happy",
    "Hey, I'm pocketing it so I can sew it back! Buttons aren't free down here!"
   ],
   [
    "A",
    "tired",
    "Pocket it and keep moving."
   ]
  ]
 },
 {
  "id": "A51",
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
    "That lantern got knocked crooked in the fight. If it tips further, it goes out."
   ],
   [
    "A",
    "angry",
    "I just cleared the room, {S}. I'm not straightening furniture."
   ],
   [
    "S",
    "calm",
    "If the glass cracks, we walk out blind. Right it."
   ],
   [
    "A",
    "tired",
    "Done. Now let's leave."
   ]
  ]
 },
 {
  "id": "A52",
  "context": "after-fight",
  "speakers": [
   "Q",
   "S"
  ],
  "gate": null,
  "lines": [
   [
    "Q",
    "laugh",
    "Look at my shoulders—I'm covered in plaster! The wall wanted to come with us."
   ],
   [
    "S",
    "calm",
    "Brush them off before they work inside your collar. Plaster chafes."
   ],
   [
    "Q",
    "happy",
    "Better dusty than cut, right? I'll take a free powdering any day."
   ],
   [
    "S",
    "thinking",
    "Only if you shake it off away from my notes."
   ]
  ]
 },
 {
  "id": "A53",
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
    "Ugh, my throat feels scraped raw. Guess I yelled louder than I thought."
   ],
   [
    "A",
    "angry",
    "Every little scrape needs an audience with you."
   ],
   [
    "Q",
    "angry",
    "I was calling out the flanker behind you, {A}! You're welcome!"
   ],
   [
    "A",
    "calm",
    "Drink some water and save your voice."
   ]
  ]
 },
 {
  "id": "A54",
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
    "The air in here feels thick after all that noise. My ears are still ringing."
   ],
   [
    "A",
    "angry",
    "We just killed the thing. Quit dissecting the air."
   ],
   [
    "S",
    "calm",
    "I am noting that the next hall will sound quieter than it is. Watch the corners."
   ],
   [
    "A",
    "calm",
    "Fair enough. Keep your eyes up."
   ]
  ]
 },
 {
  "id": "T46",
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
    "Hey, they wiped right around our cups! Mine nearly skidded off the table!"
   ],
   [
    "S",
    "tired",
    "All that rag did was smear cold water under the mugs."
   ],
   [
    "Q",
    "laugh",
    "Look, mine's skating! Ten points if it makes it to your elbow!"
   ],
   [
    "S",
    "calm",
    "If it touches my sleeve, you are buying the next round."
   ]
  ]
 },
 {
  "id": "T47",
  "context": "tavern",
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
    "Ew! I sat right on something sticky! This bench set a trap for me!"
   ],
   [
    "A",
    "angry",
    "Sit down for two seconds and you're already making a mess of it."
   ],
   [
    "Q",
    "angry",
    "I didn't spill it, {A}! It was waiting here before we walked in!"
   ],
   [
    "S",
    "calm",
    "That spill was here before we sat, {A}, so blaming {Q} for the floor is lazy."
   ]
  ]
 },
 {
  "id": "T48",
  "context": "tavern",
  "speakers": [
   "S",
   "A"
  ],
  "gate": null,
  "lines": [
   [
    "S",
    "tired",
    "A leak is dripping behind this bench. Every four seconds, exact."
   ],
   [
    "A",
    "angry",
    "Quit counting drips in my ear, {S}."
   ],
   [
    "S",
    "calm",
    "Three... four. There. Now you will hear it too."
   ],
   [
    "A",
    "angry",
    "One more count and I'm moving tables."
   ]
  ]
 },
 {
  "id": "T49",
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
    "If I sit still like a statue my wrists lock up. Just rolling 'em out."
   ],
   [
    "S",
    "calm",
    "Keep your elbows on your own half of the bench and I have no objection."
   ],
   [
    "Q",
    "happy",
    "Deal! I'm staying strictly inside my invisible chalk line."
   ]
  ]
 },
 {
  "id": "T50",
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
    "Ugh—hic! Great, hiccups! Right when we've got nothing to do!"
   ],
   [
    "A",
    "angry",
    "Even your breathing has to make a racket."
   ],
   [
    "Q",
    "laugh",
    "Quick, scare me! Make your meanest face—wait, that's just your normal face!"
   ],
   [
    "A",
    "angry",
    "Hold your breath before I help you."
   ]
  ]
 },
 {
  "id": "T51",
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
    "Fresh shavings just hit the bin behind the counter. They are still trimming it."
   ],
   [
    "A",
    "angry",
    "Reading our wait out of a scrap bin now."
   ],
   [
    "S",
    "calm",
    "It tells me we have five more minutes instead of twenty. Use the rest."
   ],
   [
    "A",
    "tired",
    "Wake me when they call us."
   ]
  ]
 }
];
const seenKey=id=>"batch9-"+id;
function install(S,R,H,M){
 const seq=S.rpg.s6.sequential;
 function gate(t,s,l){switch(t.gate){
  // These scene observations do not exist; retain the lines without inventing flags.
  case "branch-drip":case "undone-bootlace":case "fire-ring-stone":case "dusk-gnats":case "sleeve-thread":case "hissing-wood":case "popped-button":case "leaning-light":case "plaster-chips":case "stuffed-air":case "wet-wipe-cups":case "sticky-bench":case "ticking-drip":return false;
  default:return true;
 }}
 seq.add(TALKS,seenKey,gate);
 return {gate};
}
if(typeof module!=="undefined"&&module.exports)module.exports={TALKS,seenKey,install};
if(root.SOTA&&root.SOTA.rpg&&root.SOTA.rpg.s6)install(root.SOTA,root.RPG,root.S6H,root.MAZE);
})(typeof window!=="undefined"?window:globalThis);
