/* DATA: Secret Adventures branching dialogue decision tree (Jeremy t3078u / t3082u / t3181u / t3215u; WORK COPY, not live). */
/* 174 nodes: 64 base + 20 zone + 24 back-fill + 34 hurt-camp Z1-Z2 + 32 path-gated hurt-camp (prog, wall and dad flags from WO-SA-BRANCH-FLAGS). */
(function(root){"use strict";
const NODES=[
  {
    "id": "camp-hurt-q-01",
    "category": "camp",
    "trigger": "camp",
    "partySubset": "Q",
    "campState": "hurt",
    "artId": null,
    "companion": "Q",
    "minBond": 0,
    "minZone": 1,
    "maxZone": 5,
    "requiresRevealed": null,
    "requiresFlags": [],
    "opener": [
      [
        "Q",
        "tired",
        "Ow. Okay. Sitting down was a mistake. My scraped palm stings way louder when I sit."
      ],
      [
        "H",
        "calm",
        "Let me see that palm."
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "Hold still. I'll wrap your palm.",
        "tone": "warm",
        "bondDelta": {
          "Q": 1
        },
        "setFlags": [
          "camp_mira_bandaged"
        ],
        "reply": [
          [
            "H",
            "calm",
            "Hold still."
          ],
          [
            "Q",
            "calm",
            "I'm holding still! This is me, holding very still."
          ],
          [
            "Q",
            "happy",
            "...Okay, that's actually nice. You're weirdly good at this, {H}."
          ]
        ]
      },
      {
        "id": "b",
        "label": "You jumped in front of me.",
        "tone": "steady",
        "bondDelta": {
          "Q": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "thinking",
            "You jumped in front of me."
          ],
          [
            "Q",
            "laugh",
            "Did I? Huh. Must've tripped forward. Very fast."
          ],
          [
            "Q",
            "calm",
            "Don't make it a thing, {H}. I'd do it again. Probably."
          ]
        ]
      },
      {
        "id": "c",
        "label": "Next fight, stay behind me.",
        "tone": "protective",
        "bondDelta": {
          "Q": -1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "calm",
            "Next fight, stay behind me."
          ],
          [
            "Q",
            "angry",
            "Behind you? What am I, a spare cloak? I'm the fun one!"
          ],
          [
            "Q",
            "tired",
            "Fine. Maybe beside you. Beside's allowed."
          ]
        ]
      }
    ]
  },
  {
    "id": "camp-hurt-q-02",
    "category": "camp",
    "trigger": "camp",
    "partySubset": "Q",
    "campState": "hurt",
    "artId": null,
    "companion": "Q",
    "minBond": 1,
    "minZone": 1,
    "maxZone": 5,
    "requiresRevealed": null,
    "requiresFlags": [],
    "opener": [
      [
        "Q",
        "sad",
        "My knee's all purple. Purple's my color, but not like this."
      ],
      [
        "Q",
        "tired",
        "Can we just... sit here a bit? No questing. Questing's cancelled."
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "Cancelled. We'll sit.",
        "tone": "warm",
        "bondDelta": {
          "Q": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "calm",
            "Cancelled."
          ],
          [
            "Q",
            "happy",
            "Ha! You agreed. Somebody write it down, I'm framing it."
          ],
          [
            "Q",
            "sad",
            "...Thanks, {H}. Really. Don't tell anyone I got mushy."
          ]
        ]
      },
      {
        "id": "b",
        "label": "Want me to carry you tomorrow?",
        "tone": "teasing",
        "bondDelta": {
          "Q": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "calm",
            "I could carry you tomorrow."
          ],
          [
            "Q",
            "laugh",
            "Ooh, tempting. Bridal style? No, piggyback. I'm picky."
          ],
          [
            "Q",
            "tired",
            "Nah. I'll limp. Limping looks heroic if you squint."
          ]
        ]
      },
      {
        "id": "c",
        "label": "We move at first light.",
        "tone": "blunt",
        "bondDelta": {
          "Q": -1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "calm",
            "We move at first light."
          ],
          [
            "Q",
            "angry",
            "Ugh. You're made of stone, you know that?"
          ],
          [
            "Q",
            "tired",
            "...Wake me when it's light. Or later. Later's good."
          ]
        ]
      }
    ]
  },
  {
    "id": "camp-hurt-qs-01",
    "category": "camp",
    "trigger": "camp",
    "partySubset": "QS",
    "campState": "hurt",
    "artId": null,
    "companion": "S",
    "minBond": 0,
    "minZone": 2,
    "maxZone": 5,
    "requiresRevealed": null,
    "requiresFlags": [],
    "opener": [
      [
        "S",
        "tired",
        "It is a scratch. I kept my sleeve over it all day."
      ],
      [
        "S",
        "thinking",
        "{Q} is asleep. You, however, are bleeding through your glove, {H}."
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "You first. Show me the arm.",
        "tone": "steady",
        "bondDelta": {
          "S": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "calm",
            "You first."
          ],
          [
            "S",
            "calm",
            "Very well. Wrap it, then give me that glove. I insist."
          ],
          [
            "S",
            "thinking",
            "There. Now neither of us is hiding anything."
          ]
        ]
      },
      {
        "id": "b",
        "label": "You hid it all day.",
        "tone": "curious",
        "bondDelta": {
          "S": 1
        },
        "setFlags": [
          "camp_sorrel_hid_cut"
        ],
        "reply": [
          [
            "H",
            "thinking",
            "You hid it all day."
          ],
          [
            "S",
            "thinking",
            "There was nothing to report. A scratch is a scratch."
          ],
          [
            "S",
            "calm",
            "...You noticed. Few do."
          ]
        ]
      },
      {
        "id": "c",
        "label": "Should I wake {Q} to help?",
        "tone": "dry",
        "bondDelta": {
          "S": -1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "calm",
            "Should I wake {Q}?"
          ],
          [
            "S",
            "calm",
            "Please do not. {Q} would narrate the bandage."
          ],
          [
            "S",
            "tired",
            "I would rather bleed quietly."
          ]
        ]
      }
    ]
  },
  {
    "id": "camp-hurt-qs-02",
    "category": "camp",
    "trigger": "camp",
    "partySubset": "QS",
    "campState": "hurt",
    "artId": null,
    "companion": "Q",
    "minBond": 0,
    "minZone": 2,
    "maxZone": 5,
    "requiresRevealed": null,
    "requiresFlags": [],
    "opener": [
      [
        "Q",
        "tired",
        "Ow, ow, ow. Who voted for the hallway with the spikes? Oh, right. Me. I'd like a recount."
      ],
      [
        "S",
        "calm",
        "You did. Loudly."
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "{S}, can you check {Q}'s side?",
        "tone": "steady",
        "bondDelta": {
          "S": 1,
          "Q": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "calm",
            "{S}. {Q}'s side."
          ],
          [
            "S",
            "calm",
            "Bruised. No break. {Q} will be sore and, regrettably, talkative."
          ],
          [
            "Q",
            "laugh",
            "See? {S} cares. In {S}'s own creepy doctor way."
          ]
        ]
      },
      {
        "id": "b",
        "label": "You picked the spikes, {Q}.",
        "tone": "teasing",
        "bondDelta": {
          "Q": -1,
          "S": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "calm",
            "You picked the spikes."
          ],
          [
            "Q",
            "angry",
            "Hey! I picked the shiny hallway. The spikes weren't on the sign."
          ],
          [
            "S",
            "calm",
            "The spikes were visible from the door."
          ]
        ]
      },
      {
        "id": "c",
        "label": "Rest. Both of you.",
        "tone": "warm",
        "bondDelta": {
          "Q": 1,
          "S": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "calm",
            "Rest. Both of you."
          ],
          [
            "Q",
            "tired",
            "Yes, boss. Waking me up's forbidden. Tell {S} that."
          ],
          [
            "S",
            "tired",
            "I intend to be asleep before {Q} finishes the sentence."
          ]
        ]
      }
    ]
  },
  {
    "id": "camp-hurt-qsa-01",
    "category": "camp",
    "trigger": "camp",
    "partySubset": "QSA",
    "campState": "hurt",
    "artId": null,
    "companion": "A",
    "minBond": 0,
    "minZone": 4,
    "maxZone": 5,
    "requiresRevealed": null,
    "requiresFlags": [],
    "opener": [
      [
        "A",
        "tired",
        "Shoulder strap's split where it hit. Leave the shoulder."
      ],
      [
        "A",
        "calm",
        "Strap first. Then I stand watch."
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "Hand me the strap. I'll stitch it.",
        "tone": "steady",
        "bondDelta": {
          "A": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "calm",
            "Hand me the strap."
          ],
          [
            "A",
            "calm",
            "Fine. Tight stitch. It slips when I swing."
          ]
        ]
      },
      {
        "id": "b",
        "label": "You took that blow for {Q}.",
        "tone": "curious",
        "bondDelta": {
          "A": 1
        },
        "setFlags": [
          "camp_brunn_took_blow"
        ],
        "reply": [
          [
            "H",
            "thinking",
            "You took that blow for {Q}."
          ],
          [
            "A",
            "angry",
            "{Q} was in the way. That's all."
          ],
          [
            "A",
            "tired",
            "...Don't tell {Q}."
          ]
        ]
      },
      {
        "id": "c",
        "label": "You're still standing like it's coming back.",
        "tone": "blunt",
        "bondDelta": {
          "A": -1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "thinking",
            "You're still standing like it's coming back."
          ],
          [
            "A",
            "angry",
            "It might."
          ],
          [
            "A",
            "tired",
            "Sit down when it's dead. Not before."
          ]
        ]
      }
    ]
  },
  {
    "id": "camp-hurt-qsa-02",
    "category": "camp",
    "trigger": "camp",
    "partySubset": "QSA",
    "campState": "hurt",
    "artId": null,
    "companion": "Q",
    "minBond": 0,
    "minZone": 4,
    "maxZone": 5,
    "requiresRevealed": null,
    "requiresFlags": [],
    "opener": [
      [
        "Q",
        "tired",
        "Roll call! Everyone's hurt. Great. Love that for us."
      ],
      [
        "A",
        "angry",
        "Quiet. Some of us are trying to bleed in peace."
      ],
      [
        "S",
        "calm",
        "{Q} is hurt, {A}. So is everyone here."
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "I'll take first watch. Sleep.",
        "tone": "protective",
        "bondDelta": {
          "Q": 1,
          "S": 1,
          "A": 1
        },
        "setFlags": [
          "camp_hero_first_watch"
        ],
        "reply": [
          [
            "H",
            "calm",
            "I'll take first watch."
          ],
          [
            "Q",
            "tired",
            "Wake me for second. Or third. Third's nice."
          ],
          [
            "A",
            "calm",
            "Wake me. I don't sleep long."
          ]
        ]
      },
      {
        "id": "b",
        "label": "Who's hurt worst?",
        "tone": "steady",
        "bondDelta": {
          "S": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "calm",
            "Who's worst?"
          ],
          [
            "S",
            "thinking",
            "{A}. He has not sat down since we stopped, which tells me enough."
          ],
          [
            "A",
            "angry",
            "I'm standing because sitting's worse."
          ]
        ]
      },
      {
        "id": "c",
        "label": "{Q}, stop poking {A}.",
        "tone": "dry",
        "bondDelta": {
          "Q": -1,
          "A": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "calm",
            "{Q}. Stop poking {A}."
          ],
          [
            "Q",
            "laugh",
            "I poked him once! For science. Isn't that {S}'s thing?"
          ],
          [
            "S",
            "calm",
            "I do not poke people for science."
          ]
        ]
      }
    ]
  },
  {
    "id": "camp-happy-q-01",
    "category": "camp",
    "trigger": "camp",
    "partySubset": "Q",
    "campState": "happy",
    "artId": null,
    "companion": "Q",
    "minBond": 0,
    "minZone": 1,
    "maxZone": 5,
    "requiresRevealed": null,
    "requiresFlags": [],
    "opener": [
      [
        "Q",
        "happy",
        "Okay, the fire's perfect, the stew's not burnt, and nobody's bleeding. Best day ever?"
      ],
      [
        "H",
        "calm",
        "Best day so far."
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "You cooked this?",
        "tone": "curious",
        "bondDelta": {
          "Q": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "thinking",
            "You cooked this?"
          ],
          [
            "Q",
            "laugh",
            "Don't sound so shocked! I have hidden talents. Very hidden."
          ],
          [
            "Q",
            "happy",
            "Okay, I mostly stirred. But stirring's the hard part."
          ]
        ]
      },
      {
        "id": "b",
        "label": "Best day so far. Agreed.",
        "tone": "warm",
        "bondDelta": {
          "Q": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "calm",
            "Agreed."
          ],
          [
            "Q",
            "happy",
            "Ooh, a whole word of agreement! I'm stitching that on a banner."
          ]
        ]
      },
      {
        "id": "c",
        "label": "Save some for tomorrow.",
        "tone": "steady",
        "bondDelta": {
          "Q": 0
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "calm",
            "Save some for tomorrow."
          ],
          [
            "Q",
            "tired",
            "Boo. Tomorrow can find its own stew. I'm hungry now."
          ],
          [
            "Q",
            "calm",
            "...Fine. One bowl. A small one. Tiny. I'll guard it."
          ]
        ]
      }
    ]
  },
  {
    "id": "camp-happy-q-02",
    "category": "camp",
    "trigger": "camp",
    "partySubset": "Q",
    "campState": "happy",
    "artId": null,
    "companion": "Q",
    "minBond": 1,
    "minZone": 1,
    "maxZone": 5,
    "requiresRevealed": null,
    "requiresFlags": [],
    "opener": [
      [
        "Q",
        "laugh",
        "Hey. Hey, {H}. Watch this. You're gonna love it."
      ],
      [
        "Q",
        "happy",
        "I can make the fire crackle in rhythm if I poke it right. Listen!"
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "I'm listening.",
        "tone": "warm",
        "bondDelta": {
          "Q": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "calm",
            "I'm listening."
          ],
          [
            "Q",
            "happy",
            "See? Pop, pop, crack. That's a song. I wrote it. Just now."
          ],
          [
            "Q",
            "calm",
            "...You're really listening. Huh."
          ]
        ]
      },
      {
        "id": "b",
        "label": "You'll poke your hand in.",
        "tone": "teasing",
        "bondDelta": {
          "Q": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "calm",
            "You'll poke your hand in."
          ],
          [
            "Q",
            "laugh",
            "Only once! Well, twice. The second time was for the encore. That's art."
          ]
        ]
      },
      {
        "id": "c",
        "label": "Get some sleep, {Q}.",
        "tone": "blunt",
        "bondDelta": {
          "Q": -1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "tired",
            "Sleep, {Q}."
          ],
          [
            "Q",
            "sad",
            "Hey! You didn't even wait for the chorus."
          ],
          [
            "Q",
            "tired",
            "Fine. Goodnight, fire. Goodnight, grump. I'm sulking now."
          ]
        ]
      }
    ]
  },
  {
    "id": "camp-happy-qs-01",
    "category": "camp",
    "trigger": "camp",
    "partySubset": "QS",
    "campState": "happy",
    "artId": null,
    "companion": "S",
    "minBond": 1,
    "minZone": 2,
    "maxZone": 5,
    "requiresRevealed": null,
    "requiresFlags": [],
    "opener": [
      [
        "S",
        "calm",
        "{Q} fell asleep mid-sentence. A rare mercy."
      ],
      [
        "H",
        "calm",
        "You look pleased."
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "What were you smiling at?",
        "tone": "curious",
        "bondDelta": {
          "S": 1
        },
        "setFlags": [
          "camp_sorrel_fire_smile"
        ],
        "reply": [
          [
            "H",
            "thinking",
            "What were you smiling at?"
          ],
          [
            "S",
            "thinking",
            "The fire. It burns the same way every night. I find that... steadying."
          ]
        ]
      },
      {
        "id": "b",
        "label": "Enjoy the quiet while it lasts.",
        "tone": "dry",
        "bondDelta": {
          "S": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "calm",
            "Enjoy the quiet."
          ],
          [
            "S",
            "calm",
            "I intend to. {Q} snores in questions, you know."
          ]
        ]
      },
      {
        "id": "c",
        "label": "{Q} has grown on you.",
        "tone": "teasing",
        "bondDelta": {
          "S": -1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "calm",
            "{Q} has grown on you."
          ],
          [
            "S",
            "calm",
            "Moss grows on stone. That does not mean the stone enjoys it."
          ],
          [
            "S",
            "thinking",
            "...Ask me again after another zone."
          ]
        ]
      }
    ]
  },
  {
    "id": "camp-happy-qs-02",
    "category": "camp",
    "trigger": "camp",
    "partySubset": "QS",
    "campState": "happy",
    "artId": null,
    "companion": "Q",
    "minBond": 0,
    "minZone": 2,
    "maxZone": 5,
    "requiresRevealed": null,
    "requiresFlags": [],
    "opener": [
      [
        "Q",
        "happy",
        "Guess what! I found berries. Real ones! Probably. They're real, right?"
      ],
      [
        "S",
        "thinking",
        "Those are redleaf. Edible. Fortunately for you."
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "Good find, {Q}. Pass them round.",
        "tone": "warm",
        "bondDelta": {
          "Q": 1,
          "S": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "calm",
            "Good find."
          ],
          [
            "Q",
            "laugh",
            "Hear that, {S}? Good find! Aren't you gonna write it in your notes?"
          ],
          [
            "S",
            "calm",
            "I will note that the berries were edible. Nothing more."
          ]
        ]
      },
      {
        "id": "b",
        "label": "How did you know they were safe?",
        "tone": "curious",
        "bondDelta": {
          "Q": -1,
          "S": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "thinking",
            "How did you know?"
          ],
          [
            "Q",
            "laugh",
            "I didn't! I was gonna ask {S} after. Or after eating. Same thing."
          ],
          [
            "S",
            "tired",
            "It is not the same thing, {Q}."
          ]
        ]
      },
      {
        "id": "c",
        "label": "{S}, try one.",
        "tone": "teasing",
        "bondDelta": {
          "S": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "calm",
            "{S}. Try one."
          ],
          [
            "S",
            "calm",
            "Very well. ...Sweet. Slightly sour. Acceptable."
          ],
          [
            "Q",
            "happy",
            "Acceptable! From her, that's basically a standing ovation."
          ]
        ]
      }
    ]
  },
  {
    "id": "camp-happy-qsa-01",
    "category": "camp",
    "trigger": "camp",
    "partySubset": "QSA",
    "campState": null,
    "artId": null,
    "companion": "A",
    "minBond": 1,
    "minZone": 4,
    "maxZone": 5,
    "requiresRevealed": null,
    "requiresFlags": [],
    "opener": [
      [
        "A",
        "calm",
        "They're out cold. Fire's low."
      ],
      [
        "H",
        "calm",
        "You haven't slept."
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "I'll sit with you a while.",
        "tone": "warm",
        "bondDelta": {
          "A": 1
        },
        "setFlags": [
          "camp_brunn_fireside"
        ],
        "reply": [
          [
            "H",
            "calm",
            "I'll sit a while."
          ],
          [
            "A",
            "calm",
            "Suit yourself."
          ],
          [
            "A",
            "tired",
            "...Quiet suits you."
          ]
        ]
      },
      {
        "id": "b",
        "label": "Good meal tonight.",
        "tone": "steady",
        "bondDelta": {
          "A": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "calm",
            "Good meal tonight."
          ],
          [
            "A",
            "calm",
            "Hot. That's enough."
          ]
        ]
      },
      {
        "id": "c",
        "label": "Rest. I'll keep watch.",
        "tone": "protective",
        "bondDelta": {
          "A": -1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "calm",
            "Rest. I'll watch."
          ],
          [
            "A",
            "angry",
            "I keep my own watch."
          ],
          [
            "A",
            "tired",
            "...Wake me if the fire dies."
          ]
        ]
      }
    ]
  },
  {
    "id": "camp-happy-qsa-02",
    "category": "camp",
    "trigger": "camp",
    "partySubset": "QSA",
    "campState": null,
    "artId": null,
    "companion": "Q",
    "minBond": 0,
    "minZone": 4,
    "maxZone": 5,
    "requiresRevealed": null,
    "requiresFlags": [],
    "opener": [
      [
        "Q",
        "laugh",
        "Camp games! Everybody plays. Grumbling's not allowed."
      ],
      [
        "A",
        "angry",
        "No."
      ],
      [
        "S",
        "calm",
        "What are the rules, {Q}? Briefly."
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "I'll play.",
        "tone": "warm",
        "bondDelta": {
          "Q": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "calm",
            "I'll play."
          ],
          [
            "Q",
            "happy",
            "Yes! Okay, so, you name a thing you saw today, and I guess if you're lying."
          ],
          [
            "Q",
            "laugh",
            "You're terrible at lying, {H}. That's why you're fun."
          ]
        ]
      },
      {
        "id": "b",
        "label": "{A}, one round.",
        "tone": "teasing",
        "bondDelta": {
          "A": -1,
          "Q": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "calm",
            "{A}. One round."
          ],
          [
            "A",
            "angry",
            "I said no."
          ],
          [
            "S",
            "calm",
            "{Q} asked everyone, {A}. You were not singled out."
          ],
          [
            "Q",
            "tired",
            "...It's fine. Maybe next camp."
          ]
        ]
      },
      {
        "id": "c",
        "label": "Deal me in too, {S}.",
        "tone": "steady",
        "bondDelta": {
          "S": 1,
          "Q": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "calm",
            "{S}?"
          ],
          [
            "S",
            "thinking",
            "I will play. I intend to win."
          ],
          [
            "Q",
            "shock",
            "Wait, she's competitive? Oh no. Oh no."
          ]
        ]
      }
    ]
  },
  {
    "id": "camp-concerned-q-01",
    "category": "camp",
    "trigger": "camp",
    "partySubset": "Q",
    "campState": "concerned",
    "artId": null,
    "companion": "Q",
    "minBond": 0,
    "minZone": 1,
    "maxZone": 5,
    "requiresRevealed": null,
    "requiresFlags": [],
    "opener": [
      [
        "Q",
        "scared",
        "Did you hear that? Something scraped. Out there. I don't like it."
      ],
      [
        "H",
        "calm",
        "I heard it."
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "Stay close to the fire.",
        "tone": "protective",
        "bondDelta": {
          "Q": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "calm",
            "Stay close to the fire."
          ],
          [
            "Q",
            "scared",
            "Close is good. Closer's better. Can I sit on your side?"
          ],
          [
            "Q",
            "tired",
            "...Just till it stops. I'm not scared. Mostly."
          ]
        ]
      },
      {
        "id": "b",
        "label": "Probably a loose stone.",
        "tone": "steady",
        "bondDelta": {
          "Q": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "thinking",
            "Probably a loose stone."
          ],
          [
            "Q",
            "thinking",
            "Stones don't scrape on purpose. Do they? Don't answer that."
          ]
        ]
      },
      {
        "id": "c",
        "label": "I'll go look.",
        "tone": "blunt",
        "bondDelta": {
          "Q": -1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "calm",
            "I'll look."
          ],
          [
            "Q",
            "scared",
            "Alone? Nope. Nope, nope. I'm coming. Quietly. Ish."
          ]
        ]
      }
    ]
  },
  {
    "id": "camp-concerned-q-02",
    "category": "camp",
    "trigger": "camp",
    "partySubset": "Q",
    "campState": "concerned",
    "artId": null,
    "companion": "Q",
    "minBond": 1,
    "minZone": 1,
    "maxZone": 5,
    "requiresRevealed": null,
    "requiresFlags": [],
    "opener": [
      [
        "Q",
        "thinking",
        "Hey, {H}. What if we get out of the maze and it's just... quiet? No campfire. No us."
      ],
      [
        "Q",
        "sad",
        "I keep thinking about walking off alone after. Dumb, right?"
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "Not dumb. Tell me more.",
        "tone": "warm",
        "bondDelta": {
          "Q": 1
        },
        "setFlags": [
          "camp_mira_asked_weird"
        ],
        "reply": [
          [
            "H",
            "calm",
            "Tell me more."
          ],
          [
            "Q",
            "sad",
            "Just... I got used to hearing you all breathe at night. What do I do with quiet?"
          ],
          [
            "Q",
            "thinking",
            "Forget it. It's fine. I'll find some noise."
          ]
        ]
      },
      {
        "id": "b",
        "label": "You'll be loud enough for both of us.",
        "tone": "teasing",
        "bondDelta": {
          "Q": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "calm",
            "You'll be loud enough for both of us."
          ],
          [
            "Q",
            "laugh",
            "Rude! True. But rude."
          ],
          [
            "Q",
            "sad",
            "...Okay. Maybe loud is a plan."
          ]
        ]
      },
      {
        "id": "c",
        "label": "Sleep on it.",
        "tone": "guarded",
        "bondDelta": {
          "Q": -1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "tired",
            "Sleep on it."
          ],
          [
            "Q",
            "tired",
            "Yeah. Sure. I'll sleep on it. If the quiet lets me."
          ]
        ]
      }
    ]
  },
  {
    "id": "camp-concerned-qs-01",
    "category": "camp",
    "trigger": "camp",
    "partySubset": "QS",
    "campState": "concerned",
    "artId": null,
    "companion": "S",
    "minBond": 0,
    "minZone": 2,
    "maxZone": 5,
    "requiresRevealed": null,
    "requiresFlags": [],
    "opener": [
      [
        "S",
        "thinking",
        "The stone by the fire has marks. Fresh ones."
      ],
      [
        "H",
        "calm",
        "{Q} is on watch. What do you see?"
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "Show me.",
        "tone": "curious",
        "bondDelta": {
          "S": 1
        },
        "setFlags": [
          "camp_sorrel_fresh_marks"
        ],
        "reply": [
          [
            "H",
            "calm",
            "Show me."
          ],
          [
            "S",
            "thinking",
            "Here. Three lines, cut clean. Nothing in this maze cuts clean by accident."
          ]
        ]
      },
      {
        "id": "b",
        "label": "Could {Q} have made them?",
        "tone": "dry",
        "bondDelta": {
          "S": 0
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "calm",
            "Could {Q} have made them?"
          ],
          [
            "S",
            "calm",
            "{Q} scratches initials on everything. These are not initials."
          ]
        ]
      },
      {
        "id": "c",
        "label": "We'll look in the morning.",
        "tone": "steady",
        "bondDelta": {
          "S": -1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "tired",
            "Morning."
          ],
          [
            "S",
            "calm",
            "In the morning the light will differ. So might the marks."
          ],
          [
            "S",
            "tired",
            "But very well."
          ]
        ]
      }
    ]
  },
  {
    "id": "camp-concerned-qs-02",
    "category": "camp",
    "trigger": "camp",
    "partySubset": "QS",
    "campState": "concerned",
    "artId": null,
    "companion": "S",
    "minBond": 1,
    "minZone": 3,
    "maxZone": 5,
    "requiresRevealed": null,
    "requiresFlags": [],
    "opener": [
      [
        "Q",
        "tired",
        "I'm gonna sleep. Wake me if anything eats anyone."
      ],
      [
        "S",
        "thinking",
        "The next stretch is longer than the maps suggest, {H}."
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "Long is fine. We'll make it fun, {Q}.",
        "tone": "playful",
        "bondDelta": {
          "Q": 1,
          "S": -1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "calm",
            "Long is fine. We'll make it fun."
          ],
          [
            "Q",
            "happy",
            "See, {S}? Fun! I vote fun."
          ],
          [
            "S",
            "tired",
            "Fun will not shorten the road, {H}. Planning might."
          ]
        ]
      },
      {
        "id": "b",
        "label": "You've come through worse.",
        "tone": "steady",
        "bondDelta": {
          "S": 1,
          "Q": -1
        },
        "setFlags": [
          "camp_sorrel_through_worse"
        ],
        "reply": [
          [
            "H",
            "calm",
            "You've come through worse."
          ],
          [
            "S",
            "sad",
            "I have. Others did not."
          ],
          [
            "Q",
            "sad",
            "Worse? Okay, now I'm not sleeping."
          ],
          [
            "S",
            "calm",
            "...We will plan carefully. That is what I can offer."
          ]
        ]
      },
      {
        "id": "c",
        "label": "Then we ration.",
        "tone": "blunt",
        "bondDelta": {
          "S": 1
        },
        "setFlags": [
          "camp_qs_ration_plan"
        ],
        "reply": [
          [
            "H",
            "calm",
            "Then we ration."
          ],
          [
            "S",
            "calm",
            "Agreed. I will count the stores at dawn."
          ],
          [
            "Q",
            "tired",
            "Rationing. Ugh. Wake me after the counting."
          ]
        ]
      }
    ]
  },
  {
    "id": "camp-concerned-qsa-01",
    "category": "camp",
    "trigger": "camp",
    "partySubset": "QSA",
    "campState": "concerned",
    "artId": null,
    "companion": "A",
    "minBond": 1,
    "minZone": 4,
    "maxZone": 5,
    "requiresRevealed": null,
    "requiresFlags": [],
    "opener": [
      [
        "A",
        "calm",
        "Something moved past the light. Twice."
      ],
      [
        "H",
        "calm",
        "The others are sleeping."
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "We'll watch together.",
        "tone": "steady",
        "bondDelta": {
          "A": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "calm",
            "We watch together."
          ],
          [
            "A",
            "calm",
            "You take left."
          ]
        ]
      },
      {
        "id": "b",
        "label": "What do you think it was?",
        "tone": "curious",
        "bondDelta": {
          "A": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "thinking",
            "What was it?"
          ],
          [
            "A",
            "calm",
            "Big. Careful. It knew we were here."
          ],
          [
            "A",
            "calm",
            "It didn't come closer. Yet."
          ]
        ]
      },
      {
        "id": "c",
        "label": "Wake the others.",
        "tone": "protective",
        "bondDelta": {
          "A": -1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "calm",
            "Wake them."
          ],
          [
            "A",
            "angry",
            "And have them panic in the dark? No."
          ],
          [
            "A",
            "tired",
            "Let them sleep. We watch."
          ]
        ]
      }
    ]
  },
  {
    "id": "camp-concerned-qsa-02",
    "category": "camp",
    "trigger": "camp",
    "partySubset": "QSA",
    "campState": "concerned",
    "artId": null,
    "companion": "A",
    "minBond": 0,
    "minZone": 4,
    "maxZone": 5,
    "requiresRevealed": null,
    "requiresFlags": [],
    "opener": [
      [
        "S",
        "thinking",
        "The corridor ahead splits three ways. None of them are marked."
      ],
      [
        "Q",
        "scared",
        "Cool. I love a mystery. I hate a mystery. Both."
      ],
      [
        "A",
        "calm",
        "Pick one. Standing here wastes the light."
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "{S}, which way feels right?",
        "tone": "curious",
        "bondDelta": {
          "S": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "thinking",
            "{S}?"
          ],
          [
            "S",
            "thinking",
            "The left slopes down. Down tends to lead deeper. That is all I can say."
          ],
          [
            "Q",
            "tired",
            "Deeper. Great. That's my favorite direction. Said nobody."
          ]
        ]
      },
      {
        "id": "b",
        "label": "{A}, your call.",
        "tone": "steady",
        "bondDelta": {
          "A": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "calm",
            "{A}?"
          ],
          [
            "A",
            "calm",
            "Middle. Wider. Room to swing."
          ],
          [
            "S",
            "calm",
            "A reasonable choice, if not a proven one."
          ]
        ]
      },
      {
        "id": "c",
        "label": "We sleep. Decide at dawn.",
        "tone": "warm",
        "bondDelta": {
          "Q": 1,
          "A": -1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "tired",
            "Dawn."
          ],
          [
            "Q",
            "tired",
            "Thank you. My brain's done for today."
          ],
          [
            "A",
            "angry",
            "Dawn. Fine."
          ]
        ]
      }
    ]
  },
  {
    "id": "camp-cb-mira-01",
    "category": "camp",
    "trigger": "camp",
    "partySubset": "Q",
    "campState": "happy",
    "artId": null,
    "companion": "Q",
    "minBond": 1,
    "minZone": 2,
    "maxZone": 5,
    "requiresRevealed": null,
    "requiresFlags": [
      "camp_mira_bandaged"
    ],
    "opener": [
      [
        "Q",
        "happy",
        "Sit. Nope, sit. You wrapped my palm that time, so tonight I'm returning the favor."
      ],
      [
        "Q",
        "laugh",
        "Don't look so scared. I only tied it backwards once. Maybe twice."
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "Alright. Your turn, {Q}.",
        "tone": "warm",
        "bondDelta": {
          "Q": 1
        },
        "setFlags": [
          "camp_mira_returned_care"
        ],
        "reply": [
          [
            "H",
            "calm",
            "Your turn."
          ],
          [
            "Q",
            "happy",
            "Hold still. See? I can do the calm voice too."
          ],
          [
            "Q",
            "laugh",
            "There. Tied it crooked on purpose. So you remember who did it."
          ]
        ]
      },
      {
        "id": "b",
        "label": "I'm fine. Really.",
        "tone": "guarded",
        "bondDelta": {
          "Q": -1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "calm",
            "I'm fine."
          ],
          [
            "Q",
            "angry",
            "Uh-huh. That's what I said, with my palm all scraped. Sit."
          ],
          [
            "Q",
            "tired",
            "...Please? I practiced the knot."
          ]
        ]
      },
      {
        "id": "c",
        "label": "How'd you learn to wrap like that?",
        "tone": "curious",
        "bondDelta": {
          "Q": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "thinking",
            "How'd you learn that?"
          ],
          [
            "Q",
            "thinking",
            "Watched you. You go slow on the sore spots."
          ],
          [
            "Q",
            "calm",
            "Don't say thanks. I'll get weird about it."
          ]
        ]
      }
    ]
  },
  {
    "id": "camp-cb-sorrel-01",
    "category": "camp",
    "trigger": "camp",
    "partySubset": "QS",
    "campState": "happy",
    "artId": null,
    "companion": "S",
    "minBond": 1,
    "minZone": 2,
    "maxZone": 5,
    "requiresRevealed": null,
    "requiresFlags": [
      "camp_sorrel_hid_cut"
    ],
    "opener": [
      [
        "S",
        "calm",
        "The scratch you noticed has closed. I kept the cloth you used."
      ],
      [
        "S",
        "thinking",
        "{Q} is busy with the fire. Here. My spare map copy. I do not hand these to many people."
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "I'll keep it safe.",
        "tone": "warm",
        "bondDelta": {
          "S": 1
        },
        "setFlags": [
          "camp_sorrel_trusted_map"
        ],
        "reply": [
          [
            "H",
            "calm",
            "I'll keep it safe."
          ],
          [
            "S",
            "calm",
            "I expect nothing less."
          ],
          [
            "S",
            "thinking",
            "...Thank you, {H}. For noticing, and for saying little."
          ]
        ]
      },
      {
        "id": "b",
        "label": "Why trust me with it?",
        "tone": "curious",
        "bondDelta": {
          "S": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "thinking",
            "Why me?"
          ],
          [
            "S",
            "calm",
            "Because you saw the cut, and you did not announce it to {Q}."
          ],
          [
            "S",
            "thinking",
            "Discretion is rarer than courage."
          ]
        ]
      },
      {
        "id": "c",
        "label": "Keep your maps, {S}.",
        "tone": "guarded",
        "bondDelta": {
          "S": -1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "calm",
            "Keep your maps."
          ],
          [
            "S",
            "calm",
            "As you wish. I will carry it myself."
          ],
          [
            "S",
            "tired",
            "The offer stands. For now."
          ]
        ]
      }
    ]
  },
  {
    "id": "camp-cb-brunn-01",
    "category": "camp",
    "trigger": "camp",
    "partySubset": "QSA",
    "campState": null,
    "artId": null,
    "companion": "A",
    "minBond": 1,
    "minZone": 4,
    "maxZone": 5,
    "requiresRevealed": null,
    "requiresFlags": [
      "camp_brunn_took_blow"
    ],
    "opener": [
      [
        "A",
        "calm",
        "Shoulder's stiff. Strap held."
      ],
      [
        "Q",
        "laugh",
        "Wait. {A}, did you take that hit for me?"
      ],
      [
        "A",
        "tired",
        "You were in the way. Sit down and eat."
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "{Q} deserved to know, {A}.",
        "tone": "steady",
        "bondDelta": {
          "A": -1,
          "Q": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "calm",
            "{Q} deserved to know."
          ],
          [
            "A",
            "angry",
            "Knew you'd tell."
          ],
          [
            "Q",
            "happy",
            "Too late, grumpy. I know. Thanks."
          ],
          [
            "A",
            "tired",
            "...Eat."
          ]
        ]
      },
      {
        "id": "b",
        "label": "Next time, call me first.",
        "tone": "protective",
        "bondDelta": {
          "A": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "calm",
            "Next time, call me first."
          ],
          [
            "A",
            "calm",
            "Next time, be closer."
          ],
          [
            "S",
            "calm",
            "That is as near to thanks as {A} comes."
          ]
        ]
      },
      {
        "id": "c",
        "label": "Pass {A} the good bowl.",
        "tone": "warm",
        "bondDelta": {
          "A": 1,
          "Q": 1
        },
        "setFlags": [
          "camp_brunn_good_bowl"
        ],
        "reply": [
          [
            "H",
            "calm",
            "{A} gets the good bowl."
          ],
          [
            "Q",
            "happy",
            "Yes! Hero gets the good bowl. Don't argue."
          ],
          [
            "A",
            "tired",
            "...Fine. One bowl."
          ],
          [
            "S",
            "calm",
            "He is not scowling. Do not mention it."
          ]
        ]
      }
    ]
  },
  {
    "id": "art-zone1-01",
    "category": "art",
    "trigger": "wall_art",
    "partySubset": "any",
    "campState": null,
    "artId": "zone1-01-rat-entrance",
    "companion": null,
    "minBond": 0,
    "minZone": 1,
    "maxZone": 1,
    "requiresRevealed": null,
    "requiresFlags": [],
    "opener": [
      [
        "H",
        "shock",
        "A giant rat scratched right by the entrance. Whoever painted this was rattled."
      ],
      [
        "Q",
        "laugh",
        "Aww, it's a welcome rat! Bet he's got better manners than the real ones."
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "Study the shaky brushstrokes.",
        "tone": "curious",
        "bondDelta": {
          "Q": 1
        },
        "setFlags": [
          "art_z1_studied_rat"
        ],
        "reply": [
          [
            "H",
            "thinking",
            "Look at the claws. Someone stayed here long enough to get every scratch right."
          ],
          [
            "Q",
            "happy",
            "Ooh, you're actually squinting at it like a fancy critic! Keep talking, {H}."
          ]
        ]
      },
      {
        "id": "b",
        "label": "Warn that this is a bad omen.",
        "tone": "guarded",
        "bondDelta": {},
        "setFlags": [],
        "reply": [
          [
            "H",
            "scared",
            "Painting vermin at the door feels like a warning to turn back."
          ],
          [
            "Q",
            "tired",
            "Ugh, don't get spooky already! We've barely got dust on our boots."
          ]
        ]
      },
      {
        "id": "c",
        "label": "Move on. Gold comes first.",
        "tone": "blunt",
        "bondDelta": {
          "Q": -1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "calm",
            "Just a wall scrawl. I came down here for gold, so I'm moving on."
          ],
          [
            "Q",
            "angry",
            "Hmph! You're no fun at all when you go all business on me."
          ]
        ]
      }
    ]
  },
  {
    "id": "art-zone1-02",
    "category": "art",
    "trigger": "wall_art",
    "partySubset": "any",
    "campState": null,
    "artId": "zone1-02-slime",
    "companion": null,
    "minBond": 0,
    "minZone": 1,
    "maxZone": 1,
    "requiresRevealed": null,
    "requiresFlags": [],
    "opener": [
      [
        "H",
        "thinking",
        "Same unsteady hand. A slime oozing across the stone while someone scrapes past it."
      ],
      [
        "Q",
        "shock",
        "Ew! Who wakes up in a damp tunnel and thinks, yes, I'll paint a puddle of goo?"
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "Note how exhausted the fighter looks.",
        "tone": "solemn",
        "bondDelta": {
          "Q": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "sad",
            "Whoever drew this kept fighting till they were worn down to scraps."
          ],
          [
            "Q",
            "sad",
            "Aw, poor guy. Somebody should've dragged him home for a nap and hot soup."
          ]
        ]
      },
      {
        "id": "b",
        "label": "Admit slimes still creep you out.",
        "tone": "dry",
        "bondDelta": {
          "Q": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "scared",
            "Nothing with teeth bothers me half as much as something that dissolves boots."
          ],
          [
            "Q",
            "laugh",
            "Ha! Good thing I'm fast, {H}. I'll carry you if your soles melt off!"
          ]
        ]
      },
      {
        "id": "c",
        "label": "Dismiss it as madman scribbles.",
        "tone": "blunt",
        "bondDelta": {},
        "setFlags": [],
        "reply": [
          [
            "H",
            "tired",
            "No point taking advice from a stranger's fever scrawl. Let's go."
          ],
          [
            "Q",
            "calm",
            "Fine, fine. You're the boss, even when you're skipping the weird gallery."
          ]
        ]
      }
    ]
  },
  {
    "id": "art-zone1-03",
    "category": "art",
    "trigger": "wall_art",
    "partySubset": "any",
    "campState": null,
    "artId": "zone1-03-spider-toward-tavern",
    "companion": null,
    "minBond": 0,
    "minZone": 1,
    "maxZone": 1,
    "requiresRevealed": null,
    "requiresFlags": [],
    "opener": [
      [
        "H",
        "scared",
        "A spider stretched over the hallway, pointing straight toward the tavern ahead."
      ],
      [
        "Q",
        "scared",
        "Okay, I'm officially creeped out. Why's it got so many legs on the ceiling?"
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "Promise to keep watch up ahead.",
        "tone": "gentle",
        "bondDelta": {
          "Q": 1
        },
        "setFlags": [
          "art_z1_spider_watch"
        ],
        "reply": [
          [
            "H",
            "calm",
            "Keep eyes on the rafters. I'll check overhead before stepping under."
          ],
          [
            "Q",
            "happy",
            "Ooh, look at you being all protective! Don't mind if I tuck right behind you."
          ]
        ]
      },
      {
        "id": "b",
        "label": "Wonder if the painter was luring folks in.",
        "tone": "curious",
        "bondDelta": {},
        "setFlags": [],
        "reply": [
          [
            "H",
            "thinking",
            "The webs frame the path deeper like an arrow. Like he wanted us to follow."
          ],
          [
            "Q",
            "shock",
            "Wait, he's inviting us in? That's the worst party invite I've ever seen!"
          ]
        ]
      },
      {
        "id": "c",
        "label": "Keep going deeper either way.",
        "tone": "blunt",
        "bondDelta": {
          "Q": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "calm",
            "Spiders or warnings, home needs this gold. I'm going deeper anyway."
          ],
          [
            "Q",
            "happy",
            "That's the stubborn streak I like! Come on, tavern's right around the bend."
          ]
        ]
      }
    ]
  },
  {
    "id": "art-zone2-01",
    "category": "art",
    "trigger": "wall_art",
    "partySubset": "any",
    "campState": null,
    "artId": "zone2-01-no-way-out",
    "companion": null,
    "minBond": 0,
    "minZone": 2,
    "maxZone": 2,
    "requiresRevealed": null,
    "requiresFlags": [],
    "opener": [
      [
        "H",
        "sad",
        "Hallways folding in on themselves with no door anywhere. Every turn sealed shut."
      ],
      [
        "Q",
        "happy",
        "Ooh, moody! He's clearly had a huge breakup with these hallways."
      ],
      [
        "S",
        "tired",
        "Despair is legible here, {Q}, yet legible despair is still rather tiresome to look at."
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "Trace the loops for a real map clue.",
        "tone": "curious",
        "bondDelta": {
          "S": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "thinking",
            "Could these dead ends match the turns we passed, or is it just panic?"
          ],
          [
            "S",
            "calm",
            "Pure panic, I am afraid. Still, checking the geometry first shows decent sense."
          ],
          [
            "Q",
            "tired",
            "Ugh, my eyes are spinning just watching you trace that! Let's find real doors."
          ]
        ]
      },
      {
        "id": "b",
        "label": "Feel for whoever got trapped here.",
        "tone": "solemn",
        "bondDelta": {
          "Q": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "sad",
            "Must be awful when even turning around feels like falling for the same trick."
          ],
          [
            "Q",
            "sad",
            "Yeah, okay, I'm teasing, but I'd hate getting stuck down here alone."
          ],
          [
            "S",
            "calm",
            "Sympathy is harmless enough, provided our boots keep moving forward."
          ]
        ]
      },
      {
        "id": "c",
        "label": "Agree it's bleak and move along.",
        "tone": "blunt",
        "bondDelta": {
          "S": 1,
          "Q": -1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "calm",
            "Staring at dead ends won't open one. Let's leave this room behind."
          ],
          [
            "S",
            "calm",
            "A sensible verdict. Spending a second minute on this wall would be charitable."
          ],
          [
            "Q",
            "angry",
            "Hey, {S}! I didn't even get to pick a favorite brick yet!"
          ]
        ]
      }
    ]
  },
  {
    "id": "art-zone2-02",
    "category": "art",
    "trigger": "wall_art",
    "partySubset": "any",
    "campState": null,
    "artId": "zone2-02-maze-guy-question-mark",
    "companion": null,
    "minBond": 0,
    "minZone": 2,
    "maxZone": 2,
    "requiresRevealed": null,
    "requiresFlags": [],
    "opener": [
      [
        "H",
        "thinking",
        "A tiny figure in the middle of a maze with a giant question mark floating over him."
      ],
      [
        "Q",
        "laugh",
        "Ha! Look at him! He's totally forgotten where he parked his own feet."
      ],
      [
        "S",
        "tired",
        "A lost man beneath a question mark. The notion is obvious, though the hand is steadier than I expected."
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "Say losing 'here' is worse than lost.",
        "tone": "solemn",
        "bondDelta": {
          "Q": 1,
          "S": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "scared",
            "Bad enough to lose the exit. Forgetting where you're even standing is worse."
          ],
          [
            "Q",
            "calm",
            "Ooh, yeah, that's actually kind of chilling when you put it like that, {H}."
          ],
          [
            "S",
            "thinking",
            "A fair distinction. Disorientation that deep erodes judgment quickly."
          ]
        ]
      },
      {
        "id": "b",
        "label": "Joke that you've felt that way here.",
        "tone": "dry",
        "bondDelta": {
          "Q": 1,
          "S": -1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "tired",
            "Honestly, two corridors back I could've posed for this portrait myself."
          ],
          [
            "Q",
            "laugh",
            "I'd paint your hair way cuter than that! Stick figures don't do you justice."
          ],
          [
            "S",
            "tired",
            "Do try to keep track of our turns, {Q}. I prefer not to join his company."
          ]
        ]
      }
    ]
  },
  {
    "id": "art-zone2-03",
    "category": "art",
    "trigger": "wall_art",
    "partySubset": "any",
    "campState": null,
    "artId": "zone2-03-maze-guy-xs",
    "companion": null,
    "minBond": 0,
    "minZone": 2,
    "maxZone": 2,
    "requiresRevealed": null,
    "requiresFlags": [],
    "opener": [
      [
        "H",
        "thinking",
        "Crossed-out marks everywhere around the figure. Someone kept scratching out their own notes."
      ],
      [
        "Q",
        "happy",
        "Ooh, wait, {S}. Feel that? Cold air's sliding out from behind this wall, right under the scratches."
      ],
      [
        "S",
        "shock",
        "A draft, {Q}? Yes, I feel it now. Every scratched mark cancels the one before it, and the wall hides a gap."
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "Wonder if he stopped trusting himself.",
        "tone": "curious",
        "bondDelta": {
          "S": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "scared",
            "He left directions, came back, and crossed them out. Couldn't trust his own hand."
          ],
          [
            "S",
            "thinking",
            "Precisely. Once a traveler doubts their own records, the maze wins."
          ],
          [
            "Q",
            "sad",
            "Aw, that's rough. Can't even fire your own guide when it's you."
          ]
        ]
      },
      {
        "id": "b",
        "label": "Check if the marks count days.",
        "tone": "solemn",
        "bondDelta": {
          "Q": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "sad",
            "Feels like a calendar of bad days. Makes me hope folks at home are holding on."
          ],
          [
            "Q",
            "calm",
            "Hey, we're getting out with full pockets, {H}. Don't go counting gloomy Xs yet."
          ],
          [
            "S",
            "calm",
            "Keep your mind on the corridor ahead. Nostalgia slows the pace."
          ]
        ]
      }
    ]
  },
  {
    "id": "art-zone2-04",
    "category": "art",
    "trigger": "wall_art",
    "partySubset": "any",
    "campState": null,
    "artId": "zone2-04-maze-xs-guy-outside",
    "companion": null,
    "minBond": 0,
    "minZone": 2,
    "maxZone": 2,
    "requiresRevealed": null,
    "requiresFlags": [],
    "opener": [
      [
        "H",
        "shock",
        "The whole maze is scratched through with Xs, and he painted himself standing outside it."
      ],
      [
        "Q",
        "happy",
        "Ooh, he's daydreaming himself free! Shame his boots didn't get the invite."
      ],
      [
        "S",
        "tired",
        "Wishful thinking smeared onto damp limestone, {Q}. Hardly worthy of a pause."
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "Say wanting out doesn't make a door.",
        "tone": "guarded",
        "bondDelta": {
          "S": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "tired",
            "The mind gets impatient and draws its own exits. Feet stay stuck on stone."
          ],
          [
            "S",
            "calm",
            "Correct. Discipline opens passages; daydreaming merely wastes lamp oil."
          ],
          [
            "Q",
            "tired",
            "Whoa, tough crowd, {S}! A little daydreaming never hurt anybody's boots."
          ]
        ]
      },
      {
        "id": "b",
        "label": "Say we'll reach the center for real.",
        "tone": "playful",
        "bondDelta": {
          "Q": 1
        },
        "setFlags": [
          "art_z2_vow_center"
        ],
        "reply": [
          [
            "H",
            "calm",
            "He only drew himself past it. We're going to walk right through to the center."
          ],
          [
            "Q",
            "happy",
            "Yes! That's the spirit, {H}! Let's go poke whatever's hiding in the middle!"
          ],
          [
            "S",
            "calm",
            "Ambition is welcome, so long as our footing matches our confidence."
          ]
        ]
      }
    ]
  },
  {
    "id": "art-zone3-01",
    "category": "art",
    "trigger": "wall_art",
    "partySubset": "any",
    "campState": null,
    "artId": "zone3-01-crystal-defined-monsters",
    "companion": null,
    "minBond": 0,
    "minZone": 3,
    "maxZone": 3,
    "requiresRevealed": null,
    "requiresFlags": [],
    "opener": [
      [
        "H",
        "shock",
        "Wait. That's a crystal spilling out full-grown monsters, just like the ones we fight."
      ],
      [
        "S",
        "shock",
        "Hold everything. This painting is deliberate, sharp, and deeply significant."
      ],
      [
        "Q",
        "tired",
        "Ugh, now the wall art's getting serious, {S}. I liked the goofy rat better."
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "Ask if the crystal breeds monsters.",
        "tone": "scholarly",
        "bondDelta": {
          "S": 1
        },
        "setFlags": [
          "art_z3_crystal_theory"
        ],
        "reply": [
          [
            "H",
            "thinking",
            "Those shapes match what's been jumping us. Is that crystal making them?"
          ],
          [
            "S",
            "happy",
            "An astute deduction! The stone appears to be leaking fully formed creatures."
          ],
          [
            "Q",
            "scared",
            "Can we please not sound excited about a monster faucet, {S}?"
          ]
        ]
      },
      {
        "id": "b",
        "label": "Keep your hand near your weapon.",
        "tone": "guarded",
        "bondDelta": {
          "Q": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "scared",
            "Whatever that crystal spits out shows up ready to kill. Stay sharp."
          ],
          [
            "Q",
            "calm",
            "I'm right beside you, {H}. If one hops off the wall, I'm bolting first though!"
          ],
          [
            "S",
            "calm",
            "Prudent. Observe the detail quickly, then keep your guard raised."
          ]
        ]
      }
    ]
  },
  {
    "id": "art-zone3-02",
    "category": "art",
    "trigger": "wall_art",
    "partySubset": "any",
    "campState": null,
    "artId": "zone3-02-crystal-monsters-eyes-forming",
    "companion": null,
    "minBond": 0,
    "minZone": 3,
    "maxZone": 3,
    "requiresRevealed": null,
    "requiresFlags": [],
    "opener": [
      [
        "H",
        "scared",
        "Half-shaped beasts drifting from the crystal, with bright eyes opening before their limbs."
      ],
      [
        "S",
        "thinking",
        "Fascinating. The leak appears to assemble these creatures mid-emergence."
      ],
      [
        "Q",
        "scared",
        "Nope, nope, {S}! Eyes before bodies is officially where I draw the line!"
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "Ask how fast half-formed ones attack.",
        "tone": "guarded",
        "bondDelta": {
          "S": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "thinking",
            "Undecided on its shape, already staring at us. How soon can something like that bite?"
          ],
          [
            "S",
            "calm",
            "Too soon to gamble on. Still, documenting the stages tells us how the breach works."
          ],
          [
            "Q",
            "tired",
            "If it's got eyes, it's got enough to chase me. Let's not test it!"
          ]
        ]
      },
      {
        "id": "b",
        "label": "Crack a dry joke to ease the chill.",
        "tone": "dry",
        "bondDelta": {
          "Q": 1,
          "S": -1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "calm",
            "At least it's polite enough to open its eyes before trying to eat us."
          ],
          [
            "Q",
            "laugh",
            "Ha! See, {H}, you've got jokes when you're spooked! Do another one!"
          ],
          [
            "S",
            "tired",
            "Levity will not clarify the mechanism, {Q}, though I suppose it calms weak nerves."
          ]
        ]
      }
    ]
  },
  {
    "id": "art-zone3-03",
    "category": "art",
    "trigger": "wall_art",
    "partySubset": "any",
    "campState": null,
    "artId": "zone3-03-crystal-hands-and-monster-shapes",
    "companion": null,
    "minBond": 0,
    "minZone": 3,
    "maxZone": 3,
    "requiresRevealed": null,
    "requiresFlags": [],
    "opener": [
      [
        "H",
        "shock",
        "Hands and monster silhouettes clawing straight out of the crystal's edge."
      ],
      [
        "S",
        "shock",
        "Those hands are drawn with a scholar's patience. I... I would rather they were clumsy. Remarkable, still."
      ],
      [
        "Q",
        "shock",
        "Wait, {S}, you went quiet. Why're there hands mixed in with the monsters? That's creepier!"
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "Point out the wound makes the trouble.",
        "tone": "solemn",
        "bondDelta": {
          "S": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "sad",
            "I'd hoped the crack only drew beasts in. Seeing it build them feels worse."
          ],
          [
            "S",
            "thinking",
            "Unsettling, certainly, yet narrowing the source is the finest lead we have had."
          ],
          [
            "Q",
            "scared",
            "Can we narrow it from three rooms away, {S}? My skin's crawling."
          ]
        ]
      },
      {
        "id": "b",
        "label": "Step back and shake off the stare.",
        "tone": "guarded",
        "bondDelta": {
          "Q": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "scared",
            "Staring at reaching hands on a dungeon wall is how you miss the real ones."
          ],
          [
            "Q",
            "happy",
            "Thank you! Finally someone with survival instincts! Lead the way, {H}."
          ]
        ]
      }
    ]
  },
  {
    "id": "art-zone3-04",
    "category": "art",
    "trigger": "wall_art",
    "partySubset": "any",
    "campState": null,
    "artId": "zone3-04-crystal-hands-only",
    "companion": null,
    "minBond": 0,
    "minZone": 3,
    "maxZone": 3,
    "requiresRevealed": null,
    "requiresFlags": [],
    "opener": [
      [
        "H",
        "thinking",
        "Just hands this time, pushing through the bright surface with nothing else formed yet."
      ],
      [
        "S",
        "thinking",
        "An earlier stage of the same release. Less organized, yet already past containment."
      ],
      [
        "Q",
        "calm",
        "Okay, tiny silver lining: no teeth yet! Still wouldn't shake hands with it."
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "Ask if the painter tried to change it.",
        "tone": "curious",
        "bondDelta": {
          "S": 1
        },
        "setFlags": [
          "art_z3_hands_clue"
        ],
        "reply": [
          [
            "H",
            "thinking",
            "Look how careful the shading is. Whoever broke this wasn't smashing blindly."
          ],
          [
            "S",
            "shock",
            "Astute! He was attempting to alter the crystal, and the leak answered back."
          ],
          [
            "Q",
            "shock",
            "Wait, {S}, somebody poked a glowing rock on purpose? Why's everyone like this?"
          ]
        ]
      },
      {
        "id": "b",
        "label": "Say we shouldn't touch any crystal.",
        "tone": "blunt",
        "bondDelta": {
          "Q": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "calm",
            "Rule for the rest of this trip: nobody touches glowing stone with bare hands."
          ],
          [
            "Q",
            "laugh",
            "Don't look at me! I'm keeping my fingers tucked right in my pockets!"
          ],
          [
            "S",
            "calm",
            "A sensible precaution, {Q}. Observation requires eyes, never reckless palms."
          ]
        ]
      }
    ]
  },
  {
    "id": "art-zone3-05",
    "category": "art",
    "trigger": "wall_art",
    "partySubset": "any",
    "campState": null,
    "artId": "zone3-05-crystal-cracked-smoke",
    "companion": null,
    "minBond": 0,
    "minZone": 3,
    "maxZone": 3,
    "requiresRevealed": null,
    "requiresFlags": [],
    "opener": [
      [
        "H",
        "calm",
        "The crack itself. Just split crystal and a slow ribbon of dark smoke."
      ],
      [
        "S",
        "happy",
        "There it is! The exact fracture every other room in this wing points back to."
      ],
      [
        "Q",
        "scared",
        "Odd how quiet it looks, {S}, before the monsters show up. Gives me the shivers."
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "Note how quiet disasters start.",
        "tone": "solemn",
        "bondDelta": {
          "S": 1,
          "Q": 1
        },
        "setFlags": [
          "art_z3_origin_seen"
        ],
        "reply": [
          [
            "H",
            "sad",
            "One hairline split and a wisp of smoke. Hard to believe this filled a whole maze."
          ],
          [
            "S",
            "thinking",
            "Catastrophes rarely announce themselves with trumpets, {Q}. I will be writing on this for years."
          ],
          [
            "Q",
            "sad",
            "Yeah, okay, stop staring so hard, {H}. You're making my hair stand up."
          ]
        ]
      },
      {
        "id": "b",
        "label": "Ask what cracked it in the first place.",
        "tone": "curious",
        "bondDelta": {
          "S": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "thinking",
            "One answer, and a dozen bigger questions. What hit stone that strong?"
          ],
          [
            "S",
            "calm",
            "The next zone should hold that answer. Let us press onward while the trail is clear."
          ],
          [
            "Q",
            "tired",
            "Great, more glowing mystery walls ahead. At least I've got good company!"
          ]
        ]
      }
    ]
  },
  {
    "id": "art-zone4-01",
    "category": "art",
    "trigger": "wall_art",
    "partySubset": "any",
    "campState": null,
    "artId": "zone4-01-robed-circle-crystal",
    "companion": null,
    "minBond": 0,
    "minZone": 4,
    "maxZone": 4,
    "requiresRevealed": null,
    "requiresFlags": [],
    "opener": [
      [
        "H",
        "thinking",
        "Robed figures standing in a neat ring around an unbroken crystal. Looks calm, almost hopeful."
      ],
      [
        "S",
        "thinking",
        "A formal circle around the intact stone. The opening alignment looks remarkably sound."
      ],
      [
        "A",
        "angry",
        "Bunch of fools in robes meddling with power they never earned. Spare me the lecture, {S}."
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "Say they looked confident at the start.",
        "tone": "curious",
        "bondDelta": {
          "S": 1,
          "A": -1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "calm",
            "Whoever stood in that ring took a real swing at it. Looks like it might've worked."
          ],
          [
            "S",
            "calm",
            "It was not a lecture, {A}. Dismissing them as amateurs misses why the later failure matters."
          ],
          [
            "A",
            "angry",
            "Confidence is cheap before the roof caves in. Look where we are standing."
          ]
        ]
      },
      {
        "id": "b",
        "label": "Agree they shouldn't have touched it.",
        "tone": "blunt",
        "bondDelta": {
          "A": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "sad",
            "Neat circle or not, messing with a crystal this big put everyone in danger."
          ],
          [
            "A",
            "calm",
            "Finally, some sense. Leave buried things buried."
          ],
          [
            "Q",
            "sad",
            "Still weird seeing them look so peaceful before everything went sideways."
          ]
        ]
      },
      {
        "id": "c",
        "label": "Notice how rushed the paint feels.",
        "tone": "solemn",
        "bondDelta": {
          "Q": 1,
          "S": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "thinking",
            "Heavy strokes here. Whoever painted this memory was running out of time."
          ],
          [
            "S",
            "thinking",
            "Good eye. The urgency is in the wrist, even while the scene itself is calm."
          ],
          [
            "Q",
            "calm",
            "Aw, they actually looked like friends at the start. That's kinda sad."
          ]
        ]
      }
    ]
  },
  {
    "id": "art-zone4-02",
    "category": "art",
    "trigger": "wall_art",
    "partySubset": "any",
    "campState": null,
    "artId": "zone4-02-robed-circle-raised-hands",
    "companion": null,
    "minBond": 0,
    "minZone": 4,
    "maxZone": 4,
    "requiresRevealed": null,
    "requiresFlags": [],
    "opener": [
      [
        "H",
        "shock",
        "Every robe in the ring has both hands raised high. The crystal's blazing at full strength."
      ],
      [
        "S",
        "happy",
        "Full output, and the circle appears to sustain itself cleanly. What a record."
      ],
      [
        "A",
        "angry",
        "Always looks grand, {S}, right before some clever fool breaks the world."
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "Warn that bright doesn't mean safe.",
        "tone": "guarded",
        "bondDelta": {
          "A": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "calm",
            "Strength makes a shaky plan look finished when it isn't. Hard to trust it."
          ],
          [
            "A",
            "calm",
            "Right. Bright fire still burns the house down."
          ],
          [
            "S",
            "calm",
            "A fair caution, {A}, though the discipline in this frame is undeniable."
          ]
        ]
      },
      {
        "id": "b",
        "label": "Ask what they were trying to pull out.",
        "tone": "scholarly",
        "bondDelta": {
          "S": 1,
          "Q": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "thinking",
            "All those raised palms. Were they feeding the stone, or asking it for something?"
          ],
          [
            "S",
            "thinking",
            "Drawing power in balance, by the posture. Keep watching the next walls."
          ],
          [
            "Q",
            "happy",
            "Ooh, fancy jazz hands, {S}! Bet that giant nightlight hummed super loud."
          ]
        ]
      }
    ]
  },
  {
    "id": "art-zone4-03",
    "category": "art",
    "trigger": "wall_art",
    "partySubset": "any",
    "campState": null,
    "artId": "zone4-03-robed-circle-purple-tendrils",
    "companion": null,
    "minBond": 0,
    "minZone": 4,
    "maxZone": 4,
    "requiresRevealed": null,
    "requiresFlags": [],
    "opener": [
      [
        "H",
        "scared",
        "Thin purple tendrils slipping out of the light, curling toward the robed circle."
      ],
      [
        "S",
        "shock",
        "A fault inside a viable circle. That is the first clear sign of drift."
      ],
      [
        "Q",
        "scared",
        "Ooh, purple smoke with grabby arms? That's never a good color."
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "Say small warnings are the worst kind.",
        "tone": "solemn",
        "bondDelta": {
          "S": 1,
          "A": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "sad",
            "Just a tiny slip at first. Easy to think you can still hold it, till you can't."
          ],
          [
            "A",
            "calm",
            "Should have dropped their hands the second that smoke showed."
          ],
          [
            "S",
            "thinking",
            "Quite right, {A}. The promise was real, which made the slip far harder to abandon."
          ]
        ]
      },
      {
        "id": "b",
        "label": "Wonder if someone broke the ring.",
        "tone": "curious",
        "bondDelta": {
          "Q": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "thinking",
            "Half the figures lean in, half pull back. Looks like they stopped agreeing."
          ],
          [
            "Q",
            "calm",
            "Yep! Somebody totally didn't listen to the 'stop poking it' speech."
          ],
          [
            "S",
            "calm",
            "Crude, {Q}, yet a split in intent would destabilize any circle immediately."
          ]
        ]
      }
    ]
  },
  {
    "id": "art-zone4-04",
    "category": "art",
    "trigger": "wall_art",
    "partySubset": "any",
    "campState": null,
    "artId": "zone4-04-dark-robes-purple-tendrils",
    "companion": null,
    "minBond": 0,
    "minZone": 4,
    "maxZone": 4,
    "requiresRevealed": null,
    "requiresFlags": [],
    "opener": [
      [
        "H",
        "scared",
        "Their robes went black in the paint, and the purple tendrils are wrapping right back on them."
      ],
      [
        "S",
        "thinking",
        "The work is opposing itself. A reversal is far more dangerous than simple failure."
      ],
      [
        "A",
        "angry",
        "Good. Let the mess bite the hands that stirred it. No sympathy from me, {S}."
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "Say turning dark is worse than failing.",
        "tone": "solemn",
        "bondDelta": {
          "S": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "sad",
            "All that hope twisting backward. It's making the problem worse instead of stopping."
          ],
          [
            "S",
            "calm",
            "Precisely. Energy with nowhere clean to go turns hostile in an instant."
          ],
          [
            "Q",
            "scared",
            "Okay, I'm officially ready to skip to the happy paintings, if there're any!"
          ]
        ]
      },
      {
        "id": "b",
        "label": "Remind everyone we're cleaning it up.",
        "tone": "blunt",
        "bondDelta": {
          "A": 1,
          "Q": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "calm",
            "No point arguing over their robes. We're the ones still walking through the fallout."
          ],
          [
            "A",
            "calm",
            "Damn right. Keep your steel loose and keep moving."
          ],
          [
            "Q",
            "calm",
            "Got your back, {H}. Hear that, {A}? We'll finish what they couldn't."
          ]
        ]
      }
    ]
  },
  {
    "id": "art-zone4-05",
    "category": "art",
    "trigger": "wall_art",
    "partySubset": "any",
    "campState": null,
    "artId": "zone4-05-dark-robes-cracked-crystal",
    "companion": null,
    "minBond": 0,
    "minZone": 4,
    "maxZone": 4,
    "requiresRevealed": null,
    "requiresFlags": [],
    "opener": [
      [
        "H",
        "shock",
        "A jagged split right down the heart of the crystal, with the dark robes frozen around it."
      ],
      [
        "S",
        "shock",
        "Structural failure! The crystal could not bear the strain at all."
      ],
      [
        "A",
        "sad",
        "There it goes. The exact moment our whole world caught the bill."
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "Admit you kept hoping it would hold.",
        "tone": "solemn",
        "bondDelta": {
          "Q": 1,
          "A": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "sad",
            "Even knowing what's down here, part of me still wished the stone held together."
          ],
          [
            "Q",
            "sad",
            "Me too, {H}. It's rough watching a bad ending happen one wall at a time."
          ],
          [
            "A",
            "calm",
            "Hope never glued a cracked rock back together, {Q}. Forward."
          ]
        ]
      },
      {
        "id": "b",
        "label": "Ask if the crack can be sealed again.",
        "tone": "scholarly",
        "bondDelta": {
          "S": 1
        },
        "setFlags": [
          "art_z4_seal_question"
        ],
        "reply": [
          [
            "H",
            "thinking",
            "If stone can split under a circle, can the right hand close it back up?"
          ],
          [
            "S",
            "thinking",
            "An essential question. We will not know until we stand before the center itself."
          ],
          [
            "A",
            "calm",
            "Close it or smash what guards it, {S}. Either way, we reach the middle."
          ]
        ]
      }
    ]
  },
  {
    "id": "art-zone4-06",
    "category": "art",
    "trigger": "wall_art",
    "partySubset": "any",
    "campState": null,
    "artId": "zone4-06-dark-robes-cracked-smoke",
    "companion": null,
    "minBond": 0,
    "minZone": 4,
    "maxZone": 4,
    "requiresRevealed": null,
    "requiresFlags": [],
    "opener": [
      [
        "H",
        "sad",
        "Thick smoke pouring clean past the dark-robed ring, spilling out past the frame."
      ],
      [
        "S",
        "thinking",
        "Containment failed alongside the circle. The damage now reaches far past the chamber."
      ],
      [
        "A",
        "angry",
        "Spilled right out into villages and roads. People outside paid for this."
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "Think of home and everyone outside.",
        "tone": "solemn",
        "bondDelta": {
          "A": 1,
          "Q": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "sad",
            "Wish the mess had stayed in this room. Folks outside never asked for any of it."
          ],
          [
            "A",
            "sad",
            "No. They never did. That is why I am still down here."
          ],
          [
            "Q",
            "calm",
            "Hey, {A}, we're right on top of the source now. We'll stop it leaking."
          ]
        ]
      },
      {
        "id": "b",
        "label": "Keep moving before it wears us down.",
        "tone": "blunt",
        "bondDelta": {
          "S": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "tired",
            "Harm spreading, nobody holding it back. Let's keep moving while we've got strength."
          ],
          [
            "S",
            "calm",
            "Agreed. We have extracted the essential fact from this frame."
          ]
        ]
      }
    ]
  },
  {
    "id": "art-zone4-07",
    "category": "art",
    "trigger": "wall_art",
    "partySubset": "any",
    "campState": null,
    "artId": "zone4-07-figures-thrown-back-smoke",
    "companion": null,
    "minBond": 0,
    "minZone": 4,
    "maxZone": 4,
    "requiresRevealed": null,
    "requiresFlags": [],
    "opener": [
      [
        "H",
        "shock",
        "Every figure in the room thrown backward through billowing smoke. Nothing left standing."
      ],
      [
        "S",
        "calm",
        "Total collapse. A coherent sequence ending in absolute ruin."
      ],
      [
        "A",
        "angry",
        "And whatever broke loose walked right out while they were flat on their backs."
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "Wonder if anyone survived that blast.",
        "tone": "curious",
        "bondDelta": {
          "S": 1,
          "Q": 1
        },
        "setFlags": [
          "art_z4_survivor_wonder"
        ],
        "reply": [
          [
            "H",
            "thinking",
            "Someone walked away from that smoke, or none of these walls would be painted."
          ],
          [
            "S",
            "thinking",
            "Precisely. The painter lived through the collapse and carried the memory down here."
          ],
          [
            "Q",
            "sad",
            "Ugh, {S}, imagine waking up in that smoke knowing it's all broken."
          ]
        ]
      },
      {
        "id": "b",
        "label": "Brace for Zone 5 ahead.",
        "tone": "guarded",
        "bondDelta": {
          "A": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "calm",
            "We've seen how the crystal broke. Next floor has to show who started it."
          ],
          [
            "A",
            "calm",
            "Good. I am done guessing at robes. I want a face."
          ],
          [
            "Q",
            "scared",
            "Stay close on the stairs, okay, {A}? Next floor's gonna be heavy."
          ]
        ]
      }
    ]
  },
  {
    "id": "art-zone5-01",
    "category": "art",
    "trigger": "wall_art",
    "partySubset": "any",
    "campState": null,
    "artId": "zone5-01-handshake-crystal",
    "companion": null,
    "minBond": 0,
    "minZone": 5,
    "maxZone": 5,
    "requiresRevealed": null,
    "requiresFlags": [],
    "opener": [
      [
        "H",
        "calm",
        "Two people shaking hands beside an unbroken crystal. Careful brushwork, nothing rushed."
      ],
      [
        "S",
        "shock",
        "Remarkable craftsmanship. An intact crystal, and a partnership built on real trust."
      ],
      [
        "Q",
        "happy",
        "Whoa, {S}, it's actually gorgeous when it's whole! Who're those two?"
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "Say trust matters near big power.",
        "tone": "gentle",
        "bondDelta": {
          "Q": 1,
          "S": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "calm",
            "Standing beside something that strong, having a real friend would mean everything."
          ],
          [
            "Q",
            "happy",
            "Aw, look at you getting sentimental! Good thing you've got me along, {H}."
          ],
          [
            "S",
            "calm",
            "Sentiment aside, {Q}, someone with influence stood beside him here."
          ]
        ]
      },
      {
        "id": "b",
        "label": "Wonder why he painted this so well.",
        "tone": "curious",
        "bondDelta": {
          "A": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "thinking",
            "He took his time on every stroke. Like he wanted someone to see how it began."
          ],
          [
            "A",
            "calm",
            "Down here where nobody walks. Unless someone was meant to find it."
          ],
          [
            "S",
            "thinking",
            "A deliberate record, {A}, left for a later pair of eyes."
          ]
        ]
      }
    ]
  },
  {
    "id": "art-zone5-02",
    "category": "art",
    "trigger": "wall_art",
    "partySubset": "any",
    "campState": null,
    "artId": "zone5-02-figure-holding-book",
    "companion": null,
    "minBond": 0,
    "minZone": 5,
    "maxZone": 5,
    "requiresRevealed": null,
    "requiresFlags": [],
    "opener": [
      [
        "H",
        "thinking",
        "A lone figure clutching a thick book in the dark, studying the whole crystal in secret."
      ],
      [
        "S",
        "thinking",
        "A solitary investigation. No crowd, no peers, and deliberate secrecy."
      ],
      [
        "A",
        "angry",
        "Nobody around to tell him no, {S}. That is always how bad ideas grow legs."
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "Say secrecy never ends well here.",
        "tone": "guarded",
        "bondDelta": {
          "A": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "sad",
            "Private work in a dark room with nobody to talk you down. Never ends clean."
          ],
          [
            "A",
            "calm",
            "Truth. If you have to hide your work, you already know it stinks."
          ],
          [
            "Q",
            "calm",
            "Still, {A}, he's hugging that book like his life depends on it. Kinda makes you wonder."
          ]
        ]
      },
      {
        "id": "b",
        "label": "Note he was looking for real answers.",
        "tone": "scholarly",
        "bondDelta": {
          "S": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "thinking",
            "He wasn't chasing gold. Look how worn that book is. He needed an answer fast."
          ],
          [
            "S",
            "calm",
            "A sharp reading. Desperate scholarship has its own unmistakable posture."
          ],
          [
            "Q",
            "tired",
            "Books, caves, glowing rocks. Somebody needed a vacation bad, right, {S}?"
          ]
        ]
      }
    ]
  },
  {
    "id": "art-zone5-03",
    "category": "art",
    "trigger": "wall_art",
    "partySubset": "any",
    "campState": null,
    "artId": "zone5-03-figure-hood-down",
    "companion": null,
    "minBond": 0,
    "minZone": 5,
    "maxZone": 5,
    "requiresRevealed": null,
    "requiresFlags": [],
    "opener": [
      [
        "H",
        "calm",
        "One figure with his hood lowered, standing apart from the crowd. His face is still shadowed."
      ],
      [
        "S",
        "thinking",
        "A single individual separates from the group now. Withholding the face is deliberate."
      ],
      [
        "Q",
        "calm",
        "Weird how real a total stranger feels once the hood drops, right?"
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "Wonder why his face stays hidden.",
        "tone": "curious",
        "bondDelta": {
          "S": 1,
          "Q": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "thinking",
            "Every fold on his coat is sharp, except the eyes. Like he wasn't ready to be known."
          ],
          [
            "S",
            "calm",
            "Guilt often hides behind shadow, even in a confession."
          ],
          [
            "Q",
            "sad",
            "Or he's embarrassed, {S}. Kinda hurts seeing him stand all by himself like that."
          ]
        ]
      },
      {
        "id": "b",
        "label": "Stay focused on the man's choices.",
        "tone": "blunt",
        "bondDelta": {
          "A": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "calm",
            "Hood up or hood down, we're still walking through the mess he left."
          ],
          [
            "A",
            "calm",
            "Keep that clear head. Faces make people soft."
          ]
        ]
      }
    ]
  },
  {
    "id": "art-zone5-04",
    "category": "art",
    "trigger": "wall_art",
    "partySubset": "any",
    "campState": null,
    "artId": "zone5-04-crystal-between-two-figures",
    "companion": null,
    "minBond": 0,
    "minZone": 5,
    "maxZone": 5,
    "requiresRevealed": null,
    "requiresFlags": [],
    "opener": [
      [
        "H",
        "sad",
        "The crystal sits right between two figures turning away from each other. A friendship broken."
      ],
      [
        "S",
        "sad",
        "A personal rupture, far deeper than a simple disagreement over method."
      ],
      [
        "A",
        "calm",
        "Power that big always splits a room in two."
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "Admit the split still hurts to see.",
        "tone": "solemn",
        "bondDelta": {
          "Q": 1,
          "S": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "sad",
            "No telling who was right, and we can't hear the fight. Still aches to look at."
          ],
          [
            "Q",
            "sad",
            "Yeah. One wall ago they were shaking hands. Now they won't even turn around."
          ],
          [
            "S",
            "calm",
            "Whatever divided them, {Q}, he pressed onward alone afterward."
          ]
        ]
      },
      {
        "id": "b",
        "label": "Say the friend was right to walk.",
        "tone": "blunt",
        "bondDelta": {
          "A": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "calm",
            "If one of them saw the danger and walked away, maybe that was the smart call."
          ],
          [
            "A",
            "calm",
            "Smarter than staying. Still left the other fool alone with the stone."
          ]
        ]
      }
    ]
  },
  {
    "id": "art-zone5-05",
    "category": "art",
    "trigger": "wall_art",
    "partySubset": "any",
    "campState": null,
    "artId": "zone5-05-figure-before-council",
    "companion": null,
    "minBond": 0,
    "minZone": 5,
    "maxZone": 5,
    "requiresRevealed": null,
    "requiresFlags": [],
    "opener": [
      [
        "H",
        "sad",
        "One lone figure standing in front of a high council bench, and every hand up there is raised to refuse."
      ],
      [
        "S",
        "thinking",
        "He appealed to formal authority first, and authority turned him away."
      ],
      [
        "Q",
        "angry",
        "Ugh, look at those snooty faces! He's practically begging and they're shutting the door."
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "Say walking out alone is brutal.",
        "tone": "gentle",
        "bondDelta": {
          "Q": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "sad",
            "Takes nerve to ask a whole room for help, and nothing's lonelier than hearing no."
          ],
          [
            "Q",
            "sad",
            "Yeah. Even if he messed up later, I can't stand seeing someone shut out like that."
          ],
          [
            "A",
            "calm",
            "A refusal does not give a man leave to wreck the rest of us, {Q}."
          ]
        ]
      },
      {
        "id": "b",
        "label": "Say the council may have seen the risk.",
        "tone": "guarded",
        "bondDelta": {
          "A": 1,
          "S": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "thinking",
            "Maybe they weren't cruel. Maybe they knew what the crystal would do if pushed."
          ],
          [
            "S",
            "calm",
            "A measured view. Authority is occasionally cautious for sound reasons."
          ],
          [
            "A",
            "calm",
            "Should have listened to them, {S}, instead of going behind their backs."
          ]
        ]
      }
    ]
  },
  {
    "id": "art-zone5-06",
    "category": "art",
    "trigger": "wall_art",
    "partySubset": "any",
    "campState": null,
    "artId": "zone5-06-tavern-toast",
    "companion": null,
    "minBond": 0,
    "minZone": 5,
    "maxZone": 5,
    "requiresRevealed": null,
    "requiresFlags": [],
    "opener": [
      [
        "H",
        "calm",
        "Two mugs lifted in a quiet tavern corner. One face stays in shadow, but the warmth is real."
      ],
      [
        "S",
        "thinking",
        "A shared toast, with one companion deliberately kept in shadow."
      ],
      [
        "Q",
        "happy",
        "Aw, finally a cozy wall! Bet that ale tasted way better than cave water."
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "Be glad he wasn't totally alone.",
        "tone": "gentle",
        "bondDelta": {
          "Q": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "calm",
            "No telling what they drank to, but at least someone sat with him for a night."
          ],
          [
            "Q",
            "happy",
            "Right? Even in a dark story, a good toast counts! Next round's on you, {H}."
          ],
          [
            "S",
            "calm",
            "Small mercies stand out sharply, {Q}, even in a record this bleak."
          ]
        ]
      },
      {
        "id": "b",
        "label": "Wonder who stayed in the shadows.",
        "tone": "curious",
        "bondDelta": {
          "S": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "thinking",
            "He hid the other face on purpose. Protecting a friend, or hiding an accomplice?"
          ],
          [
            "S",
            "thinking",
            "Either is plausible. Whoever raised that mug knew what was coming next."
          ],
          [
            "A",
            "tired",
            "Drinking before a bad job never makes the morning cleaner. Keep moving."
          ]
        ]
      }
    ]
  },
  {
    "id": "art-zone5-07",
    "category": "art",
    "trigger": "wall_art",
    "partySubset": "any",
    "campState": null,
    "artId": "zone5-07-shop-glowing-stones",
    "companion": null,
    "minBond": 0,
    "minZone": 5,
    "maxZone": 5,
    "requiresRevealed": null,
    "requiresFlags": [],
    "opener": [
      [
        "H",
        "thinking",
        "A dim shop counter lined with glowing stones. A merchant leaning across with a steep bargain."
      ],
      [
        "S",
        "shock",
        "Look at the posture across the counter. A desperate cure offered with a heavy condition."
      ],
      [
        "A",
        "angry",
        "Peddling bright rocks to a cornered man, {S}. Every scam starts at a table like that."
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "Notice how desperate the buyer looks.",
        "tone": "solemn",
        "bondDelta": {
          "Q": 1,
          "S": 1
        },
        "setFlags": [
          "art_z5_bargain_seen"
        ],
        "reply": [
          [
            "H",
            "sad",
            "Someone he loved was slipping away. You only take a gamble like this out of fear."
          ],
          [
            "Q",
            "sad",
            "Oof, that hits hard, {H}. When you're scared for someone, you'll grab any hope."
          ],
          [
            "S",
            "calm",
            "Fear crowds out caution, {Q}. That condition on the counter clearly mattered."
          ]
        ]
      },
      {
        "id": "b",
        "label": "Blame the merchant for selling hope.",
        "tone": "blunt",
        "bondDelta": {
          "A": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "sad",
            "Handing a desperate man glowing stones with a big 'if' attached is cruel."
          ],
          [
            "A",
            "angry",
            "Both of them are to blame. One sold the match, the other lit the barn."
          ]
        ]
      }
    ]
  },
  {
    "id": "art-zone5-08",
    "category": "art",
    "trigger": "wall_art",
    "partySubset": "any",
    "campState": null,
    "artId": "zone5-08-picnic-farthest",
    "companion": null,
    "minBond": 0,
    "minZone": 5,
    "maxZone": 5,
    "requiresRevealed": null,
    "requiresFlags": [],
    "opener": [
      [
        "H",
        "shock",
        "Wait. That picnic blanket, that laugh... that's my dad. With the woman he loved."
      ],
      [
        "Q",
        "shock",
        "Whoa, {H}... hold on, breathe. You're telling me that's really your dad?"
      ],
      [
        "S",
        "calm",
        "Your father, beside his wife. That record belongs to him; it makes no case against you."
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "Admit it makes you feel ashamed.",
        "tone": "solemn",
        "bondDelta": {
          "Q": 1,
          "S": 1
        },
        "setFlags": [
          "art_z5_picnic_dad_seen",
          "art_z5_picnic_ashamed"
        ],
        "reply": [
          [
            "H",
            "sad",
            "I came down here for medicine money. Why do I feel ashamed when I didn't do any of this?"
          ],
          [
            "Q",
            "sad",
            "Hey, drop that right now, {H}. You're not on the hook for what your dad did."
          ],
          [
            "S",
            "calm",
            "Shame is misplaced here. You walked in to save someone at home, never expecting this."
          ]
        ]
      },
      {
        "id": "b",
        "label": "Say you barely recognize him happy.",
        "tone": "gentle",
        "bondDelta": {
          "Q": 1
        },
        "setFlags": [
          "art_z5_picnic_dad_seen",
          "art_z5_picnic_grief"
        ],
        "reply": [
          [
            "H",
            "sad",
            "Look how bright the grass is. He painted this from memory because he missed her."
          ],
          [
            "Q",
            "sad",
            "Aw, {H}... stick close to me a second, okay? You don't gotta hold it all alone."
          ],
          [
            "A",
            "sad",
            "Hard thing to walk into, kid. Take a breath, then we keep going."
          ]
        ]
      },
      {
        "id": "c",
        "label": "Swear you'll answer for nothing he hid.",
        "tone": "blunt",
        "bondDelta": {
          "A": 1
        },
        "setFlags": [
          "art_z5_picnic_dad_seen",
          "art_z5_picnic_resolve"
        ],
        "reply": [
          [
            "H",
            "calm",
            "He's my dad, and I'm still finishing what we came to fix. I won't excuse him."
          ],
          [
            "A",
            "calm",
            "Good. His choices are his. You have stood straight since we met."
          ],
          [
            "S",
            "calm",
            "A clear boundary. Hold onto it when we reach the center."
          ]
        ]
      }
    ]
  },
  {
    "id": "art-zone5-09",
    "category": "art",
    "trigger": "wall_art",
    "partySubset": "any",
    "campState": null,
    "artId": "zone5-09-bedside-center",
    "companion": null,
    "minBond": 0,
    "minZone": 5,
    "maxZone": 5,
    "requiresRevealed": null,
    "requiresFlags": [],
    "opener": [
      [
        "H",
        "shock",
        "She's pregnant and sick in bed, and Dad's terrified beside her. He did all of this to save her."
      ],
      [
        "S",
        "thinking",
        "Her illness closes the gap. Your father attempted the crystal ritual to save his wife."
      ],
      [
        "A",
        "sad",
        "Your father's wife, laid up sick. Bitter thing for you to walk straight into."
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "Say understanding isn't forgiving him.",
        "tone": "solemn",
        "bondDelta": {
          "S": 1,
          "A": 1
        },
        "setFlags": [
          "art_z5_bedside_motive_known",
          "art_z5_bedside_unforgiving"
        ],
        "reply": [
          [
            "H",
            "sad",
            "I haven't forgiven him. I just finally stopped wondering why he risked everything."
          ],
          [
            "S",
            "calm",
            "Relief at finding a motive is never acquittal. It explains why; it erases nothing."
          ],
          [
            "A",
            "angry",
            "Loving her was his right. Leaving the whole world the bill was not. He answers for it."
          ]
        ]
      },
      {
        "id": "b",
        "label": "Admit it hurts seeing his fear.",
        "tone": "gentle",
        "bondDelta": {
          "Q": 1
        },
        "setFlags": [
          "art_z5_bedside_motive_known",
          "art_z5_bedside_grief"
        ],
        "reply": [
          [
            "H",
            "sad",
            "Came down here worried for him, and found a terror of his I never even knew."
          ],
          [
            "Q",
            "sad",
            "You're allowed to hurt for him and still be mad, {H}. I've got you."
          ],
          [
            "A",
            "sad",
            "No shame in feeling it, kid. Just do not ask me to thank him for loving her."
          ]
        ]
      },
      {
        "id": "c",
        "label": "Face the center and end this.",
        "tone": "blunt",
        "bondDelta": {
          "A": 1,
          "Q": 1
        },
        "setFlags": [
          "art_z5_bedside_motive_known",
          "art_z5_bedside_resolve"
        ],
        "reply": [
          [
            "H",
            "calm",
            "Every wall is clear now. Let's walk up to the center and finish what he started."
          ],
          [
            "A",
            "calm",
            "Right behind you. Time to settle what he started."
          ],
          [
            "Q",
            "calm",
            "We're with you all the way, {H}. Let's bring this whole thing home."
          ]
        ]
      }
    ]
  },
  {
    "id": "bond-mira-01",
    "category": "bonding",
    "trigger": "camp_bond",
    "partySubset": "Q",
    "campState": null,
    "artId": null,
    "companion": "Q",
    "minBond": 0,
    "minZone": 1,
    "maxZone": 5,
    "requiresRevealed": null,
    "requiresFlags": [],
    "opener": [
      [
        "Q",
        "tired",
        "Ugh, my boots are soaked through. I've slept in drier haylofts than this."
      ],
      [
        "Q",
        "happy",
        "Three winters drifting, still never seen the ocean—when we're out, you owe me a coast trip!"
      ],
      [
        "H",
        "thinking",
        "You've been drifting that long?"
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "Ever stay in one town long?",
        "tone": "open",
        "bondDelta": {
          "Q": 2
        },
        "setFlags": [
          "bond_mira_road"
        ],
        "reply": [
          [
            "H",
            "thinking",
            "You ever stick around one place past winter?"
          ],
          [
            "Q",
            "tired",
            "Nah. Soon as folks learn my name, it's rent day or the gossip starts."
          ],
          [
            "Q",
            "happy",
            "It's way easier to slip out at dawn with a stolen apple and my pride intact!"
          ],
          [
            "Q",
            "sad",
            "Though... a warm roof sounds pretty nice right now. Don't tell anybody I said that."
          ]
        ]
      },
      {
        "id": "b",
        "label": "Haylofts sound rougher than camp.",
        "tone": "playful",
        "bondDelta": {
          "Q": 1
        },
        "setFlags": [
          "bond_mira_hayloft"
        ],
        "reply": [
          [
            "H",
            "happy",
            "Haylofts sound itchier than dungeon stone."
          ],
          [
            "Q",
            "laugh",
            "Ha! Depends if there's a baker's window right below the barn!"
          ],
          [
            "Q",
            "happy",
            "I'd swipe a crust before sunrise and be two miles out before he yelled. You'd have caught me, huh?"
          ],
          [
            "H",
            "happy",
            "Probably would've just handed you the loaf."
          ]
        ]
      },
      {
        "id": "c",
        "label": "Dry your boots before we move.",
        "tone": "guarded",
        "bondDelta": {
          "Q": 2
        },
        "setFlags": [
          "bond_mira_boots"
        ],
        "reply": [
          [
            "H",
            "calm",
            "Set them by the coals. Wet leather blisters fast."
          ],
          [
            "Q",
            "shock",
            "Whoa, bossy! You're always this stern, or am I getting special treatment?"
          ],
          [
            "Q",
            "happy",
            "Fine, fine, I'm taking 'em off. Look at me, obeying orders."
          ],
          [
            "Q",
            "sad",
            "Nobody's ever checked if my feet are freezing before. So... thanks, I guess."
          ]
        ]
      }
    ]
  },
  {
    "id": "bond-mira-02",
    "category": "bonding",
    "trigger": "camp_bond",
    "partySubset": "Q",
    "campState": null,
    "artId": null,
    "companion": "Q",
    "minBond": 2,
    "minZone": 2,
    "maxZone": 5,
    "requiresRevealed": null,
    "requiresFlags": [],
    "opener": [
      [
        "Q",
        "shock",
        "Wait—I've been talking for ten minutes straight, haven't I? Nobody even stopped me!"
      ],
      [
        "Q",
        "tired",
        "Sorry, sorry. I can't keep my mouth shut whenever the hall gets too quiet."
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "I don't mind the noise.",
        "tone": "warm",
        "bondDelta": {
          "Q": 2
        },
        "setFlags": [
          "bond_mira_noise"
        ],
        "reply": [
          [
            "H",
            "calm",
            "Keep talking. Beats listening to the pipes drip."
          ],
          [
            "Q",
            "shock",
            "Wait, you're serious? Most folks tell me to put a cork in it by noon."
          ],
          [
            "Q",
            "scared",
            "Between us? I'm joking fastest right when my knees start shaking."
          ],
          [
            "Q",
            "happy",
            "So if I'm telling terrible puns, maybe grab my sleeve, okay?"
          ]
        ]
      },
      {
        "id": "b",
        "label": "Who taught you to fill the quiet?",
        "tone": "curious",
        "bondDelta": {
          "Q": 2
        },
        "setFlags": [
          "bond_mira_aunt"
        ],
        "reply": [
          [
            "H",
            "thinking",
            "You pick up that habit at home?"
          ],
          [
            "Q",
            "thinking",
            "My aunt's kitchen. Thin walls, tiny room. If it got quiet, someone was sick or broke."
          ],
          [
            "Q",
            "sad",
            "If you kept laughing, the room stayed warm a little longer. That's all."
          ],
          [
            "H",
            "sad",
            "I know what a quiet house feels like."
          ]
        ]
      },
      {
        "id": "c",
        "label": "Save your breath. Noise draws trouble.",
        "tone": "blunt",
        "bondDelta": {
          "Q": -1
        },
        "setFlags": [
          "bond_mira_quiet_pause"
        ],
        "reply": [
          [
            "H",
            "calm",
            "Keep your voice down. Talking nonstop just gives away our camp."
          ],
          [
            "Q",
            "shock",
            "...Oh. Right. Sorry for keeping the room from feeling like a tomb."
          ],
          [
            "Q",
            "angry",
            "Didn't realize I was auditioning for statue duty. I'll zip it."
          ],
          [
            "Q",
            "sad",
            "Wake me when it's my turn to scout, I guess."
          ]
        ]
      }
    ]
  },
  {
    "id": "bond-mira-03",
    "category": "bonding",
    "trigger": "camp_bond",
    "partySubset": "Q",
    "campState": null,
    "artId": null,
    "companion": "Q",
    "minBond": 4,
    "minZone": 3,
    "maxZone": 5,
    "requiresRevealed": null,
    "requiresFlags": [],
    "opener": [
      [
        "Q",
        "sad",
        "Look at this dumb copper button. It's still hanging on by one thread."
      ],
      [
        "Q",
        "tired",
        "Last town I left, a seamstress lent me her spare coat. I bolted before dawn and didn't give it back."
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "Do you miss anyone back there?",
        "tone": "open",
        "bondDelta": {
          "Q": 1
        },
        "setFlags": [
          "bond_mira_goodbyes"
        ],
        "reply": [
          [
            "H",
            "thinking",
            "Ever wish you'd said goodbye?"
          ],
          [
            "Q",
            "sad",
            "Sometimes. Mostly when I'm smelling soup on someone else's fire."
          ],
          [
            "Q",
            "tired",
            "I'm awful at goodbyes, {H}. You stay five minutes too long and your feet get heavy."
          ],
          [
            "Q",
            "sad",
            "Guess I figured nobody'd miss me if I beat 'em to the door."
          ]
        ]
      },
      {
        "id": "b",
        "label": "You didn't run on us.",
        "tone": "direct",
        "bondDelta": {
          "Q": 2
        },
        "setFlags": [
          "bond_mira_stayed"
        ],
        "reply": [
          [
            "H",
            "calm",
            "Plenty of exits back there. You're still here."
          ],
          [
            "Q",
            "shock",
            "Hey—don't say stuff like that out of nowhere! You're gonna make me weird!"
          ],
          [
            "Q",
            "happy",
            "I mean... yeah. I'm still here. Somebody's gotta keep your frowny face alive."
          ],
          [
            "Q",
            "calm",
            "First time I've stuck around when things got scary. Feels kinda good."
          ]
        ]
      },
      {
        "id": "c",
        "label": "My house has been quiet too.",
        "tone": "warm",
        "bondDelta": {
          "Q": 2
        },
        "setFlags": [
          "bond_mira_sickroom"
        ],
        "reply": [
          [
            "H",
            "sad",
            "Left broth on the hearth and the lamp turned low. Hated shutting that door."
          ],
          [
            "Q",
            "sad",
            "Oh, {H}... you've been carrying that the whole way down here, haven't you?"
          ],
          [
            "Q",
            "calm",
            "Here. Take my dry scarf for tonight. I'm not making a single joke, I swear."
          ],
          [
            "H",
            "happy",
            "Thanks, {Q}."
          ]
        ]
      }
    ]
  },
  {
    "id": "bond-mira-04",
    "category": "bonding",
    "trigger": "camp_bond",
    "partySubset": "Q",
    "campState": null,
    "artId": null,
    "companion": "Q",
    "minBond": 6,
    "minZone": 4,
    "maxZone": 5,
    "requiresRevealed": null,
    "requiresFlags": [],
    "opener": [
      [
        "Q",
        "calm",
        "Hold still. Your pack strap's twisted again, and you're gonna wreck your shoulder."
      ],
      [
        "Q",
        "happy",
        "When we're out of here, you still owe me that ocean trip. I'll even wait till you get home first."
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "Come by my place once Dad's better.",
        "tone": "warm",
        "bondDelta": {
          "Q": 2
        },
        "setFlags": [
          "bond_mira_home_invite"
        ],
        "reply": [
          [
            "H",
            "happy",
            "Once Dad's back on his feet, stop by the house. Then we'll see the coast."
          ],
          [
            "Q",
            "shock",
            "Wait—that's a real invite? With a roof and everything?"
          ],
          [
            "Q",
            "laugh",
            "Ooh, you're stuck with me now! I'm eating half your pantry, fair warning."
          ],
          [
            "Q",
            "happy",
            "I'll be right at your gate, {H}. Promise I won't bolt this time."
          ]
        ]
      },
      {
        "id": "b",
        "label": "Glad you fell off that bar.",
        "tone": "open",
        "bondDelta": {
          "Q": 2
        },
        "setFlags": [
          "bond_mira_barfall"
        ],
        "reply": [
          [
            "H",
            "happy",
            "Good thing you crashed off that barstool back in Tavern One."
          ],
          [
            "Q",
            "laugh",
            "Hey, that's called a calculated landing! Pure grace!"
          ],
          [
            "Q",
            "calm",
            "Picked the quietest stranger in the room, and somehow you're the one I trust."
          ],
          [
            "Q",
            "happy",
            "We're walking out the same door, deal?"
          ]
        ]
      },
      {
        "id": "c",
        "label": "Don't get sloppy in the next hall.",
        "tone": "guarded",
        "bondDelta": {
          "Q": -1
        },
        "setFlags": [
          "bond_mira_next_hall"
        ],
        "reply": [
          [
            "H",
            "calm",
            "No jokes past this door. One slip and you're dead weight."
          ],
          [
            "Q",
            "shock",
            "Dead weight? Wow. Real nice pep talk right before the worst room."
          ],
          [
            "Q",
            "angry",
            "I've hauled my own neck through four zones without dropping once!"
          ],
          [
            "Q",
            "tired",
            "Save the lecture. I know what's riding on this."
          ]
        ]
      }
    ]
  },
  {
    "id": "bond-sorrel-01",
    "category": "bonding",
    "trigger": "camp_bond",
    "partySubset": "S",
    "campState": null,
    "artId": null,
    "companion": "S",
    "minBond": 0,
    "minZone": 2,
    "maxZone": 5,
    "requiresRevealed": null,
    "requiresFlags": [],
    "opener": [
      [
        "S",
        "thinking",
        "The Academy committee declined to fund a single lantern for this expedition."
      ],
      [
        "S",
        "angry",
        "Seven elderly gentlemen in velvet chairs, lecturing me on corridors none of them have ever entered."
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "Why did they turn you down?",
        "tone": "curious",
        "bondDelta": {
          "S": 2
        },
        "setFlags": [
          "bond_sorrel_committee"
        ],
        "reply": [
          [
            "H",
            "thinking",
            "What set them off?"
          ],
          [
            "S",
            "thinking",
            "I corrected the Senior Archivist's map in front of three donors. With red ink."
          ],
          [
            "S",
            "happy",
            "His teacup rattled for a full minute. Quite satisfying, though expensive for my stipend."
          ],
          [
            "S",
            "calm",
            "So I packed my own ink and left them to their parlor theories."
          ]
        ]
      },
      {
        "id": "b",
        "label": "Mud seems to suit you better.",
        "tone": "dry",
        "bondDelta": {
          "S": 2
        },
        "setFlags": [
          "bond_sorrel_mud"
        ],
        "reply": [
          [
            "H",
            "happy",
            "You seem happier ankle-deep in dust than sitting with them."
          ],
          [
            "S",
            "shock",
            "Happier is a generous word. My boots are ruined beyond all salvage."
          ],
          [
            "S",
            "happy",
            "Still, at least these stone halls never interrupt me mid-sentence."
          ],
          [
            "S",
            "thinking",
            "You have a dry streak when you bother to speak, {H}. Noted."
          ]
        ]
      },
      {
        "id": "c",
        "label": "Skip the notes. Ink won't keep us alive.",
        "tone": "blunt",
        "bondDelta": {
          "S": -1
        },
        "setFlags": [
          "bond_sorrel_ink"
        ],
        "reply": [
          [
            "H",
            "calm",
            "Leave the sketches for later. Ink won't stop what's in the dark."
          ],
          [
            "S",
            "angry",
            "Spoken with the confidence of someone who has never read a floor plan."
          ],
          [
            "S",
            "calm",
            "Three traps in the upper wing were marked in those margins you despise."
          ],
          [
            "S",
            "tired",
            "Walk ahead, then. I shall take my notes without your permission."
          ]
        ]
      }
    ]
  },
  {
    "id": "bond-sorrel-02",
    "category": "bonding",
    "trigger": "camp_bond",
    "partySubset": "S",
    "campState": null,
    "artId": null,
    "companion": "S",
    "minBond": 2,
    "minZone": 2,
    "maxZone": 5,
    "requiresRevealed": null,
    "requiresFlags": [],
    "opener": [
      [
        "S",
        "sad",
        "Ten columns. Dates, room counts, exit angles. Nothing else."
      ],
      [
        "S",
        "shock",
        "You were looking at my ledger, {H}. Do not pretend otherwise."
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "Why no names in that book?",
        "tone": "direct",
        "bondDelta": {
          "S": 2
        },
        "setFlags": [
          "bond_sorrel_names"
        ],
        "reply": [
          [
            "H",
            "thinking",
            "You wrote ten trips down without a single name."
          ],
          [
            "S",
            "calm",
            "Names invite sentiment. Sentiment makes one careless at intersections."
          ],
          [
            "S",
            "sad",
            "Though I still catch myself humming the fourth cook's marching tune when the halls go cold."
          ],
          [
            "S",
            "tired",
            "A sloppy habit. I am working to break it."
          ]
        ]
      },
      {
        "id": "b",
        "label": "Does keeping score make it easier?",
        "tone": "open",
        "bondDelta": {
          "S": 2
        },
        "setFlags": [
          "bond_sorrel_score"
        ],
        "reply": [
          [
            "H",
            "sad",
            "Do the numbers actually make it lighter to carry?"
          ],
          [
            "S",
            "tired",
            "No. They merely keep my hands steady while I hold the pen."
          ],
          [
            "S",
            "sad",
            "Every trip, the ledger grows heavier, and the answers remain just out of reach."
          ],
          [
            "S",
            "calm",
            "Let us leave the book closed for tonight."
          ]
        ]
      },
      {
        "id": "c",
        "label": "They deserve names, not cold tallies.",
        "tone": "warm",
        "bondDelta": {
          "S": -1
        },
        "setFlags": [
          "bond_sorrel_silence"
        ],
        "reply": [
          [
            "H",
            "sad",
            "Writing them down like cargo seems cold. They earned real names."
          ],
          [
            "S",
            "angry",
            "Do not lecture me on grief you have not carried, {H}."
          ],
          [
            "S",
            "sad",
            "If I write one name, I start remembering faces. Then I miss a tripwire."
          ],
          [
            "S",
            "calm",
            "Close the subject. I am not asking for your absolution."
          ]
        ]
      }
    ]
  },
  {
    "id": "bond-sorrel-03",
    "category": "bonding",
    "trigger": "camp_bond",
    "partySubset": "S",
    "campState": null,
    "artId": null,
    "companion": "S",
    "minBond": 4,
    "minZone": 3,
    "maxZone": 5,
    "requiresRevealed": null,
    "requiresFlags": [],
    "opener": [
      [
        "S",
        "tired",
        "My eyes are blurring on these rubbings. Even my handwriting is losing its symmetry."
      ],
      [
        "S",
        "sad",
        "Ten parties walked ahead of me while I took notes. I treated them like escorts for my curiosity."
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "You look out for {Q} more than you admit.",
        "tone": "warm",
        "bondDelta": {
          "S": 1
        },
        "setFlags": [
          "bond_sorrel_mira_care"
        ],
        "reply": [
          [
            "H",
            "happy",
            "You catch {Q} at every loose tile before a single boot slips."
          ],
          [
            "S",
            "shock",
            "Pure survival arithmetic. If {Q} tumbles into a pit, I lose a lantern bearer."
          ],
          [
            "S",
            "tired",
            "{Q} is loud, undisciplined, and completely allergic to quiet study."
          ],
          [
            "S",
            "happy",
            "Still... the halls would be intolerable without {Q}."
          ]
        ]
      },
      {
        "id": "b",
        "label": "I'm here for someone at home.",
        "tone": "open",
        "bondDelta": {
          "S": 2
        },
        "setFlags": [
          "bond_sorrel_medicine"
        ],
        "reply": [
          [
            "H",
            "sad",
            "Someone at home needs medicine I can't afford. That's all."
          ],
          [
            "S",
            "shock",
            "You walked into this maze for an apothecary bill?"
          ],
          [
            "S",
            "sad",
            "That is far more sensible than my own pride. And far braver."
          ],
          [
            "S",
            "calm",
            "Then we shall make certain you walk out with your pockets full, {H}."
          ]
        ]
      },
      {
        "id": "c",
        "label": "Stop reading. Get some sleep.",
        "tone": "direct",
        "bondDelta": {
          "S": 2
        },
        "setFlags": [
          "bond_sorrel_sleep"
        ],
        "reply": [
          [
            "H",
            "calm",
            "Put the folio down. Tired scholars step on pressure plates."
          ],
          [
            "S",
            "shock",
            "Did you just give me an order?"
          ],
          [
            "S",
            "tired",
            "...Very well. My vision has been doubling since the last stairwell."
          ],
          [
            "S",
            "calm",
            "One hour of rest. Wake me if the torches shift."
          ]
        ]
      }
    ]
  },
  {
    "id": "bond-sorrel-04",
    "category": "bonding",
    "trigger": "camp_bond",
    "partySubset": "S",
    "campState": null,
    "artId": null,
    "companion": "S",
    "minBond": 6,
    "minZone": 4,
    "maxZone": 5,
    "requiresRevealed": null,
    "requiresFlags": [],
    "opener": [
      [
        "S",
        "calm",
        "Take this folded sheet. It is my cleanest copy of every exit stairwell back to the surface."
      ],
      [
        "S",
        "thinking",
        "I have followed louder leaders into these halls. None of them kept everyone breathing this deep."
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "We are walking out together.",
        "tone": "warm",
        "bondDelta": {
          "S": 2
        },
        "setFlags": [
          "bond_sorrel_together"
        ],
        "reply": [
          [
            "H",
            "calm",
            "Keep your own copy. We're both taking those stairs back up."
          ],
          [
            "S",
            "happy",
            "Ten parties failed, yet on this eleventh run the data actually supports that claim."
          ],
          [
            "S",
            "thinking",
            "You do not boast, you do not panic, and you keep moving. Rare virtues."
          ],
          [
            "S",
            "happy",
            "I am glad I chose your booth in Tavern Two, {H}."
          ]
        ]
      },
      {
        "id": "b",
        "label": "Is this you giving a compliment?",
        "tone": "dry",
        "bondDelta": {
          "S": 1
        },
        "setFlags": [
          "bond_sorrel_compliment"
        ],
        "reply": [
          [
            "H",
            "happy",
            "Careful, {S}. That almost sounded warm."
          ],
          [
            "S",
            "shock",
            "Do not flatter yourself. An accurate measure of competence is simple rigor."
          ],
          [
            "S",
            "happy",
            "Though if you insist on recording it as praise, I shall allow one footnote."
          ],
          [
            "S",
            "calm",
            "Fold the map properly. Creasing the margin ruins the scale."
          ]
        ]
      },
      {
        "id": "c",
        "label": "Will you go back to the Academy?",
        "tone": "open",
        "bondDelta": {
          "S": 2
        },
        "setFlags": [
          "bond_sorrel_academy_future"
        ],
        "reply": [
          [
            "H",
            "thinking",
            "Once we're out, do you take this back to your committee?"
          ],
          [
            "S",
            "thinking",
            "I intend to drop the finished manuscript onto their velvet table."
          ],
          [
            "S",
            "happy",
            "Then I shall collect my coat and walk out before they finish clearing their throats."
          ],
          [
            "S",
            "calm",
            "I have better company to keep than men who fear mud."
          ]
        ]
      }
    ]
  },
  {
    "id": "bond-brunn-01",
    "category": "bonding",
    "trigger": "camp_bond",
    "partySubset": "A",
    "campState": null,
    "artId": null,
    "companion": "A",
    "minBond": 0,
    "minZone": 4,
    "maxZone": 5,
    "requiresRevealed": null,
    "requiresFlags": [],
    "opener": [
      [
        "A",
        "calm",
        "Bad iron snaps when the cold hits. My grandfather's mountain forge taught me that by age ten."
      ],
      [
        "A",
        "angry",
        "Down here, everything's cold. Stone, air, even the cowards back at that tavern."
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "You worked a forge before this?",
        "tone": "curious",
        "bondDelta": {
          "A": 1
        },
        "setFlags": [
          "bond_brunn_forge"
        ],
        "reply": [
          [
            "H",
            "thinking",
            "You grew up swinging a hammer?"
          ],
          [
            "A",
            "tired",
            "Hauled coal, shaped hinges, breathed soot till my lungs rattled."
          ],
          [
            "A",
            "calm",
            "Iron tells the truth when you hit it. Cracks show right away."
          ],
          [
            "A",
            "angry",
            "Wish people were built half as honest."
          ]
        ]
      },
      {
        "id": "b",
        "label": "Let me check my edge too.",
        "tone": "direct",
        "bondDelta": {
          "A": 2
        },
        "setFlags": [
          "bond_brunn_whetstone"
        ],
        "reply": [
          [
            "H",
            "calm",
            "Toss me that whetstone when you're done."
          ],
          [
            "A",
            "calm",
            "Catch. Watch your angle—you're grinding too steep."
          ],
          [
            "A",
            "calm",
            "Lower the wrist. Let the stone do the work, kid."
          ],
          [
            "A",
            "calm",
            "Better. A dull edge gets you killed faster than a slow foot."
          ]
        ]
      },
      {
        "id": "c",
        "label": "Sparks carry in these halls.",
        "tone": "guarded",
        "bondDelta": {
          "A": 2
        },
        "setFlags": [
          "bond_brunn_sparks"
        ],
        "reply": [
          [
            "H",
            "scared",
            "Keep the sparks low. Sound and light travel down that arch."
          ],
          [
            "A",
            "shock",
            "Hmph. Somebody in this party actually watches the dark."
          ],
          [
            "A",
            "calm",
            "Fine. Stone's put away."
          ],
          [
            "A",
            "calm",
            "Good eye. Don't lose it."
          ]
        ]
      }
    ]
  },
  {
    "id": "bond-brunn-02",
    "category": "bonding",
    "trigger": "camp_bond",
    "partySubset": "A",
    "campState": null,
    "artId": null,
    "companion": "A",
    "minBond": 2,
    "minZone": 4,
    "maxZone": 5,
    "requiresRevealed": null,
    "requiresFlags": [],
    "opener": [
      [
        "A",
        "sad",
        "Wrapped this pack buckle round my wrist four years back. Belonged to my scout."
      ],
      [
        "A",
        "angry",
        "My whole crew went into the dark, and I'm the only boot still scraping stone."
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "You should leave the past behind.",
        "tone": "warm",
        "bondDelta": {
          "A": -1
        },
        "setFlags": [
          "bond_brunn_debt"
        ],
        "reply": [
          [
            "H",
            "calm",
            "Holding onto a dead crew won't help us clear the next room."
          ],
          [
            "A",
            "angry",
            "Watch your mouth, kid. You didn't bury 'em."
          ],
          [
            "A",
            "sad",
            "Forget what killed your last team, and you'll walk straight into the same teeth."
          ],
          [
            "A",
            "calm",
            "Keep your advice. Just keep your boots moving."
          ]
        ]
      },
      {
        "id": "b",
        "label": "I won't bolt if it gets ugly.",
        "tone": "direct",
        "bondDelta": {
          "A": 2
        },
        "setFlags": [
          "bond_brunn_stand"
        ],
        "reply": [
          [
            "H",
            "calm",
            "When the next room turns bad, I'm staying on my feet."
          ],
          [
            "A",
            "calm",
            "Saw how you held that last choke point. Feet planted, no yelping."
          ],
          [
            "A",
            "calm",
            "Only reason I walked out of that tavern with you."
          ],
          [
            "A",
            "angry",
            "Hold that line when it counts, and I'll break whatever hits it."
          ]
        ]
      },
      {
        "id": "c",
        "label": "I'll sit here if you want quiet.",
        "tone": "guarded",
        "bondDelta": {
          "A": 2
        },
        "setFlags": [
          "bond_brunn_quiet"
        ],
        "reply": [
          [
            "H",
            "calm",
            "I've got no speeches. I'll just sit by the fire."
          ],
          [
            "A",
            "sad",
            "Good. Hate speeches."
          ],
          [
            "A",
            "tired",
            "Half the folk back home wanted a story. I had nothing to give 'em."
          ],
          [
            "A",
            "calm",
            "Sit. Fire's big enough for two."
          ]
        ]
      }
    ]
  },
  {
    "id": "bond-brunn-03",
    "category": "bonding",
    "trigger": "camp_bond",
    "partySubset": "A",
    "campState": null,
    "artId": null,
    "companion": "A",
    "minBond": 4,
    "minZone": 4,
    "maxZone": 5,
    "requiresRevealed": null,
    "requiresFlags": [],
    "opener": [
      [
        "A",
        "tired",
        "Go back to your bedroll. My shift isn't over."
      ],
      [
        "H",
        "thinking",
        "You've been sitting by that arch since the coals went white."
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "Take a shift. You're exhausted.",
        "tone": "direct",
        "bondDelta": {
          "A": 2
        },
        "setFlags": [
          "bond_brunn_watch"
        ],
        "reply": [
          [
            "H",
            "calm",
            "I'm up now. Lean back and shut your eyes for an hour."
          ],
          [
            "A",
            "angry",
            "Sleep gets people buried down here. I can hold my lids open."
          ],
          [
            "A",
            "tired",
            "...Stubborn little mule, aren't you. Fine. One hour."
          ],
          [
            "A",
            "calm",
            "Hear a pebble roll, kick my boot. Don't hesitate."
          ]
        ]
      },
      {
        "id": "b",
        "label": "I know what staying up feels like.",
        "tone": "open",
        "bondDelta": {
          "A": 2
        },
        "setFlags": [
          "bond_brunn_vigil"
        ],
        "reply": [
          [
            "H",
            "sad",
            "Spent plenty of nights awake at home, listening for a cough to stop."
          ],
          [
            "A",
            "shock",
            "Hmph. Sickbed watch."
          ],
          [
            "A",
            "sad",
            "Worst kind of vigil. Nothing there you can swing an axe at."
          ],
          [
            "A",
            "calm",
            "Sit beside me then. Two pairs of eyes beat one."
          ]
        ]
      },
      {
        "id": "c",
        "label": "Relax. Nothing's creeping up on us.",
        "tone": "playful",
        "bondDelta": {
          "A": -1
        },
        "setFlags": [
          "bond_brunn_watch_pushback"
        ],
        "reply": [
          [
            "H",
            "happy",
            "You're jumping at shadows, {A}. Even the others are sleeping fine."
          ],
          [
            "A",
            "angry",
            "They sleep like rocks 'cause someone's still watching the arch."
          ],
          [
            "A",
            "sad",
            "Last man who told me to relax never woke up for morning rations."
          ],
          [
            "A",
            "calm",
            "Go back to your bedroll if you're bored. I'm staying right here."
          ]
        ]
      }
    ]
  },
  {
    "id": "bond-brunn-04",
    "category": "bonding",
    "trigger": "camp_bond",
    "partySubset": "A",
    "campState": null,
    "artId": null,
    "companion": "A",
    "minBond": 6,
    "minZone": 5,
    "maxZone": 5,
    "requiresRevealed": null,
    "requiresFlags": [],
    "opener": [
      [
        "A",
        "calm",
        "Tighten that buckle. Loose gear snags when you pivot."
      ],
      [
        "A",
        "calm",
        "First leader since my old crew who didn't fold when the walls got narrow. Figured I'd say it once."
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "Stay on my flank in there.",
        "tone": "direct",
        "bondDelta": {
          "A": 2
        },
        "setFlags": [
          "bond_brunn_flank"
        ],
        "reply": [
          [
            "H",
            "calm",
            "Keep my left side clear in the next hall."
          ],
          [
            "A",
            "calm",
            "Where else would I be?"
          ],
          [
            "A",
            "angry",
            "Whatever's waiting past this door, I'm meeting it on my feet."
          ],
          [
            "A",
            "calm",
            "Lead on, {H}. I'm right behind you."
          ]
        ]
      },
      {
        "id": "b",
        "label": "When we're out, I owe you a meal.",
        "tone": "open",
        "bondDelta": {
          "A": 1
        },
        "setFlags": [
          "bond_brunn_meal"
        ],
        "reply": [
          [
            "H",
            "happy",
            "Once we're topside, hot stew's on me."
          ],
          [
            "A",
            "angry",
            "Tavern stew tastes like boiled saddle leather."
          ],
          [
            "A",
            "tired",
            "...Won't say no to a real chair by a real hearth, though."
          ],
          [
            "A",
            "calm",
            "Hold that thought till we see daylight."
          ]
        ]
      },
      {
        "id": "c",
        "label": "Thanks for coming with us.",
        "tone": "warm",
        "bondDelta": {
          "A": 2
        },
        "setFlags": [
          "bond_brunn_thanks"
        ],
        "reply": [
          [
            "H",
            "happy",
            "Glad you walked out of Tavern Four with us, {A}."
          ],
          [
            "A",
            "tired",
            "Keep your thanks. I came to finish a job."
          ],
          [
            "A",
            "sad",
            "Crew'd have liked you, though. Quiet, steady, no bragging."
          ],
          [
            "A",
            "calm",
            "Get home with your coin when the dust settles."
          ]
        ]
      }
    ]
  },
  {
    "id": "bond-cb-mira-01",
    "category": "bonding",
    "trigger": "camp_bond",
    "partySubset": "Q",
    "campState": null,
    "artId": null,
    "companion": "Q",
    "minBond": 2,
    "minZone": 2,
    "maxZone": 5,
    "requiresRevealed": null,
    "requiresFlags": [
      "bond_mira_road"
    ],
    "opener": [
      [
        "Q",
        "happy",
        "Catch! Kept the dry half of that trail biscuit for you—you barely ate after the last fight."
      ],
      [
        "Q",
        "thinking",
        "Hey, remember back when I said a warm roof sounded nice? You never teased me for it."
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "Nothing funny about wanting a home.",
        "tone": "warm",
        "bondDelta": {
          "Q": 2
        },
        "setFlags": [
          "bond_cb_mira_roof"
        ],
        "reply": [
          [
            "H",
            "calm",
            "Everybody wants a door they can shut without checking the hinges."
          ],
          [
            "Q",
            "shock",
            "Whoa, {H}, keep talking like that and I'll actually get sentimental."
          ],
          [
            "Q",
            "happy",
            "Guess I'm used to folks laughing off a drifter's pipe dreams."
          ],
          [
            "Q",
            "calm",
            "Eat your biscuit before I change my mind and swipe it back."
          ]
        ]
      },
      {
        "id": "b",
        "label": "I was saving my jokes for the stolen apples.",
        "tone": "playful",
        "bondDelta": {
          "Q": 1
        },
        "setFlags": [
          "bond_cb_mira_apple"
        ],
        "reply": [
          [
            "H",
            "happy",
            "Didn't want to ruin your grand confession about orchard crime."
          ],
          [
            "Q",
            "laugh",
            "Ha! Hey, that baker had twenty pies cooling—one apple was practically charity!"
          ],
          [
            "Q",
            "happy",
            "Still... glad you remembered. Nobody else keeps track of what I ramble about."
          ],
          [
            "Q",
            "calm",
            "Now chew, boss. We've got more stone to stomp through."
          ]
        ]
      },
      {
        "id": "c",
        "label": "Save your rations. You need them too.",
        "tone": "direct",
        "bondDelta": {
          "Q": 1
        },
        "setFlags": [
          "bond_cb_mira_keep_moving"
        ],
        "reply": [
          [
            "H",
            "calm",
            "Split it with me. You're burning twice as much energy scouting ahead."
          ],
          [
            "Q",
            "shock",
            "Wait, you noticed I'm running double laps? Look at you paying attention!"
          ],
          [
            "Q",
            "happy",
            "Fine, halfsies. That way neither of us passes out on the next staircase."
          ],
          [
            "Q",
            "calm",
            "Feels weird having someone split a crust with me. Good weird, though."
          ]
        ]
      }
    ]
  },
  {
    "id": "bond-cb-sorrel-01",
    "category": "bonding",
    "trigger": "camp_bond",
    "partySubset": "S",
    "campState": null,
    "artId": null,
    "companion": "S",
    "minBond": 2,
    "minZone": 3,
    "maxZone": 5,
    "requiresRevealed": null,
    "requiresFlags": [
      "bond_sorrel_committee"
    ],
    "opener": [
      [
        "S",
        "calm",
        "Give me your hand, {H}. Your knuckles have been bleeding since that last ambush."
      ],
      [
        "S",
        "thinking",
        "Wrap this clean linen tight. When I told you about the Senior Archivist's map, you did not laugh."
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "Red ink in front of donors took nerve.",
        "tone": "dry",
        "bondDelta": {
          "S": 2
        },
        "setFlags": [
          "bond_cb_sorrel_redink"
        ],
        "reply": [
          [
            "H",
            "happy",
            "Anyone who makes an Archivist rattle his teacup earns my respect."
          ],
          [
            "S",
            "shock",
            "That is a remarkably generous summary of professional suicide."
          ],
          [
            "S",
            "happy",
            "Most colleagues called it arrogance. You treated it as an obvious correction."
          ],
          [
            "S",
            "calm",
            "Keep the cloth dry. Infection is an unglamorous way to end an expedition."
          ]
        ]
      },
      {
        "id": "b",
        "label": "Thanks for noticing the scrape.",
        "tone": "open",
        "bondDelta": {
          "S": 2
        },
        "setFlags": [
          "bond_cb_sorrel_thanks"
        ],
        "reply": [
          [
            "H",
            "calm",
            "Didn't even feel it till you said something. Thanks, {S}."
          ],
          [
            "S",
            "tired",
            "Do not make a spectacle of it. A wounded vanguard slows my pace."
          ],
          [
            "S",
            "thinking",
            "Though... I do appreciate that you listened when I spoke of the committee."
          ],
          [
            "S",
            "happy",
            "It is pleasant, travelling with someone who respects accuracy."
          ]
        ]
      },
      {
        "id": "c",
        "label": "It's just a scratch. Don't fuss.",
        "tone": "guarded",
        "bondDelta": {
          "S": 0
        },
        "setFlags": [
          "bond_cb_sorrel_fine"
        ],
        "reply": [
          [
            "H",
            "calm",
            "I've had worse splitting firewood. Save your linen for a real cut."
          ],
          [
            "S",
            "angry",
            "Stubbornness is an extraordinarily dull trait, {H}."
          ],
          [
            "S",
            "calm",
            "Take the strip anyway. I refuse to let petty pride ruin my measurements."
          ],
          [
            "S",
            "tired",
            "Honestly, you are almost as mule-headed as those velvet chairs."
          ]
        ]
      }
    ]
  },
  {
    "id": "bond-cb-brunn-01",
    "category": "bonding",
    "trigger": "camp_bond",
    "partySubset": "A",
    "campState": null,
    "artId": null,
    "companion": "A",
    "minBond": 2,
    "minZone": 4,
    "maxZone": 5,
    "requiresRevealed": null,
    "requiresFlags": [
      "bond_brunn_whetstone"
    ],
    "opener": [
      [
        "A",
        "calm",
        "Drink. Your canteen's been rattling empty since the last stairwell, and I packed two."
      ],
      [
        "A",
        "calm",
        "Saw you keeping that low whetstone angle after the fight. Most greenhorns forget by dusk."
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "Good advice is worth keeping.",
        "tone": "direct",
        "bondDelta": {
          "A": 2
        },
        "setFlags": [
          "bond_cb_brunn_lesson"
        ],
        "reply": [
          [
            "H",
            "calm",
            "You showed me how to keep an edge without chewing up the steel. I listened."
          ],
          [
            "A",
            "calm",
            "Hmph. Rare enough down here that it almost caught me off guard."
          ],
          [
            "A",
            "calm",
            "My old scout used to check his blade three times before every breach. Kept him quick."
          ],
          [
            "A",
            "tired",
            "Drink the rest. Dry throats make sloppy swings."
          ]
        ]
      },
      {
        "id": "b",
        "label": "Appreciate the water, {A}.",
        "tone": "warm",
        "bondDelta": {
          "A": 1
        },
        "setFlags": [
          "bond_cb_brunn_canteen"
        ],
        "reply": [
          [
            "H",
            "calm",
            "Didn't realize how parched I was. Thanks for spotting it."
          ],
          [
            "A",
            "angry",
            "Don't get soft on me. Half-dead leaders get everyone behind 'em clipped."
          ],
          [
            "A",
            "calm",
            "Still... you earned the extra weight I hauled down those steps."
          ],
          [
            "A",
            "calm",
            "Hand it back when you're done. We move in ten."
          ]
        ]
      },
      {
        "id": "c",
        "label": "Didn't want another lecture on steel.",
        "tone": "dry",
        "bondDelta": {
          "A": 2
        },
        "setFlags": [
          "bond_cb_brunn_critic"
        ],
        "reply": [
          [
            "H",
            "happy",
            "Figured if I dulled the edge again, you'd throw the whetstone at my head."
          ],
          [
            "A",
            "shock",
            "Hmph. Smart kid. Probably would've."
          ],
          [
            "A",
            "calm",
            "Your steel held clean on that last parry. Kept us both standing."
          ],
          [
            "A",
            "calm",
            "Keep that wrist steady, and I won't have a single complaint."
          ]
        ]
      }
    ]
  },
  {
    "id": "zone1-talk-01",
    "category": "camp",
    "trigger": "camp",
    "partySubset": "Q",
    "campState": null,
    "artId": null,
    "companion": "Q",
    "minBond": 0,
    "minZone": 1,
    "maxZone": 1,
    "requiresRevealed": null,
    "requiresFlags": [],
    "opener": [
      [
        "Q",
        "laugh",
        "Brannoc still looked relieved when we walked out of the tavern. Barely even blinked at my bar tumble."
      ],
      [
        "H",
        "thinking",
        "Three mugs cleared on the way down, {Q}."
      ],
      [
        "Q",
        "happy",
        "Four, if you count the empty one! Be honest, {H}. Already sorry you took on a tavern menace?"
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "Stick close and we'll call it even.",
        "tone": "warm",
        "bondDelta": {
          "Q": 1
        },
        "setFlags": [
          "z1_mira_bar_pact"
        ],
        "reply": [
          [
            "H",
            "happy",
            "Stick close and keep your footing. We'll call it even."
          ],
          [
            "Q",
            "happy",
            "Deal! Though I make zero promises about tavern furniture."
          ],
          [
            "Q",
            "calm",
            "...Thanks for not leaving {Q} behind with Brannoc's broom."
          ]
        ]
      },
      {
        "id": "b",
        "label": "Next broken mug comes out of your share.",
        "tone": "teasing",
        "bondDelta": {
          "Q": 1
        },
        "setFlags": [
          "z1_mira_tab_split"
        ],
        "reply": [
          [
            "H",
            "calm",
            "Next mug you break comes straight out of your loot share."
          ],
          [
            "Q",
            "shock",
            "Wait, we have shares? Nobody told me I'm getting paid to trip!"
          ],
          [
            "Q",
            "laugh",
            "Ugh, fiiine. I'll fall onto soft monsters instead."
          ]
        ]
      },
      {
        "id": "c",
        "label": "I need focus here, not a tavern act.",
        "tone": "blunt",
        "bondDelta": {
          "Q": -1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "tired",
            "I need focus in these halls, not a tavern act."
          ],
          [
            "Q",
            "sad",
            "Oof. Straight to the ribs, {H}."
          ],
          [
            "Q",
            "calm",
            "Alright. Quiet {Q} mode. Watch how serious I can be."
          ]
        ]
      }
    ]
  },
  {
    "id": "zone1-talk-02",
    "category": "camp",
    "trigger": "camp",
    "partySubset": "Q",
    "campState": null,
    "artId": null,
    "companion": "Q",
    "minBond": 0,
    "minZone": 1,
    "maxZone": 1,
    "requiresRevealed": null,
    "requiresFlags": [],
    "opener": [
      [
        "Q",
        "tired",
        "Ugh. Slime on both boots and a glowworm dropped straight into my collar."
      ],
      [
        "H",
        "tired",
        "Shake it out before we sleep. Fungus creepers love damp gear."
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "Pass me your boots. I'll scrape the slime.",
        "tone": "warm",
        "bondDelta": {
          "Q": 1
        },
        "setFlags": [
          "z1_mira_slime_boots"
        ],
        "reply": [
          [
            "H",
            "happy",
            "Pass me your boots. I've got a dry rag left."
          ],
          [
            "Q",
            "shock",
            "Seriously? You don't even gag at the green stuff?"
          ],
          [
            "Q",
            "happy",
            "Well, {H}, you're officially too decent for this cave."
          ]
        ]
      },
      {
        "id": "b",
        "label": "Keep the glowworm. Saves us a torch.",
        "tone": "dry",
        "bondDelta": {
          "Q": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "calm",
            "Keep the glowworm. Saves us burning through oil."
          ],
          [
            "Q",
            "laugh",
            "Ha! Look at {H}, cracking a joke with a straight face!"
          ],
          [
            "Q",
            "happy",
            "Nope, flicking it off. If it glows in my soup I'm quitting."
          ]
        ]
      },
      {
        "id": "c",
        "label": "Watch where you step next hall.",
        "tone": "guarded",
        "bondDelta": {
          "Q": -1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "calm",
            "Watch the floor next hall. Slime's easy to spot."
          ],
          [
            "Q",
            "angry",
            "Excuse you, the glowworm dropped first! I dodged!"
          ],
          [
            "Q",
            "tired",
            "Hmph. I'll scrape my own boots. Grump."
          ]
        ]
      }
    ]
  },
  {
    "id": "zone1-talk-03",
    "category": "camp",
    "trigger": "camp",
    "partySubset": "Q",
    "campState": null,
    "artId": null,
    "companion": "Q",
    "minBond": 0,
    "minZone": 1,
    "maxZone": 1,
    "requiresRevealed": null,
    "requiresFlags": [],
    "opener": [
      [
        "Q",
        "scared",
        "Tell me straight, {H}. How many legs does a giant spider actually need?"
      ],
      [
        "H",
        "scared",
        "Too many. They hang near the ceiling before they drop."
      ],
      [
        "Q",
        "tired",
        "Yeah, I noticed when one nearly braided my hair near the tavern corridor."
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "Two taps on my arm if you spot webs.",
        "tone": "steady",
        "bondDelta": {
          "Q": 1
        },
        "setFlags": [
          "z1_mira_rafter_signal"
        ],
        "reply": [
          [
            "H",
            "thinking",
            "Give my arm two quick taps if you spot silk overhead."
          ],
          [
            "Q",
            "happy",
            "A secret signal! I'm gonna be the best lookout you've got."
          ],
          [
            "Q",
            "calm",
            "Only lookout, sure, still counts."
          ]
        ]
      },
      {
        "id": "b",
        "label": "Even big ones fold fast once we swing.",
        "tone": "direct",
        "bondDelta": {
          "Q": 0
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "thinking",
            "They look worse than they fight. One solid hit breaks their rush."
          ],
          [
            "Q",
            "thinking",
            "Easy for you to say when you don't hate eight eyes staring down."
          ],
          [
            "Q",
            "calm",
            "Swing first, shriek later. Promise."
          ]
        ]
      },
      {
        "id": "c",
        "label": "If spiders rattle you, wait at Brannoc's tavern.",
        "tone": "blunt",
        "bondDelta": {
          "Q": -1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "tired",
            "Spiders rattling you? Brannoc's fire is right back there."
          ],
          [
            "Q",
            "angry",
            "Being creeped out doesn't mean I'm running!"
          ],
          [
            "Q",
            "calm",
            "I'm staying, {H}. Just... let me gripe about the legs."
          ]
        ]
      }
    ]
  },
  {
    "id": "zone1-talk-04",
    "category": "camp",
    "trigger": "camp",
    "partySubset": "Q",
    "campState": null,
    "artId": null,
    "companion": "Q",
    "minBond": 0,
    "minZone": 1,
    "maxZone": 1,
    "requiresRevealed": null,
    "requiresFlags": [
      "art_z1_studied_rat"
    ],
    "opener": [
      [
        "Q",
        "thinking",
        "Psst, {H}. Back by the entrance, you squinted at that shaky rat like it owed you answers."
      ],
      [
        "H",
        "thinking",
        "Whoever drew those claws had their hand shaking the whole time."
      ],
      [
        "Q",
        "happy",
        "You actually cared how it was painted. Most folks would've walked right past."
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "Somebody left a warning. Worth reading.",
        "tone": "solemn",
        "bondDelta": {
          "Q": 1
        },
        "setFlags": [
          "z1_rat_sketch_kept"
        ],
        "reply": [
          [
            "H",
            "sad",
            "Somebody stayed in the dark to warn the next traveler. Worth looking."
          ],
          [
            "Q",
            "sad",
            "Huh. When you put it like that, my welcome-rat joke feels kinda loud."
          ],
          [
            "Q",
            "calm",
            "Next wall we find, I'll look twice too."
          ]
        ]
      },
      {
        "id": "b",
        "label": "You were the one calling me a critic.",
        "tone": "teasing",
        "bondDelta": {
          "Q": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "happy",
            "You were the one calling me a fancy critic earlier."
          ],
          [
            "Q",
            "laugh",
            "Because you squinted so hard your eyebrows nearly met!"
          ],
          [
            "Q",
            "happy",
            "Still, glad one of us notices the creepy details."
          ]
        ]
      },
      {
        "id": "c",
        "label": "Just checking if it marked a trap.",
        "tone": "guarded",
        "bondDelta": {
          "Q": -1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "thinking",
            "Nothing deep. I wanted to know if the paint hid a trap."
          ],
          [
            "Q",
            "tired",
            "Right. All business. Silly me for thinking you had a soft spot."
          ],
          [
            "Q",
            "calm",
            "Sleep, trap-checker. The fire's still good."
          ]
        ]
      }
    ]
  },
  {
    "id": "zone2-talk-01",
    "category": "camp",
    "trigger": "camp",
    "partySubset": "Q",
    "campState": null,
    "artId": null,
    "companion": "Q",
    "minBond": 0,
    "minZone": 2,
    "maxZone": 2,
    "requiresRevealed": null,
    "requiresFlags": [],
    "opener": [
      [
        "Q",
        "angry",
        "This stretch is cheating! Strangle vines grabbing my ankles while pixie swarms buzz my face!"
      ],
      [
        "H",
        "thinking",
        "The hollow treants hide right beside the stonework too. Stay sharp."
      ],
      [
        "Q",
        "tired",
        "Trees shouldn't walk, {H}. That's a basic rule of trees."
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "Take my spare belt knife for the vines.",
        "tone": "protective",
        "bondDelta": {
          "Q": 1
        },
        "setFlags": [
          "z2_vine_knife_share"
        ],
        "reply": [
          [
            "H",
            "happy",
            "Take my spare belt knife. Cuts strangle vine faster than pulling."
          ],
          [
            "Q",
            "happy",
            "Sharp! Look at you trusting {Q} with extra blades."
          ],
          [
            "Q",
            "calm",
            "I'll keep it dry, {H}. Promise."
          ]
        ]
      },
      {
        "id": "b",
        "label": "At least the pixies are louder than rats.",
        "tone": "dry",
        "bondDelta": {
          "Q": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "calm",
            "At least you hear a pixie swarm before it reaches you."
          ],
          [
            "Q",
            "laugh",
            "Oh sure, like an angry cloud of bells! So relaxing!"
          ],
          [
            "Q",
            "happy",
            "Better than cave mud, I guess."
          ]
        ]
      },
      {
        "id": "c",
        "label": "Stop swinging wild and you won't tangle.",
        "tone": "blunt",
        "bondDelta": {
          "Q": -1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "tired",
            "Stop lunging into brush and the vines won't catch your boots."
          ],
          [
            "Q",
            "angry",
            "The brush moved first! You saw that root twitch!"
          ],
          [
            "Q",
            "tired",
            "Whatever. Next time I'll let the treant hug you instead."
          ]
        ]
      }
    ]
  },
  {
    "id": "zone2-talk-02",
    "category": "camp",
    "trigger": "camp",
    "partySubset": "Q",
    "campState": null,
    "artId": null,
    "companion": "Q",
    "minBond": 0,
    "minZone": 2,
    "maxZone": 2,
    "requiresRevealed": null,
    "requiresFlags": [],
    "opener": [
      [
        "Q",
        "thinking",
        "All those scratched Xs on these walls... whoever painted them hated dead ends."
      ],
      [
        "H",
        "scared",
        "Every corner looks the same down here if you lose count."
      ],
      [
        "Q",
        "scared",
        "Wait. You ARE keeping count, right, {H}? Tell me we aren't walking in circles."
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "Every turn is marked. We won't get lost.",
        "tone": "steady",
        "bondDelta": {
          "Q": 1
        },
        "setFlags": [
          "z2_chalk_marks"
        ],
        "reply": [
          [
            "H",
            "thinking",
            "Each turn is marked. We're moving inward, step by step."
          ],
          [
            "Q",
            "happy",
            "Phew. Good. Because my sense of direction runs purely on vibes."
          ],
          [
            "Q",
            "calm",
            "Stick to the marks, {H}. I've got your back."
          ]
        ]
      },
      {
        "id": "b",
        "label": "Help me check the corners tomorrow.",
        "tone": "open",
        "bondDelta": {
          "Q": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "thinking",
            "Two sets of eyes beat one. Call out any hall that looks familiar."
          ],
          [
            "Q",
            "happy",
            "Ooh, promotion! Official corner-checker {Q}, reporting in."
          ],
          [
            "Q",
            "calm",
            "Actually... yeah. Having a job helps."
          ]
        ]
      },
      {
        "id": "c",
        "label": "Don't stare at the Xs. Keep moving.",
        "tone": "guarded",
        "bondDelta": {
          "Q": -1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "calm",
            "Staring at someone else's dead ends wastes light. Keep moving."
          ],
          [
            "Q",
            "sad",
            "Sorry, sorry. Just asking."
          ],
          [
            "Q",
            "calm",
            "I'll just follow your boots then."
          ]
        ]
      }
    ]
  },
  {
    "id": "zone2-talk-03",
    "category": "camp",
    "trigger": "camp",
    "partySubset": "Q",
    "campState": null,
    "artId": null,
    "companion": "Q",
    "minBond": 0,
    "minZone": 2,
    "maxZone": 2,
    "requiresRevealed": null,
    "requiresFlags": [],
    "opener": [
      [
        "Q",
        "tired",
        "Goblins, kobolds, and a hobgoblin brute the size of a door. My shoulders are cooked."
      ],
      [
        "H",
        "happy",
        "The next tavern can't be far now. Wynn keeps a warm fire."
      ],
      [
        "Q",
        "happy",
        "Ooh, real stew! Think Wynn lets {Q} sit on a stool without a deposit?"
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "Sit on the bench and I'll buy the stew.",
        "tone": "warm",
        "bondDelta": {
          "Q": 1
        },
        "setFlags": [
          "z2_stool_promise"
        ],
        "reply": [
          [
            "H",
            "happy",
            "Pick a heavy bench instead of a stool, and stew's on me."
          ],
          [
            "Q",
            "laugh",
            "Smart! Benches don't tip when I celebrate!"
          ],
          [
            "Q",
            "happy",
            "Mm-hm. I can dodge ten more goblins for free stew."
          ]
        ]
      },
      {
        "id": "b",
        "label": "We rest, resupply, then press on.",
        "tone": "direct",
        "bondDelta": {
          "Q": 0
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "tired",
            "Eat, patch gear, and move out. No long stops."
          ],
          [
            "Q",
            "tired",
            "No tiny victory lap around Wynn's taproom?"
          ],
          [
            "Q",
            "calm",
            "Fast stew, then back into the dark."
          ]
        ]
      },
      {
        "id": "c",
        "label": "Break one stool and you owe Wynn yourself.",
        "tone": "blunt",
        "bondDelta": {
          "Q": -1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "calm",
            "If you snap another stool, you're paying Wynn out of your own pocket."
          ],
          [
            "Q",
            "angry",
            "That was ONE time! Okay, maybe twice!"
          ],
          [
            "Q",
            "tired",
            "Floor seating for {Q}, then. Happy now?"
          ]
        ]
      }
    ]
  },
  {
    "id": "zone2-talk-04",
    "category": "camp",
    "trigger": "camp",
    "partySubset": "Q",
    "campState": null,
    "artId": null,
    "companion": "Q",
    "minBond": 0,
    "minZone": 2,
    "maxZone": 2,
    "requiresRevealed": null,
    "requiresFlags": [
      "art_z1_spider_watch"
    ],
    "opener": [
      [
        "Q",
        "happy",
        "Remember back by the spider hallway when you promised to watch the rafters for me?"
      ],
      [
        "H",
        "happy",
        "Still watching. Giant wasps dive from higher up than spiders did."
      ],
      [
        "Q",
        "laugh",
        "I noticed! You shoved me clear before that stinger even buzzed."
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "A promise holds past the first halls, {Q}.",
        "tone": "warm",
        "bondDelta": {
          "Q": 2
        },
        "setFlags": [
          "z2_ceiling_watch_kept"
        ],
        "reply": [
          [
            "H",
            "happy",
            "I said I'd check overhead. That didn't expire back at Brannoc's tavern."
          ],
          [
            "Q",
            "shock",
            "Careful, {H}, keep talking like that and I'll actually trust you."
          ],
          [
            "Q",
            "happy",
            "Deal. You watch the ceiling, I'll watch your blind side, just like last time."
          ]
        ]
      },
      {
        "id": "b",
        "label": "Wasps hit hard. Couldn't afford a sting.",
        "tone": "dry",
        "bondDelta": {
          "Q": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "thinking",
            "Giant wasp venom drains our supplies. Practical move."
          ],
          [
            "Q",
            "laugh",
            "Uh-huh, totally practical. Sure, {H}. Keep telling yourself that."
          ],
          [
            "Q",
            "happy",
            "Still counts as saving {Q}'s neck!"
          ]
        ]
      },
      {
        "id": "c",
        "label": "You should be looking up too by now.",
        "tone": "blunt",
        "bondDelta": {
          "Q": -1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "tired",
            "We've come a long way now. Check the ceiling yourself too."
          ],
          [
            "Q",
            "sad",
            "Ouch. Fair, I guess, just... thought we had a thing."
          ],
          [
            "Q",
            "calm",
            "Got it. Eyes up from now on."
          ]
        ]
      }
    ]
  },
  {
    "id": "zone3-talk-01",
    "category": "camp",
    "trigger": "camp",
    "partySubset": "QS",
    "campState": null,
    "artId": null,
    "companion": "S",
    "minBond": 0,
    "minZone": 3,
    "maxZone": 3,
    "requiresRevealed": null,
    "requiresFlags": [],
    "opener": [
      [
        "S",
        "calm",
        "This stretch punishes greedy hands, {H}. Grave mimics look identical to real chests until they bite."
      ],
      [
        "Q",
        "shock",
        "But that chest looked super shiny! How was I supposed to know it had teeth?!"
      ],
      [
        "S",
        "tired",
        "Wraiths and pale banshees are bad enough without {Q} waking the furniture."
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "Tap every lid with steel before opening.",
        "tone": "steady",
        "bondDelta": {
          "S": 1,
          "Q": 0
        },
        "setFlags": [
          "z3_chest_tap_rule"
        ],
        "reply": [
          [
            "H",
            "thinking",
            "New rule. Nobody lifts a latch until steel taps the lid first."
          ],
          [
            "S",
            "happy",
            "Sensible. A disciplined habit saves fingers."
          ],
          [
            "Q",
            "tired",
            "Tap first, got it, {S}. There goes all the mystery."
          ]
        ]
      },
      {
        "id": "b",
        "label": "{Q} pulled back fast. Give some credit.",
        "tone": "warm",
        "bondDelta": {
          "Q": 1,
          "S": -1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "shock",
            "{Q} jumped clear before it snapped. Could've gone much worse."
          ],
          [
            "Q",
            "happy",
            "Thank you! Reflexes like lightning, {S}!"
          ],
          [
            "S",
            "calm",
            "Quick reflexes, {Q}, yes. Still a poor substitute for caution, {H}."
          ]
        ]
      },
      {
        "id": "c",
        "label": "Leave risky chests closed. Move faster.",
        "tone": "blunt",
        "bondDelta": {
          "S": 1,
          "Q": -1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "scared",
            "Any chest that looks off, we walk past. I need us intact."
          ],
          [
            "Q",
            "angry",
            "Walk past loot?! Do you hear yourself right now?!"
          ],
          [
            "S",
            "calm",
            "An admirably cool head. I approve."
          ]
        ]
      }
    ]
  },
  {
    "id": "zone3-talk-02",
    "category": "camp",
    "trigger": "camp",
    "partySubset": "QS",
    "campState": null,
    "artId": null,
    "companion": "Q",
    "minBond": 0,
    "minZone": 3,
    "maxZone": 3,
    "requiresRevealed": null,
    "requiresFlags": [],
    "opener": [
      [
        "Q",
        "thinking",
        "Explain something, {S}. You told us maps lie, yet you're still scribbling notes for Sylvaine."
      ],
      [
        "S",
        "calm",
        "Sylvaine hears each survivor who limps back to the tavern. Comparing bad maps reveals where the stone shifted."
      ],
      [
        "Q",
        "angry",
        "Then why snap at my doodles when I marked the ghoul hall?!"
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "Both of you mark what you see. Compare.",
        "tone": "steady",
        "bondDelta": {
          "Q": 1,
          "S": 1
        },
        "setFlags": [
          "z3_mira_map_notes"
        ],
        "reply": [
          [
            "H",
            "thinking",
            "{S} tracks the walls, {Q} marks the ambushes. We compare at camp."
          ],
          [
            "S",
            "thinking",
            "...An unexpectedly tidy division of labor. Very well."
          ],
          [
            "Q",
            "happy",
            "Ha! Hear that, {S}? Official ambush cartographer!"
          ]
        ]
      },
      {
        "id": "b",
        "label": "{S} walked ten runs here. Let {S} chart.",
        "tone": "direct",
        "bondDelta": {
          "S": 1,
          "Q": -1
        },
        "setFlags": [
          "z3_sorrel_map_trust"
        ],
        "reply": [
          [
            "H",
            "tired",
            "{S} has walked these halls ten times. Let {S} keep the clean chart."
          ],
          [
            "S",
            "calm",
            "Thank you, {H}. Precision matters when a wrong turn costs lives."
          ],
          [
            "Q",
            "sad",
            "Sure, {S}. I'll just keep my totally awesome doodles to myself."
          ]
        ]
      },
      {
        "id": "c",
        "label": "Your map didn't warn us about the centaur.",
        "tone": "teasing",
        "bondDelta": {
          "Q": 1,
          "S": -1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "thinking",
            "To be fair, {S}, that centaur wasn't on your neat chart either."
          ],
          [
            "Q",
            "laugh",
            "Boom! Got you there, {S}!"
          ],
          [
            "S",
            "thinking",
            "True, {Q}. Centaurs have legs, {H}. Maps do not chase wandering hooves."
          ]
        ]
      }
    ]
  },
  {
    "id": "zone3-talk-03",
    "category": "camp",
    "trigger": "camp",
    "partySubset": "QS",
    "campState": null,
    "artId": null,
    "companion": "S",
    "minBond": 0,
    "minZone": 3,
    "maxZone": 3,
    "requiresRevealed": null,
    "requiresFlags": [],
    "opener": [
      [
        "Q",
        "scared",
        "Hear that clicking past the fire? Bone crawlers. And those painted hands on these walls..."
      ],
      [
        "S",
        "thinking",
        "The crystal rooms follow a sequence, {Q}. First monster shapes, then eyes, then hands alone."
      ],
      [
        "Q",
        "angry",
        "Could you sound just a tiny bit less thrilled about haunted rock?!"
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "Keep tracking the sequence, {S}. It helps.",
        "tone": "curious",
        "bondDelta": {
          "S": 1,
          "Q": 0
        },
        "setFlags": [
          "z3_crystal_sketch_book"
        ],
        "reply": [
          [
            "H",
            "thinking",
            "Track the order of those rooms. Knowing what's ahead keeps us alive."
          ],
          [
            "S",
            "happy",
            "Precisely. Fear fades once the pattern stands in plain sight."
          ],
          [
            "Q",
            "tired",
            "Speak for yourself. Patterns with hands still creep me out."
          ]
        ]
      },
      {
        "id": "b",
        "label": "Drop the wall talk tonight. Rest first.",
        "tone": "gentle",
        "bondDelta": {
          "Q": 1,
          "S": -1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "tired",
            "Enough wall talk for tonight. We've got skeletons waiting at dawn."
          ],
          [
            "Q",
            "calm",
            "Thank you, {H}. My nerves were about to pack a bag and leave."
          ],
          [
            "S",
            "calm",
            "Very well, {Q}. The stone will still be there in the morning."
          ]
        ]
      },
      {
        "id": "c",
        "label": "Whatever broke down there, we still cross.",
        "tone": "solemn",
        "bondDelta": {
          "S": 1,
          "Q": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "tired",
            "Hands or monsters, the road still goes through these halls. We hold steady."
          ],
          [
            "S",
            "calm",
            "Clear-eyed. I respect that, {H}."
          ],
          [
            "Q",
            "calm",
            "...Deep breath. Let the bone crawlers click."
          ]
        ]
      }
    ]
  },
  {
    "id": "zone3-talk-04",
    "category": "camp",
    "trigger": "camp",
    "partySubset": "QS",
    "campState": null,
    "artId": null,
    "companion": "S",
    "minBond": 0,
    "minZone": 3,
    "maxZone": 3,
    "requiresRevealed": null,
    "requiresFlags": [
      "art_z2_vow_center"
    ],
    "opener": [
      [
        "S",
        "sad",
        "At the painting of the figure left outside the maze, {H}, you vowed we would reach the center."
      ],
      [
        "Q",
        "tired",
        "That was before harpies and dire wolves started tag-teaming us in the dark."
      ],
      [
        "S",
        "calm",
        "The halls are steeper now. Does that vow still stand?"
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "Every word of it. We reach the center.",
        "tone": "steady",
        "bondDelta": {
          "S": 1,
          "Q": 1
        },
        "setFlags": [
          "z3_center_vow_held"
        ],
        "reply": [
          [
            "H",
            "thinking",
            "Every word. I didn't come this far to turn back now."
          ],
          [
            "S",
            "happy",
            "Good. My previous parties faltered right about here."
          ],
          [
            "Q",
            "happy",
            "Hear that, {S}? Not this crew! Even if the werewolves bite my cloak again."
          ]
        ]
      },
      {
        "id": "b",
        "label": "Ask me after we clear Sylvaine's place.",
        "tone": "guarded",
        "bondDelta": {
          "S": 0,
          "Q": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "tired",
            "One stretch at a time. Let's reach Sylvaine's door first."
          ],
          [
            "Q",
            "calm",
            "Honestly? One tavern at a time sounds way less terrifying."
          ],
          [
            "S",
            "thinking",
            "Measured. Perhaps more honest than grand speeches."
          ]
        ]
      },
      {
        "id": "c",
        "label": "I don't need you testing my nerve, {S}.",
        "tone": "blunt",
        "bondDelta": {
          "S": -1,
          "Q": 0
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "sad",
            "You saw how we fight. Stop testing my nerve like I'm party eleven."
          ],
          [
            "S",
            "shock",
            "...Point taken. I spoke out of old habit."
          ],
          [
            "Q",
            "calm",
            "Quiet, fire. Let's all just eat our rations."
          ]
        ]
      }
    ]
  },
  {
    "id": "zone4-talk-01",
    "category": "camp",
    "trigger": "camp",
    "partySubset": "QS",
    "campState": null,
    "artId": null,
    "companion": "S",
    "minBond": 0,
    "minZone": 4,
    "maxZone": 4,
    "requiresRevealed": null,
    "requiresFlags": [],
    "opener": [
      [
        "S",
        "thinking",
        "Creatures here fight with discipline, {H}. While a giant scorpion stands, its shell shields the pack."
      ],
      [
        "Q",
        "tired",
        "And you skipped the minotaur, {S}. It stomps twice, then charges. My knees still ache."
      ],
      [
        "S",
        "calm",
        "Brute rushing will get us buried here. We must call targets cleanly."
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "Scorpion first, brace on the charge.",
        "tone": "steady",
        "bondDelta": {
          "S": 1,
          "Q": 1
        },
        "setFlags": [
          "z4_scorpion_first"
        ],
        "reply": [
          [
            "H",
            "thinking",
            "Scorpion drops first. When a minotaur stamps, everybody guards."
          ],
          [
            "S",
            "happy",
            "Crisp and workable. We will bleed far less tomorrow."
          ],
          [
            "Q",
            "calm",
            "Got it. Shell first, then duck the horns. Easy to remember."
          ]
        ]
      },
      {
        "id": "b",
        "label": "Hit hard enough and shells crack anyway.",
        "tone": "blunt",
        "bondDelta": {
          "Q": 1,
          "S": -1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "thinking",
            "Keep pressure high and break whoever's closest. Hesitating kills us."
          ],
          [
            "Q",
            "happy",
            "Now that's a plan I don't need a diagram for!"
          ],
          [
            "S",
            "tired",
            "Boldness against armored shells is an expensive preference, {H}."
          ]
        ]
      },
      {
        "id": "c",
        "label": "Watch the griffins and manticores too.",
        "tone": "direct",
        "bondDelta": {
          "S": 1,
          "Q": -1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "tired",
            "Don't forget the griffin dives and manticore venom. Stay tight."
          ],
          [
            "S",
            "calm",
            "Noted, {H}. I will save antidotes for the front line."
          ],
          [
            "Q",
            "tired",
            "Lovely, {S}, now I'm picturing venom while trying to sleep."
          ]
        ]
      }
    ]
  },
  {
    "id": "zone4-talk-02",
    "category": "camp",
    "trigger": "camp",
    "partySubset": "QS",
    "campState": null,
    "artId": null,
    "companion": "Q",
    "minBond": 0,
    "minZone": 4,
    "maxZone": 4,
    "requiresRevealed": null,
    "requiresFlags": [],
    "opener": [
      [
        "Q",
        "angry",
        "How can you write neat lines about dark robes and purple tendrils, {S}?! This whole wing feels suffocating!"
      ],
      [
        "S",
        "angry",
        "Because panicking in the dark solves nothing, {Q}. Naming a danger is how people survive it."
      ],
      [
        "Q",
        "sad",
        "I'm not panicking! I just hate that nobody looks scared except me."
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "{S} is right. Clear heads keep us alive.",
        "tone": "direct",
        "bondDelta": {
          "S": 1,
          "Q": -1
        },
        "setFlags": [
          "z4_sorrel_notes_backed"
        ],
        "reply": [
          [
            "H",
            "tired",
            "Those painted circles mean something, {S}. We need clear heads."
          ],
          [
            "S",
            "calm",
            "Thank you, {H}. We can feel shaken after we reach safety."
          ],
          [
            "Q",
            "sad",
            "...Keep writing, then. I'll stare at the fire."
          ]
        ]
      },
      {
        "id": "b",
        "label": "I'm rattled too, {Q}. You're not alone.",
        "tone": "warm",
        "bondDelta": {
          "Q": 2,
          "S": 0
        },
        "setFlags": [
          "z4_mira_breather_backed"
        ],
        "reply": [
          [
            "H",
            "scared",
            "You're not the only one feeling it, {Q}. This wing sits heavy on me too."
          ],
          [
            "Q",
            "calm",
            "...Weirdly, hearing you say that helps a lot."
          ],
          [
            "S",
            "sad",
            "I did not mean to dismiss you, {Q}. My own hands are scarcely steady."
          ]
        ]
      },
      {
        "id": "c",
        "label": "Both of you, breathe. Save it for monsters.",
        "tone": "steady",
        "bondDelta": {
          "Q": 0,
          "S": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "tired",
            "No strength left to fight each other down here. Breathe."
          ],
          [
            "S",
            "calm",
            "Fair. My apologies, {Q}. I snapped."
          ],
          [
            "Q",
            "tired",
            "Me too. Stupid creepy robes."
          ]
        ]
      }
    ]
  },
  {
    "id": "zone4-talk-03",
    "category": "camp",
    "trigger": "camp",
    "partySubset": "QS",
    "campState": null,
    "artId": null,
    "companion": "Q",
    "minBond": 0,
    "minZone": 4,
    "maxZone": 4,
    "requiresRevealed": null,
    "requiresFlags": [],
    "opener": [
      [
        "Q",
        "sad",
        "Heard travelers back at Sylvaine's place say Miso's tavern is dead quiet these days."
      ],
      [
        "S",
        "calm",
        "Stone gargoyles and bronze cyclopses turn plain steel aside. Most crews stop at Miso's tavern."
      ],
      [
        "Q",
        "thinking",
        "We're still going past Miso's tavern, aren't we, {H}?"
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "Past Miso's tavern and all the way in.",
        "tone": "solemn",
        "bondDelta": {
          "Q": 1,
          "S": 1
        },
        "setFlags": [
          "z4_miso_push_pledge"
        ],
        "reply": [
          [
            "H",
            "thinking",
            "We catch our breath at Miso's fire, then we press on deeper."
          ],
          [
            "S",
            "calm",
            "Then I will prepare every countermeasure we have before that door."
          ],
          [
            "Q",
            "calm",
            "Then I'm walking too. Wherever you're going, {H}, I'm beside you."
          ]
        ]
      },
      {
        "id": "b",
        "label": "If anyone wants to stop at Miso's, say so.",
        "tone": "open",
        "bondDelta": {
          "Q": 1,
          "S": 0
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "sad",
            "Stopping at Miso's tavern is no shame if it gets too much. Tell me straight."
          ],
          [
            "Q",
            "angry",
            "Hey! Don't even suggest leaving me behind! We finish what we started!"
          ],
          [
            "S",
            "calm",
            "Nor I, {Q}. I have come too close to the truth to wait in a taproom."
          ]
        ]
      },
      {
        "id": "c",
        "label": "Don't borrow tomorrow's trouble yet.",
        "tone": "guarded",
        "bondDelta": {
          "Q": -1,
          "S": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "tired",
            "Ogre warlords still stand between us and Miso. Focus on tonight."
          ],
          [
            "S",
            "calm",
            "Sound priority. One threshold at a time."
          ],
          [
            "Q",
            "tired",
            "Sure. Just wanted to hear you say it, that's all."
          ]
        ]
      }
    ]
  },
  {
    "id": "zone4-talk-04",
    "category": "camp",
    "trigger": "camp",
    "partySubset": "QS",
    "campState": null,
    "artId": null,
    "companion": "S",
    "minBond": 0,
    "minZone": 4,
    "maxZone": 4,
    "requiresRevealed": null,
    "requiresFlags": [
      "art_z3_origin_seen"
    ],
    "opener": [
      [
        "S",
        "sad",
        "Before the cracked crystal and its thin ribbon of smoke, {H}, you remarked how quietly disasters begin."
      ],
      [
        "Q",
        "scared",
        "Not quiet anymore, {H}. On these walls, the smoke throws whole figures backward."
      ],
      [
        "S",
        "thinking",
        "Whatever those robed figures tried around the crystal, it tore loose in an instant."
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "Quiet start, loud bill. We still settle it.",
        "tone": "solemn",
        "bondDelta": {
          "S": 1,
          "Q": 1
        },
        "setFlags": [
          "z4_smoke_reckoning"
        ],
        "reply": [
          [
            "H",
            "sad",
            "One small split started all this. Somebody has to walk in and end it."
          ],
          [
            "S",
            "sad",
            "You carry that weight with remarkable steadiness, {H}."
          ],
          [
            "Q",
            "sad",
            "And you don't have to carry it alone. Not while we're here."
          ]
        ]
      },
      {
        "id": "b",
        "label": "Maybe they thought they could hold it.",
        "tone": "curious",
        "bondDelta": {
          "S": 1,
          "Q": -1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "thinking",
            "Look at the raised hands. Maybe they thought they could keep it steady."
          ],
          [
            "S",
            "thinking",
            "Good intentions rarely soften a structural collapse, {Q}. Still, worth remembering."
          ],
          [
            "Q",
            "angry",
            "Whatever they meant, we're the ones dodging ember hellhounds for it."
          ]
        ]
      },
      {
        "id": "c",
        "label": "Doesn't matter why now. Only what's ahead.",
        "tone": "blunt",
        "bondDelta": {
          "S": -1,
          "Q": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "tired",
            "History won't block a lamia strike. Only what's ahead matters now."
          ],
          [
            "Q",
            "calm",
            "Honestly? Yeah. Let's survive first and argue later."
          ],
          [
            "S",
            "sad",
            "Understanding why is the only way we avoid repeating the same ruin, {H}."
          ]
        ]
      }
    ]
  },
  {
    "id": "zone5-talk-01",
    "category": "camp",
    "trigger": "camp",
    "partySubset": "QSA",
    "campState": null,
    "artId": null,
    "companion": "A",
    "minBond": 0,
    "minZone": 5,
    "maxZone": 5,
    "requiresRevealed": null,
    "requiresFlags": [],
    "opener": [
      [
        "A",
        "tired",
        "Three locks on that great iron door, and an Iron Golem behind it. Plain steel barely chips iron skin."
      ],
      [
        "S",
        "thinking",
        "Worse: after each wide sweep, it locks onto one target for a crushing blow. Guarding halves the impact."
      ],
      [
        "Q",
        "scared",
        "So if that iron eye stares at me, {S}... I curl up behind my guard and pray?"
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "When it locks on, guard. Others hit hard.",
        "tone": "steady",
        "bondDelta": {
          "A": 1,
          "S": 1,
          "Q": 1
        },
        "setFlags": [
          "z5_golem_guard_plan"
        ],
        "reply": [
          [
            "H",
            "thinking",
            "Whoever it locks onto guards. The rest of us pour in skills and heal."
          ],
          [
            "A",
            "calm",
            "Good. Clean orders. I can work with that."
          ],
          [
            "S",
            "happy",
            "Disciplined. That gives us a genuine margin."
          ],
          [
            "Q",
            "calm",
            "Guard when stared at. I can do that."
          ]
        ]
      },
      {
        "id": "b",
        "label": "We break those three locks first. Stay sharp.",
        "tone": "direct",
        "bondDelta": {
          "A": 1,
          "S": 0,
          "Q": -1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "tired",
            "No point sweating the fight before we crack all three locks on the door."
          ],
          [
            "A",
            "calm",
            "Fair. One wall at a time."
          ],
          [
            "Q",
            "tired",
            "Three giant puzzles and THEN an iron mountain, {A}?"
          ]
        ]
      },
      {
        "id": "c",
        "label": "{A}, you take point when the door opens.",
        "tone": "blunt",
        "bondDelta": {
          "A": 1,
          "S": -1,
          "Q": 0
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "calm",
            "{A}, you wanted to punch iron. You step in first when it opens."
          ],
          [
            "A",
            "angry",
            "Gladly. Keep your heals ready and stay out of my swing."
          ],
          [
            "S",
            "tired",
            "Bold, {A}. Still, bravado will not stop a sweep that hits all four of us, {H}."
          ]
        ]
      }
    ]
  },
  {
    "id": "zone5-talk-02",
    "category": "camp",
    "trigger": "camp",
    "partySubset": "QSA",
    "campState": null,
    "artId": null,
    "companion": "A",
    "minBond": 0,
    "minZone": 5,
    "maxZone": 5,
    "requiresRevealed": null,
    "requiresFlags": [],
    "opener": [
      [
        "Q",
        "tired",
        "Did that hydra seriously regrow its hide mid-swing? Rude! Even the wyverns had better manners."
      ],
      [
        "A",
        "angry",
        "Shut up, {Q}. Half of Miso's tavern hides in fear while basilisks prowl outside, and you're cracking jokes."
      ],
      [
        "S",
        "calm",
        "{Q} kept our flank clear through three ambushes, {A}."
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "{Q} jokes to stay steady. Back off, {A}.",
        "tone": "protective",
        "bondDelta": {
          "Q": 2,
          "S": 1,
          "A": -1
        },
        "setFlags": [
          "z5_brunn_mira_truce"
        ],
        "reply": [
          [
            "H",
            "tired",
            "{Q} talks loud so the dark doesn't win. Leave {Q} be, {A}."
          ],
          [
            "A",
            "tired",
            "...Fine. Just keep your eyes on the next shadow drake, {Q}."
          ],
          [
            "Q",
            "calm",
            "...Thanks, {H}. And thanks, {S}. Didn't expect backup from you."
          ]
        ]
      },
      {
        "id": "b",
        "label": "Save your breath, {Q}. {A} is on edge.",
        "tone": "guarded",
        "bondDelta": {
          "A": 1,
          "Q": -1,
          "S": 0
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "tired",
            "Easy tonight, {Q}. We've all taken heavy hits this deep."
          ],
          [
            "Q",
            "sad",
            "Zipping it. Happy, {A}?"
          ],
          [
            "A",
            "calm",
            "Sleep, then. While the ash phoenix stays out of this hall."
          ]
        ]
      },
      {
        "id": "c",
        "label": "We walked past Miso's together. Act like it.",
        "tone": "steady",
        "bondDelta": {
          "A": 1,
          "Q": 1,
          "S": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "tired",
            "Nobody from Miso's tavern came down here. We did. Don't tear the team apart now."
          ],
          [
            "A",
            "calm",
            "Hmph. You're right. My temper's running hot."
          ],
          [
            "Q",
            "calm",
            "Truce, {A}?"
          ],
          [
            "A",
            "tired",
            "Truce. Get some sleep."
          ]
        ]
      }
    ]
  },
  {
    "id": "zone5-talk-03",
    "category": "camp",
    "trigger": "camp",
    "partySubset": "QSA",
    "campState": null,
    "artId": null,
    "companion": "S",
    "minBond": 0,
    "minZone": 5,
    "maxZone": 5,
    "requiresRevealed": null,
    "requiresFlags": [],
    "opener": [
      [
        "S",
        "thinking",
        "These paintings are unlike the outer rings. A council hall, a tavern toast, glowing stones in a shop."
      ],
      [
        "Q",
        "sad",
        "Feels weird seeing warm cups painted right down here beside dragons and gorgons."
      ],
      [
        "A",
        "calm",
        "Ordinary folk lived before this mess. Ordinary folk still pay for it."
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "Someone wanted those moments remembered.",
        "tone": "solemn",
        "bondDelta": {
          "S": 1,
          "Q": 1,
          "A": 0
        },
        "setFlags": [
          "z5_council_memory"
        ],
        "reply": [
          [
            "H",
            "sad",
            "Somebody painted these because they missed normal days."
          ],
          [
            "S",
            "sad",
            "A quiet record of what stood before the fall. Haunting work."
          ],
          [
            "Q",
            "happy",
            "Makes me want a real toast with everyone when we climb back out."
          ]
        ]
      },
      {
        "id": "b",
        "label": "We're here so folks get normal days back.",
        "tone": "steady",
        "bondDelta": {
          "A": 1,
          "Q": 1,
          "S": 0
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "thinking",
            "We finish the center, and people above ground get those days back."
          ],
          [
            "A",
            "tired",
            "Now you're talking sense. That's the only reason I'm down here."
          ],
          [
            "Q",
            "happy",
            "First round back up top is on me, {A}! ...Wait, maybe not. I'm broke."
          ]
        ]
      },
      {
        "id": "c",
        "label": "Pictures won't help us beat a grave behemoth.",
        "tone": "blunt",
        "bondDelta": {
          "A": 1,
          "S": -1,
          "Q": -1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "tired",
            "Nice paintings, still doesn't sharpen a blade against a grave behemoth."
          ],
          [
            "A",
            "calm",
            "True enough. Rest your arms, not your imagination."
          ],
          [
            "S",
            "tired",
            "Blades are not everything, {A}. Knowing what we fight for has value, {H}."
          ]
        ]
      }
    ]
  },
  {
    "id": "zone5-talk-04",
    "category": "camp",
    "trigger": "camp",
    "partySubset": "QSA",
    "campState": null,
    "artId": null,
    "companion": "A",
    "minBond": 0,
    "minZone": 5,
    "maxZone": 5,
    "requiresRevealed": null,
    "requiresFlags": [
      "art_z4_seal_question"
    ],
    "opener": [
      [
        "A",
        "sad",
        "By the split crystal and the dark robes, you asked if stone could be closed again, {H}."
      ],
      [
        "S",
        "thinking",
        "Soon, {A}. We are almost at the iron door now."
      ],
      [
        "A",
        "angry",
        "Seal it or smash whatever guards it. Tell me straight. Are you ready to end it?"
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "Whatever waits behind that door, I'm ready.",
        "tone": "solemn",
        "bondDelta": {
          "A": 2,
          "S": 1,
          "Q": 1
        },
        "setFlags": [
          "z5_final_answer_steady"
        ],
        "reply": [
          [
            "H",
            "thinking",
            "Seal it or break what's in the way. I'm not flinching now."
          ],
          [
            "A",
            "tired",
            "...Good."
          ],
          [
            "S",
            "calm",
            "Then we stand beside you, {H}. All the way."
          ],
          [
            "Q",
            "happy",
            "All four of us. All the way in, all the way home."
          ]
        ]
      },
      {
        "id": "b",
        "label": "If it can be closed safely, we try first.",
        "tone": "gentle",
        "bondDelta": {
          "S": 1,
          "Q": 1,
          "A": -1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "thinking",
            "If there's a way to close the crack cleanly, I want to look before swinging."
          ],
          [
            "S",
            "happy",
            "Wise. Wrecking what we do not grasp could worsen the break."
          ],
          [
            "A",
            "angry",
            "Look fast, then. An Iron Golem doesn't wait for speeches."
          ]
        ]
      },
      {
        "id": "c",
        "label": "I'm tired, {A}. Still walking through.",
        "tone": "open",
        "bondDelta": {
          "A": 1,
          "Q": 1,
          "S": 0
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "tired",
            "Honest answer? I'm worn thin. Still walking through that door."
          ],
          [
            "A",
            "tired",
            "Anyone who isn't tired down here is lying. That's good enough for me."
          ],
          [
            "Q",
            "sad",
            "Me too, {H}. Just one more push, okay?"
          ]
        ]
      }
    ]
  },
  {
    "id": "zone1-qs-talk-01",
    "category": "camp",
    "trigger": "camp",
    "partySubset": "QS",
    "campState": null,
    "artId": null,
    "companion": "Q",
    "minBond": 0,
    "minZone": 1,
    "maxZone": 1,
    "requiresRevealed": null,
    "requiresFlags": [],
    "opener": [
      [
        "Q",
        "laugh",
        "Walking back through Brannoc's outer halls feels tiny now! Remember when one giant spider felt huge, {H}?"
      ],
      [
        "S",
        "calm",
        "Do not mistake familiarity for safety, {Q}. Even mud toads and slimes punish a careless step."
      ],
      [
        "Q",
        "happy",
        "Relax, {S}! We survived worse than cave bats. Let {Q} enjoy feeling tough for five minutes."
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "Feels good seeing how far we've come.",
        "tone": "warm",
        "bondDelta": {
          "Q": 1,
          "S": 0
        },
        "setFlags": [
          "z1_qs_growth_noted"
        ],
        "reply": [
          [
            "H",
            "happy",
            "Hard to believe how rattled I was on that first walk past the entrance."
          ],
          [
            "Q",
            "happy",
            "Called it! Look at us now, strolling past fungus creepers like seasoned pros!"
          ],
          [
            "S",
            "calm",
            "Competence is earned, {H}. Just keep your guard above your pride."
          ]
        ]
      },
      {
        "id": "b",
        "label": "{S} is right. Keep our discipline sharp.",
        "tone": "steady",
        "bondDelta": {
          "S": 1,
          "Q": -1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "calm",
            "{S} is right. Dropping our guard in easy halls is how bad habits start."
          ],
          [
            "S",
            "happy",
            "Well said, {H}. Form holds everywhere or it holds nowhere."
          ],
          [
            "Q",
            "tired",
            "Ugh, two strict captains around one tiny campfire."
          ]
        ]
      },
      {
        "id": "c",
        "label": "Grab what we missed and head back deeper.",
        "tone": "direct",
        "bondDelta": {
          "S": 1,
          "Q": 0
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "thinking",
            "Coming back had a reason. Finish our sweep and return to the deeper halls."
          ],
          [
            "S",
            "calm",
            "Quite. Nostalgia wastes torch oil."
          ],
          [
            "Q",
            "calm",
            "Fine, fine. At least say hi to Brannoc on the way back."
          ]
        ]
      }
    ]
  },
  {
    "id": "zone1-qs-talk-02",
    "category": "camp",
    "trigger": "camp",
    "partySubset": "QS",
    "campState": null,
    "artId": null,
    "companion": "S",
    "minBond": 0,
    "minZone": 1,
    "maxZone": 1,
    "requiresRevealed": null,
    "requiresFlags": [],
    "opener": [
      [
        "S",
        "thinking",
        "Seeing the entrance rat and slime walls again shifts my view, {Q}. These strokes are far cruder."
      ],
      [
        "Q",
        "happy",
        "Told you the outer walls had goofy energy! Bet you're glad you came back to look, {S}."
      ],
      [
        "S",
        "calm",
        "Not glad. Revising my timeline. Whoever painted these learned fast as the halls deepened."
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "What does that timeline tell us, {S}?",
        "tone": "curious",
        "bondDelta": {
          "S": 1,
          "Q": 0
        },
        "setFlags": [
          "z1_qs_timeline_clue"
        ],
        "reply": [
          [
            "H",
            "thinking",
            "If the outer walls were painted first, the painter walked in from the same door we did."
          ],
          [
            "S",
            "happy",
            "Exactly. Terrified at the threshold, yet determined enough to keep walking inward."
          ],
          [
            "Q",
            "sad",
            "Huh. Makes the shaky rat feel less goofy and more... lonely."
          ]
        ]
      },
      {
        "id": "b",
        "label": "Give {Q} credit for spotting the mood shift.",
        "tone": "warm",
        "bondDelta": {
          "Q": 1,
          "S": -1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "happy",
            "{Q} called the mood change before either of us said a word."
          ],
          [
            "Q",
            "laugh",
            "Hah! Put that in your neat chart, {S}!"
          ],
          [
            "S",
            "tired",
            "Calling a frightening sketch goofy is scarcely analysis, {H}."
          ]
        ]
      },
      {
        "id": "c",
        "label": "Save the wall theories for after we rest.",
        "tone": "blunt",
        "bondDelta": {
          "Q": 1,
          "S": -1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "tired",
            "My head is full enough. Let us sleep before we debate old paint."
          ],
          [
            "S",
            "calm",
            "Very well. My notes can wait for morning."
          ],
          [
            "Q",
            "happy",
            "Best call all night, {H}!"
          ]
        ]
      }
    ]
  },
  {
    "id": "zone1-qs-talk-03",
    "category": "camp",
    "trigger": "camp",
    "partySubset": "QS",
    "campState": null,
    "artId": null,
    "companion": "Q",
    "minBond": 0,
    "minZone": 1,
    "maxZone": 1,
    "requiresRevealed": null,
    "requiresFlags": [],
    "opener": [
      [
        "Q",
        "scared",
        "Psst, {S}, did you notice Brannoc eyeing me the whole time we passed the tavern?"
      ],
      [
        "S",
        "calm",
        "Brannoc has a long memory for broken glassware, {Q}. Frankly, I sympathize."
      ],
      [
        "Q",
        "angry",
        "Excuse me! I didn't break a single mug this visit! That deserves applause!"
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "You behaved this time. Credit where due.",
        "tone": "teasing",
        "bondDelta": {
          "Q": 1,
          "S": 0
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "happy",
            "Zero spilled mugs and zero tumbled stools. Progress."
          ],
          [
            "Q",
            "laugh",
            "See, {S}?! {H} tracks the real milestones!"
          ],
          [
            "S",
            "calm",
            "Remarkably low bar, yet cleared all the same."
          ]
        ]
      },
      {
        "id": "b",
        "label": "Brannoc's soup still beats camp rations.",
        "tone": "dry",
        "bondDelta": {
          "Q": 1,
          "S": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "happy",
            "Say what you like about Brannoc's glare, that hot soup hit the spot."
          ],
          [
            "S",
            "happy",
            "On that point we are wholly united, {H}."
          ],
          [
            "Q",
            "happy",
            "Agreed! Even if the bowl came with a stern eyebrow."
          ]
        ]
      },
      {
        "id": "c",
        "label": "We're not here to charm tavern keepers.",
        "tone": "guarded",
        "bondDelta": {
          "S": 1,
          "Q": -1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "calm",
            "Keep our minds on the road back inward, not Brannoc's tab."
          ],
          [
            "S",
            "calm",
            "Sensible. We have deeper ground to cover."
          ],
          [
            "Q",
            "sad",
            "Boo. No fun allowed near the front door."
          ]
        ]
      }
    ]
  },
  {
    "id": "zone1-qs-talk-04",
    "category": "camp",
    "trigger": "camp",
    "partySubset": "QS",
    "campState": null,
    "artId": null,
    "companion": "Q",
    "minBond": 0,
    "minZone": 1,
    "maxZone": 1,
    "requiresRevealed": null,
    "requiresFlags": [
      "z1_mira_bar_pact"
    ],
    "opener": [
      [
        "Q",
        "happy",
        "Psst, {H}, remember our pact right here after Brannoc's tavern? Stick close, keep my footing, call it even."
      ],
      [
        "S",
        "thinking",
        "Pacts over tavern furniture? That explains far too much about your early travels."
      ],
      [
        "Q",
        "happy",
        "Laugh if you want, {S}, I kept my end. Still standing right beside {H}."
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "You kept it, {Q}. Glad you came along.",
        "tone": "warm",
        "bondDelta": {
          "Q": 2,
          "S": 0
        },
        "setFlags": [
          "z1_qs_pact_honored"
        ],
        "reply": [
          [
            "H",
            "happy",
            "You kept your word from the first hall to here. Glad I said yes."
          ],
          [
            "Q",
            "shock",
            "Eep, {H}, don't get sincere in front of {S}. I've got a reputation!"
          ],
          [
            "S",
            "calm",
            "To be fair, {Q} has held the line when it counted."
          ]
        ]
      },
      {
        "id": "b",
        "label": "Both of you have kept me upright since.",
        "tone": "steady",
        "bondDelta": {
          "Q": 1,
          "S": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "happy",
            "Started alone at the entrance. Having both of you at my back changed everything."
          ],
          [
            "S",
            "calm",
            "A solid crew outweighs raw luck every time."
          ],
          [
            "Q",
            "happy",
            "Hear that? Solid crew! Even {S} admits we're a package deal!"
          ]
        ]
      },
      {
        "id": "c",
        "label": "Save the victory talk until we're done.",
        "tone": "blunt",
        "bondDelta": {
          "S": 1,
          "Q": -1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "sad",
            "The center is still ahead. Save the celebration for the way home."
          ],
          [
            "Q",
            "sad",
            "Mm... fair. Didn't mean to jinx us."
          ],
          [
            "S",
            "calm",
            "Keep that focus, {H}. We will need every ounce of it."
          ]
        ]
      }
    ]
  },
  {
    "id": "zone2-qs-talk-01",
    "category": "camp",
    "trigger": "camp",
    "partySubset": "QS",
    "campState": null,
    "artId": null,
    "companion": "S",
    "minBond": 0,
    "minZone": 2,
    "maxZone": 2,
    "requiresRevealed": null,
    "requiresFlags": [],
    "opener": [
      [
        "Q",
        "tired",
        "Back among strangle vines and pixie swarms. I did NOT miss these overgrown halls."
      ],
      [
        "S",
        "calm",
        "Curious. Returning past the inn makes these hollow treants look far less daunting than my notes claimed."
      ],
      [
        "Q",
        "happy",
        "That's because we're stronger now! And because {Q} learned not to step on twitchy roots."
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "Clear the roots first, then the wasps.",
        "tone": "steady",
        "bondDelta": {
          "S": 1,
          "Q": 1
        },
        "setFlags": [
          "z2_qs_vine_drill"
        ],
        "reply": [
          [
            "H",
            "thinking",
            "Every trick in this stretch is familiar now. Cut the vines, drop the giant wasps fast."
          ],
          [
            "S",
            "happy",
            "Clean order of operations. Returning with experience is a quiet pleasure."
          ],
          [
            "Q",
            "happy",
            "Who's turning a goblin swamp into a stroll now? Us!"
          ]
        ]
      },
      {
        "id": "b",
        "label": "You still tripped on a kobold wire, {Q}.",
        "tone": "teasing",
        "bondDelta": {
          "Q": 1,
          "S": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "happy",
            "Funny, a kobold tripwire snagged your boot just back there."
          ],
          [
            "Q",
            "shock",
            "Hey! That wire was camouflaged! Totally unfair!"
          ],
          [
            "S",
            "happy",
            "At least {Q} landed upright this time. Small victories."
          ]
        ]
      },
      {
        "id": "c",
        "label": "Don't linger here. Finish up and move.",
        "tone": "blunt",
        "bondDelta": {
          "S": 0,
          "Q": -1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "calm",
            "Wild boars and hobgoblin brutes still waste supplies. Let us keep moving."
          ],
          [
            "Q",
            "tired",
            "Sure, boss. No sightseeing among the killer shrubs."
          ],
          [
            "S",
            "calm",
            "Indeed. Forward is where our answers wait."
          ]
        ]
      }
    ]
  },
  {
    "id": "zone2-qs-talk-02",
    "category": "camp",
    "trigger": "camp",
    "partySubset": "QS",
    "campState": null,
    "artId": null,
    "companion": "S",
    "minBond": 0,
    "minZone": 2,
    "maxZone": 2,
    "requiresRevealed": null,
    "requiresFlags": [],
    "opener": [
      [
        "S",
        "thinking",
        "Look at the scratched Xs in these rooms, {Q}. Earlier I dismissed them as frantic limestone scribbles."
      ],
      [
        "Q",
        "shock",
        "Hold on, are you admitting {S} was wrong about a wall?! Somebody carve today's date in stone!"
      ],
      [
        "S",
        "thinking",
        "Merely refining an assessment, {Q}. The painter mapped every dead end before reaching the crystal halls."
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "Refining notes beats stubborn guesses.",
        "tone": "steady",
        "bondDelta": {
          "S": 1,
          "Q": 0
        },
        "setFlags": [
          "z2_qs_xmarks_rechecked"
        ],
        "reply": [
          [
            "H",
            "thinking",
            "Changing your mind when new proof shows up is smart, {S}."
          ],
          [
            "S",
            "happy",
            "Thank you, {H}. That is the whole point of keeping honest records."
          ],
          [
            "Q",
            "laugh",
            "Still sounds like a fancy way of saying oops!"
          ]
        ]
      },
      {
        "id": "b",
        "label": "Let {Q} enjoy the rare moment, {S}.",
        "tone": "warm",
        "bondDelta": {
          "Q": 1,
          "S": -1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "happy",
            "You're usually three steps ahead of us, {S}. Let {Q} have this one."
          ],
          [
            "Q",
            "happy",
            "Woo! Mark it down: {Q} wins round one!"
          ],
          [
            "S",
            "tired",
            "Nobody informed me we were keeping score in damp stone rooms."
          ]
        ]
      },
      {
        "id": "c",
        "label": "Those Xs still mean dead ends. Watch turns.",
        "tone": "direct",
        "bondDelta": {
          "S": 1,
          "Q": -1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "calm",
            "Either way, the painter got stuck here before moving on. We stay on our marks."
          ],
          [
            "S",
            "calm",
            "Practical as ever, {H}."
          ],
          [
            "Q",
            "tired",
            "Alright, alright, back to watching corners."
          ]
        ]
      }
    ]
  },
  {
    "id": "zone2-qs-talk-03",
    "category": "camp",
    "trigger": "camp",
    "partySubset": "QS",
    "campState": null,
    "artId": null,
    "companion": "Q",
    "minBond": 0,
    "minZone": 2,
    "maxZone": 2,
    "requiresRevealed": null,
    "requiresFlags": [],
    "opener": [
      [
        "Q",
        "happy",
        "Passing Wynn's tavern again made me grin. Remember sitting behind that wall of old maps, {S}?"
      ],
      [
        "S",
        "calm",
        "My advice was to turn around right there. You called me rude within three seconds."
      ],
      [
        "Q",
        "laugh",
        "Turns out ignoring you worked out rather well!"
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "Glad you came out of that booth, {S}.",
        "tone": "warm",
        "bondDelta": {
          "S": 1,
          "Q": 1
        },
        "setFlags": [
          "z2_qs_booth_memory"
        ],
        "reply": [
          [
            "H",
            "happy",
            "You warned us off, then walked right in beside us. We would not have lasted without you."
          ],
          [
            "S",
            "sad",
            "...I walked in with ten other crews. This is the first one that still laughs by the fire."
          ],
          [
            "Q",
            "calm",
            "Aw, {S}. Don't worry, we're walking back out together too."
          ]
        ]
      },
      {
        "id": "b",
        "label": "You did break Wynn's stool that night, {Q}.",
        "tone": "teasing",
        "bondDelta": {
          "Q": 1,
          "S": 0
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "happy",
            "Also, you owed Wynn a stool ten minutes after walking through the door."
          ],
          [
            "Q",
            "shock",
            "Why does everyone remember the stool and not my heroic orc-dodging?!"
          ],
          [
            "S",
            "happy",
            "Because the stool never swung back, {Q}."
          ]
        ]
      },
      {
        "id": "c",
        "label": "We still have deeper work past Wynn's.",
        "tone": "solemn",
        "bondDelta": {
          "S": 1,
          "Q": -1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "sad",
            "Good memories do not clear the center. Rest up so we can push back in."
          ],
          [
            "S",
            "calm",
            "True. Sentiment is pleasant, readiness is vital."
          ],
          [
            "Q",
            "calm",
            "Fine. Sleep first, reminisce after we win."
          ]
        ]
      }
    ]
  },
  {
    "id": "zone2-qs-talk-04",
    "category": "camp",
    "trigger": "camp",
    "partySubset": "QS",
    "campState": null,
    "artId": null,
    "companion": "Q",
    "minBond": 0,
    "minZone": 2,
    "maxZone": 2,
    "requiresRevealed": null,
    "requiresFlags": [
      "z2_vine_knife_share"
    ],
    "opener": [
      [
        "Q",
        "happy",
        "Ta-da! Still dry on my belt, {H}! Your spare vine knife from our first trip through these halls."
      ],
      [
        "S",
        "thinking",
        "You lent {Q} a spare blade in strangle-vine country? Bold choice, {H}."
      ],
      [
        "Q",
        "angry",
        "Not a speck of rust on it! Sliced two vines clean today!"
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "Keep it. You earned it ten times over.",
        "tone": "warm",
        "bondDelta": {
          "Q": 2,
          "S": 0
        },
        "setFlags": [
          "z2_qs_knife_gifted"
        ],
        "reply": [
          [
            "H",
            "happy",
            "It is yours now, {Q}. You took better care of it than I would have."
          ],
          [
            "Q",
            "shock",
            "Wait, for keeps? Even after all the goblin muck?"
          ],
          [
            "S",
            "calm",
            "A well-kept tool speaks well of its holder, {Q}. Well done."
          ]
        ]
      },
      {
        "id": "b",
        "label": "Good steel lasts when someone checks it.",
        "tone": "steady",
        "bondDelta": {
          "Q": 1,
          "S": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "happy",
            "Good steel lasts if you wipe it down after every fight. Glad you remembered."
          ],
          [
            "S",
            "happy",
            "Basic maintenance saves more lives than heroics."
          ],
          [
            "Q",
            "happy",
            "Behold! Responsible {Q}, right here in front of witnesses!"
          ]
        ]
      },
      {
        "id": "c",
        "label": "Just don't drop it in a fairy ambush.",
        "tone": "guarded",
        "bondDelta": {
          "S": 1,
          "Q": -1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "thinking",
            "Sheath stays latched tight when pixie swarms dive."
          ],
          [
            "Q",
            "tired",
            "Sure, sure, keep it latched. You sound just like {S} now."
          ],
          [
            "S",
            "calm",
            "High praise indeed."
          ]
        ]
      }
    ]
  },
  {
    "id": "zone1-qsa-talk-01",
    "category": "camp",
    "trigger": "camp",
    "partySubset": "QSA",
    "campState": null,
    "artId": null,
    "companion": "A",
    "minBond": 0,
    "minZone": 1,
    "maxZone": 1,
    "requiresRevealed": null,
    "requiresFlags": [],
    "opener": [
      [
        "A",
        "calm",
        "So this is where you started. Damp stone, cave rats, and Brannoc's tiny taproom up the hall."
      ],
      [
        "Q",
        "happy",
        "Welcome to the humble beginnings, {A}! Watch out for the slimes, they ruin good boots."
      ],
      [
        "A",
        "tired",
        "Feels strange seeing halls that don't hum with crystal dread. Almost forgot stone could just be stone."
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "This is what we're fighting to keep safe.",
        "tone": "solemn",
        "bondDelta": {
          "A": 1,
          "S": 1,
          "Q": 0
        },
        "setFlags": [
          "z1_qsa_outer_quiet"
        ],
        "reply": [
          [
            "H",
            "sad",
            "Quiet stone, normal folks at Brannoc's fire. That is what goes away if the deep halls win."
          ],
          [
            "A",
            "calm",
            "Yeah. Good reminder why we don't stop."
          ],
          [
            "S",
            "calm",
            "Perspective matters before a final push, {H}."
          ]
        ]
      },
      {
        "id": "b",
        "label": "Feels smaller now than on day one.",
        "tone": "open",
        "bondDelta": {
          "Q": 1,
          "A": 1,
          "S": 0
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "thinking",
            "First time through, every cave bat felt like a crisis. Now it feels quiet."
          ],
          [
            "Q",
            "laugh",
            "Plus we didn't have {A} glaring the mud toads into hiding!"
          ],
          [
            "A",
            "angry",
            "Don't drag me into your jokes, {Q}. Rest up."
          ]
        ]
      },
      {
        "id": "c",
        "label": "Don't get soft out here. Back in soon.",
        "tone": "blunt",
        "bondDelta": {
          "A": 1,
          "S": 0,
          "Q": -1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "calm",
            "Enjoy the quiet tonight, then we march straight back to the deep wing."
          ],
          [
            "A",
            "calm",
            "Good. No sense sitting by the entrance when the real fight waits inside."
          ],
          [
            "Q",
            "tired",
            "One warm meal at Brannoc's first, please?"
          ]
        ]
      }
    ]
  },
  {
    "id": "zone1-qsa-talk-02",
    "category": "camp",
    "trigger": "camp",
    "partySubset": "QSA",
    "campState": null,
    "artId": null,
    "companion": "A",
    "minBond": 0,
    "minZone": 1,
    "maxZone": 1,
    "requiresRevealed": null,
    "requiresFlags": [],
    "opener": [
      [
        "A",
        "angry",
        "You brought me all the way back past Brannoc's to stare at a chalk rat on the entrance wall?"
      ],
      [
        "S",
        "calm",
        "Look at the hand, {A}. The same person who painted the deep chambers started right here, shaking with fear."
      ],
      [
        "Q",
        "sad",
        "Yeah, {A}. Even big disasters start with someone scared near the door."
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "Seeing the whole trail makes it clearer.",
        "tone": "steady",
        "bondDelta": {
          "S": 1,
          "A": 1,
          "Q": 0
        },
        "setFlags": [
          "z1_qsa_trail_seen"
        ],
        "reply": [
          [
            "H",
            "thinking",
            "Seeing the first wall after the deep ones puts the whole story in one line."
          ],
          [
            "A",
            "angry",
            "...Still. Doesn't undo the mess, though. Just makes me angrier it went this far."
          ],
          [
            "S",
            "calm",
            "Anger with clear sight serves us better than blind fury, {A}."
          ]
        ]
      },
      {
        "id": "b",
        "label": "Ease up on {S} and {Q}. Worth a look.",
        "tone": "protective",
        "bondDelta": {
          "Q": 1,
          "S": 1,
          "A": -1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "tired",
            "No need to bark at them, {A}. Five minutes at the entrance costs us nothing."
          ],
          [
            "A",
            "calm",
            "Hmph. Fair enough. My patience is short this close to the end."
          ],
          [
            "Q",
            "calm",
            "Appreciate it, {H}. We'll move fast tomorrow."
          ]
        ]
      },
      {
        "id": "c",
        "label": "{A} is right. We've seen enough here.",
        "tone": "direct",
        "bondDelta": {
          "A": 1,
          "S": -1,
          "Q": 0
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "calm",
            "{A} has a point. The answers that matter are back at the center."
          ],
          [
            "A",
            "calm",
            "Finally someone talking sense."
          ],
          [
            "S",
            "tired",
            "Every piece matters, {H}, even the crude ones by the door."
          ]
        ]
      }
    ]
  },
  {
    "id": "zone1-qsa-talk-03",
    "category": "camp",
    "trigger": "camp",
    "partySubset": "QSA",
    "campState": null,
    "artId": null,
    "companion": "Q",
    "minBond": 0,
    "minZone": 1,
    "maxZone": 1,
    "requiresRevealed": null,
    "requiresFlags": [],
    "opener": [
      [
        "Q",
        "laugh",
        "Did you see Brannoc's face when {A} walked into the tavern? Thought the floorboards were gonna give out!"
      ],
      [
        "A",
        "angry",
        "I bought soup and sat down. Not my fault the outer inns only see green rookies."
      ],
      [
        "S",
        "calm",
        "To be fair, {A}, you did glare at a bowl of broth as though it owed you coin."
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "Good to hear all three of you trade barbs.",
        "tone": "warm",
        "bondDelta": {
          "Q": 1,
          "S": 1,
          "A": 0
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "happy",
            "After the deep halls, hearing you three argue over soup feels almost normal."
          ],
          [
            "Q",
            "happy",
            "Hear that, {A}? Even {H} likes our tavern comedy hour!"
          ],
          [
            "A",
            "tired",
            "Eat your rations and stop grinning at me."
          ]
        ]
      },
      {
        "id": "b",
        "label": "{A} kept us alive down deep. Let {A} glare.",
        "tone": "steady",
        "bondDelta": {
          "A": 1,
          "Q": -1,
          "S": 0
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "calm",
            "{A} stood in front of worse things than Brannoc's soup. Earned the glare."
          ],
          [
            "A",
            "calm",
            "Damn right. At least someone here remembers what's waiting back in the dark."
          ],
          [
            "Q",
            "calm",
            "Fair. Still funny, though."
          ]
        ]
      },
      {
        "id": "c",
        "label": "Rest your voices. Long walk back inward.",
        "tone": "guarded",
        "bondDelta": {
          "A": 1,
          "S": 1,
          "Q": -1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "tired",
            "Save the banter. It is a long march back from the outer halls."
          ],
          [
            "S",
            "calm",
            "Indeed. Early start at dawn."
          ],
          [
            "Q",
            "sad",
            "Ugh, fine. Quiet camp tonight."
          ]
        ]
      }
    ]
  },
  {
    "id": "zone1-qsa-talk-04",
    "category": "camp",
    "trigger": "camp",
    "partySubset": "QSA",
    "campState": null,
    "artId": null,
    "companion": "Q",
    "minBond": 0,
    "minZone": 1,
    "maxZone": 1,
    "requiresRevealed": null,
    "requiresFlags": [
      "art_z1_spider_watch"
    ],
    "opener": [
      [
        "Q",
        "happy",
        "Oh, {A}, see that spider hall? On our first walk, {H} promised to watch the rafters for me."
      ],
      [
        "A",
        "calm",
        "Smart habit. Most rookies stare at their boots and eat a drop from above."
      ],
      [
        "S",
        "thinking",
        "An early habit that still served us well against diving griffins and wyverns."
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "Still watching overhead for all of you.",
        "tone": "protective",
        "bondDelta": {
          "Q": 1,
          "S": 1,
          "A": 1
        },
        "setFlags": [
          "z1_qsa_watch_all"
        ],
        "reply": [
          [
            "H",
            "happy",
            "Started with one promise by the spider room. Holds for all three of you now."
          ],
          [
            "A",
            "calm",
            "And I've got the front. We keep that order, we walk out."
          ],
          [
            "Q",
            "happy",
            "Oh, {A}, almost sounding sentimental!"
          ],
          [
            "S",
            "calm",
            "Do not push your luck, {Q}."
          ]
        ]
      },
      {
        "id": "b",
        "label": "These giant spiders look tiny now.",
        "tone": "dry",
        "bondDelta": {
          "Q": 1,
          "A": 0,
          "S": -1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "happy",
            "After wyverns and shadow drakes, a ceiling spider barely makes me blink."
          ],
          [
            "Q",
            "laugh",
            "Speak for yourself. Eight legs is still six too many!"
          ],
          [
            "S",
            "tired",
            "Complacency kills veterans faster than monsters do, {H}."
          ]
        ]
      },
      {
        "id": "c",
        "label": "Good habits don't care what hall we're in.",
        "tone": "steady",
        "bondDelta": {
          "A": 1,
          "S": 1,
          "Q": 0
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "thinking",
            "Check the ceiling, check the corners, never rush an arch. Same rule everywhere."
          ],
          [
            "A",
            "calm",
            "That's how old soldiers stay old."
          ],
          [
            "S",
            "happy",
            "Exactly so."
          ]
        ]
      }
    ]
  },
  {
    "id": "zone2-qsa-talk-01",
    "category": "camp",
    "trigger": "camp",
    "partySubset": "QSA",
    "campState": null,
    "artId": null,
    "companion": "A",
    "minBond": 0,
    "minZone": 2,
    "maxZone": 2,
    "requiresRevealed": null,
    "requiresFlags": [],
    "opener": [
      [
        "A",
        "angry",
        "Strangle vines in a stone maze. Never saw this stretch on my way down, and I already hate it."
      ],
      [
        "Q",
        "laugh",
        "Aha! Finally something {A} hates more than my jokes! Wait till a pixie swarm buzzes your helmet."
      ],
      [
        "S",
        "calm",
        "Keep your blade low for the roots and watch the hollow treants, {A}. They blend into the pillars."
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "Let {Q} and {S} guide us through this ring.",
        "tone": "steady",
        "bondDelta": {
          "Q": 1,
          "S": 1,
          "A": 0
        },
        "setFlags": [
          "z2_qsa_vine_guide"
        ],
        "reply": [
          [
            "H",
            "thinking",
            "We walked these overgrown halls before, {A}. Follow our calls on the treants."
          ],
          [
            "A",
            "calm",
            "Alright. You know the ground, I'll chop whatever grabs us."
          ],
          [
            "Q",
            "happy",
            "Ooh, {A} taking directions from us! Frame this moment!"
          ]
        ]
      },
      {
        "id": "b",
        "label": "Just hack straight through the brush, {A}.",
        "tone": "blunt",
        "bondDelta": {
          "A": 1,
          "Q": 0,
          "S": -1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "tired",
            "Nothing subtle about strangle vines. Cut them clean and keep walking."
          ],
          [
            "A",
            "calm",
            "Now that's a tactic I understand."
          ],
          [
            "S",
            "tired",
            "Hacking blindly wakes every giant wasp in the corridor, {H}."
          ]
        ]
      },
      {
        "id": "c",
        "label": "Wynn's fire is close if we need a breather.",
        "tone": "gentle",
        "bondDelta": {
          "Q": 1,
          "A": -1,
          "S": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "tired",
            "Wynn's inn is just up the hall if anyone wants hot stew before heading back."
          ],
          [
            "S",
            "calm",
            "Brief resupply at the inn is never wasted."
          ],
          [
            "A",
            "angry",
            "We're not on holiday. Eat fast and move."
          ]
        ]
      }
    ]
  },
  {
    "id": "zone2-qsa-talk-02",
    "category": "camp",
    "trigger": "camp",
    "partySubset": "QSA",
    "campState": null,
    "artId": null,
    "companion": "A",
    "minBond": 0,
    "minZone": 2,
    "maxZone": 2,
    "requiresRevealed": null,
    "requiresFlags": [],
    "opener": [
      [
        "A",
        "calm",
        "Hobgoblin brutes, goblins, and wild boars... and half the walls scratched full of Xs."
      ],
      [
        "S",
        "calm",
        "Someone trapped in these turns painted every failed path before figuring a way deeper, {A}."
      ],
      [
        "Q",
        "sad",
        "Even drew a little figure standing outside the maze. Just wishing to be free."
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "We won't leave anyone else trapped here.",
        "tone": "solemn",
        "bondDelta": {
          "A": 1,
          "Q": 1,
          "S": 1
        },
        "setFlags": [
          "z2_qsa_free_vow"
        ],
        "reply": [
          [
            "H",
            "sad",
            "Too many people walked into these turns and never found the way back out."
          ],
          [
            "A",
            "sad",
            "My crew walked in and never came out. We end this so the list stops growing."
          ],
          [
            "Q",
            "calm",
            "We're with you, {A}. All the way."
          ],
          [
            "S",
            "calm",
            "Agreed. No more names added to these walls."
          ]
        ]
      },
      {
        "id": "b",
        "label": "Good reminder why we map every turn.",
        "tone": "steady",
        "bondDelta": {
          "S": 1,
          "A": 1,
          "Q": 0
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "thinking",
            "Getting turned around here wears a crew down before the real fights even start."
          ],
          [
            "S",
            "happy",
            "Precisely why disciplined charting keeps us ahead."
          ],
          [
            "A",
            "calm",
            "Keep your charts tight, {S}. I'll keep the boars off you."
          ]
        ]
      },
      {
        "id": "c",
        "label": "Old paint won't help us now. Keep moving.",
        "tone": "blunt",
        "bondDelta": {
          "A": 1,
          "S": -1,
          "Q": -1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "calm",
            "These walls are old news to us. No point dwelling on dead ends."
          ],
          [
            "A",
            "calm",
            "Agreed. Back to the real work."
          ],
          [
            "Q",
            "tired",
            "Grumble, grumble. Walking."
          ]
        ]
      }
    ]
  },
  {
    "id": "zone2-qsa-talk-03",
    "category": "camp",
    "trigger": "camp",
    "partySubset": "QSA",
    "campState": null,
    "artId": null,
    "companion": "Q",
    "minBond": 0,
    "minZone": 2,
    "maxZone": 2,
    "requiresRevealed": null,
    "requiresFlags": [],
    "opener": [
      [
        "Q",
        "happy",
        "Guess what, {A}? At Wynn's inn up ahead, we recruited {S} from behind a fortress of maps!"
      ],
      [
        "A",
        "calm",
        "Surprised {S} ever came out from behind paper. Most folk who read all day don't last ten steps."
      ],
      [
        "S",
        "angry",
        "Ten expeditions, and I walked out of every one alive, {A}. Watch who you call fragile."
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "{S} carried us through worse than this.",
        "tone": "protective",
        "bondDelta": {
          "S": 2,
          "Q": 0,
          "A": -1
        },
        "setFlags": [
          "z2_qsa_defended_sorrel"
        ],
        "reply": [
          [
            "H",
            "tired",
            "Back off, {A}. {S} kept our whole line standing when the deep monsters hit."
          ],
          [
            "A",
            "tired",
            "...Fair. I saw {S} hold steady past Miso's door. Spoke too fast."
          ],
          [
            "S",
            "calm",
            "Apology accepted. Now let us eat."
          ]
        ]
      },
      {
        "id": "b",
        "label": "Both of you are stubborn. That's why we live.",
        "tone": "dry",
        "bondDelta": {
          "A": 1,
          "S": 1,
          "Q": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "happy",
            "Two of the most stubborn people I have ever met. Honestly, that is why we're still breathing."
          ],
          [
            "Q",
            "laugh",
            "What about me?! I'm stubborn too!"
          ],
          [
            "A",
            "calm",
            "You're loud, {Q}. Different thing. Still useful."
          ]
        ]
      },
      {
        "id": "c",
        "label": "Stop bickering before the orcs hear us.",
        "tone": "blunt",
        "bondDelta": {
          "A": 1,
          "S": 0,
          "Q": -1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "tired",
            "Voices down. Every sound carries right down these corridors to the orc patrols."
          ],
          [
            "A",
            "calm",
            "Right. Quiet camp."
          ],
          [
            "S",
            "calm",
            "Sensible. I will take second watch."
          ]
        ]
      }
    ]
  },
  {
    "id": "zone2-qsa-talk-04",
    "category": "camp",
    "trigger": "camp",
    "partySubset": "QSA",
    "campState": null,
    "artId": null,
    "companion": "Q",
    "minBond": 0,
    "minZone": 2,
    "maxZone": 2,
    "requiresRevealed": null,
    "requiresFlags": [
      "z2_chalk_marks"
    ],
    "opener": [
      [
        "Q",
        "happy",
        "There! That corner stone, {H}! Your old chalk marks from our first walk through these halls are still there!"
      ],
      [
        "A",
        "calm",
        "Clean notch, low where monsters don't rub it off. Good field craft, {H}. Sharp eye, {Q}."
      ],
      [
        "S",
        "thinking",
        "We are far past these corners now, and seeing our own trail back is strangely grounding."
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "Those marks will guide us home too.",
        "tone": "warm",
        "bondDelta": {
          "Q": 1,
          "S": 1,
          "A": 1
        },
        "setFlags": [
          "z2_qsa_home_trail"
        ],
        "reply": [
          [
            "H",
            "happy",
            "Marked the way in so we could always find the way back out. Still holds."
          ],
          [
            "Q",
            "happy",
            "Woo! One straight line back to daylight when we're done!"
          ],
          [
            "A",
            "calm",
            "Leave them fresh. We'll walk past them one last time on the way home."
          ]
        ]
      },
      {
        "id": "b",
        "label": "Credit {Q} for keeping me from losing count.",
        "tone": "open",
        "bondDelta": {
          "Q": 2,
          "S": 0,
          "A": 0
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "happy",
            "Having {Q} spot my old chalk marks kept me from doubling back twice."
          ],
          [
            "Q",
            "laugh",
            "Ha! Told you I'd spot your old marks, {H}!"
          ],
          [
            "A",
            "tired",
            "Huh. Even loud lookouts have their uses."
          ]
        ]
      },
      {
        "id": "c",
        "label": "Don't trust old chalk alone. Check the map.",
        "tone": "guarded",
        "bondDelta": {
          "S": 1,
          "A": 1,
          "Q": -1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "thinking",
            "Stones shift down here. Cross-check the chalk against {S} and our map."
          ],
          [
            "S",
            "happy",
            "Wise. Never rely on a single marker."
          ],
          [
            "Q",
            "tired",
            "Way to ruin a cute nostalgia moment, {H}."
          ]
        ]
      }
    ]
  },
  {
    "id": "zone3-qsa-talk-01",
    "category": "camp",
    "trigger": "camp",
    "partySubset": "QSA",
    "campState": null,
    "artId": null,
    "companion": "A",
    "minBond": 0,
    "minZone": 3,
    "maxZone": 3,
    "requiresRevealed": null,
    "requiresFlags": [],
    "opener": [
      [
        "A",
        "angry",
        "Wraiths, pale banshees, and bone crawlers rattling in the dark. No wonder Sylvaine's tavern stays half-empty."
      ],
      [
        "S",
        "calm",
        "This is where most crews I guided turned back, {A}. The undead wear nerves down faster than steel."
      ],
      [
        "Q",
        "tired",
        "Plus the harpies screech right when you try to catch your breath."
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "With {A} on point, these halls feel lighter.",
        "tone": "steady",
        "bondDelta": {
          "A": 1,
          "S": 0,
          "Q": 1
        },
        "setFlags": [
          "z3_qsa_brunn_point"
        ],
        "reply": [
          [
            "H",
            "thinking",
            "First time through, werewolves and skeletons pushed us hard. Having {A} up front changes the fight."
          ],
          [
            "A",
            "calm",
            "Bone breaks just like anything else if you swing through it."
          ],
          [
            "Q",
            "happy",
            "Remind me never to stand in front of your swing, {A}."
          ]
        ]
      },
      {
        "id": "b",
        "label": "Stay tight against wraiths and banshees.",
        "tone": "direct",
        "bondDelta": {
          "S": 1,
          "A": 1,
          "Q": 0
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "thinking",
            "Keep close formation. Wraiths and banshees love catching someone alone."
          ],
          [
            "S",
            "calm",
            "Sound tactics. Nobody drifts from the lantern light."
          ],
          [
            "A",
            "calm",
            "Agreed. Stay shoulder to shoulder."
          ]
        ]
      },
      {
        "id": "c",
        "label": "We already beat worse past Miso's door.",
        "tone": "blunt",
        "bondDelta": {
          "A": 1,
          "S": -1,
          "Q": 0
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "calm",
            "We fought dragons and minotaurs deeper in. Skeletons should not slow us down."
          ],
          [
            "A",
            "calm",
            "True enough. Clear them out and keep moving."
          ],
          [
            "S",
            "tired",
            "Overconfidence in a crypt has buried stronger crews than ours, {H}."
          ]
        ]
      }
    ]
  },
  {
    "id": "zone3-qsa-talk-02",
    "category": "camp",
    "trigger": "camp",
    "partySubset": "QSA",
    "campState": null,
    "artId": null,
    "companion": "A",
    "minBond": 0,
    "minZone": 3,
    "maxZone": 3,
    "requiresRevealed": null,
    "requiresFlags": [],
    "opener": [
      [
        "A",
        "shock",
        "So that's the cracked crystal room you kept talking about. One thin split and a ribbon of dark smoke."
      ],
      [
        "S",
        "sad",
        "Yes, {A}. Every monster pouring through these halls traces back to that fracture."
      ],
      [
        "A",
        "angry",
        "All those empty homes at the edge of the maze... over one crack in a rock."
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "That's why we finish it at the center.",
        "tone": "solemn",
        "bondDelta": {
          "A": 2,
          "S": 1,
          "Q": 0
        },
        "setFlags": [
          "z3_qsa_crack_witnessed"
        ],
        "reply": [
          [
            "H",
            "sad",
            "Now you have seen where it started, {A}. We go back in and stop it for good."
          ],
          [
            "A",
            "calm",
            "Seeing it with my own eyes makes my grip steadier."
          ],
          [
            "S",
            "calm",
            "We know the whole chain now, from first crack to iron door."
          ]
        ]
      },
      {
        "id": "b",
        "label": "Give {A} a minute, {Q}. It hits hard.",
        "tone": "gentle",
        "bondDelta": {
          "A": 1,
          "Q": 0,
          "S": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "sad",
            "Hit me the same way the first time I stood in that room. Take a breath."
          ],
          [
            "A",
            "tired",
            "I don't need a breather. Just... glad I saw it."
          ],
          [
            "Q",
            "sad",
            "Mmhm. Quiet room. Still gives me chills too."
          ]
        ]
      },
      {
        "id": "c",
        "label": "Anger won't close it. Keep your head cool.",
        "tone": "blunt",
        "bondDelta": {
          "S": 1,
          "A": -1,
          "Q": 0
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "calm",
            "Save the rage for what guards the center, {A}. We need cool heads."
          ],
          [
            "A",
            "angry",
            "Don't lecture me on anger, {H}. I know where to aim it."
          ],
          [
            "S",
            "calm",
            "Both of you are right. Focus it, do not waste it."
          ]
        ]
      }
    ]
  },
  {
    "id": "zone3-qsa-talk-03",
    "category": "camp",
    "trigger": "camp",
    "partySubset": "QSA",
    "campState": null,
    "artId": null,
    "companion": "S",
    "minBond": 0,
    "minZone": 3,
    "maxZone": 3,
    "requiresRevealed": null,
    "requiresFlags": [],
    "opener": [
      [
        "Q",
        "thinking",
        "Say, {S}, did you notice Sylvaine didn't even blink when {A} stomped past the bar?"
      ],
      [
        "S",
        "calm",
        "Sylvaine has watched ten of my past crews walk down that corridor. Little surprises Sylvaine anymore."
      ],
      [
        "A",
        "tired",
        "Decent keeper. Doesn't ask stupid questions, pours hot stew, minds the door."
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "We're the crew that walks back out smiling.",
        "tone": "warm",
        "bondDelta": {
          "Q": 1,
          "S": 1,
          "A": 0
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "happy",
            "Next time we pass Sylvaine's bar, we will be on our way home for good."
          ],
          [
            "Q",
            "happy",
            "Ooh, and I'm ordering two bowls of stew to celebrate!"
          ],
          [
            "S",
            "happy",
            "That is a future I would very much like to see, {H}."
          ],
          [
            "A",
            "calm",
            "Finish the job first. Eat later."
          ]
        ]
      },
      {
        "id": "b",
        "label": "{A} actually liked a tavern. Mark the day.",
        "tone": "teasing",
        "bondDelta": {
          "Q": 1,
          "A": -1,
          "S": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "happy",
            "High praise from {A}. Sylvaine should hang that on a sign."
          ],
          [
            "Q",
            "laugh",
            "Wow! Warmest review {A} has ever given!"
          ],
          [
            "A",
            "angry",
            "Quiet, both of you. Get some sleep."
          ]
        ]
      },
      {
        "id": "c",
        "label": "Check our rations before we leave camp.",
        "tone": "steady",
        "bondDelta": {
          "A": 1,
          "S": 1,
          "Q": -1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "thinking",
            "Dire wolves and centaurs chew through supplies. Count what we have left."
          ],
          [
            "S",
            "calm",
            "Already tallied. Enough for the march back inward."
          ],
          [
            "A",
            "calm",
            "Move at first light."
          ]
        ]
      }
    ]
  },
  {
    "id": "zone3-qsa-talk-04",
    "category": "camp",
    "trigger": "camp",
    "partySubset": "QSA",
    "campState": null,
    "artId": null,
    "companion": "S",
    "minBond": 0,
    "minZone": 3,
    "maxZone": 3,
    "requiresRevealed": null,
    "requiresFlags": [
      "z3_chest_tap_rule"
    ],
    "opener": [
      [
        "S",
        "thinking",
        "Remember our steel-tap rule for grave mimics, {H}? {A} nearly pried a blinking chest open bare-handed today."
      ],
      [
        "A",
        "angry",
        "How was I supposed to know a wooden box in this crypt had teeth?!"
      ],
      [
        "Q",
        "laugh",
        "HA! See, {S}? Not just {Q}! Even the big veteran got fooled by shiny loot!"
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "Tap every lid with steel first, {A}.",
        "tone": "steady",
        "bondDelta": {
          "S": 1,
          "A": 1,
          "Q": 0
        },
        "setFlags": [
          "z3_qsa_brunn_taps"
        ],
        "reply": [
          [
            "H",
            "thinking",
            "New recruit rule, {A}. Steel taps the lid before any hand touches the latch."
          ],
          [
            "A",
            "tired",
            "...Fine. Stupid biting boxes. I'll tap the next one with a flat blade."
          ],
          [
            "S",
            "happy",
            "Discipline spreads. Most gratifying."
          ]
        ]
      },
      {
        "id": "b",
        "label": "At least {A} punched it back shut.",
        "tone": "teasing",
        "bondDelta": {
          "A": 1,
          "Q": 1,
          "S": -1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "happy",
            "To be fair, slamming a grave mimic shut with one gauntlet was impressive."
          ],
          [
            "Q",
            "laugh",
            "Ten out of ten form! That chest regretted waking up!"
          ],
          [
            "S",
            "tired",
            "Next time, kindly avoid letting the furniture bite your knuckles first."
          ]
        ]
      },
      {
        "id": "c",
        "label": "Stop mocking {A}, {Q}. You did it first.",
        "tone": "blunt",
        "bondDelta": {
          "A": 1,
          "Q": -1,
          "S": 0
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "calm",
            "Easy, {Q}. You almost lost two fingers to the exact same trick last visit."
          ],
          [
            "Q",
            "sad",
            "Come on, {H}, let me have five seconds of glory!"
          ],
          [
            "A",
            "calm",
            "Hmph. At least {H} keeps score fair."
          ]
        ]
      }
    ]
  },
  {
    "id": "zone4-qsa-talk-01",
    "category": "camp",
    "trigger": "camp",
    "partySubset": "QSA",
    "campState": null,
    "artId": null,
    "companion": "A",
    "minBond": 0,
    "minZone": 4,
    "maxZone": 4,
    "requiresRevealed": null,
    "requiresFlags": [],
    "opener": [
      [
        "A",
        "angry",
        "Stone gargoyles, bronze cyclopses, and half a crowd hiding at Miso's tavern while the stone hums louder."
      ],
      [
        "S",
        "thinking",
        "Plain blows barely scratch those stone hides, {A}. Skills and sharp timing break them down."
      ],
      [
        "Q",
        "scared",
        "The air down here feels thick, too. Glad we've got four blades now instead of three."
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "Four of us together. That's the difference.",
        "tone": "steady",
        "bondDelta": {
          "A": 1,
          "S": 1,
          "Q": 1
        },
        "setFlags": [
          "z4_qsa_four_strong"
        ],
        "reply": [
          [
            "H",
            "thinking",
            "Three of us scraped through here earlier. Four of us can break straight through."
          ],
          [
            "A",
            "calm",
            "You stood your ground when Miso's whole room froze. That's why I walked out with you."
          ],
          [
            "S",
            "calm",
            "Balanced steel and steady focus. We will hold."
          ],
          [
            "Q",
            "calm",
            "Close behind you all. Nobody drops."
          ]
        ]
      },
      {
        "id": "b",
        "label": "Don't waste breath on Miso's crowd, {A}.",
        "tone": "direct",
        "bondDelta": {
          "A": 0,
          "S": 1,
          "Q": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "sad",
            "People at Miso's inn are scared, not evil. Save your strength for the minotaurs."
          ],
          [
            "S",
            "calm",
            "Well put, {H}. Fear is the most natural thing in this dark wing."
          ],
          [
            "A",
            "tired",
            "...Fine. Still wish one of them had picked up a shield."
          ]
        ]
      },
      {
        "id": "c",
        "label": "Save our best skills for the stone hides.",
        "tone": "guarded",
        "bondDelta": {
          "S": 1,
          "A": 1,
          "Q": -1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "thinking",
            "Conserve mana for gargoyles and cyclopses. Plain swings waste turns on them."
          ],
          [
            "A",
            "calm",
            "Got it. Heavy strikes when the armor's thick."
          ],
          [
            "Q",
            "tired",
            "Copy that. No flashy moves on ember hellhounds."
          ]
        ]
      }
    ]
  },
  {
    "id": "zone4-qsa-talk-02",
    "category": "camp",
    "trigger": "camp",
    "partySubset": "QSA",
    "campState": null,
    "artId": null,
    "companion": "A",
    "minBond": 0,
    "minZone": 4,
    "maxZone": 4,
    "requiresRevealed": null,
    "requiresFlags": [],
    "opener": [
      [
        "A",
        "angry",
        "Look at those painted dark robes around the crystal, {S}. That circle wrecked everything for all of us."
      ],
      [
        "S",
        "thinking",
        "Notice the purple tendrils and the figures thrown back in the smoke, {A}. They lost control in seconds."
      ],
      [
        "Q",
        "sad",
        "Doesn't look like villains laughing. Looks like a mess that blew up in everyone's face."
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "Mistake or not, we still clean up the bill.",
        "tone": "solemn",
        "bondDelta": {
          "A": 1,
          "S": 1,
          "Q": 1
        },
        "setFlags": [
          "z4_qsa_circle_reckoned"
        ],
        "reply": [
          [
            "H",
            "sad",
            "Whether they meant harm or lost control, the smoke still poured out. We finish it."
          ],
          [
            "A",
            "calm",
            "Fair. I don't care why the roof fell, only that we stop it crushing more folks."
          ],
          [
            "S",
            "calm",
            "Clear purpose. That is all we need from here."
          ]
        ]
      },
      {
        "id": "b",
        "label": "Listen to {S} and {Q}. Look past the rage.",
        "tone": "gentle",
        "bondDelta": {
          "S": 1,
          "Q": 1,
          "A": -1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "thinking",
            "Look at the thrown figures, {A}. Knowing what went wrong helps us avoid the same trap."
          ],
          [
            "A",
            "tired",
            "Doesn't make me like them any better. Still... I hear you."
          ],
          [
            "Q",
            "calm",
            "Glad you actually looked, {A}."
          ]
        ]
      },
      {
        "id": "c",
        "label": "{A} is right. Reckless hands caused this.",
        "tone": "blunt",
        "bondDelta": {
          "A": 2,
          "S": -1,
          "Q": 0
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "sad",
            "Nobody forced them to crack a crystal that big. Reckless hands carry the blame."
          ],
          [
            "A",
            "calm",
            "Exactly. Good intentions don't bury the dead."
          ],
          [
            "S",
            "sad",
            "Harsh, {H}, yet scarcely untrue."
          ]
        ]
      }
    ]
  },
  {
    "id": "zone4-qsa-talk-03",
    "category": "camp",
    "trigger": "camp",
    "partySubset": "QSA",
    "campState": null,
    "artId": null,
    "companion": "Q",
    "minBond": 0,
    "minZone": 4,
    "maxZone": 4,
    "requiresRevealed": null,
    "requiresFlags": [],
    "opener": [
      [
        "Q",
        "tired",
        "Manticore venom, lizard men scales, ogre warlords yelling... does anything in this dark wing fight polite?"
      ],
      [
        "A",
        "calm",
        "Polite gets you killed. Wait till we cross past Miso's door; nothing gets softer from here."
      ],
      [
        "S",
        "calm",
        "{Q} is venting nerves, {A}. Let {Q} speak without turning every remark into a drill."
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "Let {Q} vent. Keeps the dark from winning.",
        "tone": "warm",
        "bondDelta": {
          "Q": 2,
          "S": 1,
          "A": -1
        },
        "setFlags": [
          "z4_qsa_vent_ok"
        ],
        "reply": [
          [
            "H",
            "calm",
            "Let {Q} vent. {S} is right. A little complaining by the fire keeps our heads straight."
          ],
          [
            "Q",
            "happy",
            "Thank you! Two votes for healthy grumbling!"
          ],
          [
            "A",
            "tired",
            "Grumble quiet, then. Lamias don't sleep."
          ]
        ]
      },
      {
        "id": "b",
        "label": "Check our antidotes and gear before sleep.",
        "tone": "steady",
        "bondDelta": {
          "A": 1,
          "S": 1,
          "Q": 0
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "thinking",
            "Manticores and ember hellhounds burn through cures fast. Check every pouch now."
          ],
          [
            "S",
            "calm",
            "Counted and sorted. Enough for the next push."
          ],
          [
            "A",
            "calm",
            "Sharp gear beats wishful thinking."
          ]
        ]
      },
      {
        "id": "c",
        "label": "All of us are worn thin. Rest now.",
        "tone": "gentle",
        "bondDelta": {
          "A": 1,
          "Q": 1,
          "S": 0
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "tired",
            "The dark wing wears on everyone. Eat, sit back, and take shifts on watch."
          ],
          [
            "A",
            "calm",
            "I'll take first watch. You three rest."
          ],
          [
            "Q",
            "calm",
            "...Thanks, {A}. Really."
          ]
        ]
      }
    ]
  },
  {
    "id": "zone4-qsa-talk-04",
    "category": "camp",
    "trigger": "camp",
    "partySubset": "QSA",
    "campState": null,
    "artId": null,
    "companion": "S",
    "minBond": 0,
    "minZone": 4,
    "maxZone": 4,
    "requiresRevealed": null,
    "requiresFlags": [
      "z4_scorpion_first"
    ],
    "opener": [
      [
        "S",
        "happy",
        "Our scorpion-first rule held cleanly today, {H}. {A} broke the shell before the minotaur even stamped."
      ],
      [
        "A",
        "calm",
        "Smart call. Knock out whatever shields the pack, then brace when the horns drop."
      ],
      [
        "Q",
        "happy",
        "Check us out! Even {A} likes our battle plan!"
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "Keep calling targets clean and we'll live.",
        "tone": "steady",
        "bondDelta": {
          "A": 1,
          "S": 1,
          "Q": 1
        },
        "setFlags": [
          "z4_qsa_pack_tactics"
        ],
        "reply": [
          [
            "H",
            "thinking",
            "Every monster down here has a tell. Call it out, break the shield, guard the charge."
          ],
          [
            "A",
            "calm",
            "Cleanest crew I've ever marched with. Don't let it slip past Miso's door."
          ],
          [
            "S",
            "happy",
            "We will carry that exact discipline all the way to the center."
          ]
        ]
      },
      {
        "id": "b",
        "label": "Credit {S} for spotting the shell trick.",
        "tone": "warm",
        "bondDelta": {
          "S": 2,
          "A": 0,
          "Q": 0
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "happy",
            "{S} caught how the giant scorpions shielded the pack before we lost anyone."
          ],
          [
            "S",
            "calm",
            "Observation is my contribution, {H}. Execution belongs to all four of us."
          ],
          [
            "A",
            "calm",
            "Sharp eyes, {S}. Keep calling them out."
          ]
        ]
      },
      {
        "id": "c",
        "label": "Wait till we test it past Miso's tavern.",
        "tone": "guarded",
        "bondDelta": {
          "A": 1,
          "S": 0,
          "Q": -1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "thinking",
            "Works on scorpions and griffins. We still have to see what waits past Miso's door."
          ],
          [
            "A",
            "calm",
            "Same rules apply. Watch the tells, stay alive."
          ],
          [
            "Q",
            "scared",
            "Great, now I'm wondering what's bigger than a minotaur."
          ]
        ]
      }
    ]
  },
  {
    "id": "hc-z1-q-01",
    "category": "camp",
    "trigger": "camp",
    "partySubset": "Q",
    "campState": "hurt",
    "artId": null,
    "companion": "Q",
    "minBond": 0,
    "minZone": 1,
    "maxZone": 1,
    "requiresRevealed": null,
    "requiresFlags": [],
    "opener": [
      [
        "Q",
        "tired",
        "Okay, tiny problem. My ankle folded when that mud toad lunged, and now it's the size of a turnip."
      ],
      [
        "H",
        "thinking",
        "Don't put weight on it. Prop your boot up on my pack."
      ],
      [
        "Q",
        "happy",
        "Look at you, turning luggage into furniture. Real smooth, {H}."
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "Unlace the boot before it swells tighter.",
        "tone": "warm",
        "bondDelta": {
          "Q": 2
        },
        "setFlags": [
          "hc_z1_mira_ankle"
        ],
        "reply": [
          [
            "H",
            "thinking",
            "Let me unlace it slow. Tight leather makes a sprain throb all night."
          ],
          [
            "Q",
            "shock",
            "Yow! Easy, easy, those are my good ankles!"
          ],
          [
            "Q",
            "calm",
            "...Okay, that already feels better. You've done this before, haven't you?"
          ]
        ]
      },
      {
        "id": "b",
        "label": "We rest extra here. No limping through bats.",
        "tone": "steady",
        "bondDelta": {
          "Q": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "thinking",
            "We sit until the swelling drops. One bad step in a dark hall gets us cornered."
          ],
          [
            "Q",
            "sad",
            "Ugh, I hate slowing you down on day one, {H}."
          ],
          [
            "Q",
            "tired",
            "Give me an hour and I'll be hopping circles around those toads again."
          ]
        ]
      },
      {
        "id": "c",
        "label": "Stop hopping on wet moss during fights.",
        "tone": "blunt",
        "bondDelta": {
          "Q": -1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "tired",
            "Plant your heels on dry stone. Fancy footwork on slick moss is asking for a sprain."
          ],
          [
            "Q",
            "angry",
            "Excuse me, that toad was the size of a barrel! I didn't have time to survey the floor!"
          ],
          [
            "Q",
            "tired",
            "Fine. Boring flat feet from now on. Happy?"
          ]
        ]
      }
    ]
  },
  {
    "id": "hc-z1-q-02",
    "category": "camp",
    "trigger": "camp",
    "partySubset": "Q",
    "campState": "hurt",
    "artId": null,
    "companion": "Q",
    "minBond": 0,
    "minZone": 1,
    "maxZone": 1,
    "requiresRevealed": null,
    "requiresFlags": [],
    "opener": [
      [
        "H",
        "tired",
        "Give me a second. That rock slam knocked every bit of air straight out of my ribs."
      ],
      [
        "Q",
        "scared",
        "Whoa, hey, sit back! You went white for a second there, {H}. Don't scare me like that!"
      ],
      [
        "Q",
        "sad",
        "Seriously. Tell me nothing cracked when you hit the wall."
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "Just bruised ribs. I'm breathing fine now.",
        "tone": "steady",
        "bondDelta": {
          "Q": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "calm",
            "Nothing snapped. Just bruised ribs and a loud thump."
          ],
          [
            "Q",
            "tired",
            "Phew. Okay. Good. Because dragging you back to Brannoc's inn would ruin my back."
          ],
          [
            "Q",
            "calm",
            "Sit still. I'll build up the fire so you don't have to bend."
          ]
        ]
      },
      {
        "id": "b",
        "label": "You pulled the creeper off me. Thanks.",
        "tone": "warm",
        "bondDelta": {
          "Q": 2
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "happy",
            "You dragged that fungus creeper off before it could swing twice. Owe you one."
          ],
          [
            "Q",
            "shock",
            "Wait, are we keeping score? Because saving you is worth at least three hot stews."
          ],
          [
            "Q",
            "happy",
            "Rest up, {H}. I've got the lantern tonight."
          ]
        ]
      },
      {
        "id": "c",
        "label": "Quit hovering. I've taken harder falls.",
        "tone": "guarded",
        "bondDelta": {
          "Q": -1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "tired",
            "I'm fine, {Q}. Hovering over me won't make my ribs heal faster."
          ],
          [
            "Q",
            "angry",
            "Sorry for checking if you still have working lungs!"
          ],
          [
            "Q",
            "sad",
            "Fine. Sitting over here. Yell if you keel over, I guess."
          ]
        ]
      }
    ]
  },
  {
    "id": "hc-z1-q-03",
    "category": "camp",
    "trigger": "camp",
    "partySubset": "Q",
    "campState": "hurt",
    "artId": null,
    "companion": "Q",
    "minBond": 0,
    "minZone": 1,
    "maxZone": 1,
    "requiresRevealed": null,
    "requiresFlags": [],
    "opener": [
      [
        "Q",
        "shock",
        "WHAT?! Sorry, that cave bat shrieked right beside my head and now my left ear is a church bell!"
      ],
      [
        "H",
        "thinking",
        "Lower your voice, {Q}. You're shouting into a stone hallway."
      ],
      [
        "Q",
        "tired",
        "Oops. Everything sounds like I'm underwater. Tell me my ear isn't still humming."
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "Drink some water and chew hardtack. Helps.",
        "tone": "warm",
        "bondDelta": {
          "Q": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "calm",
            "Sip water and chew a crust. Working your jaw clears the ringing faster."
          ],
          [
            "Q",
            "thinking",
            "Huh. Weird folk trick, {H}. Let's see if it beats ringing bells."
          ],
          [
            "Q",
            "happy",
            "Pop! It worked! Alright, you're officially in charge of cave remedies."
          ]
        ]
      },
      {
        "id": "b",
        "label": "I'll listen for footsteps while you rest.",
        "tone": "protective",
        "bondDelta": {
          "Q": 2
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "calm",
            "Don't strain to listen tonight. I'll watch the arch until your hearing settles."
          ],
          [
            "Q",
            "sad",
            "I can still spot shadows, you know. I'm half deaf, not useless."
          ],
          [
            "Q",
            "calm",
            "...Still. Thanks, {H}. That bat screech really rattled my teeth."
          ]
        ]
      },
      {
        "id": "c",
        "label": "At least you're finally quieter than usual.",
        "tone": "teasing",
        "bondDelta": {
          "Q": 0
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "happy",
            "First quiet five minutes we've had since Brannoc's door."
          ],
          [
            "Q",
            "angry",
            "Hey! I heard that! My right ear works plenty fine!"
          ],
          [
            "Q",
            "laugh",
            "Joke's on you, {H}, now I'll talk twice as loud so I can hear myself."
          ]
        ]
      }
    ]
  },
  {
    "id": "hc-z1-q-04",
    "category": "camp",
    "trigger": "camp",
    "partySubset": "Q",
    "campState": "hurt",
    "artId": null,
    "companion": "Q",
    "minBond": 0,
    "minZone": 1,
    "maxZone": 1,
    "requiresRevealed": null,
    "requiresFlags": [],
    "opener": [
      [
        "Q",
        "thinking",
        "Hold on, tilt your chin toward the fire. Your lip's split from that spider scramble."
      ],
      [
        "H",
        "tired",
        "Bit it when I ducked the web. Tastes like copper, nothing worse."
      ],
      [
        "Q",
        "happy",
        "Here, take my clean kerchief. Don't ruin your brooding face before we hit the next inn."
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "Take the kerchief. Thanks, {Q}.",
        "tone": "warm",
        "bondDelta": {
          "Q": 2
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "happy",
            "Thanks. Cold cloth helps keep the sting down."
          ],
          [
            "Q",
            "happy",
            "See? Keeping me around pays off in soft linen and sterling company."
          ],
          [
            "Q",
            "scared",
            "Just... try not to take hits with your face, okay?"
          ]
        ]
      },
      {
        "id": "b",
        "label": "Keep your cloth clean. I'll dab it with mine.",
        "tone": "guarded",
        "bondDelta": {
          "Q": 0
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "calm",
            "Save your good cloth. My sleeve's already stained with cave mud anyway."
          ],
          [
            "Q",
            "tired",
            "Stubborn. Fine, keep your muddy sleeve."
          ],
          [
            "Q",
            "sad",
            "Just promise you'll tell me if something actually hurts worse than a lip."
          ]
        ]
      },
      {
        "id": "c",
        "label": "Less flirting, more checking your gear.",
        "tone": "blunt",
        "bondDelta": {
          "Q": -1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "tired",
            "Save the jokes, {Q}. Check your straps before something crawls back out."
          ],
          [
            "Q",
            "angry",
            "Wasn't flirting! ...Okay, maybe a tiny bit, to keep you from looking miserable!"
          ],
          [
            "Q",
            "sad",
            "Checking my straps. Quietly. Happy now?"
          ]
        ]
      }
    ]
  },
  {
    "id": "hc-z1-q-05",
    "category": "camp",
    "trigger": "camp",
    "partySubset": "Q",
    "campState": "hurt",
    "artId": null,
    "companion": "Q",
    "minBond": 0,
    "minZone": 1,
    "maxZone": 1,
    "requiresRevealed": null,
    "requiresFlags": [],
    "opener": [
      [
        "Q",
        "angry",
        "Ow! Nobody warned me green slime stings bare fingers like nettles!"
      ],
      [
        "H",
        "tired",
        "You scraped it off your boot without a rag. Rinse your hand in the canteen right now."
      ],
      [
        "Q",
        "sad",
        "My fingertips are bright red, {H}. How am I supposed to look dashing with lobster hands?"
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "Hold still. I'll pour cool water over them.",
        "tone": "warm",
        "bondDelta": {
          "Q": 2
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "calm",
            "Hold your hand over the dirt. Let the water wash every bit of slime off."
          ],
          [
            "Q",
            "tired",
            "Oh, blessed cold water. That's way better."
          ],
          [
            "Q",
            "happy",
            "Noted. I'll use a flat stone next time. Even if it's less dramatic."
          ]
        ]
      },
      {
        "id": "b",
        "label": "Eat with your other hand tonight. You'll live.",
        "tone": "dry",
        "bondDelta": {
          "Q": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "calm",
            "Skin isn't broken. Keep it dry and use your left hand for rations."
          ],
          [
            "Q",
            "laugh",
            "Great, now I get to drop dried meat in my lap like a toddler."
          ],
          [
            "Q",
            "happy",
            "If you laugh, {H}, I'm flicking the next slime straight at your cloak."
          ]
        ]
      },
      {
        "id": "c",
        "label": "Use your head before touching monster ooze.",
        "tone": "blunt",
        "bondDelta": {
          "Q": -1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "thinking",
            "We saw that slime melt a wooden crate ten steps back. Don't touch it bare."
          ],
          [
            "Q",
            "angry",
            "Forgot in the moment! My boot was squishing and I panicked!"
          ],
          [
            "Q",
            "sad",
            "Knew it was dumb, {H}. You don't have to rub it in."
          ]
        ]
      }
    ]
  },
  {
    "id": "hc-z1-q-06",
    "category": "camp",
    "trigger": "camp",
    "partySubset": "Q",
    "campState": "hurt",
    "artId": null,
    "companion": "Q",
    "minBond": 0,
    "minZone": 1,
    "maxZone": 1,
    "requiresRevealed": null,
    "requiresFlags": [],
    "opener": [
      [
        "Q",
        "sad",
        "Say... you're rolling your right shoulder again. That's from yanking me off that crumbling ledge."
      ],
      [
        "H",
        "tired",
        "Pulled a muscle when your boot slipped. It'll loosen up by morning."
      ],
      [
        "Q",
        "scared",
        "Without that grab on my collar, I'd have dropped straight into a pit of creepers."
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "That's what partners do. Don't dwell on it.",
        "tone": "steady",
        "bondDelta": {
          "Q": 2
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "happy",
            "You'd have grabbed my collar too. Sit down and stop beating yourself up."
          ],
          [
            "Q",
            "sad",
            "Yeah. I would've. Still doesn't make me feel great seeing you wince."
          ],
          [
            "Q",
            "happy",
            "Hand me your pack tomorrow morning. {Q}'s carrying the heavy pot."
          ]
        ]
      },
      {
        "id": "b",
        "label": "Next ledge, test the stone before stepping.",
        "tone": "direct",
        "bondDelta": {
          "Q": 0
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "thinking",
            "Wet cave edges crumble fast. Tap the lip with your boot before you lean."
          ],
          [
            "Q",
            "tired",
            "Heard you loud and clear, {H}. No more trusting sketchy ledges."
          ],
          [
            "Q",
            "calm",
            "And... seriously. Thanks for not letting go."
          ]
        ]
      },
      {
        "id": "c",
        "label": "I can't afford to get laid up down here.",
        "tone": "solemn",
        "bondDelta": {
          "Q": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "sad",
            "Someone at home is counting on me walking back out in one piece. We stay careful."
          ],
          [
            "Q",
            "sad",
            "Oh. ...Okay. I didn't know someone was waiting on you."
          ],
          [
            "Q",
            "sad",
            "I'll watch my step better, {H}. Promise."
          ]
        ]
      }
    ]
  },
  {
    "id": "hc-z1-q-07",
    "category": "camp",
    "trigger": "camp",
    "partySubset": "Q",
    "campState": "hurt",
    "artId": null,
    "companion": "Q",
    "minBond": 0,
    "minZone": 1,
    "maxZone": 1,
    "requiresRevealed": null,
    "requiresFlags": [],
    "opener": [
      [
        "Q",
        "tired",
        "Check out this heel. Giant rat chewed half the leather off and now I've got a blister the size of a coin."
      ],
      [
        "H",
        "thinking",
        "Walking on a burst blister turns a short march into misery. Let me see the boot."
      ],
      [
        "Q",
        "laugh",
        "If we limp back to Brannoc's inn right now, think we get a discount for tragic footwear?"
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "I've got spare cord to stitch that heel.",
        "tone": "warm",
        "bondDelta": {
          "Q": 2
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "happy",
            "Pass the boot over. Waxed cord and a folded sock will pad that blister clean."
          ],
          [
            "Q",
            "shock",
            "Whoa, you sew boots too? Is there anything you don't carry in that pack?"
          ],
          [
            "Q",
            "happy",
            "Alright, {H}, I'm never leaving this camp. Best cobbler in the cave."
          ]
        ]
      },
      {
        "id": "b",
        "label": "Wrap the heel tight. We push on at dawn.",
        "tone": "direct",
        "bondDelta": {
          "Q": 0
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "calm",
            "Pad it with dry cloth and lace it snug. It'll hold till we find a real cobbler."
          ],
          [
            "Q",
            "tired",
            "So no sympathy soup from Brannoc. Got it."
          ],
          [
            "Q",
            "tired",
            "Ugh, alright. Tight laces and tough feet. Let's get some sleep."
          ]
        ]
      },
      {
        "id": "c",
        "label": "Should've bought sturdier boots before coming.",
        "tone": "blunt",
        "bondDelta": {
          "Q": -1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "tired",
            "Thin road boots don't last ten halls down here. Should've traded up at the inn."
          ],
          [
            "Q",
            "angry",
            "With what coin?! Half my pocket went on that last round of potions!"
          ],
          [
            "Q",
            "sad",
            "I'm doing the best I can with what I've got, {H}."
          ]
        ]
      }
    ]
  },
  {
    "id": "hc-z1-q-08",
    "category": "camp",
    "trigger": "camp",
    "partySubset": "Q",
    "campState": "hurt",
    "artId": null,
    "companion": "Q",
    "minBond": 0,
    "minZone": 1,
    "maxZone": 1,
    "requiresRevealed": null,
    "requiresFlags": [
      "art_z1_spider_watch"
    ],
    "opener": [
      [
        "Q",
        "thinking",
        "Remember promising to watch the rafters, {H}? Because that bump on your temple says you missed one."
      ],
      [
        "H",
        "tired",
        "I spotted it. Just ducked half a beat too late and caught the stone arch instead."
      ],
      [
        "Q",
        "happy",
        "Counts anyway! Hold still, I soaked a rag in cold water for your glorious forehead."
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "Fair hit. Hand over the cold rag.",
        "tone": "warm",
        "bondDelta": {
          "Q": 2
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "happy",
            "Walked right into that one. Cold rag feels good, thanks."
          ],
          [
            "Q",
            "thinking",
            "We're even! You watch the ceiling, I patch the dents."
          ],
          [
            "Q",
            "calm",
            "Honestly, though, does your head spin at all? Tell me straight."
          ]
        ]
      },
      {
        "id": "b",
        "label": "At least the spider missed you.",
        "tone": "protective",
        "bondDelta": {
          "Q": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "sad",
            "Shoved you out of its drop line. A bruised temple beats spider venom."
          ],
          [
            "Q",
            "shock",
            "You hit the arch because you pushed me clear?"
          ],
          [
            "Q",
            "sad",
            "Suddenly my joke feels mean. Sit back and let me hold the cloth, {H}."
          ]
        ]
      },
      {
        "id": "c",
        "label": "Laugh all you want. Keep your eyes up too.",
        "tone": "guarded",
        "bondDelta": {
          "Q": -1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "tired",
            "Glad it's funny. Next low arch, call out the drop before it hits my skull."
          ],
          [
            "Q",
            "tired",
            "Oof. Tough crowd tonight. Fine, I'll watch the rafters too."
          ],
          [
            "Q",
            "calm",
            "Take the cold rag anyway, you big grump."
          ]
        ]
      }
    ]
  },
  {
    "id": "hc-z2-q-01",
    "category": "camp",
    "trigger": "camp",
    "partySubset": "Q",
    "campState": "hurt",
    "artId": null,
    "companion": "Q",
    "minBond": 0,
    "minZone": 2,
    "maxZone": 2,
    "requiresRevealed": null,
    "requiresFlags": [],
    "opener": [
      [
        "Q",
        "angry",
        "My forearm! One giant wasp sting and it's puffed up like a bread roll!"
      ],
      [
        "H",
        "thinking",
        "Leave it alone. Scratching drives the venom deeper and makes it burn all night."
      ],
      [
        "Q",
        "tired",
        "Easy for you to say, {H}. It itches like a thousand ants are throwing a parade."
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "Press wet clay on it. Draws the sting out.",
        "tone": "warm",
        "bondDelta": {
          "Q": 2
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "calm",
            "Damp clay from the stone seam cools the swelling. Hold your arm flat."
          ],
          [
            "Q",
            "shock",
            "Yikes, that's freezing! ...Actually, the throbbing dropped right away."
          ],
          [
            "Q",
            "happy",
            "Mud spa in the middle of goblin country. You spoil {Q}, {H}."
          ]
        ]
      },
      {
        "id": "b",
        "label": "Keep your arm up on your pack while we rest.",
        "tone": "steady",
        "bondDelta": {
          "Q": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "calm",
            "Keep the arm propped above your chest. Swelling goes down faster that way."
          ],
          [
            "Q",
            "tired",
            "Mm-hm. One regal arm resting on a smelly pack."
          ],
          [
            "Q",
            "calm",
            "Thanks, {H}. Giant wasps are way worse than cave rats."
          ]
        ]
      },
      {
        "id": "c",
        "label": "Next swarm, duck instead of swatting at them.",
        "tone": "blunt",
        "bondDelta": {
          "Q": -1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "tired",
            "Swatting a giant wasp just gives it an open arm to hit. Stay low next time."
          ],
          [
            "Q",
            "angry",
            "It was buzzing straight at my nose! What was I supposed to do, bow politely?!"
          ],
          [
            "Q",
            "tired",
            "Ducking next time. Just let me whine for five minutes."
          ]
        ]
      }
    ]
  },
  {
    "id": "hc-z2-q-02",
    "category": "camp",
    "trigger": "camp",
    "partySubset": "Q",
    "campState": "hurt",
    "artId": null,
    "companion": "Q",
    "minBond": 0,
    "minZone": 2,
    "maxZone": 2,
    "requiresRevealed": null,
    "requiresFlags": [],
    "opener": [
      [
        "Q",
        "sad",
        "Both your wrists are raw red from those strangle vines, {H}. Why didn't you say they burned you?"
      ],
      [
        "H",
        "tired",
        "Didn't feel it until the adrenaline wore off. Vines grip like rough rope."
      ],
      [
        "Q",
        "thinking",
        "Arms out. I'm pouring half my canteen over them before you try to act tough."
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "Alright. Pour it slow.",
        "tone": "warm",
        "bondDelta": {
          "Q": 2
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "happy",
            "Appreciate it, {Q}. Rope burn stings worse than I expected."
          ],
          [
            "Q",
            "happy",
            "No way, you actually took help without arguing! Marking my calendar."
          ],
          [
            "Q",
            "calm",
            "Next vine that grabs you, yell sooner so I can cut it faster."
          ]
        ]
      },
      {
        "id": "b",
        "label": "Save the drinking water. Use a damp cloth.",
        "tone": "steady",
        "bondDelta": {
          "Q": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "thinking",
            "Half a canteen is too much to spend. Wet the corner of a rag and save the rest to drink."
          ],
          [
            "Q",
            "tired",
            "Always practical, {H}. Fine, damp rag it is."
          ],
          [
            "Q",
            "sad",
            "Letting me fuss over them after is non-negotiable."
          ]
        ]
      },
      {
        "id": "c",
        "label": "Just scrapes. Save your fuss for real hits.",
        "tone": "guarded",
        "bondDelta": {
          "Q": -1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "tired",
            "I can still hold a hilt. Don't waste supplies on rope burn."
          ],
          [
            "Q",
            "angry",
            "Suppose your hands lock up tomorrow. Who's holding the goblins off then? Me?"
          ],
          [
            "Q",
            "sad",
            "Let me help once in a while, {H}. Makes me feel less useless."
          ]
        ]
      }
    ]
  },
  {
    "id": "hc-z2-q-03",
    "category": "camp",
    "trigger": "camp",
    "partySubset": "Q",
    "campState": "hurt",
    "artId": null,
    "companion": "Q",
    "minBond": 0,
    "minZone": 2,
    "maxZone": 2,
    "requiresRevealed": null,
    "requiresFlags": [],
    "opener": [
      [
        "Q",
        "scared",
        "Wrist's still shaking from blocking that kobold club. These halls hit way harder than the outer caves."
      ],
      [
        "H",
        "thinking",
        "Flex your fingers for me. If they all close clean, it's just jammed."
      ],
      [
        "Q",
        "sad",
        "They close, yeah. Just... feels real now, {H}. Like one sloppy block and we don't walk out."
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "You held the block. That takes nerve.",
        "tone": "warm",
        "bondDelta": {
          "Q": 2
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "happy",
            "Most people drop their guard on a heavy club. You stayed standing."
          ],
          [
            "Q",
            "sad",
            "...Yeah? Didn't feel brave. Felt like my whole arm rang like a skillet."
          ],
          [
            "Q",
            "happy",
            "So. Jammed wrist, unbroken pride. I can work with that."
          ]
        ]
      },
      {
        "id": "b",
        "label": "Step aside instead of taking clubs head-on.",
        "tone": "direct",
        "bondDelta": {
          "Q": 0
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "calm",
            "Meet a heavy club at an angle instead of straight on. Let it slide past your guard."
          ],
          [
            "Q",
            "tired",
            "Right. Slide, don't catch. My wrist heartily agrees with you."
          ],
          [
            "Q",
            "calm",
            "Show me the angle tomorrow before we hit the next corridor."
          ]
        ]
      },
      {
        "id": "c",
        "label": "Fear keeps you sharp. Don't tune it out.",
        "tone": "solemn",
        "bondDelta": {
          "Q": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "sad",
            "I'm rattled too, {Q}. Staying scared enough to watch corners is what keeps us breathing."
          ],
          [
            "Q",
            "shock",
            "Honest {H} sighting! Didn't think you got rattled."
          ],
          [
            "Q",
            "calm",
            "Weirdly, hearing that helps. Let's get some rest."
          ]
        ]
      }
    ]
  },
  {
    "id": "hc-z2-q-04",
    "category": "camp",
    "trigger": "camp",
    "partySubset": "Q",
    "campState": "hurt",
    "artId": null,
    "companion": "Q",
    "minBond": 0,
    "minZone": 2,
    "maxZone": 2,
    "requiresRevealed": null,
    "requiresFlags": [],
    "opener": [
      [
        "Q",
        "angry",
        "Down, {H}! That hobgoblin kicked your shin half to splinters and you're still trying to stand watch!"
      ],
      [
        "H",
        "tired",
        "It's a deep bruise, nothing broken. Somebody has to watch the vine arch."
      ],
      [
        "Q",
        "happy",
        "Somebody with two working legs! Tonight that's {Q}, so park it by the fire."
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "Alright. Wake me if anything rustles.",
        "tone": "open",
        "bondDelta": {
          "Q": 2
        },
        "setFlags": [
          "hc_z2_mira_watch"
        ],
        "reply": [
          [
            "H",
            "tired",
            "Fair enough. My leg's throbbing louder than I thought. Wake me at the first sound."
          ],
          [
            "Q",
            "happy",
            "First watch under official {Q} management! No goblins getting past this lantern."
          ],
          [
            "Q",
            "calm",
            "Get real sleep, {H}. You earned it."
          ]
        ]
      },
      {
        "id": "b",
        "label": "Split it. You take first, I take second.",
        "tone": "steady",
        "bondDelta": {
          "Q": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "calm",
            "Take two hours while my shin cools down. Then tap my shoulder and swap."
          ],
          [
            "Q",
            "calm",
            "Deal. Two hours of you actually resting without grumbling."
          ],
          [
            "Q",
            "happy",
            "Maybe I'll even stretch it to three if you snore loud enough."
          ]
        ]
      },
      {
        "id": "c",
        "label": "I'm fine sitting watch with my leg stretched.",
        "tone": "guarded",
        "bondDelta": {
          "Q": -1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "tired",
            "Watching the corridor works fine sitting down. You need sleep too."
          ],
          [
            "Q",
            "angry",
            "Why is trusting me with one quiet watch harder than fighting a hobgoblin?!"
          ],
          [
            "Q",
            "tired",
            "Too bad. I'm staying awake beside you, then. Stubborn wall of stone."
          ]
        ]
      }
    ]
  },
  {
    "id": "hc-z2-q-05",
    "category": "camp",
    "trigger": "camp",
    "partySubset": "Q",
    "campState": "hurt",
    "artId": null,
    "companion": "Q",
    "minBond": 0,
    "minZone": 2,
    "maxZone": 2,
    "requiresRevealed": null,
    "requiresFlags": [],
    "opener": [
      [
        "Q",
        "tired",
        "Ever been hugged into a stone wall by an angry oak? Zero stars. Would not recommend."
      ],
      [
        "H",
        "scared",
        "That hollow treant threw you ten feet. Can you take a full breath without pain?"
      ],
      [
        "Q",
        "laugh",
        "Full breath, yep! Just feels like my ribs got used as a tavern drum."
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "Glad you're still cracking jokes, {Q}.",
        "tone": "warm",
        "bondDelta": {
          "Q": 2
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "happy",
            "Thought you were out cold for a second. Good to hear you talking again."
          ],
          [
            "Q",
            "thinking",
            "Aw, were you worried about me, {H}?"
          ],
          [
            "Q",
            "sad",
            "Still aching, honestly. Just figure laughing hurts less than crying."
          ]
        ]
      },
      {
        "id": "b",
        "label": "Next treant, stay clear of its reach.",
        "tone": "direct",
        "bondDelta": {
          "Q": 0
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "thinking",
            "Hollow treants swing wide and slow. Circle behind the trunk instead of rushing."
          ],
          [
            "Q",
            "tired",
            "Understood. Circle the killer shrubbery, avoid free tree hugs."
          ],
          [
            "Q",
            "tired",
            "Pass the water skin? My chest still feels squeezed."
          ]
        ]
      },
      {
        "id": "c",
        "label": "Quit joking and tell me if you can walk.",
        "tone": "blunt",
        "bondDelta": {
          "Q": -1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "tired",
            "Drop the act for ten seconds. Can you march tomorrow or do we hold camp?"
          ],
          [
            "Q",
            "scared",
            "Walking's fine, {H}. Just needed a joke so my knees would stop shaking."
          ],
          [
            "Q",
            "calm",
            "Give me tonight's rest and I'll be fine."
          ]
        ]
      }
    ]
  },
  {
    "id": "hc-z2-q-06",
    "category": "camp",
    "trigger": "camp",
    "partySubset": "Q",
    "campState": "hurt",
    "artId": null,
    "companion": "Q",
    "minBond": 0,
    "minZone": 2,
    "maxZone": 2,
    "requiresRevealed": null,
    "requiresFlags": [],
    "opener": [
      [
        "Q",
        "thinking",
        "Hold still, {H}. Those pixies left three bright welts right under your ear."
      ],
      [
        "H",
        "tired",
        "Feels like hot needles. Loud little pests hit harder than they look."
      ],
      [
        "Q",
        "happy",
        "Brought a wet cloth with crushed mint from my pouch. Smells like soup, works like magic."
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "Smells better than cave moss. Thanks.",
        "tone": "warm",
        "bondDelta": {
          "Q": 2
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "happy",
            "That actually cools the burn right down. Smart keeping mint in your pouch."
          ],
          [
            "Q",
            "laugh",
            "Mostly I kept it for terrible camp stew, so consider this a promotion!"
          ],
          [
            "Q",
            "happy",
            "Keep it pressed there a minute. Swelling's already easing."
          ]
        ]
      },
      {
        "id": "b",
        "label": "Pixies aim for eyes and necks. Stay covered.",
        "tone": "steady",
        "bondDelta": {
          "Q": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "thinking",
            "Pull your collar up next time you hear those bells. They go straight for bare skin."
          ],
          [
            "Q",
            "calm",
            "Noted. High collars and fast ducks."
          ],
          [
            "Q",
            "happy",
            "Letting me press this mint rag on your neck, though. Non-negotiable."
          ]
        ]
      },
      {
        "id": "c",
        "label": "I'm fine. Save the mint for yourself.",
        "tone": "guarded",
        "bondDelta": {
          "Q": -1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "calm",
            "It'll fade by morning. Don't waste your pouch on a few stings."
          ],
          [
            "Q",
            "angry",
            "It's already wet! You're really going to make me throw away good mint?!"
          ],
          [
            "Q",
            "tired",
            "Take the cloth, {H}. Being tough doesn't mean being itchy."
          ]
        ]
      }
    ]
  },
  {
    "id": "hc-z2-q-07",
    "category": "camp",
    "trigger": "camp",
    "partySubset": "Q",
    "campState": "hurt",
    "artId": null,
    "companion": "Q",
    "minBond": 0,
    "minZone": 2,
    "maxZone": 2,
    "requiresRevealed": null,
    "requiresFlags": [],
    "opener": [
      [
        "Q",
        "sad",
        "My calf seized up mid-sprint and I skidded across gravel dodging that wild boar. Knee's scraped raw."
      ],
      [
        "H",
        "tired",
        "Drink water and stretch your heel slow. Cramps hit when you run dry all afternoon."
      ],
      [
        "Q",
        "scared",
        "Be honest with me, {H}. Are we in over our heads before we even reach Wynn's inn?"
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "It's rough, yeah. Still beating it together.",
        "tone": "warm",
        "bondDelta": {
          "Q": 2
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "happy",
            "Every corridor past the outer caves hits harder. We're still standing because we have each other."
          ],
          [
            "Q",
            "sad",
            "...True. Yeah. We didn't drop, and that boar ran off."
          ],
          [
            "Q",
            "happy",
            "Pass the water. Wynn's stew is going to taste amazing after this."
          ]
        ]
      },
      {
        "id": "b",
        "label": "Wynn's inn is close. We reassess there.",
        "tone": "steady",
        "bondDelta": {
          "Q": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "thinking",
            "Tonight we rest, drink water, and reach Wynn's fire. Then we decide our next step."
          ],
          [
            "Q",
            "tired",
            "Fair. One inn at a time sounds way more doable than the whole maze."
          ],
          [
            "Q",
            "calm",
            "Glad you didn't brush me off, {H}."
          ]
        ]
      },
      {
        "id": "c",
        "label": "Too late for doubts. Stretch it out.",
        "tone": "blunt",
        "bondDelta": {
          "Q": -1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "sad",
            "Turning back isn't an option for me. Work the cramp out and get some rest."
          ],
          [
            "Q",
            "sad",
            "Right. Loud and clear. No weak questions allowed."
          ],
          [
            "Q",
            "tired",
            "I'm stretching it. Don't worry, I'll keep up tomorrow."
          ]
        ]
      }
    ]
  },
  {
    "id": "hc-z2-q-08",
    "category": "camp",
    "trigger": "camp",
    "partySubset": "Q",
    "campState": "hurt",
    "artId": null,
    "companion": "Q",
    "minBond": 0,
    "minZone": 2,
    "maxZone": 2,
    "requiresRevealed": null,
    "requiresFlags": [
      "camp_mira_bandaged"
    ],
    "opener": [
      [
        "Q",
        "thinking",
        "Aha! Thorn-scraped knuckles from hacking through strangle brush. Hand it over, {H}."
      ],
      [
        "H",
        "tired",
        "Just thorns, {Q}. They'll clot on their own."
      ],
      [
        "Q",
        "angry",
        "Uh-uh! You wrapped my palm that time. My turn to fuss over you, so sit by the fire!"
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "Fair trade. Go on, fuss over me.",
        "tone": "warm",
        "bondDelta": {
          "Q": 2
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "happy",
            "Alright, you win. Sit by the fire and fuss, just don't fuss all night."
          ],
          [
            "Q",
            "happy",
            "Warmed stone for those knuckles. Practically professional, right?"
          ],
          [
            "Q",
            "calm",
            "Square at last! Don't go scraping the other hand."
          ]
        ]
      },
      {
        "id": "b",
        "label": "Clean the grit out before anything else.",
        "tone": "steady",
        "bondDelta": {
          "Q": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "thinking",
            "Rinse the thorn dust out first. Leaving grit in the scrapes makes them swell."
          ],
          [
            "Q",
            "happy",
            "Got it, boss. Water first, warm stone second."
          ],
          [
            "Q",
            "calm",
            "Good as new, {H}. Took me long enough to pay you back."
          ]
        ]
      },
      {
        "id": "c",
        "label": "We're short on rest. Save your fuss.",
        "tone": "guarded",
        "bondDelta": {
          "Q": -1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "tired",
            "Hobgoblins still wait between here and Wynn's inn. Save your fuss for deeper cuts."
          ],
          [
            "Q",
            "sad",
            "Back then you wrapped my scraped palm without counting the cost, {H}."
          ],
          [
            "Q",
            "tired",
            "Boo. Hands off your knuckles, then. Stubborn."
          ]
        ]
      }
    ]
  },
  {
    "id": "hc-z1-qs-01",
    "category": "camp",
    "trigger": "camp",
    "partySubset": "QS",
    "campState": "hurt",
    "artId": null,
    "companion": "S",
    "minBond": 0,
    "minZone": 1,
    "maxZone": 1,
    "requiresRevealed": null,
    "requiresFlags": [],
    "opener": [
      [
        "S",
        "tired",
        "A minor biomechanical setback. Loose gravel in the outer corridor turned my ankle."
      ],
      [
        "Q",
        "laugh",
        "Stop everything! {S} rolled an ankle in the easiest hallway in the whole maze!"
      ],
      [
        "S",
        "angry",
        "One more word, {Q}, and you may carry the lantern and the entire ledger yourself."
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "Ease off, {Q}. Keep that ankle propped, {S}.",
        "tone": "warm",
        "bondDelta": {
          "S": 2,
          "Q": 0
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "calm",
            "Loose gravel catches anyone, {S}. Prop your boot up and keep the weight off it."
          ],
          [
            "S",
            "calm",
            "Thank you, {H}. At least one member of this party retains basic decorum."
          ],
          [
            "Q",
            "sad",
            "Oops, oops! I'll fetch cold water for the scholar's ankle."
          ]
        ]
      },
      {
        "id": "b",
        "label": "Even outer halls bite when we rush.",
        "tone": "steady",
        "bondDelta": {
          "S": 1,
          "Q": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "thinking",
            "Coming back here felt harmless. Easy halls punish hurried feet."
          ],
          [
            "S",
            "thinking",
            "A humiliating but accurate conclusion, {H}. I was reading while walking."
          ],
          [
            "Q",
            "happy",
            "Ha! Caught red-handed! Eyes off the notes till we stop, {S}!"
          ]
        ]
      },
      {
        "id": "c",
        "label": "Still funny, {S}. Rest it tonight.",
        "tone": "teasing",
        "bondDelta": {
          "Q": 1,
          "S": -1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "happy",
            "Survived deeper monsters and lost to a pebble by Brannoc's corridor."
          ],
          [
            "Q",
            "laugh",
            "Told you! Even quiet {H} couldn't pass that one up!"
          ],
          [
            "S",
            "tired",
            "Duly noted. Both of you may take the dampest sleeping spots."
          ]
        ]
      }
    ]
  },
  {
    "id": "hc-z1-qs-02",
    "category": "camp",
    "trigger": "camp",
    "partySubset": "QS",
    "campState": "hurt",
    "artId": null,
    "companion": "Q",
    "minBond": 0,
    "minZone": 1,
    "maxZone": 1,
    "requiresRevealed": null,
    "requiresFlags": [],
    "opener": [
      [
        "Q",
        "tired",
        "Tried a spinning dodge on a cave bat and scraped my elbow straight across raw stone. Yipe!"
      ],
      [
        "S",
        "thinking",
        "Spinning dodge, six-foot corridor. Truly, {Q}, the mystery is how your elbows lasted this long."
      ],
      [
        "S",
        "thinking",
        "Here. Cool water. Hold your arm steady before you drip on my boots."
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "See? {S} does look out for you, {Q}.",
        "tone": "warm",
        "bondDelta": {
          "Q": 1,
          "S": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "happy",
            "{S} had cool water ready before you even finished groaning."
          ],
          [
            "Q",
            "happy",
            "Aw, deep down {S} has a soft spot for my dazzling footwork!"
          ],
          [
            "S",
            "happy",
            "I have a soft spot for not losing a flanker to a cave bat, {Q}."
          ]
        ]
      },
      {
        "id": "b",
        "label": "Cut the showboating in tight halls, {Q}.",
        "tone": "blunt",
        "bondDelta": {
          "S": 1,
          "Q": -1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "calm",
            "Outer halls are narrow. Save the spins for open rooms or you'll crack a bone."
          ],
          [
            "Q",
            "angry",
            "Looked cool for the first half-second! Nobody appreciates style!"
          ],
          [
            "S",
            "tired",
            "Style rarely compensates for scraped cartilage, {Q}. Listen to {H}."
          ]
        ]
      },
      {
        "id": "c",
        "label": "Let me wash the grit out first.",
        "tone": "steady",
        "bondDelta": {
          "Q": 2,
          "S": 0
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "calm",
            "Stone dust left in a scrape keeps stinging. Rinse it clean, then keep the elbow still."
          ],
          [
            "Q",
            "sad",
            "Stings, stings! ...Better now. Thanks, both of you."
          ],
          [
            "S",
            "calm",
            "Sound procedure, {H}. Now keep your elbows off the walls."
          ]
        ]
      }
    ]
  },
  {
    "id": "hc-z1-qs-03",
    "category": "camp",
    "trigger": "camp",
    "partySubset": "QS",
    "campState": "hurt",
    "artId": null,
    "companion": "S",
    "minBond": 0,
    "minZone": 1,
    "maxZone": 1,
    "requiresRevealed": null,
    "requiresFlags": [],
    "opener": [
      [
        "S",
        "thinking",
        "You are favoring your left shoulder, {H}. That fungus creeper caught you harder than you admitted."
      ],
      [
        "H",
        "tired",
        "Stiff back and a bruised shoulder from hauling the pack after the hit. Nothing serious."
      ],
      [
        "Q",
        "shock",
        "Wait, when did you get clipped?! You didn't even make a face!"
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "Good eyes, {S}. I'll drop the heavy pack.",
        "tone": "open",
        "bondDelta": {
          "S": 2,
          "Q": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "tired",
            "Should've spoken up sooner. Hauling full weight made the shoulder lock up."
          ],
          [
            "S",
            "calm",
            "Split the rations across all our packs tomorrow. Heroic silence is poor logistics."
          ],
          [
            "Q",
            "happy",
            "Seconded, {S}! Hand over the skillet, {H}. We've got your share."
          ]
        ]
      },
      {
        "id": "b",
        "label": "Didn't want to slow our sweep back here.",
        "tone": "steady",
        "bondDelta": {
          "S": 0,
          "Q": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "calm",
            "This trip back through the outer halls was meant as a quick sweep. Figured I'd walk it off."
          ],
          [
            "S",
            "tired",
            "Walking off a wrenched shoulder turns a minor delay into a lost arm, {H}."
          ],
          [
            "Q",
            "calm",
            "Sit by the fire, {H}. {S} and I will heat the broth so you don't lift a thing."
          ]
        ]
      },
      {
        "id": "c",
        "label": "I'm fine. Worry about the next hall.",
        "tone": "guarded",
        "bondDelta": {
          "S": -1,
          "Q": -1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "tired",
            "A stiff shoulder won't stop me swinging. Save the fuss for real trouble."
          ],
          [
            "S",
            "angry",
            "Stubbornness is not a medical remedy, {H}."
          ],
          [
            "Q",
            "sad",
            "Seriously, {H}, you patch us up every time. Let us return the favor once."
          ]
        ]
      }
    ]
  },
  {
    "id": "hc-z1-qs-04",
    "category": "camp",
    "trigger": "camp",
    "partySubset": "QS",
    "campState": "hurt",
    "artId": null,
    "companion": "Q",
    "minBond": 0,
    "minZone": 1,
    "maxZone": 1,
    "requiresRevealed": null,
    "requiresFlags": [],
    "opener": [
      [
        "Q",
        "tired",
        "Ugh, my eyes are still watering! Why do outer-hall spore pods burst right when you kick them?!"
      ],
      [
        "S",
        "thinking",
        "Because kicking a pressurized fungus sac is the exact mechanism by which it disperses spores, {Q}."
      ],
      [
        "H",
        "calm",
        "Drink water and stop rubbing your eyes. You're only grinding more dust into them."
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "Rinse your eyes with clean water, {Q}.",
        "tone": "warm",
        "bondDelta": {
          "Q": 2,
          "S": 0
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "calm",
            "Tilt your head back. I'll flush the spore dust out clean."
          ],
          [
            "Q",
            "shock",
            "Bleh! Cold! ...Oh, thank goodness, I can actually see the fire again."
          ],
          [
            "S",
            "thinking",
            "Next time, kindly refrain from assaulting the local flora with your boots."
          ]
        ]
      },
      {
        "id": "b",
        "label": "{S} warned us about damp pods back there.",
        "tone": "direct",
        "bondDelta": {
          "S": 1,
          "Q": -1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "thinking",
            "{S} pointed those pods out two rooms before you kicked one."
          ],
          [
            "Q",
            "angry",
            "It looked like a weird turnip! How was I supposed to know it fights back?!"
          ],
          [
            "S",
            "happy",
            "By listening when the scholar speaks, {Q}. A revolutionary concept."
          ]
        ]
      },
      {
        "id": "c",
        "label": "Sit upwind of the fire till the cough clears.",
        "tone": "steady",
        "bondDelta": {
          "Q": 1,
          "S": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "calm",
            "Smoke will make that cough worse. Move upwind and take slow breaths."
          ],
          [
            "Q",
            "tired",
            "Moving, moving. No more mysterious cave turnips for {Q}."
          ],
          [
            "S",
            "calm",
            "Sensible, {H}. Fresh air and water will settle the lungs by dawn."
          ]
        ]
      }
    ]
  },
  {
    "id": "hc-z1-qs-05",
    "category": "camp",
    "trigger": "camp",
    "partySubset": "QS",
    "campState": "hurt",
    "artId": null,
    "companion": "S",
    "minBond": 0,
    "minZone": 1,
    "maxZone": 1,
    "requiresRevealed": null,
    "requiresFlags": [],
    "opener": [
      [
        "Q",
        "shock",
        "{S}, your fingertips are blistered! You caught the brass lantern bare-handed when that rat lunged!"
      ],
      [
        "S",
        "calm",
        "Had it shattered on dry tinder beside my notes, we would have lost both light and records."
      ],
      [
        "H",
        "thinking",
        "Put the notebook down, {S}. You can't grip a quill with burned fingers."
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "Quick reflexes. Now soak your hand cool.",
        "tone": "warm",
        "bondDelta": {
          "S": 2,
          "Q": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "happy",
            "Saved our camp from catching fire. Now put your fingers in cool water."
          ],
          [
            "S",
            "tired",
            "Very well. Though I expect the ledger kept dry while I comply."
          ],
          [
            "Q",
            "happy",
            "Guarding your precious pages with my life, {S}. Promise not to doodle."
          ]
        ]
      },
      {
        "id": "b",
        "label": "Let the lantern drop next time. Hands matter.",
        "tone": "protective",
        "bondDelta": {
          "S": 0,
          "Q": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "sad",
            "Another brass lantern is cheap at Brannoc's inn. New hands are not."
          ],
          [
            "S",
            "thinking",
            "Point taken, {H}. Instinct moved faster than arithmetic."
          ],
          [
            "Q",
            "calm",
            "Truly, {S}. We need you writing neat maps, not nursing blisters."
          ]
        ]
      },
      {
        "id": "c",
        "label": "Keep the notes away from open flame.",
        "tone": "blunt",
        "bondDelta": {
          "S": -1,
          "Q": 0
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "calm",
            "Dry paper beside a camp lamp is asking for trouble in rat halls. Simple fix."
          ],
          [
            "S",
            "angry",
            "The rat leapt from a ceiling crevice, {H}. I hardly invited it to dinner."
          ],
          [
            "Q",
            "tired",
            "Calm down, both of you. Let's cool the fingers and cool the room, okay?"
          ]
        ]
      }
    ]
  },
  {
    "id": "hc-z1-qs-06",
    "category": "camp",
    "trigger": "camp",
    "partySubset": "QS",
    "campState": "hurt",
    "artId": null,
    "companion": "S",
    "minBond": 0,
    "minZone": 1,
    "maxZone": 1,
    "requiresRevealed": null,
    "requiresFlags": [
      "camp_sorrel_hid_cut"
    ],
    "opener": [
      [
        "H",
        "sad",
        "You're holding your ribs under that cloak, {S}. Same trick as when you hid that arm cut."
      ],
      [
        "S",
        "shock",
        "It is merely a bruised rib from that mud toad's charge. There is nothing to fuss over."
      ],
      [
        "Q",
        "angry",
        "Again, {S}?! Hiding a hurt from us?!"
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "Sit back and breathe slow. We're not rushing.",
        "tone": "warm",
        "bondDelta": {
          "S": 2,
          "Q": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "sad",
            "No report needed. Just sit back, loosen your belt, and take easy breaths."
          ],
          [
            "S",
            "sad",
            "...Old habit, {H}. In past crews, admitting an injury meant being left behind."
          ],
          [
            "Q",
            "calm",
            "Not with us, {S}. Nobody gets left behind over a bruised rib."
          ]
        ]
      },
      {
        "id": "b",
        "label": "Hiding injuries puts the whole crew at risk.",
        "tone": "direct",
        "bondDelta": {
          "S": 0,
          "Q": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "calm",
            "If you can't dodge cleanly tomorrow, I need to know before a fight starts."
          ],
          [
            "S",
            "thinking",
            "Logical. Concealing a limitation undermines the formation. I will report cleanly."
          ],
          [
            "Q",
            "happy",
            "Finally, talking sense worked! Now rest, {S}."
          ]
        ]
      },
      {
        "id": "c",
        "label": "Fine. Keep it to yourself if you insist.",
        "tone": "guarded",
        "bondDelta": {
          "S": -1,
          "Q": -1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "tired",
            "You're grown, {S}. If you want to tough it out quiet, that's your call."
          ],
          [
            "S",
            "tired",
            "As you wish, {H}."
          ],
          [
            "Q",
            "sad",
            "Please don't shut each other out. {S}, take my folded cloak to lean on, okay?"
          ]
        ]
      }
    ]
  },
  {
    "id": "hc-z2-qs-01",
    "category": "camp",
    "trigger": "camp",
    "partySubset": "QS",
    "campState": "hurt",
    "artId": null,
    "companion": "S",
    "minBond": 0,
    "minZone": 2,
    "maxZone": 2,
    "requiresRevealed": null,
    "requiresFlags": [],
    "opener": [
      [
        "S",
        "tired",
        "That hollow treant branch struck harder than anticipated. My temple has been throbbing for ten minutes."
      ],
      [
        "Q",
        "scared",
        "Dropped your quill when it clipped you, {S}! Tell me how many fingers I'm holding up!"
      ],
      [
        "S",
        "tired",
        "Three, {Q}. Though your frantic waving makes it feel closer to seven."
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "Hold still. Let me check the bump.",
        "tone": "warm",
        "bondDelta": {
          "S": 2,
          "Q": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "calm",
            "Skin's unbroken, eyes tracking steady. Still, no reading by dim firelight tonight."
          ],
          [
            "S",
            "calm",
            "Firm diagnosis, {H}. I shall close the ledger until morning."
          ],
          [
            "Q",
            "happy",
            "{S} closed the book without fighting! That branch really rang the bell!"
          ]
        ]
      },
      {
        "id": "b",
        "label": "Don't study scratched Xs while treants move.",
        "tone": "blunt",
        "bondDelta": {
          "S": -1,
          "Q": 0
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "thinking",
            "Those wall marks have been there for years, {S}. Clear the room before reading."
          ],
          [
            "S",
            "angry",
            "The treant resembled a pillar until it swung, {H}. Even caution has blind spots."
          ],
          [
            "Q",
            "tired",
            "True, those creepy trees cheat. Let's cool that bump and call it even."
          ]
        ]
      },
      {
        "id": "c",
        "label": "{Q} and I will split watch. Sleep, {S}.",
        "tone": "protective",
        "bondDelta": {
          "S": 1,
          "Q": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "calm",
            "Head knocks need real sleep. {Q} and I will cover the corridor tonight."
          ],
          [
            "S",
            "happy",
            "Graciously accepted, {H}. Wake me only if the corridor grows legs."
          ],
          [
            "Q",
            "laugh",
            "Don't jinx us! In these vine halls, it just might!"
          ]
        ]
      }
    ]
  },
  {
    "id": "hc-z2-qs-02",
    "category": "camp",
    "trigger": "camp",
    "partySubset": "QS",
    "campState": "hurt",
    "artId": null,
    "companion": "Q",
    "minBond": 0,
    "minZone": 2,
    "maxZone": 2,
    "requiresRevealed": null,
    "requiresFlags": [],
    "opener": [
      [
        "Q",
        "angry",
        "Eek! Kobolds laced that snare with briars! My calf looks like I fought a rosebush!"
      ],
      [
        "S",
        "calm",
        "That tension wire was visible six paces back, {Q}. Sit down and extend your leg."
      ],
      [
        "Q",
        "shock",
        "Huh, {S}, you're pulling the last thorn out yourself? Didn't know you had gentle hands!"
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "Steady work, {S}. Thanks for patching {Q}.",
        "tone": "warm",
        "bondDelta": {
          "S": 2,
          "Q": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "happy",
            "Clean pull. Saved {Q} from limping all the way back to Wynn's inn."
          ],
          [
            "S",
            "calm",
            "Precision with a needle is not dissimilar to precision with a quill."
          ],
          [
            "Q",
            "laugh",
            "Counts as being nice anyway! I'm telling everybody you have a heart, {S}."
          ]
        ]
      },
      {
        "id": "b",
        "label": "Watch the floor wires next corridor, {Q}.",
        "tone": "direct",
        "bondDelta": {
          "S": 1,
          "Q": -1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "thinking",
            "Kobolds love ankle snares near narrow bends. Slow down when the stone pinches."
          ],
          [
            "Q",
            "tired",
            "Mm-hm, slow down, watch the floor. My scratched calf already gave me the lecture."
          ],
          [
            "S",
            "calm",
            "See that you remember it past breakfast, {Q}."
          ]
        ]
      },
      {
        "id": "c",
        "label": "Pass the water so we can rinse it.",
        "tone": "steady",
        "bondDelta": {
          "Q": 1,
          "S": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "calm",
            "Last briar's out. Keep the boot cuff loose so it doesn't rub the scrapes raw."
          ],
          [
            "Q",
            "calm",
            "Got it. Thanks, both of you. Feeling way less prickly already."
          ],
          [
            "S",
            "happy",
            "Efficiently resolved. Now let us rest."
          ]
        ]
      }
    ]
  },
  {
    "id": "hc-z2-qs-03",
    "category": "camp",
    "trigger": "camp",
    "partySubset": "QS",
    "campState": "hurt",
    "artId": null,
    "companion": "S",
    "minBond": 0,
    "minZone": 2,
    "maxZone": 2,
    "requiresRevealed": null,
    "requiresFlags": [],
    "opener": [
      [
        "S",
        "thinking",
        "Squeeze my fingers, {H}. That hobgoblin brute's heavy swing jarred your guard arm clean through."
      ],
      [
        "H",
        "tired",
        "Grip's weak, forearm's buzzing numb. Took the whole weight on the brace."
      ],
      [
        "Q",
        "scared",
        "Yikes, your arm's shaking a little. Good thing you blocked it, though. That club would've flattened me."
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "Numbness is fading. Just need warm rest.",
        "tone": "steady",
        "bondDelta": {
          "S": 1,
          "Q": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "calm",
            "Feeling's already coming back in the wrist. Keep it warm by the fire and it'll settle."
          ],
          [
            "S",
            "calm",
            "Good. No fracture, merely a bruised nerve. Do not lift heavy gear tonight."
          ],
          [
            "Q",
            "happy",
            "Hear that, {S}? Doctor's orders! {Q} is serving rations tonight."
          ]
        ]
      },
      {
        "id": "b",
        "label": "Glad {Q} didn't take that hit instead.",
        "tone": "protective",
        "bondDelta": {
          "Q": 2,
          "S": 0
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "sad",
            "My guard could take the impact. Better a numb arm than watching you drop."
          ],
          [
            "Q",
            "sad",
            "You've got to stop soaking hits for me, {H}. Makes my chest feel weird."
          ],
          [
            "S",
            "thinking",
            "Teamwork is preferable to martyrdom, {H}. {Q}, surely you noticed the timing was sound."
          ]
        ]
      },
      {
        "id": "c",
        "label": "Next hobgoblin, draw its swing left first.",
        "tone": "direct",
        "bondDelta": {
          "S": 1,
          "Q": 0
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "thinking",
            "Taking a brute's swing flat-footed wastes our guard. Bait it wide before stepping in."
          ],
          [
            "S",
            "happy",
            "Agreed. Angles beat brute strength every time."
          ],
          [
            "Q",
            "scared",
            "I can bait it wide! Just nobody let it swing near my kneecaps."
          ]
        ]
      }
    ]
  },
  {
    "id": "hc-z2-qs-04",
    "category": "camp",
    "trigger": "camp",
    "partySubset": "QS",
    "campState": "hurt",
    "artId": null,
    "companion": "S",
    "minBond": 0,
    "minZone": 2,
    "maxZone": 2,
    "requiresRevealed": null,
    "requiresFlags": [
      "art_z2_vow_center"
    ],
    "opener": [
      [
        "S",
        "sad",
        "Wild boar and giant wasps in one corridor, and your collarbone is bruised dark, {H}."
      ],
      [
        "S",
        "thinking",
        "Earlier you vowed we would reach the center for real. Does that vow still hold when the bruises pile up?"
      ],
      [
        "Q",
        "tired",
        "Listen, give {H} a minute to catch a breath before the big speeches, {S}."
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "Bruises fade. The vow still stands.",
        "tone": "solemn",
        "bondDelta": {
          "S": 2,
          "Q": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "sad",
            "Easy walking was never promised. I promised we'd reach the center. Still true."
          ],
          [
            "S",
            "happy",
            "Remarkable steadiness, {H}. Ten past crews broke at far less."
          ],
          [
            "Q",
            "happy",
            "And crew eleven is still sitting right here! Sore, sure, still here."
          ]
        ]
      },
      {
        "id": "b",
        "label": "We heal up at Wynn's inn, then keep going.",
        "tone": "steady",
        "bondDelta": {
          "S": 1,
          "Q": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "thinking",
            "Pushing through hurt gets people buried. We patch up at Wynn's, then press on."
          ],
          [
            "S",
            "thinking",
            "Measured and sustainable. That is how a vow survives contact with reality."
          ],
          [
            "Q",
            "calm",
            "Real beds, hot stew, then back to saving the day!"
          ]
        ]
      },
      {
        "id": "c",
        "label": "Stop testing me every time we take a hit.",
        "tone": "blunt",
        "bondDelta": {
          "S": -1,
          "Q": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "tired",
            "My shoulder hurts and I'm tired of proving my nerve after every scrape, {S}."
          ],
          [
            "S",
            "shock",
            "...Fair. I spoke out of old dread, not doubt in you, {H}."
          ],
          [
            "Q",
            "calm",
            "We're all beat up tonight. Let's eat and drop the heavy questions."
          ]
        ]
      }
    ]
  },
  {
    "id": "hc-z1-qsa-01",
    "category": "camp",
    "trigger": "camp",
    "partySubset": "QSA",
    "campState": "hurt",
    "artId": null,
    "companion": "A",
    "minBond": 0,
    "minZone": 1,
    "maxZone": 1,
    "requiresRevealed": null,
    "requiresFlags": [],
    "opener": [
      [
        "A",
        "angry",
        "Jammed my thumb punching a cellar spider off the arch. Whole outer ring is damp rock and bugs."
      ],
      [
        "Q",
        "laugh",
        "You literally carry a massive weapon, {A}, and you punched a spider bare-handed?!"
      ],
      [
        "S",
        "thinking",
        "An unconventional choice, {A}, though undeniably decisive."
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "Soak that thumb before it stiffens up, {A}.",
        "tone": "steady",
        "bondDelta": {
          "A": 1,
          "S": 1,
          "Q": 0
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "calm",
            "Soak that thumb in cool water. A jammed thumb ruins your grip on real fights deeper in."
          ],
          [
            "A",
            "calm",
            "Bah. Cold water on a thumb. Hate fussing over outer-hall pests."
          ],
          [
            "S",
            "calm",
            "Prudent. Preserve your hands for iron, not cave vermin."
          ]
        ]
      },
      {
        "id": "b",
        "label": "Outer halls are mild, sure. Still draw steel.",
        "tone": "direct",
        "bondDelta": {
          "A": 0,
          "S": 1,
          "Q": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "thinking",
            "They're small compared to deep monsters, {A}. Still no reason to punch venom."
          ],
          [
            "A",
            "tired",
            "Hmph. Caught me mid-step. Won't happen twice."
          ],
          [
            "Q",
            "happy",
            "Plus steel leaves way less spider goo on your knuckles!"
          ]
        ]
      },
      {
        "id": "c",
        "label": "Stop mocking {A}, {Q}. Spider dropped fast.",
        "tone": "protective",
        "bondDelta": {
          "A": 2,
          "Q": -1,
          "S": 0
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "calm",
            "Drop came straight at our lamp. {A} cleared it before it bit anyone."
          ],
          [
            "A",
            "calm",
            "Damn right. Somebody pays attention."
          ],
          [
            "Q",
            "sad",
            "Point taken. Impressive spider punch, {A}. Sorry."
          ]
        ]
      }
    ]
  },
  {
    "id": "hc-z1-qsa-02",
    "category": "camp",
    "trigger": "camp",
    "partySubset": "QSA",
    "campState": "hurt",
    "artId": null,
    "companion": "A",
    "minBond": 0,
    "minZone": 1,
    "maxZone": 1,
    "requiresRevealed": null,
    "requiresFlags": [],
    "opener": [
      [
        "H",
        "tired",
        "Twisted my knee on slime near Brannoc's corridor. Stupid way to limp in the outer caves."
      ],
      [
        "A",
        "tired",
        "Rats, mud, and slick rock. No wonder rookies turn back here. Catch."
      ],
      [
        "Q",
        "shock",
        "{A} tossed you a cold water skin without even grumbling first! Wow."
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "Thanks, {A}. Just what I needed.",
        "tone": "warm",
        "bondDelta": {
          "A": 2,
          "Q": 1,
          "S": 0
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "happy",
            "Appreciate it, {A}. Keeps the joint steady till morning."
          ],
          [
            "A",
            "calm",
            "Can't have the point walker limping when we head back deep. Keep it raised."
          ],
          [
            "S",
            "happy",
            "Practical care, well delivered, {A}."
          ]
        ]
      },
      {
        "id": "b",
        "label": "Easy halls catch you when you relax.",
        "tone": "steady",
        "bondDelta": {
          "A": 1,
          "S": 1,
          "Q": 0
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "thinking",
            "Walked past worse monsters and got tripped by green slime. Good reminder."
          ],
          [
            "A",
            "tired",
            "Stone doesn't care how tough you are. Watch your boots."
          ],
          [
            "Q",
            "calm",
            "With {A} grumbling at every puddle, I'll scrape the path ahead tomorrow. No more surprise slime."
          ]
        ]
      },
      {
        "id": "c",
        "label": "Don't need coddling. I'll walk it off.",
        "tone": "blunt",
        "bondDelta": {
          "A": -1,
          "S": -1,
          "Q": 0
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "calm",
            "Minor twist, nothing more. Keep your water for real fights."
          ],
          [
            "A",
            "angry",
            "Don't be an idiot, {H}. A bad knee down deep gets everybody killed."
          ],
          [
            "S",
            "tired",
            "For once, {A} speaks pure reason. Rest the joint."
          ]
        ]
      }
    ]
  },
  {
    "id": "hc-z1-qsa-03",
    "category": "camp",
    "trigger": "camp",
    "partySubset": "QSA",
    "campState": "hurt",
    "artId": null,
    "companion": "Q",
    "minBond": 0,
    "minZone": 1,
    "maxZone": 1,
    "requiresRevealed": null,
    "requiresFlags": [],
    "opener": [
      [
        "Q",
        "tired",
        "Ouch. Split my knuckle swinging at a cave bat and clipped the wall instead."
      ],
      [
        "A",
        "angry",
        "Whole corridor's barely fit for rats, and you're bleeding on the rock anyway."
      ],
      [
        "S",
        "angry",
        "{Q} cleared two bats off your blind side before hitting the stone, {A}. Keep your tone measured."
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "{S} is right. Good swing, {Q}. Rinse it.",
        "tone": "warm",
        "bondDelta": {
          "Q": 2,
          "S": 1,
          "A": -1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "calm",
            "Keeping those bats off our faces mattered, {Q}. Wash the knuckle and keep it clean."
          ],
          [
            "Q",
            "happy",
            "Ha! Two votes for team {Q}! Thanks for the backup, {S}."
          ],
          [
            "A",
            "tired",
            "...Fine. Still check the wall clearance before swinging next time."
          ]
        ]
      },
      {
        "id": "b",
        "label": "Tight outer caves punish wide swings.",
        "tone": "steady",
        "bondDelta": {
          "A": 1,
          "S": 1,
          "Q": 0
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "thinking",
            "Low ceiling, tight stone. Short chops beat wide swings out here."
          ],
          [
            "A",
            "calm",
            "Exact right call. Keep your elbows in."
          ],
          [
            "Q",
            "calm",
            "Got it, {A}. Short chops. No more fighting masonry."
          ]
        ]
      },
      {
        "id": "c",
        "label": "Patch up and turn in. Long walk back deep.",
        "tone": "direct",
        "bondDelta": {
          "A": 1,
          "Q": 0,
          "S": 0
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "tired",
            "Bigger fights wait for us inward. Rinse it and get some sleep."
          ],
          [
            "A",
            "calm",
            "Agreed. Sooner we leave these damp tunnels, the better."
          ],
          [
            "Q",
            "tired",
            "On it, boss. Rinsing the knuckle and hitting the blanket."
          ]
        ]
      }
    ]
  },
  {
    "id": "hc-z1-qsa-04",
    "category": "camp",
    "trigger": "camp",
    "partySubset": "QSA",
    "campState": "hurt",
    "artId": null,
    "companion": "S",
    "minBond": 0,
    "minZone": 1,
    "maxZone": 1,
    "requiresRevealed": null,
    "requiresFlags": [],
    "opener": [
      [
        "S",
        "tired",
        "My wrist is strained from bracing that loose beam when the fungus creepers rushed the arch."
      ],
      [
        "A",
        "calm",
        "Didn't think a scholar could hold timber steady in a damp ditch. Good grip, {S}."
      ],
      [
        "Q",
        "shock",
        "Did {A} just hand out a compliment in the outer caves?!"
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "Held the arch long enough for us to clear.",
        "tone": "warm",
        "bondDelta": {
          "S": 2,
          "A": 1,
          "Q": 0
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "happy",
            "If that beam had dropped, we'd have been pinned. Rest that wrist tonight, {S}."
          ],
          [
            "S",
            "happy",
            "Thank you, {H}. And I accept the rare praise, {A}."
          ],
          [
            "A",
            "tired",
            "Quiet. Rest the wrist and get some sleep."
          ]
        ]
      },
      {
        "id": "b",
        "label": "Let {A} brace heavy timber next time.",
        "tone": "direct",
        "bondDelta": {
          "A": 1,
          "S": 0,
          "Q": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "thinking",
            "Smart thinking, {S}, though next crumbling arch belongs on {A}'s shoulders."
          ],
          [
            "A",
            "calm",
            "Fair. My shoulders are built for rock. Leave timber to me."
          ],
          [
            "S",
            "calm",
            "Gladly ceded, {A}. My wrist concurs."
          ]
        ]
      },
      {
        "id": "c",
        "label": "Check the roof before setting camp here.",
        "tone": "blunt",
        "bondDelta": {
          "A": 1,
          "S": -1,
          "Q": 0
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "calm",
            "Rotten outer beams drop easy. Look up before we drop packs next time."
          ],
          [
            "S",
            "tired",
            "Reasonable critique, {H}. I shall add timber rot to the checklist."
          ],
          [
            "A",
            "calm",
            "Good. Outer stone's older and sloppier than the deep rings."
          ]
        ]
      }
    ]
  },
  {
    "id": "hc-z1-qsa-05",
    "category": "camp",
    "trigger": "camp",
    "partySubset": "QSA",
    "campState": "hurt",
    "artId": null,
    "companion": "A",
    "minBond": 0,
    "minZone": 1,
    "maxZone": 1,
    "requiresRevealed": null,
    "requiresFlags": [
      "camp_brunn_took_blow"
    ],
    "opener": [
      [
        "Q",
        "tired",
        "My shoulder! Shoving a solid wall of armor out from under a falling slab is heavy work, {A}!"
      ],
      [
        "A",
        "shock",
        "You stepped under loose outer rock to push me clear? Idiot move, {Q}."
      ],
      [
        "Q",
        "sad",
        "{A}, I heard you took a blow for me deeper in! Now we're even, big grump!"
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "You both watch each other's backs. Good.",
        "tone": "warm",
        "bondDelta": {
          "Q": 2,
          "A": 1,
          "S": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "happy",
            "Fast shove, {Q}. Sit down so we can ice that bruised shoulder."
          ],
          [
            "A",
            "sad",
            "...Hmph. Still reckless. Still... appreciate it, {Q}."
          ],
          [
            "S",
            "happy",
            "Look at that. Mutual survival, disguised as stubbornness."
          ]
        ]
      },
      {
        "id": "b",
        "label": "Next slab, yell first instead of diving in.",
        "tone": "steady",
        "bondDelta": {
          "A": 1,
          "S": 1,
          "Q": -1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "thinking",
            "Good save, {Q}, just don't trade your shoulder for a warning shout next time."
          ],
          [
            "Q",
            "sad",
            "There wasn't time to yell! Rock falls fast!"
          ],
          [
            "A",
            "calm",
            "Leave {Q} be, {H}. Calling out wouldn't have moved me fast enough."
          ]
        ]
      },
      {
        "id": "c",
        "label": "See? Even outer halls aren't harmless, {A}.",
        "tone": "dry",
        "bondDelta": {
          "Q": 1,
          "S": 1,
          "A": 0
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "happy",
            "Old stone near the entrance drops without warning. Glad you're both upright."
          ],
          [
            "A",
            "tired",
            "Cheap outer masonry. Worse than the rats."
          ],
          [
            "Q",
            "laugh",
            "There's the {A} we know! Now pass me a blanket for my heroic shoulder."
          ]
        ]
      }
    ]
  },
  {
    "id": "hc-z2-qsa-01",
    "category": "camp",
    "trigger": "camp",
    "partySubset": "QSA",
    "campState": "hurt",
    "artId": null,
    "companion": "A",
    "minBond": 0,
    "minZone": 2,
    "maxZone": 2,
    "requiresRevealed": null,
    "requiresFlags": [],
    "opener": [
      [
        "A",
        "angry",
        "Flying needles and creeping weeds. First time seeing these overgrown halls and a wasp nails my neck."
      ],
      [
        "Q",
        "laugh",
        "Sorry, {A}, seeing you glare daggers at a giant bug is the funniest thing all week!"
      ],
      [
        "S",
        "tired",
        "Apply wet clay to the welt, {A}. Glaring at the venom will not reduce the swelling."
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "Take the clay wrap, {A}. Cools the sting.",
        "tone": "warm",
        "bondDelta": {
          "A": 1,
          "S": 1,
          "Q": 0
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "calm",
            "Damp clay pulls the heat right out. Works better than cursing the vines."
          ],
          [
            "A",
            "tired",
            "Gah. Slap it on. Stupid overgrown sewer."
          ],
          [
            "S",
            "calm",
            "Adequate compliance. Leave it in place until the throbbing subsides."
          ]
        ]
      },
      {
        "id": "b",
        "label": "Let {Q} laugh. We needed a lighter camp.",
        "tone": "open",
        "bondDelta": {
          "Q": 2,
          "A": -1,
          "S": 0
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "happy",
            "You've taken worse hits without blinking, {A}. One bug sting won't dent your pride."
          ],
          [
            "Q",
            "happy",
            "Exactly, {A}! You're still the toughest wall here, puffy neck and all!"
          ],
          [
            "A",
            "angry",
            "Both of you, shut up and pass the water."
          ]
        ]
      },
      {
        "id": "c",
        "label": "Swarms dive fast here. Stay under the arches.",
        "tone": "steady",
        "bondDelta": {
          "A": 1,
          "S": 1,
          "Q": 0
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "thinking",
            "Giant wasps drop out of the high vines. Keep close to low stonework when you hear buzzing."
          ],
          [
            "A",
            "calm",
            "Good note. Hate fighting things smaller than my fist."
          ],
          [
            "S",
            "happy",
            "Sound terrain sense, {H}."
          ]
        ]
      }
    ]
  },
  {
    "id": "hc-z2-qsa-02",
    "category": "camp",
    "trigger": "camp",
    "partySubset": "QSA",
    "campState": "hurt",
    "artId": null,
    "companion": "A",
    "minBond": 0,
    "minZone": 2,
    "maxZone": 2,
    "requiresRevealed": null,
    "requiresFlags": [],
    "opener": [
      [
        "Q",
        "sad",
        "Sprained my wrist catching my fall when that wild boar tangled us in strangle vines."
      ],
      [
        "A",
        "angry",
        "Fighting boars in ankle brush is sloppy work. Cut the vines first or we keep tripping."
      ],
      [
        "S",
        "calm",
        "Sprained, not broken, {Q}. Keep the wrist raised and your fingers moving."
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "Hold still, {Q}. I'll brace the wrist clean.",
        "tone": "warm",
        "bondDelta": {
          "Q": 2,
          "S": 1,
          "A": 0
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "calm",
            "Keep it raised so it can't swell again. You stayed out from under those tusks, that's what counts."
          ],
          [
            "Q",
            "calm",
            "Thanks, {H}. Feels steadier already."
          ],
          [
            "S",
            "calm",
            "Settled, then. Tomorrow we clear the brush before engaging boars."
          ]
        ]
      },
      {
        "id": "b",
        "label": "{A} is right. Clear the vines before charging.",
        "tone": "direct",
        "bondDelta": {
          "A": 2,
          "S": 1,
          "Q": -1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "thinking",
            "Boars are easy when your boots are free. Chop the roots first, then step in."
          ],
          [
            "A",
            "calm",
            "Now we're talking. Clear footing wins fights."
          ],
          [
            "Q",
            "tired",
            "Copy that, {A}. Weed-clearing duty first, boar-dodging second."
          ]
        ]
      },
      {
        "id": "c",
        "label": "Take it easy on {Q}, {A}. Vines hid the rush.",
        "tone": "protective",
        "bondDelta": {
          "Q": 1,
          "S": 0,
          "A": -1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "calm",
            "Brush was waist-high on that turn. Nobody saw the boar till it broke cover."
          ],
          [
            "A",
            "tired",
            "...Fair. Still hate these tangled halls. Get some sleep."
          ],
          [
            "Q",
            "happy",
            "Appreciate the backup, {H}. No hard feelings, {A}, just rest up."
          ]
        ]
      }
    ]
  },
  {
    "id": "hc-z2-qsa-03",
    "category": "camp",
    "trigger": "camp",
    "partySubset": "QSA",
    "campState": "hurt",
    "artId": null,
    "companion": "A",
    "minBond": 0,
    "minZone": 2,
    "maxZone": 2,
    "requiresRevealed": null,
    "requiresFlags": [
      "camp_hero_first_watch"
    ],
    "opener": [
      [
        "H",
        "tired",
        "Hobgoblin caught my side on that last blind turn. Ribs are sore, still good for first watch."
      ],
      [
        "A",
        "tired",
        "Sit down. You took first watch last time we were all banged up. Not tonight."
      ],
      [
        "S",
        "sad",
        "For once, {A} is entirely correct, {H}. You are pale around the mouth. Rest."
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "Alright, {A}. First watch is yours.",
        "tone": "open",
        "bondDelta": {
          "A": 2,
          "S": 1,
          "Q": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "tired",
            "Fair enough. My side's throbbing louder than I let on. Call me if anything moves."
          ],
          [
            "A",
            "calm",
            "Nothing gets past me. Not goblins, not boars. Sleep."
          ],
          [
            "Q",
            "happy",
            "Finally, {H} actually taking a night off! Sweet dreams, boss."
          ]
        ]
      },
      {
        "id": "b",
        "label": "Wake me for third watch at least.",
        "tone": "steady",
        "bondDelta": {
          "A": 1,
          "S": 1,
          "Q": 0
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "calm",
            "Take first and second with {S}. Wake me before dawn so I pull my weight."
          ],
          [
            "A",
            "tired",
            "I'll wake you if I need you. Probably won't. Lay back."
          ],
          [
            "S",
            "calm",
            "Reasonable compromise. Rest now, {H}."
          ]
        ]
      },
      {
        "id": "c",
        "label": "I'm fine. My crew doesn't carry me.",
        "tone": "guarded",
        "bondDelta": {
          "A": -1,
          "Q": -1,
          "S": 0
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "sad",
            "Someone at home needs me sharp. Sitting around doesn't get us through this."
          ],
          [
            "A",
            "sad",
            "I lost a whole crew to pushing past broken ribs, {H}. Don't teach me about grit."
          ],
          [
            "Q",
            "sad",
            "Listen to {A}, please, {H}. Just rest tonight."
          ]
        ]
      }
    ]
  },
  {
    "id": "hcp-z1-qs-crack-01",
    "category": "camp",
    "trigger": "camp",
    "partySubset": "QS",
    "campState": "hurt",
    "artId": null,
    "companion": "S",
    "minBond": 0,
    "minZone": 1,
    "maxZone": 1,
    "requiresRevealed": null,
    "requiresFlags": [
      "prog_crack"
    ],
    "opener": [
      [
        "Q",
        "tired",
        "My knee's throbbing from that mud toad, and honestly? Even these outer caves feel colder now."
      ],
      [
        "S",
        "sad",
        "This quiet out here no longer feels like safety, {Q}. Every shadow seems to be listening."
      ],
      [
        "H",
        "calm",
        "Wrap the knee tight. Outer monsters still bite when our minds drift inward."
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "Stay focused on the hall we're in.",
        "tone": "steady",
        "bondDelta": {
          "S": 1,
          "Q": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "thinking",
            "We can't settle what's wrong down deep from Brannoc's corridor. Patch up and keep our eyes open."
          ],
          [
            "S",
            "calm",
            "Sound discipline, {H}. Dread accomplishes nothing until we go back deeper."
          ],
          [
            "Q",
            "calm",
            "Right. One sore knee at a time. Thanks, {H}."
          ]
        ]
      },
      {
        "id": "b",
        "label": "Feels wrong getting bruised back out here.",
        "tone": "open",
        "bondDelta": {
          "Q": 2,
          "S": 0
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "tired",
            "Knowing something's gone wrong down deep, taking a hit from a cave toad stings twice."
          ],
          [
            "Q",
            "sad",
            "Yeah! Like the whole place is reminding us nothing stays safe anymore."
          ],
          [
            "S",
            "thinking",
            "Then let us waste no more time in outer stone than necessary."
          ]
        ]
      },
      {
        "id": "c",
        "label": "Quit brooding over the deep halls and wrap it.",
        "tone": "blunt",
        "bondDelta": {
          "Q": -1,
          "S": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "calm",
            "Staring into the fire won't shrink a swollen knee. Bind it and sleep."
          ],
          [
            "Q",
            "angry",
            "Sorry for having feelings about how wrong everything feels, {H}!"
          ],
          [
            "S",
            "calm",
            "Harshly put, yet accurate. Bandage the joint, {Q}."
          ]
        ]
      }
    ]
  },
  {
    "id": "hcp-z1-qs-crack-02",
    "category": "camp",
    "trigger": "camp",
    "partySubset": "QS",
    "campState": "hurt",
    "artId": null,
    "companion": "Q",
    "minBond": 0,
    "minZone": 1,
    "maxZone": 1,
    "requiresRevealed": null,
    "requiresFlags": [
      "prog_crack",
      "wall_36"
    ],
    "opener": [
      [
        "S",
        "tired",
        "My forearm took a scrape from a cave bat. Humiliating, yet my mind was still on that split stone deeper in."
      ],
      [
        "Q",
        "sad",
        "Hard not to think about it, {S}. Even the damp ceiling up here feels like it's holding its breath."
      ],
      [
        "S",
        "calm",
        "Clean lint, please. Distraction is an expensive luxury."
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "Let me clean that scrape, {S}.",
        "tone": "warm",
        "bondDelta": {
          "S": 2,
          "Q": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "calm",
            "Hold your arm toward the lamp. Clean water first, then dry cloth."
          ],
          [
            "S",
            "sad",
            "Thank you, {H}. That slow ribbon of dark smoke lingers in the memory longer than I care to admit."
          ],
          [
            "Q",
            "sad",
            "We're all feeling it, {S}. Stick close till we're back in rhythm."
          ]
        ]
      },
      {
        "id": "b",
        "label": "Keep your eyes off the notes in tunnels.",
        "tone": "direct",
        "bondDelta": {
          "S": -1,
          "Q": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "thinking",
            "You were flipping pages about that thin curl of smoke when that bat dove, {S}."
          ],
          [
            "S",
            "angry",
            "I was cross-checking corridor drift, {H}, not daydreaming."
          ],
          [
            "Q",
            "tired",
            "Still, bats don't care about footnotes. Rest the arm tonight."
          ]
        ]
      },
      {
        "id": "c",
        "label": "We'll face what's down deep once we're healed.",
        "tone": "solemn",
        "bondDelta": {
          "S": 1,
          "Q": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "sad",
            "We came back to resupply so we don't fall apart down deep. Heal first."
          ],
          [
            "S",
            "happy",
            "Clear priorities. That steadiness is why we endure."
          ],
          [
            "Q",
            "happy",
            "Amen to that. Soup, bandages, then back to work."
          ]
        ]
      }
    ]
  },
  {
    "id": "hcp-z1-qsa-crack-01",
    "category": "camp",
    "trigger": "camp",
    "partySubset": "QSA",
    "campState": "hurt",
    "artId": null,
    "companion": "A",
    "minBond": 0,
    "minZone": 1,
    "maxZone": 1,
    "requiresRevealed": null,
    "requiresFlags": [
      "prog_crack"
    ],
    "opener": [
      [
        "A",
        "angry",
        "First time in these outer caves and a creeper bruises my hip. Can't shake this feeling something's off."
      ],
      [
        "S",
        "thinking",
        "The outer halls were always damp, {A}, though the air sits thicker now, and sleep comes poorly."
      ],
      [
        "Q",
        "sad",
        "Yeah. Everything felt smaller and friendlier out here before. Now everyone's jumpier."
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "Sit by the fire and ice that hip, {A}.",
        "tone": "warm",
        "bondDelta": {
          "A": 2,
          "S": 1,
          "Q": 0
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "calm",
            "No point standing stiff on a deep bruise. Rest it while the hearth's warm."
          ],
          [
            "A",
            "tired",
            "Fine. Hate getting tagged by cellar trash when real trouble sits inward."
          ],
          [
            "S",
            "calm",
            "Preserve your strength for the deeper wing, {A}."
          ]
        ]
      },
      {
        "id": "b",
        "label": "Outer stone still hits hard if you rush.",
        "tone": "direct",
        "bondDelta": {
          "A": -1,
          "S": 1,
          "Q": 0
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "thinking",
            "You treated that creeper like it wasn't worth a guard, {A}."
          ],
          [
            "A",
            "angry",
            "I've fought worse than wet moss. Caught a slick tile, that's all."
          ],
          [
            "Q",
            "tired",
            "Slick tiles are undefeated out here. Take a breather, {A}."
          ]
        ]
      },
      {
        "id": "c",
        "label": "We resupply at Brannoc's, then go back deep.",
        "tone": "steady",
        "bondDelta": {
          "A": 1,
          "S": 1,
          "Q": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "calm",
            "Patch up tonight, grab fresh vials at Brannoc's, and march back toward the deeper halls."
          ],
          [
            "A",
            "calm",
            "Now you're talking sense. Let's not linger out here."
          ],
          [
            "Q",
            "happy",
            "One hot bowl of broth first, then straight back in."
          ]
        ]
      }
    ]
  },
  {
    "id": "hcp-z1-qsa-crack-02",
    "category": "camp",
    "trigger": "camp",
    "partySubset": "QSA",
    "campState": "hurt",
    "artId": null,
    "companion": "A",
    "minBond": 0,
    "minZone": 1,
    "maxZone": 1,
    "requiresRevealed": null,
    "requiresFlags": [
      "prog_crack",
      "wall_36"
    ],
    "opener": [
      [
        "H",
        "tired",
        "Banged my elbow on a low arch dodging a giant spider. Outer halls feel tighter since that split stone."
      ],
      [
        "A",
        "calm",
        "Cheap rock, small bugs. Doesn't look like much until you know about that fracture below."
      ],
      [
        "Q",
        "scared",
        "Gives me chills thinking of that slow ribbon of dark smoke, and we're walking right back toward it."
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "That's why we stop it before it spreads.",
        "tone": "solemn",
        "bondDelta": {
          "A": 2,
          "Q": 1,
          "S": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "sad",
            "People at the outer inn don't even know what's smoking down deep. We hold the line."
          ],
          [
            "A",
            "sad",
            "My crew never got the chance to finish it. We do."
          ],
          [
            "S",
            "calm",
            "Then let us keep our limbs intact to finish the march."
          ]
        ]
      },
      {
        "id": "b",
        "label": "Wrap the elbow and keep moving tomorrow.",
        "tone": "steady",
        "bondDelta": {
          "A": 1,
          "S": 1,
          "Q": 0
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "calm",
            "Just a bruised bone. Wrap it snug and we'll be clear by dawn."
          ],
          [
            "A",
            "calm",
            "Good. Don't let small scrapes slow the pace."
          ],
          [
            "Q",
            "tired",
            "Everyone's way too calm about busted elbows."
          ]
        ]
      },
      {
        "id": "c",
        "label": "Stop panicking over Brannoc's inn, {Q}.",
        "tone": "blunt",
        "bondDelta": {
          "A": 1,
          "Q": -1,
          "S": 0
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "tired",
            "Worrying about the outer taproom won't heal anyone tonight, {Q}."
          ],
          [
            "Q",
            "sad",
            "Sorry. Just hate seeing folks sit by that fire with no idea what's underneath."
          ],
          [
            "A",
            "tired",
            "Leave {Q} be. Better to stay sharp than sleepwalk."
          ]
        ]
      }
    ]
  },
  {
    "id": "hcp-z2-qs-crack-01",
    "category": "camp",
    "trigger": "camp",
    "partySubset": "QS",
    "campState": "hurt",
    "artId": null,
    "companion": "S",
    "minBond": 0,
    "minZone": 2,
    "maxZone": 2,
    "requiresRevealed": null,
    "requiresFlags": [
      "prog_crack"
    ],
    "opener": [
      [
        "Q",
        "tired",
        "Ow! Strangle vines whipped my jaw raw. Swear these roots have gotten meaner lately."
      ],
      [
        "S",
        "thinking",
        "A dread I cannot quite name has stayed with me, {Q}. Even this ring feels less settled for it."
      ],
      [
        "H",
        "calm",
        "Dab cold water on the welt. Don't let it swell overnight."
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "Hold still, {Q}. I'll cool the welt.",
        "tone": "warm",
        "bondDelta": {
          "Q": 2,
          "S": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "calm",
            "Wet cloth takes the sting right out. You ducked the worst of the lash."
          ],
          [
            "Q",
            "happy",
            "Thanks, {H}. At least my smile's still mostly intact."
          ],
          [
            "S",
            "calm",
            "Good. Keep your guard higher in overgrown bends tomorrow."
          ]
        ]
      },
      {
        "id": "b",
        "label": "Are the vines getting meaner, {S}?",
        "tone": "curious",
        "bondDelta": {
          "S": 2,
          "Q": 0
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "thinking",
            "Could something stirring deeper in be why these monsters feel meaner out here?"
          ],
          [
            "S",
            "thinking",
            "Possible, {H}. The unease has changed how I read every hall since."
          ],
          [
            "Q",
            "scared",
            "Great, now I'm picturing angry weeds chasing us to Wynn's inn."
          ]
        ]
      },
      {
        "id": "c",
        "label": "Vines always lashed hard. Watch your footing.",
        "tone": "blunt",
        "bondDelta": {
          "S": 0,
          "Q": -1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "tired",
            "Don't blame the deep halls for a sloppy step in brush, {Q}."
          ],
          [
            "Q",
            "angry",
            "Excuse me, that vine moved twice as fast as last time!"
          ],
          [
            "S",
            "tired",
            "Either way, sharper footing prevents welts. Rest now."
          ]
        ]
      }
    ]
  },
  {
    "id": "hcp-z2-qs-crack-02",
    "category": "camp",
    "trigger": "camp",
    "partySubset": "QS",
    "campState": "hurt",
    "artId": null,
    "companion": "S",
    "minBond": 0,
    "minZone": 2,
    "maxZone": 2,
    "requiresRevealed": null,
    "requiresFlags": [
      "prog_crack",
      "wall_36"
    ],
    "opener": [
      [
        "S",
        "tired",
        "One wasp grazed my collarbone. My focus slipped thinking of that broken stone and its dark smoke."
      ],
      [
        "Q",
        "sad",
        "Honestly, that dark smoke sticks in your head, {S}. Hard to look at ordinary goblins the same way after."
      ],
      [
        "H",
        "thinking",
        "Let me press damp clay on that sting before it locks your shoulder."
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "We carry the weight together, {S}.",
        "tone": "warm",
        "bondDelta": {
          "S": 2,
          "Q": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "calm",
            "No need to puzzle out that fracture by yourself tonight. Let the sting settle."
          ],
          [
            "S",
            "sad",
            "...Thank you, {H}. Ten past runs never left me this unsettled by split stone."
          ],
          [
            "Q",
            "tired",
            "We're still standing, {S}. Get some sleep."
          ]
        ]
      },
      {
        "id": "b",
        "label": "Save the heavy thoughts for Wynn's fire.",
        "tone": "steady",
        "bondDelta": {
          "S": 1,
          "Q": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "calm",
            "Keep our heads clear in wasp corridors. We can sort notes once we have walls around us."
          ],
          [
            "S",
            "calm",
            "Agreed. Discipline first, analysis later."
          ],
          [
            "Q",
            "happy",
            "Plus Wynn's spiced cider makes every scary thought shrink by half."
          ]
        ]
      },
      {
        "id": "c",
        "label": "You preach focus, {S}. Practice it.",
        "tone": "blunt",
        "bondDelta": {
          "S": -1,
          "Q": 0
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "tired",
            "For someone who lectures us about drifting mid-fight, keep your eyes up too."
          ],
          [
            "S",
            "angry",
            "Point taken, {H}. No need to belabor a single sting."
          ],
          [
            "Q",
            "tired",
            "Cool it, everyone. Clay's on, let's turn in."
          ]
        ]
      }
    ]
  },
  {
    "id": "hcp-z2-qsa-crack-01",
    "category": "camp",
    "trigger": "camp",
    "partySubset": "QSA",
    "campState": "hurt",
    "artId": null,
    "companion": "A",
    "minBond": 0,
    "minZone": 2,
    "maxZone": 2,
    "requiresRevealed": null,
    "requiresFlags": [
      "prog_crack"
    ],
    "opener": [
      [
        "A",
        "angry",
        "First time in these vine halls and a boar clips my shin. Whole maze feels wrong lately, like it's waiting."
      ],
      [
        "Q",
        "tired",
        "Wild boars are rude even on a good day, {A}. And these days nobody's sleeping well."
      ],
      [
        "S",
        "calm",
        "Wrap the shin, {A}. Limping back into deeper rings will cost us dearly."
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "Toss me the wrap, {A}. I'll tie it firm.",
        "tone": "warm",
        "bondDelta": {
          "A": 2,
          "S": 1,
          "Q": 0
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "calm",
            "Sit on the flat rock. Tight wrap keeps the swelling down till morning."
          ],
          [
            "A",
            "calm",
            "Fine. Hate taking dents in weed tunnels when real fights wait ahead."
          ],
          [
            "S",
            "calm",
            "Efficiently handled, {H}. Now rest."
          ]
        ]
      },
      {
        "id": "b",
        "label": "This ring was rough even on our first pass.",
        "tone": "direct",
        "bondDelta": {
          "A": 0,
          "Q": 1,
          "S": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "thinking",
            "Strangle vines and boars chewed us up on our very first pass too, {A}."
          ],
          [
            "A",
            "tired",
            "Figures. Still feels like the whole place is getting worse faster now."
          ],
          [
            "Q",
            "calm",
            "All the more reason to finish what's waiting at the center."
          ]
        ]
      },
      {
        "id": "c",
        "label": "Quit grumbling about vines and guard low.",
        "tone": "blunt",
        "bondDelta": {
          "A": -1,
          "S": 0,
          "Q": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "thinking",
            "Boars charge knee-high every time. Drop your stance instead of cursing weeds."
          ],
          [
            "A",
            "angry",
            "Don't tell me how to plant my feet, {H}. Brush hid the rush."
          ],
          [
            "Q",
            "laugh",
            "See, {A}? Nobody's immune to surprise shrubs!"
          ]
        ]
      }
    ]
  },
  {
    "id": "hcp-z2-qsa-crack-02",
    "category": "camp",
    "trigger": "camp",
    "partySubset": "QSA",
    "campState": "hurt",
    "artId": null,
    "companion": "A",
    "minBond": 0,
    "minZone": 2,
    "maxZone": 2,
    "requiresRevealed": null,
    "requiresFlags": [
      "prog_crack",
      "wall_36"
    ],
    "opener": [
      [
        "Q",
        "scared",
        "My ribs still ache from that treant swipe. Everything feels scarier knowing there's a fracture deeper in."
      ],
      [
        "A",
        "calm",
        "Trees swing heavy, sure. Doesn't change the job. Breathe slow and check your wrap."
      ],
      [
        "S",
        "thinking",
        "Fear is rational after seeing that dark smoke rise from the cracked stone, {Q}, yet panic breaks formation."
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "You took a hard hit, {Q}. Rest easy.",
        "tone": "warm",
        "bondDelta": {
          "Q": 2,
          "A": 1,
          "S": 0
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "calm",
            "Sit back by the embers. We'll cover watch while your ribs settle."
          ],
          [
            "Q",
            "tired",
            "Thanks, {H}. Honestly, having {A} up front makes the dark feel smaller."
          ],
          [
            "A",
            "tired",
            "Save the flattery. Sleep."
          ]
        ]
      },
      {
        "id": "b",
        "label": "We keep formation and nothing breaks us.",
        "tone": "steady",
        "bondDelta": {
          "A": 1,
          "S": 1,
          "Q": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "thinking",
            "Treants, that smoking fracture, whatever waits ahead, clean spacing keeps everyone standing."
          ],
          [
            "A",
            "calm",
            "Right. Hold the line, and we walk back out."
          ],
          [
            "S",
            "happy",
            "Precisely the mindset we need."
          ]
        ]
      },
      {
        "id": "c",
        "label": "Don't let the smoke down deep rattle your dodge.",
        "tone": "blunt",
        "bondDelta": {
          "Q": -1,
          "A": 1,
          "S": 0
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "tired",
            "The split can't reach you out here, {Q}. Keep your head in the fight."
          ],
          [
            "Q",
            "sad",
            "Alright, I'll try to tune it out tomorrow."
          ],
          [
            "A",
            "calm",
            "Tough line, {H}, still true."
          ]
        ]
      }
    ]
  },
  {
    "id": "hcp-z3-qs-seal-01",
    "category": "camp",
    "trigger": "camp",
    "partySubset": "QS",
    "campState": "hurt",
    "artId": null,
    "companion": "S",
    "minBond": 0,
    "minZone": 3,
    "maxZone": 3,
    "requiresRevealed": null,
    "requiresFlags": [
      "prog_seal"
    ],
    "opener": [
      [
        "Q",
        "tired",
        "Knuckles are numb from swinging at bone crawlers. Those crypt halls rattle straight through your boots."
      ],
      [
        "S",
        "thinking",
        "Undead corridors exhaust stamina faster than outer beasts. Warm your hands near the embers, {Q}."
      ],
      [
        "H",
        "thinking",
        "Flex them slow so the joints don't stiffen overnight."
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "Take the warm mug, {Q}. Thaws your grip.",
        "tone": "warm",
        "bondDelta": {
          "Q": 2,
          "S": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "happy",
            "Wrap both hands around hot broth. Gets feeling back faster than rubbing them."
          ],
          [
            "Q",
            "happy",
            "Oh, bless warm soup. Almost forgot I have ten fingers."
          ],
          [
            "S",
            "calm",
            "Sensible remedy, {H}. We press onward once strength returns."
          ]
        ]
      },
      {
        "id": "b",
        "label": "How much deeper does this crypt run, {S}?",
        "tone": "curious",
        "bondDelta": {
          "S": 1,
          "Q": 0
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "thinking",
            "Far door's still ahead. What sits past Sylvaine's stretch?"
          ],
          [
            "S",
            "thinking",
            "Heavier stonework and tougher patrols. Nothing we cannot map with clear heads."
          ],
          [
            "Q",
            "tired",
            "Great, more stairs and less sunlight. Can't wait."
          ]
        ]
      },
      {
        "id": "c",
        "label": "Hit joints, not thick skulls next fight.",
        "tone": "blunt",
        "bondDelta": {
          "S": 1,
          "Q": -1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "calm",
            "Smashing heavy bone straight on numbs your own hands. Aim for the knees."
          ],
          [
            "Q",
            "angry",
            "Easy to say when six skeletons are lunging at your lantern!"
          ],
          [
            "S",
            "calm",
            "Still sound advice, {Q}. Precision saves your wrists."
          ]
        ]
      }
    ]
  },
  {
    "id": "hcp-z3-qs-seal-02",
    "category": "camp",
    "trigger": "camp",
    "partySubset": "QS",
    "campState": "hurt",
    "artId": null,
    "companion": "S",
    "minBond": 0,
    "minZone": 3,
    "maxZone": 3,
    "requiresRevealed": null,
    "requiresFlags": [
      "prog_seal"
    ],
    "opener": [
      [
        "S",
        "tired",
        "One pale banshee's shriek left my head pounding. Even my ink lines are swimming on the page."
      ],
      [
        "Q",
        "sad",
        "Put the ledger down, {S}. Nobody needs neat footnotes while their skull's ringing."
      ],
      [
        "H",
        "calm",
        "Drink water and shut your eyes for ten minutes. Let the hum fade."
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "Close the book, {S}. I'll keep watch.",
        "tone": "warm",
        "bondDelta": {
          "S": 2,
          "Q": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "calm",
            "Notes can wait till morning. Pushing through a banshee headache slows us down tomorrow."
          ],
          [
            "S",
            "tired",
            "Very well, {H}. I admit the candlelight is rather sharp tonight."
          ],
          [
            "Q",
            "happy",
            "Smart call! Quiet camp, zero screeching monsters allowed."
          ]
        ]
      },
      {
        "id": "b",
        "label": "Banshees hit hard. We drop them first.",
        "tone": "steady",
        "bondDelta": {
          "S": 1,
          "Q": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "thinking",
            "Next hall, we focus any banshee before it gets a second wail off."
          ],
          [
            "S",
            "happy",
            "Agreed. Silencing the caster spares everyone's nerves."
          ],
          [
            "Q",
            "calm",
            "Count me in. My poor head's still buzzing too."
          ]
        ]
      },
      {
        "id": "c",
        "label": "Stop reading mid-camp if your head hurts.",
        "tone": "blunt",
        "bondDelta": {
          "S": -1,
          "Q": 0
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "tired",
            "Staring at tiny ink in dim light only makes it throb worse, {S}."
          ],
          [
            "S",
            "angry",
            "I am quite capable of judging my own tolerance, {H}."
          ],
          [
            "Q",
            "tired",
            "Truce, truce. Water for everyone and eyes shut."
          ]
        ]
      }
    ]
  },
  {
    "id": "hcp-z3-qs-seal-03",
    "category": "camp",
    "trigger": "camp",
    "partySubset": "QS",
    "campState": "hurt",
    "artId": null,
    "companion": "Q",
    "minBond": 0,
    "minZone": 3,
    "maxZone": 3,
    "requiresRevealed": null,
    "requiresFlags": [
      "prog_seal"
    ],
    "opener": [
      [
        "H",
        "tired",
        "That dire wolf caught my thigh through the leather before I shook it loose. Stings like fire."
      ],
      [
        "Q",
        "scared",
        "Whoa, sit still! You walked two whole corridors on a bite without saying a peep?!"
      ],
      [
        "S",
        "thinking",
        "Wash it thoroughly with clean water before binding. Wolf teeth carry foul grit."
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "Pass the canteen. I'll flush it clean.",
        "tone": "steady",
        "bondDelta": {
          "S": 1,
          "Q": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "calm",
            "Clean water, tight linen, and keep weight off it till dawn."
          ],
          [
            "Q",
            "sad",
            "Next time you get chomped, yell right away, okay? Don't wait till camp."
          ],
          [
            "S",
            "tired",
            "Well said, {Q}. Silent injuries jeopardize the whole march."
          ]
        ]
      },
      {
        "id": "b",
        "label": "You pulled the pack off me, {Q}. Thanks.",
        "tone": "warm",
        "bondDelta": {
          "Q": 2,
          "S": 0
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "happy",
            "If you hadn't flanked that second wolf, I'd have taken worse than a scrape."
          ],
          [
            "Q",
            "happy",
            "Hey, that's what {Q}'s here for. Fast feet, timely saves."
          ],
          [
            "S",
            "calm",
            "Cleanly flanked, {Q}. Now rest the leg, {H}."
          ]
        ]
      },
      {
        "id": "c",
        "label": "We keep moving at dawn. It'll hold.",
        "tone": "guarded",
        "bondDelta": {
          "Q": -1,
          "S": -1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "tired",
            "Someone at home can't wait for me to sit around nursing teeth marks."
          ],
          [
            "S",
            "tired",
            "Stubborn urgency is a poor substitute for a sound leg, {H}."
          ],
          [
            "Q",
            "sad",
            "At least let me take first watch so you actually sleep."
          ]
        ]
      }
    ]
  },
  {
    "id": "hcp-z3-qs-crack-01",
    "category": "camp",
    "trigger": "camp",
    "partySubset": "QS",
    "campState": "hurt",
    "artId": null,
    "companion": "S",
    "minBond": 0,
    "minZone": 3,
    "maxZone": 3,
    "requiresRevealed": null,
    "requiresFlags": [
      "prog_crack"
    ],
    "opener": [
      [
        "Q",
        "scared",
        "Shoulder's bruised from that centaur, and I keep jumping at every sound down this hall."
      ],
      [
        "S",
        "sad",
        "This dread feels far too real beside these wraiths, {Q}. Still, let us bind your shoulder first."
      ],
      [
        "H",
        "calm",
        "Hold still while we wrap it. One breath at a time."
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "We keep each other standing. That's enough.",
        "tone": "warm",
        "bondDelta": {
          "Q": 2,
          "S": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "calm",
            "Whatever is wrong deeper in hasn't stopped us yet. Rest the shoulder tonight."
          ],
          [
            "Q",
            "tired",
            "...Mm. Good reminder. Feels less heavy when you say it plain."
          ],
          [
            "S",
            "calm",
            "Steadiness matters most when the threat grows clear, {H}."
          ]
        ]
      },
      {
        "id": "b",
        "label": "Does this crypt weigh on you too, {S}?",
        "tone": "curious",
        "bondDelta": {
          "S": 2,
          "Q": 0
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "thinking",
            "The unease in these halls keeps coming back to me. Do you think something deeper feeds it?"
          ],
          [
            "S",
            "thinking",
            "It may, {H}. Something has changed how I read this wing, and the unease is unmistakable."
          ],
          [
            "Q",
            "tired",
            "Awesome. Haunted halls AND bruised shoulders. Best trip ever."
          ]
        ]
      },
      {
        "id": "c",
        "label": "Step inside a centaur's swing next time.",
        "tone": "direct",
        "bondDelta": {
          "S": 1,
          "Q": -1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "thinking",
            "Backing straight away gives hooves room to build speed. Duck sideways instead."
          ],
          [
            "Q",
            "angry",
            "Shoulder's already purple, {H}, save the combat lesson for breakfast!"
          ],
          [
            "S",
            "calm",
            "Fair request, {Q}. Rest first, drills tomorrow."
          ]
        ]
      }
    ]
  },
  {
    "id": "hcp-z3-qs-crack-02",
    "category": "camp",
    "trigger": "camp",
    "partySubset": "QS",
    "campState": "hurt",
    "artId": null,
    "companion": "S",
    "minBond": 0,
    "minZone": 3,
    "maxZone": 3,
    "requiresRevealed": null,
    "requiresFlags": [
      "prog_crack",
      "wall_36"
    ],
    "opener": [
      [
        "S",
        "tired",
        "My fingers are stiff from parrying a skeleton blade. Seeing that cracked stone left me colder than usual."
      ],
      [
        "Q",
        "sad",
        "You've been quiet ever since we left that room, {S}. Hand over your pack so you don't strain it."
      ],
      [
        "H",
        "thinking",
        "Soak the knuckles in warm water from the kettle before they lock up."
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "You don't have to carry this alone, {S}.",
        "tone": "warm",
        "bondDelta": {
          "S": 2,
          "Q": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "calm",
            "All of us saw the same slow thread of smoke. None of us are walking away now, so rest your hand."
          ],
          [
            "S",
            "sad",
            "...Much appreciated, {H}. Ten previous attempts never got this far intact."
          ],
          [
            "Q",
            "happy",
            "And we're staying intact! Warm water first, big mysteries tomorrow."
          ]
        ]
      },
      {
        "id": "b",
        "label": "Keep behind steel when skeletons rush.",
        "tone": "steady",
        "bondDelta": {
          "S": 1,
          "Q": 0
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "thinking",
            "Trading blows up front with a wandering mind is risky. Let me take the first clash."
          ],
          [
            "S",
            "thinking",
            "Reasonable. My position drifted half a step too far forward."
          ],
          [
            "Q",
            "calm",
            "We've got the front covered, {S}. Keep your notes sharp."
          ]
        ]
      },
      {
        "id": "c",
        "label": "Shaken hands won't close that split.",
        "tone": "blunt",
        "bondDelta": {
          "S": -1,
          "Q": -1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "sad",
            "We've got deeper floors ahead. Shake off the chill and get ready."
          ],
          [
            "S",
            "tired",
            "Believe me, I am well aware of what lies ahead, {H}."
          ],
          [
            "Q",
            "angry",
            "Come on, cut {S} some slack! We're all banged up tonight!"
          ]
        ]
      }
    ]
  },
  {
    "id": "hcp-z3-qs-crack-03",
    "category": "camp",
    "trigger": "camp",
    "partySubset": "QS",
    "campState": "hurt",
    "artId": null,
    "companion": "Q",
    "minBond": 0,
    "minZone": 3,
    "maxZone": 3,
    "requiresRevealed": null,
    "requiresFlags": [
      "prog_crack"
    ],
    "opener": [
      [
        "H",
        "tired",
        "Harpy talons tore right across my cheek and collar. Burns worse than a clean cut."
      ],
      [
        "Q",
        "scared",
        "Hold still, {H}, let me dab that clean. Feels like every monster down here got twice as vicious lately."
      ],
      [
        "S",
        "thinking",
        "Press firm until it stops weeping. Harpy scratches fester quickly in damp crypts."
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "Steady hands, {Q}. Appreciate it.",
        "tone": "warm",
        "bondDelta": {
          "Q": 2,
          "S": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "happy",
            "Stings a bit, still feels way cleaner already. Thanks, everyone."
          ],
          [
            "Q",
            "calm",
            "Anytime, {H}. Just stop diving in front of harpies for me, okay?"
          ],
          [
            "S",
            "calm",
            "Cleanly dressed. Keep your collar up against drafts tonight."
          ]
        ]
      },
      {
        "id": "b",
        "label": "Harpies dive together. Watch the rafters.",
        "tone": "steady",
        "bondDelta": {
          "S": 1,
          "Q": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "thinking",
            "Two dove while the third circled high. Call out the high one first next hall."
          ],
          [
            "S",
            "happy",
            "Sound correction. Dividing sightlines prevents blind swoops."
          ],
          [
            "Q",
            "happy",
            "Ceiling duty accepted! Nobody sneaks past {Q} twice."
          ]
        ]
      },
      {
        "id": "c",
        "label": "Just a scratch. Save the clean cloth.",
        "tone": "guarded",
        "bondDelta": {
          "Q": -1,
          "S": -1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "calm",
            "We've got worse halls past Sylvaine's door. Don't burn bandages on a face scrape."
          ],
          [
            "Q",
            "angry",
            "It's right under your eye, {H}! Let me clean it for ten seconds!"
          ],
          [
            "S",
            "tired",
            "Neglecting infection is false economy, {H}. Sit still."
          ]
        ]
      }
    ]
  },
  {
    "id": "hcp-z3-qsa-seal-01",
    "category": "camp",
    "trigger": "camp",
    "partySubset": "QSA",
    "campState": "hurt",
    "artId": null,
    "companion": "A",
    "minBond": 0,
    "minZone": 3,
    "maxZone": 3,
    "requiresRevealed": null,
    "requiresFlags": [
      "prog_seal"
    ],
    "opener": [
      [
        "A",
        "angry",
        "New to these bone halls, and a werewolf tears my boot strap clean off. Sprained my heel turning."
      ],
      [
        "Q",
        "tired",
        "Werewolves don't play fair, {A}. Even Sylvaine's regulars hate this stretch."
      ],
      [
        "S",
        "calm",
        "Sit and unlace the boot, {A}. Walking on an unsupported heel will cost us pace."
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "I've got spare cord to lace that boot, {A}.",
        "tone": "warm",
        "bondDelta": {
          "A": 2,
          "S": 1,
          "Q": 0
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "calm",
            "Pass the boot over. Waxed cord holds tighter than old leather anyway."
          ],
          [
            "A",
            "calm",
            "Good. Pull it tight around the ankle. Hate limping through a crypt."
          ],
          [
            "S",
            "calm",
            "Neat repair, {H}. Rest the heel until morning."
          ]
        ]
      },
      {
        "id": "b",
        "label": "Werewolves lunge fast. Brace before swinging.",
        "tone": "direct",
        "bondDelta": {
          "A": 0,
          "S": 1,
          "Q": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "thinking",
            "They feint left before jumping. Wait half a beat so they don't spin you."
          ],
          [
            "A",
            "tired",
            "Noted. Fast beasts, sloppy footing on loose tiles."
          ],
          [
            "Q",
            "happy",
            "Next wolf tries that trick, we'll be ready for it."
          ]
        ]
      },
      {
        "id": "c",
        "label": "Stop stomping into dark crypts half-braced.",
        "tone": "blunt",
        "bondDelta": {
          "A": -1,
          "S": 0,
          "Q": 0
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "tired",
            "Charging right past the lantern light left that heel sprained, {A}."
          ],
          [
            "A",
            "angry",
            "Someone has to break their rush, {H}. Don't lecture me on point work."
          ],
          [
            "S",
            "tired",
            "Fix the boot first. Tactics can wait for daylight."
          ]
        ]
      }
    ]
  },
  {
    "id": "hcp-z3-qsa-seal-02",
    "category": "camp",
    "trigger": "camp",
    "partySubset": "QSA",
    "campState": "hurt",
    "artId": null,
    "companion": "A",
    "minBond": 0,
    "minZone": 3,
    "maxZone": 3,
    "requiresRevealed": null,
    "requiresFlags": [
      "prog_seal"
    ],
    "opener": [
      [
        "Q",
        "tired",
        "Ow! A wraith's chill went straight through my sleeve and left my whole arm aching like winter."
      ],
      [
        "A",
        "calm",
        "Move closer to the coals, {Q}. Cold hits like that sit in the joints if you let them."
      ],
      [
        "S",
        "thinking",
        "Warm broth will restore circulation faster than rubbing the skin."
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "Sit right by the hearth, {Q}. Take my cloak.",
        "tone": "warm",
        "bondDelta": {
          "Q": 2,
          "A": 1,
          "S": 0
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "calm",
            "Bundle up until the shiver stops. Wraith cold lingers if you ignore it."
          ],
          [
            "Q",
            "happy",
            "Appreciate it, {H}. And thanks, {A}. Didn't expect fire advice from you."
          ],
          [
            "A",
            "tired",
            "Need both your arms working tomorrow. That's all."
          ]
        ]
      },
      {
        "id": "b",
        "label": "Keep tight formation when wraiths drift in.",
        "tone": "steady",
        "bondDelta": {
          "A": 1,
          "S": 1,
          "Q": 0
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "thinking",
            "Wraiths pick off whoever drifts outside the lantern ring. Stay shoulder to shoulder."
          ],
          [
            "A",
            "calm",
            "Solid rule. Nobody wanders off the light."
          ],
          [
            "S",
            "happy",
            "Disciplined formation counters undead chill every time."
          ]
        ]
      },
      {
        "id": "c",
        "label": "Shake it off. We've got ground to cover.",
        "tone": "blunt",
        "bondDelta": {
          "Q": -1,
          "A": 0,
          "S": -1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "tired",
            "Just cold air, {Q}. Eat up so we don't lose time tomorrow."
          ],
          [
            "Q",
            "sad",
            "Easy to say when your arm isn't frozen solid, {H}."
          ],
          [
            "A",
            "angry",
            "Give {Q} ten minutes by the fire. Frozen hands drop blades."
          ]
        ]
      }
    ]
  },
  {
    "id": "hcp-z3-qsa-crack-01",
    "category": "camp",
    "trigger": "camp",
    "partySubset": "QSA",
    "campState": "hurt",
    "artId": null,
    "companion": "A",
    "minBond": 0,
    "minZone": 3,
    "maxZone": 3,
    "requiresRevealed": null,
    "requiresFlags": [
      "prog_crack",
      "wall_36"
    ],
    "opener": [
      [
        "A",
        "sad",
        "Ribs took a hit from a bone crawler. Worse part is still thinking about that smoking fracture before camp."
      ],
      [
        "S",
        "sad",
        "Seeing the split stone weighs on everyone, {A}. Sit and loosen your belt so you can breathe."
      ],
      [
        "Q",
        "sad",
        "Mm-hm. Makes every bruise down here feel twice as heavy."
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "Rest your ribs, {A}. We're ending this.",
        "tone": "solemn",
        "bondDelta": {
          "A": 2,
          "S": 1,
          "Q": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "sad",
            "Dark smoke curled thin from the split, and we all saw it. Heal up tonight so we can finish the walk."
          ],
          [
            "A",
            "sad",
            "Yes. My crew paid for that split stone. I'm seeing the end of it."
          ],
          [
            "S",
            "thinking",
            "So preserve your breath for the deeper wing, {A}."
          ]
        ]
      },
      {
        "id": "b",
        "label": "Let {S} check for a clean break first.",
        "tone": "steady",
        "bondDelta": {
          "S": 1,
          "A": 1,
          "Q": 0
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "thinking",
            "Don't guess on ribs, {A}. Take a deep breath and tell us if it catches sharp."
          ],
          [
            "A",
            "tired",
            "Dull ache, no snap. Just bruised. I'll live."
          ],
          [
            "S",
            "calm",
            "Wise. Avoid heavy lifting until morning."
          ]
        ]
      },
      {
        "id": "c",
        "label": "Quit dwelling on the split and guard your flank.",
        "tone": "blunt",
        "bondDelta": {
          "A": -1,
          "Q": -1,
          "S": 0
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "tired",
            "Brooding over that fracture got your side tagged by a bone crawler, {A}."
          ],
          [
            "A",
            "angry",
            "Watch your tongue, {H}. That split stone isn't just an image."
          ],
          [
            "Q",
            "tired",
            "Enough, dial it back. Everyone's sore tonight."
          ]
        ]
      }
    ]
  },
  {
    "id": "hcp-z3-qsa-crack-02",
    "category": "camp",
    "trigger": "camp",
    "partySubset": "QSA",
    "campState": "hurt",
    "artId": null,
    "companion": "S",
    "minBond": 0,
    "minZone": 3,
    "maxZone": 3,
    "requiresRevealed": null,
    "requiresFlags": [
      "prog_crack"
    ],
    "opener": [
      [
        "S",
        "tired",
        "Harpy talons split my thumb open. My grip faltered right as that nameless dread came back to mind."
      ],
      [
        "A",
        "angry",
        "Whole crypt feels wrong, like it's holding its breath. Wrap the thumb before it ruins your hold."
      ],
      [
        "Q",
        "calm",
        "Here, {S}, clean strip of linen. Hold steady while I tie it."
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "Good catch, {Q}. Rest the hand, {S}.",
        "tone": "warm",
        "bondDelta": {
          "S": 2,
          "Q": 2,
          "A": 0
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "happy",
            "Clean wrap. Keep your thumb dry tonight and let us handle camp chores."
          ],
          [
            "S",
            "happy",
            "Kindly done. A tidy knot, {Q}, surprisingly enough."
          ],
          [
            "A",
            "calm",
            "Sure. Need everyone sharp past Sylvaine's door."
          ]
        ]
      },
      {
        "id": "b",
        "label": "Something deeper is still on my mind.",
        "tone": "curious",
        "bondDelta": {
          "S": 1,
          "A": 1,
          "Q": 0
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "thinking",
            "If this unease reaches this far up, whatever sits at the center still waits for us."
          ],
          [
            "S",
            "thinking",
            "Precisely my concern. Nothing in these halls offers comfort about what waits at the center."
          ],
          [
            "A",
            "angry",
            "All the more reason to move fast once we patch up."
          ]
        ]
      },
      {
        "id": "c",
        "label": "Keep your eyes on harpies, not the air.",
        "tone": "blunt",
        "bondDelta": {
          "A": 1,
          "S": -1,
          "Q": 0
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "tired",
            "Dwelling on dark thoughts mid-fight gets fingers cut, {S}."
          ],
          [
            "S",
            "tired",
            "An uncharitable summary, {H}, though not wholly inaccurate."
          ],
          [
            "A",
            "calm",
            "Eyes on blades first. Always."
          ]
        ]
      }
    ]
  },
  {
    "id": "hcp-z3-qsa-crack-03",
    "category": "camp",
    "trigger": "camp",
    "partySubset": "QSA",
    "campState": "hurt",
    "artId": null,
    "companion": "A",
    "minBond": 0,
    "minZone": 3,
    "maxZone": 3,
    "requiresRevealed": null,
    "requiresFlags": [
      "prog_crack"
    ],
    "opener": [
      [
        "H",
        "tired",
        "Twisted my shoulder hauling clear of a banshee pack. Whole arm's buzzing stiff."
      ],
      [
        "A",
        "tired",
        "Roll it slow, don't yank it. These halls feel meaner now, and nobody sleeps easy."
      ],
      [
        "Q",
        "sad",
        "Sit back, {H}. You've been taking the point hit all afternoon."
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "I'll take second row till it loosens.",
        "tone": "steady",
        "bondDelta": {
          "A": 2,
          "Q": 1,
          "S": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "calm",
            "{A} takes front while my shoulder settles. Smartest way to stay whole."
          ],
          [
            "A",
            "calm",
            "Gladly. Keep your heals ready behind me."
          ],
          [
            "S",
            "happy",
            "Sensible rotation. Pride never healed a strained joint."
          ]
        ]
      },
      {
        "id": "b",
        "label": "Warm wrap and sleep will fix it.",
        "tone": "open",
        "bondDelta": {
          "Q": 1,
          "A": 1,
          "S": 0
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "tired",
            "Nothing's torn. Just sore from bracing too many hits in a row."
          ],
          [
            "Q",
            "happy",
            "I'll heat a stone in the ashes and wrap it in cloth for your shoulder!"
          ],
          [
            "A",
            "calm",
            "Old trail trick. Works better than grumbling."
          ]
        ]
      },
      {
        "id": "c",
        "label": "I'm fine on point. Don't reshuffle.",
        "tone": "guarded",
        "bondDelta": {
          "A": -1,
          "S": -1,
          "Q": 0
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "calm",
            "Changing order mid-crypt causes mistakes. I can hold my spot."
          ],
          [
            "A",
            "angry",
            "Stubborn fool. One stiff arm opens a gap for a werewolf."
          ],
          [
            "S",
            "tired",
            "Listen to {A}, {H}. Rotate until your shoulder clears."
          ]
        ]
      }
    ]
  },
  {
    "id": "hcp-z4-qs-seal-01",
    "category": "camp",
    "trigger": "camp",
    "partySubset": "QS",
    "campState": "hurt",
    "artId": null,
    "companion": "S",
    "minBond": 0,
    "minZone": 4,
    "maxZone": 4,
    "requiresRevealed": null,
    "requiresFlags": [
      "prog_seal"
    ],
    "opener": [
      [
        "Q",
        "tired",
        "Shins are bruised black from dodging that minotaur rush. Stone floors down here don't forgive a stumble."
      ],
      [
        "S",
        "thinking",
        "Minotaurs telegraph their charge with two heavy stamps, {Q}. Rest your legs and keep them raised."
      ],
      [
        "H",
        "thinking",
        "Check the swelling before we bank the fire. We still have bronze cyclopses ahead."
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "Prop your boots up, {Q}. I'll wrap them.",
        "tone": "warm",
        "bondDelta": {
          "Q": 2,
          "S": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "calm",
            "Cold rag first, then a light wrap so the bruises don't stiffen overnight."
          ],
          [
            "Q",
            "happy",
            "Lifesaver, {H}. Feels way better already. Minotaur horns are no joke."
          ],
          [
            "S",
            "calm",
            "Good care. Tomorrow we brace the instant the hoof strikes twice."
          ]
        ]
      },
      {
        "id": "b",
        "label": "We hold steady and push toward Miso's inn.",
        "tone": "steady",
        "bondDelta": {
          "S": 1,
          "Q": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "thinking",
            "Miso's fire isn't far past these stone arches. Patch up and take it one room at a time."
          ],
          [
            "S",
            "happy",
            "Measured pacing. That is how we clear heavy wings intact."
          ],
          [
            "Q",
            "calm",
            "Maybe a snack between rooms. I can manage that."
          ]
        ]
      },
      {
        "id": "c",
        "label": "Guard on the second stamp instead of diving.",
        "tone": "blunt",
        "bondDelta": {
          "S": 1,
          "Q": -1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "tired",
            "Diving sideways on loose gravel got your shins scraped. Just plant and guard."
          ],
          [
            "Q",
            "angry",
            "Simple to say when two tons of horns aren't aiming right at your ribs!"
          ],
          [
            "S",
            "tired",
            "Both points hold merit. Rest tonight, adjust tomorrow."
          ]
        ]
      }
    ]
  },
  {
    "id": "hcp-z4-qs-seal-02",
    "category": "camp",
    "trigger": "camp",
    "partySubset": "QS",
    "campState": "hurt",
    "artId": null,
    "companion": "S",
    "minBond": 0,
    "minZone": 4,
    "maxZone": 4,
    "requiresRevealed": null,
    "requiresFlags": [
      "prog_seal"
    ],
    "opener": [
      [
        "S",
        "tired",
        "Manticore venom grazed my sleeve and left my wrist numb. The antidote held, though my arm feels leaden."
      ],
      [
        "Q",
        "scared",
        "Whoa, {S}, drink more water! Manticore stings are nasty even when you catch them fast."
      ],
      [
        "H",
        "calm",
        "Lie back and keep your arm still. Don't force your grip until the numbness lifts."
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "You caught the cure in time. Rest now.",
        "tone": "warm",
        "bondDelta": {
          "S": 2,
          "Q": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "happy",
            "Keeping antidotes ready saved us a real crisis. Sleep while it clears."
          ],
          [
            "S",
            "happy",
            "Preparation earns its keep, {H}. Thank you for watching the camp."
          ],
          [
            "Q",
            "calm",
            "I'll keep the kettle warm in case you get chills, {S}."
          ]
        ]
      },
      {
        "id": "b",
        "label": "How many antidotes do we have left?",
        "tone": "direct",
        "bondDelta": {
          "S": 1,
          "Q": 0
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "thinking",
            "Need to know our count before we run into another manticore or lamia."
          ],
          [
            "S",
            "thinking",
            "Three clean vials remaining. Sufficient if we reach Miso's counter soon."
          ],
          [
            "Q",
            "tired",
            "Three vials for a whole wing of venomous pests. Comforting."
          ]
        ]
      },
      {
        "id": "c",
        "label": "Stay further back from manticore tails.",
        "tone": "blunt",
        "bondDelta": {
          "S": -1,
          "Q": 0
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "tired",
            "Too close to its sweep range, {S}. Give those barbs room."
          ],
          [
            "S",
            "angry",
            "The corridor narrowed behind me, {H}. I did not stroll into it."
          ],
          [
            "Q",
            "tired",
            "Hey, nobody meant to get stung. Let the cure work."
          ]
        ]
      }
    ]
  },
  {
    "id": "hcp-z4-qs-seal-03",
    "category": "camp",
    "trigger": "camp",
    "partySubset": "QS",
    "campState": "hurt",
    "artId": null,
    "companion": "Q",
    "minBond": 0,
    "minZone": 4,
    "maxZone": 4,
    "requiresRevealed": null,
    "requiresFlags": [
      "prog_seal"
    ],
    "opener": [
      [
        "H",
        "tired",
        "Ember hellhound singed my palm right through the glove. Blisters are rising fast."
      ],
      [
        "Q",
        "shock",
        "Ouch, that looks awful, {H}! Pour cool water slow, don't pop the skin!"
      ],
      [
        "S",
        "calm",
        "Clean wet linen wrapped loose will protect the palm from ash and friction."
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "Good call. Pour it slow, {Q}.",
        "tone": "warm",
        "bondDelta": {
          "Q": 2,
          "S": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "tired",
            "Cool water takes the bite right out. Thanks for jumping on it fast."
          ],
          [
            "Q",
            "calm",
            "Got you, {H}. You've patched me up plenty of times."
          ],
          [
            "S",
            "calm",
            "Wrap it light so the skin breathes. Use your other hand tonight."
          ]
        ]
      },
      {
        "id": "b",
        "label": "Hellhounds telegraph their breath. Watch.",
        "tone": "steady",
        "bondDelta": {
          "S": 1,
          "Q": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "thinking",
            "Their throats glow orange a full second before fire hits. We step clear on the glow."
          ],
          [
            "S",
            "happy",
            "Sharp observation. We will call out the glow tomorrow."
          ],
          [
            "Q",
            "happy",
            "Glow means duck. Easy rule to remember."
          ]
        ]
      },
      {
        "id": "c",
        "label": "A blister won't stop my grip tomorrow.",
        "tone": "guarded",
        "bondDelta": {
          "Q": -1,
          "S": -1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "calm",
            "I'll swap gloves at dawn and keep pushing. No delays."
          ],
          [
            "S",
            "tired",
            "Tearing an unhealed burn open on a hilt is foolish, {H}."
          ],
          [
            "Q",
            "sad",
            "Let us handle the heavy gear tomorrow morning, please."
          ]
        ]
      }
    ]
  },
  {
    "id": "hcp-z4-qs-crack-01",
    "category": "camp",
    "trigger": "camp",
    "partySubset": "QS",
    "campState": "hurt",
    "artId": null,
    "companion": "S",
    "minBond": 0,
    "minZone": 4,
    "maxZone": 4,
    "requiresRevealed": null,
    "requiresFlags": [
      "prog_crack",
      "wall_50"
    ],
    "opener": [
      [
        "Q",
        "scared",
        "Ribs ache from that cyclops, and closing my eyes still shows those robes gone black, tendrils around them."
      ],
      [
        "S",
        "sad",
        "Those robes turning dark are unsettling, {Q}. Even hardened stone halls feel fragile beside it."
      ],
      [
        "H",
        "thinking",
        "Keep your eyes on the firelight tonight, {Q}. Breathe slow."
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "We're still standing. That counts for plenty.",
        "tone": "warm",
        "bondDelta": {
          "Q": 2,
          "S": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "calm",
            "That cyclops hit hard and didn't drop us. Rest your ribs and let the fear pass."
          ],
          [
            "Q",
            "tired",
            "...Okay. Warm fire, real friends. Beats lying awake seeing black robes."
          ],
          [
            "S",
            "tired",
            "Well grounded, {H}. Sleep while the hall is quiet."
          ]
        ]
      },
      {
        "id": "b",
        "label": "Those dark robes linger, {S}. Stay sharp.",
        "tone": "solemn",
        "bondDelta": {
          "S": 2,
          "Q": 0
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "thinking",
            "Those robes going dark stay with me. We don't rush anything near the core."
          ],
          [
            "S",
            "thinking",
            "Indeed. Remembering those dark robes keeps us careful on the way deeper."
          ],
          [
            "Q",
            "tired",
            "Zero reckless mistakes sounds like a wonderful plan."
          ]
        ]
      },
      {
        "id": "c",
        "label": "Save the dread for morning. Wrap your ribs.",
        "tone": "blunt",
        "bondDelta": {
          "Q": -1,
          "S": 0
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "tired",
            "Talking about dark robes at midnight won't heal a bruised chest, {Q}."
          ],
          [
            "Q",
            "sad",
            "Right. Zipping it. Wrapping the ribs."
          ],
          [
            "S",
            "tired",
            "A gentler word costs nothing when nerves are frayed, {H}."
          ]
        ]
      }
    ]
  },
  {
    "id": "hcp-z4-qs-crack-02",
    "category": "camp",
    "trigger": "camp",
    "partySubset": "QS",
    "campState": "hurt",
    "artId": null,
    "companion": "S",
    "minBond": 0,
    "minZone": 4,
    "maxZone": 4,
    "requiresRevealed": null,
    "requiresFlags": [
      "prog_crack",
      "wall_36"
    ],
    "opener": [
      [
        "S",
        "tired",
        "Gargoyle claws clipped my shoulder. My mind was still on that cracked stone, slowly smoking."
      ],
      [
        "Q",
        "sad",
        "You're shaking a tiny bit, {S}. Sit closer to the coals and let me check the bruise."
      ],
      [
        "H",
        "thinking",
        "Stone hides hit heavy. Roll your arm slow so we know nothing cracked."
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "Let {Q} wrap it. You've earned a rest.",
        "tone": "warm",
        "bondDelta": {
          "S": 2,
          "Q": 2
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "calm",
            "You've kept us mapped through this whole dark wing. Take a real breather tonight."
          ],
          [
            "S",
            "sad",
            "...You have my thanks, {H}. And thank you, {Q}, for the steady wrap."
          ],
          [
            "Q",
            "happy",
            "Anytime, {S}. Scholar care is part of the job."
          ]
        ]
      },
      {
        "id": "b",
        "label": "Use skills on gargoyles, not plain swings.",
        "tone": "steady",
        "bondDelta": {
          "S": 1,
          "Q": 0
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "thinking",
            "Plain blows bounce off stone hide and leave you open. Hit clean with skills and step back."
          ],
          [
            "S",
            "happy",
            "Accurate. I hesitated half a beat and paid for it."
          ],
          [
            "Q",
            "calm",
            "We'll cover your flank tomorrow, {S}."
          ]
        ]
      },
      {
        "id": "c",
        "label": "Stop reliving that fracture mid-fight.",
        "tone": "blunt",
        "bondDelta": {
          "S": -1,
          "Q": 0
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "tired",
            "Dwelling on old smoke mid-fight gets you hit by stone claws, {S}."
          ],
          [
            "S",
            "angry",
            "Do not mistake analysis for carelessness, {H}."
          ],
          [
            "Q",
            "tired",
            "Hold on, cool it, everyone. Wrap's done, get some sleep."
          ]
        ]
      }
    ]
  },
  {
    "id": "hcp-z4-qs-crack-03",
    "category": "camp",
    "trigger": "camp",
    "partySubset": "QS",
    "campState": "hurt",
    "artId": null,
    "companion": "S",
    "minBond": 0,
    "minZone": 4,
    "maxZone": 4,
    "requiresRevealed": null,
    "requiresFlags": [
      "prog_crack",
      "camp_sorrel_through_worse"
    ],
    "opener": [
      [
        "H",
        "tired",
        "Ogre warlord's club jarred my whole back. Knees barely want to hold me tonight."
      ],
      [
        "S",
        "sad",
        "You said I had come through worse. After these hits and these restless nights, I wonder what waits ahead."
      ],
      [
        "Q",
        "tired",
        "Settle down, everyone. Sit before anybody falls into the fire."
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "Still true, {S}. We're getting through this.",
        "tone": "solemn",
        "bondDelta": {
          "S": 2,
          "Q": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "calm",
            "My back's sore, not broken. We came through every hall behind us and we'll clear what's ahead."
          ],
          [
            "S",
            "happy",
            "Your resolve steadies the room when logic runs thin, {H}."
          ],
          [
            "Q",
            "happy",
            "Now lie flat on your cloak so your back actually heals!"
          ]
        ]
      },
      {
        "id": "b",
        "label": "Feels heavy tonight. Still not quitting.",
        "tone": "open",
        "bondDelta": {
          "S": 1,
          "Q": 2
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "sad",
            "Honestly? This dread in the deep halls made my stomach drop too. Still walking through."
          ],
          [
            "Q",
            "calm",
            "Hearing you admit it helps way more than pretending it's easy, {H}."
          ],
          [
            "S",
            "calm",
            "Honest courage outlasts bravado. Rest now."
          ]
        ]
      },
      {
        "id": "c",
        "label": "Doubting now gets us buried tomorrow.",
        "tone": "blunt",
        "bondDelta": {
          "S": -1,
          "Q": -1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "tired",
            "Save the heavy doubts, {S}. Patch up and sleep."
          ],
          [
            "S",
            "tired",
            "Understood. Silence it is."
          ],
          [
            "Q",
            "sad",
            "Come on, {H}, {S} was just checking on you."
          ]
        ]
      }
    ]
  },
  {
    "id": "hcp-z4-qs-crack-04",
    "category": "camp",
    "trigger": "camp",
    "partySubset": "QS",
    "campState": "hurt",
    "artId": null,
    "companion": "S",
    "minBond": 0,
    "minZone": 4,
    "maxZone": 4,
    "requiresRevealed": null,
    "requiresFlags": [
      "prog_crack"
    ],
    "opener": [
      [
        "Q",
        "tired",
        "Griffin talons scraped my arm raw, and this wing gets creepier every night."
      ],
      [
        "S",
        "sad",
        "Unease has followed us into these halls, {Q}. Sit, and let us see to the arm."
      ],
      [
        "H",
        "calm",
        "Water first, then a light wrap. Rest it tonight."
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "That scrape needs cleaning, {Q}.",
        "tone": "warm",
        "bondDelta": {
          "Q": 2,
          "S": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "calm",
            "There. The scrape is clean. Whatever waits deeper in, we face it rested."
          ],
          [
            "Q",
            "happy",
            "Much better, {H}. Thank you."
          ],
          [
            "S",
            "calm",
            "Neatly tended. Sleep while the fire holds."
          ]
        ]
      },
      {
        "id": "b",
        "label": "Does this wing feel wrong to you too, {S}?",
        "tone": "curious",
        "bondDelta": {
          "S": 2,
          "Q": 0
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "thinking",
            "Something about these halls sits wrong with me. Do you feel it too, {S}?"
          ],
          [
            "S",
            "thinking",
            "Indeed, {H}. I cannot name it yet, and that troubles me more."
          ],
          [
            "Q",
            "scared",
            "Perfect. Now I'm going to hear every little noise tonight."
          ]
        ]
      },
      {
        "id": "c",
        "label": "Keep your guard up and sleep.",
        "tone": "blunt",
        "bondDelta": {
          "Q": -1,
          "S": 0
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "tired",
            "Worrying won't close that scrape, {Q}. Rest now."
          ],
          [
            "Q",
            "sad",
            "Fine. But I'm sleeping with one eye open."
          ],
          [
            "S",
            "tired",
            "Prudent, {Q}. Good night."
          ]
        ]
      }
    ]
  },
  {
    "id": "hcp-z4-qsa-crack-01",
    "category": "camp",
    "trigger": "camp",
    "partySubset": "QSA",
    "campState": "hurt",
    "artId": null,
    "companion": "A",
    "minBond": 0,
    "minZone": 4,
    "maxZone": 4,
    "requiresRevealed": null,
    "requiresFlags": [
      "prog_crack",
      "wall_57"
    ],
    "opener": [
      [
        "A",
        "angry",
        "Minotaur clipped my jaw and I barely felt it. Still boiling over that smoke pouring past the dark robes."
      ],
      [
        "S",
        "thinking",
        "Holding rage through a bruised jaw will only tighten your neck, {A}. Rinse the blood and sit."
      ],
      [
        "Q",
        "sad",
        "Please, {A}, save some steam for whatever's past Miso's door."
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "Take cold water for the jaw, {A}.",
        "tone": "warm",
        "bondDelta": {
          "A": 2,
          "S": 1,
          "Q": 0
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "calm",
            "Cold cloth keeps the swelling down. You took that rush so the rest of us stayed upright."
          ],
          [
            "A",
            "tired",
            "My job. Still can't shake that smoke and those dark robes."
          ],
          [
            "S",
            "calm",
            "Rest tonight. Tomorrow we move with clear aim."
          ]
        ]
      },
      {
        "id": "b",
        "label": "Aim that anger at the monsters, not camp.",
        "tone": "steady",
        "bondDelta": {
          "A": 1,
          "S": 1,
          "Q": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "thinking",
            "Need you steady when bronze cyclopses swing, not burning out by the fire."
          ],
          [
            "A",
            "tired",
            "...Fair. Sitting down. Pass the canteen."
          ],
          [
            "Q",
            "calm",
            "Good call, {A}. Quiet night for once."
          ]
        ]
      },
      {
        "id": "c",
        "label": "Blind rage got your jaw clipped, {A}.",
        "tone": "blunt",
        "bondDelta": {
          "A": -1,
          "S": 1,
          "Q": 0
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "tired",
            "Early swing, and no brace on the minotaur's stamp."
          ],
          [
            "A",
            "angry",
            "I'm still standing, aren't I? Worry about your own guard."
          ],
          [
            "S",
            "tired",
            "Please, breathe. We cannot afford friction here."
          ]
        ]
      }
    ]
  },
  {
    "id": "hcp-z4-qsa-crack-02",
    "category": "camp",
    "trigger": "camp",
    "partySubset": "QSA",
    "campState": "hurt",
    "artId": null,
    "companion": "A",
    "minBond": 0,
    "minZone": 4,
    "maxZone": 4,
    "requiresRevealed": null,
    "requiresFlags": [
      "prog_crack"
    ],
    "opener": [
      [
        "Q",
        "tired",
        "Griffin dive knocked the wind out of me and scraped my elbow raw. Air down here feels heavier every step."
      ],
      [
        "A",
        "sad",
        "The quiet in this wing sits heavy on all of us. Sit still while {S} cleans the scrape."
      ],
      [
        "S",
        "calm",
        "Start with clean water, {Q}. No splintered rock inside the cut."
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "You kept your footing under a dive, {Q}.",
        "tone": "warm",
        "bondDelta": {
          "Q": 2,
          "A": 1,
          "S": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "happy",
            "Most folks drop flat when a griffin swoops. You rolled clear and stayed in the fight."
          ],
          [
            "Q",
            "happy",
            "Still hurts, though! Appreciate the pep talk, {H}."
          ],
          [
            "A",
            "calm",
            "Nice roll, {Q}. Rest the arm tonight."
          ]
        ]
      },
      {
        "id": "b",
        "label": "Call out griffin shadows before they drop.",
        "tone": "steady",
        "bondDelta": {
          "A": 1,
          "S": 1,
          "Q": 0
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "thinking",
            "Dark halls hide their wings until the last second. Watch the floor shadows and shout early."
          ],
          [
            "S",
            "happy",
            "Quite a practical adjustment. Shadows give a half-second warning."
          ],
          [
            "A",
            "calm",
            "Agreed. Shout it out and I'll meet the dive."
          ]
        ]
      },
      {
        "id": "c",
        "label": "Don't freeze up when the halls go quiet.",
        "tone": "blunt",
        "bondDelta": {
          "Q": -1,
          "A": 0,
          "S": 0
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "tired",
            "These halls feel wrong, {Q}. Keep your eyes on wings tomorrow."
          ],
          [
            "Q",
            "sad",
            "I wasn't freezing up, it came out of nowhere!"
          ],
          [
            "A",
            "tired",
            "Ease up, {H}. That griffin dove fast on all of us."
          ]
        ]
      }
    ]
  },
  {
    "id": "hcp-z4-qsa-crack-03",
    "category": "camp",
    "trigger": "camp",
    "partySubset": "QSA",
    "campState": "hurt",
    "artId": null,
    "companion": "A",
    "minBond": 0,
    "minZone": 4,
    "maxZone": 4,
    "requiresRevealed": null,
    "requiresFlags": [
      "prog_crack",
      "camp_brunn_fireside",
      "wall_42"
    ],
    "opener": [
      [
        "A",
        "tired",
        "Strained my calf bracing an ogre warlord. Sitting by the fire with you again feels quieter than last time."
      ],
      [
        "H",
        "tired",
        "Hard to feel quiet after seeing every figure thrown back through billowing smoke."
      ],
      [
        "S",
        "calm",
        "Stretch the calf gently, {A}. Cramping before Miso's door would slow every step."
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "Sit here a while. We've got your watch.",
        "tone": "warm",
        "bondDelta": {
          "A": 2,
          "S": 1,
          "Q": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "calm",
            "Against that warlord, you held the line. Rest your leg tonight, {A}."
          ],
          [
            "A",
            "calm",
            "...Hm. My crew used to push through cramps and pay for it. Won't repeat that."
          ],
          [
            "Q",
            "tired",
            "Smart move, {A}. Sleep easy."
          ]
        ]
      },
      {
        "id": "b",
        "label": "We settle what that smoke left soon.",
        "tone": "solemn",
        "bondDelta": {
          "A": 1,
          "S": 1,
          "Q": 0
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "sad",
            "One more push past Miso's inn and we face whatever guards the core."
          ],
          [
            "A",
            "calm",
            "Ready to stop brooding and finish the fight."
          ],
          [
            "S",
            "calm",
            "Rest well, then. We will need every ounce of strength."
          ]
        ]
      },
      {
        "id": "c",
        "label": "Drink more water if your calf's cramping.",
        "tone": "direct",
        "bondDelta": {
          "A": -1,
          "S": 0,
          "Q": 0
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "thinking",
            "Your canteen sat barely touched all afternoon, {A}. That's why muscles lock up."
          ],
          [
            "A",
            "angry",
            "Don't nag me over a canteen, {H}."
          ],
          [
            "Q",
            "tired",
            "Just drink a cup, {A}, nobody wants to carry you."
          ]
        ]
      }
    ]
  },
  {
    "id": "hcp-z5-qsa-dadnone-01",
    "category": "camp",
    "trigger": "camp",
    "partySubset": "QSA",
    "campState": "hurt",
    "artId": null,
    "companion": "A",
    "minBond": 0,
    "minZone": 5,
    "maxZone": 5,
    "requiresRevealed": false,
    "requiresFlags": [
      "dad_none"
    ],
    "opener": [
      [
        "H",
        "tired",
        "Chimera tail caught my forearm clean through the brace. Whole arm feels numb to the elbow."
      ],
      [
        "A",
        "calm",
        "Sit down and drop the pack. You've pushed straight past Miso's door without one complaint."
      ],
      [
        "Q",
        "sad",
        "Seriously, {H}, what keeps you walking through hits like that without flinching?"
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "Someone at home needs medicine. That's all.",
        "tone": "solemn",
        "bondDelta": {
          "A": 2,
          "Q": 2,
          "S": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "tired",
            "Back home, someone needs medicine and is counting on me bringing the gold. Everything else waits."
          ],
          [
            "A",
            "sad",
            "...Honest reason. Better reason than glory. Let me wrap that arm."
          ],
          [
            "Q",
            "calm",
            "Promise we'll get you home with full pockets, {H}."
          ]
        ]
      },
      {
        "id": "b",
        "label": "We're too close to the iron door to stop.",
        "tone": "steady",
        "bondDelta": {
          "A": 1,
          "S": 1,
          "Q": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "thinking",
            "Finish the center, walk back out, get home. Simple as that."
          ],
          [
            "S",
            "calm",
            "Clear focus. Keep the arm elevated while the numbness subsides."
          ],
          [
            "A",
            "calm",
            "Rest an hour and we move."
          ]
        ]
      },
      {
        "id": "c",
        "label": "None of your business, {Q}. Just wrap it.",
        "tone": "guarded",
        "bondDelta": {
          "Q": -1,
          "A": 0,
          "S": 0
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "tired",
            "Save the speeches for later. Help me tie the cloth and let's sleep."
          ],
          [
            "Q",
            "sad",
            "Okay, okay. Sorry for asking. Tying it gentle."
          ],
          [
            "A",
            "calm",
            "Everyone's allowed their own quiet. Rest, {H}."
          ]
        ]
      }
    ]
  },
  {
    "id": "hcp-z5-qsa-dadnone-02",
    "category": "camp",
    "trigger": "camp",
    "partySubset": "QSA",
    "campState": "hurt",
    "artId": null,
    "companion": "S",
    "minBond": 0,
    "minZone": 5,
    "maxZone": 5,
    "requiresRevealed": false,
    "requiresFlags": [
      "dad_none"
    ],
    "opener": [
      [
        "S",
        "tired",
        "Ash phoenix embers blistered my wrist and ruined my sleeve. These deep chambers leave zero margin for error."
      ],
      [
        "A",
        "angry",
        "Everything past the third lock hits like a hammer. Pour cool water over that burn, {S}."
      ],
      [
        "Q",
        "scared",
        "Are we sure we're ready for what waits behind that great iron door?"
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "Wrap the burn, {S}. We take it steady.",
        "tone": "warm",
        "bondDelta": {
          "S": 2,
          "Q": 1,
          "A": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "calm",
            "Cool water, loose linen, and no rushing that door until everyone can grip steel."
          ],
          [
            "S",
            "tired",
            "Much appreciated, {H}. Calm command keeps us whole down here."
          ],
          [
            "A",
            "calm",
            "Right. Patch up first, smash iron second."
          ]
        ]
      },
      {
        "id": "b",
        "label": "I have to walk back out. So we're ready.",
        "tone": "solemn",
        "bondDelta": {
          "A": 2,
          "Q": 1,
          "S": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "thinking",
            "Someone at home is waiting on me. Not leaving empty-handed, and not leaving anyone behind."
          ],
          [
            "Q",
            "happy",
            "We'll all walk out together. Deal, {H}."
          ],
          [
            "A",
            "calm",
            "That's the only answer I needed."
          ]
        ]
      },
      {
        "id": "c",
        "label": "Doubt won't open an iron door, {Q}.",
        "tone": "blunt",
        "bondDelta": {
          "Q": -1,
          "A": 1,
          "S": 0
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "tired",
            "Too far in to get cold feet at the finish line, {Q}."
          ],
          [
            "Q",
            "sad",
            "I'm not quitting, {H}. Just scared of flaming birds, okay?"
          ],
          [
            "S",
            "tired",
            "Quite a reasonable fear, {Q}. Rest while the ashes cool."
          ]
        ]
      }
    ]
  },
  {
    "id": "hcp-z5-qsa-dadnone-03",
    "category": "camp",
    "trigger": "camp",
    "partySubset": "QSA",
    "campState": "hurt",
    "artId": null,
    "companion": "A",
    "minBond": 0,
    "minZone": 5,
    "maxZone": 5,
    "requiresRevealed": false,
    "requiresFlags": [
      "dad_none"
    ],
    "opener": [
      [
        "A",
        "tired",
        "Wyvern tail bruised my ribs right through the mail. Breathing hurts, still better than stopping short."
      ],
      [
        "Q",
        "sad",
        "Everyone's patched together with spare cloth and stubbornness tonight."
      ],
      [
        "S",
        "calm",
        "Sleep well before the final hall, {A}. Even seasoned steel fails without upkeep."
      ]
    ],
    "choices": [
      {
        "id": "a",
        "label": "Take first sleep, {A}. I'll keep the lamp.",
        "tone": "warm",
        "bondDelta": {
          "A": 2,
          "S": 1,
          "Q": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "calm",
            "You've soaked half the wyvern hits down here. Sit back and let your ribs settle."
          ],
          [
            "A",
            "calm",
            "...Appreciate it, {H}. Wake me before we step toward that iron door."
          ],
          [
            "Q",
            "calm",
            "Let me stay up with you, {H}. Quiet company."
          ]
        ]
      },
      {
        "id": "b",
        "label": "One last fight, then we all go home.",
        "tone": "solemn",
        "bondDelta": {
          "A": 1,
          "Q": 2,
          "S": 1
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "tired",
            "Medicine money for home, clear roads above ground. One more push settles both."
          ],
          [
            "S",
            "happy",
            "Truly a worthy finish to a grueling march, {H}."
          ],
          [
            "Q",
            "happy",
            "Home sounds really, really good right about now."
          ]
        ]
      },
      {
        "id": "c",
        "label": "Watch the tail sweep next wyvern, {A}.",
        "tone": "blunt",
        "bondDelta": {
          "A": -1,
          "S": 0,
          "Q": 0
        },
        "setFlags": [],
        "reply": [
          [
            "H",
            "tired",
            "Wyverns whip low right after biting. Step back instead of leaning in."
          ],
          [
            "A",
            "angry",
            "Took the sweep so it wouldn't flatten {Q}. Keep your notes to yourself."
          ],
          [
            "Q",
            "sad",
            "Oh, hey, thanks {A}. Let's just rest, okay?"
          ]
        ]
      }
    ]
  }
];
const API={v:1,partySubsetMode:"at_least",nodes:NODES};
root.SA_DIALOGUE_TREE=API;if(typeof module!=="undefined"&&module.exports)module.exports=API;
})(typeof window!=="undefined"?window:globalThis);
