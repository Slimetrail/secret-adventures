/* Checked sequential batch 5; register only, sharing the earlier lifecycle slots. */
(function(root){"use strict";
const TALKS=[
 {
  "id": "C25",
  "context": "camp",
  "speakers": [
   "S",
   "Q"
  ],
  "gate": null,
  "lines": [
   [
    "S",
    "tired",
    "You smell like a smokehouse, {Q}. Sit upwind next time."
   ],
   [
    "Q",
    "laugh",
    "Hey! I'm bringing campfire charm to the whole hallway. You're welcome."
   ],
   [
    "S",
    "calm",
    "Anything down here with a nose will smell us three turns early."
   ]
  ]
 },
 {
  "id": "C26",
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
    "Whoa—that yawn took over my whole face. Didn't mean to broadcast it."
   ],
   [
    "A",
    "angry",
    "You announce every stretch like the night owes you an audience."
   ],
   [
    "Q",
    "shock",
    "It's a yawn, {A}! Didn't know being sleepy needed your sign-off."
   ],
   [
    "A",
    "calm",
    "Keep the racket down. I can hear you wasting air from here."
   ]
  ]
 },
 {
  "id": "C27",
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
    "Sit back down. Cutting the watch short throws away the rest we paid for."
   ],
   [
    "A",
    "angry",
    "Quit clocking me. I don't need your leave to stand up."
   ],
   [
    "S",
    "thinking",
    "You are limping on your left heel. Ten more minutes fixes that."
   ],
   [
    "A",
    "tired",
    "Call it wasted if you want. I'll sit five."
   ]
  ]
 },
 {
  "id": "C28",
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
    "My sock has a window now. Hello, toe! Didn't know you wanted out."
   ],
   [
    "S",
    "tired",
    "Swap socks before we march. Bare skin against leather buys a blister."
   ],
   [
    "Q",
    "shock",
    "A blister? That's rude. I thought the little window was free of charge."
   ],
   [
    "S",
    "calm",
    "Nothing down here is free. Change it now."
   ]
  ]
 },
 {
  "id": "C29",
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
    "It's warmer on my side of the fire. I'll scoot over if you want the spot."
   ],
   [
    "A",
    "angry",
    "Keep your charity. I don't need you hovering over me like a nurse."
   ],
   [
    "Q",
    "sad",
    "I just had extra heat, {A}. Wasn't trying to keep score."
   ],
   [
    "A",
    "calm",
    "Keep the seat. I'm fine where I am."
   ]
  ]
 },
 {
  "id": "C30",
  "context": "camp",
  "speakers": [
   "Q",
   "S"
  ],
  "gate": null,
  "lines": [
   [
    "Q",
    "tired",
    "There's a knot in my hair. Pretty sure it's built a house in there."
   ],
   [
    "S",
    "calm",
    "Stop yanking at it. Work from the ends or you will pull it tighter."
   ],
   [
    "Q",
    "happy",
    "Okay, okay—gentle hands! No need to make the tenant angrier."
   ]
  ]
 },
 {
  "id": "A25",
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
    "Ugh—my mouth feels like I chewed gravel. There's zero spit left in there."
   ],
   [
    "S",
    "calm",
    "Breathe through your nose for a minute before you grab the flask."
   ],
   [
    "Q",
    "happy",
    "Fine. Though my tongue's filing a formal protest against this dust."
   ]
  ]
 },
 {
  "id": "A26",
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
    "Whoa—almost sat down without meaning to! Foot slipped, caught it. I'm still up!"
   ],
   [
    "A",
    "angry",
    "Almost isn't a win. You keep your stance like you barely belong on it."
   ],
   [
    "Q",
    "angry",
    "I caught myself before it swung! That counts as staying on my feet."
   ],
   [
    "A",
    "calm",
    "Watch the flagstones next time. I won't haul you up when luck runs out."
   ]
  ]
 },
 {
  "id": "A27",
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
    "Your knuckles are white on the grip. The fight ended ten seconds ago."
   ],
   [
    "A",
    "angry",
    "Quit studying my hands. I'm not a diagram for you to read."
   ],
   [
    "S",
    "calm",
    "Cramped fingers drop weapons in the next room. Unclench them."
   ],
   [
    "A",
    "tired",
    "Look somewhere else. I'll open my hand when I'm ready."
   ]
  ]
 },
 {
  "id": "A28",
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
    "Ow—there's a stitch in my side. It keeps poking me every time I breathe."
   ],
   [
    "S",
    "calm",
    "Slow your breath and drop your shoulders. Fighting it only locks it tighter."
   ],
   [
    "Q",
    "tired",
    "Slow breaths... okay. Tell my ribs they can stop complaining now."
   ],
   [
    "S",
    "thinking",
    "Give it half a minute. We are not moving yet."
   ]
  ]
 },
 {
  "id": "A29",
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
    "Ow—elbow met the wall! It's buzzing like crazy. Very proud of itself."
   ],
   [
    "A",
    "angry",
    "You fuss over every bruise and forget what put it there. Soft."
   ],
   [
    "Q",
    "angry",
    "I can mention a knock without being made of glass, {A}."
   ],
   [
    "A",
    "tired",
    "Keep the sting to yourself. Your elbow doesn't need an audience."
   ]
  ]
 },
 {
  "id": "A30",
  "context": "after-fight",
  "speakers": [
   "S",
   "A"
  ],
  "gate": null,
  "lines": [
   [
    "S",
    "shock",
    "That gouge on your shoulder guard is deep. Closer than it looked."
   ],
   [
    "A",
    "angry",
    "Don't turn a scuff into a lecture. I was standing under it."
   ],
   [
    "S",
    "calm",
    "The plate caught the edge so your ribs did not. Check the strap."
   ],
   [
    "A",
    "tired",
    "Plate did its job. Leave the mark alone."
   ]
  ]
 },
 {
  "id": "T22",
  "context": "tavern",
  "speakers": [
   "Q",
   "S"
  ],
  "gate": null,
  "lines": [
   [
    "Q",
    "scared",
    "Brr! Something icy just slid down my collar. Did a ghost walk past?"
   ],
   [
    "S",
    "calm",
    "The door frame leaks a draft straight across this bench."
   ],
   [
    "Q",
    "laugh",
    "Oh, good—just cheap carpentry! Still, can we steal a seat by the hearth?"
   ],
   [
    "S",
    "happy",
    "Gladly. Move before someone else takes it."
   ]
  ]
 },
 {
  "id": "T23",
  "context": "tavern",
  "speakers": [
   "Q",
   "A"
  ],
  "gate": null,
  "lines": [
   [
    "Q",
    "thinking",
    "There's an old mug ring in the wood. Wonder who sat here for hours."
   ],
   [
    "A",
    "angry",
    "Stare at stained timber all night and learn nothing. Empty head."
   ],
   [
    "Q",
    "angry",
    "I'm just daydreaming, {A}! Doesn't mean my brain's turned off."
   ],
   [
    "A",
    "tired",
    "Quit fussing over a stain. Drink up or sit still."
   ]
  ]
 },
 {
  "id": "T24",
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
    "That corner table is drowning us out. A quieter bench makes sense."
   ],
   [
    "A",
    "angry",
    "I sat down once. I'm not hopping seats because you hate noise."
   ],
   [
    "S",
    "calm",
    "I do not hate noise. I dislike repeating myself three times."
   ],
   [
    "A",
    "calm",
    "Let them shout. I'm staying put."
   ]
  ]
 },
 {
  "id": "T25",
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
    "Sixteen bottles on that shelf. Wait—seventeen! Missed the stubby one."
   ],
   [
    "S",
    "tired",
    "Counting bottles will not bring our gear off the bench any sooner, {Q}."
   ],
   [
    "Q",
    "laugh",
    "I know! I'm just keeping the shelf honest while we wait."
   ]
  ]
 },
 {
  "id": "T26",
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
    "Trade me a riddle while we wait? Something quick to kill the clock."
   ],
   [
    "A",
    "angry",
    "Riddles are for kids who can't sit still. Only a fool asks for one."
   ],
   [
    "Q",
    "angry",
    "A simple no works fine, {A}. You don't have to call me stupid."
   ],
   [
    "A",
    "tired",
    "Keep your games. I'll sit here without being entertained."
   ]
  ]
 },
 {
  "id": "T27",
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
    "The forge glow is still bright. They are not finished yet."
   ],
   [
    "A",
    "angry",
    "I can see the fire. Talking about it won't get us out the door."
   ],
   [
    "S",
    "calm",
    "When the glare drops to dull red, we collect our gear and go."
   ],
   [
    "A",
    "tired",
    "Let it drop on its own time. I'm not thanking you for watching it."
   ]
  ]
 }
];
const seenKey=id=>"batch5-"+id;
function install(S,R,H,M){
 const seq=S.rpg.s6.sequential;
 function gate(t,s,l){switch(t.gate){
  // These scene observations do not exist; retain the lines without inventing flags.
  case "smoke-clothes":case "hole-sock":case "hair-tangle":
  case "armor-scuff":case "draft-seat":return false;
  default:return true;
 }}
 seq.add(TALKS,seenKey,gate);
 return {gate};
}
if(typeof module!=="undefined"&&module.exports)module.exports={TALKS,seenKey,install};
if(root.SOTA&&root.SOTA.rpg&&root.SOTA.rpg.s6)install(root.SOTA,root.RPG,root.S6H,root.MAZE);
})(typeof window!=="undefined"?window:globalThis);
