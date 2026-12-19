/* Approved sequential batch 10. Same shared registry; no invented scene flags. */
(function(root){"use strict";
const TALKS=[
 {
  "id": "C55",
  "lines": [
   [
    "Q",
    "happy",
    "My hands still smell like pine. I barely brushed a branch and now I'm a whole tree."
   ],
   [
    "S",
    "calm",
    "Resin clings to skin. Wash with grit if it bothers you."
   ],
   [
    "Q",
    "laugh",
    "Nah, I'm keeping it. Beats smelling like wet socks and old caves."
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
  "id": "C56",
  "lines": [
   [
    "Q",
    "angry",
    "This bug bite on my wrist won't shut up. Stop itching already!"
   ],
   [
    "A",
    "angry",
    "Quit clawing at it. You're making a show out of one bite."
   ],
   [
    "Q",
    "shock",
    "I'm scratching my own arm, {A}. Didn't realize you were grading it."
   ],
   [
    "S",
    "calm",
    "Leave her alone, {A}. Your jaw has been clenched louder than her fingernails."
   ]
  ],
  "context": "camp",
  "speakers": [
   "Q",
   "S",
   "A"
  ],
  "gate": null
 },
 {
  "id": "C57",
  "lines": [
   [
    "S",
    "thinking",
    "A log rolled off the woodpile. Nobody chocked the bottom row."
   ],
   [
    "A",
    "angry",
    "I didn't stack it. Tell whoever built it."
   ],
   [
    "S",
    "tired",
    "Two more will follow it into the dirt if nobody kicks a stone under them."
   ],
   [
    "A",
    "calm",
    "Fine. Move your boots. I'll wedge it."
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
  "id": "C58",
  "lines": [
   [
    "S",
    "thinking",
    "You flinched from that cup. The rim is chipped."
   ],
   [
    "Q",
    "shock",
    "It bit me! Since when do cups get teeth?"
   ],
   [
    "S",
    "calm",
    "Turn it half around. The far side is smooth."
   ],
   [
    "Q",
    "laugh",
    "Great, now I'm negotiating with pottery just to get a sip."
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
  "id": "C59",
  "lines": [
   [
    "Q",
    "tired",
    "Ugh, this pouch knot won't budge. I'm pulling and it's laughing at me."
   ],
   [
    "A",
    "angry",
    "You tied it yourself. Quit whining over a bit of cord."
   ],
   [
    "Q",
    "angry",
    "I'm not whining, I'm losing a fight with leather! Hand me a pin or look away."
   ],
   [
    "A",
    "tired",
    "Give it here. One twist and you're done."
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
  "id": "C60",
  "lines": [
   [
    "Q",
    "angry",
    "This stump won't let go of my cloak! Every time I shift, it grabs me again."
   ],
   [
    "S",
    "calm",
    "Rough bark catches loose weave. Stand up before you rip a hem."
   ],
   [
    "Q",
    "laugh",
    "Too late, it's already charging rent. Greedy little tree."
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
  "id": "A55",
  "lines": [
   [
    "Q",
    "laugh",
    "My boot tried to quit halfway through that fight. Heel's half off."
   ],
   [
    "S",
    "calm",
    "Hard stops shove the foot forward. Pull your laces tighter next room."
   ],
   [
    "Q",
    "happy",
    "Good call. Can't have my own footwear walking out on me mid-swing."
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
  "id": "A56",
  "lines": [
   [
    "Q",
    "tired",
    "My braid's half undone. Started that fight tidy, ended up looking like a bush."
   ],
   [
    "A",
    "angry",
    "We just cleared a room and you're fussing with your hair."
   ],
   [
    "Q",
    "angry",
    "It's in my eyes, {A}! I'd like to see the next thing that swings at me."
   ],
   [
    "A",
    "calm",
    "Tie it fast, then. We're moving."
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
  "id": "A57",
  "lines": [
   [
    "S",
    "thinking",
    "That shutter broke its latch in the fight. It keeps swinging open."
   ],
   [
    "A",
    "tired",
    "Fight's over. I'm not fixing the room's hardware."
   ],
   [
    "S",
    "calm",
    "An open shutter lets drafts and sound through. We hear less if it bangs."
   ],
   [
    "A",
    "angry",
    "Jam a wedge in it if it bothers you. My blade's got enough nicks."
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
  "id": "A58",
  "lines": [
   [
    "Q",
    "happy",
    "My knuckle complains every time I make a fist. I only asked it to close."
   ],
   [
    "S",
    "calm",
    "The nick sits on the fold. Close your hand and the skin pulls."
   ],
   [
    "Q",
    "laugh",
    "So my own fist is picking a fight with me. Rude."
   ],
   [
    "S",
    "tired",
    "Leave it easy until the pull fades."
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
  "id": "A59",
  "lines": [
   [
    "Q",
    "tired",
    "Whew, my face's still burning. That scramble cooked me right through, I'm roasting."
   ],
   [
    "A",
    "calm",
    "Catch your breath. You look like you ran uphill."
   ],
   [
    "Q",
    "laugh",
    "Hey, I'm still standing, aren't I? Give my cheeks a minute to cool down."
   ],
   [
    "A",
    "tired",
    "Drink some water and keep moving."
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
  "id": "A60",
  "lines": [
   [
    "S",
    "thinking",
    "That clay jug took a crack in the fight. Water is leaking across the stone."
   ],
   [
    "A",
    "tired",
    "Let it leak. I'm not patching a dead pot."
   ],
   [
    "S",
    "calm",
    "It is spreading toward the doorway. Wet stone makes poor footing."
   ],
   [
    "A",
    "calm",
    "Step around it. Simple enough."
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
  "id": "T52",
  "lines": [
   [
    "Q",
    "happy",
    "Ooh, somebody left a napkin on the table. Guess we've just inherited tavern treasure."
   ],
   [
    "S",
    "tired",
    "Someone else's grease. Push it to the edge."
   ],
   [
    "Q",
    "laugh",
    "You've got zero romance for tavern leftovers, {S}."
   ],
   [
    "S",
    "calm",
    "I have a working sense of smell. That is enough."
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
  "id": "T53",
  "lines": [
   [
    "Q",
    "shock",
    "Hey! That guy just splashed ale on my sleeve and didn't even blink!"
   ],
   [
    "A",
    "angry",
    "One drop and you act soaked. Keep your elbows in."
   ],
   [
    "Q",
    "angry",
    "I wasn't even leaning out! He swung his mug like a club."
   ],
   [
    "S",
    "calm",
    "He bumped the bench, {A}. Her arm was beside her plate."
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
  "id": "T54",
  "lines": [
   [
    "S",
    "calm",
    "That stool keeps scraping. Same leg, every time they shift."
   ],
   [
    "A",
    "angry",
    "I can hear it. Nobody asked you to study somebody else's stool."
   ],
   [
    "S",
    "tired",
    "Then I will stop. The leg will keep catching without my help."
   ],
   [
    "A",
    "calm",
    "Good. Let it scrape."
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
  "id": "T55",
  "lines": [
   [
    "Q",
    "tired",
    "I've crossed my legs four ways under this table. None of 'em made it faster."
   ],
   [
    "S",
    "calm",
    "Fidgeting will not hurry the bench. They finish when the piece sets."
   ],
   [
    "Q",
    "laugh",
    "I'm not hurrying 'em! My knees just filed a complaint about sitting still."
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
  "id": "T56",
  "lines": [
   [
    "Q",
    "shock",
    "Achoo! Whoa, sorry! I didn't see that dust cloud coming."
   ],
   [
    "A",
    "angry",
    "Keep it down. Every head in the shop just turned."
   ],
   [
    "Q",
    "laugh",
    "I didn't plan a grand entrance, {A}! Dust doesn't ask permission."
   ],
   [
    "A",
    "tired",
    "Cover your face next time."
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
  "id": "T57",
  "lines": [
   [
    "S",
    "thinking",
    "They picked up another piece from the rack. Ours is still waiting."
   ],
   [
    "A",
    "angry",
    "I have eyes. I can see they aren't looking over here."
   ],
   [
    "S",
    "calm",
    "Then you also see we have time to check our packs."
   ],
   [
    "A",
    "tired",
    "My pack's fine. Let them work."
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
const seenKey=id=>"batch10-"+id;
function install(S,R,H,M){const seq=S.rpg.s6.sequential;
function gate(t){return !t.gate;} // observation prerequisites are not simulated by this build
seq.add(TALKS,seenKey,gate);return {gate};}
if(typeof module!=="undefined"&&module.exports)module.exports={TALKS,seenKey,install};
if(root.SOTA&&root.SOTA.rpg&&root.SOTA.rpg.s6)install(root.SOTA,root.RPG,root.S6H,root.MAZE);
})(typeof window!=="undefined"?window:globalThis);
