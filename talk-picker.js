/* MODULE: talk-picker (t3335u item 6 + t3338u). Random party talk by companion mix. No story text lives in this file.
   Talks come from Eve-approved batch files t3338u-talks-bNN.js, each pushing {version:1,brief:"t3338u",batch,talks:[...]} to
   window.SA_TALKS_T3338U. A batch marked test:true (the test fixture) is ignored unless window.T38_ALLOW_TEST===true.
   Slots: art-room (first find + revisits, at most once per room per rest; rooms 80 and 84 stay fixed), tavern (one companion story per
   arrival after the owner's greeting, first/later visit), camp, after-food, fight (start, low-hp, down, win, after).
   Choosing: talks for the EXACT companion mix first, then smaller mixes inside the party (largest first; hero-alone talks only when the
   hero is alone), then the existing chain unchanged (sequential beats, pools, zone4-banter, variants), else silent.
   Repeats (Jeremy: "the chances of getting the same one twice is very rare", across visits AND games): every pool is a shuffle bag.
   Every talk in a pool plays once before any repeats, and a new bag never puts any of the last 3 heard within 3 plays of their last play
   (n-1 for pools under 4). The bag state lives on the DEVICE (localStorage "sota-talk-heard-v1", survives a new game, every slot and a
   KO restore) and a copy goes into the save (live.vpools["t38:..."]), used only when the device copy is missing (cleared, other phone).
   Randomness: variety.js streams (hash + mulberry32) with a per-device seed; no new RNG. */
