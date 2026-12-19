/* Approved sequential batch 11. Same shared registry; no invented scene flags. */
(function(root){"use strict";
const TALKS=[
 {
  "id": "C61",
  "lines": [
   [
    "Q",
    "shock",
    "The fire just chased me down! One puff of wind and I've got a face full of smoke."
   ],
   [
    "S",
    "tired",
    "The draft turned. You sat low. Smoke goes where you sit."
   ],
   [
    "Q",
    "laugh",
    "So it picked me. Out of everyone here. I'm honored. My eyes disagree."
   ],
   [
    "S",
    "calm",
    "Move upwind, {Q}. Be honored over there."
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
  "id": "C62",
  "lines": [
   [
    "Q",
    "tired",
    "This mud won't come off my boot. Come on, you stubborn crust, let go!"
   ],
   [
    "A",
    "angry",
    "Quit scraping that stick right next to my pack. Dirt's flying everywhere."
   ],
   [
    "Q",
    "laugh",
    "Relax, I'm aiming away from you! Mostly. Okay, now I'm aiming away."
   ],
   [
    "A",
    "tired",
    "Do it downwind of the bedrolls."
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
  "id": "C63",
  "lines": [
   [
    "S",
    "thinking",
    "Dew settled on the iron left by the stones. It will pit if nobody wipes it."
   ],
   [
    "A",
    "angry",
    "Wasn't me who left it out. Hand the rag to whoever dropped it."
   ],
   [
    "S",
    "calm",
    "Rust does not care who dropped it. A dry cloth takes ten seconds."
   ],
   [
    "A",
    "tired",
    "Toss the rag here, then. Faster than listening to you."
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
  "id": "C64",
  "lines": [
   [
    "S",
    "shock",
    "Your drying cloak drifted toward the coals. The hem is starting to smoke."
   ],
   [
    "Q",
    "scared",
    "Whoa, hey! My laundry's trying to jump in the fire! Don't burn my cloak!"
   ],
   [
    "S",
    "calm",
    "Light cloth swings inward as it dries. Tie the line higher next time."
   ],
   [
    "Q",
    "laugh",
    "Saved it! Barely. Guess I'm smelling like toasted wool all week."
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
  "id": "C65",
  "lines": [
   [
    "Q",
    "angry",
    "This cloak pin won't stay shut! I latch it, breathe once, and pop."
   ],
   [
    "A",
    "tired",
    "You've been clicking that pin for five minutes. Bend the tongue or toss it."
   ],
   [
    "Q",
    "happy",
    "Ooh, bending it might work. Look at you, giving actual advice!"
   ],
   [
    "A",
    "angry",
    "Just stop the clicking."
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
  "id": "C66",
  "lines": [
   [
    "Q",
    "shock",
    "Whoa! This log tips every time I lean back. It's trying to dump me!"
   ],
   [
    "S",
    "calm",
    "The far end sits off the dirt. Move six inches left."
   ],
   [
    "Q",
    "laugh",
    "Now it's steady. Look at me, winning a fight against a dead tree."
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
  "id": "A61",
  "lines": [
   [
    "Q",
    "tired",
    "My jaw's still locked tight from that room. Everything else relaxed except my face."
   ],
   [
    "S",
    "calm",
    "You braced through the whole fight. Drop your shoulders and unclench."
   ],
   [
    "Q",
    "happy",
    "Ah, much better. Didn't even notice I was still ready to bite something."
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
  "id": "A62",
  "lines": [
   [
    "Q",
    "tired",
    "My belt climbed halfway up my ribs in that fight. Hang on, I'm fixing it."
   ],
   [
    "A",
    "angry",
    "We're still in the hall and you're primping your strap."
   ],
   [
    "Q",
    "angry",
    "It's digging into my ribs, {A}! I'd like to breathe before the next door."
   ],
   [
    "S",
    "calm",
    "A twisted belt snags a draw, {A}. Let her square it."
   ]
  ],
  "context": "after-fight",
  "speakers": [
   "Q",
   "S",
   "A"
  ],
  "gate": null
 },
 {
  "id": "A63",
  "lines": [
   [
    "S",
    "thinking",
    "Our boots kicked loose gravel right across the threshold."
   ],
   [
    "A",
    "angry",
    "I fought in it. I'm not sweeping it."
   ],
   [
    "S",
    "calm",
    "No one asked you to sweep. Watch your footing if we retreat this way."
   ],
   [
    "A",
    "calm",
    "Fair. I'll remember."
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
  "id": "A64",
  "lines": [
   [
    "Q",
    "sad",
    "Ow... scraped my forearm right along the stonework. That's gonna sting all day."
   ],
   [
    "S",
    "calm",
    "Shallow graze. The skin is intact underneath, though it will pull when you bend."
   ],
   [
    "Q",
    "happy",
    "Glad it's shallow. I'll just give this arm light duty for a bit."
   ],
   [
    "S",
    "tired",
    "Keep dirt out of it and it will quiet down."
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
  "id": "A65",
  "lines": [
   [
    "Q",
    "tired",
    "Rolled my ankle on a loose stone back there. Testing it out... yeah, it'll hold."
   ],
   [
    "A",
    "calm",
    "Don't hide a limp. Tell me now if it won't hold weight."
   ],
   [
    "Q",
    "happy",
    "It'll hold, promise! Just needed a second to stop grumbling."
   ],
   [
    "A",
    "sad",
    "Good. Bad ankles get people killed down here."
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
  "id": "A66",
  "lines": [
   [
    "S",
    "thinking",
    "A board knocked loose on that partition. Light is leaking right through the crack."
   ],
   [
    "A",
    "tired",
    "Leave it. I'm not playing carpenter in a dungeon."
   ],
   [
    "S",
    "calm",
    "If light gets in, eyes can look through. Keep your back off that wall."
   ],
   [
    "A",
    "calm",
    "Point taken. Stay clear of the seam."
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
  "id": "T58",
  "lines": [
   [
    "Q",
    "shock",
    "Ow! This bench just bit the back of my leg!"
   ],
   [
    "S",
    "calm",
    "Raised grain on the plank. Lift straight up instead of sliding."
   ],
   [
    "Q",
    "sad",
    "Too late, it's already snagged my good stocking. I'm gonna miss this pair!"
   ],
   [
    "S",
    "tired",
    "Slide over one seat. The next board is planed smooth."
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
  "id": "T59",
  "lines": [
   [
    "Q",
    "sad",
    "Aw, my cup dribbled on my knuckles and I didn't even tilt it!"
   ],
   [
    "A",
    "tired",
    "Fill it less next time. Wipe it and move on."
   ],
   [
    "Q",
    "laugh",
    "Easy for you to say, your mug's got a lip like a bucket. Mine's got attitude."
   ],
   [
    "A",
    "calm",
    "Here. Use a rag before the table gets sticky."
   ]
  ],
  "context": "tavern",
  "speakers": [
   "Q",
   "A"
  ],
  "gate": null
 },
 {
  "id": "T60",
  "lines": [
   [
    "S",
    "tired",
    "The plank under this bench groans every time anyone breathes."
   ],
   [
    "A",
    "angry",
    "It's an old tavern. Floors creak. Ignore it."
   ],
   [
    "S",
    "calm",
    "I am ignoring it. That does not stop it from answering every shift."
   ],
   [
    "A",
    "tired",
    "Drink faster, then. You'll notice it less."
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
  "id": "T61",
  "lines": [
   [
    "Q",
    "happy",
    "Look, I've wound this bit of cord around my finger six times. Still waiting."
   ],
   [
    "S",
    "calm",
    "Your finger is turning pale. Unwind it."
   ],
   [
    "Q",
    "laugh",
    "Oops, good catch. Guess I'll find a safer way to be bored."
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
  "id": "T62",
  "lines": [
   [
    "Q",
    "tired",
    "I tried to swallow a yawn and now my eyes are watering. Don't look at me."
   ],
   [
    "A",
    "calm",
    "You're sitting here crying over a bench wait."
   ],
   [
    "Q",
    "laugh",
    "I'm not crying! It's a trapped yawn! They escape out the eyes, everybody knows that."
   ],
   [
    "A",
    "tired",
    "Just yawn like a normal person."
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
  "id": "T63",
  "lines": [
   [
    "S",
    "thinking",
    "They just reached for a fresh file. We are not next."
   ],
   [
    "A",
    "angry",
    "Good. Means they aren't rushing our gear."
   ],
   [
    "S",
    "calm",
    "True. Sloppy edge work costs more than ten minutes on a bench."
   ],
   [
    "A",
    "calm",
    "Now you're talking sense."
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
const seenKey=id=>"batch11-"+id;
function install(S,R,H,M){const seq=S.rpg.s6.sequential;
function gate(t){return !t.gate;} // observation prerequisites are not simulated by this build
seq.add(TALKS,seenKey,gate);return {gate};}
if(typeof module!=="undefined"&&module.exports)module.exports={TALKS,seenKey,install};
if(root.SOTA&&root.SOTA.rpg&&root.SOTA.rpg.s6)install(root.SOTA,root.RPG,root.S6H,root.MAZE);
})(typeof window!=="undefined"?window:globalThis);
