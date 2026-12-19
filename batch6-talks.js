/* Checked sequential batch 6; register only, sharing the earlier lifecycle slots. */
(function(root){"use strict";
const TALKS=[
 {
  "id": "C31",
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
    "Whoa—there it goes! My waterskin's trying to walk off without me!"
   ],
   [
    "S",
    "tired",
    "Right the skin before it reaches the bedrolls, {Q}. The dirt can keep what it has."
   ],
   [
    "Q",
    "laugh",
    "Fine, fine! Enjoy the drink, dirt. Don't say I never gave you anything."
   ]
  ]
 },
 {
  "id": "C32",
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
    "Found a bright blue pebble on the path today. Kept it in my pocket."
   ],
   [
    "A",
    "angry",
    "You stop in a maze for shiny gravel. Empty head."
   ],
   [
    "Q",
    "laugh",
    "Hey, it's good luck! Want to see it?"
   ],
   [
    "A",
    "tired",
    "Keep your rocks to yourself, {Q}."
   ]
  ]
 },
 {
  "id": "C33",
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
    "That tent peg is loose. The line will sag before morning."
   ],
   [
    "A",
    "angry",
    "Quit inspecting camp like a quartermaster."
   ],
   [
    "S",
    "calm",
    "Suit yourself. When the canvas drops on your face, I will not help lift it."
   ],
   [
    "A",
    "tired",
    "Fine. I'll kick it in. Happy?"
   ]
  ]
 },
 {
  "id": "C34",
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
    "Ooh, look at this moth! It thinks our lantern's a party."
   ],
   [
    "S",
    "calm",
    "Stop swatting at it. You are only steering it back into the glass."
   ],
   [
    "Q",
    "shock",
    "Hey, it bounced off my nose! That's an attack!"
   ],
   [
    "S",
    "tired",
    "Dim the wick or sit back. Losing a fight to a moth is beneath us."
   ]
  ]
 },
 {
  "id": "C35",
  "context": "camp",
  "speakers": [
   "Q",
   "S",
   "A"
  ],
  "gate": null,
  "lines": [
   [
    "Q",
    "thinking",
    "Dropped a button by my bedroll. Come on, little guy, where'd you roll?"
   ],
   [
    "A",
    "angry",
    "Crawling in the dirt for a button. Can't even keep your own kit together."
   ],
   [
    "Q",
    "angry",
    "I'm fixing my coat so it doesn't snag on a door, {A}!"
   ],
   [
    "S",
    "calm",
    "She is keeping her gear intact, {A}, which is more useful than your commentary."
   ]
  ]
 },
 {
  "id": "C36",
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
    "Whoa—that shadow on the tent looks huge! Like my pack grew legs."
   ],
   [
    "S",
    "calm",
    "The fire is low. Anything near the coals stretches ten feet tall."
   ],
   [
    "Q",
    "laugh",
    "Good, 'cause if my pack's coming to eat me, I'm sleeping outside."
   ]
  ]
 },
 {
  "id": "A31",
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
    "Why am I still yelling?! The fight's over and I'm still at full volume!"
   ],
   [
    "S",
    "tired",
    "Because you have not noticed the room went quiet. Lower your voice, {Q}."
   ],
   [
    "Q",
    "laugh",
    "Right. Whisper mode. Shh. Look how quiet I'm being."
   ]
  ]
 },
 {
  "id": "A32",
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
    "Ha! I've got a cobweb riding my collar. Free scarf!"
   ],
   [
    "A",
    "angry",
    "You walk out of a brawl wearing the ceiling and brag about it."
   ],
   [
    "Q",
    "laugh",
    "Jealous? I'll toss it on your shoulder if you want one."
   ],
   [
    "A",
    "angry",
    "Touch my armor and lose a finger."
   ]
  ]
 },
 {
  "id": "A33",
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
    "Three down. The opening rush felt like five."
   ],
   [
    "A",
    "angry",
    "I don't need a tally of my own fight, {S}."
   ],
   [
    "S",
    "calm",
    "I keep counts so we know when one is missing. All three are down."
   ],
   [
    "A",
    "calm",
    "Good. Keep your ledger moving then."
   ]
  ]
 },
 {
  "id": "A34",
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
    "Ugh, my fingers feel like I dunked 'em in a cold creek. Weird."
   ],
   [
    "S",
    "calm",
    "Your blood went to your arms during the fight. Give it a minute."
   ],
   [
    "Q",
    "tired",
    "Great. So I'm stuck with ice-cube hands till they forgive me?"
   ],
   [
    "S",
    "thinking",
    "Flex them once and keep walking. They will warm."
   ]
  ]
 },
 {
  "id": "A35",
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
    "Ow! That roar hit my ears way harder than the actual swings did!"
   ],
   [
    "A",
    "angry",
    "Wincing over noise. Soft ears, softer head."
   ],
   [
    "Q",
    "angry",
    "You ducked when it yelled too, {A}! Don't act like you didn't!"
   ],
   [
    "A",
    "calm",
    "I braced. Learn the difference."
   ]
  ]
 },
 {
  "id": "A36",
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
    "The fallen stone blocks our line back. We will have to skirt the wall."
   ],
   [
    "A",
    "angry",
    "I have eyes, {S}. I can see a pile of rubble."
   ],
   [
    "S",
    "calm",
    "Seeing it and walking around it are separate steps. You are still facing it."
   ],
   [
    "A",
    "tired",
    "Lead on before you start drawing a map."
   ]
  ]
 },
 {
  "id": "T28",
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
    "Whoa! That table's laugh just rolled over us like a wave."
   ],
   [
    "S",
    "tired",
    "Wait five seconds. Shouting over drunks is wasted breath."
   ],
   [
    "Q",
    "happy",
    "Aww, they're having fun! You should try laughing that loud once."
   ],
   [
    "S",
    "calm",
    "I would rather swallow my tongue."
   ]
  ]
 },
 {
  "id": "T29",
  "context": "tavern",
  "speakers": [
   "Q",
   "A"
  ],
  "gate": null,
  "lines": [
   [
    "Q",
    "tired",
    "This bench has zero give. It's just a plank pretending to be a seat."
   ],
   [
    "A",
    "angry",
    "Complaining about wood. Need a silk pillow too?"
   ],
   [
    "Q",
    "happy",
    "Honestly? Yeah, I'd take two. You'd steal one the second I stood up."
   ],
   [
    "A",
    "calm",
    "Sit down and drink your ale."
   ]
  ]
 },
 {
  "id": "T30",
  "context": "tavern",
  "speakers": [
   "S",
   "A"
  ],
  "gate": null,
  "lines": [
   [
    "S",
    "calm",
    "Spilled ale by your boot. Step left when you stand."
   ],
   [
    "A",
    "angry",
    "I don't need you calling out my footwork in a tavern."
   ],
   [
    "S",
    "thinking",
    "You slipped on dry gravel yesterday. I am saving myself the noise."
   ],
   [
    "A",
    "angry",
    "Watch your own boots, {S}."
   ]
  ]
 },
 {
  "id": "T31",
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
    "Ooh, they switched tools! Does that mean they're halfway done?"
   ],
   [
    "S",
    "tired",
    "Staring at the bench will not hurry them, {Q}."
   ],
   [
    "Q",
    "happy",
    "Maybe not, but I'm rooting for 'em! Go, hammer, go!"
   ]
  ]
 },
 {
  "id": "T32",
  "context": "craft-wait",
  "speakers": [
   "Q",
   "A"
  ],
  "gate": null,
  "lines": [
   [
    "Q",
    "tired",
    "Can we walk to the door and back? My legs're getting antsy."
   ],
   [
    "A",
    "angry",
    "Can't even sit quiet for five minutes."
   ],
   [
    "Q",
    "happy",
    "I've sat quiet for four! That's practically a record for me."
   ],
   [
    "A",
    "tired",
    "Stay put. I'm not pacing a tavern floor for you."
   ]
  ]
 },
 {
  "id": "T33",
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
    "The bench is still vibrating. They are not finished back there."
   ],
   [
    "A",
    "tired",
    "Don't narrate the floorboards, {S}."
   ],
   [
    "S",
    "calm",
    "You checked the counter three times in one minute. I saved you a fourth."
   ],
   [
    "A",
    "angry",
    "Sit quiet and let 'em work."
   ]
  ]
 }
];
const seenKey=id=>"batch6-"+id;
function install(S,R,H,M){
 const seq=S.rpg.s6.sequential;
 function gate(t,s,l){switch(t.gate){
  // These scene observations do not exist; retain the lines without inventing flags.
  case "water-spill":case "loose-peg":case "lantern-moth":case "dropped-button":
  case "fire-shadows":case "rubble-block":case "laughter-burst":case "floor-wet":return false;
  default:return true;
 }}
 seq.add(TALKS,seenKey,gate);
 return {gate};
}
if(typeof module!=="undefined"&&module.exports)module.exports={TALKS,seenKey,install};
if(root.SOTA&&root.SOTA.rpg&&root.SOTA.rpg.s6)install(root.SOTA,root.RPG,root.S6H,root.MAZE);
})(typeof window!=="undefined"?window:globalThis);
