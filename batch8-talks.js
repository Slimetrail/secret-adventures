/* Checked sequential batch 8; register only, sharing the earlier lifecycle slots. */
(function(root){"use strict";
const TALKS=[
 {
  "id": "C43",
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
    "I went to sleep up there and woke up down here. My bedroll went hiking!"
   ],
   [
    "S",
    "calm",
    "You laid it across a slope, {Q}. Gravity finished the rest."
   ],
   [
    "Q",
    "happy",
    "Hey, at least it picked the flattest rocks down here. That's a smart blanket."
   ]
  ]
 },
 {
  "id": "C44",
  "context": "camp",
  "speakers": [
   "Q",
   "A"
  ],
  "gate": null,
  "lines": [
   [
    "Q",
    "shock",
    "Ow—there's a splinter from the firewood right under my thumb!"
   ],
   [
    "A",
    "angry",
    "Can't even carry kindling without making a show of it."
   ],
   [
    "Q",
    "angry",
    "I'm pulling a sliver out, not calling a priest, {A}!"
   ],
   [
    "A",
    "tired",
    "Pull it quiet then."
   ]
  ]
 },
 {
  "id": "C45",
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
    "The cook pot was left unwashed. Whatever is inside will draw rats by morning."
   ],
   [
    "A",
    "angry",
    "Don't look at me. I'm not on dish duty."
   ],
   [
    "S",
    "calm",
    "You ate the last of it, {A}. Rinse it or eat cold rations tomorrow."
   ],
   [
    "A",
    "tired",
    "Fine. Hand me the rag."
   ]
  ]
 },
 {
  "id": "C46",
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
    "There is a burr hooked onto your sleeve, {Q}."
   ],
   [
    "Q",
    "happy",
    "Oh! A tiny hitchhiker! Come on off, buddy, you're not paying rent."
   ],
   [
    "S",
    "thinking",
    "Drop it away from the blankets. They work straight into wool."
   ],
   [
    "Q",
    "laugh",
    "Flicked it into the bushes! Free at last!"
   ]
  ]
 },
 {
  "id": "C47",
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
    "This pack strap won't stay put! Every time I stand up it shrugs itself off."
   ],
   [
    "A",
    "angry",
    "Tighten the buckle. Anyone with sense would've fixed it by now."
   ],
   [
    "Q",
    "happy",
    "I tightened it twice! My shoulder's just too slippery for cheap leather."
   ],
   [
    "A",
    "calm",
    "Cinched wrong. Leave it loose and you'll drop it mid-fight."
   ]
  ]
 },
 {
  "id": "C48",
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
    "Ew—there's an ash flake swimming in my cup! I literally just poured it!"
   ],
   [
    "S",
    "calm",
    "You set an open tin downwind of the fire. That is the predictable result."
   ],
   [
    "Q",
    "tired",
    "Ugh... fine, I'll fish it out. Extra seasoning, right?"
   ]
  ]
 },
 {
  "id": "A43",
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
    "Ooh, my palms feel cooked. Didn't even notice till I let go."
   ],
   [
    "S",
    "calm",
    "You gripped too hard through the whole exchange. Open your hands and shake them out."
   ],
   [
    "Q",
    "happy",
    "Still better than tossing my weapon across the room, isn't it?"
   ]
  ]
 },
 {
  "id": "A44",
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
    "Ack—grit in my eye! Worst timing ever!"
   ],
   [
    "A",
    "angry",
    "One speck of dust and you act like you're blind."
   ],
   [
    "Q",
    "angry",
    "I'm blinking it out, {A}! Still got one good eye to watch you scowl!"
   ],
   [
    "A",
    "calm",
    "Clear it and keep up."
   ]
  ]
 },
 {
  "id": "A45",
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
    "That broken haft is right across the doorway. Kick it aside."
   ],
   [
    "A",
    "angry",
    "Quit telling me where to put my boots, {S}."
   ],
   [
    "S",
    "calm",
    "You are standing two inches from it. One kick saves a twisted ankle."
   ],
   [
    "A",
    "tired",
    "There. Moved. Happy now?"
   ]
  ]
 },
 {
  "id": "A46",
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
    "How am I still sweating? This room's freezing!"
   ],
   [
    "S",
    "calm",
    "You spent five minutes sprinting in circles. Your body has not caught up yet."
   ],
   [
    "Q",
    "laugh",
    "Hey, those circles were tactical! Mostly! Don't laugh!"
   ],
   [
    "S",
    "tired",
    "Drink some water before you catch a chill."
   ]
  ]
 },
 {
  "id": "A47",
  "context": "after-fight",
  "speakers": [
   "Q",
   "A"
  ],
  "gate": null,
  "lines": [
   [
    "Q",
    "sad",
    "Aww, I snapped a nail in that scramble. Look at this ragged edge."
   ],
   [
    "A",
    "angry",
    "Mourning a fingernail after a fight. Vanity outlasted sense."
   ],
   [
    "Q",
    "angry",
    "It's gonna catch on my gloves, {A}! That's practical, not vain!"
   ],
   [
    "A",
    "calm",
    "Bite it off and move on."
   ]
  ]
 },
 {
  "id": "A48",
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
    "That dropped shield is still rocking. The hit that knocked it loose had real weight."
   ],
   [
    "A",
    "angry",
    "Quit taking notes on the floor. I already fought the thing."
   ],
   [
    "S",
    "calm",
    "I am gauging how hard the next one hits. Information keeps us breathing."
   ],
   [
    "A",
    "calm",
    "Hard enough. Let's keep moving."
   ]
  ]
 },
 {
  "id": "T40",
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
    "Wait—those cups aren't ours! Some stray pitcher just moved onto our table."
   ],
   [
    "S",
    "thinking",
    "Flag the server now. Anything left on our wood ends up on our tab."
   ],
   [
    "Q",
    "laugh",
    "Ooh, good call! Nobody's sneaking phantom ale onto our bill!"
   ],
   [
    "S",
    "calm",
    "Wave them over before someone drinks from it."
   ]
  ]
 },
 {
  "id": "T41",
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
    "Ugh! My sleeve went fishing in a puddle! Now my cuff's wearing someone's ale."
   ],
   [
    "A",
    "angry",
    "Can't even sit at a table without dipping yourself in a mess."
   ],
   [
    "Q",
    "tired",
    "It's been hiding on the edge! Like an ambush, only stickier."
   ],
   [
    "A",
    "calm",
    "Wring it out and keep your elbow off my side."
   ]
  ]
 },
 {
  "id": "T42",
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
    "That street door swings open every ten seconds. Half the alley is in here."
   ],
   [
    "A",
    "angry",
    "Every time a hinge squeaks you've got a complaint ready."
   ],
   [
    "S",
    "calm",
    "I prefer hearing who walks up behind us. The noise makes that harder."
   ],
   [
    "A",
    "calm",
    "Sit facing the door then. Problem solved."
   ]
  ]
 },
 {
  "id": "T43",
  "context": "craft-wait",
  "speakers": [
   "Q",
   "S"
  ],
  "gate": null,
  "lines": [
   [
    "Q",
    "happy",
    "This knot in the table's got a little face if you squint. I'm tracing it."
   ],
   [
    "S",
    "tired",
    "Poking the wood will not make them finish faster, {Q}."
   ],
   [
    "Q",
    "laugh",
    "I know! I'm just keeping my fingers busy so I don't start drumming."
   ]
  ]
 },
 {
  "id": "T44",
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
    "Whoa—that was my stomach! Hey, nobody asked you to chime in!"
   ],
   [
    "A",
    "angry",
    "Even your gut can't stay quiet through a wait."
   ],
   [
    "Q",
    "laugh",
    "It's just voting for snacks, {A}! You're outnumbered!"
   ],
   [
    "A",
    "tired",
    "Order bread and spare me the speech."
   ]
  ]
 },
 {
  "id": "T45",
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
    "The smith has not stepped back from the bench. Still another few minutes."
   ],
   [
    "A",
    "angry",
    "I can see the counter, {S}. Quit giving me a play-by-play."
   ],
   [
    "S",
    "calm",
    "You reached for your coin pouch twice. I assumed you misread the pace."
   ],
   [
    "A",
    "tired",
    "Just let me sit in peace."
   ]
  ]
 }
];
const seenKey=id=>"batch8-"+id;
function install(S,R,H,M){
 const seq=S.rpg.s6.sequential;
 function gate(t,s,l){switch(t.gate){
  // These scene observations do not exist; retain the lines without inventing flags.
  case "bedroll-downhill":case "finger-splinter":case "unwashed-pot":case "sleeve-burr":case "sliding-strap":case "cup-ash":
  case "eye-grit":case "floor-haft":case "shield-rocking":case "unordered-pitcher":case "sleeve-spill":case "street-door-noise":return false;
  default:return true;
 }}
 seq.add(TALKS,seenKey,gate);
 return {gate};
}
if(typeof module!=="undefined"&&module.exports)module.exports={TALKS,seenKey,install};
if(root.SOTA&&root.SOTA.rpg&&root.SOTA.rpg.s6)install(root.SOTA,root.RPG,root.S6H,root.MAZE);
})(typeof window!=="undefined"?window:globalThis);