(function(root){"use strict";
const V0=typeof module!=="undefined"&&module.exports?require("./variety.js"):root.Variety;
const PT=typeof module!=="undefined"&&module.exports?require("./portraits-data.js"):root.SA_PORTRAITS;
const DEVICE_KEY="sota-talk-heard-v1";
const SLOTS=["art-room","tavern","camp","after-food","fight","shop"],MOMENTS=["start","low-hp","down","win","after"],MEAL_TYPES=["boast","complaint"];
// Shared flag-matching helper (used by talk-picker flags and dialogue-tree requiresFlags / WO-SA-BRANCH-FLAGS).
// Syntax: "flag_name" requires truthy; "!flag_name" requires falsy. ANDs every entry.
function matchFlags(required,flagsMap){if(!Array.isArray(required)||!required.length)return true;
 const fm=flagsMap&&typeof flagsMap==="object"?flagsMap:{};
 for(let i=0;i<required.length;i++){const raw=required[i];if(typeof raw!=="string"||!raw)return false;
  if(raw[0]==="!"){const k=raw.slice(1);if(!k||fm[k])return false;}else if(!fm[raw])return false;}
 return true;}
function normDish(x){return String(x||"").trim().toLowerCase().replace(/^d_/,"");}
function mealSpeaker(t){if(t.mainSpeaker&&/^[QSA]$/.test(t.mainSpeaker))return t.mainSpeaker;
 const ln=(t.lines||[]).find(l=>Array.isArray(l)&&/^[QSA]$/.test(l[0]));return ln?ln[0]:null;}
function dishMatches(talkDish,ctx){if(talkDish==null){if(ctx.isRation&&!ctx.mealType)return true;return true;}
 const td=normDish(talkDish);if(!td)return true;
 const cands=[ctx.dish,ctx.dishId,ctx.dishName].filter(Boolean).map(normDish);
 if(!cands.length)return false;return cands.includes(td);}
function mealAllowed(t,ctx){if(!dishMatches(t.dish,ctx))return false;
 if(ctx.isRation&&t.dish==null&&t.mealType==null)return false;
 if(!t.mealType)return true;
 if(ctx.favors){const spk=mealSpeaker(t)||"H";const fav=typeof ctx.favors==="function"?!!ctx.favors(spk):!!ctx.favors[spk];
  return t.mealType==="boast"?fav:!fav;}
 if(ctx.mealType)return t.mealType===ctx.mealType;
 return false;}
function exactOnly(ctx){return ctx.slot==="camp"||ctx.slot==="tavern"||(ctx.slot==="fight"&&ctx.moment==="after")||ctx.exactOnly===true;}
const MIXES=["hero","mira","mira+sorrel","brunn+mira+sorrel"],MIX_CODES={hero:[],mira:["Q"],"mira+sorrel":["Q","S"],"brunn+mira+sorrel":["A","Q","S"]};
// the 12 tavern pairs: T1 M1/M2/M3save/M3died, T2-T3 M2/M3save/M3died, T4 M3save/M3died
const TAVERN_MIXES={1:["mira","mira+sorrel","brunn+mira+sorrel"],2:["mira+sorrel","brunn+mira+sorrel"],3:["mira+sorrel","brunn+mira+sorrel"],4:["brunn+mira+sorrel"]};
const FIXED_ROOMS=[80,84],SPEAKERS=["H","Q","S","A","N"],CODE={mira:"Q",sorrel:"S",brunn:"A"},ID={Q:"mira",S:"sorrel",A:"brunn"};
const MOODS=PT.MOODS;
// words a line must never say (validator): class and race change per save; spoilers of the Dad reveal and the endings
const CLASS_RACE=/\b(warriors?|rogues?|archers?|mages?|humans?|elf|elves|elven|dwarfs?|dwarves|dwarven|cats?|cat-person|catfolk)\b/i;
const SPOILER=/\b(father|fathers|father's|rite|harness(ed|ing)?|drawer|unfinished seal|remaining crack|restored crystal|i deserve this|made (the|that) golem)\b/i;
const WATCH=/\b(golem|crystal|letter|wife|dad|ears?|tail|beard|pointy|staff|dagger|spells?)\b/i; // warnings only: read them by hand
function mixKey(ids){const a=[...new Set([].concat(ids||[]).map(x=>CODE[String(x).toLowerCase()]?String(x).toLowerCase():ID[x]||null).filter(Boolean))].sort();return a.length?a.join("+"):"hero";}
function subsetMixes(mk){const a=mk==="hero"?[]:mk.split("+"),out=[];for(let m=(1<<a.length)-1;m>=0;m--)out.push(mixKey(a.filter((_,i)=>m>>i&1)));
 return [...new Set(out)].sort((x,y)=>(y==="hero"?0:y.split("+").length)-(x==="hero"?0:x.split("+").length)||(x<y?-1:1)).filter(k=>MIXES.includes(k)&&(k!=="hero"||mk==="hero"));}
// ---------- validator (shared by tools/check-t3338u-talks.js and the game) ----------
// rooms: {id:[pieceIndex,"art stem"]} (story.js ROOM_ART); zoneOf: stem -> zone
function zoneOfStem(stem){const m=/^zone([1-5])-/.exec(stem||"");return m?+m[1]:null;}
const TEST_ID=/^TEST[0-9]{2}-[A-Za-z0-9+_-]+$/;
function validate(batches,rooms,opt){opt=opt||{};const errors=[],warnings=[],talks=[],ids=new Set(),info=[];
 (Array.isArray(batches)?batches:[]).forEach((b,bi)=>{const bn=b&&b.batch?String(b.batch):"#"+bi;
  if(!b||b.version!==1||b.brief!=="t3338u"||!Array.isArray(b.talks)){errors.push({batch:bn,id:null,why:"batch must be {version:1,brief:\"t3338u\",batch,talks:[...]}"});return;}
  // t3335u (Eve): a test-only batch must use TEST<NN>- ids (exactly two digits) so it can never clash with a real batch; checked even when the batch is skipped
  if(b.test===true)b.talks.forEach((t,i)=>{const id=t&&t.id!=null?String(t.id):bn+"#"+i;if(!TEST_ID.test(id))errors.push({batch:bn,id,why:"test batch ids must start TEST<NN>- (exactly two digits)"});});
  if(b.test===true&&!opt.allowTest){info.push({batch:bn,n:b.talks.length,test:true,skipped:true});return;}
  info.push({batch:bn,n:b.talks.length,test:b.test===true});
  b.talks.forEach((t,i)=>{const id=t&&t.id!=null?String(t.id):bn+"#"+i,bad=w=>errors.push({batch:bn,id,why:w}),warn=w=>warnings.push({batch:bn,id,why:w});let ok=true;const no=w=>{bad(w);ok=false;};
   if(!t||typeof t!=="object")return no("not an object");
   if(ids.has(id))no("duplicate id");if(b.test!==true&&!/^T38-[A-Za-z0-9+_-]+$/.test(id))warn("id does not follow T38-<slot>-<room|tavern|zone>-<mix>-NN");
   if(!SLOTS.includes(t.slot))no("slot must be one of "+SLOTS.join(", "));
   if(!MIXES.includes(t.mix))no("mix must be one of "+MIXES.join(" | ")+" (sorted names)");
   const hasA=t.mix==="brunn+mira+sorrel";
   if(!(t.brunn==null||t.brunn==="save"||t.brunn==="died"))no("brunn must be null, save or died");else if(t.brunn!=null&&!hasA)no("brunn set but Brunn is not in the mix");
   if(!(t.tone==null||t.tone==="friendly"||t.tone==="disgruntled"))no("tone must be null, friendly or disgruntled");
   if(!(t.zones==null||(Array.isArray(t.zones)&&t.zones.length&&t.zones.every(z=>Number.isInteger(z)&&z>=1&&z<=5))))no("zones must be null or an array of 1-5");
   if(t.slot==="art-room"){const r=rooms&&rooms[t.room_id];
    if(!Number.isInteger(t.room_id)||!r)no("room_id must be a ROOM_ART room id");else{if(t.place!==r[1])no("place "+t.place+" does not match room "+t.room_id+" ("+r[1]+")");
     if(FIXED_ROOMS.includes(t.room_id))no("rooms 80 and 84 are ending/letter gated and stay fixed");
     const z=zoneOfStem(r[1]);if(t.zones!=null&&!(t.zones.length===1&&t.zones[0]===z))no("zones must be null or ["+z+"] for room "+t.room_id);}}
   else if(t.room_id!=null)no("room_id only for art-room");
   if(t.slot==="tavern"){const m=/^tavern:([1-4])$/.exec(t.place||"");if(!m)no("place must be tavern:1..4");else if(MIXES.includes(t.mix)&&!TAVERN_MIXES[m[1]].includes(t.mix))no("mix "+t.mix+" cannot be at "+t.place);
    if(hasA&&t.brunn==null)no("tavern talks with Brunn need brunn save or died (the 12 tavern pairs)");}
   else if(t.slot!=="art-room"&&t.place!=null)no("place must be null for "+t.slot);
   if(t.slot==="art-room"||t.slot==="tavern"){if(t.visit!=="first"&&t.visit!=="later")no("visit must be first or later");}else if(t.visit!=null)no("visit only for art-room and tavern");
   if(t.slot==="fight"){if(!MOMENTS.includes(t.moment))no("moment must be one of "+MOMENTS.join("|"));}else if(t.moment!=null)no("moment only for fight");
   if(t.mealType!=null){if(t.slot!=="after-food")no("mealType only for after-food");else if(!MEAL_TYPES.includes(t.mealType))no("mealType must be boast or complaint");}
   if(t.dish!=null){if(t.slot!=="after-food")no("dish only for after-food");else if(typeof t.dish!=="string"||!t.dish.trim())no("dish must be a non-empty string");}
   if(t.mainSpeaker!=null){if(t.slot!=="after-food")no("mainSpeaker only for after-food");else if(!/^[QSA]$/.test(t.mainSpeaker))no("mainSpeaker must be Q, S or A");else if(!(MIX_CODES[t.mix]||[]).includes(t.mainSpeaker))no("mainSpeaker "+t.mainSpeaker+" is not in mix "+t.mix);}
   if(t.hurt!=null){if(t.slot!=="camp")no("hurt only for camp");else if(typeof t.hurt!=="boolean")no("hurt must be boolean");}
   if(t.wall!=null){if(!Number.isInteger(t.wall)||!(rooms&&rooms[t.wall]))no("wall must be a ROOM_ART room id");}
   if(t.flags!=null){if(!Array.isArray(t.flags)||!t.flags.every(f=>typeof f==="string"&&f.length>0&&f!=="!"&&!/\s/.test(f)))no("flags must be an array of non-empty flag strings");}
   if(!(t.journal==null||typeof t.journal==="string"))no("journal must be a string or null");
   if(!Array.isArray(t.lines)||!t.lines.length){no("no lines");}else{
    const allowed=new Set(["H","N"].concat(MIX_CODES[t.mix]||[]));const spoke=new Set();
    t.lines.forEach((l,k)=>{const at="line "+(k+1)+": ";if(!Array.isArray(l)||l.length!==3||typeof l[2]!=="string"||!l[2].trim())return no(at+"must be [speaker, mood, text]");
     if(!SPEAKERS.includes(l[0]))no(at+"speaker "+l[0]+" (allowed H, Q, S, A, N)");else if(!allowed.has(l[0]))no(at+"speaker "+l[0]+" is not in mix "+t.mix);spoke.add(l[0]);
     if(!MOODS.includes(l[1]))no(at+"mood "+l[1]+" (allowed "+MOODS.join(", ")+")");
     const toks=l[2].match(/\{[^}]*\}/g)||[];toks.forEach(x=>{const c=/^\{([HQSA])\}$/.exec(x);if(!c)no(at+"unknown token "+x);else if(c[1]!=="H"&&!allowed.has(c[1]))no(at+"token "+x+" names someone not in mix "+t.mix);});
     if(CLASS_RACE.test(l[2]))no(at+"class or race word \""+l[2].match(CLASS_RACE)[0]+"\" (they change per save)");
     if(SPOILER.test(l[2]))no(at+"spoiler word \""+l[2].match(SPOILER)[0]+"\"");
     if(WATCH.test(l[2]))warn(at+"check by hand: \""+l[2].match(WATCH)[0]+"\"");if(l[2].length>110)warn(at+"longer than 110 characters");});
    if(t.slot==="tavern"&&!(t.teller==="Q"||t.teller==="S"||t.teller==="A"))no("tavern talks need teller Q, S or A");
    if(t.teller!=null){if(!/^[QSA]$/.test(t.teller))no("teller must be Q, S or A");else if(!spoke.has(t.teller))no("teller "+t.teller+" never speaks");}
    if(t.slot==="fight"&&t.moment!=="after"&&t.lines.length>2)no("fight "+t.moment+" talks are 1-2 lines (they show in the small fight overlay)");
    if(t.mix!=="hero"&&spoke.has("H"))warn("the hero speaks with companions present (t2678u: companions carry the talk)");
    if(typeof t.journal==="string"&&(CLASS_RACE.test(t.journal)||SPOILER.test(t.journal)))no("journal has a class, race or spoiler word");}
   if(!ok)return;ids.add(id);
   talks.push({id,batch:bn,slot:t.slot,place:t.place==null?null:t.place,room_id:t.room_id==null?null:t.room_id,zones:t.zones||null,mix:t.mix,brunn:t.brunn||null,visit:t.visit||null,teller:t.teller||null,moment:t.moment||null,
    mealType:t.mealType||null,dish:t.dish||null,mainSpeaker:t.mainSpeaker||null,hurt:typeof t.hurt==="boolean"?t.hurt:null,tone:t.tone||null,wall:t.wall==null?null:t.wall,flags:Array.isArray(t.flags)&&t.flags.length?t.flags.slice():null,
    lines:t.lines.map(l=>[l[0],l[1],l[2]]),journal:t.journal||null});});});
 return {talks,errors,warnings,batches:info};}
// ---------- shuffle bag ----------
function recentK(n){return Math.max(0,Math.min(3,n-1));}
// fix the first positions of a new bag so none of the last k heard comes back within k plays of its last play
function tooSoon(R,k,id,p){const j=R.lastIndexOf(id);return j>=0&&(R.length-1-j)+p<k;} // R = last heard, oldest first; p = plays from now
function guardStart(o,recent,k){const R=recent.slice(-k),rest=o.slice(),out=[];
 for(let p=0;p<Math.min(k,o.length);p++){const q=rest.findIndex(id=>!tooSoon(R,k,id,p));out.push(rest.splice(q<0?0:q,1)[0]);}o.splice(0,o.length,...out.concat(rest));return o;}
// draw from one pool. st = {o:order, c:cursor, n:cycle, r:[last heard]} (changed in place). ok(id) = playable now (asleep speaker etc.)
function draw(st,ids,seed,key,ok){ids=[...new Set((ids||[]).map(String))].sort();if(!ids.length)return null;ok=ok||(()=>true);const S=V0.stream,sh=V0.shuffle;
 if(!Array.isArray(st.o)){st.o=sh(ids,S(seed,"t38:"+key+"#0"));st.c=0;st.n=0;st.r=Array.isArray(st.r)?st.r:[];guardStart(st.o,st.r,recentK(ids.length));}
 else{const want=new Set(ids),have=new Set(st.o);let c=0;const kept=[];st.o.forEach((id,p)=>{if(want.has(id)){kept.push(id);if(p<st.c)c++;}});
  const add=sh(ids.filter(i=>!have.has(i)),S(seed,"t38:add:"+key+"#"+(st.n|0)+":"+ids.length));st.o=kept.concat(add);st.c=c;st.r=Array.isArray(st.r)?st.r.filter(i=>want.has(i)):[];}
 let p=-1;for(let q=st.c|0;q<st.o.length;q++)if(ok(st.o[q])){p=q;break;}
 if(p<0){if(!ids.some(ok))return null;st.n=(st.n|0)+1;st.o=guardStart(sh(ids,S(seed,"t38:"+key+"#"+st.n)),st.r,recentK(ids.length));st.c=0;
  const k=recentK(ids.length),R=st.r.slice(-k);for(let q=0;q<st.o.length;q++)if(ok(st.o[q])&&!tooSoon(R,k,st.o[q],0)){p=q;break;}if(p<0)for(let q=0;q<st.o.length;q++)if(ok(st.o[q])){p=q;break;}}
 const id=st.o[p];st.o.splice(p,1);st.o.splice(st.c|0,0,id);st.c=(st.c|0)+1;st.r=(st.r||[]).concat(id).slice(-3);return id;}
// ---------- candidates ----------
// ctx: {slot, room (art-room id), tavern (1-4), zone, mix (present companion names/codes), brunn, visit, moment, can(code)->bool}
function placeKey(ctx){return ctx.slot==="art-room"?"r"+ctx.room:ctx.slot==="tavern"?"t"+ctx.tavern:"z"+(ctx.zone|0);}
function matches(t,ctx,mk,moment){if(t.slot!==ctx.slot||t.mix!==mk)return false;
 if(ctx.slot==="art-room"&&t.room_id!==ctx.room)return false;if(ctx.slot==="tavern"&&t.place!=="tavern:"+ctx.tavern)return false;
 if(ctx.slot!=="art-room"&&ctx.slot!=="tavern"&&t.zones&&!t.zones.includes(ctx.zone|0))return false;
 if(mk.includes("brunn")&&t.brunn&&t.brunn!==ctx.brunn)return false;if((ctx.slot==="art-room"||ctx.slot==="tavern")&&t.visit!==ctx.visit)return false;
 if(ctx.slot==="fight"&&t.moment!==moment)return false;
 if(t.hurt===true&&!ctx.hurt)return false;if(t.hurt===false&&ctx.hurt)return false;
 if(t.wall!=null&&!(ctx.walls&&ctx.walls[t.wall]))return false;
 if(t.flags&&!matchFlags(t.flags,ctx.treeFlags))return false;
 if(ctx.slot==="after-food"&&!mealAllowed(t,ctx))return false;
 if(ctx.slot==="camp"&&ctx.tone){if((t.tone||"friendly")!==ctx.tone)return false;}
 return true;}
// EGL-63 monster gate: fight talks carry no monster field, so a talk that names a monster (e.g. the Glowworm start talk) could be drawn for any
// fight in its zone and mix. A talk that names monsters is eligible only when every monster it names is in the current fight; talks naming none stay generic.
const MON_NAMES=["Rat","Slime","Big bug","Cave bat","Giant spider","Mud toad","Fungus creeper","Cave crayfish","Glowworm","Blind cave mole","Goblin","Orc","Fairy","Kobold","Wild boar","Pixie swarm","Hobgoblin brute","Hollow treant","Giant wasp","Strangle vine","Centaur","Werewolf","Skeleton","Ghoul","Harpy","Dire wolf","Wraith","Pale banshee","Grave mimic","Bone crawler","Minotaur","Griffin","Lizard man","Stone gargoyle","Manticore","Ogre warlord","Giant scorpion","Lamia","Ember hellhound","Bronze cyclops","Basilisk","Dragon","Hydra","Wyvern","Chimera","Salamander","Shadow drake","Ash phoenix","Gorgon","Grave behemoth","Iron Golem"];
const MON_ALIAS={"bats":"Cave bat","bat":"Cave bat","toad":"Mud toad","toads":"Mud toad","crayfish":"Cave crayfish","spider":"Giant spider","spiders":"Giant spider","mole":"Blind cave mole","moles":"Blind cave mole","bug":"Big bug","bugs":"Big bug","wasp":"Giant wasp","wasps":"Giant wasp","vine":"Strangle vine","vines":"Strangle vine","treant":"Hollow treant","pixies":"Pixie swarm","pixie":"Pixie swarm","boar":"Wild boar","boars":"Wild boar","banshee":"Pale banshee","mimic":"Grave mimic","crawler":"Bone crawler","gargoyle":"Stone gargoyle","scorpion":"Giant scorpion","hellhound":"Ember hellhound","cyclops":"Bronze cyclops","drake":"Shadow drake","phoenix":"Ash phoenix","behemoth":"Grave behemoth","golem":"Iron Golem","wolves":"Dire wolf"};
function monForms(n){const low=n.toLowerCase(),w=low.split(" "),last=w[w.length-1];const pl=last==="wolf"?"wolves":last==="werewolf"?"werewolves":last==="fairy"?"fairies":last==="harpy"?"harpies":last==="man"?"men":last==="crayfish"?"crayfish":/[^aeiou]y$/.test(last)?last.slice(0,-1)+"ies":/(s|x|z|ch|sh)$/.test(last)?last+"es":last+"s";
 return [low,w.slice(0,-1).concat(pl).join(" ")];}
const MON_TERMS=(()=>{const out=[];MON_NAMES.forEach(n=>monForms(n).forEach(f=>out.push([f,n])));Object.keys(MON_ALIAS).forEach(a=>out.push([a,MON_ALIAS[a]]));return out.sort((a,b)=>b[0].length-a[0].length);})();
function talkMonsters(t){let txt=(t&&Array.isArray(t.lines)?t.lines.map(l=>String(l[2]||"")).join(" "):"").toLowerCase();const found=new Set();
 for(const [f,n] of MON_TERMS){const re=new RegExp("(^|[^a-z])"+f.replace(/ /g,"\\s+")+"(?![a-z])","g");let m,hit=false;while((m=re.exec(txt))){const before=txt.slice(0,m.index+m[1].length);if(/\bnext\s+$/.test(before))continue;/* "Next spider is mine!" looks ahead, not at this fight */hit=true;}
  if(hit){found.add(n);txt=txt.replace(new RegExp("(^|[^a-z])"+f.replace(/ /g,"\\s+")+"(?![a-z])","g"),"$1 ");}}
 return [...found];}
function monsterOk(t,ctx){if(!ctx||ctx.slot!=="fight"||!Array.isArray(ctx.monsters))return true;const need=talkMonsters(t);if(!need.length)return true;const have=new Set(ctx.monsters.map(n=>String(n).toLowerCase()));return need.every(n=>have.has(n.toLowerCase()));}
function speakable(t,ctx){return t.lines.every(l=>l[0]==="N"||!ctx.can||ctx.can(l[0]));}
// pools to try, in order: [{key, tier, mix, list}] (list = every talk of the pool; the bag holds them all, ok() skips the unplayable)
function pools(talks,ctx){const mk=mixKey(ctx.mix),out=[];
 const mixes=exactOnly(ctx)?(MIXES.includes(mk)?[mk]:[]):subsetMixes(mk);
 for(const k of mixes){let moment=ctx.moment,list=talks.filter(t=>matches(t,ctx,k,moment));
  if(ctx.slot==="fight"&&moment==="down"&&!list.length){moment="low-hp";list=talks.filter(t=>matches(t,ctx,k,moment));}
  if(!list.length)continue;const br=k.includes("brunn")&&ctx.brunn?":"+ctx.brunn:"";const vm=ctx.slot==="fight"?":"+moment:ctx.visit?":"+ctx.visit:"";
  const hm=ctx.slot==="camp"?((ctx.hurt?":hurt":":ok")+(ctx.tone?":"+ctx.tone:"")):(ctx.slot==="after-food"&&(ctx.dish||ctx.dishName)?":"+normDish(ctx.dish||ctx.dishName):"");
  out.push({key:"t38:"+ctx.slot+":"+placeKey(ctx)+":"+k+br+vm+hm,tier:k===mk?"exact":"subset",mix:k,list});}
 return out;}
// pick with the two stores: dev = {v,seed,pools}, save = live.vpools (or {}). Returns {talk,key,tier} or null. Both stores get the new state.
function pick(talks,ctx,dev,save){for(const p of pools(talks,ctx)){const by={};p.list.forEach(t=>{by[t.id]=t;});
  const src=dev.pools[p.key]||save&&save[p.key]||{};const st=JSON.parse(JSON.stringify(src));
  const id=draw(st,p.list.map(t=>t.id),dev.seed,p.key,i=>speakable(by[i],ctx)&&monsterOk(by[i],ctx));if(id==null)continue;
  dev.pools[p.key]=st;if(save)save[p.key]=JSON.parse(JSON.stringify(st));return {talk:by[id],key:p.key,tier:p.tier,mix:p.mix};}
 return null;}
function freshDevice(seed){return {v:1,seed:(seed>>>0)||V0.newSeed(),pools:{}};}
function loadDevice(storage){try{const o=JSON.parse(storage.getItem(DEVICE_KEY)||"null");if(o&&o.v===1&&(o.seed>>>0)&&o.pools&&typeof o.pools==="object")return o;}catch(e){}return null;}
function saveDevice(storage,dev){try{storage.setItem(DEVICE_KEY,JSON.stringify(dev));return true;}catch(e){return false;}}
function gap(seed,purpose,lo,hi,prev){const r=V0.stream(seed>>>0,purpose);let g;do{g=lo+Math.floor(r()*(hi-lo+1));}while(g===prev&&hi>lo);return g;}
const CORE={talkMonsters,monsterOk,DEVICE_KEY,SLOTS,MOMENTS,MEAL_TYPES,MIXES,TAVERN_MIXES,FIXED_ROOMS,MOODS,CLASS_RACE,SPOILER,matchFlags,normDish,mealSpeaker,exactOnly,mixKey,subsetMixes,validate,recentK,guardStart,draw,pools,pick,freshDevice,loadDevice,saveDevice,gap,placeKey};
if(typeof module!=="undefined"&&module.exports){module.exports=CORE;return;}
// ================= browser =================
const S=root.SOTA,H=root.S6H;const API=Object.assign({},CORE);root.TalkPicker=API;if(!S||!S.rpg||!S.rpg.s6||!H||!V0)return;const api=S.rpg.s6;
let extra=null,cache=null;const last=[];
function batches(){if(extra)return extra;const a=Array.isArray(root.SA_TALKS_T3338U)?root.SA_TALKS_T3338U:[];const m=Array.isArray(root.SA_TALKS_MEAL)?root.SA_TALKS_MEAL:[];return m.length?a.concat(m):a;}
function talks(){const b=batches();const key=(extra?"E":"G")+":"+(Array.isArray(root.SA_TALKS_T3338U)?root.SA_TALKS_T3338U.length:0)+":"+(Array.isArray(root.SA_TALKS_MEAL)?root.SA_TALKS_MEAL.length:0)+":"+b.length;
 if(!cache||cache.src!==b&&cache.key!==key||cache.n!==b.length){const v=validate(b,api.roomArt(),{allowTest:root.T38_ALLOW_TEST===true});
  if(v.errors.length)try{console.warn("talk-picker: "+v.errors.length+" talk(s) rejected",v.errors.slice(0,5));}catch(e){}cache={src:b,key,n:b.length,v};}return cache.v.talks;}
function live(){try{return S.rpg.live();}catch(e){return null;}}
function store(){let d=loadDevice(root.localStorage);if(!d){d=freshDevice();}return d;}
function t38(){const l=live();if(!l)return null;if(!l.t38||typeof l.t38!=="object")l.t38={rest:0,rooms:{},tav:{}};const t=l.t38;t.rooms=t.rooms||{};t.tav=t.tav||{};return t;}
function zone(){try{return S.state().zone|0;}catch(e){return 1;}}
function present(alive){return ["Q","S","A"].filter(c=>{const m=api.who(c);return m&&(!alive||m.hp>0);});}
function busy(){return !!((S.storyOpen&&S.storyOpen())||(api.queue&&api.queue()>0));}
function campHurt(){const DT=root.DialogueTree;if(!DT)return false;
 if(typeof DT.campStateNow==="function")return DT.campStateNow()==="hurt";
 if(typeof DT.deriveCampState==="function"){const s=api.st(),l=live(),R=root.RPG;if(s&&l&&R)return DT.deriveCampState({s,l,R,dark:zone()>=4,letterKeys:api.LETTER_KEYS})==="hurt";}
 return false;}
const CAMP_LOW_BOND=1; // s.bond is 0..6; 0-1 (bottom third) = disgruntled, 2-6 = friendly
function campTone(hurt){const s=api.st(),t=t38();
 if(hurt||(t&&t.prevHurt)||(t&&t.lostFight))return "disgruntled";
 const pres=present(false);
 if(pres.length&&s&&s.bond){const low=Math.min.apply(null,pres.map(c=>Number.isFinite(s.bond[c])?s.bond[c]:0));if(low<=CAMP_LOW_BOND)return "disgruntled";}
 return "friendly";}
function mealFavors(fx){const fn=api.packageDialogue&&api.packageDialogue.favors;const R=root.RPG;
 const fav=m=>{if(!m||!fx)return false;if(typeof fn==="function")return !!fn(m,fx);const cl=R&&R.CLASSES&&R.CLASSES[m.cls],k=cl&&cl.main;return !!(k&&(k==="man"?fx.mp>0:fx[k]>0));};
 return code=>fav(api.who(code));}
function choose(ctx){const ts=talks();if(!ts.length)return null;const l=live();if(!l)return null;if(!l.vpools||typeof l.vpools!=="object")l.vpools={};
 const s=api.st();const dev=store();const r=pick(ts,Object.assign({zone:zone(),brunn:api.brunnVer?api.brunnVer():null,walls:s&&s.walls||null,treeFlags:s&&s.treeFlags||null},ctx),dev,l.vpools);if(!r)return null;saveDevice(root.localStorage,dev);
 last.push({slot:ctx.slot,id:r.talk.id,key:r.key,tier:r.tier,moment:ctx.moment||null,visit:ctx.visit||null});if(last.length>60)last.shift();return r.talk;}
function queueJournal(t,room){const s=api.st();if(!s||!t.journal)return;const q=s.vjournal=Array.isArray(s.vjournal)?s.vjournal:[];if(!q.some(x=>x.id===t.id))q.push({id:t.id,room:room==null?null:+room,text:t.journal});}
function playTalk(kind,t,opt,room){const ok=api.play(kind,t.lines.map(l=>l.slice()),opt||{bg:null})!==false;if(ok)queueJournal(t,room);return ok;}
function wallArt(id){const ra=api.roomArt()[id];return ra?"art6/"+ra[1]+".webp":null;}
// ---- art rooms: first find (after the fixed wall piece and today's add-ons) and revisits (once per room per rest) ----
const oWall=H.wall;H.wall=function(id){const s=api.st(),first=!!s&&!s.walls[id];const r=oWall?oWall.apply(this,arguments):undefined;const t=t38();
 if(!t||!s||!s.walls[id]||FIXED_ROOMS.includes(+id)||!api.roomArt()[id])return r;if(!first)return r;
 const tk=choose({slot:"art-room",room:+id,visit:"first",mix:present(false)});if(tk){t.rooms[id]=t.rest|0;playTalk("art-room",tk,{wall:wallArt(id)},id);}return r;};
H.wallAgain=function(id){const s=api.st(),t=t38();if(!s||!t||!s.walls[id]||FIXED_ROOMS.includes(+id)||!api.roomArt()[id]||busy())return false;
 if(t.rooms[id]===(t.rest|0))return false;const tk=choose({slot:"art-room",room:+id,visit:"later",mix:present(false)});t.rooms[id]=t.rest|0;if(!tk)return false;return playTalk("art-room",tk,{wall:wallArt(id)},id);};
// ---- camp (exact mix only, hurt + wall + flags gated) ----
const oCamp=H.camp;H.camp=function(k){const t=t38();if(t)t.rest=(t.rest|0)+1;if(!t||(api.sequential&&api.sequential.select("camp")))return oCamp.apply(this,arguments);
 const hurt=campHurt(),tone=campTone(hurt);t.prevHurt=!!hurt;t.lostFight=false;
 const tk=choose({slot:"camp",mix:present(false),hurt,tone});if(!tk)return oCamp.apply(this,arguments);return playTalk("camp",tk,{bg:S.rpg.s5.campBg(tk)});};
// ---- tavern: exact mix only; the owner layer first (party.js calls ownerVisit before tavern), then one companion story per arrival ----
const oTav=H.tavern;H.tavern=function(n){const s=api.st(),l=live(),t=t38();if(!s||!l||!t||!(n>=0&&n<=3))return oTav.apply(this,arguments);const vk=n+":"+l.steps;if(t.visitKey===vk)return;
 t.visitKey=vk;t.rest=(t.rest|0)+1;const first=!t.tav[n];t.tav[n]=1;if(api.sequential&&api.sequential.select("tavern"))return oTav.apply(this,arguments);
 const tk=choose({slot:"tavern",tavern:n+1,visit:first?"first":"later",mix:present(false)});if(!tk)return oTav.apply(this,arguments);
 s.packageTavernVisit=vk;s.z4TavernVisit=vk;s.batch2Visit={key:vk,used:true};s.visit=vk;s.shopN=0;return playTalk("tavern",tk,{bg:S.rpg.s5.tavernBg(n)});};
// ---- shop: exact-mix first with subset fallback; rate-limited to once per tavern visit ----
const oShop=H.shop;H.shop=function(){const s=api.st(),l=live(),t=t38();const vk=(s&&s.visit)||("s:"+(l?l.steps|0:0));
 if(t&&!busy()&&t.shopKey!==vk){const tk=choose({slot:"shop",mix:present(false)});
  if(tk){t.shopKey=vk;const bg=s&&s.visit&&S.rpg.s5&&S.rpg.s5.tavernBg?S.rpg.s5.tavernBg(+s.visit.split(":")[0]):null;return playTalk("shop",tk,{bg});}}
 return oShop?oShop.apply(this,arguments):undefined;};
// ---- after food: an earned favored-meal brag keeps priority; passes dish/fx/favors (actual class); rate-limited per rest/step ----
function foodKey(){const t=t38(),l=live();return (t?t.rest|0:0)+":"+(l?l.steps|0:0);}
const oAte=H.ateMeal;H.ateMeal=function(id,fx){const r=oAte?oAte.apply(this,arguments):false;if(r||!fx||busy())return r;
 const t=t38(),fk=foodKey();if(t&&t.foodKey===fk)return r;
 const it=root.RPG&&root.RPG.ITEMS&&root.RPG.ITEMS[id];
 const dishId=it&&it.dish?it.dish:normDish(id),dishName=it&&it.n?it.n:null;
 const tk=choose({slot:"after-food",mix:present(false),dish:id,dishId,dishName,fx,favors:mealFavors(fx)});
 if(!tk)return r;if(t)t.foodKey=fk;return playTalk("camp",tk,{bg:S.rpg.s5.campBg(tk)});};
// ---- ration eating (H.meal, party.js:883): routes rations into after-food so ration complaints can play ----
const oMeal=H.meal;H.meal=function(it,fx){const r=oMeal?oMeal.apply(this,arguments):undefined;
 if(!it||it.slot!=="use"||fx||busy())return r;
 const t=t38(),fk=foodKey();if(t&&t.foodKey===fk)return r;
 const tk=choose({slot:"after-food",mix:present(false),dish:"ration",dishId:"ration",dishName:it.n||"Ration",fx:null,isRation:true,favors:mealFavors(null)});
 if(!tk)return r;if(t)t.foodKey=fk;return playTalk("camp",tk,{bg:S.rpg.s5.campBg(tk)});};
// ---- fights ----
const SHEET={human:"knight",elf:"elf",dwarf:"dwarf",cat:"cat"};
function fill(x){const out=String(x).replace(/\{([HQSA])\}/g,(_,c)=>{const m=api.who(c);return m?m.name:"friend";});return root.CompanionDisplay?(root.CompanionDisplay.resolve||root.CompanionDisplay.rewrite)(out,live()):out;}
function el(t,c,x){const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e;}
function lineRow(l){const row=el("div","t38row");if(l[0]!=="N"){const m=api.who(l[0]);if(m){row.dataset.emo=PT.portrait(l[0],SHEET[m.race]||"knight",m.race,l[1]).mood;
   row.appendChild(el("span","s6fln",(root.CompanionDisplay?(root.CompanionDisplay.speakerLabel||root.CompanionDisplay.displayName)(m,live()):m.name)+": "));}}row.appendChild(el("span","s6flt",fill(l[2])));return row;}
function overlay(phase,tk){const st0=document.querySelector(".s4stage");if(!st0)return false;let fl=document.getElementById("s6fl");if(fl)fl.remove();fl=el("div","s6fl t38fl");fl.id="s6fl";fl.dataset.phase=phase;fl.dataset.t38=tk.id;
 tk.lines.forEach(l=>fl.appendChild(lineRow(l)));st0.appendChild(fl);const bot=document.getElementById("fbot");const hide=()=>{if(fl.dataset.phase===phase)fl.remove();};if(bot)bot.addEventListener("pointerdown",hide,{once:true});setTimeout(hide,3200);return true;}
function awake(c){if(c==="N")return true;const m=api.who(c);return !!m&&m.hp>0;}
let fightState={low:false,lowOk:false};
let fightMons=null;function fightMonsters(){try{const F=S.rpg.fight&&S.rpg.fight();if(F&&Array.isArray(F.m)&&F.m.length)fightMons=F.m.map(m=>m.n);}catch(e){}return fightMons||[];}/* EGL-63: remembered, because F is cleared before the after-fight talk */
const oStart=H.fightStart;H.fightStart=function(){fightMonsters();const t=t38(),l=live();fightState={low:false,lowOk:false};if(t&&l){if(!Number.isInteger(t.lowGap))t.lowGap=gap(l.vseed,"t38:lowgap:0",2,4);t.lowN=(t.lowN|0)+1;fightState.lowOk=t.lowN>=t.lowGap;}
 const tk=t?choose({monsters:fightMonsters(),slot:"fight",moment:"start",mix:present(false),can:awake}):null;if(tk&&overlay("start",tk))return;return oStart?oStart.apply(this,arguments):undefined;};
// low-hp / down: at most 1 per fight, about 1 in 3 fights (seeded gap 2-4), never on a monster-warning round; the speaker is awake and not the one hurt
H.fightLow=function(ev){const t=t38(),l=live();if(!t||!l||!ev||fightState.low||!fightState.lowOk||ev.warn)return false;const hurt=l.party[ev.i];const code=hurt===l.party[0]?"H":["Q","S","A"].find(c=>api.who(c)===hurt)||null;
 const tk=choose({monsters:fightMonsters(),slot:"fight",moment:ev.kind==="down"?"down":"low-hp",mix:present(false),can:c=>awake(c)&&c!==code});if(!tk)return false;
 if(!overlay(ev.kind,tk))return false;fightState.low=true;t.lowN=0;const p=t.lowGap;t.lowK=(t.lowK|0)+1;t.lowGap=gap(l.vseed,"t38:lowgap:"+t.lowK,2,4,p);return true;};
// win: one line on the Victory panel every 3-5 wins (seeded), never on the Golem win, never on the same win as the after-fight talk
function afterDue(s){const pk=Number.isInteger(s.afterGap)&&(s.afterCount|0)+1>=s.afterGap;const z4=zone()===4&&((s.z4Wins|0)+1)%3===0;return pk||z4;}
const oEnd=H.fightEnd;H.fightEnd=function(how){const r=oEnd?oEnd.apply(this,arguments):undefined;const t=t38(),l=live(),s=api.st(),F=S.rpg.fight&&S.rpg.fight();
 if(how==="lose"&&t)t.lostFight=true;
 if(how!=="win"||!t||!l||!s||!F||F.m.some(m=>m.boss))return r;if(!Number.isInteger(t.winGap))t.winGap=gap(l.vseed,"t38:wingap:0",3,5);t.winN=(t.winN|0)+1;
 if(t.winN<t.winGap||afterDue(s))return r;const tk=choose({monsters:fightMonsters(),slot:"fight",moment:"win",mix:present(false),can:awake});if(!tk)return r;
 const mn=document.getElementById("fmenu");if(!mn)return r;const box=el("div","s4note t38win");box.dataset.t38=tk.id;tk.lines.forEach(x=>box.appendChild(lineRow(x)));const go=document.getElementById("fdone");mn.insertBefore(box,go||null);
 t.winN=0;const p=t.winGap;t.winK=(t.winK|0)+1;t.winGap=gap(l.vseed,"t38:wingap:"+t.winK,3,5,p);return r;};
// after: exact mix only; stickers over live game with no backdrop. A1-A6 scenes and due after-talks never suppress each other.
function playAfterStickers(tk){queueJournal(tk,null);
 if(document&&document.body&&typeof document.body.appendChild==="function")return stickerTalk(tk.id,tk.lines.map(l=>l.slice()),null);
 return playTalk("after-fight",tk,{bg:null});}
function afterSceneDone(fn){if(!busy()){fn();return;}
 let done=false;const go=()=>{if(done||busy())return;done=true;if(obs)try{obs.disconnect();}catch(e){}if(tm)clearInterval(tm);fn();};
 let obs=null,tm=0;
 if(typeof MutationObserver==="function"&&document&&document.documentElement){obs=new MutationObserver(go);obs.observe(document.documentElement,{attributes:true,attributeFilter:["class"]});}
 tm=setInterval(go,80);}
const oCont=H.fightContinue;H.fightContinue=function(snap){const s=api.st();if(!s||!Number.isInteger(s.afterGap)||(s.afterCount|0)+1<s.afterGap||busy())return oCont?oCont.apply(this,arguments):false;
 const seqA=api.sequential&&typeof api.sequential.select==="function"?api.sequential.select("after-fight",snap):null;
 const isAScene=!!(seqA&&/^A[1-6]$/.test(seqA.id));
 const tk=choose({monsters:fightMonsters(),slot:"fight",moment:"after",mix:present(true),can:awake});
 if(isAScene){const r=oCont?oCont.apply(this,arguments):false;if(tk)afterSceneDone(()=>playAfterStickers(tk));return r||!!tk;}
 if(!tk)return oCont?oCont.apply(this,arguments):false;
 s.afterCount=0;const prev=s.afterGap,pd=api.packageDialogue;do{s.afterGap=pd&&pd.rand?pd.rand():5+Math.floor(Math.random()*6);}while(s.afterGap===prev);if(zone()===4)s.z4Wins=(s.z4Wins|0)+1;
 return playAfterStickers(tk);};
// ---- automatic camp talks (t3265u, Jeremy): no who-to-talk picker. At camp arrival and at every rest the picker chooses on its own,
// at random, from what the dialogue tree allows now (trigger camp / camp_bond, zone, flags, bond, the tree's own camp-state rule, not yet seen)
// with the EXACT party mix only, plus any registered T38 camp talk (exact mix). The talk plays as stickers over the live game: full 3:4 approved
// portraits, no backdrop. Later gates (hurt, wall) slot in through campGates. Nothing qualifying -> false, and the old camp chain plays as today.
const campGates=[]; // later orders (hurt, wall) push fn(node,ctx)->bool here
function campMixCodes(){return ["Q","S","A"].filter(c=>api.who(c)).join("");}
function campTreeCands(){const DT=root.DialogueTree;if(!DT||typeof DT.nodes!=="function"||typeof DT.isEligible!=="function")return [];
 const s=api.st(),l=live();if(!s||!l)return [];if(typeof DT.treeState==="function")DT.treeState(s);
 const pc=campMixCodes();let zone=1;try{zone=S.state().zone||1;}catch(e){}
 const cs=typeof DT.campStateNow==="function"?DT.campStateNow():null;
 const ctx={s,who:api.who,partyCodes:pc,zone,campState:cs};
 return DT.nodes().filter(n=>(n.category==="camp"||n.category==="bonding")&&(n.trigger==null||n.trigger==="camp"||n.trigger==="camp_bond")
  &&(n.partySubset==="any"?pc==="":n.partySubset===pc)&&DT.isEligible(n,Object.assign({category:n.category},ctx))&&campGates.every(g=>{try{return g(n,ctx)!==false;}catch(e){return true;}}));}
function campAuto(k,why){const t=t38(),l=live(),s=api.st();if(!t||!l||!s||busy())return false;
 const step=l.steps|0;if(t.campStep===step)return false; // rate limit across repeat rests at the same camp stop
 if(api.sequential&&api.sequential.select("camp"))return false; // sequential keeps priority, as in the old chain
 const hurt=campHurt(),tone=campTone(hurt),cands=campTreeCands();
 const cctx={slot:"camp",mix:present(false),hurt,tone,zone:zone(),brunn:api.brunnVer?api.brunnVer():null,walls:s.walls||null,treeFlags:s.treeFlags||null};
 const hasT38=pools(talks(),cctx).length>0;
 const pool=cands.map(n=>({tree:n})).concat(hasT38?[{t38:true}]:[]);if(!pool.length)return false;
 const pickOne=pool[Math.floor(Math.random()*pool.length)];
 t.prevHurt=!!hurt;t.lostFight=false;
 if(pickOne.t38){const tk=choose({slot:"camp",mix:present(false),hurt,tone});if(!tk)return false;t.rest=(t.rest|0)+1;t.campStep=step;last.push({slot:"camp",id:tk.id,auto:why||"arrive"});return stickerTalk(tk.id,tk.lines.map(l=>l.slice()),null);}
 const n=pickOne.tree;s.treeSeen=s.treeSeen||{};s.treeSeen[n.id]=(s.treeSeen[n.id]|0)+1;t.rest=(t.rest|0)+1;t.campStep=step;
 if(root.Variety&&typeof root.Variety.flushJournal==="function"){try{root.Variety.flushJournal(k);}catch(e){}}
 last.push({slot:"camp",id:n.id,auto:why||"arrive"});return stickerTalk(n.id,n.opener,n);}
function stkName(code){const m=api.who(code);if(!m)return "";return code==="H"?(root.CompanionDisplay&&root.CompanionDisplay.speakerLabel?root.CompanionDisplay.speakerLabel(m,live()):m.name):(root.CompanionDisplay?root.CompanionDisplay.displayName(m,live()):m.name);/* EGL-63 fix 5 */}
function stkPortrait(code,mood){const m=api.who(code);if(!m)return null;return PT.portrait(code,SHEET[m.race]||"knight",m.race,mood);}
function closeStickers(){const o=document.getElementById("t38camp");if(o)o.remove();}
function stickerTalk(id,opener,node){closeStickers();
 const o=el("div");o.id="t38camp";o.dataset.talk=id;o.dataset.phase="opener";o.setAttribute("role","dialog");
 const cast=[];opener.concat(node?(node.choices||[]).flatMap(c=>c.reply||[]):[]).forEach(l=>{if(/^[HQSA]$/.test(l[0])&&!cast.includes(l[0])&&api.who(l[0]))cast.push(l[0]);});
 const ORDER=["A","H","S","Q"];cast.sort((a,b)=>ORDER.indexOf(a)-ORDER.indexOf(b));
 const st=el("div","t38camp-st");const w=Math.min(190,Math.floor(((root.innerWidth||412)-24-(cast.length-1)*8)/Math.max(1,cast.length)));st.style.setProperty("--t38cw",Math.max(64,w)+"px");
 const figs={};cast.forEach(code=>{const f=el("div","t38camp-f");f.dataset.code=code;const box=el("span","t38camp-p"),im=el("img");im.alt="";box.appendChild(im);f.appendChild(box);f.appendChild(el("span","t38camp-n",stkName(code)));st.appendChild(f);figs[code]=im;});
 o.appendChild(st);
 let vnBg="";try{vnBg=S.rpg.s5.campBg();}catch(e){}
 const bx=el("div","t38camp-box"),nm=el("div","t38camp-name"),tx=el("div","t38camp-t"),ch=el("div","t38camp-ch");bx.appendChild(nm);bx.appendChild(tx);bx.appendChild(ch);o.appendChild(bx);
 let lines=opener.map(l=>l.slice()),i=0,phase="opener",locked=false;
 function paint(){const l=lines[i];if(!l)return;const spk=l[0];nm.textContent=/^[HQSA]$/.test(spk)?stkName(spk):"";nm.style.display=nm.textContent?"":"none";tx.textContent=fill(l[2]);o.dataset.line=i;o.dataset.who=spk;o.dataset.emo=l[1];
  cast.forEach(code=>{const pt=stkPortrait(code,code===spk?l[1]:"calm");if(!pt)return;const im=figs[code];im.dataset.emo=pt.mood;im.onerror=()=>{im.onerror=null;if(pt.calm&&im.getAttribute("src")!==pt.calm)im.src=pt.calm;};im.src=pt.src;figs[code].parentNode.classList.toggle("speaking",code===spk);});if(root.DialogueVN)root.DialogueVN.camp(o,lines,i,vnBg,false);}
 function choices(){phase="choices";o.dataset.phase="choices";ch.replaceChildren();node.choices.forEach(c=>{const b=el("button","t38camp-b",fill(c.label));b.type="button";b.dataset.choice=c.id;
   b.addEventListener("pointerdown",e=>{e.preventDefault();e.stopPropagation();});
   b.addEventListener("click",e=>{e.preventDefault();e.stopPropagation();if(locked)return;locked=true;const s=api.st();if(s&&root.DialogueTree&&typeof root.DialogueTree.commitChoice==="function"){const sv=s.treeSeen[node.id];root.DialogueTree.commitChoice(s,node,c,api.who);s.treeSeen[node.id]=sv;}
    lines=(c.reply||[]).map(l=>l.slice());i=0;phase="reply";o.dataset.phase="reply";ch.replaceChildren();locked=false;if(lines.length)paint();else closeStickers();});
   ch.appendChild(b);});if(root.DialogueVN)root.DialogueVN.camp(o,lines,i,vnBg,true);}
 function next(){if(phase==="choices")return;if(i+1<lines.length){i++;paint();return;}if(phase==="opener"&&node&&Array.isArray(node.choices)&&node.choices.length){choices();return;}closeStickers();}
 o.addEventListener("pointerdown",e=>{e.stopPropagation();});o.addEventListener("click",e=>{e.preventDefault();e.stopPropagation();next();});
 document.body.appendChild(o);paint();return true;}
API.campAuto=campAuto;API.closeStickers=closeStickers;API.campGates=campGates;
const css=document.createElement("style");css.textContent=`
.s6fl.t38fl{flex-direction:column;align-items:stretch;gap:4px}.t38row{display:flex;align-items:center;gap:8px;min-width:0}.t38row .s6flt{min-width:0;overflow-wrap:break-word}
/* WO-SA-DIALOGUE-ART-REPLACE-ALL t3195u: fight talk rows carry no thumbnail. t3265u: automatic camp talk as stickers over the live game, full 3:4 approved portraits, no backdrop */
#t38camp{position:fixed;inset:0;z-index:60;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;padding:calc(8px + env(safe-area-inset-top)) 8px calc(150px + env(safe-area-inset-bottom));box-sizing:border-box;background:transparent;touch-action:manipulation;font:16px Georgia,serif;color:#efe0b8}
#t38camp .t38camp-st{display:flex;justify-content:center;align-items:flex-end;gap:8px;flex:1;min-height:0;width:100%;padding-bottom:10px;overflow:hidden}
#t38camp .t38camp-f{display:flex;flex-direction:column;align-items:center;gap:4px;opacity:.82;transition:opacity .15s}
#t38camp .t38camp-f.speaking{opacity:1}
#t38camp .t38camp-p{display:block;width:var(--t38cw,120px);aspect-ratio:3 / 4;filter:drop-shadow(0 5px 8px #100b18)}
#t38camp .t38camp-p img{display:block;width:100%;height:100%;object-fit:contain;object-position:50% 100%}
#t38camp .t38camp-p{max-height:100%}
#t38camp .t38camp-f{max-height:100%;min-height:0}
#t38camp .t38camp-p{flex:1 1 auto;min-height:0;height:auto}
#t38camp .t38camp-n{display:inline-block;padding:2px 9px;font:600 13px Georgia,serif;background:#2a1a48;border:1px solid #8f74e0;border-radius:8px;white-space:nowrap}
#t38camp .t38camp-box{width:100%;max-width:480px;box-sizing:border-box;background:rgba(20,12,34,.92);border:2px solid #b89cff;border-radius:10px;padding:10px 12px;box-shadow:0 4px 14px rgba(0,0,0,.7)}
#t38camp .t38camp-name{display:inline-block;margin-bottom:4px;font:600 14px Georgia,serif;color:#ffe3a0}
#t38camp .t38camp-t{min-height:2.6em;line-height:1.32}
#t38camp .t38camp-ch{display:flex;flex-direction:column;gap:6px;margin-top:6px}
#t38camp .t38camp-ch:empty{display:none}
#t38camp .t38camp-b{min-height:44px;padding:8px 10px;font:600 15px Georgia,serif;color:#efe0b8;background:#2a1a48;border:1px solid #8f74e0;border-radius:8px;text-align:left}`;
document.head.appendChild(css);
API.test={useTalks(b){extra=b||null;cache=null;return validate(batches(),api.roomArt(),{allowTest:root.T38_ALLOW_TEST===true});},last:()=>JSON.parse(JSON.stringify(last)),talks:()=>JSON.parse(JSON.stringify(talks())),
 device:()=>loadDevice(root.localStorage),fight:()=>JSON.parse(JSON.stringify(fightState)),state:()=>JSON.parse(JSON.stringify(t38()||{}))};
})(typeof window!=="undefined"?window:globalThis);
