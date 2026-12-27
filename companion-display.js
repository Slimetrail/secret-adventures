/* Display-only identity adapter. Saved names, roles, source dialogue and race rules stay intact. */
(function(root){"use strict";
const defs=[{name:"Mira",role:"quirky",code:"Q",race:"cat"},{name:"Sorrel",role:"scholar",code:"S",race:"elf"},{name:"Brunn",role:"angry",code:"A",race:"dwarf"}];
const VALID_PC=new Set(["hero","mira","sorrel","brunn"]);
function context(ctx){if(ctx)return ctx;const s=root.SOTA;return (s&&s.rpg&&s.rpg.live?s.rpg.live():null)||{party:[]};}
function heroRace(ctx){ctx=context(ctx);return typeof ctx==="string"?ctx:(ctx.party||ctx)[0]?.race;}
// Read saved playerChar ("hero"|"mira"|"sorrel"|"brunn") or undefined for legacy saves.
// Uses SOTA.party.playerChar() when available (stubbed to undefined if not yet landed).
function readPlayerChar(ctx){
 if(ctx&&typeof ctx==="object"&&VALID_PC.has(ctx.playerChar))return ctx.playerChar;
 const s=root.SOTA,l=s&&s.rpg&&s.rpg.live?s.rpg.live():null;
 if(!ctx||ctx===l){
  if(s&&s.party&&typeof s.party.playerChar==="function"){const pc=s.party.playerChar();if(VALID_PC.has(pc))return pc;}
  if(l&&VALID_PC.has(l.playerChar))return l.playerChar;
 }
 return undefined;
}
function identity(c){return defs.find(d=>typeof c==="string"?[d.name,d.role,d.code].includes(c):c&&(c.role===d.role||c.companion&&c.name===d.name));}
function swapped(d,ctx){
 const pc=readPlayerChar(ctx);
 if(pc!==undefined)return (pc==="mira"&&d.name==="Mira")||(pc==="sorrel"&&d.name==="Sorrel")||(pc==="brunn"&&d.name==="Brunn");
 return d.name!=="Brunn"&&heroRace(ctx)===d.race;
}
function displayName(c,ctx){const d=identity(c);if(!d)return typeof c==="string"?c:c?.name||"";return swapped(d,ctx)?"Alden":d.name;}
function male(d,ctx){return d.name==="Brunn"||swapped(d,ctx);}
// vc6 legacy allow-list (ruling option b): kept for saves with no playerChar so legacy cat/elf saves match vc6 byte-for-byte.
const ALDEN_MIRA_LINES=new Set([
"She is right, {A}. Keep your grief where it belongs; this bargain is a different man's.",
"She is keeping her gear intact, {A}, which is more useful than your commentary.",
"She took that blow so it missed your flank, {A}, so leave her cheek alone.",
"Leave her alone, {A}. Your jaw has been clenched louder than her fingernails.",
"She took that blow so it missed your flank, {A}. Give her ten seconds.",
"The edge is split right where she sits, {A}. Your sleeve caught it first."]);
// Character-select v2 allow-list (flip-targets-t3186u-v2.md, 44 entries) + 6 death-ending player-pronoun lines = 50 exact post-fill keys.
// t:"p" = pronoun_flip (m = mira_alden, s = sorrel_alden); t:"a" = alden_in_mira_slot (r = replace_text); t:"g" = player_gender (f = female player).
const V2_RULES=new Map(Object.entries({
 "Acceptable! From her, that's basically a standing ovation.": {
  "t": "p",
  "s": "Acceptable! From him, that's basically a standing ovation."
 },
 "Wait, she's competitive? Oh no. Oh no.": {
  "t": "p",
  "s": "Wait, he's competitive? Oh no. Oh no."
 },
 "Sentiment aside, Mira, someone with influence stood beside him here.": {
  "t": "p",
  "m": "Sentiment aside, Alden, someone with influence stood beside him here."
 },
 "Nobody around to tell him no, Sorrel. That is always how bad ideas grow legs.": {
  "t": "p",
  "s": "Nobody around to tell him no, Alden. That is always how bad ideas grow legs."
 },
 "Or he's embarrassed, Sorrel. Kinda hurts seeing him stand all by himself like that.": {
  "t": "p",
  "s": "Or he's embarrassed, Alden. Kinda hurts seeing him stand all by himself like that."
 },
 "Whatever divided them, Mira, he pressed onward alone afterward.": {
  "t": "p",
  "m": "Whatever divided them, Alden, he pressed onward alone afterward."
 },
 "She is right. Keep your anger on the picture, Brunn.": {
  "t": "p",
  "m": "He is right. Keep your anger on the picture, Brunn."
 },
 "Leave Mira alone, Brunn. She is stating the plain fact: this quarrel has nothing to do with your party.": {
  "t": "p",
  "m": "Leave Alden alone, Brunn. He is stating the plain fact: this quarrel has nothing to do with your party."
 },
 "She is right, Brunn. Keep your grief where it belongs; this bargain is a different man's.": {
  "t": "p",
  "m": "He is right, Brunn. Keep your grief where it belongs; this bargain is a different man's."
 },
 "She always gets the good portions.": {
  "t": "p",
  "m": "He always gets the good portions."
 },
 "She is keeping her gear intact, Brunn, which is more useful than your commentary.": {
  "t": "p",
  "m": "He is keeping his gear intact, Brunn, which is more useful than your commentary."
 },
 "She took that blow so it missed your flank, Brunn, so leave her cheek alone.": {
  "t": "p",
  "m": "He took that blow so it missed your flank, Brunn, so leave his cheek alone."
 },
 "Leave her alone, Brunn. Your jaw has been clenched louder than her fingernails.": {
  "t": "p",
  "m": "Leave him alone, Brunn. Your jaw has been clenched louder than his fingernails."
 },
 "He bumped the bench, Brunn. Her arm was beside her plate.": {
  "t": "p",
  "m": "He bumped the bench, Brunn. His arm was beside his plate."
 },
 "A twisted belt snags a draw, Brunn. Let her square it.": {
  "t": "p",
  "m": "A twisted belt snags a draw, Brunn. Let him square it."
 },
 "She took that blow so it missed your flank, Brunn. Give her ten seconds.": {
  "t": "p",
  "m": "He took that blow so it missed your flank, Brunn. Give him ten seconds."
 },
 "The edge is split right where she sits, Brunn. Your sleeve caught it first.": {
  "t": "p",
  "m": "The edge is split right where he sits, Brunn. Your sleeve caught it first."
 },
 "Hear that? She's tucking us in. From her, that's practically a lullaby.": {
  "t": "p",
  "s": "Hear that? He's tucking us in. From him, that's practically a lullaby."
 },
 "She was down for less time than you think. Fear stretches the count. Even so, the next one should be shorter.": {
  "t": "p",
  "m": "He was down for less time than you think. Fear stretches the count. Even so, the next one should be shorter."
 },
 "She agreed with me. Out loud. Somebody mark the date.": {
  "t": "p",
  "s": "He agreed with me. Out loud. Somebody mark the date."
 },
 "Shorter, honest, and charming. She handles the honest part.": {
  "t": "p",
  "s": "Shorter, honest, and charming. He handles the honest part."
 },
 "She left the watch to chase a noise. Stupid. Next time it's a real one, and I'm not dragging her back.": {
  "t": "p",
  "m": "He left the watch to chase a noise. Stupid. Next time it's a real one, and I'm not dragging him back."
 },
 "She went toward it so it would not reach the camp. Still, next time wake someone first.": {
  "t": "p",
  "m": "He went toward it so it would not reach the camp. Still, next time wake someone first."
 },
 "She is correct. The tremor follows effort, not failure. It passes in a few minutes, which is about how long your temper should take, Brunn.": {
  "t": "p",
  "m": "He is correct. The tremor follows effort, not failure. It passes in a few minutes, which is about how long your temper should take, Brunn."
 },
 "mira makes light of things that still frighten me. she starts teasing, then seems to forget where she was going with it.\nit doesn't feel like she's trying to hurt me. i still worry she'll miss something dangerous.\ni hope i can keep up with her and keep us both safe.": {
  "t": "p",
  "m": "alden makes light of things that still frighten me. he starts teasing, then seems to forget where he was going with it.\nit doesn't feel like he's trying to hurt me. i still worry he'll miss something dangerous.\ni hope i can keep up with him and keep us both safe."
 },
 "sorrel gives me facts when i'm hoping for something comforting.\nshe doesn't make them sound any kinder than they are. i'm not sure what to say to her yet.\ni want to understand enough that i don't put her in danger by guessing.": {
  "t": "p",
  "s": "alden gives me facts when i'm hoping for something comforting.\nhe doesn't make them sound any kinder than they are. i'm not sure what to say to him yet.\ni want to understand enough that i don't put him in danger by guessing."
 },
 "brunn seems to carry everyone outside these halls into camp with him. stopping this matters to him more than getting any rest.\nhis sarcasm hurts. when he picks at mira, he means it, and she pushes back.\nthere are four of us now, but it feels heavier, not easier. i worry about what all of us are taking farther in.": {
  "t": "p",
  "m": "brunn seems to carry everyone outside these halls into camp with him. stopping this matters to him more than getting any rest.\nhis sarcasm hurts. when he picks at alden, he means it, and he pushes back.\nthere are four of us now, but it feels heavier, not easier. i worry about what all of us are taking farther in."
 },
 "brunn's grief for the people he lost is here at camp too. i don't know what i could say that would help.\nit hasn't made his words gentle. he picks at mira as if he wants to hurt her, and she won't just take it.\nthere are four of us now. i feel the weight of keeping us alive more than before.": {
  "t": "p",
  "m": "brunn's grief for the people he lost is here at camp too. i don't know what i could say that would help.\nit hasn't made his words gentle. he picks at alden as if he wants to hurt him, and he won't just take it.\nthere are four of us now. i feel the weight of keeping us alive more than before."
 },
 "i'm getting used to mira starting one thought and wandering into another.\nshe still finds things to tease me about when i'm worrying. sometimes i have to ask what she meant.\ni'm learning when she's only playing. i still have trouble leaving my worries alone.": {
  "t": "p",
  "m": "i'm getting used to alden starting one thought and wandering into another.\nhe still finds things to tease me about when i'm worrying. sometimes i have to ask what he meant.\ni'm learning when he's only playing. i still have trouble leaving my worries alone."
 },
 "i'm getting used to the quiet after sorrel answers me. usually she's already said everything she thinks i need to know.\ni keep wanting to ask if she's sure. she gives me the facts again, no warmer the second time.\ni'm trying to listen properly the first time.": {
  "t": "p",
  "s": "i'm getting used to the quiet after alden answers me. usually he's already said everything he thinks i need to know.\ni keep wanting to ask if he's sure. he gives me the facts again, no warmer the second time.\ni'm trying to listen properly the first time."
 },
 "i can hear the bite coming in brunn's voice now. it isn't a joke just because he says it with sarcasm.\nhe keeps picking at mira, and she keeps defending herself. i worry about how much of that she has to put up with.\nbeing used to it doesn't make it easy to sit beside.": {
  "t": "p",
  "m": "i can hear the bite coming in brunn's voice now. it isn't a joke just because he says it with sarcasm.\nhe keeps picking at alden, and he keeps defending himself. i worry about how much of that he has to put up with.\nbeing used to it doesn't make it easy to sit beside."
 },
 "i've started looking forward to mira's teasing. even when she loses her own point halfway through, i'm glad she's here.\nit doesn't make the danger smaller. sometimes it gives me a moment when danger isn't the only thing i can think about.\ni care about her. i want her to get out of here still herself.": {
  "t": "p",
  "m": "i've started looking forward to alden's teasing. even when he loses his own point halfway through, i'm glad he's here.\nit doesn't make the danger smaller. sometimes it gives me a moment when danger isn't the only thing i can think about.\ni care about him. i want him to get out of here still himself."
 },
 "i'm glad sorrel doesn't tell me something comforting just because i want it.\nshe's still cold about it. but i've come to value knowing which things we can count on, and which we can't.\ni'd like her to get the answers she wants. i want her alive to have them.": {
  "t": "p",
  "s": "i'm glad alden doesn't tell me something comforting just because i want it.\nhe's still cold about it. but i've come to value knowing which things we can count on, and which we can't.\ni'd like him to get the answers he wants. i want him alive to have them."
 },
 "i've come to care whether brunn makes it through this, not just whether he can help us through a fight.\nhe still wants someone to pay. his sarcasm still cuts, and caring about him doesn't make what he says to mira right.\ni want him to have a life beyond the next thing he can hit. i don't know if he wants that yet.": {
  "t": "p",
  "m": "i've come to care whether brunn makes it through this, not just whether he can help us through a fight.\nhe still wants someone to pay. his sarcasm still cuts, and caring about him doesn't make what he says to alden right.\ni want him to have a life beyond the next thing he can hit. i don't know if he wants that yet."
 },
 "these three feel more like a family to me than dad ever did. i'm worried about writing that down.\nmira still wanders off into her own thoughts. sorrel is cold, and brunn can be cruel. being together hasn't made us easy people to sit with.\nbut i feel part of us. i still worry about dad at home. both things are true.": {
  "t": "p",
  "m": "these three feel more like a family to me than dad ever did. i'm worried about writing that down.\nalden still wanders off into his own thoughts. sorrel is cold, and brunn can be cruel. being together hasn't made us easy people to sit with.\nbut i feel part of us. i still worry about dad at home. both things are true.",
  "s": "these three feel more like a family to me than dad ever did. i'm worried about writing that down.\nmira still wanders off into her own thoughts. alden is cold, and brunn can be cruel. being together hasn't made us easy people to sit with.\nbut i feel part of us. i still worry about dad at home. both things are true."
 },
 "My aunt taught me to yell. She said a loud girl never gets lost in a crowd.": {
  "t": "a",
  "r": "My aunt taught me to yell. She said a loud kid never gets lost in a crowd."
 },
 "Won't hurt it either! Let a girl enjoy free entertainment.": {
  "t": "a",
  "r": "Won't hurt it either! Let me enjoy free entertainment."
 },
 "Too late, it's already snagged my good stocking. I'm gonna miss this pair!": {
  "t": "a",
  "r": "Too late, it's already snagged my good sock. I'm gonna miss this pair!"
 },
 "My braid's half undone. Started that fight tidy, ended up looking like a bush.": {
  "t": "a",
  "r": "My hair's half undone. Started that fight tidy, ended up looking like a bush."
 },
 "No. I came all this way to save him, and he's the one who broke all of it. Am I even a hero? Or just a son running after a ghost?": {
  "t": "g",
  "f": "No. I came all this way to save him, and he's the one who broke all of it. Am I even a hero? Or just a daughter running after a ghost?"
 },
 "No. I thought rescuing him was my whole purpose. He broke everything attempting to cure his wife; that's why he used the ritual. Am I a hero at all, or a son still running after a ghost?": {
  "t": "g",
  "f": "No. I thought rescuing him was my whole purpose. He broke everything attempting to cure his wife; that's why he used the ritual. Am I a hero at all, or a daughter still running after a ghost?"
 },
 "And I came to rescue him. He broke everything; I followed. I can't tell whether that leaves a hero here, or only a son chasing a ghost.": {
  "t": "g",
  "f": "And I came to rescue him. He broke everything; I followed. I can't tell whether that leaves a hero here, or only a daughter chasing a ghost."
 },
 "I'm not clearing it. Only now do I see why he attempted the rite: he wanted his wife to survive her illness. The man I hoped to rescue caused this ruin. Does that leave a hero here, or just a son who can't stop following a ghost?": {
  "t": "g",
  "f": "I'm not clearing it. Only now do I see why he attempted the rite: he wanted his wife to survive her illness. The man I hoped to rescue caused this ruin. Does that leave a hero here, or just a daughter who can't stop following a ghost?"
 },
 "I can't clear it. I came for my father and found the man who broke everything. Calling myself a hero feels hollow. Maybe I'm just his son chasing a ghost.": {
  "t": "g",
  "f": "I can't clear it. I came for my father and found the man who broke everything. Calling myself a hero feels hollow. Maybe I'm just his daughter chasing a ghost."
 },
 "He is not getting up. Whether the crystal held is beyond what I can read. Too much of what leaked here was never closed off where we could see it.": {
  "t": "g",
  "f": "She is not getting up. Whether the crystal held is beyond what I can read. Too much of what leaked here was never closed off where we could see it."
 },
 "So we followed it all this way and never even got to the end of it? That's not fair. Not to him.": {
  "t": "g",
  "f": "So we followed it all this way and never even got to the end of it? That's not fair. Not to her."
 },
 "It already killed my people. Now it's killed him too. Same leak, same half-done job — I have no idea if any of that was worth it.": {
  "t": "g",
  "f": "It already killed my people. Now it's killed her too. Same leak, same half-done job — I have no idea if any of that was worth it."
 },
 "I lost my whole team to that thing. He's gone the same way. Nobody ever finished it, and I can't tell you whether it amounted to anything.": {
  "t": "g",
  "f": "I lost my whole team to that thing. She's gone the same way. Nobody ever finished it, and I can't tell you whether it amounted to anything."
 },
 "First my team, now him. Both of them spent on something nobody got to close. Tell me that counted.": {
  "t": "g",
  "f": "First my team, now her. Both of them spent on something nobody got to close. Tell me that counted."
 },
 "I can't. I'm sorry, Brunn. For them, and for him.": {
  "t": "g",
  "f": "I can't. I'm sorry, Brunn. For them, and for her."
 }
}));
function legacyRewrite(text,ctx){
 const aldenLine=displayName("Mira",ctx)==="Alden"&&(ALDEN_MIRA_LINES.has(text)||ALDEN_MIRA_LINES.has(text.replace(/\bBrunn\b/g,"{A}")));
 return text.replace(/[^.!?\n]+[.!?]?/g,s=>{const named=defs.filter(d=>new RegExp("\\b"+d.name+"\\b","i").test(s)||(displayName(d.name,ctx)==="Alden"&&/\bAlden\b/i.test(s)));
 if(named.length===1&&(displayName(named[0].name,ctx)!==named[0].name||aldenLine)&&!/\b(Dad|father|mother|hero|man|woman|boy|girl)\b/i.test(s)){
 const isMale=male(named[0],ctx);
 s=s.replace(/\b(herself|himself|hers|his|she|he|her|him)\b/gi,(p,_capture,offset,whole)=>{const low=p.toLowerCase(),rest=whole.slice(offset+p.length),next=(rest.match(/^\s+([a-z]+)/i)||[])[1];
 const possess=!!next&&!/^(is|was|were|are|has|had|will|would|can|could|did|does|and|or|but|to|for|with|at|in|on|from|before|after|than|too|again)$/i.test(next);
 let out=isMale?({she:"he",her:possess?"his":"him",hers:"his",herself:"himself"}[low]||low):({he:"she",him:"her",his:possess?"her":"hers",himself:"herself"}[low]||low);
 return p[0]===p[0].toUpperCase()?out[0].toUpperCase()+out.slice(1):out;});}
 return s.replace(/\b(Mira|Sorrel|Brunn)\b/g,n=>displayName(n,ctx));});
}
function swapNames(text,ctx,ci){
 if(ci)return text.replace(/\b(Mira|Sorrel|Brunn)\b/gi,n=>{const dn=displayName(n[0].toUpperCase()+n.slice(1).toLowerCase(),ctx);return n===n.toLowerCase()?dn.toLowerCase():dn;});
 return text.replace(/\b(Mira|Sorrel|Brunn)\b/g,n=>displayName(n,ctx));
}
/* EGL-63 fix 5: speaker label on the player's own lines. When the pick is Mira, Sorrel or Brunn and the player's name is the default "Hero" (or empty),
   the label shows that character's name. A typed custom name is kept. A Hero pick and legacy saves (no playerChar) are unchanged. Display only; saved names are not touched. */
const PLAYER_LABEL={mira:"Mira",sorrel:"Sorrel",brunn:"Brunn"};
function speakerLabel(c,ctx){const base=displayName(c,ctx);const k=context(ctx),p=k&&typeof k==="object"?(k.party||k)[0]:null;
 if(!c||typeof c!=="object"||!p||c!==p)return base;
 const s=root.SOTA,pc=s&&s.party&&typeof s.party.effectivePlayerChar==="function"?s.party.effectivePlayerChar():readPlayerChar(k);
 const nm=PLAYER_LABEL[pc];if(!nm)return base;
 const cur=String(p.name==null?"":p.name).trim();return (cur===""||cur==="Hero")?nm:base;}
function playerName(ctx){ctx=context(ctx);return typeof ctx==="string"?"Hero":(ctx.party||ctx)[0]?.name||"Hero";}
function resolve(text,ctx,lineKey){
 if(typeof text!=="string")return text;
 const c=context(ctx),pc=readPlayerChar(c);
 const isJournal=!!(lineKey&&((typeof lineKey==="object"&&lineKey.journal)||(typeof lineKey==="string"&&/^(J|VJ)-/.test(lineKey))));
 let out;
 if(pc===undefined){
  if(isJournal)return text; // legacy saves: the journal shows the stored text unchanged, as live does
  out=legacyRewrite(text,c);
 }else{
  const rule=V2_RULES.get(text);
  if(rule){
   if(rule.t==="p")out=(pc==="mira"?rule.m:pc==="sorrel"?rule.s:null)||text;
   else if(rule.t==="a")out=pc==="mira"?rule.r:text;
   else if(rule.t==="g")out=(pc==="mira"||pc==="sorrel")?rule.f:text;
   else out=text;
  }else{
   out=swapNames(text,c,isJournal);
  }
 }
 return out.replace(/\{H\}|\bHero\b/g,()=>playerName(c));
}
const api={displayName,speakerLabel,resolve,rewrite:resolve,playerChar:readPlayerChar};root.CompanionDisplay=api;if(typeof module!=="undefined")module.exports=api;
})(typeof window!=="undefined"?window:globalThis);
