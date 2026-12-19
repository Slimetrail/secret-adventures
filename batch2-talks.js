/* Checked sequential batch 2; spoken lines are separate from locked picker pools. */
(function(root){"use strict";
const TALKS=[
 {
  "id": "C7",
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
    "Everything was way easier to carry before I put it down. Can't we pack later?"
   ],
   [
    "S",
    "calm",
    "You have rested. Waiting will not make your pack lighter."
   ],
   [
    "Q",
    "happy",
    "Fine, I'll pack—hand it over before I talk myself into a nap."
   ]
  ]
 },
 {
  "id": "C8",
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
    "I'll roll the bedding. Look, two willing hands. No waiting."
   ],
   [
    "A",
    "angry",
    "Two extra hands means a mess I have to undo."
   ],
   [
    "Q",
    "shock",
    "Hey! You haven't even let me touch it yet."
   ],
   [
    "A",
    "calm",
    "Touch it, then. Every crooked fold is yours to fix."
   ]
  ]
 },
 {
  "id": "C9",
  "context": "camp",
  "speakers": [
   "S",
   "A"
  ],
  "gate": "rations",
  "lines": [
   [
    "S",
    "calm",
    "These two portions match. Take either one."
   ],
   [
    "A",
    "angry",
    "I have eyes. I can see how thin the share is."
   ],
   [
    "S",
    "thinking",
    "That is half of what we carry. No larger portion exists."
   ],
   [
    "A",
    "tired",
    "Keep the tally. Counting crumbs never filled a stomach."
   ]
  ]
 },
 {
  "id": "C10",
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
    "Brr. I liked this spot better when my teeth weren't knocking."
   ],
   [
    "S",
    "thinking",
    "The wood burned down to ash. Embers will not hold the cold off."
   ],
   [
    "Q",
    "happy",
    "On it. I'd rather hear a crackle than my own jaw."
   ]
  ]
 },
 {
  "id": "C11",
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
    "It's awfully quiet. I could tell you a story—ooh, now I have to pick one."
   ],
   [
    "A",
    "angry",
    "Pick silence. Nothing out of your mouth has ever improved it."
   ],
   [
    "Q",
    "angry",
    "You don't have to like my chatter. Doesn't make me a pest."
   ],
   [
    "A",
    "tired",
    "Save your breath. I want the quiet back."
   ]
  ]
 },
 {
  "id": "C12",
  "context": "camp",
  "speakers": [
   "Q",
   "S"
  ],
  "gate": "drink",
  "lines": [
   [
    "Q",
    "happy",
    "Here. A grand, generous sip. Well, a sip. Take it before I oversell it."
   ],
   [
    "S",
    "calm",
    "A small one. We still need water for the next stretch."
   ],
   [
    "Q",
    "laugh",
    "One modest, heroic sip, coming right up. Stopper's going back in."
   ]
  ]
 },
 {
  "id": "A7",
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
    "I was going to say—oh! Lost my breath and the joke at once."
   ],
   [
    "S",
    "tired",
    "Catch your air first. You are clipping your own words in half."
   ],
   [
    "Q",
    "laugh",
    "Ha—fair! I'll save the punchline till my lungs clock back in."
   ]
  ]
 },
 {
  "id": "A8",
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
    "My hands still haven't settled. Funny how my mouth's ready first."
   ],
   [
    "A",
    "angry",
    "Ready to babble. You dropped your guard the second it fell."
   ],
   [
    "Q",
    "angry",
    "I'm talking to you, {A}. My eyes are still on the hall."
   ],
   [
    "A",
    "calm",
    "Keep them there. Your mouth hasn't earned my trust."
   ]
  ]
 },
 {
  "id": "A9",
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
    "You spent half your wind hauling back from those wide swings."
   ],
   [
    "A",
    "angry",
    "Sloppy work. I know what I did."
   ],
   [
    "S",
    "calm",
    "The openings were narrower than your reach. Shorter cuts would hold."
   ],
   [
    "A",
    "sad",
    "I saw the openings. Swung wide anyway."
   ]
  ]
 },
 {
  "id": "A10",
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
    "Hold your arm out. Tell me that's dust. Dust is my favorite injury."
   ],
   [
    "S",
    "calm",
    "A surface scrape. Nothing deeper underneath."
   ],
   [
    "Q",
    "happy",
    "Phew. I'll take a scrape over whatever my brain just pictured."
   ]
  ]
 },
 {
  "id": "A11",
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
    "Ha—sorry! That laugh just slipped out. My nerves are still buzzing."
   ],
   [
    "A",
    "angry",
    "Listen to yourself. Too rattled to keep even that shut."
   ],
   [
    "Q",
    "angry",
    "A laugh got out, {A}. I didn't fold. Big difference."
   ]
  ]
 },
 {
  "id": "A12",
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
    "Wait. Let the echoes die so I can hear what is behind them."
   ],
   [
    "A",
    "angry",
    "Looking for an excuse to stall? Now you're chasing ghosts."
   ],
   [
    "S",
    "calm",
    "Echoes hide footsteps. Three seconds of quiet separates the two."
   ],
   [
    "A",
    "tired",
    "Three seconds, then. Don't drag this out to feed your nerves."
   ]
  ]
 },
 {
  "id": "T1",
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
    "Ooh. My feet just handed all their work to this chair. Very generous."
   ],
   [
    "S",
    "calm",
    "Keep the weight off them. This stop is meant for recovery."
   ],
   [
    "Q",
    "laugh",
    "Don't worry, the chair's hired. My feet aren't asking for the job back."
   ]
  ]
 },
 {
  "id": "T2",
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
    "There's so much to look at in here! I keep getting halfway round and starting over."
   ],
   [
    "A",
    "angry",
    "Gawking again. Can't enter a room without advertising an empty head."
   ],
   [
    "Q",
    "shock",
    "It's called curiosity! My head's got room for more than scowls."
   ],
   [
    "A",
    "tired",
    "Look without gaping. You look like an easy mark."
   ]
  ]
 },
 {
  "id": "T3",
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
    "Once our breathing settles, another hour here buys us very little."
   ],
   [
    "A",
    "angry",
    "So I sit till you say I'm rested? Keep that leash to yourself."
   ],
   [
    "S",
    "calm",
    "Judge your own legs. I am only noting when the stop stops helping."
   ],
   [
    "A",
    "tired",
    "Leave my legs out of it. I don't need you timing my fatigue."
   ]
  ]
 },
 {
  "id": "T4",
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
    "Listen to all that clatter. Even the cups sound excited."
   ],
   [
    "S",
    "tired",
    "They are louder than you are. I missed the first half of that sentence."
   ],
   [
    "Q",
    "laugh",
    "Oh, the cups are winning! Hang on, I'll lean in and beat them."
   ]
  ]
 },
 {
  "id": "T5",
  "context": "tavern",
  "speakers": [
   "Q",
   "A"
  ],
  "gate": "pay",
  "lines": [
   [
    "Q",
    "happy",
    "There—paid up. I'll tuck the change away before it gets ideas."
   ],
   [
    "A",
    "angry",
    "As if you'd notice it gone. You're sloppy with anything worth keeping."
   ],
   [
    "Q",
    "angry",
    "I counted every coin before it hit my pouch. Nothing's missing—check if you want."
   ],
   [
    "A",
    "calm",
    "Keep counting. One neat minute doesn't make you reliable."
   ]
  ]
 },
 {
  "id": "T6",
  "context": "tavern",
  "speakers": [
   "Q",
   "S"
  ],
  "gate": "food",
  "lines": [
   [
    "Q",
    "happy",
    "Mmm. I was going to talk between bites. That's way less tempting now."
   ],
   [
    "S",
    "calm",
    "It is an ordinary plate. Eat for the road, not the seasoning."
   ],
   [
    "Q",
    "laugh",
    "Ordinary can still taste good! You're allowed to enjoy one bite, {S}."
   ]
  ]
 },
 {
  "id": "T7",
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
    "How is it still not done? I've run out of ways to cross my ankles."
   ],
   [
    "S",
    "calm",
    "Good work takes the time it takes. Fidgeting will not hurry the bench."
   ],
   [
    "Q",
    "happy",
    "No shortcuts through my ankles, huh? Fine, I'll sit like a statue."
   ]
  ]
 },
 {
  "id": "T8",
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
    "Still going. I can wait a bit more, though my knees might file a complaint."
   ],
   [
    "A",
    "angry",
    "Of course you can. You've never valued a minute enough to resent losing it."
   ],
   [
    "Q",
    "angry",
    "Something's getting made! Waiting for good gear isn't wasted time."
   ],
   [
    "A",
    "tired",
    "Tell yourself that. You'll excuse any delay that lets you sit."
   ]
  ]
 },
 {
  "id": "T9",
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
    "Stopping the craft now throws away the work already finished."
   ],
   [
    "A",
    "angry",
    "And I pay for the rest by rotting on this bench. Neat bargain."
   ],
   [
    "S",
    "thinking",
    "We all lose the same minutes. Walking out adds a loss for nothing."
   ],
   [
    "A",
    "tired",
    "Keep your ledger. Doesn't make this wait any less foul."
   ]
  ]
 }
];
const seenKey=id=>"batch2-"+id;
function install(S,R,H,M){
 const api=S.rpg.s6,seq=api.sequential,oldTavern=H.tavern,oldShop=H.shop,oldCraft=H.craft;
 const bags=l=>l.party.flatMap(c=>c.bag||[]);
 const drink=id=>["i_water","potion","ether"].includes(id);
 const food=id=>id==="ration"||drink(id)||(R.ITEMS[id]&&R.ITEMS[id].slot==="dish");
 function gate(t,s,l,event){switch(t.gate){
  case "rations":return bags(l).includes("ration");
  case "drink":return bags(l).some(drink);
  // No live fire-down/cold observation or loud-room state exists in this build.
  // Do not substitute tent wear, zone darkness, music, or a new story flag.
  case "fire-cold":case "loud":return false;
  case "pay":return event==="pay";
  case "food":return bags(l).some(food);
  default:return true;
 }}
 seq.add(TALKS,seenKey,gate);
 const key=(t,l)=>t+":"+l.steps;
 const bg=t=>({bg:S.rpg.s5.tavernBg(t)});
 function here(){const p=S.state&&S.state();return p&&M?M.taverns.findIndex(c=>c[0]===p.x&&c[1]===p.y):-1;}
 H.tavern=t=>{const s=api.st(),l=S.rpg.live();if(!s||!l)return oldTavern(t);
  const vk=key(t,l);if(s.batch2Visit&&s.batch2Visit.key===vk)return;
  // Honor the original visit guard for saves made before this module existed.
  if(s.visit===vk){s.batch2Visit={key:vk,used:true};return;}
  const visit=s.batch2Visit={key:vk,used:false};
  if(seq.run("tavern",null,bg(t))){visit.used=true;s.visit=vk;s.shopN=0;return;}
  const before=Object.keys(s.seen).length;oldTavern(t);
  // An old picker fallback consumes this stop too, but an exhausted pool does not.
  visit.used=Object.keys(s.seen).length>before;
 };
 H.shop=()=>{const s=api.st(),l=S.rpg.live(),t=here(),v=s&&s.batch2Visit;
  if(l&&t>=0&&v&&v.key===key(t,l)&&!v.used&&seq.run("tavern","pay",bg(t))){v.used=true;return;}
  if(oldShop)return oldShop();
 };
 // party.js dispatches only successful tavern crafts, never camp food attempts.
 H.craft=(kind,t)=>{if(!["food","armor","ore","weapons"].includes(kind)||!Number.isInteger(t)||t<0)return;
  if(!seq.run("craft-wait",null,bg(t))&&oldCraft)return oldCraft(kind,t);
 };
 return {gate,here};
}
if(typeof module!=="undefined"&&module.exports)module.exports={TALKS,seenKey,install};
if(root.SOTA&&root.SOTA.rpg&&root.SOTA.rpg.s6)install(root.SOTA,root.RPG,root.S6H,root.MAZE);
})(typeof window!=="undefined"?window:globalThis);
