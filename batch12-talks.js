/* Approved sequential batch 12. Same shared registry; no invented scene flags. */
(function(root){"use strict";
const TALKS=[
 {
  "id": "C67",
  "lines": [
   [
    "Q",
    "tired",
    "This fire's only warming half of me. Front's roasting, back's freezing."
   ],
   [
    "S",
    "calm",
    "Turn around every ten minutes. Like a roast."
   ],
   [
    "Q",
    "laugh",
    "Did you just call me dinner, {S}? Watch it, I'm too chewy."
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
  "id": "C68",
  "lines": [
   [
    "Q",
    "shock",
    "Ow! Hot! That broth waited till it hit my tongue, and I can't feel my mouth!"
   ],
   [
    "A",
    "angry",
    "Blow on your cup like an adult. Nobody wants to watch you pant."
   ],
   [
    "Q",
    "sad",
    "I did blow on it! Now I can't taste dinner and my mouth's mad at me."
   ],
   [
    "S",
    "calm",
    "You scalded your own lip last night, {A}. You simply cursed quieter."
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
  "id": "C69",
  "lines": [
   [
    "S",
    "thinking",
    "The kindling stack is too close to the ring. One branch is already smoking."
   ],
   [
    "A",
    "angry",
    "Then kick it back. Don't look at me for camp chores."
   ],
   [
    "S",
    "calm",
    "Your boot is closer to it than mine. One nudge saves tomorrow's firewood."
   ],
   [
    "A",
    "tired",
    "Done. Next time stack it farther out."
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
  "id": "C70",
  "lines": [
   [
    "S",
    "shock",
    "The cook pot is boiling over. Broth is hissing into the coals."
   ],
   [
    "Q",
    "scared",
    "Hey, grab the hook! Supper's trying to escape into the fire!"
   ],
   [
    "S",
    "calm",
    "Lifted it off. Stir once, and keep the lid cracked."
   ],
   [
    "Q",
    "laugh",
    "Whew, crisis saved. We'd have been chewing ashes without you, {S}."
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
  "id": "C71",
  "lines": [
   [
    "Q",
    "shock",
    "Ack! Pine needle right down my collar! I can't reach it, get it out!"
   ],
   [
    "A",
    "tired",
    "Quit squirming like you're on fire. Shake your shirt and sit still."
   ],
   [
    "Q",
    "laugh",
    "Easy for you to say, your collar's built like armor. Mine's an open invitation."
   ],
   [
    "A",
    "calm",
    "Got it? Good. Stay out of the low branches."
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
  "id": "C72",
  "lines": [
   [
    "Q",
    "shock",
    "Ow! Who hid a pinecone right where I sat? That thing's got fangs!"
   ],
   [
    "S",
    "calm",
    "Nobody hid it. You sat under a pine tree without looking."
   ],
   [
    "Q",
    "laugh",
    "Fair point. Still think it's personal between me and that tree."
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
  "id": "A67",
  "lines": [
   [
    "Q",
    "scared",
    "Whoa... everything sounds underwater. My ears won't stop ringing from that crash."
   ],
   [
    "S",
    "calm",
    "Loud blows dull the hearing for a minute. Stand still until it clears."
   ],
   [
    "Q",
    "tired",
    "Okay, good. Thought the whole room had drifted down the hall without me."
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
  "id": "A68",
  "lines": [
   [
    "Q",
    "angry",
    "My spare cord cinched itself tight and won't budge. Come on, open up..."
   ],
   [
    "A",
    "tired",
    "Cut it or leave it. We don't have time to baby a bit of twine."
   ],
   [
    "Q",
    "happy",
    "Ha! Got it! Didn't even need a knife. Never doubt nimble fingers, {A}."
   ],
   [
    "A",
    "calm",
    "Good. Stow it and watch the hall."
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
  "id": "A69",
  "lines": [
   [
    "S",
    "thinking",
    "We knocked that tapestry crooked. Half the painted border is sagging off the hook."
   ],
   [
    "A",
    "angry",
    "We're alive and you're worried about a crooked rug on the wall."
   ],
   [
    "S",
    "calm",
    "I am looking behind it. Loose cloth hides recessed latches."
   ],
   [
    "A",
    "calm",
    "Hmph. Anything back there?"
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
  "id": "A70",
  "lines": [
   [
    "Q",
    "sad",
    "Clipped my shin on a low ledge back there. It's stinging every time I bend my knee."
   ],
   [
    "S",
    "calm",
    "Just a raw scrape. No deep cut, though the skin will tug when you walk."
   ],
   [
    "Q",
    "tired",
    "Great. I'll try not to do any fancy leaps for the next five minutes."
   ],
   [
    "S",
    "tired",
    "Try for ten. Your luck runs thin when you hurry."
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
  "id": "A71",
  "lines": [
   [
    "Q",
    "tired",
    "Ugh, my lower back just filed a late complaint about that hard landing."
   ],
   [
    "A",
    "angry",
    "Walk it off. Groaning won't put your hip back together."
   ],
   [
    "Q",
    "angry",
    "I'm stretching it out, {A}! You'd groan too if you'd landed on flagstone."
   ],
   [
    "S",
    "calm",
    "She took that blow so it missed your flank, {A}. Give her ten seconds."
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
  "id": "A72",
  "lines": [
   [
    "S",
    "thinking",
    "That rug bunched up in the middle of the room. Someone will catch a toe on it."
   ],
   [
    "A",
    "angry",
    "Then lift your feet. I'm not playing maid after a fight."
   ],
   [
    "S",
    "tired",
    "One kick flattens it. Falling face-first in armor takes longer to fix."
   ],
   [
    "A",
    "calm",
    "Fine. There. Flat."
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
  "id": "T64",
  "lines": [
   [
    "Q",
    "happy",
    "That hanging lamp won't stop swaying. Our drinks are getting dizzy."
   ],
   [
    "S",
    "calm",
    "The server brushed it walking past. It will settle in a minute."
   ],
   [
    "Q",
    "laugh",
    "Until then, I'm blaming the lamp if I miss my mug."
   ],
   [
    "S",
    "tired",
    "You miss your mug in steady daylight, {Q}."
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
  "id": "T65",
  "lines": [
   [
    "Q",
    "laugh",
    "Ha, the table gave me a souvenir. One stubborn crumb glued right to my palm."
   ],
   [
    "A",
    "tired",
    "Flick it off. You don't need to announce every speck of bread."
   ],
   [
    "Q",
    "happy",
    "Hey, I'm just keeping the mood light! You could try smiling once a year."
   ],
   [
    "A",
    "angry",
    "I'll smile when we're out of debt and dry."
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
  "id": "T66",
  "lines": [
   [
    "S",
    "tired",
    "That iron hook by the shutter keeps tapping in the draft."
   ],
   [
    "A",
    "calm",
    "Let it tap. Better a loose hook than a quiet room."
   ],
   [
    "S",
    "thinking",
    "True. Quiet taverns usually mean someone owes the wrong person money."
   ],
   [
    "A",
    "tired",
    "Now we agree on something. Drink up."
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
  "id": "T67",
  "lines": [
   [
    "Q",
    "thinking",
    "I've been watching the dust float in that sunbeam. They're having a great day."
   ],
   [
    "S",
    "calm",
    "Staring at dust will not finish the repair any sooner."
   ],
   [
    "Q",
    "laugh",
    "Won't hurt it either! Let a girl enjoy free entertainment."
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
  "id": "T68",
  "lines": [
   [
    "Q",
    "shock",
    "Ooh, pins and needles! I've sat on my hands so long they forgot how to work."
   ],
   [
    "A",
    "tired",
    "Shake them out. Stiff fingers aren't an injury."
   ],
   [
    "Q",
    "laugh",
    "Never said they were! Just feels like my knuckles are buzzing with bees."
   ],
   [
    "A",
    "calm",
    "Keep your hands loose. You'll need them soon enough."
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
  "id": "T69",
  "lines": [
   [
    "S",
    "thinking",
    "They stopped to sweep the workbench, then went straight back to the piece."
   ],
   [
    "A",
    "angry",
    "Means we're still sitting here. Don't need a speech about a broom."
   ],
   [
    "S",
    "calm",
    "A clean bench means they care about grit in the finish. That helps us."
   ],
   [
    "A",
    "tired",
    "Fine. As long as they finish before dark."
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
const seenKey=id=>"batch12-"+id;
function install(S,R,H,M){const seq=S.rpg.s6.sequential;
function gate(t){return !t.gate;} // observation prerequisites are not simulated by this build
seq.add(TALKS,seenKey,gate);return {gate};}
if(typeof module!=="undefined"&&module.exports)module.exports={TALKS,seenKey,install};
if(root.SOTA&&root.SOTA.rpg&&root.SOTA.rpg.s6)install(root.SOTA,root.RPG,root.S6H,root.MAZE);
})(typeof window!=="undefined"?window:globalThis);
