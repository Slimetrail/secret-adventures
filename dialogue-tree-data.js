/* DATA: Secret Adventures branching dialogue decision tree (Jeremy t3078u / t3082u, Door M-717447 / M-717451). */
/* 64 branching nodes: 21 camp (18 hurt/happy/concerned + 3 callback) + 28 wall-art discovery + 15 personal bonding (12 ladder + 3 callback). */
/* Spec: specs/sa-dialogue-tree-spec.md & specs/sa-bonding-craft-audit.md. Moods strictly within SA_PORTRAITS.MOODS (9 moods); Brunn never happy/laugh. */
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
        "thinking",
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
            "thinking",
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
        "scared",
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
            "angry",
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
        "thinking",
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
            "thinking",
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
            "thinking",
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
            "thinking",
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
            "thinking",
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
        "thinking",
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
            "thinking",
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
        "thinking",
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
            "thinking",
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
            "thinking",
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
            "thinking",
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
  }
];
const API={v:1,partySubsetMode:"at_least",nodes:NODES};
root.SA_DIALOGUE_TREE=API;if(typeof module!=="undefined"&&module.exports)module.exports=API;
})(typeof window!=="undefined"?window:globalThis);
