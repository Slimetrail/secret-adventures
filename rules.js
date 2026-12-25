/* Secret of the Adventure - Stage 4 rules: races, classes, stats, skills, levels, items, monsters, fights. Pure logic, no screen, no network.
   Works in the browser (window.RPG) and in node (module.exports) so tests can run it directly. */
(function(root){
"use strict";
const CAP=50,START_POINTS=10,LEVEL_POINTS=4;
// cost to raise a stat by 1 from its current value
function cost(v){return v<=5?1:v<=10?2:v<=15?3:4;}
function spendCost(from,to){let c=0;for(let v=from;v<to;v++)c+=cost(v);return c;}
const CLASSES={
 warrior:{name:"Warrior",main:"str",magic:false,weapons:["sword","axe","mace"],armor:3},
 rogue:{name:"Rogue",main:"sta",magic:false,weapons:["dagger","sword"],armor:2},
 archer:{name:"Archer",main:"sta",magic:false,weapons:["bow","dagger"],armor:2},
 mage:{name:"Mage",main:"man",magic:true,weapons:["staff","dagger"],armor:1},
 /* WO-SA-CS-CLASS-LOCK (t3199s9814): Knight and Berserker split from warrior. Same main stat, weapons and armour as warrior. */
 knight:{name:"Knight",main:"str",magic:false,weapons:["sword","axe","mace"],armor:3},
 berserker:{name:"Berserker",main:"str",magic:false,weapons:["sword","axe","mace"],armor:3}};
/* BALANCE.md (31b0aa63) section 1: multipliers on the finished warrior value. Classes without an entry use x1. */
const CLASS_MOD={knight:{atk:0.85,hp:1.30,def:1.40},berserker:{atk:1.10,hp:0.75,def:0.60}};
function classMod(c,k){const m=c&&CLASS_MOD[c.cls];return m?m[k]:1;}
/* Knight and Berserker use the warrior gear lists (BALANCE.md 1.3). */
function gearCls(cls){return cls==="knight"||cls==="berserker"?"warrior":cls;}
const NEW_GAME_CLASSES=["knight","rogue","mage","berserker"];/* archer and warrior are hidden legacy classes */
// armor: 1 light, 2 medium, 3 heavy. base stats: str strength, sta stamina, con constitution (t2360u), man mana
const RACES={
 human:{name:"Human",classes:["warrior","rogue","archer","mage"],armor:3,anyWeapon:true,base:{str:5,sta:5,con:5,man:5},carry:1},
 elf:{name:"Elf",classes:["mage","archer","rogue","warrior"],armor:2,anyWeapon:false,base:{str:5,sta:5,con:5,man:8},carry:1},
 dwarf:{name:"Dwarf",classes:["warrior","rogue","archer"],armor:3,anyWeapon:true,base:{str:9,sta:7,con:7,man:1},carry:1.6},
 cat:{name:"Cat person",classes:["mage","rogue","warrior"],armor:1,anyWeapon:false,base:{str:2,sta:9,con:9,man:5},carry:0.6}};
function allowed(race,cls){if(cls==="knight"||cls==="berserker")cls="warrior";/* class lock: race lists stay as they are, so no race list offers the new classes or archer changes */return !!(RACES[race]&&CLASSES[cls]&&RACES[race].classes.includes(cls));}
function armorCap(c){return RACES[c.race].armor;} // armor limits come from race only, as in the design sheet
// skills: k = attack kind (phys / magic / heal / guard), p = power, mp = cost (rank 1), lv = unlock level (t3335u), hide = makes the user hidden (rogue)
// t3335u item 1: 16 per class (64 total). The id is stable and is also the skill-icon id (rank icons <id>, <id>2, <id>3).
const SKILLS={
 warrior:[{id:"cleave",n:"Cleave",k:"phys",p:1.6,mp:3,all:1,lv:1},{id:"bash",n:"Shield Bash",k:"phys",p:1.4,mp:2,lv:1,fx:"stagger"},{id:"rally",n:"Rally",k:"guard",p:1,mp:3,lv:1},{id:"rage",n:"Berserk Blow",k:"phys",p:2.4,mp:6,lv:6},{id:"quake",n:"Ground Slam",k:"phys",p:1.9,mp:8,all:1,lv:9},{id:"titan",n:"Titan Strike",k:"phys",p:3.4,mp:11,lv:12},{id:"sunder",n:"Sunder",k:"phys",p:2.6,mp:8,lv:15,fx:"break"},{id:"whirl",n:"Whirlwind",k:"phys",p:2,mp:9,all:1,lv:18},{id:"bulwark",n:"Bulwark",k:"guard",p:1,mp:5,lv:21,fx:"bulwark"},{id:"crush",n:"Skull Crusher",k:"phys",p:3.5,mp:10,lv:24,fx:"stagger"},{id:"earth",n:"Earthsplitter",k:"phys",p:2.4,mp:12,all:1,lv:27,fx:"break"},{id:"lion",n:"Lion Strike",k:"phys",p:3.6,mp:12,lv:30,fx:"drain"},{id:"steelstorm",n:"Storm of Steel",k:"phys",p:2.8,mp:13,all:1,lv:33,fx:"multi",hits:2},{id:"colossus",n:"Colossus Blow",k:"phys",p:4,mp:13,lv:36,fx:"pierce"},{id:"warlord",n:"Warlord's Wrath",k:"phys",p:3.2,mp:15,all:1,lv:39,fx:"fortify"},{id:"worldbreaker",n:"Worldbreaker",k:"phys",p:4.8,mp:16,lv:45,fx:"execute",fx2:"break"},
  /* WO-SA-SKILLS-42-48-50 (approved t3251u): L42 shared; L48/L50 class-gated variants (for). L50 capstones are granted free, never picked. */
  {id:"ironrend",n:"Ironrend",k:"phys",p:3.6,mp:14,lv:42,fx:"break"},{id:"oathguard",n:"Oathguard",k:"guard",p:1,mp:8,lv:48,fx:"ward",for:"knight"},{id:"bloodtoll",n:"Blood Price",k:"phys",p:3.4,mp:14,lv:48,fx:"drain",for:"berserker"},{id:"lastbastion",n:"Last Bastion",k:"guard",p:1,mp:12,lv:50,fx:"bulwark",for:"knight",cap:1},{id:"ruinousend",n:"Ruinous End",k:"phys",p:4.2,mp:18,lv:50,fx:"execute",fx2:"drain",for:"berserker",cap:1}],
 rogue:[{id:"stab",n:"Backstab",k:"phys",p:1.8,mp:3,lv:1},{id:"poison",n:"Poison Edge",k:"phys",p:1.5,mp:2,lv:1,fx:"poison"},{id:"smoke",n:"Smoke Veil",k:"guard",p:1,mp:3,lv:1,hide:1},{id:"flurry",n:"Blade Flurry",k:"phys",p:1.3,mp:5,all:1,lv:6},{id:"shadow",n:"Shadow Step",k:"phys",p:2.6,mp:7,lv:9},{id:"assassin",n:"Final Cut",k:"phys",p:3.4,mp:10,lv:12},{id:"gouge",n:"Gouge",k:"phys",p:2.6,mp:7,lv:15},{id:"fan",n:"Fan of Knives",k:"phys",p:1.9,mp:8,all:1,lv:18},{id:"vanish",n:"Vanish",k:"guard",p:1,mp:5,lv:21,hide:1,fx:"vanish"},{id:"venomfang",n:"Venom Fang",k:"phys",p:3,mp:9,lv:24,fx:"poison"},{id:"nightblades",n:"Night Blades",k:"phys",p:2.3,mp:10,all:1,lv:27,fx:"poison"},{id:"heartseeker",n:"Heartseeker",k:"phys",p:3.6,mp:11,lv:30,fx:"crit"},{id:"shadowdance",n:"Shadow Dance",k:"phys",p:2.7,mp:12,all:1,lv:33,fx:"siphon"},{id:"deathmark",n:"Death Mark",k:"phys",p:4,mp:12,lv:36,fx:"execute"},{id:"eclipse",n:"Eclipse Cut",k:"phys",p:3.2,mp:14,all:1,lv:39,fx:"stagger"},{id:"nightfall",n:"Nightfall",k:"phys",p:4.8,mp:16,lv:45,fx:"pierce"},
  {id:"venommark",n:"Venom Mark",k:"phys",p:3.4,mp:13,lv:42,fx:"poison"},{id:"fangfinish",n:"Fang Finish",k:"phys",p:3.6,mp:14,lv:48,fx:"crit"},{id:"nightsend",n:"Night's End",k:"phys",p:4.2,mp:17,lv:50,fx:"execute",cap:1}],
 archer:[{id:"aimed",n:"Aimed Shot",k:"phys",p:1.8,mp:3,lv:1},{id:"volley",n:"Volley",k:"phys",p:1.2,mp:4,all:1,lv:1},{id:"pin",n:"Pinning Arrow",k:"phys",p:1.5,mp:3,lv:1,fx:"stagger"},{id:"hawk",n:"Hawk Eye",k:"phys",p:2.4,mp:6,lv:6},{id:"rain",n:"Arrow Rain",k:"phys",p:1.8,mp:8,all:1,lv:9},{id:"star",n:"Star Arrow",k:"phys",p:3.4,mp:10,lv:12},{id:"piercing",n:"Piercing Shot",k:"phys",p:2.6,mp:7,lv:15,fx:"break"},{id:"scatter",n:"Scatter Shot",k:"phys",p:1.9,mp:8,all:1,lv:18},{id:"eagle",n:"Eagle Stance",k:"guard",p:1,mp:5,lv:21,fx:"eagle"},{id:"longshot",n:"Longshot",k:"phys",p:3.5,mp:9,lv:24,fx:"pierce"},{id:"thorns",n:"Thorn Rain",k:"phys",p:2.3,mp:10,all:1,lv:27,fx:"poison"},{id:"huntmark",n:"Hunter's Mark",k:"phys",p:3.6,mp:11,lv:30,fx:"break",fx2:"eagle"},{id:"tempest",n:"Arrow Tempest",k:"phys",p:2.7,mp:12,all:1,lv:33,fx:"multi",hits:3},{id:"sunshot",n:"Sun Arrow",k:"phys",p:4,mp:12,lv:36,fx:"crit"},{id:"meteor",n:"Meteor Volley",k:"phys",p:3.2,mp:14,all:1,lv:39,fx:"stagger"},{id:"comet",n:"Comet Arrow",k:"phys",p:4.8,mp:16,lv:45,fx:"execute"}],
 mage:[{id:"bolt",n:"Arcane Bolt",k:"magic",p:1.8,mp:3,lv:1},{id:"frost",n:"Frost Shard",k:"magic",p:1.6,mp:3,lv:1,fx:"stagger"},{id:"mend",n:"Mend",k:"heal",p:1.6,mp:4,lv:1},{id:"storm",n:"Void Storm",k:"magic",p:1.4,mp:6,all:1,lv:6},{id:"nova",n:"Star Nova",k:"magic",p:2.8,mp:8,lv:9},{id:"rift",n:"Crystal Rift",k:"magic",p:2.2,mp:10,all:1,lv:12},{id:"flame",n:"Flame Lance",k:"magic",p:2.9,mp:7,lv:15},{id:"renew",n:"Renewal",k:"heal",p:2.4,mp:8,lv:18},{id:"chain",n:"Chain Lightning",k:"magic",p:2,mp:9,all:1,lv:21},{id:"ward",n:"Arcane Ward",k:"guard",p:1,mp:6,lv:24,fx:"ward"},{id:"fallstar",n:"Falling Star",k:"magic",p:3.2,mp:10,lv:27,fx:"break"},{id:"blizzard",n:"Blizzard",k:"magic",p:2.5,mp:11,all:1,lv:30,fx:"stagger"},{id:"greatmend",n:"Great Mend",k:"heal",p:3.4,mp:13,lv:33,fx:"splash"},{id:"sunfire",n:"Sunfire",k:"magic",p:4,mp:12,lv:36,fx:"crit"},{id:"maelstrom",n:"Maelstrom",k:"magic",p:3.2,mp:15,all:1,lv:39,fx:"siphon"},{id:"starfall",n:"Starfall",k:"magic",p:4.8,mp:16,lv:45,fx:"pierce"},
  {id:"runebrand",n:"Runebrand",k:"magic",p:3.4,mp:13,lv:42,fx:"break"},{id:"sanctuary",n:"Sanctuary",k:"guard",p:1,mp:9,lv:48,fx:"ward"},{id:"starseal",n:"Star Seal",k:"magic",p:4.2,mp:17,lv:50,fx:"pierce",fx2:"execute",cap:1}]};
SKILLS.knight=SKILLS.warrior;SKILLS.berserker=SKILLS.warrior;/* data-ready for the later class-lock order: a knight/berserker cls shares the warrior list, gated by "for" */
function skillSlots(level){return 1+Math.floor(Math.min(level,CAP)/3);} // one at start, one more every 3 levels (kept for old sims; picks below are the game rule)
/* t3335u item 1: skills to level 50.
   - A pick every 3 levels (L3, 6, ..., 48) plus L50 = 17 picks. pk = picks taken (new skill or upgrade); pending = picksReached(lvl) - pk.
     An old save has no pk: it counts as skills.length-1 (each learned skill after the start one was a pick), so an L30 save with 6 skills has 5 to take.
   - ranks[id] = 1..3. Rank r costs mp+floor(mp*0.05*(r-1)) MP (rankMp below; the old ceil(mp*(1+0.4*(r-1))) curve is gone) and has power p*(1+0.2*(r-1)).
   - active = the fight loadout, at most 5 per member (Jeremy t3335u: "5 skills for each party member"). No active list = the first 5 learned. */
const LOADOUT=5,MAX_RANK=3;
function picksReached(level){const l=Math.min(level|0,CAP);return Math.floor(Math.min(l,48)/3)+(l>=50?1:0);}
function picksTaken(c){return c.pk!=null?c.pk:(c.skills||[]).length-1;}/* -1 for an empty list: the start skill is free (old sims build a list from empty) */
function picksPending(c){return Math.max(0,picksReached(c.lvl)-picksTaken(c));}
/* WO-SA-SKILLS-42-48-50: which warrior variant a member uses. cls "knight"/"berserker" (later class-lock order) win; otherwise Brunn is the
   Berserker, and the Hero and every legacy warrior (a warrior companion who is neither Hero nor Brunn) use the Knight versions (approved t3251u). */
/* WO-SA-CS-CLASS-LOCK: the real class hook. Returns the member's locked class.
   cls knight/berserker win. Other non-warrior classes return as they are (rogue, mage, legacy archer).
   A warrior: the Brunn companion is the Berserker; the player (party[0], not a companion) is the chosen character, read only
   through Storage's API SOTA.party.effectivePlayerChar() (guarded; "hero" when the API is missing, e.g. node): "brunn" -> berserker,
   otherwise knight. Any other warrior companion is a legacy warrior and keeps the Knight skill versions (approved t3251u). */
function effPlayerChar(){try{const g=typeof SOTA!=="undefined"?SOTA:null,f=g&&((g.party&&g.party.effectivePlayerChar)||(g.rpg&&g.rpg.effectivePlayerChar));const v=typeof f==="function"?f():null;return v==="mira"||v==="sorrel"||v==="brunn"?v:"hero";}catch(e){return "hero";}}
function classFor(c){if(!c)return "warrior";if(c.cls==="knight"||c.cls==="berserker")return c.cls;if(c.cls!=="warrior")return c.cls;
 if(c.companion)return c.name==="Brunn"&&effPlayerChar()!=="brunn"?"berserker":"knight";
 return effPlayerChar()==="brunn"?"berserker":"knight";}
function skillListOf(c){const L=c&&SKILLS[c.cls];return Array.isArray(L)?L:[];}/* unknown cls: empty list, never a crash */
function skillAllowed(c,s){return !!s&&(!s.for||s.for===classFor(c));}
function skillDef(c,id){const s=skillListOf(c).find(x=>x.id===id)||null;return skillAllowed(c,s)?s:null;}
/* L50 capstone: granted free at L50 (approved t3251u), no pick spent. Idempotent. pk is fixed from the old count first, so an old save
   without pk never counts the free capstone as a spent pick. */
function grantCapstone(c){if(!c||!Array.isArray(c.skills)||!(c.lvl>=50))return c;const s=skillListOf(c).find(x=>x.cap&&skillAllowed(c,x));if(!s||c.skills.includes(s.id))return c;
 if(c.pk==null)c.pk=Math.max(0,c.skills.length-1);c.skills.push(s.id);if(c.ranks&&typeof c.ranks==="object")c.ranks[s.id]=1;autoSlot(c,s.id);return c;}
function skillRank(c,id){const r=c.ranks&&c.ranks[id];return r>=1&&r<=MAX_RANK?r|0:1;}
function rankMp(s,r){return s.mp+Math.floor(s.mp*0.05*((r||1)-1)+1e-9);}
function rankPow(s,r){return s.p*(1+0.2*((r||1)-1));}
function skillMp(c,s){return rankMp(s,skillRank(c,s.id));}
/* t3335u phase 3 (Eve): "strongest 5". A skill's strength = power x rank (rankPow: p x (1+0.2(rank-1))) for damage skills and heals;
   guard skills (Rally, Smoke Veil, Bulwark, Vanish, Eagle Stance, Arcane Ward) have no power and count 0. Loadout: the best heal first if the
   member knows one (only mages do), then damage skills strongest first (ties: learned first), then other heals, then guards.
   t3335u phase 4 (Eve):
   - all-target damage skills (all:1) score power x rank x AOE_TARGETS, the real average foe count per fight: encounter() rolls 1-3 foes
     (mean 2.0); rooms measure 1.99 and hallways 2.07 game-wide (zone 1 hallway packs 2.32), so 2.0. Heals with all:1 are not weighted.
   - a rogue's hide skills (Smoke Veil, Vanish: hide:1) score HIDE_VALUE x her best single-target damage score. A hidden rogue lands her next
     hit as a sure x2.0 critical (HIDE_MUL), so the hide turn adds about (2.0 - 1) = one more best hit. Her strongest 5 always keep her best
     hide skill (highest rank, then lower MP, then learned first), like a mage keeps her best heal. Other guards still count 0. */
const CLEARLY_BETTER=1.25,AOE_TARGETS=2.0,HIDE_VALUE=1.0;
function isHide(c,s){return !!(s&&s.k==="guard"&&s.hide&&c&&c.cls==="rogue");}
function bestSingle(c){let b=0;(c.skills||[]).forEach(id=>{const s=skillDef(c,id);if(s&&/^(phys|magic)$/.test(s.k)&&!s.all)b=Math.max(b,rankPow(s,skillRank(c,id)));});return b;}
function skillScore(c,id){const s=skillDef(c,id);if(!s)return 0;if(s.k==="guard")return isHide(c,s)?HIDE_VALUE*bestSingle(c):0;const p=rankPow(s,skillRank(c,id));return /^(phys|magic)$/.test(s.k)&&s.all?p*AOE_TARGETS:p;}
function bestHide(c,ids){return ids.filter(id=>isHide(c,skillDef(c,id))).map((id,i)=>[id,i]).sort((x,y)=>skillRank(c,y[0])-skillRank(c,x[0])||skillMp(c,skillDef(c,x[0]))-skillMp(c,skillDef(c,y[0]))||x[1]-y[1]).map(x=>x[0])[0]||null;}
function strongest5(c){const sk=(c.skills||[]).filter((id,i,a)=>skillDef(c,id)&&a.indexOf(id)===i),by=k=>sk.filter(id=>skillDef(c,id).k===k||(k==="dmg"&&/^(phys|magic)$/.test(skillDef(c,id).k)));
 const ord=a=>a.map((id,i)=>[id,i]).sort((x,y)=>skillScore(c,y[0])-skillScore(c,x[0])||x[1]-y[1]).map(x=>x[0]);
 const heals=ord(by("heal")),hd=bestHide(c,sk),out=heals.slice(0,1).concat(hd?[hd]:[],ord(by("dmg")),heals.slice(1),by("guard").filter(id=>id!==hd));return keepSignature(c,out.slice(0,LOADOUT),ord(by("dmg")));}
/* BALANCE.md 1 signature skills: Knight keeps Shield Bash (bash) in the active 5 when known; Berserker keeps Berserk Blow (rage) from L6.
   Only real knight/berserker members (legacy warriors are unchanged). If the 5 are full, the signature replaces the weakest damage skill. */
const SIGNATURE={knight:"bash",berserker:"rage"};
function keepSignature(c,five,dmgOrder){const sig=c&&SIGNATURE[c.cls];if(!sig||!(c.skills||[]).includes(sig)||!skillDef(c,sig)||five.includes(sig))return five;
 if(five.length<LOADOUT)return five.concat([sig]);const weak=(dmgOrder||[]).filter(id=>five.includes(id)&&id!==sig).pop();if(!weak)return five;
 return five.map(id=>id===weak?sig:id);}
function activeOf(c){const sk=c.skills||[];if(Array.isArray(c.active)){const a=[];c.active.forEach(id=>{if(sk.includes(id)&&skillDef(c,id)&&!a.includes(id)&&a.length<LOADOUT)a.push(id);});return a;}return strongest5(c);}
/* a newly learned skill: joins the active 5 while there is room; when full, a damage skill replaces the weakest active damage skill and a heal
   the weakest active heal, only when it is clearly better (strength >= 1.25x). Guards only fill room. Returns {in, out} or null.
   t3335u phase 4: a rogue's hide skill always gets in when she has no hide skill active (it replaces her weakest active damage skill);
   with one already active it replaces it only when clearly better (Smoke Veil and Vanish score the same, so the first one stays). */
function autoSlot(c,id){if(!Array.isArray(c.active)||c.active.includes(id))return null;const s=skillDef(c,id);if(!s)return null;
 if(c.active.length<LOADOUT){c.active.push(id);return {in:id,out:null};}
 if(isHide(c,s)){const cur=c.active.find(x=>isHide(c,skillDef(c,x)));if(cur){if(skillScore(c,id)<CLEARLY_BETTER*skillScore(c,cur)||skillScore(c,id)<=skillScore(c,cur))return null;c.active[c.active.indexOf(cur)]=id;return {in:id,out:cur};}
  const dm=c.active.filter(x=>{const d=skillDef(c,x);return d&&/^(phys|magic)$/.test(d.k);});if(!dm.length)return null;const w=dm.slice().sort((a,b)=>skillScore(c,a)-skillScore(c,b))[0];c.active[c.active.indexOf(w)]=id;return {in:id,out:w};}
 if(s.k==="guard")return null;
 const same=c.active.filter(x=>{const d=skillDef(c,x);return d&&(s.k==="heal"?d.k==="heal":/^(phys|magic)$/.test(d.k));});if(!same.length)return null;
 const weak=same.slice().sort((a,b)=>skillScore(c,a)-skillScore(c,b))[0];if(skillScore(c,id)<CLEARLY_BETTER*skillScore(c,weak))return null;
 c.active[c.active.indexOf(weak)]=id;return {in:id,out:weak};}
// old saves (load and restore): keep every learned id, rank 1 where missing, active = the strongest 5 (once, slotv 1), pk from the learned count
function migrateSkills(c){if(!c||!Array.isArray(c.skills))return c;const seen=[];c.skills.forEach(id=>{if(!seen.includes(id))seen.push(id);});/* nothing learned is deleted (duplicates only) */c.skills=seen;
 if(!c.ranks||typeof c.ranks!=="object")c.ranks={};c.skills.forEach(id=>{const r=c.ranks[id];if(skillDef(c,id)&&!(r>=1&&r<=MAX_RANK))c.ranks[id]=1;});Object.keys(c.ranks).forEach(id=>{if(!c.skills.includes(id))delete c.ranks[id];});
 if(c.slotv!==1){c.active=strongest5(c);c.slotv=1;}else c.active=activeOf(c);if(!c.active.length&&c.skills.length)c.active=[c.skills[0]];if(c.pk==null)c.pk=Math.max(0,c.skills.length-1);grantCapstone(c);return c;}
function seedOf(c,seed){let h=(seed>>>0)^0x9e3779b9;const k=c.name+"|"+c.cls+"|"+picksTaken(c);for(let i=0;i<k.length;i++)h=Math.imul(h^k.charCodeAt(i),16777619)>>>0;return h>>>0;}
function shuffle(a,r){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
/* 3 cards: 1 upgrade + 2 new. Upgrade = a learned skill below rank 3, from the active 5 first, then the rest (seeded, so reopening shows the same cards).
   New = unlocked skills not learned, lowest unlock level first, ties seeded. Fill: fewer than 2 new -> extra upgrades of other skills;
   nothing to upgrade -> extra new; fewer than 3 options -> what exists; none -> [] (no pick offered, nothing lost). */
function pickOptions(c,seed){if(picksPending(c)<=0)return [];const r=rng(seedOf(c,seed)),act=activeOf(c);
 const ups=shuffle(act.filter(id=>skillRank(c,id)<MAX_RANK),r).concat(shuffle(c.skills.filter(id=>!act.includes(id)&&skillRank(c,id)<MAX_RANK),r));
 const lvls=[...new Set(skillListOf(c).filter(s=>s.lv<=c.lvl&&!s.cap&&skillAllowed(c,s)&&!c.skills.includes(s.id)).map(s=>s.lv))].sort((a,b)=>a-b);
 const news=[].concat(...lvls.map(l=>shuffle(skillListOf(c).filter(s=>s.lv===l&&!s.cap&&skillAllowed(c,s)&&!c.skills.includes(s.id)).map(s=>s.id),r)));
 const out=[],u=ups.slice(),n=news.slice();
 if(u.length)out.push({kind:"up",id:u.shift()});else if(n.length)out.push({kind:"new",id:n.shift()});
 while(out.length<3&&(n.length||u.length)){if(n.length&&out.filter(o=>o.kind==="new").length<2+(ups.length?0:1))out.push({kind:"new",id:n.shift()});else if(u.length)out.push({kind:"up",id:u.shift()});else out.push({kind:"new",id:n.shift()});}
 return out.map(o=>{const s=skillDef(c,o.id),to=o.kind==="up"?skillRank(c,o.id)+1:1;return {kind:o.kind,id:o.id,n:s.n,k:s.k,rank:to,mp:rankMp(s,to),p:+rankPow(s,to).toFixed(3),all:!!s.all,lv:s.lv};});}
// take one card: spends a pick. A new skill is auto-slotted (autoSlot); returns {slot:{in,out}} when the active 5 changed, else true.
function takePick(c,opt,seed){if(!opt||picksPending(c)<=0)return false;const ok=pickOptions(c,seed).some(o=>o.kind===opt.kind&&o.id===opt.id);if(!ok)return false;
 migrateSkills(c);let sl=null;if(opt.kind==="up"){c.ranks[opt.id]=Math.min(MAX_RANK,skillRank(c,opt.id)+1);}else{c.skills.push(opt.id);c.ranks[opt.id]=1;sl=autoSlot(c,opt.id);}c.pk=picksTaken(c)+1;return sl?{slot:sl}:true;}
// loadout: put id in (swapping out `out` when 5 are in use) or take it out (at least 1 stays)
function setActive(c,id,on,out){migrateSkills(c);if(!c.skills.includes(id))return false;const a=c.active;
 if(on){if(a.includes(id))return true;if(a.length<LOADOUT){a.push(id);return true;}const k=a.indexOf(out);if(k<0)return false;a[k]=id;return true;}
 const k=a.indexOf(id);if(k<0||a.length<=1)return false;a.splice(k,1);return true;}
// Jeremy t2358u/t2361u: 4 stat points every level, 46 at level 10 (was 10 every other level)
function pointsEarned(level){return START_POINTS+LEVEL_POINTS*(Math.min(level,CAP)-1);}
// t2358u old saves: a character who spent more than the new total keeps every stat; spent is clamped to the total so
// unspent points are 0 (never negative) and the next level-up gives its 4 points as normal.
function clampPoints(c){migrateStats(c);if(c&&c.stats&&c.spent>pointsEarned(c.lvl))c.spent=pointsEarned(c.lvl);return c?pointsEarned(c.lvl)-c.spent:0;}
// Jeremy t2358u: slower zone 1 pace, about 3, 5 and 7 fights per level and ~45 fights to level 10 (was 1.8L^2+9L)
function xpNeed(level){return level>=CAP?Infinity:Math.round(3.8*level*level+18*level+38);}/* v114 (t2942u): was 5L^2+25L+30; -24.2% total XP Lv 1->50 */
function newChar(name,race,cls,alloc,skill){
 if(!allowed(race,cls))throw new Error("race/class not allowed");
 const b=RACES[race].base,s={str:b.str,sta:b.sta,con:b.con,man:b.man};let spent=0;
 for(const k of["str","sta","con","man"]){const add=(alloc&&alloc[k])|0;if(add<0)throw new Error("bad points");spent+=spendCost(s[k],s[k]+add);s[k]+=add;}
 if(spent>START_POINTS)throw new Error("too many points");
 if(!SKILLS[cls].slice(0,3).some(x=>x.id===skill))throw new Error("bad starting skill");
 if(race==="dwarf"&&s.man>RACES.dwarf.base.man)throw new Error("dwarves have no magic");
 const c={name:String(name||"Hero").slice(0,14),race,cls,lvl:1,xp:0,stats:s,spent,skills:[skill],equip:{weapon:null,offhand:null,helmet:null,chest:null,gloves:null,boots:null,acc1:null,acc2:null},bag:[]};
 c.hp=maxHp(c,1);c.mp=maxMp(c);return c;}
function raise(c,k){const v=c.stats[k],p=cost(v);if(c.race==="dwarf"&&k==="man")return false;if(pointsEarned(c.lvl)-c.spent<p)return false;c.stats[k]++;c.spent+=p;return true;}
// t2615u: take back one point added in this session; min is the stat value when the session began (never below that).
function lower(c,k,min){const v=c.stats[k];if(v<=min)return false;if(c.race==="dwarf"&&k==="man")return false;const p=cost(v-1);c.stats[k]--;c.spent-=p;if(c.spent<0)c.spent=0;return true;}
function gearSum(c,key){let t=0;for(const s in c.equip){const id=c.equip[s],it=id&&ITEMS[id];if(it&&it[key])t+=it[key];const u=c.upg&&c.upg[s];if(u&&u.rank>0){if(u.stat===key&&u.bonus)t+=u.bonus;else if(u.bonus==null&&typeof window!=="undefined"&&window.ECON&&window.ECON.rankBonus)t+=window.ECON.rankBonus(id,u.rank,key);}}return t;}
function countSp(c,sp){if(!c||!c.upg||!c.equip)return 0;let n=0;for(const s in c.equip){if(c.equip[s]&&c.upg[s]&&c.upg[s].sp===sp)n++;}return n;}
function countArmorSp(c,sp){if(!c||!c.upg||!c.equip)return 0;let n=0;for(const s of ["chest","offhand","helmet"]){if(c.equip[s]&&c.upg[s]&&c.upg[s].sp===sp)n++;}return n;}
// t2360u: CON (constitution) now drives HP and defense; STA is the rogue/archer attack stat and gives them crits.
// Old saves have no CON: they get CON = their old STA for free, so max HP and defense stay the same.
function migrateStats(c){if(c&&c.stats&&c.stats.con==null)c.stats.con=c.stats.sta;return c;}
function conOf(c){return c.stats.con!=null?c.stats.con:c.stats.sta;}
const CRIT_MUL=1.75,HIDE_MUL=2.0;/* t3335u: a hidden rogue (Smoke Veil) lands her next hit as a sure critical at x2.0 */
function critChance(c){return CLASSES[c.cls].main==="sta"?Math.min(0.30,0.03+0.01*c.stats.sta):0;}
/* t3335u phase 3 (brief item 5, plan G6): class stat combos. Both stats of the pair must be "high": H(L)=5+0.35*L. Strength k=0 below H,
   0.5 at H, 1.0 at 1.5*H (straight line between). The effect is scaled by the difficulty (DIFF.combo): Story (Easy) x1.5, Normal x1, Hard x0.5.
   Values at k=1 on Normal: warrior +10 pts crit chance (x1.75); archer +12% physical damage; rogue +15% physical damage (her hide crit
   is unchanged); mage +12% magic damage and +8 pts spell crit chance at x1.5. Never reaches the Golem's plain-Attack chip (iron skin). */
const COMBO={warrior:{pair:["str","sta"],crit:0.10},archer:{pair:["sta","str"],dmg:0.12},rogue:{pair:["sta","str"],dmg:0.15},mage:{pair:["man","sta"],mdmg:0.12,mcrit:0.08}},MCRIT_MUL=1.5;
COMBO.knight=COMBO.warrior;COMBO.berserker=COMBO.warrior;/* class lock: same STR+STA combo as warrior */
function comboH(l){return 5+0.35*l;}
function comboK(c){const d=c&&COMBO[c.cls];if(!d||!c.stats)return 0;const m=Math.min(c.stats[d.pair[0]]||0,c.stats[d.pair[1]]||0),h=comboH(c.lvl||1);return m<h?0:Math.min(1,0.5+0.5*(m-h)/(0.5*h));}
function comboOf(c,diff){const d=c&&COMBO[c.cls],f=(DIFF[diff]||(diff&&diff.combo!=null?diff:DIFF.normal)).combo,k=comboK(c)*f;return {k:comboK(c),f,crit:(d&&d.crit||0)*k,dmg:(d&&d.dmg||0)*k,mdmg:(d&&d.mdmg||0)*k,mcrit:(d&&d.mcrit||0)*k};}
function maxHp(c,hpMul){const v=Math.round((24+4*conOf(c)+3*c.stats.str+7*c.lvl+gearSum(c,"hp"))*(hpMul||1));return CLASS_MOD[c.cls]?Math.round(v*CLASS_MOD[c.cls].hp):v;}
function maxMp(c){return c.race==="dwarf"&&!CLASSES[c.cls].magic?6+2*c.stats.sta+c.lvl:8+2*c.stats.man+2*c.lvl;}
function buffOf(c,k){const b=c.buff;return b&&(b.meal||b.f>0)&&b[k]?b[k]/100:0;}/* t2778u: a meal buff has no fight count */
// t2345u: weapon poison from a failed camp craft adds weapon damage for a few fights (c.poison={f,b}); no poison = no change
function poisonOf(c){const p=c.poison;return p&&p.f>0&&p.b>0?p.b:0;}
function power(c){const m=CLASSES[c.cls].main,s0=c.stats,bs=buffOf(c,"sta"),s={str:s0.str,sta:s0.sta*(1+bs),man:s0.man};return (1+buffOf(c,"str")+poisonOf(c))*((m==="str"?2.2*s.str:m==="sta"?2.2*s.sta+0.5*s.str:0.8*s.str+0.6*s.sta)+c.lvl*1.5+gearSum(c,"atk")+4)*classMod(c,"atk");}
function magicPower(c){return 2.6*c.stats.man+c.lvl*1.8+gearSum(c,"mag")+4;}
function defense(c){return (gearSum(c,"def")+conOf(c)*0.6+c.lvl*0.8)*classMod(c,"def");}
function carryLimit(c){return Math.round((12+3*c.stats.str)*RACES[c.race].carry);}
function bagWeight(c){const np=c.bag.filter(id=>ITEMS[id]&&ITEMS[id].slot==="part"&&!ITEMS[id].rare).length,bulk=window.ECON?window.ECON.partBulk(np):0;return c.bag.reduce((t,id)=>t+((ITEMS[id]&&ITEMS[id].w)||0),0)+bulk;}
function canCarry(c,id){return bagWeight({bag:c.bag.concat([id])})<=carryLimit(c);}
function gainXp(c,n,hpMul){const gained=[];if(c.lvl>=CAP)return gained;c.xp+=n;
 while(c.lvl<CAP&&c.xp>=xpNeed(c.lvl)){c.xp-=xpNeed(c.lvl);c.lvl++;gained.push(c.lvl);}
 if(c.lvl>=CAP)c.xp=0;
 // Jeremy t2343u: a level-up refills health and mana to the new maximum (also t2341u: max MP growing no longer looks like a drain).
 if(gained.length){c.hp=maxHp(c,hpMul);c.mp=maxMp(c);}if(c.lvl>=50)grantCapstone(c);return gained;}
// t2350u: one place for what a usable item does. heal/mp = share of max, buff = {str,sta,f}. An item with none of these
// (the shop Mana potion) refills MP fully, exactly as before. Returns the HP healed amount (before the cap) for the fight log.
function useEffect(who,it,hpMul){const mh=maxHp(who,hpMul),mm=maxMp(who);let h=0;
 if(it.heal){h=Math.round(mh*it.heal);who.hp=Math.min(mh,who.hp+h);}
 if(it.mp)who.mp=Math.min(mm,who.mp+Math.round(mm*it.mp));
 if(it.buff)who.buff={str:it.buff.str||0,sta:it.buff.sta||0,f:it.buff.f||1,n:it.n};
 if(!it.heal&&!it.mp&&!it.buff)who.mp=mm;return h;}
function learn(c,id){/* t3335u: needs a pending pick and the unlock level (same count as the old skillSlots rule below L50) */if(picksPending(c)<=0)return false;const s=skillDef(c,id);if(!s||s.cap||c.skills.includes(id)||s.lv>c.lvl)return false;const pk=picksTaken(c);c.skills.push(id);c.pk=pk+1;if(c.ranks)c.ranks[id]=1;autoSlot(c,id);return true;}
// items: slot, w weight (kg), a armor class 1-3, t weapon type, stats; junk has v value; potions use
const ITEMS={
 potion:{n:"Healing potion",slot:"use",w:0/* t2734u: potions weigh nothing (was 0.5) */,heal:0.45,v:8},ether:{n:"Mana potion",slot:"use",w:0/* t2734u (was 0.5) */,mana:0.5,mp:0.5,v:10},salts:{n:"Smelling salts",slot:"use",w:0.2,revive:0.25,battle:true,v:12}/* t2398u/t2399u: in battle only, 25% max HP */,
 sword:{n:"Iron sword",slot:"weapon",t:"sword",w:4,atk:6},axe:{n:"Hand axe",slot:"weapon",t:"axe",w:5,atk:7},mace:{n:"Mace",slot:"weapon",t:"mace",w:5,atk:6},
 dagger:{n:"Dagger",slot:"weapon",t:"dagger",w:1,atk:4},bow:{n:"Short bow",slot:"weapon",t:"bow",w:2,atk:5},staff:{n:"Oak staff",slot:"weapon",t:"staff",w:2,atk:2,mag:5},
 buckler:{n:"Buckler",slot:"offhand",a:2,w:3,def:2},towershield:{n:"Tower shield",slot:"offhand",a:3,w:8,def:5},tome:{n:"Rune tome",slot:"offhand",a:1,w:1,mag:3},
 cap:{n:"Cloth hood",slot:"helmet",a:1,w:0.5,def:1},helm:{n:"Steel helm",slot:"helmet",a:3,w:3,def:3},
 robe:{n:"Silk robe",slot:"chest",a:1,w:1,def:1,mag:2},leather:{n:"Leather vest",slot:"chest",a:2,w:4,def:3},plate:{n:"Plate armor",slot:"chest",a:3,w:12,def:7},
 wraps:{n:"Cloth wraps",slot:"gloves",a:1,w:0.3,def:1},gauntlets:{n:"Gauntlets",slot:"gloves",a:3,w:2,def:2},
 sandals:{n:"Soft boots",slot:"boots",a:1,w:0.5,def:1},greaves:{n:"Iron boots",slot:"boots",a:3,w:3,def:2},
 ring:{n:"Moon ring",slot:"acc",w:0.1,mag:2,hp:5},amulet:{n:"Ember amulet",slot:"acc",w:0.2,atk:2,hp:5},
 j_tooth:{n:"Old tooth",slot:"junk",w:0.2,v:2},j_bone:{n:"Cracked bone",slot:"junk",w:0.5,v:3},j_scale:{n:"Dull scale",slot:"junk",w:0.3,v:6},j_horn:{n:"Chipped horn",slot:"junk",w:1,v:10},j_gem:{n:"Cloudy gem",slot:"junk",w:0.1,v:18}};
// Legacy relic items stay readable in older saves. New chests use the named zone lists below.
const CHEST_GEAR=["sword","axe","mace","dagger","bow","staff","buckler","towershield","tome","cap","helm","robe","leather","plate","wraps","gauntlets","sandals","greaves"],CHEST_JEWELS=["ring","amulet"];
for(let tier=1;tier<=5;tier++)for(const id of CHEST_GEAR.concat(CHEST_JEWELS)){
 const base=ITEMS[id],it=Object.assign({},base,{n:["","Wayfarer","Verdant","Moonsteel","Runic","Crystal"][tier]+" "+base.n,tier,v:40*tier*tier});
 for(const k of ["atk","mag","def","hp"])if(base[k])it[k]=base[k]*tier+(tier-1)*(k==="hp"?12:2);
 ITEMS["relic"+tier+"_"+id]=it;
}
// Exact filed named lists: prebuilt shared class sets, never generated when companions join.
const ZONE_ITEMS={
 z1_cave_iron_sword:{"n":"Cave-iron sword","slot":"weapon","t":"sword","atk":8,"w":4,"v":40},
 z1_scrap_axe:{"n":"Scrap axe","slot":"weapon","t":"axe","atk":8,"w":5,"v":40},
 z1_trail_mace:{"n":"Trail mace","slot":"weapon","t":"mace","atk":8,"w":5,"v":40},
 z1_notch_dagger:{"n":"Notch dagger","slot":"weapon","t":"dagger","atk":6,"w":1,"v":40},
 z1_rusted_short_sword:{"n":"Rusted short-sword","slot":"weapon","t":"sword","atk":6,"w":4,"v":40},
 z1_bone_splinter:{"n":"Bone splinter","slot":"weapon","t":"dagger","atk":6,"w":1,"v":40},
 z1_root_staff:{"n":"Root staff","slot":"weapon","t":"staff","atk":3,"mag":7,"w":2,"v":40},
 z1_knotted_walking_staff:{"n":"Knotted walking staff","slot":"weapon","t":"staff","atk":3,"mag":7,"w":2,"v":40},
 z1_cave_ash_staff:{"n":"Cave-ash staff","slot":"weapon","t":"staff","atk":3,"mag":7,"w":2,"v":40},
 z1_camp_bow:{"n":"Camp bow","slot":"weapon","t":"bow","atk":7,"w":2,"v":40},
 z1_bent_short_bow:{"n":"Bent short bow","slot":"weapon","t":"bow","atk":7,"w":2,"v":40},
 z1_sinew_bow:{"n":"Sinew bow","slot":"weapon","t":"bow","atk":7,"w":2,"v":40},
 z1_riveted_plate:{"n":"Riveted plate","slot":"chest","a":3,"def":9,"w":12,"v":40},
 z1_cave_iron_plate:{"n":"Cave-iron plate","slot":"chest","a":3,"def":9,"w":12,"v":40},
 z1_scrap_plate:{"n":"Scrap plate","slot":"chest","a":3,"def":9,"w":12,"v":40},
 z1_scavenger_vest:{"n":"Scavenger vest","slot":"chest","a":1,"mat":"leather","def":4,"w":4,"v":40},
 z1_notch_leather:{"n":"Notch leather","slot":"chest","a":1,"mat":"leather","def":4,"w":4,"v":40},
 z1_bone_strap_vest:{"n":"Bone-strap vest","slot":"chest","a":1,"mat":"leather","def":4,"w":4,"v":40},
 z1_travel_robe:{"n":"Travel robe","slot":"chest","a":1,"def":2,"mag":3,"w":1,"v":40},
 z1_rootweave_robe:{"n":"Rootweave robe","slot":"chest","a":1,"def":2,"mag":3,"w":1,"v":40},
 z1_cave_ash_robe:{"n":"Cave-ash robe","slot":"chest","a":1,"def":2,"mag":3,"w":1,"v":40},
 z1_trail_leather:{"n":"Trail leather","slot":"chest","a":2,"def":4,"w":4,"v":40},
 z1_camp_leather:{"n":"Camp leather","slot":"chest","a":2,"def":4,"w":4,"v":40},
 z1_sinew_jerkin:{"n":"Sinew jerkin","slot":"chest","a":2,"def":4,"w":4,"v":40},
 z1_warrior_iron_band:{"n":"Iron band","slot":"acc","accessory":"ring","atk":3,"hp":8,"w":0.1,"v":40},
 z1_warrior_ember_necklace:{"n":"Ember necklace","slot":"acc","accessory":"amulet","atk":3,"hp":8,"w":0.2,"v":40},
 z1_warrior_cave_stone_ring:{"n":"Cave-stone ring","slot":"acc","accessory":"ring","atk":3,"hp":8,"w":0.1,"v":40},
 z1_rogue_notch_ring:{"n":"Notch ring","slot":"acc","accessory":"ring","atk":3,"hp":8,"w":0.1,"v":40},
 z1_rogue_bone_pendant:{"n":"Bone pendant","slot":"acc","accessory":"amulet","atk":3,"hp":8,"w":0.2,"v":40},
 z1_rogue_scrap_copper_ring:{"n":"Scrap-copper ring","slot":"acc","accessory":"ring","atk":3,"hp":8,"w":0.1,"v":40},
 z1_mage_moon_ring:{"n":"Moon ring","slot":"acc","accessory":"ring","mag":3,"hp":8,"w":0.1,"v":40},
 z1_mage_root_pendant:{"n":"Root pendant","slot":"acc","accessory":"amulet","mag":3,"hp":8,"w":0.2,"v":40},
 z1_mage_travel_charm:{"n":"Travel charm","slot":"acc","accessory":"amulet","mag":3,"hp":8,"w":0.2,"v":40},
 z1_archer_camp_ring:{"n":"Camp ring","slot":"acc","accessory":"ring","atk":3,"hp":8,"w":0.1,"v":40},
 z1_archer_sinew_necklace:{"n":"Sinew necklace","slot":"acc","accessory":"amulet","atk":3,"hp":8,"w":0.2,"v":40},
 z1_archer_trail_charm:{"n":"Trail charm","slot":"acc","accessory":"amulet","atk":3,"hp":8,"w":0.2,"v":40},
 z1_iron_rim_shield:{"n":"Iron-rim shield","slot":"offhand","a":2,"def":3,"w":3,"v":40},
 z1_cloth_wraps:{"n":"Cloth wraps","slot":"gloves","a":1,"def":2,"w":0.3,"v":40},
 z1_novice_tome:{"n":"Novice tome","slot":"offhand","a":1,"mag":4,"w":1,"v":40},
 z1_soft_trail_boots:{"n":"Soft trail boots","slot":"boots","a":1,"def":2,"w":0.5,"v":40},
 z2_briar_axe:{"n":"Briar axe","slot":"weapon","t":"axe","atk":16,"w":5,"v":160},
 z2_thorned_sword:{"n":"Thorned sword","slot":"weapon","t":"sword","atk":16,"w":4,"v":160},
 z2_knot_mace:{"n":"Knot mace","slot":"weapon","t":"mace","atk":16,"w":5,"v":160},
 z2_greeniron_blade:{"n":"Greeniron blade","slot":"weapon","t":"sword","atk":16,"w":4,"v":160},
 z2_quiet_blade:{"n":"Quiet blade","slot":"weapon","t":"sword","atk":10,"w":4,"v":160},
 z2_vine_dagger:{"n":"Vine dagger","slot":"weapon","t":"dagger","atk":10,"w":1,"v":160},
 z2_maze_knife:{"n":"Maze knife","slot":"weapon","t":"dagger","atk":10,"w":1,"v":160},
 z2_hidden_short_sword:{"n":"Hidden short-sword","slot":"weapon","t":"sword","atk":10,"w":4,"v":160},
 z2_greenwood_staff:{"n":"Greenwood staff","slot":"weapon","t":"staff","atk":6,"mag":12,"w":2,"v":160},
 z2_fairy_wood_staff:{"n":"Fairy-wood staff","slot":"weapon","t":"staff","atk":6,"mag":12,"w":2,"v":160},
 z2_moss_wrapped_staff:{"n":"Moss-wrapped staff","slot":"weapon","t":"staff","atk":6,"mag":12,"w":2,"v":160},
 z2_bark_staff:{"n":"Bark staff","slot":"weapon","t":"staff","atk":6,"mag":12,"w":2,"v":160},
 z2_yew_bow:{"n":"Yew bow","slot":"weapon","t":"bow","atk":12,"w":2,"v":160},
 z2_bent_yew_bow:{"n":"Bent-yew bow","slot":"weapon","t":"bow","atk":12,"w":2,"v":160},
 z2_goblin_short_bow:{"n":"Goblin short bow","slot":"weapon","t":"bow","atk":12,"w":2,"v":160},
 z2_leaf_string_bow:{"n":"Leaf-string bow","slot":"weapon","t":"bow","atk":12,"w":2,"v":160},
 z2_moss_iron_plate:{"n":"Moss-iron plate","slot":"chest","a":3,"def":16,"w":12,"v":160},
 z2_briar_plate:{"n":"Briar plate","slot":"chest","a":3,"def":16,"w":12,"v":160},
 z2_thorned_plate:{"n":"Thorned plate","slot":"chest","a":3,"def":16,"w":12,"v":160},
 z2_greeniron_plate:{"n":"Greeniron plate","slot":"chest","a":3,"def":16,"w":12,"v":160},
 z2_forest_leather:{"n":"Forest leather","slot":"chest","a":1,"mat":"leather","def":8,"w":4,"v":160},
 z2_vine_vest:{"n":"Vine vest","slot":"chest","a":1,"mat":"leather","def":8,"w":4,"v":160},
 z2_maze_leather:{"n":"Maze leather","slot":"chest","a":1,"mat":"leather","def":8,"w":4,"v":160},
 z2_hidden_vest:{"n":"Hidden vest","slot":"chest","a":1,"mat":"leather","def":8,"w":4,"v":160},
 z2_greenweave_robe:{"n":"Greenweave robe","slot":"chest","a":1,"def":4,"mag":6,"w":1,"v":160},
 z2_fairy_thread_robe:{"n":"Fairy-thread robe","slot":"chest","a":1,"def":4,"mag":6,"w":1,"v":160},
 z2_moss_robe:{"n":"Moss robe","slot":"chest","a":1,"def":4,"mag":6,"w":1,"v":160},
 z2_barkcloth_robe:{"n":"Barkcloth robe","slot":"chest","a":1,"def":4,"mag":6,"w":1,"v":160},
 z2_hunt_leather:{"n":"Hunt leather","slot":"chest","a":2,"def":8,"w":4,"v":160},
 z2_yew_hide_jerkin:{"n":"Yew-hide jerkin","slot":"chest","a":2,"def":8,"w":4,"v":160},
 z2_leaf_stitched_leather:{"n":"Leaf-stitched leather","slot":"chest","a":2,"def":8,"w":4,"v":160},
 z2_goblin_cut_vest:{"n":"Goblin-cut vest","slot":"chest","a":2,"def":8,"w":4,"v":160},
 z2_warrior_thorn_ring:{"n":"Thorn ring","slot":"acc","accessory":"ring","atk":6,"hp":22,"w":0.1,"v":160},
 z2_warrior_briar_necklace:{"n":"Briar necklace","slot":"acc","accessory":"amulet","atk":6,"hp":22,"w":0.2,"v":160},
 z2_warrior_moss_iron_ring:{"n":"Moss-iron ring","slot":"acc","accessory":"ring","atk":6,"hp":22,"w":0.1,"v":160},
 z2_warrior_greeniron_pendant:{"n":"Greeniron pendant","slot":"acc","accessory":"amulet","atk":6,"hp":22,"w":0.2,"v":160},
 z2_rogue_vine_ring:{"n":"Vine ring","slot":"acc","accessory":"ring","atk":6,"hp":22,"w":0.1,"v":160},
 z2_rogue_quiet_pendant:{"n":"Quiet pendant","slot":"acc","accessory":"amulet","atk":6,"hp":22,"w":0.2,"v":160},
 z2_rogue_maze_ring:{"n":"Maze ring","slot":"acc","accessory":"ring","atk":6,"hp":22,"w":0.1,"v":160},
 z2_rogue_hidden_charm:{"n":"Hidden charm","slot":"acc","accessory":"amulet","atk":6,"hp":22,"w":0.2,"v":160},
 z2_mage_greenwood_ring:{"n":"Greenwood ring","slot":"acc","accessory":"ring","mag":6,"hp":22,"w":0.1,"v":160},
 z2_mage_fairy_pendant:{"n":"Fairy pendant","slot":"acc","accessory":"amulet","mag":6,"hp":22,"w":0.2,"v":160},
 z2_mage_moss_charm:{"n":"Moss charm","slot":"acc","accessory":"amulet","mag":6,"hp":22,"w":0.2,"v":160},
 z2_mage_bark_ring:{"n":"Bark ring","slot":"acc","accessory":"ring","mag":6,"hp":22,"w":0.1,"v":160},
 z2_archer_yew_ring:{"n":"Yew ring","slot":"acc","accessory":"ring","atk":6,"hp":22,"w":0.1,"v":160},
 z2_archer_leaf_necklace:{"n":"Leaf necklace","slot":"acc","accessory":"amulet","atk":6,"hp":22,"w":0.2,"v":160},
 z2_archer_goblin_charm:{"n":"Goblin charm","slot":"acc","accessory":"amulet","atk":6,"hp":22,"w":0.2,"v":160},
 z2_archer_hunt_pendant:{"n":"Hunt pendant","slot":"acc","accessory":"amulet","atk":6,"hp":22,"w":0.2,"v":160},
 z2_oak_buckler:{"n":"Oak buckler","slot":"offhand","a":2,"def":6,"w":3,"v":160},
 z2_thorn_wraps:{"n":"Thorn wraps","slot":"gloves","a":1,"def":4,"w":0.3,"v":160},
 z2_meadow_tome:{"n":"Meadow tome","slot":"offhand","a":1,"mag":8,"w":1,"v":160},
 z2_trail_boots:{"n":"Trail boots","slot":"boots","a":1,"def":4,"w":0.5,"v":160},
 z3_moonsteel_sword:{"n":"Moonsteel sword","slot":"weapon","t":"sword","atk":22,"w":4,"v":360},
 z3_bone_handled_axe:{"n":"Bone-handled axe","slot":"weapon","t":"axe","atk":22,"w":5,"v":360},
 z3_silvered_mace:{"n":"Silvered mace","slot":"weapon","t":"mace","atk":22,"w":5,"v":360},
 z3_hollow_steel_blade:{"n":"Hollow-steel blade","slot":"weapon","t":"sword","atk":22,"w":4,"v":360},
 z3_grave_iron_sword:{"n":"Grave iron sword","slot":"weapon","t":"sword","atk":22,"w":4,"v":360},
 z3_wolffang_dagger:{"n":"Wolffang dagger","slot":"weapon","t":"dagger","atk":16,"w":1,"v":360},
 z3_moon_short_sword:{"n":"Moon short-sword","slot":"weapon","t":"sword","atk":16,"w":4,"v":360},
 z3_rib_dagger:{"n":"Rib dagger","slot":"weapon","t":"dagger","atk":16,"w":1,"v":360},
 z3_silent_knife:{"n":"Silent knife","slot":"weapon","t":"dagger","atk":16,"w":1,"v":360},
 z3_pale_blade:{"n":"Pale blade","slot":"weapon","t":"sword","atk":16,"w":4,"v":360},
 z3_silvered_staff:{"n":"Silvered staff","slot":"weapon","t":"staff","atk":10,"mag":19,"w":2,"v":360},
 z3_moon_staff:{"n":"Moon staff","slot":"weapon","t":"staff","atk":10,"mag":19,"w":2,"v":360},
 z3_bone_staff:{"n":"Bone staff","slot":"weapon","t":"staff","atk":10,"mag":19,"w":2,"v":360},
 z3_ash_staff:{"n":"Ash staff","slot":"weapon","t":"staff","atk":10,"mag":19,"w":2,"v":360},
 z3_palewood_staff:{"n":"Palewood staff","slot":"weapon","t":"staff","atk":10,"mag":19,"w":2,"v":360},
 z3_bone_bow:{"n":"Bone bow","slot":"weapon","t":"bow","atk":19,"w":2,"v":360},
 z3_harpy_bow:{"n":"Harpy bow","slot":"weapon","t":"bow","atk":19,"w":2,"v":360},
 z3_moon_bow:{"n":"Moon bow","slot":"weapon","t":"bow","atk":19,"w":2,"v":360},
 z3_hollow_bow:{"n":"Hollow bow","slot":"weapon","t":"bow","atk":19,"w":2,"v":360},
 z3_wolf_sinew_bow:{"n":"Wolf-sinew bow","slot":"weapon","t":"bow","atk":19,"w":2,"v":360},
 z3_bone_rim_plate:{"n":"Bone-rim plate","slot":"chest","a":3,"def":25,"w":12,"v":360},
 z3_moonsteel_plate:{"n":"Moonsteel plate","slot":"chest","a":3,"def":25,"w":12,"v":360},
 z3_hollow_steel_plate:{"n":"Hollow-steel plate","slot":"chest","a":3,"def":25,"w":12,"v":360},
 z3_grave_iron_plate:{"n":"Grave iron plate","slot":"chest","a":3,"def":25,"w":12,"v":360},
 z3_silvered_plate:{"n":"Silvered plate","slot":"chest","a":3,"def":25,"w":12,"v":360},
 z3_moon_hide_vest:{"n":"Moon-hide vest","slot":"chest","a":1,"mat":"leather","def":13,"w":4,"v":360},
 z3_wolffang_vest:{"n":"Wolffang vest","slot":"chest","a":1,"mat":"leather","def":13,"w":4,"v":360},
 z3_rib_stitched_vest:{"n":"Rib-stitched vest","slot":"chest","a":1,"mat":"leather","def":13,"w":4,"v":360},
 z3_silent_leather:{"n":"Silent leather","slot":"chest","a":1,"mat":"leather","def":13,"w":4,"v":360},
 z3_pale_hide:{"n":"Pale hide","slot":"chest","a":1,"mat":"leather","def":13,"w":4,"v":360},
 z3_ashen_robe:{"n":"Ashen robe","slot":"chest","a":1,"def":7,"mag":10,"w":1,"v":360},
 z3_moon_robe:{"n":"Moon robe","slot":"chest","a":1,"def":7,"mag":10,"w":1,"v":360},
 z3_bone_thread_robe:{"n":"Bone-thread robe","slot":"chest","a":1,"def":7,"mag":10,"w":1,"v":360},
 z3_palewood_robe:{"n":"Palewood robe","slot":"chest","a":1,"def":7,"mag":10,"w":1,"v":360},
 z3_silvered_robe:{"n":"Silvered robe","slot":"chest","a":1,"def":7,"mag":10,"w":1,"v":360},
 z3_moon_hide_jerkin:{"n":"Moon-hide jerkin","slot":"chest","a":2,"def":13,"w":4,"v":360},
 z3_bone_laced_jerkin:{"n":"Bone-laced jerkin","slot":"chest","a":2,"def":13,"w":4,"v":360},
 z3_harpy_hide_jerkin:{"n":"Harpy-hide jerkin","slot":"chest","a":2,"def":13,"w":4,"v":360},
 z3_hollow_leather:{"n":"Hollow leather","slot":"chest","a":2,"def":13,"w":4,"v":360},
 z3_wolf_hide_jerkin:{"n":"Wolf-hide jerkin","slot":"chest","a":2,"def":13,"w":4,"v":360},
 z3_warrior_moonsteel_ring:{"n":"Moonsteel ring","slot":"acc","accessory":"ring","atk":10,"hp":39,"w":0.1,"v":360},
 z3_warrior_bone_necklace:{"n":"Bone necklace","slot":"acc","accessory":"amulet","atk":10,"hp":39,"w":0.2,"v":360},
 z3_warrior_silvered_ring:{"n":"Silvered ring","slot":"acc","accessory":"ring","atk":10,"hp":39,"w":0.1,"v":360},
 z3_warrior_hollow_pendant:{"n":"Hollow pendant","slot":"acc","accessory":"amulet","atk":10,"hp":39,"w":0.2,"v":360},
 z3_warrior_grave_iron_charm:{"n":"Grave-iron charm","slot":"acc","accessory":"amulet","atk":10,"hp":39,"w":0.2,"v":360},
 z3_rogue_wolffang_ring:{"n":"Wolffang ring","slot":"acc","accessory":"ring","atk":10,"hp":39,"w":0.1,"v":360},
 z3_rogue_moon_pendant:{"n":"Moon pendant","slot":"acc","accessory":"amulet","atk":10,"hp":39,"w":0.2,"v":360},
 z3_rogue_rib_charm:{"n":"Rib charm","slot":"acc","accessory":"amulet","atk":10,"hp":39,"w":0.2,"v":360},
 z3_rogue_silent_ring:{"n":"Silent ring","slot":"acc","accessory":"ring","atk":10,"hp":39,"w":0.1,"v":360},
 z3_rogue_pale_necklace:{"n":"Pale necklace","slot":"acc","accessory":"amulet","atk":10,"hp":39,"w":0.2,"v":360},
 z3_mage_silvered_ring:{"n":"Silvered ring","slot":"acc","accessory":"ring","mag":10,"hp":39,"w":0.1,"v":360},
 z3_mage_moon_pendant:{"n":"Moon pendant","slot":"acc","accessory":"amulet","mag":10,"hp":39,"w":0.2,"v":360},
 z3_mage_bone_charm:{"n":"Bone charm","slot":"acc","accessory":"amulet","mag":10,"hp":39,"w":0.2,"v":360},
 z3_mage_ash_ring:{"n":"Ash ring","slot":"acc","accessory":"ring","mag":10,"hp":39,"w":0.1,"v":360},
 z3_mage_palewood_necklace:{"n":"Palewood necklace","slot":"acc","accessory":"amulet","mag":10,"hp":39,"w":0.2,"v":360},
 z3_archer_bone_ring:{"n":"Bone ring","slot":"acc","accessory":"ring","atk":10,"hp":39,"w":0.1,"v":360},
 z3_archer_harpy_necklace:{"n":"Harpy necklace","slot":"acc","accessory":"amulet","atk":10,"hp":39,"w":0.2,"v":360},
 z3_archer_moon_charm:{"n":"Moon charm","slot":"acc","accessory":"amulet","atk":10,"hp":39,"w":0.2,"v":360},
 z3_archer_hollow_ring:{"n":"Hollow ring","slot":"acc","accessory":"ring","atk":10,"hp":39,"w":0.1,"v":360},
 z3_archer_wolf_sinew_pendant:{"n":"Wolf-sinew pendant","slot":"acc","accessory":"amulet","atk":10,"hp":39,"w":0.2,"v":360},
 z3_stone_face_shield:{"n":"Stone-face shield","slot":"offhand","a":3,"def":19,"w":8,"v":360},
 z3_night_hood:{"n":"Night hood","slot":"helmet","a":1,"def":7,"w":0.5,"v":360},
 z3_moon_tome:{"n":"Moon tome","slot":"offhand","a":1,"mag":13,"w":1,"v":360},
 z3_strider_boots:{"n":"Strider boots","slot":"boots","a":1,"def":7,"w":0.5,"v":360},
 z4_runic_war_mace:{"n":"Runic war mace","slot":"weapon","t":"mace","atk":30,"w":5,"v":640},
 z4_runic_sword:{"n":"Runic sword","slot":"weapon","t":"sword","atk":30,"w":4,"v":640},
 z4_stone_head_axe:{"n":"Stone-head axe","slot":"weapon","t":"axe","atk":30,"w":5,"v":640},
 z4_griffin_pommel_sword:{"n":"Griffin-pommel sword","slot":"weapon","t":"sword","atk":30,"w":4,"v":640},
 z4_gargoyle_mace:{"n":"Gargoyle mace","slot":"weapon","t":"mace","atk":30,"w":5,"v":640},
 z4_rune_etched_axe:{"n":"Rune-etched axe","slot":"weapon","t":"axe","atk":30,"w":5,"v":640},
 z4_heavy_runic_blade:{"n":"Heavy runic blade","slot":"weapon","t":"sword","atk":30,"w":4,"v":640},
 z4_horn_dagger:{"n":"Horn dagger","slot":"weapon","t":"dagger","atk":22,"w":1,"v":640},
 z4_runic_knife:{"n":"Runic knife","slot":"weapon","t":"dagger","atk":22,"w":1,"v":640},
 z4_scale_dagger:{"n":"Scale dagger","slot":"weapon","t":"dagger","atk":22,"w":1,"v":640},
 z4_griffin_talon_dagger:{"n":"Griffin-talon dagger","slot":"weapon","t":"dagger","atk":22,"w":1,"v":640},
 z4_short_runic_sword:{"n":"Short runic sword","slot":"weapon","t":"sword","atk":22,"w":4,"v":640},
 z4_shadow_horn_blade:{"n":"Shadow horn blade","slot":"weapon","t":"sword","atk":22,"w":4,"v":640},
 z4_etched_stiletto:{"n":"Etched stiletto","slot":"weapon","t":"dagger","atk":22,"w":1,"v":640},
 z4_runic_staff:{"n":"Runic staff","slot":"weapon","t":"staff","atk":14,"mag":26,"w":2,"v":640},
 z4_glyph_staff:{"n":"Glyph staff","slot":"weapon","t":"staff","atk":14,"mag":26,"w":2,"v":640},
 z4_stone_core_staff:{"n":"Stone-core staff","slot":"weapon","t":"staff","atk":14,"mag":26,"w":2,"v":640},
 z4_warding_staff:{"n":"Warding staff","slot":"weapon","t":"staff","atk":14,"mag":26,"w":2,"v":640},
 z4_griffin_bone_staff:{"n":"Griffin-bone staff","slot":"weapon","t":"staff","atk":14,"mag":26,"w":2,"v":640},
 z4_rune_rod:{"n":"Rune rod","slot":"weapon","t":"staff","atk":14,"mag":26,"w":2,"v":640},
 z4_sigil_staff:{"n":"Sigil staff","slot":"weapon","t":"staff","atk":14,"mag":26,"w":2,"v":640},
 z4_griffin_feather_bow:{"n":"Griffin-feather bow","slot":"weapon","t":"bow","atk":26,"w":2,"v":640},
 z4_runic_bow:{"n":"Runic bow","slot":"weapon","t":"bow","atk":26,"w":2,"v":640},
 z4_stone_bow:{"n":"Stone bow","slot":"weapon","t":"bow","atk":26,"w":2,"v":640},
 z4_horn_bow:{"n":"Horn bow","slot":"weapon","t":"bow","atk":26,"w":2,"v":640},
 z4_scale_string_bow:{"n":"Scale-string bow","slot":"weapon","t":"bow","atk":26,"w":2,"v":640},
 z4_long_runic_bow:{"n":"Long runic bow","slot":"weapon","t":"bow","atk":26,"w":2,"v":640},
 z4_gargoyle_limb_bow:{"n":"Gargoyle-limb bow","slot":"weapon","t":"bow","atk":26,"w":2,"v":640},
 z4_gargoyle_plate:{"n":"Gargoyle plate","slot":"chest","a":3,"def":34,"w":12,"v":640},
 z4_runic_plate:{"n":"Runic plate","slot":"chest","a":3,"def":34,"w":12,"v":640},
 z4_stone_rim_plate:{"n":"Stone-rim plate","slot":"chest","a":3,"def":34,"w":12,"v":640},
 z4_griffin_plate:{"n":"Griffin plate","slot":"chest","a":3,"def":34,"w":12,"v":640},
 z4_rune_etched_plate:{"n":"Rune-etched plate","slot":"chest","a":3,"def":34,"w":12,"v":640},
 z4_heavy_runic_plate:{"n":"Heavy runic plate","slot":"chest","a":3,"def":34,"w":12,"v":640},
 z4_horn_bound_plate:{"n":"Horn-bound plate","slot":"chest","a":3,"def":34,"w":12,"v":640},
 z4_scale_stitched_vest:{"n":"Scale-stitched vest","slot":"chest","a":1,"mat":"leather","def":18,"w":4,"v":640},
 z4_horn_vest:{"n":"Horn vest","slot":"chest","a":1,"mat":"leather","def":18,"w":4,"v":640},
 z4_runic_leather:{"n":"Runic leather","slot":"chest","a":1,"mat":"leather","def":18,"w":4,"v":640},
 z4_griffin_hide_vest:{"n":"Griffin-hide vest","slot":"chest","a":1,"mat":"leather","def":18,"w":4,"v":640},
 z4_shadow_scale_vest:{"n":"Shadow scale vest","slot":"chest","a":1,"mat":"leather","def":18,"w":4,"v":640},
 z4_etched_leather:{"n":"Etched leather","slot":"chest","a":1,"mat":"leather","def":18,"w":4,"v":640},
 z4_scale_vest:{"n":"Scale vest","slot":"chest","a":1,"mat":"leather","def":18,"w":4,"v":640},
 z4_glyph_robe:{"n":"Glyph robe","slot":"chest","a":1,"def":10,"mag":14,"w":1,"v":640},
 z4_runic_robe:{"n":"Runic robe","slot":"chest","a":1,"def":10,"mag":14,"w":1,"v":640},
 z4_stone_thread_robe:{"n":"Stone-thread robe","slot":"chest","a":1,"def":10,"mag":14,"w":1,"v":640},
 z4_warding_robe:{"n":"Warding robe","slot":"chest","a":1,"def":10,"mag":14,"w":1,"v":640},
 z4_griffin_down_robe:{"n":"Griffin-down robe","slot":"chest","a":1,"def":10,"mag":14,"w":1,"v":640},
 z4_sigil_robe:{"n":"Sigil robe","slot":"chest","a":1,"def":10,"mag":14,"w":1,"v":640},
 z4_rune_stitched_robe:{"n":"Rune-stitched robe","slot":"chest","a":1,"def":10,"mag":14,"w":1,"v":640},
 z4_scale_stitched_jerkin:{"n":"Scale-stitched jerkin","slot":"chest","a":2,"def":18,"w":4,"v":640},
 z4_runic_jerkin:{"n":"Runic jerkin","slot":"chest","a":2,"def":18,"w":4,"v":640},
 z4_stone_laced_jerkin:{"n":"Stone-laced jerkin","slot":"chest","a":2,"def":18,"w":4,"v":640},
 z4_horn_hide_jerkin:{"n":"Horn-hide jerkin","slot":"chest","a":2,"def":18,"w":4,"v":640},
 z4_griffin_hide_jerkin:{"n":"Griffin-hide jerkin","slot":"chest","a":2,"def":18,"w":4,"v":640},
 z4_long_scale_jerkin:{"n":"Long scale jerkin","slot":"chest","a":2,"def":18,"w":4,"v":640},
 z4_gargoyle_hide_jerkin:{"n":"Gargoyle-hide jerkin","slot":"chest","a":2,"def":18,"w":4,"v":640},
 z4_warrior_runic_ring:{"n":"Runic ring","slot":"acc","accessory":"ring","atk":14,"hp":56,"w":0.1,"v":640},
 z4_warrior_stone_necklace:{"n":"Stone necklace","slot":"acc","accessory":"amulet","atk":14,"hp":56,"w":0.2,"v":640},
 z4_warrior_griffin_pendant:{"n":"Griffin pendant","slot":"acc","accessory":"amulet","atk":14,"hp":56,"w":0.2,"v":640},
 z4_warrior_gargoyle_ring:{"n":"Gargoyle ring","slot":"acc","accessory":"ring","atk":14,"hp":56,"w":0.1,"v":640},
 z4_warrior_rune_etched_charm:{"n":"Rune-etched charm","slot":"acc","accessory":"amulet","atk":14,"hp":56,"w":0.2,"v":640},
 z4_warrior_horn_necklace:{"n":"Horn necklace","slot":"acc","accessory":"amulet","atk":14,"hp":56,"w":0.2,"v":640},
 z4_warrior_heavy_sigil_ring:{"n":"Heavy sigil ring","slot":"acc","accessory":"ring","atk":14,"hp":56,"w":0.1,"v":640},
 z4_rogue_horn_ring:{"n":"Horn ring","slot":"acc","accessory":"ring","atk":14,"hp":56,"w":0.1,"v":640},
 z4_rogue_runic_pendant:{"n":"Runic pendant","slot":"acc","accessory":"amulet","atk":14,"hp":56,"w":0.2,"v":640},
 z4_rogue_scale_necklace:{"n":"Scale necklace","slot":"acc","accessory":"amulet","atk":14,"hp":56,"w":0.2,"v":640},
 z4_rogue_griffin_talon_charm:{"n":"Griffin-talon charm","slot":"acc","accessory":"amulet","atk":14,"hp":56,"w":0.2,"v":640},
 z4_rogue_shadow_ring:{"n":"Shadow ring","slot":"acc","accessory":"ring","atk":14,"hp":56,"w":0.1,"v":640},
 z4_rogue_etched_band:{"n":"Etched band","slot":"acc","accessory":"ring","atk":14,"hp":56,"w":0.1,"v":640},
 z4_rogue_short_sigil_pendant:{"n":"Short sigil pendant","slot":"acc","accessory":"amulet","atk":14,"hp":56,"w":0.2,"v":640},
 z4_mage_runic_ring:{"n":"Runic ring","slot":"acc","accessory":"ring","mag":14,"hp":56,"w":0.1,"v":640},
 z4_mage_glyph_pendant:{"n":"Glyph pendant","slot":"acc","accessory":"amulet","mag":14,"hp":56,"w":0.2,"v":640},
 z4_mage_stone_core_charm:{"n":"Stone-core charm","slot":"acc","accessory":"amulet","mag":14,"hp":56,"w":0.2,"v":640},
 z4_mage_warding_necklace:{"n":"Warding necklace","slot":"acc","accessory":"amulet","mag":14,"hp":56,"w":0.2,"v":640},
 z4_mage_griffin_bone_ring:{"n":"Griffin-bone ring","slot":"acc","accessory":"ring","mag":14,"hp":56,"w":0.1,"v":640},
 z4_mage_rune_rod_charm:{"n":"Rune rod charm","slot":"acc","accessory":"amulet","mag":14,"hp":56,"w":0.2,"v":640},
 z4_mage_sigil_necklace:{"n":"Sigil necklace","slot":"acc","accessory":"amulet","mag":14,"hp":56,"w":0.2,"v":640},
 z4_archer_griffin_feather_ring:{"n":"Griffin-feather ring","slot":"acc","accessory":"ring","atk":14,"hp":56,"w":0.1,"v":640},
 z4_archer_runic_pendant:{"n":"Runic pendant","slot":"acc","accessory":"amulet","atk":14,"hp":56,"w":0.2,"v":640},
 z4_archer_stone_necklace:{"n":"Stone necklace","slot":"acc","accessory":"amulet","atk":14,"hp":56,"w":0.2,"v":640},
 z4_archer_horn_charm:{"n":"Horn charm","slot":"acc","accessory":"amulet","atk":14,"hp":56,"w":0.2,"v":640},
 z4_archer_scale_string_ring:{"n":"Scale-string ring","slot":"acc","accessory":"ring","atk":14,"hp":56,"w":0.1,"v":640},
 z4_archer_long_rune_pendant:{"n":"Long rune pendant","slot":"acc","accessory":"amulet","atk":14,"hp":56,"w":0.2,"v":640},
 z4_archer_gargoyle_limb_charm:{"n":"Gargoyle-limb charm","slot":"acc","accessory":"amulet","atk":14,"hp":56,"w":0.2,"v":640},
 z4_runic_tower_shield:{"n":"Runic tower shield","slot":"offhand","a":3,"def":26,"w":8,"v":640},
 z4_runic_wraps:{"n":"Runic wraps","slot":"gloves","a":1,"def":10,"w":0.3,"v":640},
 z4_warding_tome:{"n":"Warding tome","slot":"offhand","a":1,"mag":18,"w":1,"v":640},
 z4_runic_boots:{"n":"Runic boots","slot":"boots","a":1,"def":10,"w":0.5,"v":640},
 z5_crystal_edge_sword:{"n":"Crystal-edge sword","slot":"weapon","t":"sword","atk":38,"w":4,"v":1000},
 z5_crystal_axe:{"n":"Crystal axe","slot":"weapon","t":"axe","atk":38,"w":5,"v":1000},
 z5_crystal_mace:{"n":"Crystal mace","slot":"weapon","t":"mace","atk":38,"w":5,"v":1000},
 z5_prism_blade:{"n":"Prism blade","slot":"weapon","t":"sword","atk":38,"w":4,"v":1000},
 z5_shard_sword:{"n":"Shard sword","slot":"weapon","t":"sword","atk":38,"w":4,"v":1000},
 z5_bright_iron_sword:{"n":"Bright-iron sword","slot":"weapon","t":"sword","atk":38,"w":4,"v":1000},
 z5_deep_crystal_axe:{"n":"Deep-crystal axe","slot":"weapon","t":"axe","atk":38,"w":5,"v":1000},
 z5_facade_mace:{"n":"Facade mace","slot":"weapon","t":"mace","atk":38,"w":5,"v":1000},
 z5_core_forged_sword:{"n":"Core-forged sword","slot":"weapon","t":"sword","atk":38,"w":4,"v":1000},
 z5_crystal_fang:{"n":"Crystal fang","slot":"weapon","t":"dagger","atk":28,"w":1,"v":1000},
 z5_shard_dagger:{"n":"Shard dagger","slot":"weapon","t":"dagger","atk":28,"w":1,"v":1000},
 z5_prism_knife:{"n":"Prism knife","slot":"weapon","t":"dagger","atk":28,"w":1,"v":1000},
 z5_crystal_short_sword:{"n":"Crystal short-sword","slot":"weapon","t":"sword","atk":28,"w":4,"v":1000},
 z5_glass_edge_dagger:{"n":"Glass-edge dagger","slot":"weapon","t":"dagger","atk":28,"w":1,"v":1000},
 z5_core_dagger:{"n":"Core dagger","slot":"weapon","t":"dagger","atk":28,"w":1,"v":1000},
 z5_bright_fang:{"n":"Bright fang","slot":"weapon","t":"dagger","atk":28,"w":1,"v":1000},
 z5_veil_knife:{"n":"Veil knife","slot":"weapon","t":"dagger","atk":28,"w":1,"v":1000},
 z5_facet_blade:{"n":"Facet blade","slot":"weapon","t":"sword","atk":28,"w":4,"v":1000},
 z5_crystal_staff:{"n":"Crystal staff","slot":"weapon","t":"staff","atk":18,"mag":33,"w":2,"v":1000},
 z5_prism_staff:{"n":"Prism staff","slot":"weapon","t":"staff","atk":18,"mag":33,"w":2,"v":1000},
 z5_shard_staff:{"n":"Shard staff","slot":"weapon","t":"staff","atk":18,"mag":33,"w":2,"v":1000},
 z5_core_staff:{"n":"Core staff","slot":"weapon","t":"staff","atk":18,"mag":33,"w":2,"v":1000},
 z5_light_well_staff:{"n":"Light-well staff","slot":"weapon","t":"staff","atk":18,"mag":33,"w":2,"v":1000},
 z5_deep_crystal_rod:{"n":"Deep-crystal rod","slot":"weapon","t":"staff","atk":18,"mag":33,"w":2,"v":1000},
 z5_facet_staff:{"n":"Facet staff","slot":"weapon","t":"staff","atk":18,"mag":33,"w":2,"v":1000},
 z5_glow_staff:{"n":"Glow staff","slot":"weapon","t":"staff","atk":18,"mag":33,"w":2,"v":1000},
 z5_heart_crystal_staff:{"n":"Heart-crystal staff","slot":"weapon","t":"staff","atk":18,"mag":33,"w":2,"v":1000},
 z5_crystal_bow:{"n":"Crystal bow","slot":"weapon","t":"bow","atk":33,"w":2,"v":1000},
 z5_prism_bow:{"n":"Prism bow","slot":"weapon","t":"bow","atk":33,"w":2,"v":1000},
 z5_shard_bow:{"n":"Shard bow","slot":"weapon","t":"bow","atk":33,"w":2,"v":1000},
 z5_core_bow:{"n":"Core bow","slot":"weapon","t":"bow","atk":33,"w":2,"v":1000},
 z5_light_string_bow:{"n":"Light-string bow","slot":"weapon","t":"bow","atk":33,"w":2,"v":1000},
 z5_deep_crystal_bow:{"n":"Deep-crystal bow","slot":"weapon","t":"bow","atk":33,"w":2,"v":1000},
 z5_facet_bow:{"n":"Facet bow","slot":"weapon","t":"bow","atk":33,"w":2,"v":1000},
 z5_glow_bow:{"n":"Glow bow","slot":"weapon","t":"bow","atk":33,"w":2,"v":1000},
 z5_heartstring_bow:{"n":"Heartstring bow","slot":"weapon","t":"bow","atk":33,"w":2,"v":1000},
 z5_crystal_plate:{"n":"Crystal plate","slot":"chest","a":3,"def":43,"w":12,"v":1000},
 z5_prism_plate:{"n":"Prism plate","slot":"chest","a":3,"def":43,"w":12,"v":1000},
 z5_shard_plate:{"n":"Shard plate","slot":"chest","a":3,"def":43,"w":12,"v":1000},
 z5_bright_iron_plate:{"n":"Bright-iron plate","slot":"chest","a":3,"def":43,"w":12,"v":1000},
 z5_deep_crystal_plate:{"n":"Deep-crystal plate","slot":"chest","a":3,"def":43,"w":12,"v":1000},
 z5_facade_plate:{"n":"Facade plate","slot":"chest","a":3,"def":43,"w":12,"v":1000},
 z5_core_forged_plate:{"n":"Core-forged plate","slot":"chest","a":3,"def":43,"w":12,"v":1000},
 z5_crystal_edge_plate:{"n":"Crystal-edge plate","slot":"chest","a":3,"def":43,"w":12,"v":1000},
 z5_heart_crystal_plate:{"n":"Heart-crystal plate","slot":"chest","a":3,"def":43,"w":12,"v":1000},
 z5_drakehide_vest:{"n":"Drakehide vest","slot":"chest","a":1,"mat":"leather","def":23,"w":4,"v":1000},
 z5_crystal_vest:{"n":"Crystal vest","slot":"chest","a":1,"mat":"leather","def":23,"w":4,"v":1000},
 z5_shard_leather:{"n":"Shard leather","slot":"chest","a":1,"mat":"leather","def":23,"w":4,"v":1000},
 z5_prism_vest:{"n":"Prism vest","slot":"chest","a":1,"mat":"leather","def":23,"w":4,"v":1000},
 z5_glass_edge_vest:{"n":"Glass-edge vest","slot":"chest","a":1,"mat":"leather","def":23,"w":4,"v":1000},
 z5_core_hide:{"n":"Core hide","slot":"chest","a":1,"mat":"leather","def":23,"w":4,"v":1000},
 z5_bright_hide:{"n":"Bright hide","slot":"chest","a":1,"mat":"leather","def":23,"w":4,"v":1000},
 z5_veil_leather:{"n":"Veil leather","slot":"chest","a":1,"mat":"leather","def":23,"w":4,"v":1000},
 z5_facet_vest:{"n":"Facet vest","slot":"chest","a":1,"mat":"leather","def":23,"w":4,"v":1000},
 z5_crystal_thread_robe:{"n":"Crystal-thread robe","slot":"chest","a":1,"def":13,"mag":18,"w":1,"v":1000},
 z5_prism_robe:{"n":"Prism robe","slot":"chest","a":1,"def":13,"mag":18,"w":1,"v":1000},
 z5_shard_robe:{"n":"Shard robe","slot":"chest","a":1,"def":13,"mag":18,"w":1,"v":1000},
 z5_core_robe:{"n":"Core robe","slot":"chest","a":1,"def":13,"mag":18,"w":1,"v":1000},
 z5_light_well_robe:{"n":"Light-well robe","slot":"chest","a":1,"def":13,"mag":18,"w":1,"v":1000},
 z5_deep_crystal_robe:{"n":"Deep-crystal robe","slot":"chest","a":1,"def":13,"mag":18,"w":1,"v":1000},
 z5_facet_robe:{"n":"Facet robe","slot":"chest","a":1,"def":13,"mag":18,"w":1,"v":1000},
 z5_glow_robe:{"n":"Glow robe","slot":"chest","a":1,"def":13,"mag":18,"w":1,"v":1000},
 z5_heart_crystal_robe:{"n":"Heart-crystal robe","slot":"chest","a":1,"def":13,"mag":18,"w":1,"v":1000},
 z5_drakehide_jerkin:{"n":"Drakehide jerkin","slot":"chest","a":2,"def":23,"w":4,"v":1000},
 z5_crystal_jerkin:{"n":"Crystal jerkin","slot":"chest","a":2,"def":23,"w":4,"v":1000},
 z5_prism_jerkin:{"n":"Prism jerkin","slot":"chest","a":2,"def":23,"w":4,"v":1000},
 z5_shard_jerkin:{"n":"Shard jerkin","slot":"chest","a":2,"def":23,"w":4,"v":1000},
 z5_core_hide_jerkin:{"n":"Core hide jerkin","slot":"chest","a":2,"def":23,"w":4,"v":1000},
 z5_light_string_jerkin:{"n":"Light-string jerkin","slot":"chest","a":2,"def":23,"w":4,"v":1000},
 z5_deep_crystal_jerkin:{"n":"Deep-crystal jerkin","slot":"chest","a":2,"def":23,"w":4,"v":1000},
 z5_facet_jerkin:{"n":"Facet jerkin","slot":"chest","a":2,"def":23,"w":4,"v":1000},
 z5_heartstring_jerkin:{"n":"Heartstring jerkin","slot":"chest","a":2,"def":23,"w":4,"v":1000},
 z5_warrior_crystal_ring:{"n":"Crystal ring","slot":"acc","accessory":"ring","atk":18,"hp":73,"w":0.1,"v":1000},
 z5_warrior_prism_necklace:{"n":"Prism necklace","slot":"acc","accessory":"amulet","atk":18,"hp":73,"w":0.2,"v":1000},
 z5_warrior_shard_band:{"n":"Shard band","slot":"acc","accessory":"ring","atk":18,"hp":73,"w":0.1,"v":1000},
 z5_warrior_bright_iron_pendant:{"n":"Bright-iron pendant","slot":"acc","accessory":"amulet","atk":18,"hp":73,"w":0.2,"v":1000},
 z5_warrior_deep_crystal_ring:{"n":"Deep-crystal ring","slot":"acc","accessory":"ring","atk":18,"hp":73,"w":0.1,"v":1000},
 z5_warrior_facade_charm:{"n":"Facade charm","slot":"acc","accessory":"amulet","atk":18,"hp":73,"w":0.2,"v":1000},
 z5_warrior_core_forged_necklace:{"n":"Core-forged necklace","slot":"acc","accessory":"amulet","atk":18,"hp":73,"w":0.2,"v":1000},
 z5_warrior_crystal_edge_ring:{"n":"Crystal-edge ring","slot":"acc","accessory":"ring","atk":18,"hp":73,"w":0.1,"v":1000},
 z5_warrior_heart_crystal_pendant:{"n":"Heart-crystal pendant","slot":"acc","accessory":"amulet","atk":18,"hp":73,"w":0.2,"v":1000},
 z5_rogue_crystal_fang_ring:{"n":"Crystal fang ring","slot":"acc","accessory":"ring","atk":18,"hp":73,"w":0.1,"v":1000},
 z5_rogue_shard_pendant:{"n":"Shard pendant","slot":"acc","accessory":"amulet","atk":18,"hp":73,"w":0.2,"v":1000},
 z5_rogue_prism_necklace:{"n":"Prism necklace","slot":"acc","accessory":"amulet","atk":18,"hp":73,"w":0.2,"v":1000},
 z5_rogue_glass_edge_band:{"n":"Glass-edge band","slot":"acc","accessory":"ring","atk":18,"hp":73,"w":0.1,"v":1000},
 z5_rogue_core_charm:{"n":"Core charm","slot":"acc","accessory":"amulet","atk":18,"hp":73,"w":0.2,"v":1000},
 z5_rogue_bright_fang_ring:{"n":"Bright fang ring","slot":"acc","accessory":"ring","atk":18,"hp":73,"w":0.1,"v":1000},
 z5_rogue_veil_necklace:{"n":"Veil necklace","slot":"acc","accessory":"amulet","atk":18,"hp":73,"w":0.2,"v":1000},
 z5_rogue_facet_ring:{"n":"Facet ring","slot":"acc","accessory":"ring","atk":18,"hp":73,"w":0.1,"v":1000},
 z5_rogue_crystal_short_pendant:{"n":"Crystal short pendant","slot":"acc","accessory":"amulet","atk":18,"hp":73,"w":0.2,"v":1000},
 z5_mage_crystal_ring:{"n":"Crystal ring","slot":"acc","accessory":"ring","mag":18,"hp":73,"w":0.1,"v":1000},
 z5_mage_prism_pendant:{"n":"Prism pendant","slot":"acc","accessory":"amulet","mag":18,"hp":73,"w":0.2,"v":1000},
 z5_mage_shard_necklace:{"n":"Shard necklace","slot":"acc","accessory":"amulet","mag":18,"hp":73,"w":0.2,"v":1000},
 z5_mage_core_charm:{"n":"Core charm","slot":"acc","accessory":"amulet","mag":18,"hp":73,"w":0.2,"v":1000},
 z5_mage_light_well_ring:{"n":"Light-well ring","slot":"acc","accessory":"ring","mag":18,"hp":73,"w":0.1,"v":1000},
 z5_mage_deep_crystal_necklace:{"n":"Deep-crystal necklace","slot":"acc","accessory":"amulet","mag":18,"hp":73,"w":0.2,"v":1000},
 z5_mage_facet_band:{"n":"Facet band","slot":"acc","accessory":"ring","mag":18,"hp":73,"w":0.1,"v":1000},
 z5_mage_glow_pendant:{"n":"Glow pendant","slot":"acc","accessory":"amulet","mag":18,"hp":73,"w":0.2,"v":1000},
 z5_mage_heart_crystal_charm:{"n":"Heart-crystal charm","slot":"acc","accessory":"amulet","mag":18,"hp":73,"w":0.2,"v":1000},
 z5_archer_crystal_ring:{"n":"Crystal ring","slot":"acc","accessory":"ring","atk":18,"hp":73,"w":0.1,"v":1000},
 z5_archer_prism_necklace:{"n":"Prism necklace","slot":"acc","accessory":"amulet","atk":18,"hp":73,"w":0.2,"v":1000},
 z5_archer_shard_pendant:{"n":"Shard pendant","slot":"acc","accessory":"amulet","atk":18,"hp":73,"w":0.2,"v":1000},
 z5_archer_core_band:{"n":"Core band","slot":"acc","accessory":"ring","atk":18,"hp":73,"w":0.1,"v":1000},
 z5_archer_light_string_charm:{"n":"Light-string charm","slot":"acc","accessory":"amulet","atk":18,"hp":73,"w":0.2,"v":1000},
 z5_archer_deep_crystal_necklace:{"n":"Deep-crystal necklace","slot":"acc","accessory":"amulet","atk":18,"hp":73,"w":0.2,"v":1000},
 z5_archer_facet_ring:{"n":"Facet ring","slot":"acc","accessory":"ring","atk":18,"hp":73,"w":0.1,"v":1000},
 z5_archer_glow_pendant:{"n":"Glow pendant","slot":"acc","accessory":"amulet","atk":18,"hp":73,"w":0.2,"v":1000},
 z5_archer_heartstring_charm:{"n":"Heartstring charm","slot":"acc","accessory":"amulet","atk":18,"hp":73,"w":0.2,"v":1000},
 z5_crystal_tower_shield:{"n":"Crystal tower shield","slot":"offhand","a":3,"def":33,"w":8,"v":1000},
 z5_crystal_wraps:{"n":"Crystal wraps","slot":"gloves","a":1,"def":13,"w":0.3,"v":1000},
 z5_crystal_tome:{"n":"Crystal tome","slot":"offhand","a":1,"mag":23,"w":1,"v":1000},
 z5_crystal_boots:{"n":"Crystal boots","slot":"boots","a":1,"def":13,"w":0.5,"v":1000},
 z1_cave_leather_cap:{"n":"Cave leather cap","slot":"helmet","a":1,"def":2,"w":0.5,"v":40},
 z2_forest_hood:{"n":"Forest hood","slot":"helmet","a":1,"def":4,"w":0.5,"v":160},
 z3_bone_wraps:{"n":"Bone wraps","slot":"gloves","a":1,"def":7,"w":0.3,"v":360},
 z4_runic_helm:{"n":"Runic helm","slot":"helmet","a":1,"def":10,"w":0.5,"v":640},
 z5_crystal_helm:{"n":"Crystal helm","slot":"helmet","a":1,"def":13,"w":0.5,"v":1000}
};
Object.assign(ITEMS,ZONE_ITEMS);
const ZONE_GEAR=[null,
 {"weapon":{"warrior":["z1_cave_iron_sword","z1_scrap_axe","z1_trail_mace"],"rogue":["z1_notch_dagger","z1_rusted_short_sword","z1_bone_splinter"],"mage":["z1_root_staff","z1_knotted_walking_staff","z1_cave_ash_staff"],"archer":["z1_camp_bow","z1_bent_short_bow","z1_sinew_bow"]},"armor":{"warrior":["z1_riveted_plate","z1_cave_iron_plate","z1_scrap_plate"],"rogue":["z1_scavenger_vest","z1_notch_leather","z1_bone_strap_vest"],"mage":["z1_travel_robe","z1_rootweave_robe","z1_cave_ash_robe"],"archer":["z1_trail_leather","z1_camp_leather","z1_sinew_jerkin"]},"jewelry":{"warrior":["z1_warrior_iron_band","z1_warrior_ember_necklace","z1_warrior_cave_stone_ring"],"rogue":["z1_rogue_notch_ring","z1_rogue_bone_pendant","z1_rogue_scrap_copper_ring"],"mage":["z1_mage_moon_ring","z1_mage_root_pendant","z1_mage_travel_charm"],"archer":["z1_archer_camp_ring","z1_archer_sinew_necklace","z1_archer_trail_charm"]},"equipment":["z1_iron_rim_shield","z1_cloth_wraps","z1_novice_tome","z1_soft_trail_boots","z1_cave_leather_cap"]},
 {"weapon":{"warrior":["z2_briar_axe","z2_thorned_sword","z2_knot_mace","z2_greeniron_blade"],"rogue":["z2_quiet_blade","z2_vine_dagger","z2_maze_knife","z2_hidden_short_sword"],"mage":["z2_greenwood_staff","z2_fairy_wood_staff","z2_moss_wrapped_staff","z2_bark_staff"],"archer":["z2_yew_bow","z2_bent_yew_bow","z2_goblin_short_bow","z2_leaf_string_bow"]},"armor":{"warrior":["z2_moss_iron_plate","z2_briar_plate","z2_thorned_plate","z2_greeniron_plate"],"rogue":["z2_forest_leather","z2_vine_vest","z2_maze_leather","z2_hidden_vest"],"mage":["z2_greenweave_robe","z2_fairy_thread_robe","z2_moss_robe","z2_barkcloth_robe"],"archer":["z2_hunt_leather","z2_yew_hide_jerkin","z2_leaf_stitched_leather","z2_goblin_cut_vest"]},"jewelry":{"warrior":["z2_warrior_thorn_ring","z2_warrior_briar_necklace","z2_warrior_moss_iron_ring","z2_warrior_greeniron_pendant"],"rogue":["z2_rogue_vine_ring","z2_rogue_quiet_pendant","z2_rogue_maze_ring","z2_rogue_hidden_charm"],"mage":["z2_mage_greenwood_ring","z2_mage_fairy_pendant","z2_mage_moss_charm","z2_mage_bark_ring"],"archer":["z2_archer_yew_ring","z2_archer_leaf_necklace","z2_archer_goblin_charm","z2_archer_hunt_pendant"]},"equipment":["z2_oak_buckler","z2_thorn_wraps","z2_meadow_tome","z2_trail_boots","z2_forest_hood"]},
 {"weapon":{"warrior":["z3_moonsteel_sword","z3_bone_handled_axe","z3_silvered_mace","z3_hollow_steel_blade","z3_grave_iron_sword"],"rogue":["z3_wolffang_dagger","z3_moon_short_sword","z3_rib_dagger","z3_silent_knife","z3_pale_blade"],"mage":["z3_silvered_staff","z3_moon_staff","z3_bone_staff","z3_ash_staff","z3_palewood_staff"],"archer":["z3_bone_bow","z3_harpy_bow","z3_moon_bow","z3_hollow_bow","z3_wolf_sinew_bow"]},"armor":{"warrior":["z3_bone_rim_plate","z3_moonsteel_plate","z3_hollow_steel_plate","z3_grave_iron_plate","z3_silvered_plate"],"rogue":["z3_moon_hide_vest","z3_wolffang_vest","z3_rib_stitched_vest","z3_silent_leather","z3_pale_hide"],"mage":["z3_ashen_robe","z3_moon_robe","z3_bone_thread_robe","z3_palewood_robe","z3_silvered_robe"],"archer":["z3_moon_hide_jerkin","z3_bone_laced_jerkin","z3_harpy_hide_jerkin","z3_hollow_leather","z3_wolf_hide_jerkin"]},"jewelry":{"warrior":["z3_warrior_moonsteel_ring","z3_warrior_bone_necklace","z3_warrior_silvered_ring","z3_warrior_hollow_pendant","z3_warrior_grave_iron_charm"],"rogue":["z3_rogue_wolffang_ring","z3_rogue_moon_pendant","z3_rogue_rib_charm","z3_rogue_silent_ring","z3_rogue_pale_necklace"],"mage":["z3_mage_silvered_ring","z3_mage_moon_pendant","z3_mage_bone_charm","z3_mage_ash_ring","z3_mage_palewood_necklace"],"archer":["z3_archer_bone_ring","z3_archer_harpy_necklace","z3_archer_moon_charm","z3_archer_hollow_ring","z3_archer_wolf_sinew_pendant"]},"equipment":["z3_stone_face_shield","z3_night_hood","z3_moon_tome","z3_strider_boots","z3_bone_wraps"]},
 {"weapon":{"warrior":["z4_runic_war_mace","z4_runic_sword","z4_stone_head_axe","z4_griffin_pommel_sword","z4_gargoyle_mace","z4_rune_etched_axe","z4_heavy_runic_blade"],"rogue":["z4_horn_dagger","z4_runic_knife","z4_scale_dagger","z4_griffin_talon_dagger","z4_short_runic_sword","z4_shadow_horn_blade","z4_etched_stiletto"],"mage":["z4_runic_staff","z4_glyph_staff","z4_stone_core_staff","z4_warding_staff","z4_griffin_bone_staff","z4_rune_rod","z4_sigil_staff"],"archer":["z4_griffin_feather_bow","z4_runic_bow","z4_stone_bow","z4_horn_bow","z4_scale_string_bow","z4_long_runic_bow","z4_gargoyle_limb_bow"]},"armor":{"warrior":["z4_gargoyle_plate","z4_runic_plate","z4_stone_rim_plate","z4_griffin_plate","z4_rune_etched_plate","z4_heavy_runic_plate","z4_horn_bound_plate"],"rogue":["z4_scale_stitched_vest","z4_horn_vest","z4_runic_leather","z4_griffin_hide_vest","z4_shadow_scale_vest","z4_etched_leather","z4_scale_vest"],"mage":["z4_glyph_robe","z4_runic_robe","z4_stone_thread_robe","z4_warding_robe","z4_griffin_down_robe","z4_sigil_robe","z4_rune_stitched_robe"],"archer":["z4_scale_stitched_jerkin","z4_runic_jerkin","z4_stone_laced_jerkin","z4_horn_hide_jerkin","z4_griffin_hide_jerkin","z4_long_scale_jerkin","z4_gargoyle_hide_jerkin"]},"jewelry":{"warrior":["z4_warrior_runic_ring","z4_warrior_stone_necklace","z4_warrior_griffin_pendant","z4_warrior_gargoyle_ring","z4_warrior_rune_etched_charm","z4_warrior_horn_necklace","z4_warrior_heavy_sigil_ring"],"rogue":["z4_rogue_horn_ring","z4_rogue_runic_pendant","z4_rogue_scale_necklace","z4_rogue_griffin_talon_charm","z4_rogue_shadow_ring","z4_rogue_etched_band","z4_rogue_short_sigil_pendant"],"mage":["z4_mage_runic_ring","z4_mage_glyph_pendant","z4_mage_stone_core_charm","z4_mage_warding_necklace","z4_mage_griffin_bone_ring","z4_mage_rune_rod_charm","z4_mage_sigil_necklace"],"archer":["z4_archer_griffin_feather_ring","z4_archer_runic_pendant","z4_archer_stone_necklace","z4_archer_horn_charm","z4_archer_scale_string_ring","z4_archer_long_rune_pendant","z4_archer_gargoyle_limb_charm"]},"equipment":["z4_runic_tower_shield","z4_runic_wraps","z4_warding_tome","z4_runic_boots","z4_runic_helm"]},
 {"weapon":{"warrior":["z5_crystal_edge_sword","z5_crystal_axe","z5_crystal_mace","z5_prism_blade","z5_shard_sword","z5_bright_iron_sword","z5_deep_crystal_axe","z5_facade_mace","z5_core_forged_sword"],"rogue":["z5_crystal_fang","z5_shard_dagger","z5_prism_knife","z5_crystal_short_sword","z5_glass_edge_dagger","z5_core_dagger","z5_bright_fang","z5_veil_knife","z5_facet_blade"],"mage":["z5_crystal_staff","z5_prism_staff","z5_shard_staff","z5_core_staff","z5_light_well_staff","z5_deep_crystal_rod","z5_facet_staff","z5_glow_staff","z5_heart_crystal_staff"],"archer":["z5_crystal_bow","z5_prism_bow","z5_shard_bow","z5_core_bow","z5_light_string_bow","z5_deep_crystal_bow","z5_facet_bow","z5_glow_bow","z5_heartstring_bow"]},"armor":{"warrior":["z5_crystal_plate","z5_prism_plate","z5_shard_plate","z5_bright_iron_plate","z5_deep_crystal_plate","z5_facade_plate","z5_core_forged_plate","z5_crystal_edge_plate","z5_heart_crystal_plate"],"rogue":["z5_drakehide_vest","z5_crystal_vest","z5_shard_leather","z5_prism_vest","z5_glass_edge_vest","z5_core_hide","z5_bright_hide","z5_veil_leather","z5_facet_vest"],"mage":["z5_crystal_thread_robe","z5_prism_robe","z5_shard_robe","z5_core_robe","z5_light_well_robe","z5_deep_crystal_robe","z5_facet_robe","z5_glow_robe","z5_heart_crystal_robe"],"archer":["z5_drakehide_jerkin","z5_crystal_jerkin","z5_prism_jerkin","z5_shard_jerkin","z5_core_hide_jerkin","z5_light_string_jerkin","z5_deep_crystal_jerkin","z5_facet_jerkin","z5_heartstring_jerkin"]},"jewelry":{"warrior":["z5_warrior_crystal_ring","z5_warrior_prism_necklace","z5_warrior_shard_band","z5_warrior_bright_iron_pendant","z5_warrior_deep_crystal_ring","z5_warrior_facade_charm","z5_warrior_core_forged_necklace","z5_warrior_crystal_edge_ring","z5_warrior_heart_crystal_pendant"],"rogue":["z5_rogue_crystal_fang_ring","z5_rogue_shard_pendant","z5_rogue_prism_necklace","z5_rogue_glass_edge_band","z5_rogue_core_charm","z5_rogue_bright_fang_ring","z5_rogue_veil_necklace","z5_rogue_facet_ring","z5_rogue_crystal_short_pendant"],"mage":["z5_mage_crystal_ring","z5_mage_prism_pendant","z5_mage_shard_necklace","z5_mage_core_charm","z5_mage_light_well_ring","z5_mage_deep_crystal_necklace","z5_mage_facet_band","z5_mage_glow_pendant","z5_mage_heart_crystal_charm"],"archer":["z5_archer_crystal_ring","z5_archer_prism_necklace","z5_archer_shard_pendant","z5_archer_core_band","z5_archer_light_string_charm","z5_archer_deep_crystal_necklace","z5_archer_facet_ring","z5_archer_glow_pendant","z5_archer_heartstring_charm"]},"equipment":["z5_crystal_tower_shield","z5_crystal_wraps","z5_crystal_tome","z5_crystal_boots","z5_crystal_helm"]}];
// Only joined members are options. Zone 1 skips the who-roll and stays hero-only on revisits.
function chestRecipient(zone,party,r){const members=Array.isArray(party)&&party.length?party:[{name:"Hero",cls:"warrior"}];
 const recipients=zone===1?members.slice(0,1):members,recipient=recipients.length===1?0:Math.floor(r()*recipients.length);
 return {recipient,who:recipients[recipient]};}
function treasure(zone,seed,plvl,party){const r=rng(seed),kind=["equipment","gold","jewelry"][Math.floor(r()*3)];
 if(kind==="gold")return {kind,tier:zone,gold:40*zone*zone,items:[]};
 const equipmentKind=kind==="jewelry"?null:["weapon","armor","equipment"][Math.floor(r()*3)];
 if(kind==="jewelry"||equipmentKind!=="equipment"){
  const {recipient,who}=chestRecipient(zone,party,r),listKind=kind==="jewelry"?"jewelry":equipmentKind,pool=ZONE_GEAR[zone][listKind][gearCls(who.cls)];
  return {kind,tier:zone,equipmentKind,recipient,forName:who.name,forClass:who.cls,gold:0,items:[pool[Math.floor(r()*pool.length)]]};
 }
 const pool=ZONE_GEAR[zone][equipmentKind];
 return {kind,tier:zone,equipmentKind,gold:0,items:[pool[Math.floor(r()*pool.length)]]};}
const SLOTS=["weapon","offhand","helmet","chest","gloves","boots","acc1","acc2"];
function canEquip(c,id,slot){const it=ITEMS[id];if(!it)return false;const want=slot.startsWith("acc")?"acc":slot;if(it.slot!==want)return false;
 if(it.a&&it.a>armorCap(c))return false;
 if(it.t){const R=RACES[c.race];if(!CLASSES[c.cls].weapons.includes(it.t)&&!R.anyWeapon)return false;if(it.t==="staff"&&!CLASSES[c.cls].magic)return false;}
 if(slot==="offhand"&&(ITEMS[c.equip.weapon]||{}).t==="bow")return false;
 return true;}
function equip(c,id,slot,bagIdx){if(!canEquip(c,id,slot))return false;const k=(bagIdx!=null&&c.bag[bagIdx]===id)?bagIdx:c.bag.indexOf(id);if(k<0)return false;const old=c.equip[slot];c.bag.splice(k,1);const u=Array.isArray(c.bagUid)?(c.bagUid.splice(k,1)[0]|0):0;const oldU=c.equipUid?(c.equipUid[slot]|0):0;if(old){c.bag.push(old);if(Array.isArray(c.bagUid))c.bagUid.push(oldU);else if(oldU){c.bagUid=new Array(c.bag.length-1).fill(0);c.bagUid.push(oldU);}}c.equip[slot]=id;if(c.equipUid||u){c.equipUid=c.equipUid||{};c.equipUid[slot]=u;}return true;}
function unequip(c,slot){const old=c.equip[slot];if(!old||!canCarry(c,old))return false;const oldU=c.equipUid?(c.equipUid[slot]|0):0;c.equip[slot]=null;if(c.equipUid)c.equipUid[slot]=0;c.bag.push(old);if(Array.isArray(c.bagUid))c.bagUid.push(oldU);else if(oldU){c.bagUid=new Array(c.bag.length-1).fill(0);c.bagUid.push(oldU);}return true;}
// monsters per zone (zone 1 weakest .. zone 5 highest). Same lists as the design sheet.
const MONSTERS=[null,
 ["Rat","Slime","Big bug","Cave bat","Giant spider","Mud toad","Fungus creeper","Cave crayfish","Glowworm","Blind cave mole"],
 ["Goblin","Orc","Fairy","Kobold","Wild boar","Pixie swarm","Hobgoblin brute","Hollow treant","Giant wasp","Strangle vine"],
 ["Centaur","Werewolf","Skeleton","Ghoul","Harpy","Dire wolf","Wraith","Pale banshee","Grave mimic","Bone crawler"],
 ["Minotaur","Griffin","Lizard man","Stone gargoyle","Manticore","Ogre warlord","Giant scorpion","Lamia","Ember hellhound","Bronze cyclops"],
 ["Basilisk","Dragon","Hydra","Wyvern","Chimera","Salamander","Shadow drake","Ash phoenix","Gorgon","Grave behemoth"]];
const ZONE_HP_SCALE=[0,1,2.2,3.12,2.15,1.9],ZONE_ATK_SCALE=[0,1,1.1,0.918,0.855,0.62],ZONE_MUL=[0,1,1.3,1.7,2.2,2.8],ZONE_TOUGH0={hp:1,atk:1},ZONE_TOUGH={1:{hp:1,atk:1},2:{hp:1.05,atk:1.05},3:{hp:1.10,atk:1.10},4:{hp:1.15,atk:1.15},5:{hp:1.20,atk:1.20}}/* t2404u: zone 3 a bit harder (HP and hits only; XP and drops unchanged). t2419u: zone 4 gets its difficulty from MECH, see above. VER 88 (t2409u content pass): zone 4 plain hits 10% softer, because the new mechanics below now carry more of the difficulty (HP unchanged) */,ZONE_MINLVL=[0,1,10,20,30,40],ZONE_MAXLVL=[0,10,20,30,40,50];
// Rows align with MONSTERS: role, HP/ATK/DEF multipliers, optional armor penetration.
const ROLES=[null,
 [["scavenger",.65,.78,.40],["gel tank",1.55,.62,1.30],["shell guard",1.05,.85,1.80],["darting hunter",.70,1.12,.55],["ambusher",.90,1.35,.80],["bulwark",1.35,.80,1.55],["spore caster",.85,1.10,.65,.45],["claw snapper",1.05,1.00,1.45],["lumen caster",.80,1.15,.60,.40],["burrower",1.20,.90,1.20]],
 [["raider",.95,1.02,.90],["berserker",1.25,1.28,.70],["spell striker",.65,1.20,.55,.55],["skirmisher",.80,1.05,1.15],["charger",1.30,1.35,.65],["arcane swarm",.70,1.45,.40,.35],["brute tank",1.65,.95,1.65],["root tank",1.50,.85,1.50],["stinging darter",.75,1.30,.60],["grasping caster",.90,1.10,1.00,.30]],
 [["lancer",1.05,1.15,.85],["ravager",1.25,1.35,.65],["bone guard",.85,.90,1.90],["devourer",1.40,1.05,.75],["winged striker",.75,1.35,.55],["pack hunter",.90,1.45,.70],["spectral caster",.70,1.10,1.30,.65],["keen caster",.75,1.20,1.10,.50],["lure guard",1.15,.95,1.70],["crypt scavenger",.95,1.25,.80]],
 [["breaker",1.20,1.25,.80],["diver",.95,1.40,.75],["scale guard",1.10,1.00,1.65],["stone tank",1.65,.75,2.00],["barbed ambusher",.85,1.45,.65],["warlord",1.50,1.15,1.20],["pincer guard",1.00,1.10,1.80],["coil striker",1.00,1.30,1.10],["ember hunter",.90,1.40,.75],["one-eyed breaker",1.45,.95,1.55]],
 [["gaze caster",.90,1.10,1.10,.50],["fire devastator",1.25,1.45,1.20,.25],["many-headed tank",1.80,1.10,.90],["sky assassin",.85,1.55,.70],["hybrid striker",1.15,1.25,1.30],["flame caster",.80,1.30,.85,.60],["shadow hunter",1.00,1.40,1.00,.40],["cinder caster",.90,1.40,.85,.35],["serpent gaze",1.05,1.20,1.05,.45],["plated bulk",1.60,1.15,1.15]]];
// Jeremy t2419u/t2409u: zone 4 asks for more strategy, not just more HP. Each kind has one mechanic (index = kind):
// scales/stone/shell turn plain Attack (skills get through; stone also blunts physical skills, magic is full);
// venom keeps hurting until someone heals; the war cry makes the others hit harder while the warlord stands (target choice);
// the charge hits the whole party every third round after a warning (Defend/Rally halve it). Zones 1-3 have no mechanics.
const MECH={4:["charge","dive","scales","stone","venom","warcry","shell","scales","venom","stone"],5:["gaze","breath","regrow","dive","hide","burn","veil","burn","gaze","hide"]}/* v114 new monsters: slots 7-9 reuse existing keys (sa-new-monsters-spec 2.1) */,ARMOR={scales:.5,stone:.45,shell:.5,hide:.5,iron:.5},STONE_SKILL=.8,VENOM_PCT=.06,VENOM_ROUNDS=3,WARCRY=1.2,CHARGE=.8;/* VER 88: charge .6 -> .8, so Defend/Rally on the warning matters more */
// t2409u zone 4 content pass (VER 88), on top of the list above; still zone 4 only, no HP added anywhere:
// dive: the Griffin always dives at the member with the lowest share of health and hits harder on anyone under half (keep the party healed);
// scales: the Lizard man's scales also throw spells back: a spell does half and the caster takes some of it (weapon skills work best);
// warcry: under 30% health the Ogre warlord is enraged and hits much harder (finish it with a strong skill, or Defend);
// shell: while the Giant scorpion stands, it shields the other monsters from part of every hit (beat the scorpion first).
const DIVE=1.35,DIVE_LOW=.5,REFLECT_KEEP=.5,REFLECT_BACK=.3,ENRAGE_AT=.3,ENRAGE=1.6,GUARD=.5;
// Jeremy t2721u: zone 5 (same idea as zone 4: strategy, not more HP). One mechanic per kind (index = kind), reusing zone 4 rules where they fit:
// gaze (Basilisk) / breath (Dragon): a warned party-wide blow every third round, like the charge (Defend/Rally/Smoke Veil halve it);
// regrow (Hydra): heals each round unless a skill or spell hit it that round (plain Attack cannot keep up);
// dive (Wyvern): the zone 4 Griffin rule; hide (Chimera): plain blows do half, skills get through;
// burn (Salamander): like venom, keeps burning until someone heals; veil (Shadow drake): shields the others like the Giant scorpion (beat it first).
// Iron Golem (boss, t2721u; retuned t2732u, see golemChip/golemBlow): iron skin, so a plain Attack only chips a fixed share of its max HP; after each sweep it locks its eye on the member with the lowest DEF and smashes them
// the next round (that member should Defend, or be healed); under 30% health its core blazes and it hits harder (strong skills, crafted buffs).
const GAZE=.75,BREATH=.8,REGROW=.1,BURN_PCT=.07,BURN_ROUNDS=3,GOLEM_FOCUS=1.55,GOLEM_RAGE_AT=.3,GOLEM_RAGE=1.3,GOLEM_CHIP=.00798,GOLEM_HIT=.2875,GOLEM_SWEEP=.184,GOLEM_SMASH=1.035;/* t2732u (VER 105): hp 15000 -> 21000; plain Attack chips GOLEM_CHIP of max HP; blows take GOLEM_HIT/SWEEP/SMASH of the target's max HP (GOLEM_FOCUS kept
 for old callers, no longer used). tests/t2732u_golem_balance_sim.js: attack-only at L50 with best zone 5 gear 4.1-6.3% for all 56 party mixes (2000 fights each, mean 5.0%).
 tests/t2721u_playtest_zone5.js: Golem 95.2% sensible with a final-fight kit (was 95.2%), 63.7% --no-kit (was 32.8%); zone 5 attack-only 23.8% (zone 4 27.4%), unchanged */
const MECH_TEXT={scales:"Its scales turn plain blows. Skills get through!",stone:"Stone skin! Plain blows barely scratch it. Magic works best.",shell:"The shell turns plain blows. Skills get through!",
 reflect:"Its scales throw the spell back! Weapon skills work best.",guarded:"The Giant scorpion shields it. Beat the scorpion first!",
 hide:"Its thick hide turns plain blows. Skills get through!",iron:"Iron skin! Plain blows only chip it. Use skills!",veiled:"The Shadow drake's veil shields it. Beat the drake first!"};
const SHIELDS={shell:1,veil:1};
// t2409u: is this monster shielded by another living Giant scorpion right now?
function guarded(F,m){return !SHIELDS[m.mech]&&F.m.some(o=>o!==m&&o.hp>0&&SHIELDS[o.mech]);}
// which line to show for a shielded hit (zone 4 text unchanged)
function guardText(F,m){return F.m.some(o=>o!==m&&o.hp>0&&o.mech==="shell")?MECH_TEXT.guarded:MECH_TEXT.veiled;}
// Jeremy t2732u: iron skin. A plain Attack on the Golem only knocks a chip off its iron: a small share of its max HP (+-15%), the same
// for every level-50 hero whatever their power (less below level 50: x level/50), and it never crits. Skills and spells hit as before. Attack-only is ~5% at L50 for every party mix.
function golemChip(m,c,r,dm){return Math.max(1,Math.round(m.max*GOLEM_CHIP*(dm==null?1:dm)*Math.min(1,c.lvl/50)*(0.85+0.3*r)));}
// Jeremy t2732u: crushing blows. Each Golem blow takes a share of the target's max HP (+-15%), whatever their DEF or race:
// a plain hit GOLEM_HIT, the warned sweep GOLEM_SWEEP on everyone, the smash on the member its eye locked on GOLEM_SMASH (an
// undefended smash nearly knocks anyone out). Enraged blows x GOLEM_RAGE. Defend halves a blow, as before.
// Below level 50 a blow hurts more (x 50/level: the Golem is level 50). Share of the base (Normal) max HP, scaled by the difficulty's monster attack, so Story (x2 HP, x0.5 attack) and Hard (x1.5) keep their gap.
function golemBlow(c,share,rage,r){return Math.max(1,Math.round(maxHp(c,1)*share*Math.pow(Math.max(1,50/Math.max(1,c.lvl)),4)*(rage?GOLEM_RAGE:1)*(0.85+0.3*r)));}
function golemRage(m){return !!(m&&m.boss&&m.hp>0&&m.hp<=m.max*GOLEM_RAGE_AT);}
function enraged(m){return m.mech==="warcry"&&m.hp>0&&m.hp<=m.max*ENRAGE_AT;}
// short status shown next to a zone 4 monster's name in the fight (target list and enemy line); "" for every other monster
function monTag(F,m){if(!m||m.hp<=0)return "";if(SHIELDS[m.mech]&&F.m.some(o=>o!==m&&o.hp>0))return "shields others";if(F&&guarded(F,m))return "shielded";if(enraged(m)||golemRage(m))return "enraged";return "";}
// Jeremy t1968u: toughest fight. Near-max level-50 party wins with ease; a not-maxed party needs Defend on the wind-up, heals and focus. (was hp 23000, atk 255, def 145)
const BOSS={n:"Iron Golem",role:"crystal sentinel",hp:80000,atk:230,def:600,boss:true};
function makeBoss(diff){const d=DIFF[diff]||DIFF.normal;return Object.assign({},BOSS,{zone:5,kind:7,lvl:50,max:BOSS.hp,atk:BOSS.atk*d.matk,mech:"iron"});}
/* t3335u phase 3: combo = class-combo scale (Easy more, Hard less); golemChip = the Golem plain-Attack chip x GOLEM_CHIP, tuned so an
   attack-only L50 party wins about 5% on every difficulty (briefs/t3335u/p3-logs/boss-table.md) */
const DIFF={story:{hp:2,matk:0.5,name:"Story",combo:1.5,golemChip:0.3458},normal:{hp:1,matk:1,name:"Normal",combo:1,golemChip:1},hard:{hp:1,matk:1.5,name:"Hard",combo:0.5,golemChip:1.13}};
function partyLevel(party){return Math.round(party.reduce((t,c)=>t+c.lvl,0)/party.length);}
// centre factor: 0 at the edge of the maze, 1 at the centre (cell distance from centre / half size)
function centreFactor(x,y,n){const h=(n-1)/2;return Math.max(0,1-Math.max(Math.abs(x-h),Math.abs(y-h))/h);}
function monsterLevel(zone,plvl,cf){return Math.min(ZONE_MAXLVL[zone],Math.max(ZONE_MINLVL[zone],plvl)+Math.round(3*(cf||0)));}
function makeMonster(zone,idx,plvl,cf,diff){const L=monsterLevel(zone,plvl,cf),m=ZONE_MUL[zone],d=DIFF[diff]||DIFF.normal,k=idx%MONSTERS[zone].length,nm=MONSTERS[zone][k],v=ROLES[zone][k];
 const hp=Math.round((16+9*L)*m*v[1]*ZONE_HP_SCALE[zone]);return {n:nm,role:v[0],zone,kind:k,lvl:L,hp,max:hp,atk:Math.round((5+2.1*L)*m*d.matk*v[2]*ZONE_ATK_SCALE[zone]*10)/10,def:Math.round(L*0.7*m*v[3]),pierce:v[4]||0,boss:false,...((MECH[zone]||[])[k]?{mech:MECH[zone][k]}:{})};}
function rng(seed){let a=seed>>>0;return function(){a=(a+0x6D2B79F5)>>>0;let t=a;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296;};}
function encounter(zone,plvl,cf,diff,seed,party){const r=rng(seed),k=1+Math.floor(r()*3),out=[];for(let i=0;i<k;i++)out.push(makeMonster(zone,Math.floor(r()*MONSTERS[zone].length),plvl,cf,diff));
 // Jeremy t1965u/t1966u: hallway foes that are weak next to the party's current stats may come as a pack of up to four.
 // Size is chosen from how fast the party would beat them and how hard they hit; it is not always four. Rooms/boss never pass a party.
 if(Array.isArray(party)&&party.length&&k<4){const alive=party.filter(c=>c.hp>0);if(alive.length){
  const dmgOn=m=>alive.reduce((t,c)=>t+Math.max(1,power(c)-m.def*0.5),0),avgHp=alive.reduce((t,c)=>t+maxHp(c,(DIFF[diff]||DIFF.normal).hp),0)/alive.length,avgDef=alive.reduce((t,c)=>t+defense(c),0)/alive.length;
  const cost=m=>m.hp/dmgOn(m)+Math.max(1,m.atk-avgDef*0.5)/avgHp*4,weak=m=>cost(m)<=1.2;
  if(out.every(weak)){const r2=rng((seed^0x2c1b3c6d)>>>0);let budget=0.8+r2()*3.4,used=out.reduce((t,m)=>t+cost(m),0);
   while(out.length<4){const m=makeMonster(zone,Math.floor(r2()*MONSTERS[zone].length),plvl,cf,diff);if(!weak(m)||used+cost(m)>budget)break;used+=cost(m);out.push(m);}}}}
 return out;}
// Jeremy t1850u: one derived-seed room roll; keep the hallway roster RNG untouched.
function roomEncounter(zone,plvl,cf,diff,seed){const profile=Math.floor(rng((seed^0x72f34a15)>>>0)()*3),hpMul=profile===0?1.5:profile===1?1.15:1.45,atkMul=profile===0?1.05:profile===1?1.2:1.15;
 return encounter(zone,plvl,cf,diff,seed).map(m=>Object.assign(m,{hp:m.hp*hpMul,max:m.max*hpMul,atk:m.atk*atkMul,room:true,roomProfile:profile}));}
function loot(zone,seed){const r=rng(seed^0x5bd1e995),gold=Math.round((4+r()*8)*ZONE_MUL[zone]*zone),J=["j_tooth","j_bone","j_scale","j_horn","j_gem"],junk=[];if(r()<0.6)junk.push(J[Math.min(4,Math.floor(r()*2)+zone-1)]);return {gold,junk};}
// one hit: attacker power vs defender defense, +-15% spread
function hit(pw,def,r){return Math.max(1,Math.round((pw-def*0.5)*(0.85+0.3*r)));}
// --- fight engine (used by the screen and by tests) ---
function Fight(party,mons,diff,seed){this.p=party;this.m=mons;this.d=DIFF[diff]||DIFF.normal;this.r=rng(seed);this.cr=rng((seed^0x3c6ef372)>>>0);this.sr=rng((seed^0x6a09e667)>>>0);this.guard=new Set();this.log=[];this.over=null;this.turn=0;}
// t2360u: rogue/archer crit roll on its own stream, so every other roll in a seeded fight stays the same
Fight.prototype.combo=function(c){return comboOf(c,this.d);};/* t3335u phase 3 (tests may switch it off by replacing this method) */
Fight.prototype.crit=function(c,d,bc){const ci0=this.p.indexOf(c),gb0=this.gbuf&&this.gbuf[ci0];const p=Math.min(0.95,critChance(c)+this.combo(c).crit+(gb0&&gb0.fx==="eagle"&&gb0.t>0?0.2:0)+(bc||0)+countSp(c,"S3")*0.06);/* v114: bc = fx "crit" bonus; S3 Keen +6pp */if(p<=0)return [d,false];return this.cr()<p?[Math.round(d*CRIT_MUL),true]:[d,false];};
/* t3335u phase 3: physical damage from the combo, and the mage spell crit (own crit stream; no roll when the chance is 0) */
Fight.prototype.physMul=function(c){const b=this.combo(c).dmg;return b>0?1+b:1;};
Fight.prototype.spell=function(c,d,bc){const b=this.combo(c);if(b.mdmg>0)d=Math.max(1,Math.round(d*(1+b.mdmg)));const sp3=countSp(c,"S3")*0.06,mc=(bc>0||sp3>0)?Math.min(0.95,b.mcrit+(bc||0)+sp3):b.mcrit;/* v114: bc = fx "crit" bonus; S3 Keen +6pp */if(mc>0&&this.cr()<mc)return [Math.round(d*MCRIT_MUL),true];return [d,false];};
/* t3335u: the normal crit roll still runs (the crit RNG stream stays the same); a hidden member's hit is then a sure x2.0 critical */
Fight.prototype.hitCrit=function(ci,c,d,bc,hb){const x=this.crit(c,d,bc);return this.hidden&&this.hidden.has(ci)?[Math.round(d*(((this.hiddenMul&&this.hiddenMul[ci])||HIDE_MUL)+(hb||0))),true]:x;};/* v114: hb = heartseeker stealth bonus */
Fight.prototype.isHidden=function(ci){return !!(this.hidden&&this.hidden.has(ci));};
Fight.prototype.alive=function(a){return a.filter(x=>x.hp>0);};
Fight.prototype.act=function(ci,cmd,arg,targ,ally){ // one hero action. returns text
 const c=this.p[ci],r=this.r;if(this.over||!c||c.hp<=0)return "";let t="";const foes=this.alive(this.m);const tg=foes.includes(this.m[targ])?this.m[targ]:foes[0];
 const wasHid=this.isHidden(ci);
 if(cmd==="attack"){let [dmg,cr]=tg.mech==="iron"?[golemChip(tg,c,r(),this.d.golemChip),false]:this.hitCrit(ci,c,hit(power(c)*this.physMul(c),tg.def*(this.mfx&&this.mfx.get(tg)&&this.mfx.get(tg).brk?0.7:1),r()));if(wasHid){this.hidden.delete(ci);if(this.hiddenMul)delete this.hiddenMul[ci];}const iron=tg.mech==="iron",ar=iron?0:ARMOR[tg.mech],gd=guarded(this,tg);if(ar)dmg=Math.max(1,Math.round(dmg*ar));if(gd)dmg=Math.max(1,Math.round(dmg*GUARD));tg.hp=Math.max(0,tg.hp-dmg);t=c.name+(wasHid?" strikes from hiding and hits ":" hits ")+tg.n+" for "+dmg+(cr?". Critical hit!":"")+(ar||iron?". "+MECH_TEXT[tg.mech]:"")+(gd?". "+guardText(this,tg):"");const s1=countSp(c,"S1");if(s1>0&&dmg>0&&tg.hp>0&&tg.mech!=="iron"&&this.sr()<(1-Math.pow(0.88,s1))){this.mfx=this.mfx||new Map();const o=this.mfx.get(tg)||{};if(!(o.stg>0)){o.stg=1;o.stgMul=0.8;}else{o.stg=Math.max(o.stg,1);o.stgMul=Math.min(o.stgMul||0.8,0.8);}this.mfx.set(tg,o);t+=" Staggered!";}const s2=countSp(c,"S2");if(s2>0&&dmg>0&&c.hp>0){const lh=Math.round(dmg*0.04*s2);if(lh>0){const w0=c.hp;c.hp=Math.min(maxHp(c,this.d.hp),c.hp+lh);if(c.hp>w0)t+=" Leeched +"+(c.hp-w0)+" HP.";}}}
 else if(cmd==="skill"){const s=skillDef(c,arg);/* t3335u: only the active 5; MP and power by rank; skillDef also applies the Knight/Berserker gate */if(!s||!activeOf(c).includes(arg)||c.mp<skillMp(c,s))return this.act(ci,"attack",null,targ);const paidMp=skillMp(c,s);c.mp-=paidMp;const rk=skillRank(c,s.id),sp=rankPow(s,rk);/* v114: rk read once per cast */
  if(s.k==="heal"){/* t3350u: the player picks who Mend heals (ally = party index); with no pick it still heals the living member with the lowest HP share. The message names who was healed and the HP really gained (after the max-HP cap). */
   const pick=Number.isInteger(ally)&&this.p[ally]&&this.p[ally].hp>0?this.p[ally]:null,w=pick||this.alive(this.p).sort((a,b)=>a.hp/maxHp(a,this.d.hp)-b.hp/maxHp(b,this.d.hp))[0],h=Math.round(magicPower(c)*sp),was=w.hp;w.hp=Math.min(maxHp(w,this.d.hp),w.hp+h);t=c.name+" casts "+s.n+" on "+(w===c?"self":w.name)+": +"+(w.hp-was)+" HP ("+w.hp+"/"+maxHp(w,this.d.hp)+")"+this.cureText(w);
   if(s.fx==="splash"){/* v114 greatmend: splash 35/45/55% of the heal to the other living allies; R2+ also cures their venom/burn */
    const sh=Math.round(h*[0,0.35,0.45,0.55][rk]);let n2=0,g2=0,cu="";this.p.forEach(x=>{if(x===w||x.hp<=0)return;const w0=x.hp;x.hp=Math.min(maxHp(x,this.d.hp),x.hp+sh);n2++;g2+=x.hp-w0;if(rk>=2)cu+=this.cureText(x);});
    if(n2)t+=(/[.!]$/.test(t)?" ":". ")+"Splashes +"+g2+" HP to "+n2+" other"+(n2>1?"s":"")+cu;}}
  else if(s.k==="guard"){this.p.forEach((x,i)=>this.guard.add(i));t=c.name+" uses "+s.n;/* t3335u: Smoke Veil and Vanish (hide:1) also hide the rogue until her next hit */if(s.hide&&c.cls==="rogue"){(this.hidden=this.hidden||new Set()).add(ci);t+=". "+c.name+" is hidden";}if(s.fx==="vanish"&&c.cls==="rogue"){this.hiddenMul=this.hiddenMul||{};this.hiddenMul[ci]=2.3;if(this.cure(c))t+=". The venom is gone.";}if(s.fx==="bulwark"||s.fx==="eagle"){(this.gbuf=this.gbuf||{})[ci]={fx:s.fx,t:3};}
    if(s.id==="lastbastion"){this.cover={ci,t:2};t+=". "+c.name+" covers the party from the smash for 2 rounds";}/* WO-SA-SKILLS-42-48-50 */
   if(s.fx==="ward"&&(s.id==="oathguard"||s.id==="sanctuary")){/* WO-SA-SKILLS-42-48-50: all living allies warded for 2 turns at every rank; Sanctuary also cures venom/burn on all living allies */
     this.gbuf=this.gbuf||{};const pct=[0,0.25,0.35,0.45][rk];this.p.forEach((x,i)=>{if(x.hp>0)this.gbuf[i]={fx:"ward",t:2,pct};});t+=". The whole party is warded";
     if(s.id==="sanctuary"){let cu="";this.p.forEach(x=>{if(x.hp>0){const q=this.cureText(x);if(q)cu+=(cu?" ":"")+q.slice(2);}});if(cu)t+=". "+cu;}}
    else if(s.fx==="ward"){/* v114: reflect 25/35/45% for 3 turns; R1 caster, R2 caster + lowest-HP living ally, R3 every living ally */
    this.gbuf=this.gbuf||{};const pct=[0,0.25,0.35,0.45][rk],put=i=>{this.gbuf[i]={fx:"ward",t:3,pct};};put(ci);
    if(rk===2){const o=this.p.map((x,i)=>i).filter(i=>i!==ci&&this.p[i].hp>0).sort((a,b)=>this.p[a].hp/maxHp(this.p[a],this.d.hp)-this.p[b].hp/maxHp(this.p[b],this.d.hp)||a-b);if(o.length){put(o[0]);t+=". "+this.p[o[0]].name+" is warded too";}}
    if(rk>=3){this.p.forEach((x,i)=>{if(x.hp>0)put(i);});t+=". The whole party is warded";}}}
  else{const list=s.all?foes:[tg],pierce=s.fx==="pierce",hits=s.fx==="multi"?(s.hits||1):1,hm=s.fx==="multi"?(hits>=3?[0,0.36,0.38,0.40]:[0,0.52,0.55,0.58])[rk]:1;
   const pw=(s.k==="magic"?magicPower(c):power(c))*sp*hm,bc=s.fx==="crit"?[0,0.2,0.3,0.4][rk]:0,hb=s.id==="heartseeker"&&wasHid?0.25:0;/* v114 tactical fx */
   let tot=0,crit=false,back=0,gd=false,gt="",anyKill=false,spStg=false;const s1=countSp(c,"S1"),pre=new Map();list.forEach(f=>pre.set(f,{psn:!!(this.mfx&&this.mfx.get(f)&&this.mfx.get(f).psn>0),hp:f.hp}));
   list.forEach(f=>{for(let hh=0;hh<hits&&f.hp>0;hh++){
   let dfd=f.def*(this.mfx&&this.mfx.get(f)&&this.mfx.get(f).brk?0.7:1);if(pierce)dfd*=1-[0,0.40,0.55,0.70][rk];/* v114 pierce: ignores 40/55/70% DEF */
   let d=hit(s.k==="magic"?pw:pw*this.physMul(c),dfd,r());if(s.k==="magic"){const x=this.spell(c,d,bc);d=x[0];crit=crit||x[1];}if(s.k!=="magic"){const x=this.hitCrit(ci,c,d,bc,hb);d=x[0];crit=crit||x[1];if(f.mech==="stone"&&!pierce)d=Math.max(1,Math.round(d*STONE_SKILL));}
   else if(f.mech==="scales"&&!pierce){back+=Math.round(d*REFLECT_BACK);d=Math.max(1,Math.round(d*REFLECT_KEEP));}/* v114 starfall pierce bypasses the scales reflect */
   if(s.id==="venomfang"&&pre.get(f).psn)d=Math.max(1,Math.round(d*[1,1.2,1.3,1.4][rk]));/* v114 venomfang combo vs already poisoned */
    if(s.id==="fangfinish"&&pre.get(f).psn)d=Math.max(1,Math.round(d*[1,1.15,1.20,1.25][rk]));/* WO-SA-SKILLS-42-48-50 Fang Finish vs poisoned */
    if(s.id==="bloodtoll"||s.id==="ruinousend"){const mh=maxHp(c,this.d.hp),mm=mh>0?Math.max(0,Math.min(1,1-c.hp/mh)):0;d=Math.max(1,Math.round(d*(1+(s.id==="bloodtoll"?0.20:0.25)*mm)));}/* missing-HP scaling, b 0.20 / 0.25 at every rank *//* v114 venomfang combo vs already poisoned */
   if((s.fx==="execute"||s.fx2==="execute")&&pre.get(f).hp<=f.max*0.4)d=Math.max(1,Math.round(d*[1,1.25,1.35,1.45][rk]));/* v114 execute vs <=40% max HP */
   if(guarded(this,f)&&s.id!=="comet"){gd=true;gt=guardText(this,f);d=Math.max(1,Math.round(d*GUARD));}/* v114 comet ignores shell/veil shields */
   if(f.mech==="regrow")f.cut=1;f.hp=Math.max(0,f.hp-d);tot+=d;if(s1>0&&d>0&&f.hp>0&&f.mech!=="iron"&&this.sr()<(1-Math.pow(0.88,s1))){this.mfx=this.mfx||new Map();const o=this.mfx.get(f)||{};if(!(o.stg>0)){o.stg=1;o.stgMul=0.8;}else{o.stg=Math.max(o.stg,1);o.stgMul=Math.min(o.stgMul||0.8,0.8);}this.mfx.set(f,o);spStg=true;}}});
   list.forEach(f=>{if(pre.get(f).hp>0&&f.hp<=0)anyKill=true;});
  // t2409u: a reflected spell hurts the caster but never knocks them out on its own
  if(back>0){back=Math.min(back,c.hp-1);if(back>0)c.hp-=back;}
  if(wasHid&&s.k==="phys"&&s.id!=="nightsend"){this.hidden.delete(ci);if(this.hiddenMul)delete this.hiddenMul[ci];}
  const sfx=[];/* v114: status text is appended AFTER t is built (fixes the old L676-677 overwrite that dropped it) */
  const isBrk=s.fx==="break"||s.fx2==="break",isPsn=s.fx==="poison",isStg=s.fx==="stagger";
  if(isBrk||isPsn||isStg){this.mfx=this.mfx||new Map();const dur=(s.all?(rk>=2?3:2):(rk>=2?4:3))+(s.id==="venommark"?1:0);/* Venom Mark: poison lasts 1 turn longer */let any=false;list.forEach(f=>{if(f.hp>0){any=true;const o=this.mfx.get(f)||{};
    if(isBrk)o.brk=s.fx2==="break"?3:dur;if(isPsn)o.psn=dur;if(isStg){o.stg=rk===3?2:1;o.stgMul=[1,0.8,0.75,0.7][rk];}this.mfx.set(f,o);}});
   {if(isBrk)sfx.push("Armor broken!");if(isPsn)sfx.push("Poisoned!");if(isStg)sfx.push("Staggered!");}}
  if(s.id==="fangfinish"){const o=this.mfx&&tg&&this.mfx.get(tg);if(tg&&tg.hp>0&&pre.get(tg)&&pre.get(tg).psn&&o&&o.psn>0){o.psn=rk>=2?5:4;sfx.push("Poison refreshed!");}}/* Fang Finish refreshes poison to 4/5/5 */
   if(s.id==="nightsend"){const o=this.mfx&&tg&&this.mfx.get(tg);if(tg&&tg.hp>0&&pre.get(tg)&&pre.get(tg).psn&&o&&o.psn>0){const pd=Math.max(1,Math.round(tg.max*0.06*(tg.boss?0.5:1)));tg.hp=Math.max(0,tg.hp-2*pd);o.psn=0;if(!(o.brk>0)&&!(o.stg>0))this.mfx.delete(tg);sfx.push("Poison burst for "+(2*pd)+"!");this.check();}}/* Night's End: 2 poison ticks at once, then the poison ends */
   if(s.fx==="drain"||s.fx2==="drain"){const mh=maxHp(c,this.d.hp),w0=c.hp;if(c.hp>0)c.hp=Math.min(mh,c.hp+Math.round(tot*[0,0.20,0.25,0.30][rk]));sfx.push("Drained +"+(c.hp-w0)+" HP");if(rk===3){const cu=this.cureText(c);if(cu)sfx.push(cu.slice(2));}}
  if(s.fx==="siphon"&&tot>0){const rf=Math.round(paidMp*([0,0.25,0.35,0.45][rk]+(anyKill?0.15:0))),m0=c.mp;c.mp=Math.min(maxMp(c),c.mp+rf);sfx.push("+"+(c.mp-m0)+" MP");}
  if(s.id==="nightfall"&&wasHid){const m0=c.mp;c.mp=Math.min(maxMp(c),c.mp+Math.round(paidMp*0.30));sfx.push("+"+(c.mp-m0)+" MP");}
  if(s.fx==="fortify"){(this.gbuf=this.gbuf||{})[ci]={fx:"bulwark",t:rk};sfx.push("+25% DEF");}
  if(s.fx2==="eagle"){(this.gbuf=this.gbuf||{})[ci]={fx:"eagle",t:rk>=2?2:1};sfx.push("Eagle Stance!");}
  t=c.name+(wasHid&&s.k==="phys"?" strikes from hiding with ":" uses ")+s.n+" for "+tot+(crit?". Critical hit!":"")+(back>0?". "+MECH_TEXT.reflect+" "+c.name+" takes "+back:"")+(gd?". "+gt:"");
  if(spStg&&!sfx.includes("Staggered!"))sfx.push("Staggered!");const s2=countSp(c,"S2");if(s2>0&&tot>0&&c.hp>0){const lh=Math.round(tot*0.04*s2);if(lh>0){const w0=c.hp;c.hp=Math.min(maxHp(c,this.d.hp),c.hp+lh);if(c.hp>w0)sfx.push("Leeched +"+(c.hp-w0)+" HP");}}if(sfx.length)t+=(/[.!]$/.test(t)?" ":". ")+sfx.join(" ");}}
 else if(cmd==="item"){const id=arg,k=c.bag.indexOf(id),it=ITEMS[id];if(it&&it.revive){const tg=this.p[targ];if(k<0||!tg||tg.hp>0)return "";c.bag.splice(k,1);if(Array.isArray(c.bagUid)&&k<c.bagUid.length)c.bagUid.splice(k,1);tg.hp=Math.max(1,Math.round(maxHp(tg,this.d.hp)*it.revive));t=c.name+" uses "+it.n+": "+tg.name+" is back up!";}else{const who=this.p[targ!=null&&this.p[targ]&&this.p[targ].hp>0?targ:ci];if(k<0||!it||it.slot!=="use")return "";c.bag.splice(k,1);if(Array.isArray(c.bagUid)&&k<c.bagUid.length)c.bagUid.splice(k,1);
  const h=useEffect(who,it,this.d.hp);t=c.name+" uses "+it.n+(it.heal?": +"+h:"")+(it.heal?this.cureText(who):"");}}
 else if(cmd==="defend"){this.guard.add(ci);t=c.name+" defends";}
 else if(cmd==="run"){if(this.m.some(x=>x.boss)){t="Can't run!";}else if(r()<0.6){this.over="ran";t="The party ran away";}else t="Couldn't get away";}
 this.log.push(t);this.check();return t;};
Fight.prototype.cure=function(c){const ci=this.p.indexOf(c);if(!this.venom||!this.venom[ci])return false;delete this.venom[ci];return true;};
Fight.prototype.cureText=function(c){const ci=this.p.indexOf(c),v=this.venom&&this.venom[ci];if(!v)return "";delete this.venom[ci];return v.k==="burn"?". The fire is out.":". The venom is gone.";};
Fight.prototype.monstersTurn=function(){this.motionHits=[];if(this.over)return [];const out=[];
 // t2419u venom ticks first; venom alone never knocks anyone out, and any heal cures it
 if(this.venom)for(const k of Object.keys(this.venom)){const c=this.p[+k],v=this.venom[k];if(!c||c.hp<=0){delete this.venom[k];continue;}
  const burn=v.k==="burn",d=Math.max(1,Math.round(maxHp(c,this.d.hp)*(burn?BURN_PCT:VENOM_PCT)));c.hp=Math.max(1,c.hp-d);out.push(burn?"Fire burns "+c.name+" for "+d+". Heal to put it out":"Venom burns "+c.name+" for "+d+". Heal to cure it");if(--v.t<=0)delete this.venom[k];}
 const cry=this.alive(this.m).some(m=>m.mech==="warcry");
 if(cry&&!this.cried){this.cried=true;out.push("The Ogre warlord roars! The others hit harder while it stands");}
 for(const m of this.alive(this.m)){const tg=this.alive(this.p);if(!tg.length)break;
  // A visible wind-up precedes every third round's party-wide sweep. Defend halves it.
  const charge=m.mech==="charge"&&this.turn%3===2,blast=(m.mech==="gaze"||m.mech==="breath")&&this.turn%3===2,pulse=(m.boss&&this.turn%3===2)||charge||blast,dive=m.mech==="dive"&&!pulse;
  // t2721u: the Golem smashes the member its eye locked on (one round after the sweep)
  const mk=m.boss&&this.turn%3===0&&this.mark!=null&&this.p[this.mark]&&this.p[this.mark].hp>0?this.p[this.mark]:null;if(m.boss&&this.turn%3===0)this.mark=null;
  // t2409u: the Griffin dives at whoever has the lowest share of health (no random pick)
  const targets=pulse?tg:mk?[mk]:dive?[tg.slice().sort((a,b)=>a.hp/maxHp(a,this.d.hp)-b.hp/maxHp(b,this.d.hp))[0]]:[tg[Math.floor(this.r()*tg.length)]];
  const grage=golemRage(m);if(grage&&!this.grage){this.grage=true;out.push("The Golem's core blazes! It hits harder now. Finish it!");}
  const rage=enraged(m);if(rage&&!this.enraged){this.enraged=true;out.push("The "+m.n+" is enraged! Finish it fast, or Defend");}
  const mul=(pulse?(charge?CHARGE:blast?(m.mech==="gaze"?GAZE:BREATH):.72):1)*(cry&&m.mech!=="warcry"?WARCRY:1)*(rage?ENRAGE:1)*(mk?GOLEM_FOCUS:1)*(grage?GOLEM_RAGE:1);
  const cov=mk&&!pulse&&this.cover&&this.cover.t>0&&this.p[this.cover.ci]&&this.p[this.cover.ci].hp>0?this.p[this.cover.ci]:null;/* WO-SA-SKILLS-42-48-50 Last Bastion cover */
   const tgts=cov&&m.mech==="iron"?[cov]:targets;
   for(const c of tgts){const ci=this.p.indexOf(c),low=dive&&c.hp<maxHp(c,this.d.hp)*DIVE_LOW;let dmg=m.mech==="iron"?golemBlow(c,(mk?GOLEM_SMASH:pulse?GOLEM_SWEEP:GOLEM_HIT)*m.atk/BOSS.atk,grage,this.r()):hit(m.atk*mul*(low?DIVE:1)*(this.mfx&&this.mfx.get(m)&&this.mfx.get(m).stg?(this.mfx.get(m).stgMul||0.8):1),defense(c)*(this.gbuf&&this.gbuf[ci]&&this.gbuf[ci].fx==="bulwark"&&this.gbuf[ci].t>0?1.25:1)*(1-(m.pierce||0)),this.r());if(cov&&c===cov)dmg=Math.max(1,Math.round(dmg/2));/* cover: smash on the Knight's max HP, halved (the cover replaces the guard halving, never stacks) */else if(this.guard.has(ci))dmg=Math.max(1,Math.round(dmg/2));let warded=false;const s4=countArmorSp(c,"S4");if(s4>0&&this.sr()<(1-Math.pow(0.85,s4))){dmg=Math.max(1,Math.round(dmg*0.75));warded=true;}c.hp=Math.max(0,c.hp-dmg);if(this.gbuf&&this.gbuf[ci]&&this.gbuf[ci].fx==="ward"&&this.gbuf[ci].t>0&&m.hp>0){const rf=Math.round(dmg*(this.gbuf[ci].pct||0.25));if(rf>0){m.hp=Math.max(0,m.hp-rf);out.push(c.name+"'s ward reflects "+rf+"!");}}this.motionHits.push({i:this.m.indexOf(m),hero:ci,pulse,dmg});out.push(m.n+(charge?" charges into ":blast?(m.mech==="gaze"?" stares down ":" breathes fire on "):pulse?" sweeps ":mk?" smashes ":dive?" dives at ":" hits ")+c.name+" for "+dmg+(warded?" (warded!)":"")+(low?". It goes for the weakest. Heal them!":""));
   if(m.mech==="venom"&&c.hp>0){(this.venom=this.venom||{})[ci]={t:VENOM_ROUNDS};out.push(c.name+" is stung by venom!");}
   if(m.mech==="burn"&&c.hp>0){(this.venom=this.venom||{})[ci]={t:BURN_ROUNDS,k:"burn"};out.push(c.name+" catches fire!");}}
  if(m.boss&&this.turn%3===1)out.push("The Golem raises both fists. A sweeping blow is coming — Defend!");
  if(m.mech==="charge"&&this.turn%3===1)out.push("The "+m.n+" lowers its horns. A charge is coming — Defend!");
  if(m.mech==="gaze"&&this.turn%3===1)out.push("The "+m.n+"'s eyes start to glow. A stare is coming — Defend!");
  if(m.mech==="breath"&&this.turn%3===1)out.push("The "+m.n+" breathes in. Fire is coming — Defend!");
  if(m.boss&&this.turn%3===2){const al=this.alive(this.p);if(al.length){const w=al.slice().sort((a,b)=>defense(a)-defense(b)||this.p.indexOf(a)-this.p.indexOf(b))[0];this.mark=this.p.indexOf(w);out.push("The Golem's eye locks on "+w.name+". Defend!");}}}
 // t2721u: a Hydra that no skill or spell hit this round grows back
 for(const m of this.alive(this.m)){if(m.mech!=="regrow")continue;if(!m.cut&&m.hp<m.max){const h=Math.min(m.max-m.hp,Math.round(m.max*REGROW));m.hp+=h;out.push("The "+m.n+" grows back a head (+"+h+"). Hit it with a skill!");}m.cut=0;}
 if(this.mfx){for(const [mm,o] of this.mfx){if(mm.hp>0&&o.psn>0){const pd=Math.max(1,Math.round(mm.max*0.06*(mm.boss?0.5:1)));mm.hp=Math.max(0,mm.hp-pd);out.push(mm.n+" takes "+pd+" poison damage.");o.psn--;}if(o.brk>0)o.brk--;if(o.stg>0)o.stg--;if(!(o.psn>0)&&!(o.brk>0)&&!(o.stg>0))this.mfx.delete(mm);}this.check();} if(this.gbuf)for(const k in this.gbuf){if(--this.gbuf[k].t<=0)delete this.gbuf[k];} if(this.cover&&--this.cover.t<=0)this.cover=null;this.guard.clear();this.turn++;this.log.push(...out);this.check();return out;};
Fight.prototype.check=function(){if(this.over)return;if(!this.alive(this.m).length)this.over="win";else if(!this.alive(this.p).length)this.over="lose";};
// Jeremy t2219u: zone bands cap combat scaling; XP shrinks only past the zone's ten-level mark.
function overlevelExpMul(plvl,zone){return Math.pow(0.5,Math.max(0,plvl-ZONE_MAXLVL[zone]));}
Fight.prototype.rewards=function(seed){const plvl=partyLevel(this.p),xp=this.m.reduce((t,m)=>t+Math.round((6+m.lvl*4*ZONE_MUL[m.zone])*(m.room?2:1))*overlevelExpMul(plvl,m.zone),0),l=loot(this.m[0].zone,seed);return {xp,gold:this.m[0].room?l.gold*2:l.gold,junk:l.junk};};
// simple auto play (tests): every hero attacks the first foe, or uses its first attack skill when it has mana
function simulate(party,mons,diff,seed,maxTurns){const f=new Fight(party,mons,diff,seed);for(let t=0;t<(maxTurns||200)&&!f.over;t++){
 // WO-SA-AI-GUARD-ON-SWEEP: Golem Sweep warning = party turn with f.turn%3===2 while the boss lives (warning text is pushed at L731 when turn%3===1, then turn++ at L738)
 const gsOn=f.turn%3===2&&f.m.some(m=>m.boss&&m.hp>0),GS=["rally","oathguard","sanctuary"],gsUp=c=>c.hp>0&&!c.asleep&&!c.sleep;/* no sleep state exists in live rules.js; flags checked only if added later */
 const gsHeld=c=>activeOf(c).map(id=>SKILLS[c.cls].find(x=>x.id===id)).filter(s=>s&&GS.includes(s.id)),gsAff=c=>gsHeld(c).find(s=>c.mp>=skillMp(c,s));
 let gsCast=-1,gsDef=-1;if(gsOn){const up=party.map((c,i)=>i).filter(i=>gsUp(party[i]));gsCast=up.find(i=>gsAff(party[i]))??-1;if(gsCast<0)gsDef=up.find(i=>gsHeld(party[i]).length)??-1;}
 party.forEach((c,i)=>{if(f.over||c.hp<=0)return;if(i===gsCast){f.act(i,"skill",gsAff(c).id,0);return;}if(i===gsDef){f.act(i,"defend");return;}const s=activeOf(c).map(id=>SKILLS[c.cls].find(x=>x.id===id)).find(s=>s.k!=="guard"&&s.k!=="heal"&&c.mp>=skillMp(c,s));/* t3335u: active 5, rank MP */f.act(i,s?"skill":"attack",s&&s.id,0);});f.monstersTurn();}
 return f;}
// save points: only camps and taverns
function isSavePoint(M,x,y){return M.camps.some(c=>c[0]===x&&c[1]===y)||M.taverns.some(c=>c[0]===x&&c[1]===y);}
// Stage 6: companions join at Taverns 1, 2 and 4 (index 0, 1, 3): cat girl (quirky), elf (scholar), dwarf (angry). Nobody joins at Tavern 3.
// The companion who shares the hero's race is human instead. Classes are rolled from the hero's build so the party covers melee, magic, range and stealth.
const COMPANIONS=[{tavern:0,role:"quirky",name:"Mira",race:"cat",cls:"rogue",note:"The quirky one: bored, a trouble maker, wants adventure",alloc:{sta:3},skill:"stab"},
 {tavern:1,role:"scholar",name:"Sorrel",race:"elf",cls:"mage",note:"The scholar: just wants to know what is going on",alloc:{man:3},skill:"bolt"},
 {tavern:3,role:"angry",name:"Brunn",race:"dwarf",cls:"berserker",note:"The angry one: joins to save the world when the tavern is too scared",alloc:{str:3},skill:"cleave"}];
const ROLE_CLS={melee:"knight",magic:"mage",range:"mage",stealth:"rogue"};/* class lock: no archer in new games */
const START_KIT={warrior:{alloc:{str:3},skill:"cleave"},rogue:{alloc:{sta:3},skill:"stab"},archer:{alloc:{sta:3},skill:"aimed"},mage:{alloc:{man:3},skill:"bolt"},knight:{alloc:{str:3},skill:"cleave"},berserker:{alloc:{str:3},skill:"cleave"}};/* mage start bolt: L1 lever, BALANCE.md 1.2 (t3209u a) */
function companionRace(def,heroRace){return def.race===heroRace?"human":def.race;}
// every assignment of the 3 missing classes that the races allow; pick one with the seed (random but repeatable for a save)
/* WO-SA-CS-CLASS-LOCK: new games lock each companion to its own class: Mira Thief (rogue), Sorrel Mage, Brunn Berserker. Never archer.
   The seed no longer changes companion classes. Old saves keep the plan stored in story.plan. */
const PC_SWAP_ROLE={mira:"quirky",sorrel:"scholar",brunn:"angry"};/* WO-SA-CS-PARTY-SWAP: picked char takes party[0]; Human Knight takes their companion slot */
function planParty(hero,seed,pcArg){const pc=pcArg||effPlayerChar(),swapRole=PC_SWAP_ROLE[pc]||null;
 return COMPANIONS.map(d=>{const sw=!!(swapRole&&d.role===swapRole),race=sw?"human":companionRace(d,hero.race),cls=sw?"knight":d.cls;
  return Object.assign({},d,{race,cls,alloc:START_KIT[cls].alloc,skill:START_KIT[cls].skill});});}
function companionFor(tIdx,party,plan){const nx=(plan||COMPANIONS)[party.length-1];return nx&&nx.tavern===tIdx?nx:null;}
function makeCompanion(def,lvl){const c=newChar(def.name,def.race,def.cls,def.alloc,def.skill);c.stats.con=Math.max(c.stats.con,c.stats.sta);/* t2360u: free CON = STA keeps companion HP/DEF as before */while(c.lvl<lvl){c.lvl++;}c.hp=maxHp(c,1);c.mp=maxMp(c);c.companion=true;c.role=def.role;
 const kit={rogue:["dagger","robe"],mage:["staff","robe"],warrior:["sword","cap"],knight:["sword","cap"],berserker:["sword","cap"],archer:["bow","leather"]}[def.cls];kit.forEach(id=>{c.bag.push(id);if(canEquip(c,id,ITEMS[id].slot))equip(c,id,ITEMS[id].slot);});return c;}
/* WO-SA-CS-CLASS-LOCK old-save migration. In memory only, idempotent. Archer is never remapped; legacy warrior companions stay warrior.
   party[0] (the player): warrior -> berserker when the chosen character is Brunn (effectivePlayerChar), else knight.
   Other members and story.plan entries: warrior Brunn -> berserker; any other warrior stays warrior.
   party.js calls it on load (see party-class.diff). */
function migrateClasses(L,plan){if(!L)return L;const pc=effPlayerChar();
 if(Array.isArray(L.party))L.party.forEach((c,i)=>{if(!c||c.cls!=="warrior")return;if(i===0&&!c.companion)c.cls=pc==="brunn"?"berserker":"knight";else if(c.name==="Brunn")c.cls=pc==="brunn"?"knight":"berserker";else if(c.name==="Hero")c.cls="knight";});/* a companion Hero (post-vc6 swap) is the Knight */
 const pl=plan||(L.story&&L.story.plan);
 if(Array.isArray(pl))pl.forEach(d=>{if(d&&d.cls==="warrior"&&d.name==="Brunn")d.cls=pc==="brunn"?"knight":"berserker";});
 return L;}
const RPG={migrateClasses,CLASS_MOD,gearCls,NEW_GAME_CLASSES,effPlayerChar,CLEARLY_BETTER,AOE_TARGETS,HIDE_VALUE,isHide,bestSingle,bestHide,skillScore,strongest5,autoSlot,COMBO,MCRIT_MUL,comboH,comboK,comboOf,LOADOUT,MAX_RANK,picksReached,picksTaken,picksPending,skillDef,skillRank,rankMp,rankPow,skillMp,activeOf,migrateSkills,pickOptions,takePick,setActive,poisonOf,useEffect,clampPoints,migrateStats,conOf,critChance,CRIT_MUL,HIDE_MUL,CAP,START_POINTS,cost,spendCost,CLASSES,RACES,allowed,armorCap,SKILLS,classFor,grantCapstone,skillSlots,pointsEarned,xpNeed,newChar,raise,lower,maxHp,maxMp,power,magicPower,defense,carryLimit,bagWeight,canCarry,gainXp,learn,
 ITEMS,CHEST_GEAR,CHEST_JEWELS,treasure,SLOTS,canEquip,equip,unequip,MONSTERS,MECH,ARMOR,MECH_TEXT,DIVE,DIVE_LOW,REFLECT_KEEP,REFLECT_BACK,ENRAGE_AT,ENRAGE,GUARD,guarded,enraged,monTag,GAZE,BREATH,REGROW,BURN_PCT,BURN_ROUNDS,GOLEM_FOCUS,GOLEM_RAGE_AT,GOLEM_RAGE,GOLEM_CHIP,GOLEM_HIT,GOLEM_SWEEP,GOLEM_SMASH,golemChip,golemBlow,guardText,golemRage,ZONE_TOUGH,ZONE_MUL,ZONE_MINLVL,ZONE_MAXLVL,ROLES,BOSS,makeBoss,DIFF,partyLevel,overlevelExpMul,centreFactor,monsterLevel,makeMonster,rng,encounter,roomEncounter,loot,hit,Fight,simulate,isSavePoint,COMPANIONS,companionFor,makeCompanion,planParty,companionRace,START_KIT};
if(typeof module!=="undefined"&&module.exports)module.exports=RPG;else root.RPG=RPG;
})(typeof window!=="undefined"?window:this);
