/* Secret of the Adventure - Stage 4: hero creation, party screen, equip, backpack, turn-based fights, camp/tavern saves, death restore.
   Private build. No ads, no network. Art drawn in code (canvas). Uses window.RPG (rules.js). */
(function(){
"use strict";
const R=window.RPG,S=window.SOTA,M=window.MAZE,C=S.core,N=M.n;
const SAVE="sota.party",DEV_NOFIGHT="sota.dev.nofight";
const DEV_OK=!(location.hostname==="appassets.androidplatform.net"||document.documentElement.classList.contains("play-offline"));
// Stage 6 story hooks: story.js fills window.S6H; off in maze-only test mode (dev.nofight)
function flushCampNotes(k){/* WO-SA-CAMP-NOTE-FLUSH-ORDER: queued camp journal notes (s.vjournal) are written at camp entry itself, before any H.camp wrapper or the auto camp talk can short-circuit, so the flush no longer depends on script load order. Variety.flushJournal is idempotent per note id (it skips any id already in js.done["vj:"+id] and empties the queue), so repeat calls at the same camp never write a note twice. */try{const V=window.Variety;if(V&&typeof V.flushJournal==="function")V.flushJournal(k);}catch(e){console.error(e);}}
function h6(k,a,b){if(k==="camp")flushCampNotes(a);try{const H=window.S6H;if(!H||!H[k]||DEV_OK&&(localStorage.getItem(DEV_NOFIGHT)==="1"||localStorage.getItem("sota.dev.nostory")==="1"))return undefined;return H[k](a,b);}catch(e){console.error(e);return undefined;}}
const displayText=t=>window.CompanionDisplay?window.CompanionDisplay.rewrite(t,live):t;
const $=id=>document.getElementById(id),el=(t,c,txt)=>{const e=document.createElement(t);if(c)e.className=c;if(txt!=null)e.textContent=displayText(txt);return e;};
const clone=o=>JSON.parse(JSON.stringify(o));
function tapBtn(label,fn,cls){const b=el("button","ink s4b"+(cls?" "+cls:""),label);b.addEventListener("click",e=>{e.preventDefault();fn();});return b;}
// ---------- state ----------
// live: what you have now. save: the active slot snapshot used for death restore.
let save=null,live=null,ui=null,stepsSince=99,fightNo=0,roll=null;let skDue=false;/* t3335u phase 3: one-time Skills note due after a load */
// t2670u/t2675u: per-save dialogue value (separate from the combat seed). New game = fresh value; old saves get one once on load, then saved.
function freshVseed(){try{const a=new Uint32Array(1);(window.crypto||{}).getRandomValues(a);if(a[0])return a[0];}catch(e){}return ((Math.random()*4294967295)>>>0)||1;}
function ensureVseed(){if(!live||(live.vseed>>>0))return false;live.vseed=freshVseed();if(!live.vpools||typeof live.vpools!=="object")live.vpools={};if(!live.vpick||typeof live.vpick!=="object")live.vpick={};
 if(save&&!(save.vseed>>>0)){save.vseed=live.vseed;save.vpools=save.vpools||{};save.vpick=save.vpick||{};try{localStorage.setItem(SLOT+activeSlot,JSON.stringify(save));if(Number(localStorage.getItem(ACTIVE)||0)===activeSlot)localStorage.setItem(SAVE,JSON.stringify(save));}catch(e){}}return true;}
/* WO-SA-ECON-SAVE-FIELDS (t3278u / t3300u). Additive save fields for the tavern stock economy. The save stays v:1.
   Shapes: SCOPE 7d018efe section 9 (lines 223-226) and section 5 (lines 127-130); stock keys: SCOPE section 1 (lines 40-51), TE 61b7c6bd section 2 and section 11.
   migrateEconomy(L) runs in memory on every load path. It never writes storage. The migrated fields reach storage on the next normal save,
   and that save first keeps one raw copy of the older slot (econBackupOnce). Interface I3 is AGREED with Game Logic: I3-PROPOSAL.md. */
const ECON_CAP=30;                                   // TE section 2 "Cap per item per tavern 30"; I3 answer 1: use E.stockCap if it exists, else 30
const ECON_SLOTS=["weapon","offhand","helmet","chest","gloves","boots","acc1","acc2"]; // rules.js:112 equip slots
const ECON_PITY=["2","3","4","5"];                    // SCOPE section 6 line 185: live.rarePity = {2:0, 3:0, 4:0, 5:0}
const ECON_PITY_MAX=7;                               // I3 answer 8: pity 0..7 (pity 8: the 8th won fight gives the rare)
const ECON_SHOP_GEAR=/^s([1-4])_/;                    // shop gear ids s<tier>_*, tier = tavern index + 1 (econ.js:56-62)
const ECON_RARES=["r_briar_heart","r_moonlit_fang","r_griffin_talon","r_golem_ember"]; // I3 answer 1: R2..R5, turn-in only, start 0
const econObj=o=>!!o&&typeof o==="object"&&!Array.isArray(o);
const econUid=u=>Number.isInteger(u)&&u>0;
let econStockStartPending=false;                     // true when the fallback below was used (E.stockStart not loaded yet)
function econCap(){const c=window.ECON&&window.ECON.stockCap;return Number.isInteger(c)&&c>0?c:ECON_CAP;}
// I3: E.stockStart(t) -> {[itemId]: startH} for tavern t (0..3). Called behind a guard.
function econStockStart(t){
 const EC=window.ECON;
 if(EC&&typeof EC.stockStart==="function"){try{const o=EC.stockStart(t);if(econObj(o))return o;}catch(e){}}
 econStockStartPending=true;
 return econStockStartFallback(t);}
// FALLBACK: I3 answer 1, the exact values Game Logic will ship for E.stockStart, including the 4 rare keys at 0.
// Other values from SCOPE section 1 table (lines 44-51), TE section 2, TE section 14 Q3.
function econStockStartFallback(t){
 const EC=window.ECON||{},o={};
 ["ration","potion","ether","salts"].forEach(id=>{o[id]=3;});
 if(t>=1){o.p_gheal=3;o.p_gmana=3;}
 if(t>=2){o.p_grand=3;o.p_grevive=3;}
 try{(EC.stock(t).ing||[]).forEach(id=>{o[id]=3;});}catch(e){}
 ["i_griffinegg","i_hydrascale","i_dragonmeat"].forEach(id=>{o[id]=0;});
 Object.keys(EC.PARTS||{}).forEach(id=>{o[id]=0;});
 if(t>=2){o.p_silk=3;o.p_hide=3;o.p_shard=3;}
 ["j_tooth","j_bone","j_scale","j_horn","j_gem"].forEach(id=>{o[id]=0;});
 ECON_RARES.forEach(id=>{o[id]=0;});
 return o;}
function migrateEconomy(L){
 if(!econObj(L)||!Array.isArray(L.party))return L;
 const CAP=econCap();
 // 1. Per-tavern stock (SCOPE section 9 line 223, line 229; TE section 11). Only taverns that already have a stock map are filled,
 //    so a tavern never opened keeps today's lazy creation by shopCounts (I3 answer 3).
 //    Counts (I3 answer 9): negative, non-numeric or NaN -> start value; over the cap -> cap; 0..cap kept, including old counts above 3.
 if(L.tavernStock!==undefined&&!econObj(L.tavernStock))L.tavernStock={};
 if(econObj(L.tavernStock))for(const t of Object.keys(L.tavernStock)){
  if(!/^[0-3]$/.test(t))continue;
  let q=L.tavernStock[t];if(!econObj(q)){q={};L.tavernStock[t]=q;}
  const st=econStockStart(+t);
  for(const id of Object.keys(st))if(q[id]===undefined||q[id]===null)q[id]=st[id];
  for(const id of Object.keys(q)){const h=q[id];
   if(typeof h!=="number"||!Number.isFinite(h)||h<0){const v=st[id];q[id]=typeof v==="number"&&Number.isFinite(v)&&v>=0?Math.min(v,CAP):0;}
   else if(h>CAP)q[id]=CAP;}}
 // 2. Copy ledger (SCOPE section 5 lines 127, section 9 line 224). Ledger copies no slot uses are kept, never pruned (I3 answer 6).
 if(!econObj(L.gearCopies))L.gearCopies={next:1,list:[]};
 const G=L.gearCopies;
 if(!Array.isArray(G.list))G.list=[];
 const byUid=new Map();
 for(const cp of G.list){if(!econObj(cp)||!econUid(cp.uid)||byUid.has(cp.uid))continue;byUid.set(cp.uid,cp);
  if(!Number.isInteger(cp.rank)||cp.rank<0)cp.rank=0;
  if(cp.sp===undefined)cp.sp=null;
  if(cp.tav===undefined){const m=typeof cp.id==="string"&&cp.id.match(ECON_SHOP_GEAR);cp.tav=m?+m[1]-1:null;}}
 let next=econUid(G.next)?G.next:1;
 for(const cp of G.list)if(econObj(cp)&&econUid(cp.uid)&&cp.uid>=next)next=cp.uid+1; // next stays above every uid ever listed, duplicates included
 const used=new Set();
 const newCopy=(id,tav)=>{const cp={uid:next++,id,tav,rank:0,sp:null};G.list.push(cp);byUid.set(cp.uid,cp);used.add(cp.uid);return cp.uid;};
 // a uid is kept only if it names a ledger copy of the same item id that no other slot has claimed yet
 const keep=(u,id)=>econUid(u)&&byUid.has(u)&&!used.has(u)&&byUid.get(u).id===id;
 const oldBag=new Map(),oldEq=new Map();
 // 3. Parallel uid arrays (SCOPE section 5 lines 129-130, section 9 line 225).
 const members=L.party.map((c,i)=>[c,i]).filter(x=>econObj(x[0]));
 for(const [c] of members){
  if(!Array.isArray(c.bag))continue;
  const old=Array.isArray(c.bagUid)?c.bagUid:[];
  c.bagUid=c.bag.map(()=>0);oldBag.set(c,old);}
 for(const [c] of members){
  if(!econObj(c.equip))continue;
  const old=econObj(c.equipUid)?c.equipUid:{},nu={};
  for(const s of ECON_SLOTS)nu[s]=0;
  for(const s of Object.keys(old))if(!(s in nu))nu[s]=old[s];
  c.equipUid=nu;oldEq.set(c,old);}
 // Slot order for claiming and for orphans (I3 answer 5): party index, then equip before bag, then slot order
 // (equip: weapon, offhand, helmet, chest, gloves, boots, acc1, acc2; bag: index 0, 1, 2, ...).
 const slots=[];
 for(const [c] of members){
  if(econObj(c.equip))for(const s of ECON_SLOTS){const id=c.equip[s];if(id!=null)slots.push({c,kind:"e",s,id});}
  if(Array.isArray(c.bag))c.bag.forEach((id,k)=>slots.push({c,kind:"b",k,id}));}
 const getU=x=>x.kind==="e"?(oldEq.get(x.c)||{})[x.s]:(oldBag.get(x.c)||[])[x.k];
 const setU=(x,u)=>{if(x.kind==="e")x.c.equipUid[x.s]=u;else x.c.bagUid[x.k]=u;};
 for(const x of slots){const u=getU(x);if(keep(u,x.id)){used.add(u);setU(x,u);}}
 // 4. Shop gear with no valid uid: first re-attach an UNCLAIMED ledger copy with the same id (I3 answer 5), preferring the highest rank,
 //    then a non-null sp, then the lowest uid. Only if none exists, mint a new rank-0 copy tagged to its own tier's tavern
 //    (pre-update gear, Game Builder Q2 ruling; SCOPE section 13 line 307). Only shop gear s1_*..s4_* gets copies;
 //    chest, start and worn gear stays uid 0 (SCOPE section 5 line 123). mazeSlots are item-id bindings and are never touched (I3 answer 7).
 const orphan=(id)=>{let best=null;for(const cp of byUid.values()){if(cp.id!==id||used.has(cp.uid))continue;
   if(!best){best=cp;continue;}
   const bs=best.sp!=null,cs=cp.sp!=null;
   if(cp.rank>best.rank||(cp.rank===best.rank&&cs&&!bs)||(cp.rank===best.rank&&cs===bs&&cp.uid<best.uid))best=cp;}
  return best;};
 for(const x of slots){
  const cur=x.kind==="e"?x.c.equipUid[x.s]:x.c.bagUid[x.k];
  if(cur!==0||typeof x.id!=="string")continue;
  const m=x.id.match(ECON_SHOP_GEAR);if(!m)continue;
  const o=orphan(x.id);
  if(o){used.add(o.uid);setU(x,o.uid);}else setU(x,newCopy(x.id,+m[1]-1));}
 G.next=next;
 // 5. Pity counters (SCOPE section 6 line 185, section 9 line 226). I3 answer 8: clamp to 0..7.
 if(!econObj(L.rarePity))L.rarePity={};
 for(const z of ECON_PITY){const v=L.rarePity[z];L.rarePity[z]=!Number.isInteger(v)||v<0?0:Math.min(v,ECON_PITY_MAX);}
 return L;}
// The single uid allocator (I3 answer 4: buy calls SOTA.rpg.econNextUid()). Returns a fresh uid, unique within this save,
// from gearCopies.next, and advances next on the live save object, which doSave writes (clone(live)). Migration uses the same counter.
function econNextUid(L){L=L||live;if(!econObj(L))return 0;migrateEconomy(L);const u=L.gearCopies.next;L.gearCopies.next=u+1;return u;}
// Raw backup before the first write that stores migrated fields. Separate key from any ".bak" (playerChar backup), never overwritten.
function econMigrated(o){return econObj(o)&&(o.gearCopies!==undefined||o.rarePity!==undefined);}
function econBackupOnce(slot,next){
 try{if(!econMigrated(next))return false;
  let key=SLOT+slot,raw=localStorage.getItem(key);
  if(raw==null&&slot===0){key=SAVE;raw=localStorage.getItem(key);}
  if(raw==null)return false;
  let o=null;try{o=JSON.parse(raw);}catch(e){}
  if(econMigrated(o))return false;                  // stored slot already holds the new fields: nothing to protect
  const bk=SLOT+slot+".econbak";
  if(localStorage.getItem(bk)!=null)return false;   // never overwrite an existing backup
  localStorage.setItem(bk,raw);return true;
 }catch(e){return false;}}
/* WO-SA-CS-SAVE-MIGRATION (t3186u character select). Additive: the save stays v:1 and older builds ignore the new field.
   playerChar is "hero"|"mira"|"sorrel"|"brunn" once the player has chosen. A save with no valid playerChar is a LEGACY save:
   it plays as "hero" but stays legacy (nothing is written on load) so the display seat can keep the old race rule (Alden).
   Game Builder ruling: no archer remap. Archer stays a hidden legacy class and old archer saves load unchanged. */
const PLAYER_CHARS=["hero","mira","sorrel","brunn"];
const isPlayerChar=v=>PLAYER_CHARS.includes(v);
function storedPlayerChar(){ // the active slot as stored, not the live copy
 try{let raw=localStorage.getItem(SLOT+activeSlot);if(raw==null&&activeSlot===0)raw=localStorage.getItem(SAVE);const o=JSON.parse(raw||"null");return o&&isPlayerChar(o.playerChar)?o.playerChar:null;}catch(e){return null;}}
function playerChar(){if(!live)return null;if(isPlayerChar(live.playerChar))return live.playerChar;const s=storedPlayerChar();return s;}
function effectivePlayerChar(){return playerChar()||"hero";}
function isLegacySave(){return playerChar()===null;}
// Before the first write that adds playerChar to an older slot, keep one raw copy of that slot (SCOPE section 4 step 4).
function csBackupOnce(slot){try{const raw=localStorage.getItem(SLOT+slot);if(raw==null)return;const o=JSON.parse(raw);if(!o||typeof o!=="object"||isPlayerChar(o.playerChar))return;
  const k=SLOT+slot+".bak";if(localStorage.getItem(k)==null)localStorage.setItem(k,raw);}catch(e){}}
function setPlayerChar(c){if(!isPlayerChar(c)||!live)return false;
 const had=Object.prototype.hasOwnProperty.call(live,"playerChar"),prev=live.playerChar;live.playerChar=c;
 if(!save)return true;// no stored save yet: kept in memory, written by the normal save that creates it
 try{csBackupOnce(activeSlot);const next=clone(save);next.playerChar=c;
  localStorage.setItem(SLOT+activeSlot,JSON.stringify(next));if(Number(localStorage.getItem(ACTIVE)||0)===activeSlot)localStorage.setItem(SAVE,JSON.stringify(next));
  save=next;return true;}catch(e){if(had)live.playerChar=prev;else delete live.playerChar;return false;}}
function validSave(o){try{return o&&o.v===1&&Array.isArray(o.party)&&o.party.length>=1&&o.party.length<=4&&o.party.every(c=>R.allowed(c.race,c.cls)&&c.lvl>=1&&c.lvl<=R.CAP)&&R.DIFF[o.diff]&&o.at&&o.at.x>=0&&o.at.x<N&&o.at.y>=0&&o.at.y<N&&o.rooms&&Array.isArray(o.rooms.s)&&Array.isArray(o.rooms.c);}catch(e){return false;}}
// Four independent saves; active points at the last written/loaded slot. SAVE mirrors it for older builds.
const SLOT=SAVE+".slot",ACTIVE=SAVE+".active";
let activeSlot=0;
function readSave(key){try{const o=JSON.parse(localStorage.getItem(key)||"null");return validSave(o)?o:null;}catch(e){return null;}}
function saveSlots(){const slots=Array.from({length:4},(_,i)=>readSave(SLOT+i));
 if(!slots.some(Boolean)){const old=readSave(SAVE);if(old){slots[0]=old;try{localStorage.setItem(SLOT+0,JSON.stringify(old));}catch(e){}}}return slots;}
{const slots=saveSlots();let i=0;try{i=Number(localStorage.getItem(ACTIVE)||0);}catch(e){}
 activeSlot=Number.isInteger(i)&&i>=0&&i<4&&slots[i]?i:Math.max(0,slots.findIndex(Boolean));
 if(slots[activeSlot]){save=slots[activeSlot];live=clone(save);skDue=live.party.some(skNoteDue);live.party.forEach(c=>{R.clampPoints(c);R.migrateSkills(c);});/* t2358u/t2360u old saves; t3335u skills: ranks, active 5, picks */wakeLoaded();migrateMealBuffs(live);/* t2778u */migrateSaltsBoxes(live);migrateEconomy(live);/* WO-SA-ECON-SAVE-FIELDS, in memory only */ensureVseed();setTimeout(()=>{repairJoins();migrateEconomy(live);if(typeof R.migrateClasses==="function")R.migrateClasses(live);},0);/* t3335u: after story.js is loaded (its party plan); Storage boot-order fix + WO-SA-CS-CLASS-LOCK */}}
function hpMul(){return R.DIFF[live.diff].hp;}
/* t3335u (plan item 8, old-save companion repair): before the here-tab fix a save could get past a tavern without its companion joining
   (Mira T1, Sorrel T2, Brunn T4; nobody at T3). On load, the highest tavern reached (lastTav, a save made at a tavern, or a save made in
   zone z which lies past tavern z-1) gets every missed join added once, in order, with the normal join rule (RPG.companionFor and the save's
   party plan). No scene or line is played. Brunn's save/died version is still decided by the story's own two-of-three rule (brunnVer).
   A save that already has them gets nobody new (companionFor only matches the next one). */
function tavReached(){if(!live)return -1;let m=-1;const L=live.lastTav;if(L&&Number.isInteger(L.t))m=Math.max(m,L.t);const a=live.at;
 if(a&&Number.isInteger(a.x)&&Number.isInteger(a.y)&&a.x>=0&&a.y>=0&&a.x<N&&a.y<N){const t=tavIdx(a.x,a.y);if(t>=0)m=Math.max(m,t);else{const z=+C.zoneOf[a.y*N+a.x]||1;m=Math.max(m,Math.min(3,z-2));}}return m;}
/* t3335u phase 3 (Eve): an old save whose loadout was never set (no slotv) and that knows more than 5 skills gets the strongest 5 on load
   and a one-time note (live.skNote, kept in the save) that skills can be swapped in the Skills tab. Shown with the join repair's toast. */
function skNoteDue(c){return !!(c&&c.slotv!==1&&Array.isArray(c.skills)&&c.skills.length>R.LOADOUT);}
const SK_NOTE="Your 5 strongest skills are set for fights. Swap skills any time in the Skills tab (Backpack).";
function repairJoins(){const due=skDue&&live&&!live.skNote;skDue=false;if(due){live.skNote=1;}const got0=repairJoins0();if(due&&!got0.length){try{toast.ms=4500;toast(SK_NOTE);}catch(e){}}else if(due){try{toast.ms=4500;toast(got0.join(" and ")+" joined the party. "+SK_NOTE);}catch(e){}}return got0;}
function repairJoins0(){if(!live||!Array.isArray(live.party)||!live.party.length)return [];const got=[],top=tavReached(),plan=h6("plan");
 for(let t=0;t<=top;t++){const def=R.companionFor(t,live.party,plan);if(def){const c=R.makeCompanion(def,R.partyLevel(live.party));live.party.push(c);got.push(c.name);}}
 if(got.length){live.joinRepair=(live.joinRepair||[]).concat(got);try{toast(got.join(" and ")+" joined the party.");}catch(e){}}return got;}
function roomsNow(){const s=[],c=[];for(let i=0;i<C.solvedR.length;i++){if(C.solvedR[i])s.push(i);if(C.clearedR[i])c.push(i);}return {s,c};}
function placeName(x,y){const t=tavIdx(x,y);if(t>=0)return "Tavern "+(t+1);const k=M.camps.findIndex(c=>c[0]===x&&c[1]===y);return k>=0?"Camp "+(k+1):"the start";}
// make a save. Only allowed at a camp or tavern (or once, at the very start when the hero is made).
let tentUndo=null;
function doSave(start,slot=activeSlot){if(!Number.isInteger(slot)||slot<0||slot>3)return false;tentUndo=null;const p=S.state(),endOk=!start&&endSaveMode&&endSaveDue();/* t2721u fix1: the end-of-game save */if(!start&&!endOk&&!R.isSavePoint(M,p.x,p.y)&&tavIdx(p.x,p.y)<0)return false;/* t2528u: both cells in front of a seam archway save as that tavern */
 if(!start&&!endOk&&tavIdx(p.x,p.y)<0){s5init();const same=save&&save.at&&save.at.x===p.x&&save.at.y===p.y;if(!same&&!hasTent())return false;/* t2356u: re-saving where the tent is already pitched uses no tent */if(!same){tentUndo={wear:live.tentWear,bags:live.party.map(c=>c.bag.slice())};live.tentWear++;if(live.tentWear>=E.TENT.nights){takeOne("tent");live.tentWear=0;}}}
 // Camp scene gates observe arrival injuries; seen flags enter this save. Saving never rests.
 if(!start&&!endOk&&tavIdx(p.x,p.y)<0)h6("camp",M.camps.findIndex(c=>c[0]===p.x&&c[1]===p.y));
 live.party.forEach(c=>R.migrateSkills(c));/* t3335u: the save holds ranks, active 5 and picks, so a load is exact */syncMazeSlots();if(live.playerChar!==undefined&&!isPlayerChar(live.playerChar))delete live.playerChar;live.at={x:p.x,y:p.y,f:p.f,name:start?"the start":endOk?"the centre door":placeName(p.x,p.y)};live.rooms=roomsNow();if(S.mazeSnap)live.maze=S.mazeSnap();if(!Array.isArray(live.beasts))live.beasts=[];live.hpv=1;/* t2442u: save made with exact-HP loading */migrateEconomy(live);/* WO-SA-ECON-SAVE-FIELDS */const next=clone(live);
 econBackupOnce(slot,next);
 if(isPlayerChar(live.playerChar))csBackupOnce(slot);
 try{localStorage.setItem(SLOT+slot,JSON.stringify(next));localStorage.setItem(ACTIVE,String(slot));localStorage.setItem(SAVE,JSON.stringify(next));}catch(e){/* t2451u all-or-nothing: a failed write uses no tent */if(tentUndo){live.tentWear=tentUndo.wear;live.party.forEach((c,j)=>{if(tentUndo.bags[j])c.bag=tentUndo.bags[j];});}tentUndo=null;toast("Could not save. Storage may be full.");return false;}
 tentUndo=null;activeSlot=slot;save=next;return true;}
function loadSlot(slot){const o=saveSlots()[slot];if(!o)return false;
 try{localStorage.setItem(ACTIVE,String(slot));localStorage.setItem(SAVE,JSON.stringify(o));}catch(e){toast("Could not load save.");return false;}
 activeSlot=slot;save=clone(o);closeUI();restore();if(S.armMazeQuiet)S.armMazeQuiet();return true;}
/* t2721u fix1 (QA on 07111bc): the Golem win and the ending were only in the live game, so a reload lost them. After the ending's
   credits close ("Back to the maze") the normal save picker opens once; this end-of-game save is allowed at the centre door and uses
   no tent (it is not a camp). Declining keeps playing; the centre door replays the ending and offers the save again. Camps still never
   auto-save (t2446u). */
let endSaveMode=false,endSeen=false;
function endSaveDue(){const s=live&&live.story;if(!s||s.golemDefeated!==true||!s.ending)return false;const v=save&&save.story;return !(v&&v.golemDefeated===true&&v.ending===s.ending);}
/* t2730u fix2: after the ending and credits the game goes to the main menu (title). The end-of-game save picker comes first when the
   win/ending is not saved yet; saving or Back both go on to the title. Back writes nothing: the title's Continue resumes this game as it
   is in memory (as "Return to main menu" does), a reload continues the last save, and the centre door replays the ending and offers the
   save again. */
function toTitle(){closeUI();if(S.intro&&S.intro.showTitle)S.intro.showTitle();}
function offerEndSave(){if(ui!==null||(S.storyOpen&&S.storyOpen()))return false;if(!endSaveDue()){toTitle();return false;}endSaveMode=true;
 savePicker("save",()=>{endSaveMode=false;toTitle();},()=>{endSaveMode=false;toTitle();},null,{title:"End of game save",note:"Save your win and your ending, or tap Back to go to the main menu without saving."});return true;}
/* t2721u fix1: solved final locks are kept in the last save when the door opens, so a lost Golem fight or a reload does not ask for
   all three locks again (same in-place save patch as ensureVseed). Nothing else in the save changes. */
function keepFinalLocks(){const ls=live&&live.story;if(!save||!ls)return;const k=["finalLock","finalLock2","finalLock3"].filter(x=>ls[x]===true);if(!k.length)return;
 if(!save.story||typeof save.story!=="object")save.story={v:1};k.forEach(x=>{save.story[x]=true;});
 try{localStorage.setItem(SLOT+activeSlot,JSON.stringify(save));if(Number(localStorage.getItem(ACTIVE)||0)===activeSlot)localStorage.setItem(SAVE,JSON.stringify(save));}catch(e){}}
/* t2721u fix1/fix2: only the Zone 5 side of Tavern 4 (the 4-5 seam cell, 46,48) gets its own wording; every zone 1-4 seam keeps the save's
   own name exactly as live ("Tavern 1" etc.). The slot list shows that one spot as "Tavern 4 (Zone 5 side)"; it is worked out from the
   saved cell, so old saves need no change. */
function z5Side(at){if(!at)return false;const t=tavIdx(at.x,at.y),c=t===3?M.taverns[3]:null;return !!(c&&!(c[0]===at.x&&c[1]===at.y)&&+M.zone[at.y*N+at.x]===5);}
function spotName(at){if(!at)return "?";return z5Side(at)?"the Zone 5 side of Tavern 4":at.name;}
function slotName(at){if(!at)return "?";return z5Side(at)?"Tavern 4 (Zone 5 side)":(at.name||placeName(at.x,at.y));}
/* t2731u fix2: every lost fight (one shared path: endFight) goes straight to the Load screen, the same slot list as the title's Load Game.
   Loading a slot plays on from it. Back loads the last save (as "Return to last save" did) and opens the main menu, so nothing is stuck.
   Solved final locks carry over when the loaded save is the same adventure (same seed); they are kept in that save (keepFinalLocks). */
function lossLoad(){const ls=live&&live.story,seed=live?live.seed:null,locks=ls?["finalLock","finalLock2","finalLock3"].filter(x=>ls[x]===true):[];F=null;
 const carry=()=>{if(locks.length&&live&&live.seed===seed){if(!live.story||typeof live.story!=="object")live.story={v:1};locks.forEach(x=>{live.story[x]=true;});keepFinalLocks();}};
 savePicker("load",()=>{carry();toast("Back at "+spotName(save.at));},()=>{if(save){restore();carry();}toTitle();},null,{title:"Load a save",kind:"loss",note:"Everyone is knocked out. Pick a save to load. Back loads your last save and opens the main menu."});
 ov.dataset.result="lose";return true;}
function savePicker(mode,done,cancel,before,opt){const w=page("save-picker");w.appendChild(head(opt&&opt.title?opt.title:mode==="load"?"Load a save":"Choose a save slot",cancel||closeUI));
 if(opt&&opt.title)w.dataset.pick=opt.kind||"end";if(opt&&opt.note){const n=el("div","s4note",opt.note);n.id="s4picknote";w.appendChild(n);}
 const slots=saveSlots();slots.forEach((o,i)=>{const b=tapBtn("Slot "+(i+1)+" · "+(o?(o.party[0].name+" · "+slotName(o.at)):"Empty"),()=>{
  if(mode==="load"){if(loadSlot(i)&&done)done();}else{/* t2451u: camp Save refills only when a slot is really written */const undo=before?before():null;if(doSave(false,i)){if(done)done();}else if(undo)undo();}},"wide");b.dataset.saveSlot=i;b.disabled=mode==="load"&&!o;w.appendChild(b);});
 /* t3335u item 3: the leave-tavern picker can also leave with no save (no tent, nothing written) */if(opt&&opt.leave){const lb=tapBtn("Leave without saving",opt.leave,"wide");lb.dataset.nosave="1";w.appendChild(lb);}}

// death: everything goes back to the last save
function restore(){if(!save)return false;campVisit=null;live=clone(save);syncMazeSlots();skDue=live.party.some(skNoteDue);live.party.forEach(c=>{R.clampPoints(c);R.migrateSkills(c);if(c&&c.lvl<R.CAP&&c.xp>=R.xpNeed(c.lvl))R.gainXp(c,0,hpMul());});/* v114 (t2942u): old-save XP rollover under the lower xpNeed curve */repairJoins();/* t2358u old saves; t3335u skills and missed joins */migrateMealBuffs(live);/* t2778u */migrateEconomy(live);/* WO-SA-ECON-SAVE-FIELDS, in memory only */if(typeof R.migrateClasses==="function")R.migrateClasses(live);/* WO-SA-CS-CLASS-LOCK, in memory only */syncAllUpg();wakeLoaded();ensureVseed();if(!Array.isArray(live.beasts))live.beasts=[];const r=save.rooms;C.solvedR.fill(0);C.clearedR.fill(0);r.s.forEach(i=>C.solvedR[i]=1);r.c.forEach(i=>C.clearedR[i]=1);S.saveRooms();
 if(S.applyMaze)S.applyMaze(save.maze||{x:save.at.x,y:save.at.y,f:save.at.f});else S.teleport(save.at.x,save.at.y,save.at.f);stepsSince=0;}
// t2404u: while the craft pop-up is open, the toast ("You made ...!") goes where it covers neither the "Tap a box" hints
// (the pop-up's own hint and the camp lesson box) nor the pop-up's buttons: above the pop-up, else just under it, else at the bottom.
function toastSpot(d){d.style.top="";d.style.bottom="";const pop=$("s5craftpop");if(!pop||!d.getBoundingClientRect||!pop.getBoundingClientRect)return;
 const avoid=[Array.from(pop.querySelectorAll(".s4note")).find(e=>/^Tap a box/.test(e.textContent)),$("s5tut")].concat(Array.from(pop.querySelectorAll("button"))).filter(Boolean).map(e=>e.getBoundingClientRect()),h=d.getBoundingClientRect().height,H=window.innerHeight;
 for(const y of [6,pop.getBoundingClientRect().bottom+6,H-h-12])if(y>=0&&y+h<=H&&!avoid.some(r=>r.top<y+h&&y<r.bottom)){d.style.top=y+"px";d.style.bottom="auto";return;}}
function toast(t){const d=$("s4toast");d.textContent=displayText(t);toastSpot(d);d.classList.add("on");clearTimeout(toast.h);toast.h=setTimeout(()=>d.classList.remove("on"),toast.ms||2200);toast.ms=0;}
// t2437u QA: a reminder (unspent stat points) stays up 6 s and never hides under a story dialogue: if one is open (or opens right after),
// it waits until no dialogue is open for two checks in a row (chained scenes count), then shows.
const REMIND_MS=6000;function remind(t){clearTimeout(remind.h);if(!t)return;const open=()=>!!(S.storyOpen&&S.storyOpen()),show=()=>{toast.ms=REMIND_MS;toast(t);};
 const wait=()=>{let clear=0;const look=()=>{if(open())clear=0;else if(++clear>=2){show();return;}remind.h=setTimeout(look,150);};remind.h=setTimeout(look,150);};
 if(open())wait();else{show();remind.h=setTimeout(()=>{if(open())wait();},120);}}
// ---------- screens ----------
const ov=$("s4");function openUI(kind){if(typeof portraitDock==="function")setTimeout(portraitDock,0);if(!/^(party|equip|stats|move-items|cookbook|skill)$/.test(kind))lockStats();ui=kind;document.documentElement.classList.add("s4open");ov.className="open "+kind;ov.dataset.kind=kind;document.documentElement.classList.remove("s5shop-open");closeBranch();}
let lastOpenedRoomId=-1;
function consumeRoomStepOut(){if(lastOpenedRoomId>=0){const rid=lastOpenedRoomId;lastOpenedRoomId=-1;if(S.stepOutDoor)S.stepOutDoor(rid);}}
function closeUI(){lockStats();campVisit=null;ui=null;document.documentElement.classList.remove("s5shop-open");document.documentElement.classList.remove("s4open");ov.className="";ov.dataset.kind="";ov.dataset.result="";ov.innerHTML="";closeBranch();updBtn();consumeRoomStepOut();}
S.uiOpen=()=>!!ui;
function head(title,back){const h=el("div","s4head");h.appendChild(el("div","s4title",title));if(back)h.appendChild(tapBtn("Back",back,"s4back"));return h;}
// typing in a stage 4 screen must never reach the walk/map keys (w a s d m and arrows were eaten before = fix round 1)
window.addEventListener("keydown",e=>{if(e.key==="Escape"&&closeCmp()){e.preventDefault();e.stopImmediatePropagation();return;}/* t2657u: Escape cancels the Equip compare */const t=e.target&&e.target.tagName;if(ui||t==="INPUT"||t==="TEXTAREA")e.stopImmediatePropagation();},true);
// re-render a page but keep where it was scrolled to
function page(kind){const top=ui===kind?ov.scrollTop:0;openUI(kind);ov.innerHTML="";const w=el("div","s4page");ov.appendChild(w);requestAnimationFrame(()=>{ov.scrollTop=top;});ov.scrollTop=top;return w;}
// ---- Maze item shortcuts: bindings belong to this party save; bags own every copy. ----
// t2345u: camp-crafted potions/food (it.craft) are not offered for maze boxes yet; the t2295u box list stays as approved
// t2398u/t2399u: smelling salts work only in battle, so they never go in a maze box
function mazeSlotAllowed(id){const it=R.ITEMS[id];return !!it&&!it.craft&&!it.revive&&((it.slot==="use"&&(it.heal||it.mana||id==="ration"))||it.slot==="dish");}
// old saves: a maze box that held salts is cleared; boxes are only shortcuts, so every salts copy is still in a bag (re-added if one is missing)
function migrateSaltsBoxes(L){if(!L||!Array.isArray(L.mazeSlots))return 0;let n=0;L.mazeSlots=L.mazeSlots.map(id=>{if(id==="salts"){n++;return null;}return id;});
 if(n){const have=L.party.reduce((t,c)=>t+c.bag.filter(x=>x==="salts").length,0);for(let k=have;k<n;k++)bagPush(L.party[0],"salts");}return n;}
function syncMazeSlots(){migrateSaltsBoxes(live);/* t2398u: old saves */const bindings=live&&Array.isArray(live.mazeSlots)?live.mazeSlots:[],counts={};
 if(live)live.party.forEach(c=>c.bag.forEach(id=>{if(mazeSlotAllowed(id))counts[id]=(counts[id]||0)+1;}));
 const next=Array.from({length:4},(_,i)=>{const id=bindings[i];if(!mazeSlotAllowed(id)||!(counts[id]>0))return null;counts[id]--;return id;});
 if(live)live.mazeSlots=next;S.setMazeSlots(next);return next.slice();}
function clearMazeSlots(){if(live)live.mazeSlots=[null,null,null,null];return syncMazeSlots();}
function clearMazeSlot(i){if(!live||!Number.isInteger(i)||i<0||i>3)return false;syncMazeSlots();live.mazeSlots[i]=null;syncMazeSlots();return true;}
function mazeSlotChoices(i){const bindings=syncMazeSlots();if(!live)return [];const counts={};
 live.party.forEach(c=>c.bag.forEach(id=>{if(mazeSlotAllowed(id))counts[id]=(counts[id]||0)+1;}));
 bindings.forEach((id,j)=>{if(id&&j!==i)counts[id]--;});
 return Object.keys(counts).filter(id=>counts[id]>0).map(id=>({id,n:counts[id]}));}
function assignMazeSlot(i,id){if(!live||!Number.isInteger(i)||i<0||i>3||!mazeSlotChoices(i).some(x=>x.id===id))return false;
 live.mazeSlots[i]=id;syncMazeSlots();return true;}
function mazeSlotPicker(i){const choices=mazeSlotChoices(i);if(!choices.length){toast("No potions or food to put here.");return;}
 const w=page("maze-slot");w.appendChild(head("Item box "+(i+1),closeUI));
 choices.forEach(({id,n})=>{const b=tapBtn(R.ITEMS[id].n+(n>1?" ×"+n:""),()=>{if(!assignMazeSlot(i,id)){toast("That item is no longer available.");mazeSlotPicker(i);return;}closeUI();},"wide");b.dataset.mazeItem=id;if(typeof withIc==="function")withIc(b,id);/* guarded: t2295u harness runs this function alone */w.appendChild(b);});}
function useMazeSlot(i,ci,expected){const bindings=syncMazeSlots(),id=bindings[i];if(!id||expected&&id!==expected)return false;
 const c=live.party[ci],it=R.ITEMS[id];if(!c||it.revive)return false;
 // Consume the real bag copy first. Clear this binding before reconciling other boxes.
 if(!takeOne(id)){syncMazeSlots();toast("That item is no longer available.");return false;}
 live.mazeSlots[i]=null;
 if(id==="ration"||it.slot==="dish")eatDish(c,id);
 else R.useEffect(c,it,hpMul()); // heal / mana share / buff; the shop Mana potion still restores full MP
 syncMazeSlots();closeUI();toast(c.name+(id==="ration"||it.slot==="dish"?" ate ":" used ")+it.n);return true;}
function mazeSlotTargets(i){const id=syncMazeSlots()[i];if(!id)return mazeSlotPicker(i);const it=R.ITEMS[id],food=id==="ration"||it.slot==="dish";
 const targets=live.party.map((c,ci)=>({c,ci}));
 const w=page("maze-slot");w.appendChild(head(it.n,()=>tapMazeSlot(i,true)));
 targets.forEach(({c,ci})=>w.appendChild(tapBtn((food?"Feed ":"Use on ")+c.name,()=>useMazeSlot(i,ci,id),"wide")));}
function tapMazeSlot(i,back=false){if(!live||!Number.isInteger(i)||i<0||i>3)return;
 if(!back&&(ui||S.mapOpen&&S.mapOpen()||S.puzzleOpen&&S.puzzleOpen()||S.storyOpen&&S.storyOpen()||S.panelOpen&&S.panelOpen()))return;
 const id=syncMazeSlots()[i];if(!id)return mazeSlotPicker(i);
 const w=page("maze-slot");w.appendChild(head(R.ITEMS[id].n,closeUI));
 w.appendChild(tapBtn("Use",()=>mazeSlotTargets(i),"wide"));
 w.appendChild(tapBtn("Clear",()=>{clearMazeSlot(i);closeUI();},"wide"));
 w.appendChild(tapBtn("Replace",()=>mazeSlotPicker(i),"wide"));}
// ---- portraits: small busts cut from the fight figure (same art, cached) ----
const PCACHE=new Map();
// t2437u QA: a portrait drawn before its sprite has loaded was cached as a plain dark square for good. Only cache a drawn portrait;
// until then hand back the dark card and redraw the <img> when the sprite arrives.
function portrait(c,onReady){const k=c.race+"|"+c.cls+"|"+gearLookOf(c)+(c.equip?"|"+gear4Sig(c):"");if(PCACHE.has(k))return PCACHE.get(k);const sk=heroKey(c);const g4=gear4Hero(c);const ready=!!g4||(!gear4Anchors()&&!!spr(sk))||(GEAR4.st===3&&!!spr(sk));const cv=document.createElement("canvas");cv.width=cv.height=96;const g=cv.getContext("2d");
 const bgc={warrior:"#3a1620",rogue:"#1a1f2c",archer:"#14281c",mage:"#1e1840",knight:"#3a1620",berserker:"#3a1620"}[c.cls],rg=g.createRadialGradient(40,30,4,48,48,70);rg.addColorStop(0,bgc);rg.addColorStop(1,"#07040e");g.fillStyle=rg;g.fillRect(0,0,96,96);
 drawHero(g,Object.assign({},c,{hp:1}),56,150,150,0,false);const u=cv.toDataURL();if(ready)PCACHE.set(k,u);else if(onReady&&SPR[sk]&&SPR[sk].addEventListener)SPR[sk].addEventListener("load",()=>onReady(portrait(c)),{once:true});return u;}
function pimg(c,cls){const i=el("img",cls||"s4por");i.src=portrait(c,u=>{i.src=u;});i.alt="";return i;}
function bar(v,mx,cls){const b=el("span","s4bar "+(cls||""));const f=el("span","s4barf");f.style.width=Math.max(0,Math.min(100,v/mx*100))+"%";b.appendChild(f);return b;}
// ---- compact branching menu: tap a name, small labels branch out (flip near edges) ----
let br=null,brBox=null;
function closeBranch(){if(br){br.remove();br=null;}brBox=null;const fp=document.getElementById("fparty");if(fp)fp.classList.remove("treeopen");}
// items: [{t:label, fn, kids:[...] or ()=>[...], off, d:{data attrs}}]
function branch(anchor,items,level,owner,fight){level=level||0;if(level===0){closeBranch();if(fight){const P=$("fbot").getBoundingClientRect(),land=innerWidth>innerHeight;brBox={r:P,dir:land?"col":"row"};}br=el("div","s4br");br.id="s4br";br.addEventListener("click",e=>{if(e.target===br)closeBranch();});
  br.insertAdjacentHTML("beforeend",'<svg class="s4brl"></svg>');document.body.appendChild(br);if(brBox){const P=brBox.r,bk=el("div","s4brbk");bk.style.cssText="left:"+P.left+"px;top:"+P.top+"px;width:"+P.width+"px;height:"+P.height+"px";bk.addEventListener("click",()=>closeBranch());br.insertBefore(bk,br.firstChild);}}
 [...br.querySelectorAll(".s4bcol")].filter(c=>+c.dataset.lv>=level).forEach(c=>c.remove());[...br.querySelectorAll("path")].filter(p=>+p.dataset.lv>=level).forEach(p=>p.remove());
 const col=el("div","s4bcol");col.dataset.lv=level;br.appendChild(col);
 items.forEach(it=>{const b=el("button","s4bi"+(it.off?" off":""),it.t);if(it.d){for(const k in it.d)b.dataset[k]=it.d[k];if(it.d.item||it.d.sell)withIc(b,it.d.item||it.d.sell);/* t2476u */if(it.d.sk&&it.skr)skMenuIc(b,it.d.sk,it.skr);/* t3335u phase 3 */}if(it.kids)b.classList.add("more");
  b.addEventListener("click",e=>{e.preventDefault();e.stopPropagation();if(it.off)return;[...col.children].forEach(x=>x.classList.remove("open"));
   if(it.kids){b.classList.add("open");const k=typeof it.kids==="function"?it.kids():it.kids;branch(b,k.length?k:[{t:"(none)",off:true}],level+1);}else{closeBranch();it.fn();}});col.appendChild(b);});
 // place: to the right of the anchor, or flip left near the edge; centre on the anchor, keep inside the screen (flip up near the bottom)
 let a=anchor.getBoundingClientRect();const vw=innerWidth,vh=innerHeight,gap=22;
 if(brBox){ // fight: the tree stays inside the menu panel, never over the scene
  const B=brBox.r;if(brBox.dir==="row"){col.classList.add("row");col.style.maxWidth=(B.width-8)+"px";}
  if(brBox.dir==="row"&&level>=2){ // only two rows fit in the slim panel: keep the last two levels
   br.querySelectorAll(".s4bcol").forEach(c=>{const lv=+c.dataset.lv;if(lv<level-1)c.style.display="none";else if(lv===level-1)c.style.top=(B.top+4)+"px";});
   br.querySelectorAll("path").forEach(p=>{if(+p.dataset.lv<level)p.remove();});}
  if(brBox.dir==="col"&&level>=2&&a.right+12+col.offsetWidth>B.right-4){ // strip too narrow for 3 columns: keep the last two
   br.querySelectorAll(".s4bcol").forEach(c=>{const lv=+c.dataset.lv;if(lv<level-1)c.style.display="none";else if(lv===level-1)c.style.left=(B.left+4)+"px";});
   br.querySelectorAll("path").forEach(p=>{if(+p.dataset.lv<level)p.remove();});}
  a=anchor.getBoundingClientRect();
  const cw=col.offsetWidth,ch=col.offsetHeight;let left,top,fx=0,fy=0;
  if(brBox.dir==="row"){top=B.top+4+Math.min(level,1)*50;left=Math.max(B.left+4,Math.min(B.right-cw-4,a.left+a.width/2-cw/2));fx=2;}
  else{const prev=level?a.right+12:B.left+4;left=prev;if(left+cw>B.right-4){left=Math.max(B.left+4,B.right-cw-4);fx=1;}top=Math.max(B.top+4,Math.min(B.bottom-ch-4,a.top+a.height/2-ch/2));}
  col.style.left=left+"px";col.style.top=top+"px";col.dataset.flipx=fx;col.dataset.flipy=fy;br.dataset.flipx=fx;br.dataset.flipy=fy;br.classList.add("boxed");
  const svg=br.querySelector("svg");svg.setAttribute("width",vw);svg.setAttribute("height",vh);
  if(level){const ax=a.left+a.width/2,ay=a.bottom;[...col.children].forEach(b=>{const r=b.getBoundingClientRect(),bx=r.left+r.width/2,by=r.top;
   const d=brBox.dir==="row"?"M"+ax+" "+ay+" C"+ax+" "+(ay+by)/2+" "+bx+" "+(ay+by)/2+" "+bx+" "+by:"M"+a.right+" "+(a.top+a.height/2)+" C"+(a.right+r.left)/2+" "+(a.top+a.height/2)+" "+(a.right+r.left)/2+" "+(r.top+r.height/2)+" "+r.left+" "+(r.top+r.height/2);svg.insertAdjacentHTML("beforeend",'<path data-lv="'+level+'" d="'+d+'"/>');});}
  return col;}
 const cw=col.offsetWidth,ch=col.offsetHeight;
 let left=a.right+gap,fx=0;if(left+cw>vw-4){left=a.left-gap-cw;fx=1;}if(left<4){left=Math.max(4,Math.min(vw-cw-4,a.left));fx=2;}
 let top=a.top+a.height/2-ch/2,fy=0;if(top+ch>vh-4){top=vh-4-ch;fy=1;}if(top<4){top=4;fy=fy?2:0;}
 col.style.left=left+"px";col.style.top=top+"px";col.dataset.flipx=fx;col.dataset.flipy=fy;br.dataset.flipx=fx;br.dataset.flipy=fy;
 const svg=br.querySelector("svg");svg.setAttribute("width",vw);svg.setAttribute("height",vh);
 const ax=fx===1?a.left:fx===2?a.left+a.width/2:a.right,ay=fx===2?(top>a.top?a.bottom:a.top):a.top+a.height/2;
 [...col.children].forEach(b=>{const r=b.getBoundingClientRect(),bx=fx===1?r.right:fx===2?r.left+12:r.left,by=r.top+r.height/2,mx=(ax+bx)/2;
  const d=fx===2?"M"+ax+" "+ay+" C"+ax+" "+by+" "+ax+" "+by+" "+bx+" "+by:"M"+ax+" "+ay+" C"+mx+" "+ay+" "+mx+" "+by+" "+bx+" "+by;svg.insertAdjacentHTML("beforeend",'<path data-lv="'+level+'" d="'+d+'"/>');});
 return col;}
// fight v3: the decision tree slides in from the right edge, one column per level; Back or a tap outside closes
function slideTree(items,level){if(level===0){closeBranch();br=el("div","s4br slide");br.id="s4br";br.addEventListener("click",e=>{if(e.target===br)closeBranch();});
  const sl=el("div","s4sl");const A=slideTree.at||document.querySelector("#fparty .s4pr.now .s4nl")||document.querySelector("#fparty .s4nl"),ar=A?A.getBoundingClientRect():{top:60,left:innerWidth-150};sl.style.top=Math.round(ar.top)+"px";sl.style.right=Math.round(innerWidth-ar.left+6)+"px";br.appendChild(sl);document.body.appendChild(br);const fp=$("fparty");if(fp)fp.classList.add("treeopen");}
 const sl=br.querySelector(".s4sl");[...sl.querySelectorAll(".s4bcol")].filter(c=>+c.dataset.lv>=level).forEach(c=>c.remove());
 const col=el("div","s4bcol sliding");col.dataset.lv=level;sl.appendChild(col);const op=level>0&&sl.querySelector('.s4bcol[data-lv="'+(level-1)+'"] .s4bi.open');col.style.marginTop=op?(op.offsetTop)+"px":"0px";
 const done=()=>col.classList.remove("sliding");col.addEventListener("animationend",done);setTimeout(done,450);
 if(level>0){const bk=el("button","s4bi back","‹ Back");bk.dataset.back=level;bk.addEventListener("click",e=>{e.preventDefault();e.stopPropagation();
   [...sl.querySelectorAll(".s4bcol")].forEach(c=>{const lv=+c.dataset.lv;if(lv>=level)c.remove();else if(lv===level-1){c.style.display="";c.querySelectorAll(".open").forEach(x=>x.classList.remove("open"));}else if(lv>=level-2)c.style.display="";});});col.appendChild(bk);}
 items.forEach(it=>{const b=el("button","s4bi"+(it.off?" off":""),it.t);if(it.d){for(const k in it.d)b.dataset[k]=it.d[k];if(it.d.item||it.d.sell)withIc(b,it.d.item||it.d.sell);/* t2476u */if(it.d.sk&&it.skr)skMenuIc(b,it.d.sk,it.skr);/* t3335u phase 3 */}if(it.kids)b.classList.add("more");
  b.addEventListener("click",e=>{e.preventDefault();e.stopPropagation();if(it.off)return;[...col.children].forEach(x=>x.classList.remove("open"));
   if(it.kids){b.classList.add("open");const k=typeof it.kids==="function"?it.kids():it.kids;slideTree(k.length?k:[{t:"(none)",off:true}],level+1);}else{closeBranch();it.fn();}});col.appendChild(b);});
 // Clamp cleanly within [8px, innerWidth - 8px] on 390x844 portrait so target buttons and Back label never clip
 const maxW=Math.max(180,innerWidth-16);
 col.style.maxWidth=maxW+"px";
 const cols=[...sl.querySelectorAll(".s4bcol")],need=()=>cols.filter(c=>c.style.display!=="none").reduce((s,c)=>s+c.offsetWidth+8,-8);
 const avail=()=>Math.max(0,sl.clientWidth);
 for(const c of cols){if(need()<=avail()||c===col)break;c.style.display="none";}
 if(col.offsetWidth>avail()||col.getBoundingClientRect().left<8){
  cols.forEach(c=>{if(c!==col)c.style.display="none";});
  sl.style.left="8px";sl.style.right="8px";sl.style.maxWidth=maxW+"px";
 }
 if(level>0&&cols.every(c=>c===col||c.style.display==="none"))col.style.marginTop="0px";
 return col;}
// ---- character creation ----
const cc={name:"Hero",char:null,race:"human",cls:"warrior",add:{str:0,sta:0,con:0,man:0},skill:null,diff:"normal",warned:false,err:""};
// ---- t3186u/t3188u character select: one pick of 4 replaces the Race and Class steps ----
// race/cls are the existing internal ids (rules.js unchanged): Knight/Berserker -> warrior, Thief -> rogue, Mage -> mage.
const CS_CHARS=[
 {id:"hero",name:"Human Hero",cls:"Knight",race:"human",k:"knight",art:"art-portraits/hero/hero-calm.webp"},
 {id:"mira",name:"Mira",cls:"Thief",race:"cat",k:"rogue",art:"art-portraits/mira/mira-calm.webp"},
 {id:"sorrel",name:"Sorrel",cls:"Mage",race:"elf",k:"mage",art:"art-portraits/sorrel/sorrel-calm.webp"},
 {id:"brunn",name:"Brunn",cls:"Berserker",race:"dwarf",k:"berserker",art:"art-portraits/brunn/brunn-calm.webp"}];
/* savePlayerChar(c): the ONE place the character pick is stored.
   Merged with Storage's save API: calls only SOTA.party.setPlayerChar(c) (SCOPE-save-api.md). Stub removed. */
function savePlayerChar(c){
 if(!CS_CHARS.some(x=>x.id===c))return false;
 return SOTA.party.setPlayerChar(c);}
function csDefaultName(id){const ch=CS_CHARS.find(x=>x.id===id);return !ch||ch.id==="hero"?"Hero":ch.name;}
function csPick(id){const ch=CS_CHARS.find(x=>x.id===id);if(!ch)return;const defs=new Set(["","Hero","Mira","Sorrel","Brunn"]);if(defs.has((cc.name||"").trim()))cc.name=csDefaultName(id);cc.char=id;cc.race=ch.race;cc.cls=ch.k;cc.add={str:0,sta:0,con:0,man:0};cc.skill=null;}
function ccSpent(){const b=R.RACES[cc.race].base;return ["str","sta","con","man"].reduce((t,k)=>t+R.spendCost(b[k],b[k]+cc.add[k]),0);}
function ccChange(f){return ()=>{f();cc.warned=false;cc.err="";creation();};}
function creation(){const w=page("create");w.classList.add("cc");w.appendChild(head("Make your hero"));
 w.appendChild(el("div","s4note","Pick a name and a character, spend 10 points, choose a skill, then Confirm."));
 w.appendChild(el("div","s4lab","1. Name"));const nm=el("input","s4name");nm.id="ccname";nm.maxLength=14;nm.placeholder="Type your hero's name";nm.value=cc.name;nm.autocomplete="off";nm.setAttribute("enterkeyhint","done");
 /* t2437u QA: "Hero" is only the default: tapping the box clears it so typing does not add to it; left empty it goes back to "Hero" */nm.addEventListener("focus",()=>{if(nm.value===csDefaultName(cc.char)){nm.value="";cc.name="";}});nm.addEventListener("blur",()=>{if(!nm.value.trim()){const dn=csDefaultName(cc.char);nm.value=dn;cc.name=dn;}});nm.addEventListener("input",()=>{cc.name=nm.value;if(cc.err&&nm.value.trim()){cc.err="";const e=$("ccerr");if(e)e.textContent="";}});nm.addEventListener("keydown",e=>{if(e.key==="Enter")nm.blur();});w.appendChild(nm);
 w.appendChild(el("div","s4lab","2. Character"));const cg=el("div","csgrid");cg.id="csgrid";cg.setAttribute("role","radiogroup");cg.setAttribute("aria-label","Choose your character");
 CS_CHARS.forEach(ch=>{const on=cc.char===ch.id,b=el("button","csCard"+(on?" sel":""));b.type="button";b.dataset.char=ch.id;b.setAttribute("role","radio");b.setAttribute("aria-checked",on?"true":"false");
  const im=el("img","csArt");im.src=ch.art;im.alt=ch.name+", "+ch.cls;im.draggable=false;im.width=768;im.height=1024;b.appendChild(im);
  const t=el("span","csText");const cn=el("b","csName"),cl=el("span","csCls");cn.textContent=ch.name;cl.textContent=ch.cls;t.appendChild(cn);t.appendChild(cl);/* raw text: CompanionDisplay would swap the word "Hero" for the player name */b.appendChild(t);
  if(on)b.appendChild(el("span","csTick","\u2713"));
  b.addEventListener("click",e=>{e.preventDefault();ccChange(()=>csPick(ch.id))();});cg.appendChild(b);});
 w.appendChild(cg);
 const csSel=CS_CHARS.find(x=>x.id===cc.char);const csNote=el("div","s4note csChosen");csNote.textContent=csSel?"Playing as "+csSel.name+" \u00b7 "+csSel.cls+".":"Tap a character to choose who you play.";w.appendChild(csNote);
 const left=R.START_POINTS-ccSpent();const lab=el("div","s4lab","3. Stats - points left: "+left);lab.id="ccleft";w.appendChild(lab);
 const SN={str:"Strength",sta:"Stamina",con:"Constitution",man:"Mana"},b=R.RACES[cc.race].base;
 for(const k of["str","sta","con","man"]){const v=b[k]+cc.add[k],row=el("div","s4stat");row.appendChild(el("span","s4sn",SN[k]+(R.CLASSES[cc.cls].main===k?" *":"")));
  const minus=tapBtn("-",ccChange(()=>{if(cc.add[k]>0)cc.add[k]--;}),"s4pm"+(cc.add[k]>0?"":" off"));minus.dataset.dec=k;row.appendChild(minus);
  const vv=el("span","s4sv",String(v));vv.dataset.val=k;row.appendChild(vv);
  const blocked=cc.race==="dwarf"&&k==="man",c=R.cost(v),plus=tapBtn("+",ccChange(()=>{if(!blocked&&left>=c)cc.add[k]++;}),"s4pm"+(blocked||left<c?" off":""));plus.dataset.inc=k;row.appendChild(plus);
  row.appendChild(el("span","s4cost",blocked?"no magic":"next costs "+c));w.appendChild(row);}
 w.appendChild(el("div","s4note","* main stat for this class. Higher stats cost more points."));
 w.appendChild(el("div","s4lab","4. Starting skill"));const sr=el("div","s4row");R.SKILLS[cc.cls].slice(0,3).forEach(s=>{const bt=tapBtn(s.n,ccChange(()=>{cc.skill=s.id;}),cc.skill===s.id?"sel":"");bt.dataset.skill=s.id;sr.appendChild(bt);});w.appendChild(sr);
 w.appendChild(el("div","s4lab","5. Difficulty"));const dr=el("div","s4row");for(const k in R.DIFF){const bt=tapBtn(R.DIFF[k].name,ccChange(()=>{cc.diff=k;}),cc.diff===k?"sel":"");bt.dataset.diff=k;dr.appendChild(bt);}w.appendChild(dr);
 w.appendChild(el("div","s4note",{story:"Story: heroes have double health, monsters hit half as hard.",normal:"Normal: the game as planned.",hard:"Hard: monsters hit 50% harder."}[cc.diff]));
 const foot=el("div","s4foot");const er=el("div","s4err",cc.err);er.id="ccerr";er.setAttribute("role","alert");foot.appendChild(er);
 const go=tapBtn(cc.warned?"Confirm anyway":"Confirm hero",ccConfirm,"s4go");go.id="ccgo";foot.appendChild(go);w.appendChild(foot);const sp=el("div","csSpacer");sp.setAttribute("aria-hidden","true");w.appendChild(sp);csFitSpacer(w,foot);}
/* t3186u overlap fix: size the spacer to the measured sticky footer (Confirm + app buttons + safe area) */
function csFitSpacer(w,foot){const fit=()=>{const sp=w.querySelector(".csSpacer");if(!sp||!foot.isConnected)return;sp.style.height=Math.ceil(foot.getBoundingClientRect().height)+"px";};if(typeof requestAnimationFrame==="function")requestAnimationFrame(fit);else fit();if(typeof ResizeObserver==="function"){const ro=new ResizeObserver(fit);ro.observe(foot);}/* intro.js adds the app buttons to the footer after render, so keep following its size */}
function ccConfirm(){const nmEl=$("ccname");if(nmEl)cc.name=nmEl.value;if(!cc.name.trim())cc.name="Hero";/* t2437u QA: empty = default name */const left=R.START_POINTS-ccSpent();
 if(!cc.name.trim()){cc.err="Type a name for your hero first.";creation();const n=$("ccname");if(n)n.scrollIntoView({block:"center"});return;}
 if(!cc.char){cc.err="Pick a character (step 2).";creation();const g=$("csgrid");if(g)g.scrollIntoView({block:"center"});return;}
 if(!cc.skill){cc.err="Pick a starting skill (step 4).";creation();return;}
 if(left>0&&!cc.warned){cc.warned=true;cc.err="You still have "+left+" stat point"+(left>1?"s":"")+" left. Spend them, or tap Confirm anyway.";creation();return;}
 const h=R.newChar(cc.name.trim(),cc.race,cc.cls,cc.add,cc.skill);
 const kit={warrior:["sword","leather"],knight:["sword","leather"],berserker:["sword","leather"],rogue:["dagger","leather"],archer:["bow","leather"],mage:["staff","robe"]}[cc.cls];kit.forEach(id=>{if(id==="leather"&&!R.canEquip(h,id,"chest"))id="robe";h.bag.push(id);R.equip(h,id,R.ITEMS[id].slot);});h.bag.push("potion","potion","potion","ether","ether");/* t2372s8806: kit is exactly 3 Healing + 2 Mana (ether) + 3 hide + 3 silk */h.bag.push("p_hide","p_hide","p_hide","p_silk","p_silk","p_silk");/* t2356u: tent parts for the first-camp craft lesson */
 live={v:1,party:[h],gold:20,diff:cc.diff,seed:(Math.random()*1e9)|0,vseed:freshVseed(),vpools:{},vpick:{},steps:0,fresh:{},recipes:{},tentWear:0,beasts:[]};live.party[0].hp=R.maxHp(h,hpMul());if(S.resetRun)S.resetRun();savePlayerChar(cc.char);/* t3186u: store the character pick via SOTA.party.setPlayerChar */doSave(true);cc.warned=false;cc.err="";closeUI();toast("Welcome, "+h.name+"! Your hero is in the party. Game saved.");h6("created");}
// ---- party screen: portrait + panel cards; tap anywhere on a card for the character sheet ----
function gearText(c){const n=s=>c.equip[s]&&R.ITEMS[c.equip[s]].n;const a=[n("weapon"),n("offhand")].filter(Boolean),b=[n("helmet"),n("chest"),n("gloves"),n("boots"),n("acc1"),n("acc2")].filter(Boolean);return [a.join(", ")||"No weapon",b.join(", ")||"No armor"];}
function partyScreen(){const w=page("party");w.appendChild(head("Party",closeUI));
 w.appendChild(el("div","s4note","Gold "+live.gold+"  ·  "+R.DIFF[live.diff].name+"  ·  last save: "+(save.at.name||"?")));
 const g=el("div","s4roster");live.party.forEach((c,i)=>{const card=el("div","s4rc");card.dataset.card=i;card.setAttribute("role","button");card.appendChild(sheetSprite(c,"roster"));const info=el("div","s4ri");
  const top=el("div","s4rn");top.appendChild(el("b","",c.name));top.appendChild(el("span","s4sub","Lv "+c.lvl+" "+R.RACES[c.race].name+" "+R.CLASSES[c.cls].name));info.appendChild(top);
  const mx=R.maxHp(c,hpMul());const h=el("div","s4hpl");h.appendChild(el("span","s4k","HP"));h.appendChild(bar(c.hp,mx,"hp"));h.appendChild(el("span","s4v",c.hp+"/"+mx));info.appendChild(h);
  const m=el("div","s4hpl");m.appendChild(el("span","s4k","MP"));m.appendChild(bar(c.mp,R.maxMp(c),"mp"));m.appendChild(el("span","s4v",c.mp+"/"+R.maxMp(c)));info.appendChild(m);
  const sl=statLine(c);info.appendChild(el("div","s4sub","STR "+c.stats.str+" · STA "+c.stats.sta+" · CON "+R.conOf(c)+" · MAN "+c.stats.man+" · ATK "+sl.atk+" · DEF "+sl.def));
  gearText(c).forEach(x=>info.appendChild(el("div","s4gear",x)));
  const flags=[];if(pointsLeft(c)>0)flags.push(pointsLeft(c)+" unspent stat point"+(pointsLeft(c)>1?"s":""));{const pp=R.picksPending(c);/* t3335u: catch-up and level-up skill picks */if(pp)flags.push(pp+" skill pick"+(pp>1?"s":""));}if(flags.length)info.appendChild(el("div","s4sub glowt",flags.join(" · ")+" ready"));
  card.appendChild(info);card.addEventListener("click",e=>{e.preventDefault();charScreen(i);});g.appendChild(card);});w.appendChild(g);w.appendChild(el("div","s4note dim","Tap a character to open the character sheet."));const cg=tapBtn("Cooking guide",()=>cookbook(partyScreen),"small");cg.dataset.guide="1";w.appendChild(cg);}
// t2615u: minus on the level-up stat screen, same look as character creation. Floors are the stats when this session began.
// Points lock when the skills page shows, the character menu closes (any closeUI path), or openUI opens a page outside the character menu (party/equip/stats/move-items/cookbook/skill). After that there is no minus. Back from the sheet to the party list does not lock.
let statSess=new Map();
function beginStatSess(c){if(!statSess.has(c))statSess.set(c,{str:c.stats.str,sta:c.stats.sta,con:c.stats.con,man:c.stats.man});}
function lockStats(){statSess=new Map();}
function applyStatVitals(c,mh,mm){if(c.hp>0){c.hp+=R.maxHp(c,hpMul())-mh;if(c.hp<1)c.hp=1;}c.mp+=R.maxMp(c)-mm;if(c.mp<0)c.mp=0;capVitals(c);}
function statScreen(i){const c=live.party[i];beginStatSess(c);const floor=statSess.get(c);const w=page("stats");w.appendChild(head(c.name+" - stats",()=>charScreen(i)));
 w.appendChild(el("div","s4lab","Unspent points: "+pointsLeft(c)));
 w.appendChild(el("div","s4note","Any points you do not spend carry over to the next level."));
 const SN={str:"Strength",sta:"Stamina",con:"Constitution",man:"Mana"};
 for(const k of["str","sta","con","man"]){const row=el("div","s4stat");row.appendChild(el("span","s4sn",SN[k]));
  const canDown=c.stats[k]>floor[k],minus=tapBtn("-",()=>{const mh=R.maxHp(c,hpMul()),mm=R.maxMp(c);if(R.lower(c,k,floor[k]))applyStatVitals(c,mh,mm);statScreen(i);},"s4pm"+(canDown?"":" off"));minus.dataset.dec=k;row.appendChild(minus);
  row.appendChild(el("span","s4sv",String(c.stats[k])));
  const blocked=c.race==="dwarf"&&k==="man",need=R.cost(c.stats[k]),left=R.pointsEarned(c.lvl)-c.spent,canUp=!blocked&&left>=need;
  const pl=tapBtn("+",()=>{const mh=R.maxHp(c,hpMul()),mm=R.maxMp(c);if(R.raise(c,k))applyStatVitals(c,mh,mm);statScreen(i);},"s4pm"+(canUp?"":" off"));pl.dataset.raise=k;row.appendChild(pl);
  row.appendChild(el("span","s4cost","costs "+need));w.appendChild(row);} const done=tapBtn(pointsLeft(c)>0?"Save remaining points for later":"Done",()=>charScreen(i),"wide");done.dataset.statsDone=String(i);w.appendChild(done);}
/* t3335u item 1: skill picks. Each pick shows 3 cards (1 upgrade + 2 new, RPG.pickOptions fill rule). Taking a card spends the pick;
   Back keeps it pending. The cards are seeded from the save, so reopening shows the same cards. */
function pickSeed(){return ((live&&live.seed)>>>0)^0x51ed27;}
function skName(c,id){const s=R.skillDef(c,id);return s?s.n:id;}
// skill-icon hook: Graphics' skill-icons.js (window.SOTA_SKILL_ICONS: has(id), svg(id,rank)) when it is loaded; until then a plain letter box
/* fight menu: the 16 px skill icon before the label, only when the art is loaded (no letter box there) */
function skMenuIc(b,id,r){const I=window.SOTA_SKILL_ICONS;try{if(I&&I.has&&I.has(id)){b.insertBefore(skIc(id,r,"",1),b.firstChild);b.classList.add("skmi");}}catch(e){}}
function skIc(id,rank,name,sm){const sp=el("span","skic"+(sm?" sm":""));sp.dataset.skic=id;const I=window.SOTA_SKILL_ICONS;let svg="";
 try{if(I&&I.has&&I.has(id))svg=I.svg(id,rank)||"";}catch(e){svg="";}if(svg){sp.innerHTML=svg;sp.classList.add("art");}else{sp.textContent=String(name||id).charAt(0).toUpperCase();sp.classList.add("letter");}sp.setAttribute("aria-hidden","true");return sp;}
function skWhat(o){const t=o.k==="heal"?"Heals 1 ally":o.k==="guard"?(o.hide?"Guards the party and hides you":"Guards the party"):(o.k==="magic"?"Magic, ":"")+(o.all?"hits all foes":"hits 1 foe");const note=SK_FXNOTE[o.id];return t+(o.k==="guard"?"":" · power "+o.p)+(note?" · "+note:"");}/* v114: short tactical note for the Lv 24-45 skills */
const SK_FXNOTE={crush:"Staggers (-ATK)",earth:"Breaks armor (-30% DEF)",lion:"Drains HP to heal self",steelstorm:"Hits twice, separate crits",colossus:"Pierces DEF & stone skin",warlord:"Grants +25% DEF",worldbreaker:"Execute <=40% HP + Break",venomfang:"Poison; bonus vs poisoned",nightblades:"Poisons all targets",heartseeker:"High crit; boosted in stealth",shadowdance:"Refunds MP (+kill bonus)",deathmark:"Execute bonus <=40% HP",eclipse:"Staggers all (-ATK)",nightfall:"Pierces DEF; stealth refund",longshot:"Pierces DEF & stone skin",thorns:"Barbs poison all foes",huntmark:"Breaks DEF + Eagle crit",tempest:"Hits 3x, separate crits",sunshot:"High crit (stacks w/ Eagle)",meteor:"Staggers all (-ATK)",comet:"Execute; ignores shields",ward:"Reflects dmg (R3 all party)",fallstar:"Breaks armor (-30% DEF)",blizzard:"Staggers all (-ATK)",greatmend:"Splashes & cures party",sunfire:"High spell crit chance",maelstrom:"Refunds MP (+kill bonus)",starfall:"Pierces DEF & scales"};
function skillScreen(i){lockStats();const c=live.party[i];R.migrateSkills(c);const pend=R.picksPending(c),opts=R.pickOptions(c,pickSeed());const w=page("skill");w.appendChild(head(c.name+" - skill pick",()=>charScreen(i)));
 w.appendChild(el("div","s4note",pend&&opts.length?"Pick 1. "+pend+" pick"+(pend>1?"s":"")+" ready.":"No skill picks ready."));
 const g=el("div","skcards");opts.forEach(o=>{const d=R.skillDef(c,o.id),b=el("button","skcard "+(o.kind==="up"?"up":"new"));b.dataset.pickKind=o.kind;b.dataset.pickId=o.id;b.type="button";
  b.appendChild(skIc(o.id,o.rank,o.n));const tx=el("span","skct");tx.appendChild(el("b","skcn",o.n));tx.appendChild(el("span","skck",o.kind==="up"?"Upgrade to R"+o.rank:"New skill"));
  tx.appendChild(el("span","skcm","R"+o.rank+" · "+o.mp+" MP"));tx.appendChild(el("span","skcd",skWhat(Object.assign({hide:!!d.hide},o))));b.appendChild(tx);
  b.addEventListener("click",e=>{e.preventDefault();const tk=R.takePick(c,o,pickSeed());if(!tk)return;const sl=tk&&tk.slot,od=sl&&sl.out&&R.skillDef(c,sl.out);toast(o.kind==="up"?c.name+": "+o.n+" is now R"+o.rank+".":c.name+" learned "+o.n+"!"+(sl?(od?" It replaces "+od.n+" in the 5.":" It is in the 5."):" Swap it in from the Skills tab."));
   if(R.picksPending(c)>0&&R.pickOptions(c,pickSeed()).length)skillScreen(i);else{skOpen=true;charScreen(i);}});g.appendChild(b);});w.appendChild(g);}
/* t3335u item 1: Skills tab (Eve: a small paper tab on the Backpack screen; plain CSS until Graphics' art). 5 active slots, then the learned
   skills not in use with a Use button. Use when 5 are in use asks which one to swap out. Tapping an active slot takes it out (1 always stays). */
let skOpen=false,skSwap=null;
/* t3335u phase 3: slot names use Graphics' soft-hyphen table (handoff-final/skills-tab/tools/shy.py, 21 words; U+00AD), so a long word breaks
   only at a syllable with a visible hyphen, never mid-word elsewhere (CSS: overflow-wrap normal, hyphens manual). Fallback for other fonts: if a
   piece still sticks out or the name passes 3 lines, the name is shrunk 0.5 px at a time (13 px down to 10 px) and marked data-fit. */
const SK_SHY={"Backstab":"Back|stab","Berserk":"Ber|serk","Blizzard":"Bliz|zard","Bulwark":"Bul|wark","Colossus":"Co|los|sus","Crusher":"Crush|er",
 "Earthsplitter":"Earth|split|ter","Heartseeker":"Heart|seek|er","Hunter's":"Hunt|er's","Lightning":"Light|ning","Longshot":"Long|shot",
 "Maelstrom":"Mael|strom","Nightfall":"Night|fall","Piercing":"Pierc|ing","Pinning":"Pin|ning","Renewal":"Re|new|al","Shadow":"Shad|ow",
 "Tempest":"Tem|pest","Warlord's":"War|lord's","Whirlwind":"Whirl|wind","Worldbreaker":"World|break|er"};
function skShy(n){return String(n).split(" ").map(w=>(SK_SHY[w]||w).replace(/\|/g,"\u00ad")).join(" ");}
function sknWidest(n){const t=n.firstChild;if(!t||!document.createRange)return n.scrollWidth;let w=0,i=0;for(const x of String(t.textContent).split(/[ \u00ad]/)){let pw=0;for(let k=i;k<i+x.length;k++){const r=document.createRange();r.setStart(t,k);r.setEnd(t,k+1);const q=r.getClientRects();if(q.length)pw+=q[q.length-1].width;}w=Math.max(w,pw);i+=x.length+1;}return w;}/* per character, last box: after a soft-hyphen break the first char also reports the hyphen box on the line above */
function fitSkn(root){if(!root||!root.querySelectorAll)return;root.querySelectorAll(".skslot .skname").forEach(n=>{if(!(n.clientWidth>0))return;let f=13;n.style.fontSize="";
 while(f>10&&(sknWidest(n)>n.clientWidth||n.scrollWidth>n.clientWidth||n.scrollHeight>n.clientHeight+0.5)){f-=0.5;n.style.fontSize=f+"px";}if(f<13)n.dataset.fit=String(f);else delete n.dataset.fit;});}
function skillsPanel(c,i){R.migrateSkills(c);const act=R.activeOf(c),pend=R.picksPending(c),p=el("div","skpanel");p.id="skpanel";try{(window.requestAnimationFrame||setTimeout)(()=>fitSkn(p));}catch(e){}
 const hd=el("div","skhead");hd.appendChild(el("b","skttl","Skills ("+act.length+" of "+R.LOADOUT+")"));if(pend){const pb=tapBtn(pend+" pick"+(pend>1?"s":"")+" ready",()=>skillScreen(i),"skpicks");pb.dataset.skpicks=pend;hd.appendChild(pb);}p.appendChild(hd);
 const sw=skSwap&&skSwap.i===i&&c.skills.includes(skSwap.id)?skSwap:null;if(!sw)skSwap=null;
 if(sw){const n=el("div","sknote","Tap a skill to swap out for "+skName(c,sw.id)+".");n.dataset.skswapnote=sw.id;p.appendChild(n);}
 const row=el("div","skslots");for(let k=0;k<R.LOADOUT;k++){const id=act[k],s=id&&R.skillDef(c,id),b=el("button","skslot"+(id?"":" empty")+(sw&&id?" swap":""));b.type="button";b.dataset.skslot=k;
  if(id){b.dataset.sk=id;const r=R.skillRank(c,id),mp=R.skillMp(c,s);b.appendChild(skIc(id,r,s.n));const nm=el("span","skname skn",skShy(s.n));nm.lang="en";b.appendChild(nm);
   /* Graphics rank block: always two lines, "R2" over "5 MP" (no dot); red when current MP is below the cost */const rk=el("span","skrk skm"+(c.mp<mp?" low":""));rk.appendChild(el("span","skrk-r","R"+r));rk.appendChild(el("span","skrk-mp",mp+"\u00a0MP"));b.appendChild(rk);b.setAttribute("aria-label",s.n+", rank "+r+", "+mp+" MP");}
  else b.appendChild(el("span","skempty skn","empty"));
  b.addEventListener("click",e=>{e.preventDefault();if(!id)return;if(sw){R.setActive(c,sw.id,true,id);skSwap=null;}else R.setActive(c,id,false);charScreen(i);});row.appendChild(b);}p.appendChild(row);
 const rest=c.skills.filter(id=>R.skillDef(c,id)&&!act.includes(id));
 if(rest.length){p.appendChild(el("div","sklab","Learned, not in use:"));const rows=el("div","skrows");p.appendChild(rows);rest.forEach(id=>{const s=R.skillDef(c,id),r=R.skillRank(c,id),rw=el("div","skrow");rw.dataset.skrow=id;rw.appendChild(skIc(id,r,s.n,1));
  const nm=el("span","skrn",s.n);rw.appendChild(nm);rw.appendChild(el("span","skrm","R"+r+" · "+R.skillMp(c,s)+" MP"));
  const u=tapBtn(sw&&sw.id===id?"Cancel":"Use",()=>{if(sw&&sw.id===id){skSwap=null;}else if(R.activeOf(c).length<R.LOADOUT){R.setActive(c,id,true);skSwap=null;}else skSwap={i,id};charScreen(i);},"skuse");u.dataset.skuse=id;rw.appendChild(u);rows.appendChild(rw);});}
 else p.appendChild(el("div","sknote dim",c.skills.length>1?"All learned skills are in use.":"Learn more skills with skill picks (every 3 levels)."));
 lockedSkills(c,p);
 return p;}
/* WO-SA-SKILLS-LOCKED-DISPLAY (approved t3251u): after the learned rows, a compact greyed "Locked" list of the skills this member can still get,
   each with its unlock level ("Lv N"). Class-gated variants follow rules.js skillDef (only this member's Knight/Berserker version);
   the L50 capstone reads "Lv 50 · free". Plain divs: not buttons, no handlers, pointer-events none. Style uses the Skills tab's own variables. */
function lockedCss(){if(document.getElementById("sklockcss"))return;const st=document.createElement("style");st.id="sklockcss";
 st.textContent=".sklocklab{margin-top:4px;color:var(--sk-ink-soft)}.sklocks{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));column-gap:10px;row-gap:1px;min-width:0}"+
  ".sklock{display:flex;justify-content:flex-start;align-items:baseline;gap:6px;min-width:0;font:var(--sk-text)/var(--sk-line) var(--sk-font);color:var(--sk-ink-soft);opacity:.7;pointer-events:none;user-select:none;-webkit-user-select:none}"+
  ".sklockn{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.sklocklv{flex:none;white-space:nowrap}";
 document.head.appendChild(st);}
function lockedList(c){const L=R.SKILLS&&R.SKILLS[c.cls];if(!Array.isArray(L))return [];
 return L.map((s,k)=>[s,k]).filter(([s])=>R.skillDef(c,s.id)&&!c.skills.includes(s.id)).sort((a,b)=>(a[0].lv-b[0].lv)||(a[1]-b[1])).map(([s])=>s);}
function lockedSkills(c,p){const L=lockedList(c);if(!L.length)return;lockedCss();
 const lab=el("div","sklab sklocklab","Locked");lab.dataset.sklocklab="1";p.appendChild(lab);const g=el("div","sklocks");g.dataset.sklocks=String(L.length);p.appendChild(g);
 L.forEach(s=>{const rw=el("div","sklock");rw.dataset.sklock=s.id;rw.setAttribute("aria-disabled","true");
  rw.appendChild(el("span","sklockn",s.n));rw.appendChild(el("span","sklocklv","Lv "+s.lv+(s.cap?" · free":"")));g.appendChild(rw);});}
function openSkills(i){skOpen=true;skSwap=null;sheetSel=null;charScreen(i||0);}
// ---- character sheet: figure with square slots, stats, backpack boxes. Tap item then slot, or slot then item ----
const SLN={weapon:"Weapon",offhand:"Off-hand",helmet:"Helmet",chest:"Chest",gloves:"Gloves",boots:"Boots",acc1:"Ring",acc2:"Ring"};
const ICON={weapon:"M8 32 L28 12 M24 8 L32 8 L32 16 M11 25 L15 29",offhand:"M20 6 L32 10 L31 22 Q28 31 20 34 Q12 31 9 22 L8 10 Z",helmet:"M8 26 Q8 8 20 8 Q32 8 32 26 L26 26 L26 20 L14 20 L14 26 Z",chest:"M12 8 L20 12 L28 8 L33 14 L29 18 L29 33 L11 33 L11 18 L7 14 Z",
 gloves:"M12 33 L12 16 Q12 12 15 12 L15 20 L15 8 Q18 6 19 8 L19 19 L20 7 Q23 5 24 8 L24 19 L26 10 Q29 9 29 12 L28 33 Z",boots:"M14 6 L24 6 L24 24 L33 28 L33 34 L12 34 Z",acc1:"M20 30 A8 8 0 1 0 20.01 30 M16 12 L20 7 L24 12",acc2:"M20 30 A8 8 0 1 0 20.01 30 M16 12 L20 7 L24 12",
 use:"M16 6 L24 6 L24 12 Q32 16 32 24 Q32 34 20 34 Q8 34 8 24 Q8 16 16 12 Z",junk:"M8 14 L20 8 L32 14 L32 28 L20 34 L8 28 Z M8 14 L20 20 L32 14 M20 20 L20 34",acc:"M20 30 A8 8 0 1 0 20.01 30 M16 12 L20 7 L24 12"};
function icon(s){const v=el("span","s4icw");v.innerHTML='<svg class="s4ic" viewBox="0 0 40 40"><path d="'+(ICON[s]||ICON.junk)+'"/></svg>';return v;}
// t2476u: each item's own 8-bit icon (item-icons.js, inline SVG, no network). The name stays as text next to/under it.
function itemIc(id,cls){if(!id||!window.SOTA_ICONS||!SOTA_ICONS.has||!SOTA_ICONS.has(id))return null;const v=el("span","iic"+(cls?" "+cls:""));v.innerHTML=SOTA_ICONS.svg(id);v.dataset.iconId=id;return v;}
function withIc(b,id){const v=itemIc(id);if(v&&b&&typeof b.insertBefore==="function")b.insertBefore(v,b.firstChild||null);return b;}
function statLine(c){return {atk:Math.round(R.power(c)),mag:Math.round(R.magicPower(c)),def:Math.round(R.defense(c)),hp:R.maxHp(c,hpMul())};}
function diffText(a,b){const out=[];for(const[k,n]of[["atk","ATK"],["mag","MAG"],["def","DEF"],["hp","HP"]]){const d=b[k]-a[k];if(d)out.push((d>0?"+":"")+d+" "+n);}return out;}
function fits(id,s){const t=R.ITEMS[id];return t&&(t.slot===s||(s.startsWith("acc")&&t.slot==="acc"));}
// ---- t2645u/t2650u hero looks: three palette swaps of the existing 8-bit fight sprite art6/fight/p-<race>-<cls>.png ----
// cloth = the sprite unchanged; leather = outfit pixels moved onto a brown ramp; metal = outfit pixels moved onto a steel-grey ramp.
// The worn chest piece picks the look; no chest = cloth. Material: item.mat/material if set ("cloth|leather|metal" or "robe|vest|plate"),
// else armour class item.a (1 cloth, 2 leather, 3 metal), else the chest kind from the item name (robe/vest/plate).
// Outfit pixels = the sprite's listed outfit colours (o) outside its keep boxes (k: face, weapon, hair, tail, inclusive x0,y0,x1,y1).
// Skin colours (s), face, hair and weapon pixels are never changed. Each look is built once per sprite from the already-loaded sprite
// and cached; there is no extra network request and none of the separate gear layer art is drawn. Item stats, slots and bag icons are untouched.
const GEAR_SLOT_FAMS={helmet:["hood","helm"],chest:["robe","vest","plate"],gloves:["wraps","gauntlet"],boots:["softboot","boot"],weapon:["sword","dagger","axe","mace","staff","bow"],offhand:["buckler","tower","tome","dagger"]};
const GEAR_FAM_FALLBACK={helmet:"helm",chest:"vest",gloves:"wraps",boots:"boot",weapon:"sword",offhand:"buckler"};
const GEAR_LOOKS=["cloth","leather","metal"];
const GEAR_MAT_LOOK={cloth:"cloth",leather:"leather",metal:"metal",robe:"cloth",vest:"leather",plate:"metal"},GEAR_A_LOOK={1:"cloth",2:"leather",3:"metal"};
function gearKind(id,it){const n=((it&&it.n)||"").toLowerCase(),s=it&&it.slot;
 if((s==="weapon"||s==="offhand")&&/dagger|knife|splinter|stiletto|fang|talon/.test(n))return "dagger";
 if(window.SOTA_ICONS&&window.SOTA_ICONS._dev&&window.SOTA_ICONS._dev.kind)return window.SOTA_ICONS._dev.kind(id,it);
 if(s==="weapon")return /bow/.test(n)?"bow":/staff|rod|wand/.test(n)?"staff":/axe/.test(n)?"axe":/mace|hammer|club|maul/.test(n)?"mace":"sword";
 if(s==="offhand")return /tome|book/.test(n)?"tome":/tower/.test(n)?"tower":"buckler";
 if(s==="helmet")return /hood|cap|cowl/.test(n)?"hood":"helm";
 if(s==="chest")return /robe/.test(n)?"robe":/plate|armor|mail/.test(n)?"plate":"vest";
 if(s==="gloves")return /gauntlet/.test(n)?"gauntlet":"wraps";
 if(s==="boots")return /soft|trail|strider|sandal/.test(n)?"softboot":"boot";
 return null;}
function gearFamily(id,slot){const it=R.ITEMS[id];if(!it)return null;const k=gearKind(id,it);const use=slot||it.slot;
 if(k==="dagger"&&(use==="offhand"||it.slot==="offhand"||it.slot==="weapon"))return "dagger";
 const allowed=GEAR_SLOT_FAMS[use]||GEAR_SLOT_FAMS[it.slot];if(!allowed)return null;
 if(allowed.includes(k))return k;return GEAR_FAM_FALLBACK[use]||GEAR_FAM_FALLBACK[it.slot]||null;}
function gearMaterial(id){const it=id&&R.ITEMS[id];if(!it||it.slot!=="chest")return null;
 const m=String(it.mat||it.material||"").toLowerCase();if(GEAR_MAT_LOOK[m])return GEAR_MAT_LOOK[m];
 if(GEAR_A_LOOK[it.a])return GEAR_A_LOOK[it.a];
 return GEAR_MAT_LOOK[gearFamily(id,"chest")]||"cloth";}
function gearLookOf(c){const id=c&&c.equip&&c.equip.chest;return gearMaterial(id)||"cloth";}
const HERO_LOOK_DATA={
 "human-warrior":{o:"49535d 202324 5d6c6c 2c443c 868a8e 94a0a0 827e78 d8d5d0 0e1309 0f2012 213325",k:[[0,23,14,36,"weapon"]],s:""},
 "human-mage":{o:"3e34a2 262377 1b1c5e 101342 181959 0d1024 121839 232040 473787 1a2057 342858 2e2766 3c3274",k:[[0,11,12,57,"weapon"],[16,11,26,26,"face"]],s:"7b524b ad766f e2ad91"},
 "human-rogue":{o:"5e5f63 3c3a3c 262729 221710 2e3436 4e3a2f 3c291e 0c140e 33271f 2d1f16 475c50 141c18 18241b 16120f 231e19 0c0a09 181716 092609 304d36 0f370f 4c7b4c",k:[[13,10,20,19,"face"]],s:"59514f a99a8c"},
 "human-archer":{o:"304c1a 181806 263914 5f7827 3b631d 24300f 26250b 56481e 103409 0d2506 6c6533 17480e",k:[[0,0,15,46,"weapon"],[22,9,33,25,"face"]],s:"9b6630 e7b57e ba874e"},
 "elf-warrior":{o:"787673 b6a789 ae2920 831715 ebe0c3 40442f 393721 544d36 665536 391f16 121b0e 3d0b07 95805c",k:[[0,35,17,48,"weapon"],[16,10,25,20,"face"]],s:""},
 "elf-mage":{o:"f8f1e5 278da3 b7b2a9 808674 d4cabb 2e6e7c 57a9af 31515c",k:[[0,0,10,57,"weapon"],[15,9,24,20,"face"]],s:"f6de9d"},
 "elf-rogue":{o:"383345 111119 22212d 151521 1a1923 1d1c27 322e3a 2c2529 423632 221c20 0b0d11 07090b 141720 0a1410 0c1b12 091011 07230a 162f16",k:[[0,24,14,41,"weapon"],[8,8,25,23,"face"]],s:"a38859 e5bb7f"},
 "elf-archer":{o:"586a26 0e290d 224617 0e1706 1b3813 48461f 25240e 1e2f11 2f641f 88ac4d",k:[[0,0,19,46,"weapon"],[22,10,31,22,"face"]],s:"f2c66f f9d984"},
 "dwarf-warrior":{o:"4b4748 2e1811 625d5b 65251a 90766a 403b3b b2a092 333030 421f19 1e1816 2b2120 2d292a 160d0d 250d12 452d26 785f55 5c473f 86442c 3a0a1d",k:[[0,26,14,46,"weapon"],[18,10,29,17,"face"]],s:""},
 "dwarf-rogue":{o:"4e382a 352318 2a1c13 472e22 1c110b 5a3c2b 644835 39261a 281810 432c20 735445 20130c 22170f 3b2a1f 291115 34171c 301918 1d0a10 542e2c 42112d",k:[[0,23,14,29,"weapon"],[12,8,22,19,"face"]],s:"b0958d"},
 "dwarf-archer":{o:"341e0e 502e17 61311d 472a16 764225 150e09 7f5331 28180e 24140b 573e2c 986640 3d1c14 210f0a 451d14 0d0706 1e0614 34062a 321513 5b1839 650455",k:[[0,19,23,31,"weapon"],[20,9,31,22,"face"]],s:"c88e59"},
 "cat-warrior":{o:"4a2918 744023 321515 71584d c75313 732917 b2450b 57372b 8b310f 996336 9e3d0b e3681a d26119 965024 4e151f 731725 6d003f",k:[[0,21,16,41,"weapon"],[16,13,25,25,"face"],[10,0,46,21,"hair"],[39,22,55,52,"tail"]],s:"c19373 ad7953 eed4ba daaf85"},
 "cat-mage":{o:"184eb4 052b71 0f3d95 02225b 08327f 031d31 042c4a 011327 0d1318 163650 42617f 314b6a 0e477a",k:[[0,9,11,53,"weapon"],[15,15,23,27,"face"]],s:"cbbca0"},
 "cat-rogue":{o:"322f35 221517 141011 171619 28262a 221e1f 0a090b 2c182a 200c1c 392428 150a13 3e322f 302425 2c0a24 3a0b2f 532638 540d47",k:[[10,3,22,20,"face"]],s:"a79088"}};
const HERO_LOOK_RAMP={leather:["#24130a", "#3d2414", "#5a3720", "#7a4e2c", "#9a683c", "#bb8a58", "#d6ad7c"],metal:["#1c2126", "#353d45", "#525c66", "#727e89", "#98a3ad", "#bfc8cf", "#e2e7eb"]};
const HERO_LOOKS=new Map(),HERO_LOOK_STATS={builds:0,fails:0};
function heroLookHex(h){h=h.replace("#","");return [parseInt(h.slice(0,2),16),parseInt(h.slice(2,4),16),parseInt(h.slice(4,6),16)];}
function heroLookLum(r,g,b){return (0.299*r+0.587*g+0.114*b)/255;}
function heroLookRamp(Rm,t){t=Math.max(0,Math.min(1,t))*(Rm.length-1);const i=Math.min(Math.floor(t),Rm.length-2),f=t-i,a=heroLookHex(Rm[i]),b=heroLookHex(Rm[i+1]);return [0,1,2].map(j=>Math.round(a[j]+(b[j]-a[j])*f));}
function heroLookKept(D,x,y){return D.k.some(r=>x>=r[0]&&x<=r[2]&&y>=r[1]&&y<=r[3]);}
function heroLookPixels(d,w,h,pose,look){const D=HERO_LOOK_DATA[pose],Rm=HERO_LOOK_RAMP[look];if(!D||!Rm)return 0;const set=new Set(D.o.split(" "));let lo=1,hi=0;
 set.forEach(x=>{const c=heroLookHex(x),L=heroLookLum(c[0],c[1],c[2]);if(L<lo)lo=L;if(L>hi)hi=L;});
 let n=0;for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=(y*w+x)*4;if(!d[i+3])continue;const hx=((1<<24)|(d[i]<<16)|(d[i+1]<<8)|d[i+2]).toString(16).slice(1);
  if(!set.has(hx)||heroLookKept(D,x,y))continue;const L=heroLookLum(d[i],d[i+1],d[i+2]),nrm=hi>lo?(L-lo)/(hi-lo):.5,c=heroLookRamp(Rm,0.06+0.86*(0.55*nrm+0.45*Math.min(1,L*2.2)));
  d[i]=c[0];d[i+1]=c[1];d[i+2]=c[2];n++;}return n;}
// one cached canvas per sprite+look, made from the loaded p- sprite; failures fall back to the plain sprite (cached, never retried)
function heroLook(k,look,im){const key=k+"|"+look;if(HERO_LOOKS.has(key))return HERO_LOOKS.get(key);let cv=null;
 try{const w=im.naturalWidth,h=im.naturalHeight;cv=document.createElement("canvas");cv.width=w;cv.height=h;const g=cv.getContext("2d");g.imageSmoothingEnabled=false;g.drawImage(im,0,0);
  const id=g.getImageData(0,0,w,h);heroLookPixels(id.data,w,h,k.replace(/^p-/,""),look);g.putImageData(id,0,0);cv.naturalWidth=w;cv.naturalHeight=h;cv.dataset.look=look;cv.dataset.src="art6/fight/"+k+".png";HERO_LOOK_STATS.builds++;}
 catch(e){cv=null;HERO_LOOK_STATS.fails++;}HERO_LOOKS.set(key,cv);return cv;}
// ---- v114 WO-SA-2D-GEAR-WIRE: 4x art6/gear/ hero base + equipped slim gear composite (256x256 offscreen canvas, cached per race/class/gear) ----
const GEAR4={A:null,st:0,img:new Map(),cache:new Map(),wait:new Set()};
function gear4Kick(){GEAR4.cache.clear();PCACHE.clear();}
function gear4Anchors(){if(GEAR4.st===0){if(typeof fetch!=="function"){GEAR4.st=3;return null;}GEAR4.st=1;fetch("art6/gear/anchors.json").then(r=>r.json()).then(a=>{GEAR4.A=a;GEAR4.st=2;gear4Kick();}).catch(()=>{GEAR4.st=3;});}return GEAR4.st===2?GEAR4.A:null;}
function gear4Img(p){let o=GEAR4.img.get(p);if(!o){o={im:new Image(),ok:false};o.im.onload=()=>{o.ok=true;gear4Kick();};o.im.onerror=()=>{o.bad=true;};o.im.src="art6/gear/"+p;GEAR4.img.set(p,o);}return o.ok?o.im:null;}
function gear4Pose(c){const r=c.race==="dwarf"||c.race==="cat"||c.race==="elf"?c.race:"human",k=r+"-"+artCls(c.cls);return GEAR4.A.poses[k]?k:(GEAR4.A.poses["human-"+artCls(c.cls)]?"human-"+artCls(c.cls):null);}
function gear4Sig(c){const e=c.equip||{},f=(s,slot)=>{const id=e[s];return id?(gearFamily(id,slot)||id):"-";};return [f("helmet","helmet"),f("chest","chest"),f("gloves","gloves"),f("boots","boots"),f("weapon","weapon"),f("offhand","offhand")].join("|");}
function gear4Hero(c){const A=gear4Anchors();if(!A||!c)return null;const pk=gear4Pose(c);if(!pk)return null;const key=pk+"|"+gear4Sig(c),hit=GEAR4.cache.get(key);if(hit)return hit;
 let pending=false;const get=p=>{const im=gear4Img(p);if(!im)pending=true;return im;};
 const a=A.poses[pk],b={dwarf:"dw",cat:"cat"}[pk.split("-")[0]]||"hm",e=c.equip||{},fam=(s,slot)=>e[s]?gearFamily(e[s],slot):null;
 const base=get("bases/base-"+pk+".png");if(pending)return null;
 const cv=document.createElement("canvas");cv.width=cv.height=256;const g=cv.getContext("2d");g.imageSmoothingEnabled=true;g.imageSmoothingQuality="high";
 const put=(p,dx,dy)=>{const im=gear4Img(p);if(im)g.drawImage(im,Math.round(dx||0),Math.round(dy||0));else if(!GEAR4.img.get(p).bad)pending=true;return !!im;};
 g.drawImage(base,0,0);
 const boots=fam("boots","boots");if(boots)["L","R"].forEach(sd=>{const ft=a[sd==="L"?"footL":"footR"];put("armour/"+b+"/arm-"+b+"-boot-"+sd+"-"+boots+".png",(ft[0]-32)*4,(ft[1]-61)*4);});
 const chest=fam("chest","chest");if(chest){const o=a.armourOffsets.chest,v="armour/"+b+"/arm-"+b+"-chest-"+chest+"@"+pk+".png",p=GEAR4.img.has(v)||gear4Exists(v)?v:"armour/"+b+"/arm-"+b+"-chest-"+chest+".png";put(p,o[0]*4,o[1]*4);}
 const helm=fam("helmet","helmet");if(helm){const o=a.armourOffsets.helmet,v="armour/"+b+"/arm-"+b+"-helmet-"+helm+"@"+pk+".png",p=gear4Exists(v)?v:"armour/"+b+"/arm-"+b+"-helmet-"+helm+".png";put(p,o[0]*4,o[1]*4);}
 const gloves=fam("gloves","gloves");if(gloves)[["main","handMain"],["off","handOff"]].forEach(([h,hand])=>put("armour/"+b+"/arm-"+b+"-glove-"+h+"-"+gloves+".png",(a[hand][0]-32)*4,(a[hand][1]-32)*4));
 const held=(fm,hand,rot)=>{if(!fm)return;let p="held/held-"+fm+(rot?"-r90":"")+".png";let im=gear4Img(p);if(!im&&rot&&GEAR4.img.get(p).bad){p="held/held-"+fm+".png";im=gear4Img(p);}if(!im){if(!GEAR4.img.get(p).bad)pending=true;return;}g.drawImage(im,Math.round(a[hand][0]*4-im.width/2),Math.round(a[hand][1]*4-im.height/2));};
 const off=fam("offhand","offhand"),wp=fam("weapon","weapon");held(off,"handOff",false);held(wp,"handMain",!!GEAR4_ROT[pk+"|"+wp]);
 if(pending)return null;
 cv.naturalWidth=256;cv.naturalHeight=256;cv.dataset.gear4=key;GEAR4.cache.set(key,cv);return cv;}
const GEAR4_ROT={};
const GEAR4_VARIANTS=new Set(["armour/cat/arm-cat-helmet-hood@cat-rogue.png","armour/dw/arm-dw-chest-plate@dwarf-archer.png"]);
function gear4Exists(p){return GEAR4_VARIANTS.has(p);}
function heroArt(c){const g4=gear4Hero(c);if(g4)return g4;const k=heroKey(c),im=spr(k);if(!im)return null;const look=gearLookOf(c);return look==="cloth"?im:(heroLook(k,look,im)||im);}
const GEAR_API={looks:GEAR_LOOKS,material:gearMaterial,lookOf:gearLookOf,family:gearFamily,kind:gearKind,heroArt,heroKey:c=>heroKey(c),lookCanvas:(k,look)=>{const im=spr(k);return im?(look==="cloth"?im:heroLook(k,look,im)):null;},
 data:HERO_LOOK_DATA,ramp:HERO_LOOK_RAMP,lookPixels:heroLookPixels,stats:()=>Object.assign({cached:HERO_LOOKS.size},HERO_LOOK_STATS)};
// vc15: character menus use the same equipped fight sprite as combat.
function sheetSprite(c,kind){
 const main=kind==="main",cv=document.createElement("canvas");
 cv.className=main?"s4fig s4fightfig":kind==="roster"?"s4por s4fightthumb":"s4pkp s4fightthumb";
 cv.width=main?480:160;cv.height=main?600:160;
 cv.dataset.look=gearLookOf(c);cv.dataset.hero=heroKey(c);
 cv.setAttribute("role","img");cv.setAttribute("aria-label",c.name+" fight sprite");
 const g=cv.getContext("2d");let last=null,drawn=false;
 function paint(){
  const im=heroArt(c);if(drawn&&im===last)return;last=im;drawn=true;
  const W=cv.width,H=cv.height;
  g.save();g.clearRect(0,0,W,H);
  const rg=g.createRadialGradient(W*.5,H*.38,4,W*.5,H*.5,H*.65);
  rg.addColorStop(0,"#49365e");rg.addColorStop(.65,"#21182f");rg.addColorStop(1,"#0c0812");
  g.fillStyle=rg;g.fillRect(0,0,W,H);
  if(im){
   const v=visibleArt(im),iw=im.naturalWidth||im.width,ih=im.naturalHeight||im.height;
   const sw=(v.r-v.l)*iw,sh=(v.b-v.t)*ih;
   const maxH=main?H*.84:H*.88,maxW=main?W*.88:W*.88;
   const k=Math.min(maxH/sh,maxW/sw),w=sw*k,h=sh*k;
   const feet=main?H*.92:H*.94,x=(W-w)/2,y=feet-h;
   if(main){
    g.fillStyle="rgba(200,160,90,.16)";g.strokeStyle="rgba(230,190,120,.48)";g.lineWidth=2;
    g.beginPath();g.ellipse(W/2,feet,W*.38,H*.035,0,0,Math.PI*2);g.fill();g.stroke();
   }
   g.fillStyle="rgba(0,0,0,.45)";g.beginPath();g.ellipse(W/2,feet-1,Math.max(8,w*.32),Math.max(3,H*.012),0,0,Math.PI*2);g.fill();
   g.imageSmoothingEnabled=false;
   g.drawImage(im,v.l*iw,v.t*ih,sw,sh,Math.round(x),Math.round(y),Math.round(w),Math.round(h));
   cv.dataset.sprite=im.dataset&&im.dataset.gear4?im.dataset.gear4:(im.dataset&&im.dataset.src)||heroKey(c);
  }
  if(main){
   g.strokeStyle="rgba(220,180,110,.7)";g.lineWidth=3;g.strokeRect(5,5,W-10,H-10);
   g.strokeStyle="rgba(220,180,110,.25)";g.lineWidth=1;g.strokeRect(12,12,W-24,H-24);
  }
  g.restore();
 }
 paint();
 if(typeof setTimeout==="function"){
  let tries=0;
  const timer=setInterval(()=>{
   tries++;
   if((tries>1&&cv.isConnected===false)||tries>60){clearInterval(timer);return;}
   paint();
  },100);
 }
 return cv;
}
function figure(c){return sheetSprite(c,"main");}
// ---- t2657u tap an item: its short description and quick stats show right away in the info box (no extra button). ----
const ITEM_SLOT_NAME={weapon:"Weapon",offhand:"Off-hand",helmet:"Helmet",chest:"Chest armour",gloves:"Gloves",boots:"Boots",acc:"Ring or charm",use:"Potion",dish:"Meal",ing:"Ingredient",part:"Monster part",junk:"Junk",gear:"Tool",craft:"Crafted item"};
function tavHere(){try{const p=S.state&&S.state();return p?tavIdx(p.x,p.y):-1;}catch(e){return -1;}}
function sheetSell(id){const it=R.ITEMS[id],dyn=!!(it&&(["part","junk","ing"].includes(it.slot)||["ration","potion","ether","salts","p_gheal","p_gmana","p_grand","p_grevive"].includes(id))),t=tavHere();
 if(dyn&&t>=0&&typeof TAV!=="undefined"){const q=TAV.stockMap(t);return {v:TAV.dynSell(id,q[id]!=null?q[id]:0),approx:false,t};}
 const sp=E.sellPrice?E.sellPrice(id):it&&it.v;return {v:sp,approx:dyn,t:-1};}
function itemQuick(id,uid){const it=R.ITEMS[id];if(!it)return [];const o=[["Type",ITEM_SLOT_NAME[it.slot]||it.slot]];
 for(const [k,n] of [["atk","ATK"],["mag","MAG"],["def","DEF"],["hp","HP"]])if(it[k]&&typeof it[k]==="number")o.push([n,(it[k]>0?"+":"")+it[k]]);
 if(it.a)o.push(["Armour",["","Light","Medium","Heavy"][it.a]||String(it.a)]);
 if(it.slot==="chest"){const m=gearMaterial(id);o.push(["Look",{cloth:"Cloth",leather:"Leather",metal:"Metal"}[m]||"Cloth"]);}
 if(it.heal)o.push(["Heals",it.heal>=1?"full":Math.round(it.heal*100)+"% HP"]);if(it.mana)o.push(["Mana",Math.round(it.mana*100)+"% MP"]);if(it.mp&&!it.mana&&it.slot!=="acc")o.push(["Mana",it.mp>=1?"full":Math.round(it.mp*100)+"% MP"]);/* WO-SA2-CLEANUP-1: ether carries mp:0.5 plus the mana:0.5 alias; show one Mana row */
 if(it.revive)o.push(["Revives",Math.round(it.revive*100)+"% HP"]);
 if(uid&&typeof TAV!=="undefined"){const cp=TAV.copyByUid(uid);if(cp&&(cp.rank>0||cp.sp)){const spn=cp.sp&&TAV.SPECIALS[cp.sp]?TAV.SPECIALS[cp.sp].name:cp.sp;o.push(["Upgrade",(cp.rank>0?"+"+cp.rank:"Rank 0")+(spn?" · "+spn:"")]);}}
 o.push(["Weight",it.w+" kg"]);const ss=sheetSell(id);if(ss.v)o.push(["Sells for",ss.v+" gold"+(ss.approx?" (approx.)":"")]);return o;}
function itemDesc(id,c){const it=R.ITEMS[id];if(!it)return "";const n=(it.n||"").toLowerCase(),A=["","Light","Medium","Heavy"][it.a]||"";let t="";
 if(it.slot==="weapon"){const keepW=!!((c&&c.cls==="warrior")||(live&&live.party&&live.party[0]&&live.party[0].cls==="warrior"));const who=Object.keys(R.CLASSES).filter(k=>(keepW||k!=="warrior")&&R.CLASSES[k].weapons.includes(it.t)).map(k=>R.CLASSES[k].name);t="A "+(it.t||"weapon")+" for your main hand."+(who.length?" Used by: "+who.join(", ")+".":"");}
 else if(it.slot==="offhand")t=/tome|book/.test(n)?"A spell book for your off hand. It adds magic.":/dagger|knife|fang|talon/.test(n)?"A second blade for your off hand.":"A shield for your off hand. It blocks hits.";
 else if(it.slot==="chest"){const m=gearMaterial(id);t=(A?A+" ":"")+"armour for your body. Your hero wears the "+m+" look with it.";}
 else if(it.slot==="helmet"||it.slot==="gloves"||it.slot==="boots")t=(A?A+" ":"")+"armour for your "+(it.slot==="helmet"?"head":it.slot==="gloves"?"hands":"feet")+".";
 else if(it.slot==="acc")t="A ring or charm. Each hero can wear two.";
 else if(it.slot==="use")t=(it.revive?"Brings a fallen hero back. Use it in battle.":"Use it to feel better: "+(E.useText?E.useText(id):"")).replace(/: $/,".");
 else if(it.slot==="dish")t="A cooked meal: "+(E.fxText&&E.dish&&E.dish(it.dish)?E.fxText(E.dish(it.dish).fx):"food")+".";
 else if(it.slot==="ing")t="Used for cooking. It never spoils.";
 else if(it.slot==="part")t=it.rare?"A rare monster part. Turn it in at a tavern for special upgrades.":"A monster part. Use it for crafting, or sell it.";
 else if(it.slot==="junk")t="Junk. Sell it in a shop.";
 else if(it.slot==="gear")t=it.special?specialDesc(id):it.tent?"A tent. You need it to save at a camp.":"A tool for the road.";
 else if(it.slot==="craft")t=E.badText?E.badText(id):"A crafted item.";
 if(it.worn)t+=" It is old and worn.";
 if(c&&["weapon","offhand","helmet","chest","gloves","boots","acc"].includes(it.slot)){const s=it.slot==="acc"?"acc1":it.slot;t+=R.canEquip(c,id,s)?" "+c.name+" can use this.":" "+c.name+" can't use this.";}
 return t;}
// ---- t2657u Equip = compare first: what is in that slot now (or Nothing equipped) and every stat that would change; Confirm equips, Cancel changes nothing ----
function cmpLine(c){return {atk:Math.round(R.power(c)),mag:Math.round(R.magicPower(c)),def:Math.round(R.defense(c)),hp:R.maxHp(c,hpMul()),mp:R.maxMp(c)};}
function equipCompare(c,id,slot){const cur=c.equip[slot]||null,a0=cmpLine(c),t=clone(c);const ok=R.equip(t,id,slot),a1=ok?cmpLine(t):a0,rows=[];
 for(const [k,n] of [["atk","ATK"],["mag","MAG"],["def","DEF"],["hp","HP"],["mp","MP"]]){const d=a1[k]-a0[k];if(d)rows.push({k,n,d,from:a0[k],to:a1[k],txt:(d>0?"+":"")+d+" "+n});}
 return {ok,cur,curName:cur?R.ITEMS[cur].n:"Nothing equipped",rows};}
function closeCmp(){const p=document.getElementById("s6cmp");if(p){p.remove();return true;}return false;}
function cmpPanel(c,i,id,slot){closeCmp();const it=R.ITEMS[id];if(!it)return null;const cm=equipCompare(c,id,slot);
 const bg=el("div","s6cmp");bg.id="s6cmp";bg.dataset.item=id;bg.dataset.slot=slot;bg.setAttribute("role","dialog");bg.setAttribute("aria-modal","true");bg.setAttribute("aria-label","Equip "+it.n+"?");
 const card=el("div","s6cmpCard");const top=el("div","s6cmpTop");const ic=itemIc(id,"big");if(ic)top.appendChild(ic);top.appendChild(el("b","s6cmpName","Equip "+it.n+"?"));card.appendChild(top);
 const now=el("div","s6cmpNow");now.appendChild(el("span","s4k",(SLN[slot]||slot)+" now: "));const nv=el("span","s4v",cm.curName);nv.dataset.cmpcur=cm.cur||"";now.appendChild(nv);card.appendChild(now);
 const list=el("div","s6cmpRows");if(!cm.rows.length){const r=el("div","s6cmpRow same","No stat changes");r.dataset.cmp="none";list.appendChild(r);}
 cm.rows.forEach(r=>{const row=el("div","s6cmpRow "+(r.d>0?"up":"down"));row.dataset.cmp=r.k;row.dataset.d=r.d;row.appendChild(el("b","",r.txt));row.appendChild(el("span","s6cmpFT",r.n+" "+r.from+" → "+r.to));list.appendChild(row);});card.appendChild(list);
 const btns=el("div","s6cmpBtns");const cf=tapBtn("Confirm",()=>{closeCmp();tryEquip(c,i,id,slot);},"small");cf.dataset.cmpconfirm="1";const cn=tapBtn("Cancel",()=>closeCmp(),"small");cn.dataset.cmpcancel="1";
 btns.appendChild(cn);btns.appendChild(cf);card.appendChild(btns);card.addEventListener("click",e=>e.stopPropagation());bg.addEventListener("click",e=>{e.preventDefault();closeCmp();});bg.appendChild(card);document.body.appendChild(bg);return bg;}
let sheetSel=null; // {slot} or {bag:index}
function charScreen(i,pick){closeCmp();const c=live.party[i];if(pick)sheetSel={slot:pick};const w=page("equip");w.classList.add("sheet");w.appendChild(head(c.name,()=>{sheetSel=null;partyScreen();}));
 const strip=el("div","s4pick");live.party.forEach((m,k)=>{const b=el("button","s4pk"+(k===i?" sel":""));b.dataset.pick=k;b.appendChild(sheetSprite(m,"pick"));const t=el("span","s4pkt");t.appendChild(el("b","",m.name));t.appendChild(el("span","",R.CLASSES[m.cls].name+" Lv "+m.lvl));b.appendChild(t);b.addEventListener("click",e=>{e.preventDefault();sheetSel=null;charScreen(k);});strip.appendChild(b);});w.appendChild(strip);
 const sl=statLine(c),sel=sheetSel,selItem=sel&&sel.bag!=null?c.bag[sel.bag]:null;
 const colA=el("div","s4colA"),colB=el("div","s4colB");
 // figure with slot squares down both sides
 const doll=el("div","s4doll");const L=el("div","s4slc"),Rr=el("div","s4slc");
 const mk=s=>{const it=c.equip[s]&&R.ITEMS[c.equip[s]],euid=TAV.equipUidAt(c,s),ecp=euid?TAV.copyByUid(euid):null,en=it?TAV.copyLabel(c.equip[s],euid):SLN[s],ok=selItem&&fits(selItem,s),b=el("button","s4sq"+(it?" full":"")+(ecp&&(ecp.rank>0||ecp.sp)?" upg":"")+(sel&&sel.slot===s?" sel":"")+(ok?(R.canEquip(c,selItem,s)?" ok":" no"):""));b.dataset.slot=s;b.appendChild((it&&itemIc(c.equip[s],"big"))||icon(s));b.appendChild(el("span","s4sqn",en));if(ecp&&ecp.rank>0)b.appendChild(el("span","s5upg","+"+ecp.rank));b.setAttribute("aria-label",SLN[s]+": "+(it?en:"empty"));
  b.addEventListener("click",e=>{e.preventDefault();if(selItem!=null&&fits(selItem,s)){/* t2657u: a glowing slot opens the same compare as Equip */if(R.canEquip(c,selItem,s))cmpPanel(c,i,selItem,s);else tryEquip(c,i,selItem,s);return;}sheetSel=sel&&sel.slot===s?null:{slot:s};charScreen(i);});return b;};
 ["helmet","chest","gloves","boots"].forEach(s=>L.appendChild(mk(s)));["weapon","offhand","acc1","acc2"].forEach(s=>Rr.appendChild(mk(s)));
 const pot=el("div","s4sq belt");pot.appendChild(icon("use"));pot.appendChild(el("span","s4sqn","Potions "+c.bag.filter(x=>R.ITEMS[x].slot==="use").length));Rr.appendChild(pot);
 doll.appendChild(L);doll.appendChild(figure(c));doll.appendChild(Rr);colA.appendChild(doll);
 const st=el("div","s4status");[["HP",c.hp+"/"+sl.hp],["MP",c.mp+"/"+R.maxMp(c)],["Level",c.lvl],["XP next",c.lvl>=R.CAP?"max":Math.max(0,R.xpNeed(c.lvl)-c.xp)],["STR",c.stats.str],["STA",c.stats.sta],["CON",R.conOf(c)],["MAN",c.stats.man],["CRIT",R.critChance(c)?Math.round(R.critChance(c)*100)+"%":"none"],["ATK",sl.atk],["MAG",sl.mag],["DEF",sl.def],["Armor",["","light","medium","any"][R.armorCap(c)]],["Race",R.RACES[c.race].name]].forEach(([k,v])=>{const r=el("div","s4st");r.appendChild(el("span","s4k",k));r.appendChild(el("span","s4v",String(v)));st.appendChild(r);});
 const acts=el("div","s4row");const pts=pointsLeft(c);const fl=statSess.get(c);const above=!!fl&&["str","sta","con","man"].some(k=>c.stats[k]>fl[k]);
 const bank=el("div","s4bank"+(pts>0?" ready":""));bank.dataset.unspent=String(pts);
 const bankText=el("div","s4banktext");bankText.appendChild(el("b","s4bankn","Unspent points: "+pts));
 bankText.appendChild(el("span","s4banknote",pts>0?"Spend now or save them for later. Unspent points carry over to the next level.":"New points are added when this character levels up."));
 bank.appendChild(bankText);
 if(pts>0||above){const b=tapBtn(pts>0?"Spend points":"Change points",()=>statScreen(i),"small");b.dataset.stats=i;bank.appendChild(b);}
 colA.appendChild(bank);
 colA.appendChild(st);
 {const pp=R.picksPending(c);/* t3335u: skill picks replace the old learn button */if(pp){const b=tapBtn("Pick skill ("+pp+")",()=>skillScreen(i),"small");b.dataset.learn=i;acts.appendChild(b);}}
 if(c.poison&&c.poison.f>0){const pz=el("div","s4sub","Weapon poisoned: +"+Math.round(c.poison.b*100)+"% damage, "+c.poison.f+" fight"+(c.poison.f>1?"s":"")+" left");pz.dataset.poisoned=c.poison.f;colA.appendChild(pz);}
 {/* t3335u: paper Skills tab beside the side line (active 5 only); tap opens the panel */const wr=el("div","skwrap"),ln=el("div","sktabrow"),pp0=R.picksPending(c),tb=el("button","sktab"+(skOpen?" open":"")+(pp0?" picks":""));tb.type="button";tb.appendChild(el("span","sktabl","Skills"));tb.addEventListener("click",e=>{e.preventDefault();skOpen=!skOpen;skSwap=null;charScreen(i);});tb.dataset.sktab=i;tb.setAttribute("aria-expanded",skOpen?"true":"false");
  {const pp=R.picksPending(c);if(pp){const dot=el("span","skdot",String(pp));tb.appendChild(dot);}}ln.appendChild(tb);ln.appendChild(el("div","s4sub","Skills: "+R.activeOf(c).map(id=>skName(c,id)).join(", ")));wr.appendChild(ln);if(skOpen)wr.appendChild(skillsPanel(c,i));colA.appendChild(wr);}if(acts.children.length)colA.appendChild(acts);
 // info line: what is selected, preview, actions
 const info=el("div","s4info");info.id="s4info";
 if(sel&&sel.slot){const s=sel.slot,cur=c.equip[s];info.appendChild(el("div","s4k",SLN[s]+": "+(cur?R.ITEMS[cur].n:"empty")+" - pick a backpack item that fits"));
  const opts=[...new Set(c.bag)].filter(id=>fits(id,s));if(!opts.length)info.appendChild(el("div","s4note","Nothing in the backpack fits here."));
  opts.forEach(id=>{const ok=R.canEquip(c,id,s);let pv=[];if(ok){const t=clone(c);R.equip(t,id,s);pv=diffText(sl,statLine(t));}
   const o=el("button","s4opt"+(ok?"":" off"));o.dataset.opt=id;withIc(o,id);o.appendChild(el("span","s4on",R.ITEMS[id].n+(ok?"":" (not allowed)")));const pe=el("span","s4pv");pv.forEach(x=>pe.appendChild(el("span",x[0]==="+"?"up":"down",x)));o.appendChild(pe);
   o.addEventListener("click",e=>{e.preventDefault();if(ok)cmpPanel(c,i,id,s);else tryEquip(c,i,id,s);});info.appendChild(o);});
  if(cur){const o=el("button","s4opt","Take off "+R.ITEMS[cur].n);o.dataset.unequip=s;withIc(o,cur);o.addEventListener("click",e=>{e.preventDefault();if(!R.unequip(c,s))toast("Backpack too heavy");else syncCharUpg(c);capVitals(c);sheetSel=null;charScreen(i);});info.appendChild(o);}}
 else if(selItem){const it=R.ITEMS[selItem],selUid=TAV.bagUidAt(c,sel.bag),selCp=selUid?TAV.copyByUid(selUid):null,selUp=!!(selCp&&(selCp.rank>0||selCp.sp));const cnt=selUp?1:c.bag.filter((x,idx)=>x===selItem&&!TAV.isUpgraded(TAV.bagUidAt(c,idx))).length,fl=it.slot==="dish"?freshLeft(selItem):null;info.appendChild(el("div","s4k",TAV.copyLabel(selItem,selUid)+(cnt>1?" ×"+cnt:"")+" · "+it.w+" kg"+(it.slot==="junk"||it.slot==="part"?" · "+(it.slot==="part"?"monster part":"junk")+", sells for "+(tavHere()>=0?sheetSell(selItem).v+" gold":it.v+" gold (approx.)"):"")+(it.slot==="ing"?" · ingredient, never spoils":"")));
  const tq=el("div","s6tap");tq.dataset.tap=selItem;const tqs=el("div","s6tapStats");itemQuick(selItem,selUid).forEach(([k,v])=>{const r=el("div","s6tapRow");r.appendChild(el("span","s4k",k));r.appendChild(el("span","s4v",String(v)));tqs.appendChild(r);});tq.appendChild(tqs);tq.appendChild(el("div","s6tapDesc",itemDesc(selItem,c)));info.appendChild(tq);
  if(it.slot==="dish")info.appendChild(el("div","s4sub",E.fxText(E.dish(it.dish).fx)+(fl!=null?" · spoils in "+fl+" steps":"")));
  let eqSlot=null;const slots=R.SLOTS.filter(s=>fits(selItem,s));if(slots.length){const s=slots.find(x=>!c.equip[x])||slots[0],ok=R.canEquip(c,selItem,s);if(ok)eqSlot=s;
   if(ok){const t=clone(c);R.equip(t,selItem,s);const pe=el("div","s4pv");pe.dataset.preview="1";const d=diffText(sl,statLine(t));(d.length?d:["no change"]).forEach(x=>pe.appendChild(el("span",x[0]==="+"?"up":x[0]==="-"?"down":"",x)));info.appendChild(pe);
    info.appendChild(el("div","s4note","Tap Equip or a glowing slot to compare."));}else info.appendChild(el("div","s4note bad","Your race or class can't use this."));}
  if(it.craft){const ut=el("div","s4sub",E.useText(selItem));ut.dataset.usetext=selItem;info.appendChild(ut);}
  if(it.slot==="craft"){const bt=el("div","s4sub",E.badText(selItem));bt.dataset.badtext=selItem;info.appendChild(bt);}
  const row=el("div","s4row s5rowR");if(eqSlot){const eb=tapBtn("Equip",()=>cmpPanel(c,i,selItem,eqSlot),"small");eb.dataset.equipcmp=eqSlot;row.appendChild(eb);}if(it.slot==="craft"&&it.poison){const pb=tapBtn("Apply to weapon",()=>{if(!c.equip.weapon){toast("Equip a weapon first");return;}bagSplice(c,sel.bag);c.poison={f:E.POISON_FIGHTS,b:E.POISON_BONUS};sheetSel=null;toast(c.name+"'s "+R.ITEMS[c.equip.weapon].n+" is poisoned for "+E.POISON_FIGHTS+" fights");charScreen(i);},"small");pb.dataset.applypoison="1";row.appendChild(pb);}
  if(it.slot==="craft"&&it.food){const eb=tapBtn("Eat",()=>{eatFrom(c,sel.bag);sheetSel=null;charScreen(i);},"small");eb.dataset.eat="1";row.appendChild(eb);}
  if(it.slot==="use"&&it.revive)row.appendChild(el("span","s4note","Use in battle")); /* t2398u: salts only in battle */
  if(it.slot==="use"&&!it.revive)row.appendChild(tapBtn("Use",()=>{bagSplice(c,sel.bag);R.useEffect(c,it,hpMul());sheetSel=null;charScreen(i);},"small"));
  if(it.slot==="dish"){const eb=tapBtn("Eat",()=>{eatFrom(c,sel.bag);sheetSel=null;charScreen(i);},"small");eb.dataset.eat="1";row.appendChild(eb);}
  if(it.special&&GEAR&&GEAR.ITEMS[selItem].use==="bag"){const ub=tapBtn("Use",()=>{sheetSel=null;useSpecial(selItem);},"small");ub.dataset.usegear=selItem;row.appendChild(ub);}
  if(it.special&&GEAR&&GEAR.ITEMS[selItem].use==="lockpick")row.appendChild(el("span","s4note","Use it at a puzzle door"));
  const dr=tapBtn("Drop",()=>{gone(c.bag[sel.bag]);bagSplice(c,sel.bag);sheetSel=null;charScreen(i);},"small");dr.dataset.drop="1";row.appendChild(dr);
  if(live.party.length>1){const gb=tapBtn(sel.give?"Give ▾":"‹ Give",()=>{sheetSel={bag:sel.bag,give:!sel.give};charScreen(i);},"small");gb.dataset.giveb="1";row.appendChild(gb);}
  info.appendChild(row);if(sel.give&&live.party.length>1){const gr=el("div","s4row s5give");gr.appendChild(el("span","s4k","Give to:"));live.party.forEach((m,j)=>{if(j===i)return;const ok=R.canCarry(m,selItem),b=tapBtn(m.name+(ok?"":" (too heavy)"),()=>{if(!ok)return;const kk=c.bag[sel.bag]===selItem?sel.bag:c.bag.indexOf(selItem);if(kk<0)return;const sp=bagSplice(c,kk);bagPush(m,selItem,sp.uid);sheetSel=null;toast(it.n+" given to "+m.name);charScreen(i);},"small");b.dataset.give=j;if(!ok)b.classList.add("off");gr.appendChild(b);});info.appendChild(gr);}}
 else info.appendChild(el("div","s4note dim","Tap a slot or a backpack item. Then tap the other to equip."));
 const wt=R.bagWeight(c),lim=R.carryLimit(c);colB.appendChild(el("div","s4lab","Backpack · Weight "+(Math.round(wt*10)/10)+" / "+lim+" kg"));colB.appendChild(bar(wt,lim,"wt"));
 const grid=el("div","s4bag"),stk=TAV.bagEntries(c);stk.forEach(({id,n,k,uid,copy})=>{const it=R.ITEMS[id],fitsSel=sel&&sel.slot&&fits(id,sel.slot),up=!!(copy&&(copy.rank>0||copy.sp)),b=el("button","s4sq"+(up?" upg":"")+(sel&&sel.bag===k?" sel":"")+(fitsSel?(R.canEquip(c,id,sel.slot)?" ok":" no"):""));b.dataset.bagi=k;b.dataset.item=id;if(uid)b.dataset.uid=String(uid);
  b.dataset.n=n;b.appendChild(itemIc(id,"big")||icon(it.slot));b.appendChild(el("span","s4sqn",TAV.copyLabel(id,uid)));if(copy&&copy.rank>0)b.appendChild(el("span","s5upg","+"+copy.rank));if(n>1)b.appendChild(el("span","s5cnt","×"+n));b.addEventListener("click",e=>{e.preventDefault();if(sel&&sel.slot&&fits(id,sel.slot)){/* t2657u: a glowing bag item after picking a slot opens the same compare */if(R.canEquip(c,id,sel.slot))cmpPanel(c,i,id,sel.slot);else tryEquip(c,i,id,sel.slot);return;}sheetSel=sel&&sel.bag===k?null:{bag:k};charScreen(i);});grid.appendChild(b);});
 for(let k=stk.length;k<Math.max(12,Math.ceil(stk.length/6)*6);k++)grid.appendChild(el("div","s4sq empty"));
 colB.appendChild(info);colB.appendChild(grid);const wrap=el("div","s4cols");wrap.appendChild(colA);wrap.appendChild(colB);w.appendChild(wrap);}
// t2437u Skeptic: taking off (or swapping out) HP gear at full HP left HP above the new max (223/218). Cap HP and MP after any gear change.
function capVitals(c){c.hp=Math.min(c.hp,R.maxHp(c,hpMul()));c.mp=Math.min(c.mp,R.maxMp(c));}
function tryEquip(c,i,id,s){if(R.equip(c,id,s)){syncCharUpg(c);capVitals(c);sheetSel=null;toast(c.name+" equipped "+R.ITEMS[id].n);}else toast(R.ITEMS[id].n+": your race or class can't use this");charScreen(i);}
function equipScreen(i,pick){charScreen(i,pick);}
function bagScreen(i){sheetSel=null;charScreen(i);}
// t2441u: move items between party members' bags (journal > Inventory > Move items). Outside fights only.
// Knocked-out members count (their salts can be taken out). The receiver's carry limit still applies: a move that would
// put them over it is refused with a short message. Stacked items get a quantity picker.
let mv={from:0,id:null,n:1};
function inFight(){return !!F||ui==="fight";}
function moveItem(from,to,id,n){if(inFight())return {ok:false,msg:"Not during a fight."};const g=live&&live.party[from],r=live&&live.party[to];n=Math.floor(Number(n));
 if(!g||!r||from===to||!R.ITEMS[id]||!(n>=1))return {ok:false,msg:"Pick an item and who gets it."};const have=g.bag.filter(x=>x===id).length;if(have<n)return {ok:false,msg:g.name+" does not have that many."};
 if(R.bagWeight({bag:r.bag.concat(Array(n).fill(id))})>R.carryLimit(r))return {ok:false,msg:r.name+"'s bag is full."};
 for(let k=0;k<n;k++){const idx=g.bag.lastIndexOf(id);const sp=bagSplice(g,idx);bagPush(r,id,sp.uid);}return {ok:true,msg:(n>1?n+" × ":"")+R.ITEMS[id].n+" moved to "+r.name+"."};}
function moveItems(st,back){if(inFight()){toast("Not during a fight.");return false;}if(!live)return false;if(st)mv=Object.assign({from:mv.from,id:null,n:1},st);if(back!==undefined)moveItems.back=back;
 if(!live.party[mv.from])mv={from:0,id:null,n:1};const w=page("move-items");w.classList.add("s5mv");w.appendChild(head("Move items",()=>{closeUI();if(moveItems.back)moveItems.back();}));
 if(live.party.length<2){w.appendChild(el("div","s4note","Only one hero in the party. Nobody to move items to yet."));return true;}
 w.appendChild(el("div","s4lab","1. Whose bag?"));const gr=el("div","s5mvrow");live.party.forEach((m,j)=>{const b=tapBtn(m.name+(m.hp>0?"":" (knocked out)"),()=>moveItems({from:j}),"small"+(j===mv.from?" sel":""));b.dataset.mvfrom=j;gr.appendChild(b);});w.appendChild(gr);
 const c=live.party[mv.from],stk=E.stacks(c.bag);w.appendChild(el("div","s4lab","2. Which item?"));const list=el("div","s5mvrow");
 if(!stk.length)list.appendChild(el("div","s4note dim",c.name+"'s bag is empty."));
 stk.forEach(({id,n})=>{const b=tapBtn(R.ITEMS[id].n+(n>1?" ×"+n:""),()=>moveItems({from:mv.from,id,n:1}),"small"+(mv.id===id?" sel":""));b.dataset.mvitem=id;withIc(b,id);list.appendChild(b);});w.appendChild(list);
 const have=mv.id?c.bag.filter(x=>x===mv.id).length:0;if(!have)return true;mv.n=Math.min(Math.max(1,mv.n),have);
 if(have>1){w.appendChild(el("div","s4lab","How many?"));const q=el("div","s5mvrow s5mvq");const less=tapBtn("−",()=>{mv.n--;moveItems();},"small");less.dataset.mvless="1";less.setAttribute("aria-label","One less");if(mv.n<=1)less.disabled=true;
  const num=el("span","s5mvn",mv.n+" of "+have);num.dataset.mvn=mv.n;const more=tapBtn("+",()=>{mv.n++;moveItems();},"small");more.dataset.mvmore="1";more.setAttribute("aria-label","One more");if(mv.n>=have)more.disabled=true;
  const all=tapBtn("All",()=>{mv.n=have;moveItems();},"small");all.dataset.mvall="1";q.append(less,num,more,all);w.appendChild(q);}
 w.appendChild(el("div","s4lab","3. Give "+(mv.n>1?mv.n+" × ":"")+R.ITEMS[mv.id].n+" to:"));const tr=el("div","s5mvrow");
 live.party.forEach((m,j)=>{if(j===mv.from)return;const fits=R.bagWeight({bag:m.bag.concat(Array(mv.n).fill(mv.id))})<=R.carryLimit(m);const b=tapBtn(m.name+(m.hp>0?"":" (knocked out)")+(fits?"":" (bag full)"),()=>{const r=moveItem(mv.from,j,mv.id,mv.n);toast(r.msg);if(r.ok)mv={from:mv.from,id:c.bag.includes(mv.id)?mv.id:null,n:1};moveItems();},"small");b.dataset.mvto=j;if(!fits)b.classList.add("off");tr.appendChild(b);});w.appendChild(tr);return true;}
function addLoot(id,uid=0){for(const c of live.party)if(R.canCarry(c,id)){bagPush(c,id,uid);return c.name;}return null;}
// ---------- fights ----------
let F=null,fx=[],turnI=0,fcv=null,fctx=null,raf=0,motionEnd=0;
/* EGL-63 combat grammar: "A rat appears!" / "2 rats appear!" / "A rat and 2 cave bats appear!". Groups identical monsters, lower-cases names, plural rules below. */
const MON_PLURAL={wolf:"wolves",werewolf:"werewolves",fairy:"fairies",harpy:"harpies",man:"men",crayfish:"crayfish"};
function monPlural(n){const w=String(n).toLowerCase().split(" "),last=w[w.length-1];w[w.length-1]=MON_PLURAL[last]||(/[^aeiou]y$/.test(last)?last.slice(0,-1)+"ies":/(s|x|z|ch|sh)$/.test(last)?last+"es":last+"s");return w.join(" ");}
function appearLine(mons){const order=[],cnt=new Map();(mons||[]).forEach(m=>{const n=String(m&&m.n||m||"");if(!n)return;if(!cnt.has(n)){cnt.set(n,0);order.push(n);}cnt.set(n,cnt.get(n)+1);});
 if(!order.length)return "";const parts=order.map(n=>{const k=cnt.get(n),low=n.toLowerCase();return k===1?(/^[aeiou]/.test(low)?"an ":"a ")+low:k+" "+monPlural(n);});
 const total=order.reduce((t,n)=>t+cnt.get(n),0),txt=parts.length===1?parts[0]:parts.slice(0,-1).join(", ")+" and "+parts[parts.length-1];
 return txt.charAt(0).toUpperCase()+txt.slice(1)+(total===1?" appears!":" appear!");}
function startFight(mons,why){if(live){syncAllUpg();if(!Array.isArray(live.beasts))live.beasts=[];(mons||[]).forEach(m=>{const file=MON_FILE[m.n];if(file&&/^z[1-4]-/.test(file)&&!live.beasts.includes(file))live.beasts.push(file);});}F=new R.Fight(live.party,mons,live.diff,(live.seed+(++fightNo)*7919)|0);F.why=why;{const q=S.state&&S.state();F.bgv=q?((q.x*7+q.y*13+(why==="room"?3:0))%6+6)%6:fightNo%6;}fightBgImage(fightBgKey());FIGHT_ART.forEach(u=>spr(u.slice(11,-4)));turnI=0;nextAlive();fx=[];deaths=[];deathDone.clear();motionEnd=0;openUI("fight");ov.innerHTML="";ov.dataset.result="";
 const w=el("div","s4fight");const top=el("div","s4stage");fcv=el("canvas");fcv.id="fcv";top.appendChild(fcv);const log=el("div","s4log","");log.id="flog";top.appendChild(log);w.appendChild(top);
 const bot=el("div","s4fbot");bot.id="fbot";const en=el("div","s4enemies");en.id="fen";bot.appendChild(en);const pr=el("div","s4party");pr.id="fparty";bot.appendChild(pr);const mn=el("div","s4menu");mn.id="fmenu";bot.appendChild(mn);w.appendChild(bot);
 ov.appendChild(w);fctx=fcv.getContext("2d");sizeF();say(appearLine(mons));drawMenu();h6("fightStart");cancelAnimationFrame(raf);raf=requestAnimationFrame(loop);}
function sizeF(){const d=Math.min(2,window.devicePixelRatio||1),w=Math.round(fcv.clientWidth*d),h=Math.round(fcv.clientHeight*d);if(w&&h&&(fcv.width!==w||fcv.height!==h)){fcv.width=w;fcv.height=h;}}
function say(t){const l=$("flog");if(l)l.textContent=displayText(t);}
function nextAlive(){while(turnI<live.party.length&&live.party[turnI].hp<=0)turnI++;}
// t2409u VER 88: a zone 4 status word after the name (shields others / shielded / enraged); zones 1-3 show nothing new
function monTagText(m){const t=R.monTag?R.monTag(F,m):"";return t?" ("+t+")":"";}
function targets(cmd,arg){return F.m.map((m,i)=>m.hp>0?{t:m.n+" · "+Math.ceil(m.hp)+monTagText(m),fn:()=>doAct(cmd,arg,i),d:{tgt:i}}:null).filter(Boolean);}
/* t3350u: Mend asks who to heal. A member at full HP with no venom or fire has nothing to heal; a knocked-out member needs a revive item. */
function healable(j){const m=live.party[j];return !!m&&m.hp>0&&(m.hp<R.maxHp(m,hpMul())||!!(F&&F.venom&&F.venom[j]));}
function healTargets(id){return live.party.map((m,j)=>({t:m.name+(m.hp<=0?" · knocked out":" · HP "+m.hp+"/"+R.maxHp(m,hpMul())),off:!healable(j),d:{ally:j},fn:()=>doAct("skill",id,0,j)}));}
function heroMenu(anchor){if(!F||F.over)return;const c=live.party[turnI];const sk=R.activeOf(c).map(id=>R.SKILLS[c.cls].find(x=>x.id===id)).filter(Boolean);/* t3335u: only the active 5 */const lab=s=>{const r=R.skillRank(c,s.id);return s.n+(r>1?" R"+r:"")+" "+R.skillMp(c,s)+"MP";};
 const skItem=s=>s.k==="heal"?{t:lab(s),skr:R.skillRank(c,s.id),off:c.mp<R.skillMp(c,s)||!live.party.some((m,j)=>healable(j)),d:{sk:s.id},kids:()=>healTargets(s.id)}:({t:lab(s),skr:R.skillRank(c,s.id),off:c.mp<R.skillMp(c,s),d:{sk:s.id},...((s.k==="phys"||s.k==="magic")&&!s.all?{kids:()=>targets("skill",s.id)}:{fn:()=>doAct("skill",s.id,0)})});
 const phys=sk.filter(s=>s.k==="phys"||s.k==="guard"),mag=sk.filter(s=>s.k==="magic"||s.k==="heal");
 const items=[{t:"Defend",d:{cmd4:"defend"},fn:()=>doAct("defend",null,0)},{t:"Attack",d:{cmd4:"attack"},kids:()=>targets("attack")}];
 if(phys.length)items.push({t:"Skill",d:{cmd4:"skill"},kids:()=>phys.map(skItem)});
 if(mag.length)items.push({t:"Spells",d:{cmd4:"spells"},kids:()=>mag.map(skItem)});
 items.push({t:"Items",d:{cmd4:"item"},kids:()=>[...new Set(c.bag)].filter(id=>R.ITEMS[id].slot==="use").map(id=>R.ITEMS[id].revive?{t:R.ITEMS[id].n+" x"+c.bag.filter(x=>x===id).length,d:{item:id},kids:()=>{const ko=live.party.map((m,j)=>m.hp<=0?{t:"Wake "+m.name,fn:()=>doAct("item",id,j),d:{revive:j}}:null).filter(Boolean);return ko.length?ko:[{t:"Nobody is knocked out",off:true}];}}:({t:R.ITEMS[id].n+" x"+c.bag.filter(x=>x===id).length,fn:()=>doAct("item",id,turnI),d:{item:id}}))},
  {t:"Run",d:{cmd4:"run"},fn:()=>doAct("run",null,0)});return slideTree(items,0);}
let rotTop=0;
// fight v4: tabs stack in turn order; the member whose turn it is is the top tab, the one who just acted goes to the bottom
function turnOrder(){const n=live.party.length;if(F&&!F.over&&live.party[turnI]&&live.party[turnI].hp>0)rotTop=turnI;rotTop=Math.min(rotTop,n-1);return [...Array(n).keys()].map(k=>(rotTop+k)%n);}
function drawParty(){const pr=$("fparty");if(!pr)return;const was=pr.dataset.top;pr.innerHTML="";const ord=turnOrder();pr.dataset.top=ord[0];if(was!==undefined&&was!==String(ord[0])){pr.classList.remove("rot");void pr.offsetWidth;pr.classList.add("rot");}ord.forEach(i=>{const c=live.party[i];const now=i===turnI&&!F.over&&c.hp>0,r=el("div","s4pr"+(now?" now":"")+(c.hp<=0?" dead":""));const mx=R.maxHp(c,hpMul());
 const nb=el("button","s4nl");nb.dataset.hero=i;nb.disabled=!now;const top=el("span","s4nlt");top.appendChild(el("span","s4arrow",now?"‹":""));{const nn=el("span","s4nn");nn.textContent=(window.CompanionDisplay&&CompanionDisplay.speakerLabel)?CompanionDisplay.speakerLabel(c,live):c.name;top.appendChild(nn);}/* t3335u: Smoke Veil hide shows on the tab */if(F.isHidden&&F.isHidden(i)){const hd=el("span","s4hid"," · hidden");hd.dataset.hidden=i;top.appendChild(hd);}nb.appendChild(top);
 const bars=el("span","s4bars");bars.appendChild(bar(c.hp,mx,"hp"));bars.appendChild(bar(c.mp,R.maxMp(c),"mp"));nb.appendChild(bars);/* t2432u: labelled HP and MP numbers for every member, under the bars */const vals=el("span","s4vals");vals.appendChild(el("span","s4hpv","HP "+c.hp+"/"+mx));vals.appendChild(el("span","s4mpv","MP "+c.mp+"/"+R.maxMp(c)));nb.appendChild(vals);nb.addEventListener("click",e=>{e.preventDefault();if(now)heroMenu(nb);});r.appendChild(nb);pr.appendChild(r);});
 const en=$("fen");if(en){en.textContent=F.m.filter(m=>m.hp>0).map(m=>m.n+monTagText(m)).join(" · ");}}
function drawMenu(){drawParty();const mn=$("fmenu");if(!mn)return;mn.innerHTML="";const fw=document.querySelector(".s4fight");if(fw)fw.classList.toggle("over",!!F.over);if(F.over){endFight();return;}const c=live.party[turnI];const whoEl=el("div","s4who",c.name+"'s turn - tap the name");whoEl.style.cursor="pointer";whoEl.addEventListener("click",e=>{e.preventDefault();const nb=document.querySelector("#fparty .s4pr.now .s4nl");if(nb)heroMenu(nb);});mn.appendChild(whoEl);requestAnimationFrame(()=>{if(F&&!F.over&&!br){const nb=document.querySelector("#fparty .s4pr.now .s4nl");if(nb)heroMenu(nb);}});}
// Presentation events use the engine's actual target indices, never names or a second RNG roll.
function motionTime(){return Math.max(performance.now(),motionEnd);}
function doAct(cmd,arg,targ,ally){closeBranch();const c=live.party[turnI],before=F.m.map(m=>m.hp),s=cmd==="skill"&&R.SKILLS[c.cls].find(x=>x.id===arg),valid=s&&R.activeOf(c).includes(arg)&&c.mp>=R.skillMp(c,s);
 const chosenTarget=F.m[targ]&&F.m[targ].hp>0?targ:F.m.findIndex(m=>m.hp>0);
 const actualSkill=cmd==="skill"?R.skillDef(c,arg):null;
 const actualValid=actualSkill&&R.activeOf(c).includes(arg)&&c.mp>=R.skillMp(c,actualSkill);
 const offensive=cmd==="attack"||(cmd==="skill"&&(!actualValid||["phys","magic","burn"].includes(actualSkill.k)));
 const text=F.act(turnI,cmd,arg,targ,ally),t0=motionTime();let animated=false;
 F.m.forEach((m,i)=>{if(m.hp<before[i]){fx.push({i,hero:turnI,t0,dur:850,k:valid?(s.k==="magic"?"magic":"skill"):"hit"});animated=true;}});
 if(offensive&&text&&chosenTarget>=0){
  const damaged=F.m.map((m,i)=>m.hp<before[i]?i:-1).filter(i=>i>=0);
  const target=damaged.length&&!damaged.includes(chosenTarget)?damaged[0]:chosenTarget;
  F.heroSteps=(F.heroSteps||[]).filter(e=>t0<e.t0+e.dur);
  F.heroSteps.push({hero:turnI,i:target,t0,dur:850});
  animated=true;
 }
 if(valid&&s.k==="heal"){fx.push({ally:true,t0,dur:850,k:"heal"});animated=true;}if(animated)motionEnd=t0+850;
 say(text);turnI++;nextAlive();if(!F.over&&turnI>=live.party.length){const hp0=live.party.map(m=>m.hp),out=F.monstersTurn(),fight=F;
  /* t3335u phase 4: fightLow = a member went down (KO) or crossed below 25% max HP in this monster turn; talk-picker.js limits it (1 per fight, ~1 in 3 fights, not on a warning round) */
  if(!F.over){let low=null;live.party.forEach((m,i)=>{if(low&&low.kind==="down")return;const mh=R.maxHp(m,hpMul());if(hp0[i]>0&&m.hp<=0)low={i,kind:"down"};else if(!low&&m.hp>0&&hp0[i]>=mh*.25&&m.hp<mh*.25)low={i,kind:"low-hp"};});
   if(low){low.warn=out.some(t=>/Defend!|Finish it|Hit it with a skill/.test(t));h6("fightLow",low);}}
  (F.motionHits||[]).forEach(e=>{const t0=motionTime();fx.push({...e,k:"enemy",t0,dur:650});motionEnd=t0+650;});
  setTimeout(()=>{if(out.length&&F===fight&&!F.over)say(out.join(". "));},450);turnI=0;nextAlive();}drawMenu();}
// t2397u: after a win (boss too) or a successful run, every knocked-out member wakes with exactly 1 HP and stays there until healed.
// Called after XP is shared, so knocked-out members get no XP. A whole-party KO is still a loss (back to the last save).
function wakeKO(){live.party.forEach(c=>{if(c.hp<=0)c.hp=1;});}
// t2442u: loading restores HP and MP exactly as saved (live = deep copy of the save). Only saves made before this marker existed
// (VER 79 and older could store a knocked-out member at exactly 0 HP) get that 0 turned into 1 HP; every other stored value is kept.
function wakeLoaded(){if(!live||!Array.isArray(live.party)||(save&&save.hpv>=1))return;live.party.forEach(c=>{if(c.hp===0)c.hp=1;});}
// t2404u: companions keep unspent stat points; remind while any are left (on joining and on level-up)
function pointsLeft(c){return Math.max(0,R.pointsEarned(c.lvl)-c.spent);}
function pointsReminder(){if(!live)return "";const w=live.party.filter(c=>pointsLeft(c)>0);if(!w.length)return "";
 return w.map(c=>c.name+" has "+pointsLeft(c)+" stat point"+(pointsLeft(c)>1?"s":"")).join(", ")+" to spend. Tap Party to spend them.";}
function endFight(){const aftermath=live.party.map(c=>({hp:c.hp,maxHp:R.maxHp(c,hpMul())}));const mn=$("fmenu"),how=F.over;closeBranch();const fe=$("fen");if(fe)fe.style.display="none";
 if(how==="win"){const rw=F.rewards((live.seed^fightNo*31)>>>0);live.gold+=rw.gold;const ups=[];live.party.forEach(c=>{if(c.hp>0){const pp0=R.picksPending(c),g=R.gainXp(c,rw.xp,hpMul());if(g.length)ups.push(c.name+" reached level "+c.lvl+"! HP and MP fully restored."+(R.picksPending(c)>pp0?" Skill pick ready!":""));}});wakeKO();
  const fZone=F.m[0].zone,dropsAll=rw.junk.concat(E.drops(fZone,(live.seed^fightNo*131)>>>0));
   if(fZone>=2&&fZone<=5){live.rarePity=live.rarePity||{"2":0,"3":0,"4":0,"5":0};const rr=E.rareRoll(fZone,(live.seed^fightNo*257)>>>0,live.rarePity[String(fZone)]||0);live.rarePity[String(fZone)]=rr.pity;if(rr.rare)dropsAll.push(rr.rare);}
   const jn=dropsAll.map(id=>{const who=addLoot(id);return {id,t:R.ITEMS[id].n+(who?"":" (no room, left behind)")};});
  mn.appendChild(el("div","s4win","Victory!"));const bossWon=F.m.some(m=>m.boss);const b=tapBtn("Continue",()=>{F=null;closeUI();if(bossWon)h6("bossWon");else h6("fightContinue",aftermath);},"s4go small");b.id="fdone";mn.appendChild(b);
  {const nt=el("div","s4note","+"+rw.xp+" XP   +"+rw.gold+" gold"+(jn.length?"   Found: ":""));/* t2476u: each found item with its icon; same text as before */jn.forEach((x,k)=>{const sp=el("span","s4loot",x.t+(k<jn.length-1?", ":""));sp.dataset.loot=x.id;withIc(sp,x.id);nt.appendChild(sp);});mn.appendChild(nt);}if(ups.length){mn.appendChild(el("div","s4note glowt",ups.join(". ")));lvlPopup(ups);}tickBuffs();ov.dataset.result="win";}
 else if(how==="lose"){ov.dataset.result="lose";setTimeout(()=>{if(F&&F.over==="lose")lossLoad();},0);}
 else{wakeKO();const b=tapBtn("Continue",()=>{F=null;closeUI();},"s4go small");b.id="fdone";mn.appendChild(el("div","s4note","You got away."));mn.appendChild(b);tickBuffs();ov.dataset.result="ran";}
 drawParty();h6("fightEnd",how);}
// ---- fight drawing t1962u: side view, original pixel sprites (art6/fight), big foes left, small party right, maze backdrops in zone colour (t1963u/t1964u) ----
const ZC=[null,[150,112,60],[92,108,62],[70,92,124],[128,52,50],[96,62,128]];
// zone palettes, same values as tex.js (tex.js itself untouched)
const ZP=[null,[[205,170,95],[235,205,130]],[[85,110,80],[120,135,100]],[[90,120,160],[130,160,200]],[[170,70,70],[205,100,90]],[[80,55,120],[115,80,155]]];
const MON_FILE={"Rat":"z1-rat","Slime":"z1-slime","Big bug":"z1-bigbug","Cave bat":"z1-bat","Giant spider":"z1-spider","Mud toad":"z1-toad","Fungus creeper":"z1-fungus",
 "Goblin":"z2-goblin","Orc":"z2-orc","Fairy":"z2-fairy","Kobold":"z2-kobold","Wild boar":"z2-boar","Pixie swarm":"z2-pixies","Hobgoblin brute":"z2-hobgoblin",
 "Centaur":"z3-centaur","Werewolf":"z3-werewolf","Skeleton":"z3-skeleton","Ghoul":"z3-ghoul","Harpy":"z3-harpy","Dire wolf":"z3-direwolf","Wraith":"z3-wraith",
 "Minotaur":"z4-minotaur","Griffin":"z4-griffin","Lizard man":"z4-lizardman","Stone gargoyle":"z4-gargoyle","Manticore":"z4-manticore","Ogre warlord":"z4-ogre","Giant scorpion":"z4-scorpion",
 "Basilisk":"z5-basilisk","Dragon":"z5-dragon","Hydra":"z5-hydra","Wyvern":"z5-wyvern","Chimera":"z5-chimera","Salamander":"z5-salamander","Shadow drake":"z5-shadowdrake","Iron Golem":"boss-golem",
 "Cave crayfish":"z1-crayfish","Glowworm":"z1-glowworm","Blind cave mole":"z1-mole","Hollow treant":"z2-treant","Giant wasp":"z2-wasp","Strangle vine":"z2-vine","Pale banshee":"z3-banshee","Grave mimic":"z3-mimic","Bone crawler":"z3-bonecrawler","Lamia":"z4-lamia","Ember hellhound":"z4-hellhound","Bronze cyclops":"z4-cyclops","Ash phoenix":"z5-ashphoenix","Gorgon":"z5-gorgon","Grave behemoth":"z5-behemoth"};/* v114: +3 new monsters per zone */
const FIGHT_ART=Object.values(MON_FILE).concat(["human-warrior","human-rogue","human-archer","human-mage","elf-warrior","elf-rogue","elf-archer","elf-mage","dwarf-warrior","dwarf-rogue","dwarf-archer","cat-warrior","cat-rogue","cat-mage"].map(x=>"p-"+x)).map(n=>"art6/fight/"+n+".png");
const SPR={};function spr(n){let im=SPR[n];if(!im){im=new Image();im.src="art6/fight/"+n+".png";SPR[n]=im;}return im.complete&&im.naturalWidth?im:null;}
// sprite key is the monster name (kind alone repeats across zones); fallback by (zone,kind)
function monKey(m){if(m.boss)return "boss-golem";return MON_FILE[m.n]||MON_FILE[(R.MONSTERS[m.zone]||[])[m.kind]]||"z1-rat";}
function artCls(cls){return cls==="knight"||cls==="berserker"?"warrior":cls;}/* WO-SA-CS-CLASS-LOCK: Knight/Berserker use the warrior fight art (BALANCE.md 1.5) */
function heroKey(c){const r=c.race==="human"||!c.race?"human":c.race,k="p-"+r+"-"+artCls(c.cls);return FIGHT_ART.includes("art6/fight/"+k+".png")?k:"p-human-"+artCls(c.cls);}
// ---- vc14: real-world heights and one camera scale shared by everyone in an encounter ----
const FOE_FEET={
 "Rat":3,"Slime":2.8,"Big bug":3.2,"Cave bat":2.8,"Giant spider":3.8,"Mud toad":3.8,"Fungus creeper":5.5,
 "Cave crayfish":2.6,"Glowworm":3.2,"Blind cave mole":3.4,
 "Goblin":4.2,"Orc":6.5,"Fairy":2.5,"Kobold":3.8,"Wild boar":4,"Pixie swarm":2.8,"Hobgoblin brute":7.2,
 "Hollow treant":10,"Giant wasp":3.2,"Strangle vine":6.2,
 "Centaur":7.8,"Werewolf":7.2,"Skeleton":5.8,"Ghoul":5.3,"Harpy":5.6,"Dire wolf":4.5,"Wraith":6,
 "Pale banshee":5.8,"Grave mimic":3.8,"Bone crawler":2.8,
 "Minotaur":8.1,"Griffin":8.4,"Lizard man":6.3,"Stone gargoyle":8.1,"Manticore":8,"Ogre warlord":9.6,
 "Giant scorpion":5,"Lamia":7,"Ember hellhound":4.8,"Bronze cyclops":10,
 "Basilisk":6.2,"Dragon":12,"Hydra":11,"Wyvern":10.5,"Chimera":8.4,"Salamander":3.8,"Shadow drake":11.5,
 "Ash phoenix":8.5,"Gorgon":6.8,"Grave behemoth":12.5,"Iron Golem":22.5
};
const VISIBLE_ART=new WeakMap();
function visibleArt(im){
 if(!im)return {l:0,t:0,r:1,b:1};
 const hit=VISIBLE_ART.get(im);if(hit)return hit;
 let v={l:0,t:0,r:1,b:1};
 try{
  const w=im.naturalWidth||im.width,h=im.naturalHeight||im.height;
  const cv=document.createElement("canvas");cv.width=w;cv.height=h;
  const c=cv.getContext("2d",{willReadFrequently:true});c.drawImage(im,0,0);
  const d=c.getImageData(0,0,w,h).data;let l=w,t=h,r=-1,b=-1;
  for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(d[(y*w+x)*4+3]>40){if(x<l)l=x;if(x>r)r=x;if(y<t)t=y;if(y>b)b=y;}
  if(r>=l&&b>=t)v={l:l/w,t:t/h,r:(r+1)/w,b:(b+1)/h};
 }catch(e){}
 VISIBLE_ART.set(im,v);return v;
}
function visibleAspect(im,fallback=.8){
 if(!im)return fallback;
 const v=visibleArt(im),w=im.naturalWidth||im.width,h=im.naturalHeight||im.height;
 return (w*(v.r-v.l))/(h*(v.b-v.t));
}
function foeFeet(m){
 if(m.boss)return FOE_FEET["Iron Golem"];
 if(FOE_FEET[m.n])return FOE_FEET[m.n];
 const k=monKey(m),n=Object.keys(MON_FILE).find(n=>MON_FILE[n]===k);
 return FOE_FEET[n]||6;
}
function cameraHeroFeet(c){
 if(!c)return 6;
 const party=live&&live.party||[];
 if(c===party[0]||(!c.companion&&party[0]&&c.name===party[0].name&&c.race===party[0].race&&c.cls===party[0].cls)){
  const pc=playerChar();
  if(pc==="mira")return 5.4;
  if(pc==="sorrel")return 5.7;
  if(pc==="brunn")return 4.4;
  if(pc==="hero"&&(!c.race||c.race==="human"))return 6;
 }
 if(c.companion&&window.CompanionDisplay){
  const shown=window.CompanionDisplay.displayName?window.CompanionDisplay.displayName(c):null;
  if(shown==="Alden")return 6;
 }
 if(c.companion&&c.role==="quirky")return 5.4;
 if(c.companion&&c.role==="scholar")return 5.7;
 if(c.companion&&c.role==="angry")return 4.4;
 if(c.race==="dwarf")return 4.4;
 if(c.race==="cat")return 5.4;
 if(c.race==="elf")return 5.7;
 return 6;
}
// vc15: every party member shares one base height; only formation depth changes their size.
const PARTY_BASE_FEET=6;
function heroFeet(c){return PARTY_BASE_FEET;}
function partyDepth(i,n){return n<=1?1:.86+.18*i/(n-1);}
function fightUnit(W){return fcv&&fcv.clientWidth?W/fcv.clientWidth:Math.max(1,W/390);}
function fitBox(im,bw,bh){if(!im)return[bw*.8,bh*.8];const k=Math.min(bw/im.naturalWidth,bh/im.naturalHeight);return[im.naturalWidth*k,im.naturalHeight*k];}

let combatLayoutCache=null;
function combatLayout(W,H){
 const party=live&&live.party||[],mons=F&&F.m||[];
 const mi=mons.map(m=>spr(monKey(m))),hi=party.map(c=>heroArt(c));
 const d=fightUnit(W);
 // Preserve the vc14 encounter camera and monster placement.
 const feetH=party.map(cameraHeroFeet),feetM=mons.map(foeFeet);
 const sig=[W,H,d,feetH.join(","),feetM.join(","),mons.map(m=>m.n).join(",")].join("|");
 const old=combatLayoutCache;
 if(old&&old.F===F&&old.sig===sig&&old.mi.length===mi.length&&old.hi.length===hi.length&&old.mi.every((v,i)=>v===mi[i])&&old.hi.every((v,i)=>v===hi[i]))return old;
 const boss=mons.some(m=>m.boss),tallest=Math.max(0,...feetM);
 const view=boss||tallest>10?"wide":tallest>6?"medium":"close";
 // CSS pixels per foot on a 390 px wide portrait screen.
 const base=view==="close"?18:view==="medium"?15.7:14.3;
 const screenScale=Math.min(W/390,H/844);
 let desired=base*screenScale;
 const u=Math.max(.75*d,Math.min(d*1.25,screenScale));
 const margin=10*u,bottom=H-14*u,labelH=25*u,gap=10*u;
 const ma=mi.map(im=>visibleAspect(im,1)),ha=hi.map(im=>visibleAspect(im,.8));
 const fs=Math.round(10.5*u);
 const labelWidths=mons.map(m=>Math.max(38*u,String(m.n||"").length*fs*.53));

 function partyFixed(p){
  const out=[];let y=bottom;
  const spacing=Math.max(20*u,Math.min(30*u,p*1.45));
  for(let i=party.length-1;i>=0;i--){
   const h=feetH[i]*p,w=h*ha[i];
   const inset=i%2===0?(boss?4:16)*u:0;
   out[i]={x:W-margin-inset-w/2,y,w,h};
   y-=h+spacing;
  }
  return out;
 }
 const n=mons.length;
 const candidates=[];
 if(boss)candidates.push(mons.map((_,i)=>[i]));
 else if(n<=1)candidates.push(n?[[0]]:[]);
 else{
  const ids=mons.map((_,i)=>i);
  // Pair monsters when possible so the whole encounter stands lower on the floor.
  if(n===3)candidates.push([[0,1],[2]],[[0],[1,2]],[[0,2],[1]]);
  candidates.push(ids.map(i=>[i]));
  if(n===2)candidates.push([[0,1]]);
  if(n>=4){
   const rows=[];for(let i=0;i<n;i+=2)rows.push(ids.slice(i,i+2));
   candidates.unshift(rows);
   if(n===4)candidates.push([[0],[1,2],[3]],[[0,1],[2],[3]],[[0],[1],[2,3]]);
  }
 }
 const top=H*.365;
 function measure(rows,p){
  const heroes=partyFixed(p);
  const right=heroes.length?Math.min(...heroes.map(h=>h.x-h.w/2))-12*u:W-margin;
  const left=margin,available=right-left;
  let ok=heroes.every(h=>h.y-h.h-17*u>=H*.31&&h.x-h.w/2>=margin);
  let total=0;
  const rowData=rows.map(row=>{
   const widths=row.map(i=>row.length>1?Math.max(feetM[i]*p*ma[i],labelWidths[i]):feetM[i]*p*ma[i]);
   const width=widths.reduce((a,b)=>a+b,0)+Math.max(0,row.length-1)*gap;
   const height=Math.max(...row.map(i=>feetM[i]*p));
   if(width>available+.01)ok=false;
   total+=height+labelH;
   return {row,widths,width,height};
  });
  total+=Math.max(0,rows.length-1)*gap;
  if(total>bottom-top+.01)ok=false;
  return {ok,heroes,right,left,available,rowData,total};
 }
 let best=null;
 for(const rows of candidates){
  let p=desired;
  if(!measure(rows,p).ok){
   let lo=.1,hiP=desired;
   for(let k=0;k<22;k++){const mid=(lo+hiP)/2;if(measure(rows,mid).ok)lo=mid;else hiP=mid;}
   p=lo;
  }
  if(!best||p>best.p+.001)best={rows,p};
  if(p>=desired-.001)break;
 }
 if(!best)best={rows:[],p:desired};
 const p=best.p,L=measure(best.rows,p),out=[];
 const free=Math.max(0,bottom-top-L.total);
 // Spread rows gently and anchor the formation toward the lower floor.
 const between=best.rows.length>1?Math.min(free/(best.rows.length-1), (view==="close"?42:34)*u):0;
 const used=L.total+between*Math.max(0,best.rows.length-1);
 let cursor=bottom-used;
 if(boss)cursor=Math.max(top,Math.min(cursor,H*.88-(L.rowData[0]?L.rowData[0].height+labelH:0)));
 if(!boss&&best.rows.length===1)cursor=Math.max(top,H*.82-(L.rowData[0]?L.rowData[0].height+labelH:0));
 L.rowData.forEach((rd,ri)=>{
  const feet=cursor+labelH+rd.height;
  if(rd.row.length===1){
   const i=rd.row[0],h=feetM[i]*p,w=h*ma[i];
   let x;
   if(boss)x=L.left+w/2;
   else{
    const fraction=L.rowData.length===1?.50:(ri%2===0?.32:.64);
    x=L.left+w/2+Math.max(0,L.available-w)*fraction;
   }
   const halfLabel=Math.min(L.available,Math.max(w,labelWidths[i]))/2;
   x=Math.max(L.left+halfLabel,Math.min(L.right-halfLabel,x));
   out[i]={x,y:feet,w,h};
  }else{
   const spare=Math.max(0,L.available-rd.width);
   let x=L.left+spare/2;
   rd.row.forEach((i,j)=>{
    const h=feetM[i]*p,w=h*ma[i],slot=rd.widths[j];
    out[i]={x:x+slot/2,y:feet,w,h};x+=slot+gap;
   });
  }
  cursor=feet+gap+between;
 });
 // Equal base heights with a smooth back-to-front depth gradient.
 const heroes=[];
 let spacing=Math.max(18*u,Math.min(25*u,p*1.3));
 const depths=party.map((c,i)=>partyDepth(i,party.length));
 const sum=depths.reduce((a,v)=>a+v,0)*PARTY_BASE_FEET*p;
 const room=bottom-(H*.31+17*u);
 let fit=1;
 if(party.length){
  const gaps=spacing*Math.max(0,party.length-1);
  if(sum+gaps>room){
   spacing=Math.max(14*u,(room-sum)/Math.max(1,party.length-1));
   if(sum+spacing*Math.max(0,party.length-1)>room)fit=Math.max(.1,(room-spacing*Math.max(0,party.length-1))/sum);
  }
 }
 // Keep the party column to the right of the monsters without changing the encounter camera.
 const monsterRight=out.length?Math.max(...out.map(m=>m.x+m.w/2)):margin;
 const rightEdge=W-margin;
 party.forEach((c,i)=>{
  const h=PARTY_BASE_FEET*p*depths[i],w=h*ha[i];
  const available=rightEdge-monsterRight-6*u;
  if(out.length&&available>0&&w>available)fit=Math.min(fit,available/w);
 });
 let hy=bottom;
 for(let i=party.length-1;i>=0;i--){
  const h=PARTY_BASE_FEET*p*depths[i]*fit,w=h*ha[i];
  // The rear of the column recedes very slightly; all members remain inside the right edge.
  const inset=party.length>1?(party.length-1-i)/(party.length-1)*3*u:0;
  const safeInset=Math.max(0,Math.min(inset,rightEdge-w-(monsterRight+6*u)));
  heroes[i]={x:rightEdge-safeInset-w/2,y:hy,w,h,depth:depths[i]};
  hy-=h+spacing;
 }
 combatLayoutCache={F,sig,mi,hi,p,view,tallest,mons:out,heroes,u,fs,left:L.left,right:L.right};
 return combatLayoutCache;
}
function monRect(i,W,H){return combatLayout(W,H).mons[i];}
function heroH(W,H){return combatLayout(W,H).p*6;}
function hpos(i,W,H){const r=combatLayout(W,H).heroes[i];return r?[r.x,r.y]:[W*.85,H*.8];}
function mpos(i,W,H){const r=monRect(i,W,H);return[r.x,r.y-r.h*0.5];}
function scl(W,H){return Math.min(W/8.5,H/3.4);}
// t1996u: contact shadow under the sprite's real lowest pixels (cached per image), flattened on the floor
const FOOT=new WeakMap();
function footOf(im){if(FOOT.has(im))return FOOT.get(im);let f={c:.5,s:.84,b:1};try{const w=im.naturalWidth,h=im.naturalHeight,cv=document.createElement("canvas");cv.width=w;cv.height=h;const c=cv.getContext("2d");c.drawImage(im,0,0);const d=c.getImageData(0,0,w,h).data;let bot=-1;for(let y=h-1;y>=0&&bot<0;y--)for(let x=0;x<w;x++)if(d[(y*w+x)*4+3]>40){bot=y;break;}
 if(bot>=0){const top=Math.max(0,bot-Math.max(2,Math.round(h*.12)));let l=w,r=-1;for(let y=top;y<=bot;y++)for(let x=0;x<w;x++)if(d[(y*w+x)*4+3]>40){if(x<l)l=x;if(x>r)r=x;}f={c:(l+r+1)/2/w,s:Math.max(.3,(r-l+1)/w),b:(bot+1)/h};}}catch(e){}FOOT.set(im,f);return f;}
function drawSprite(g,im,x,y,w,h,flash,sy){g.save();/* v114 new monsters: 512 px RGBA sprites are high-detail art, so smooth them when scaled (high-DPI canvas); 98 px pixel-art foes, boss and heroes keep nearest-neighbour */const hd=Math.max(im.naturalWidth||im.width||0,im.naturalHeight||im.height||0)>=256;g.imageSmoothingEnabled=hd;if(hd)g.imageSmoothingQuality="high";g.fillStyle="rgba(0,0,0,.42)";g.beginPath();
 if(sy==null)g.ellipse(x,y-h*0.02,w*0.42,Math.max(3,h*0.05),0,0,7);else{const f=footOf(im),gy=sy;g.ellipse(x-w/2+w*f.c,gy-h*(1-f.b)-1,w*f.s*0.55+2,Math.max(2,w*f.s*0.09),0,0,7);}g.fill();
 g.drawImage(im,Math.round(x-w/2),Math.round(y-h),Math.round(w),Math.round(h));if(flash){g.globalCompositeOperation="lighter";g.globalAlpha=0.5;g.drawImage(im,Math.round(x-w/2),Math.round(y-h),Math.round(w),Math.round(h));}g.restore();}
// Draw the original sprite using its visible bounds, keeping the feet on the floor.
function drawCombatSprite(g,im,x,y,w,h,flash){
 const v=visibleArt(im),iw=im.naturalWidth||im.width,ih=im.naturalHeight||im.height;
 g.save();
 const hd=Math.max(iw,ih)>=256;g.imageSmoothingEnabled=hd;if(hd)g.imageSmoothingQuality="high";
 const f=footOf(im),fx0=x-w/2+w*(f.c-v.l)/(v.r-v.l);
 g.fillStyle="rgba(0,0,0,.42)";g.beginPath();
 g.ellipse(fx0,y-1,Math.max(3,w*f.s/(v.r-v.l)*.55),Math.max(2,Math.min(w*.12,h*.10)),0,0,Math.PI*2);g.fill();
 const sx=v.l*iw,sy=v.t*ih,sw=(v.r-v.l)*iw,sh=(v.b-v.t)*ih;
 const dx=Math.round(x-w/2),dy=Math.round(y-h),dw=Math.round(w),dh=Math.round(h);
 g.drawImage(im,sx,sy,sw,sh,dx,dy,dw,dh);
 if(flash){g.globalCompositeOperation="lighter";g.globalAlpha=.5;g.drawImage(im,sx,sy,sw,sh,dx,dy,dw,dh);}
 g.restore();
}
// All offsets are temporary transforms around the approved, unchanged rest rectangles.
function activeMotion(i,t){return fx.find(e=>e.i===i&&t>=e.t0&&t<e.t0+e.dur);}
function monPose(i,W,H,t){const r=monRect(i,W,H),e=activeMotion(i,t),p=e?(t-e.t0)/e.dur:0,a=Math.sin(p*Math.PI);let dx=0,dy=0,rot=0,sx=1,sy=1;
 if(e){if(e.k==="enemy"){const [hx,hy]=hpos(e.hero,W,H),reach=Math.sin(Math.min(1,Math.max(0,(p-.15)/.55))*Math.PI);
   dx=(hx-r.x-r.w*.32)*reach*(F.m[i].boss?.32:1);dy=(hy-r.y)*reach;rot=-.09*Math.sin(p*6.283);}
  else if(e.k==="magic"){dy=-r.h*.12*a;rot=Math.sin(p*18)*.045*a;sx=1-.06*a;sy=1+.06*a;}
  else if(e.k==="skill"){dy=r.h*.035*a;sx=1+.14*a;sy=1-.13*a;rot=Math.sin(p*12)*.05*a;}
  else{dx=F.m[i].boss?0:-r.w*.10*a;rot=F.m[i].boss?-.025*a:-.12*a;}}
 else if(!F.over){dx=Math.sin(t/630+i*1.7)*Math.min(3,W*.004);sy=1+Math.sin(t/490+i)*.012;}
 return {r,e,p,dx,dy,rot,sx,sy};}
function drawMon(g,m,i,W,H,t,flash){const q=monPose(i,W,H,t),{r,dx,dy,rot,sx,sy}=q,im=spr(monKey(m)),bob=Math.round(Math.sin(t/(m.boss?650:420)+i)*Math.max(1,r.h*0.012));if(!im)return r;
 g.save();g.translate(r.x+dx,r.y+dy);g.rotate(rot);g.scale(sx,sy);g.translate(-r.x,-r.y);
 drawCombatSprite(g,im,r.x,r.y+bob,r.w,r.h,flash);
 if(m.boss){g.save();g.globalCompositeOperation="lighter";const p=0.5+0.5*Math.sin(t/300),cx=r.x+r.w*0.0,cy=r.y-r.h*0.72,rg=g.createRadialGradient(cx,cy,1,cx,cy,r.w*0.22);rg.addColorStop(0,"rgba(190,120,255,"+(0.35*p+0.15)+")");rg.addColorStop(1,"rgba(120,60,255,0)");g.fillStyle=rg;g.fillRect(cx-r.w*.3,cy-r.w*.3,r.w*.6,r.w*.6);g.restore();}g.restore();return r;}
// vc15: offensive actions step toward the chosen monster, grow slightly, and return.
function combatHit(a,b,pad=0){
 const ox=Math.min(a.x+a.w/2,b.x+b.w/2)-Math.max(a.x-a.w/2,b.x-b.w/2);
 const oy=Math.min(a.y,b.y)-Math.max(a.y-a.h,b.y-b.h);
 return ox+pad>0&&oy+pad>0;
}
function combatDistance(a,b){
 const dx=Math.max(0,Math.max(a.x-a.w/2,b.x-b.w/2)-Math.min(a.x+a.w/2,b.x+b.w/2));
 const dy=Math.max(0,Math.max(a.y-a.h,b.y-b.h)-Math.min(a.y,b.y));
 return Math.hypot(dx,dy);
}
function attackPlan(e,i,W,H){
 const L=combatLayout(W,H);
 if(e.plan&&e.plan.L===L)return e.plan;
 const home=L.heroes[i],target=L.mons[e.i],u=L.u;
 if(!home||!target)return null;
 const grow=1.12+Math.max(0,1.04-(home.depth||1))*.25;
 const obstacles=[];
 L.mons.forEach((m,j)=>{
  if(F.m[j].hp<=0&&j!==e.i)return;
  obstacles.push(m);
  const tw=Math.max(34*u,Math.min(m.w*.8,W*.3),String(F.m[j].n||"").length*L.fs*.53);
  obstacles.push({x:m.x,y:m.y-m.h-4*u,w:tw,h:22*u});
 });
 L.heroes.forEach((h,j)=>{if(j!==i)obstacles.push(h);});
 const pose=(x,y,k)=>({x,y,w:home.w*(1+(grow-1)*k),h:home.h*(1+(grow-1)*k)});
 const inside=q=>q.x-q.w/2>=4*u&&q.x+q.w/2<=W-4*u&&q.y-q.h>=H*.30&&q.y<=H-5*u;
 const clear=(q,pad=2*u)=>inside(q)&&!obstacles.some(o=>combatHit(o,q,pad));
 const endH=home.h*grow,endW=home.w*grow;
 const candidates=[];
 const add=(x,y)=>{
  const q=pose(x,y,1);
  if(!clear(q,3*u))return;
  const moved=Math.hypot(x-home.x,y-home.y);
  if(moved<Math.min(28*u,home.h*.3))return;
  const before=combatDistance(home,target),after=combatDistance(q,target);
  const centerBefore=Math.hypot(home.x-target.x,(home.y-home.h/2)-(target.y-target.h/2));
  const centerAfter=Math.hypot(x-target.x,(y-endH/2)-(target.y-target.h/2));
  if(centerAfter>=centerBefore-8*u)return;
  const leftSide=x<target.x?35*u:0;
  const score=after*2.2+Math.abs(y-target.y)*.22+centerAfter*.12+moved*.06+leftSide+Math.max(0,after-before);
  candidates.push({x,y,score});
 };
 const gap=8*u;
 for(const dy of [0,-.15,.15,-.3,.3,-.5,.5]){
  add(target.x+target.w/2+gap+endW/2,target.y+dy*endH);
 }
 for(let y=H*.30+endH;y<=H-5*u;y+=12*u)
  for(let x=4*u+endW/2;x<=W-4*u-endW/2;x+=12*u)add(x,y);
 candidates.sort((a,b)=>a.score-b.score);

 function sample(points,k){
  if(k<=0)return pose(home.x,home.y,0);
  if(k>=1){const p=points[points.length-1];return pose(p.x,p.y,1);}
  let total=0;const lens=[];
  for(let j=1;j<points.length;j++){const l=Math.hypot(points[j].x-points[j-1].x,points[j].y-points[j-1].y);lens.push(l);total+=l;}
  let at=k*total;
  for(let j=0;j<lens.length;j++){
   if(at<=lens[j]||j===lens.length-1){
    const f=lens[j]?Math.min(1,at/lens[j]):1;
    return pose(points[j].x+(points[j+1].x-points[j].x)*f,points[j].y+(points[j+1].y-points[j].y)*f,k);
   }
   at-=lens[j];
  }
  return pose(home.x,home.y,0);
 }
 function routeClear(points){
  for(let n=1;n<=24;n++)if(!clear(sample(points,n/24),0))return false;
  return true;
 }
 let chosen=null;
 const partyLeft=Math.min(...L.heroes.map(h=>h.x-h.w/2));
 for(const c of candidates.slice(0,45)){
  const start={x:home.x,y:home.y},end={x:c.x,y:c.y};
  const routes=[[start,end],
   [start,{x:c.x,y:home.y},end],
   [start,{x:partyLeft-endW/2-6*u,y:home.y},{x:partyLeft-endW/2-6*u,y:c.y},end],
   [start,{x:home.x,y:c.y},end]];
  for(const r of routes){if(routeClear(r)){chosen=r;break;}}
  if(chosen)break;
 }
 if(!chosen&&candidates.length){
  // Crowded encounters: use the best free destination and a direct route.
  chosen=[{x:home.x,y:home.y},{x:candidates[0].x,y:candidates[0].y}];
 }
 if(!chosen){
  const x=Math.max(endW/2+4*u,home.x-Math.min(45*u,Math.max(0,home.x-(target.x+target.w/2+endW/2+gap))));
  chosen=[{x:home.x,y:home.y},{x,y:home.y}];
 }
 e.plan={L,points:chosen,sample:k=>sample(chosen,k)};
 return e.plan;
}
function heroAttackPose(i,W,H,t){
 if(!F||!F.heroSteps)return null;
 const e=F.heroSteps.find(e=>e.hero===i&&t>=e.t0&&t<e.t0+e.dur);
 if(!e)return null;
 const plan=attackPlan(e,i,W,H);if(!plan)return null;
 const p=(t-e.t0)/e.dur;
 const ease=v=>{v=Math.max(0,Math.min(1,v));return v*v*(3-2*v);};
 const k=p<.32?ease(p/.32):p<=.62?1:1-ease((p-.62)/.38);
 return Object.assign(plan.sample(k),{k,target:e.i});
}
function drawHero(g,c,x,y,hh,t,act,i,combat=false){const im=heroArt(c),dead=c.hp<=0,hit=fx.find(e=>e.k==="enemy"&&e.hero===i&&t>=e.t0&&t<e.t0+e.dur),p=hit?(t-hit.t0)/hit.dur:0,impact=hit&&p>.38&&p<.8;
 const action=fx.find(e=>e.hero===i&&e.k!=="enemy"&&t>=e.t0&&t<e.t0+e.dur);g.save();if(dead&&!hit){g.globalAlpha=0.5;g.translate(x,y);g.rotate(-1.35);g.translate(-x,-y);}
 const lunge=action?-hh*.3*Math.sin((t-action.t0)/action.dur*Math.PI):act?-hh*(combat?.04:.18):0;
 if(!dead&&F&&!F.over){x+=Math.sin(t/570+(i||0))*hh*.025;y+=Math.sin(t/430+(i||0))*hh*.018;}if(impact)x+=hh*.13*Math.sin(p*25);
 if(im){if(combat){
  const W=fcv.width,H=fcv.height,step=!dead?heroAttackPose(i,W,H,t):null;
  if(step){
   const home=combatLayout(W,H).heroes[i],fade=1-step.k;
   drawCombatSprite(g,im,step.x+(x+lunge-home.x)*fade,step.y+(y-home.y)*fade,step.w,step.h,impact);
  }else drawCombatSprite(g,im,x+lunge,y,hh*visibleAspect(im),hh,impact);
 }else{const w=hh*im.naturalWidth/im.naturalHeight;drawSprite(g,im,x+lunge,y,w,hh,impact);}}g.restore();}
// Different silhouettes and contact marks: single slash, crushing double arc, orbiting spell rings.
function motionMarks(g,e,W,H,t){const p=(t-e.t0)/e.dur;if(p<0||p>1)return;const r=monRect(e.i,W,H),s=scl(W,H);g.save();g.globalAlpha=Math.sin(p*Math.PI);g.lineWidth=Math.max(2,s*.045);
 if(e.k==="enemy"){const [x,y]=hpos(e.hero,W,H),q=monPose(e.i,W,H,t),sx=r.x+q.dx+r.w*.28,sy=r.y+q.dy-r.h*.45;
  if(p>.25&&p<.8){g.strokeStyle=e.pulse?"#bf9aff":"#ffe3a1";g.beginPath();g.moveTo(sx,sy);g.quadraticCurveTo((sx+x)/2,y-s*.45,x,y-(combatLayout(W,H).heroes[e.hero]?.h||heroH(W,H))*.5);g.stroke();
   g.beginPath();g.arc(x,y-(combatLayout(W,H).heroes[e.hero]?.h||heroH(W,H))*.5,s*.16,0,7);g.stroke();}}
 else{const x=r.x,y=r.y-r.h*.5;
  if(e.k==="magic"){g.strokeStyle="#bda0ff";for(let k=0;k<3;k++){g.beginPath();g.ellipse(x,y+(k-1)*r.h*.23,r.w*(.35+.12*Math.sin(p*9+k)),r.h*.1,p*3+k,0,7);g.stroke();}if(p>.4)burst(g,x,y,s*.65,(p-.4)/.6,"magic");}
  else if(e.k==="skill"){g.strokeStyle="#6ff5e0";for(let k=0;k<2;k++){g.beginPath();g.arc(x,y,r.w*(.3+k*.15),p*9+k, p*9+k+Math.PI*1.35);g.stroke();}g.beginPath();g.moveTo(x-r.w*.35,y-r.h*.35);g.lineTo(x,y+r.h*.2);g.lineTo(x+r.w*.35,y-r.h*.35);g.stroke();}
  else{g.strokeStyle="#fff0c5";g.beginPath();g.moveTo(x-r.w*.4,y-r.h*.35);g.lineTo(x+r.w*.4,y+r.h*.3);g.stroke();}}
 g.restore();}
function burst(g,x,y,s,p,k){const n=18;g.save();g.globalCompositeOperation="lighter";const r=s*(0.3+p*1.1);
 const rg=g.createRadialGradient(x,y,1,x,y,r);const c1=k==="heal"?"120,230,255":"170,110,255",c2=k==="heal"?"60,140,255":"70,120,255";rg.addColorStop(0,"rgba(255,255,255,"+(1-p)+")");rg.addColorStop(0.35,"rgba("+c1+","+(0.9*(1-p))+")");rg.addColorStop(1,"rgba("+c2+",0)");g.fillStyle=rg;g.beginPath();g.arc(x,y,r,0,7);g.fill();
 for(let i=0;i<n;i++){const a=i/n*6.283+p*2,d=r*(0.4+0.6*p),q=Math.max(2,Math.round(s*0.05*(1-p)+2));g.fillStyle="rgba("+(i%2?c1:c2)+","+(1-p)+")";g.fillRect(Math.round(x+Math.cos(a)*d),Math.round(y+Math.sin(a)*d),q,q);}
 g.strokeStyle="rgba("+c1+","+(1-p)+")";g.lineWidth=s*0.03;g.beginPath();g.arc(x,y,r*0.7,0,7);g.stroke();g.restore();}
// ---- maze backdrops: 6 maze spots per zone (hall, left turn, right turn, pillared room, crossroads, dead-end alcove), painted low-res for a pixel finish ----
const BGC=new Map();
function bgPaint(W,H,z,v){const PX=3,w=Math.ceil(W/PX),h=Math.ceil(H/PX),cv=document.createElement("canvas");cv.width=w;cv.height=h;const g=cv.getContext("2d"),P=ZP[z]||ZP[1],r=R.rng((z*7919+v*104729+11)>>>0);
 const col=(k,j)=>{const a=P[0],b=P[1];return "rgb("+((a[0]+(b[0]-a[0])*j)*k|0)+","+((a[1]+(b[1]-a[1])*j)*k|0)+","+((a[2]+(b[2]-a[2])*j)*k|0)+")";};
 const fy=Math.round(h*(v===5?0.56:0.6));g.fillStyle=col(0.12,0);g.fillRect(0,0,w,h);
 const wall=(x0,x1,y0,y1,k)=>{const bh=Math.max(4,Math.round(h/22));for(let y=y0,row=0;y<y1;y+=bh,row++){for(let x=x0-((row%2)*bh);x<x1;){const bw=Math.round(bh*(1.6+r()*1.2)),l=k*(0.75+r()*0.35);
   g.fillStyle=col(0.42*l,r());g.fillRect(x+1,y+1,bw-1,bh-1);g.fillStyle=col(0.6*l,1);g.fillRect(x+1,y+1,bw-1,1);g.fillStyle=col(0.2*l,0);g.fillRect(x+1,y+bh-1,bw-1,1);if(r()<0.08){g.fillStyle=col(0.15,0);g.fillRect(x+2+(r()*bw|0),y+2,1,bh-3);}x+=bw;}}
  g.fillStyle=col(0.08,0);g.fillRect(x0,y1-1,x1-x0,1);};
 const hole=(cx,hw,top,glow)=>{g.fillStyle="#050309";g.beginPath();g.moveTo(cx-hw,fy);g.lineTo(cx-hw,top+hw);g.arc(cx,top+hw,hw,Math.PI,0);g.lineTo(cx+hw,fy);g.closePath();g.fill();
  if(glow){const ag=g.createRadialGradient(cx,fy,1,cx,fy,hw*1.6);ag.addColorStop(0,col(0.5,1).replace("rgb","rgba").replace(")",",.45)"));ag.addColorStop(1,"rgba(0,0,0,0)");g.fillStyle=ag;g.fill();}
  g.strokeStyle=col(0.28,0);g.lineWidth=2;g.stroke();};
 const pillar=(x,pw,top,bot,k)=>{for(let i=0;i<pw;i++){const j=i/pw;g.fillStyle=col(k*(0.25+0.55*Math.sin(j*Math.PI)),0.6);g.fillRect(x-pw/2+i,top,1,bot-top);}g.fillStyle=col(0.12,0);g.fillRect(x-pw/2-1,top,pw+2,2);g.fillRect(x-pw/2-1,bot-2,pw+2,2);
  for(let y=top+pw;y<bot-2;y+=Math.max(4,pw)){g.fillStyle=col(0.14,0);g.fillRect(x-pw/2,y,pw,1);}};
 wall(0,w,0,fy,1);
 if(v===0){hole(w*0.5,w*0.12,h*0.17,true);pillar(w*0.28,Math.max(4,w*0.04),0,fy,1);pillar(w*0.72,Math.max(4,w*0.04),0,fy,1);}
 if(v===1||v===2){const L=v===1,ex=L?0:w,ix=L?w*0.32:w*0.68;g.fillStyle="#050309";g.beginPath();g.moveTo(ex,0);g.lineTo(ix,h*0.12);g.lineTo(ix,fy);g.lineTo(ex,h);g.closePath();g.fill();
  for(let k=0;k<7;k++){const f=k/7,x=ex+(ix-ex)*f;g.fillStyle=col(0.18+0.3*f,0.5);g.fillRect(Math.min(x,ix)|0,(h*0.12*f)|0,Math.max(1,Math.abs(ix-ex)/7)|0,(fy+(h-fy)*(1-f)-h*0.12*f)|0);}
  const gx=ex+(ix-ex)*0.55,gg=g.createRadialGradient(gx,fy*0.9,1,gx,fy*0.9,w*0.25);gg.addColorStop(0,col(0.6,1).replace("rgb","rgba").replace(")",",.3)"));gg.addColorStop(1,"rgba(0,0,0,0)");g.fillStyle=gg;g.fillRect(0,0,w,h);
  pillar(ix,Math.max(5,w*0.05),0,fy,1.1);pillar(L?w*0.8:w*0.2,Math.max(4,w*0.04),0,fy,0.9);}
 if(v===3){[0.14,0.38,0.62,0.86].forEach((p,i)=>pillar(w*p,Math.max(6,w*0.07),0,fy,1.15));g.fillStyle=col(0.2,0);g.fillRect(0,(h*0.08)|0,w,2);}
 if(v===4){hole(w*0.3,w*0.09,h*0.24,true);hole(w*0.7,w*0.09,h*0.24,true);pillar(w*0.5,Math.max(5,w*0.05),0,fy,1);}
 if(v===5){g.fillStyle=col(0.16,0);g.fillRect(w*0.36,h*0.2,w*0.28,fy-h*0.2);wall(w*0.38,w*0.62,h*0.22,fy,0.7);
  for(let k=0;k<14;k++){g.fillStyle=col(0.3+r()*0.3,r());const s=2+(r()*4|0);g.fillRect((w*0.3+r()*w*0.4)|0,fy-s,s+2,s);}
  for(let k=0;k<5;k++){g.fillStyle=col(0.9,1);g.fillRect((w*0.4+r()*w*0.2)|0,(h*0.3+r()*h*0.2)|0,1,2+(r()*3|0));}}
 // flagstone floor, perspective, zone tinted
 for(let y=fy;y<h;y++){const f=(y-fy)/(h-fy);g.fillStyle=col(0.2+0.12*f,0.3);g.fillRect(0,y,w,1);}
 g.fillStyle=col(0.1,0);const vx=v===1?w*0.3:v===2?w*0.7:w*0.5;for(let x=-w;x<w*2;x+=w/7){for(let y=fy;y<h;y++){const f=(y-fy)/(h-fy);g.fillRect((vx+(x-vx)*(0.35+0.65*f))|0,y,1,1);}}
 for(let k=1;k<7;k++){const y=(fy+(h-fy)*(k*k/49))|0;g.fillRect(0,y,w,1);}
 for(let k=0;k<40;k++){g.fillStyle=col(0.32+r()*0.15,r());g.fillRect(r()*w|0,(fy+r()*(h-fy))|0,1+(r()*2|0),1);}
 g.fillStyle=col(0.06,0);g.fillRect(0,fy,w,2);
 [0.03,0.97].forEach(p=>pillar(w*p,Math.max(6,w*0.07),0,h,1.2));
 [0.2,0.8].forEach(p=>{const x=w*p|0,y=h*0.36|0;g.fillStyle="#1a1018";g.fillRect(x-1,y,3,h*0.1|0);g.fillStyle="#3a2a20";g.fillRect(x-3,y,7,2);});
 const vg=g.createRadialGradient(w/2,h*0.5,Math.min(w,h)*0.3,w/2,h*0.5,Math.max(w,h)*0.75);vg.addColorStop(0,"rgba(0,0,0,0)");vg.addColorStop(1,"rgba(0,0,0,.6)");g.fillStyle=vg;g.fillRect(0,0,w,h);
 const out=document.createElement("canvas");out.width=W;out.height=H;const o=out.getContext("2d");o.imageSmoothingEnabled=false;o.drawImage(cv,0,0,w*PX,h*PX);
 o.strokeStyle="#0a0610";o.lineWidth=Math.max(3,W/120);o.strokeRect(0,0,W,H);o.strokeStyle="rgba(200,160,90,.35)";o.lineWidth=1;o.strokeRect(W/120+2,W/120+2,W-W/60-4,H-W/60-4);return out;}
function bg(g,W,H,z,v){v=v||0;const k=W+"x"+H+"z"+z+"v"+v;let c=BGC.get(k);if(!c){if(BGC.size>6)BGC.clear();c=bgPaint(W,H,z,v);BGC.set(k,c);}g.drawImage(c,0,0);
 const t=performance.now();[0.2,0.8].forEach((p,i)=>{const x=W*p,y=H*0.35,f=1+Math.sin(t/90+i*2)*0.06+Math.sin(t/37+i)*0.04,rg=g.createRadialGradient(x,y,2,x,y,H*0.45*f);
  rg.addColorStop(0,"rgba(255,170,80,.34)");rg.addColorStop(0.4,"rgba(255,120,40,.1)");rg.addColorStop(1,"rgba(255,120,40,0)");g.fillStyle=rg;g.fillRect(0,0,W,H);
  const q=Math.max(2,Math.round(W/130));g.fillStyle="rgba(255,210,120,.95)";g.fillRect(Math.round(x-q),Math.round(y-q*4*f),q*2,Math.round(q*4*f));g.fillStyle="rgba(255,250,220,.95)";g.fillRect(Math.round(x-q/2),Math.round(y-q*2),q,q*2);});}
// ---- vc13: detailed fight backgrounds; combat sprites and their drawing remain unchanged ----
const FIGHT_BG={
 1:{name:"zone1",floor:0.585,base:"#21170e",mote:"255,207,130"},
 2:{name:"zone2",floor:0.655,base:"#101d12",mote:"190,240,140"},
 3:{name:"zone3",floor:0.575,base:"#0d182b",mote:"170,220,255"},
 4:{name:"zone4",floor:0.515,base:"#24100f",mote:"255,145,85"},
 5:{name:"zone5",floor:0.595,base:"#190f29",mote:"210,165,255"},
 boss:{name:"final-boss",floor:0.575,base:"#170d27",mote:"235,155,255"}
};
const FIGHT_BG_IMG={};
function fightBgKey(){if(F&&F.m&&F.m.some(m=>m.boss))return "boss";const z=F&&F.m&&F.m[0]?Number(F.m[0].zone):1;return z>=1&&z<=5&&FIGHT_BG[z]?z:1;}
function fightBgImage(key){let im=FIGHT_BG_IMG[key];if(!im){im=new Image();im.decoding="async";im.src="art6/fight-bg/"+FIGHT_BG[key].name+".webp";FIGHT_BG_IMG[key]=im;}return im;}
function fightBgPaint(W,H,key,im){
 const cv=document.createElement("canvas");cv.width=W;cv.height=H;const o=cv.getContext("2d");
 // Uniform cover scale preserves the artwork's proportions on every portrait screen.
 const iw=im.naturalWidth,ih=im.naturalHeight,k=Math.max(W/iw,H/ih),dw=iw*k,dh=ih*k;
 o.imageSmoothingEnabled=false;
 o.drawImage(im,(W-dw)/2,(H-dh)/2,dw,dh);
 const shade=o.createLinearGradient(0,0,0,H);
 shade.addColorStop(0,"rgba(8,5,14,.30)");
 shade.addColorStop(.28,"rgba(8,5,14,.12)");
 shade.addColorStop(.52,"rgba(8,5,14,.08)");
 shade.addColorStop(.62,key===1?"rgba(8,5,14,.38)":"rgba(8,5,14,.24)");
 shade.addColorStop(1,key===1?"rgba(8,5,14,.40)":"rgba(8,5,14,.30)");
 o.fillStyle=shade;o.fillRect(0,0,W,H);
 // Lift the darkest frozen floor slightly so dark sprites remain distinct.
 if(key===3){
  const lift=o.createLinearGradient(0,H*.60,0,H);
  lift.addColorStop(0,"rgba(75,110,155,0)");
  lift.addColorStop(.45,"rgba(75,110,155,.10)");
  lift.addColorStop(1,"rgba(75,110,155,.18)");
  o.fillStyle=lift;o.fillRect(0,H*.60,W,H*.40);
 }
 o.strokeStyle="#0a0610";o.lineWidth=Math.max(3,W/120);o.strokeRect(0,0,W,H);
 o.strokeStyle="rgba(200,160,90,.35)";o.lineWidth=1;o.strokeRect(W/120+2,W/120+2,W-W/60-4,H-W/60-4);
 return cv;
}
function fightBg(g,W,H,z,v){
 if(!W||!H)return;
 const key=fightBgKey(),def=FIGHT_BG[key],im=fightBgImage(key);
 if(!im.complete||!im.naturalWidth){
  if(im.complete){bg(g,W,H,z,v);return;}
  g.fillStyle=def.base;g.fillRect(0,0,W,H);return;
 }
 const ck="new:"+W+"x"+H+":"+key;let c=BGC.get(ck);
 if(!c){if(BGC.size>=2)BGC.clear();c=fightBgPaint(W,H,key,im);BGC.set(ck,c);}
 // Camera framing: close views zoom in slightly; the floor rises only as far as needed
 // to keep every combatant's feet on the ground.
 const L=combatLayout(W,H),view=L.view,zoom=view==="close"?1.06:view==="medium"?1.03:1;
 const iw=im.naturalWidth,ih=im.naturalHeight,k=Math.max(W/iw,H/ih),dh=ih*k;
 const originalFloor=(H-dh)/2+dh*def.floor;
 const zoomedFloor=H+(originalFloor-H)*zoom;
 const feet=L.heroes.concat(L.mons).map(r=>r.y);
 const highest=feet.length?Math.min(...feet):H;
 const floor=Math.max(H*.34,Math.min(zoomedFloor,highest-12*L.u));
 if(floor<zoomedFloor-1){
  g.save();g.imageSmoothingEnabled=false;
  // Pan the upper scenery upward without changing its proportions.
  const shift=zoomedFloor-floor;
  const srcFloor=originalFloor;
  const upperH=Math.max(1,Math.round(floor));
  // Map destination coordinates back into the cached, unzoomed background.
  const srcX=(x)=>(x-W*(1-zoom)/2)/zoom;
  const srcY=(y)=>H+(y-H)/zoom;
  const sx=srcX(0),sw=W/zoom;
  g.drawImage(c,sx,srcY(shift),sw,upperH/zoom,0,0,W,upperH);
  g.drawImage(c,sx,srcFloor,sw,H-srcFloor,0,upperH,W,H-upperH);
  g.strokeStyle="#0a0610";g.lineWidth=Math.max(3,W/120);g.strokeRect(0,0,W,H);
  g.strokeStyle="rgba(200,160,90,.35)";g.lineWidth=1;g.strokeRect(W/120+2,W/120+2,W-W/60-4,H-W/60-4);
  g.restore();
 }else if(zoom===1)g.drawImage(c,0,0);else{
  g.save();g.imageSmoothingEnabled=false;g.drawImage(c,W*(1-zoom)/2,H*(1-zoom),W*zoom,H*zoom);
  g.strokeStyle="#0a0610";g.lineWidth=Math.max(3,W/120);g.strokeRect(0,0,W,H);
  g.strokeStyle="rgba(200,160,90,.35)";g.lineWidth=1;g.strokeRect(W/120+2,W/120+2,W-W/60-4,H-W/60-4);g.restore();
 }
 if(fcv&&fcv.dataset.fightBg!==def.name)fcv.dataset.fightBg=def.name;
 // Subtle ambient motes; independent of combat and maze random generators.
 const t=performance.now()/1000,q=Math.max(1,Math.round(W/390));
 g.save();
 for(let i=0;i<18;i++){
  const phase=(i*.61803398875)%1,up=(phase+t*(.008+(i%5)*.002))%1;
  const x=W*((i*.381966+.08)%1)+Math.sin(t*.45+i*1.7)*W*.012;
  const y=H*(.08+.78*(1-up));
  const a=.12+.22*(.5+.5*Math.sin(t*1.1+i*2.3));
  g.fillStyle="rgba("+def.mote+","+a.toFixed(3)+")";g.fillRect(Math.round(x),Math.round(y),q,q);
 }
 g.restore();
}
if(typeof window.addEventListener==="function"&&typeof Image==="function"){
 const warmFightBg=()=>setTimeout(()=>{Object.keys(FIGHT_BG).forEach(fightBgImage);},1500);
 if(document.readyState==="complete")warmFightBg();else window.addEventListener("load",warmFightBg,{once:true});
}
// ---- v114 WO-SA-MONSTER-DEATH-FX: procedural Shadow-Smoke Shatter on a monster's lethal blow (no image files) ----
// Beats: 0-110 ms hit-stop (silhouette flash + shudder) | 110-~420 ms shard fracture | 140-end rising shadow smoke.
// Normal kills ~650 ms; m.boss ~850 ms, 2x shards, more and deeper violet-charcoal smoke. Presentation only: never touches F, rewards or menus.
let deaths=[],deathDone=new Set();
function deathRnd(s){return function(){s=(s+0x6D2B79F5)|0;let t=Math.imul(s^(s>>>15),1|s);t=(t+Math.imul(t^(t>>>7),61|t))^t;return ((t^(t>>>14))>>>0)/4294967296;};}
function deathNew(im,w,h,boss,seed){
 const cv=document.createElement("canvas");cv.width=w;cv.height=h;const c=cv.getContext("2d",{willReadFrequently:true});
 const hd=Math.max(im.naturalWidth||0,im.naturalHeight||0)>=256;c.imageSmoothingEnabled=hd;if(hd)c.imageSmoothingQuality="high";const vb=visibleArt(im);c.drawImage(im,vb.l*im.naturalWidth,vb.t*im.naturalHeight,(vb.r-vb.l)*im.naturalWidth,(vb.b-vb.t)*im.naturalHeight,0,0,w,h);
 const rnd=deathRnd(seed|0),A=c.getImageData(0,0,w,h).data,solid=(x,y)=>{x=Math.floor(x);y=Math.floor(y);return x>=0&&y>=0&&x<w&&y<h&&A[(y*w+x)*4+3]>40;};
 const tint=(col)=>{const o=document.createElement("canvas");o.width=w;o.height=h;const q=o.getContext("2d");q.drawImage(cv,0,0);q.globalCompositeOperation="source-atop";q.fillStyle=col;q.fillRect(0,0,w,h);return o;};
 const fl=tint("#fff1f1"),cr=tint("rgba(216,32,58,.85)"),dk=tint(boss?"rgba(30,16,46,.62)":"rgba(28,20,38,.55)");
 let x0=w,y0=h,x1=-1,y1=-1;for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(A[(y*w+x)*4+3]>40){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y;}
 if(x1<0){x0=0;y0=0;x1=w-1;y1=h-1;}
 const bw=x1-x0+1,bh=y1-y0+1,target=boss?26:13;
 let cols=Math.max(2,Math.round(Math.sqrt(target*bw/Math.max(1,bh)))),rows=Math.max(2,Math.round(target/cols));
 const gx=[],gy=[];for(let r=0;r<=rows;r++){gx.push([]);gy.push([]);for(let k=0;k<=cols;k++){const ex=k===0||k===cols,ey=r===0||r===rows;
   gx[r].push(x0+bw*k/cols+(ex?0:(rnd()-.5)*bw/cols*.7));gy[r].push(y0+bh*r/rows+(ey?0:(rnd()-.5)*bh/rows*.7));}}
 const shards=[],cx0=(x0+x1)/2,cy0=(y0+y1)/2;
 for(let r=0;r<rows;r++)for(let k=0;k<cols;k++){const pts=[[gx[r][k],gy[r][k]],[gx[r][k+1],gy[r][k+1]],[gx[r+1][k+1],gy[r+1][k+1]],[gx[r+1][k],gy[r+1][k]]];
  let list=[pts];if(rnd()<.45){const a=rnd(),b=rnd();
   const m1=[pts[0][0]+(pts[1][0]-pts[0][0])*(.3+a*.4),pts[0][1]+(pts[1][1]-pts[0][1])*(.3+a*.4)],m2=[pts[3][0]+(pts[2][0]-pts[3][0])*(.3+b*.4),pts[3][1]+(pts[2][1]-pts[3][1])*(.3+b*.4)];
   list=[[pts[0],m1,m2,pts[3]],[m1,pts[1],pts[2],m2]];}
  list.forEach(p=>{const cx=p.reduce((s,q)=>s+q[0],0)/p.length,cy=p.reduce((s,q)=>s+q[1],0)/p.length;let hit=solid(cx,cy);
   if(!hit)for(let j=0;j<p.length&&!hit;j++)hit=solid((cx+p[j][0])/2,(cy+p[j][1])/2);
   if(!hit)return;let dx=cx-cx0,dy=cy-cy0;const d=Math.hypot(dx,dy)||1;dx/=d;dy/=d;const sp=Math.max(w,h)*(.32+rnd()*.42);
   shards.push({p:p.map(q=>[q[0]-cx,q[1]-cy]),cx,cy,vx:dx*sp+(rnd()-.5)*sp*.4,vy:dy*sp*.55-Math.max(w,h)*(.22+rnd()*.28),rot:(rnd()-.5)*5.2,life:.72+rnd()*.28});});}
 const np=boss?18+Math.floor(rnd()*5):10+Math.floor(rnd()*5),puffs=[];
 for(let k=0;k<np;k++){puffs.push({x:x0+rnd()*bw,y:y0+bh*(.25+rnd()*.7),vx:(rnd()-.5)*bw*.35,vy:-bh*(.45+rnd()*.6),r0:Math.max(w,h)*(.07+rnd()*.06),r1:Math.max(w,h)*(.17+rnd()*.12),delay:rnd()*90,tone:rnd()});}
 return {snap:cv,flash:fl,crim:cr,dark:dk,shards,puffs,boss,dur:boss?850:650,shardEnd:boss?560:420,smokeEnd:boss?850:650,w,h};}
function deathStart(i,m,W,H,t){const im=spr(monKey(m));if(!im)return null;const r=monRect(i,W,H),w=Math.max(2,Math.round(r.w)),h=Math.max(2,Math.round(r.h));
 let d;try{d=deathNew(im,w,h,!!m.boss,(fightNo*131+i*17+w*7+h)|0);}catch(e){console.error(e);return null;}d.i=i;d.t0=t;deaths.push(d);return d;}
function deathDraw(g,d,t,x,y,bob,dpr){
 const e=t-d.t0;if(e<0||e>=d.dur)return;const left=x-d.w/2,top=y+bob-d.h;g.save();
 if(e<110){const sh=Math.round((2+((e/18)|0)%2)*dpr),sx=((e/22|0)%2?1:-1)*sh,sy=((e/30|0)%2?1:-1)*Math.round(sh*.5),k=e/110;
  g.drawImage(d.snap,Math.round(left+sx),Math.round(top+sy));g.globalAlpha=0.95-0.3*k;g.drawImage(d.flash,Math.round(left+sx),Math.round(top+sy));
  if(k>.35){g.globalAlpha=Math.min(1,(k-.35)*1.3);g.drawImage(d.crim,Math.round(left+sx),Math.round(top+sy));}g.restore();return;}
 if(e>=140){d.puffs.forEach(p=>{const pe=e-140-p.delay;if(pe<=0)return;const span=d.smokeEnd-140-p.delay,v=Math.min(1,pe/span),tt=pe/1000;
   const px=left+p.x+p.vx*tt,py=top+p.y+p.vy*tt,r=p.r0+(p.r1-p.r0)*Math.sqrt(v),a=Math.sin(Math.min(1,v*3)*Math.PI/2)*Math.pow(1-v,1.3)*(d.boss?.92:.85);
   if(a<=.01)return;const rg=g.createRadialGradient(px,py,0,px,py,r),core=d.boss?(p.tone<.5?"110,55,160":"140,70,190"):(p.tone<.5?"150,80,90":"120,80,170");
   rg.addColorStop(0,"rgba("+core+","+(a*.55)+")");rg.addColorStop(.28,"rgba(40,30,54,"+a+")");rg.addColorStop(.7,"rgba(20,16,29,"+(a*.8)+")");rg.addColorStop(1,"rgba(20,16,29,0)");
   g.fillStyle=rg;g.beginPath();g.arc(px,py,r,0,7);g.fill();});}
 const se=d.shardEnd,u=Math.min(1,(e-110)/(se-110)),ts=(e-110)/1000,S=Math.max(d.w,d.h);
 d.shards.forEach(s=>{const uu=u/s.life;if(uu>=1)return;const px=left+s.cx+s.vx*ts*(1-.35*u),py=top+s.cy+s.vy*ts+S*0.9*ts*ts,sc=1-.25*uu;
  const path=()=>{g.beginPath();s.p.forEach((q,j)=>j?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.closePath();};
  g.save();g.globalAlpha=Math.pow(1-uu,1.25);g.translate(px,py);g.rotate(s.rot*ts);g.scale(sc,sc);path();g.clip();g.drawImage(u<.55?d.snap:d.dark,-s.cx,-s.cy);g.restore();
  if(uu<.9){g.save();g.globalAlpha=(1-uu)*.9;g.translate(px,py);g.rotate(s.rot*ts);g.scale(sc,sc);path();g.strokeStyle=d.boss?"#1a0f26":"#1c1426";g.lineWidth=Math.max(1,1.4*dpr);g.stroke();g.restore();}});
 g.restore();}
function deathNameAlpha(d,t){if(!d)return 1;const e=t-d.t0;if(e<110)return 1;return Math.max(0,1-(e-110)/200);}
let lastT=0;const ftimes=[];
function loop(t){if(!F||!fcv){return;}sizeF();const t0=performance.now(),g=fctx,W=fcv.width,H=fcv.height,z=F.m[0].zone;fightBg(g,W,H,z,F.bgv);
 const s=scl(W,H),hh=heroH(W,H);
 const talk=document.getElementById("s6fl"),hud=document.getElementById("fparty");
 if(talk&&hud&&fcv){
  const cr=fcv.getBoundingClientRect(),hr=hud.getBoundingClientRect(),lr=document.getElementById("flog");
  const upper=Math.max(hr.bottom,lr?lr.getBoundingClientRect().bottom:0)-cr.top+8;
  const L=combatLayout(W,H),d=fightUnit(W);
  const tops=L.mons.map(r=>(r.y-r.h-25*L.u)/d).concat(L.heroes.map(r=>(r.y-r.h-17*L.u)/d));
  const lowestTop=tops.length?Math.min(...tops):cr.height;
  const th=talk.offsetHeight;
  const preferred=cr.height*.38;
  const y=preferred+th<=lowestTop-4?preferred:Math.max(8,Math.min(upper,lowestTop-th-4));
  const val=Math.round(y)+"px";
  if(talk.style.top!==val)talk.style.top=val;
 }
 // back-to-front so lower (nearer) foes overlap the ones behind
 const order=F.m.map((m,i)=>i).sort((a,b)=>monRect(a,W,H).y-monRect(b,W,H).y);
 const labels=[];
 deaths=deaths.filter(d=>{if(t<d.t0+d.dur+50)return true;deathDone.add(d.i);return false;});
 order.forEach(i=>{const m=F.m[i];let dth=null;
  if(m.hp<=0){if(deathDone.has(i))return;dth=deaths.find(d=>d.i===i)||null;
   if(!dth){const lf=fx.filter(e=>e.i===i&&e.k!=="enemy");if(lf.some(e=>t<e.t0)){/* lethal hit queued: keep showing the foe until its blow lands */}else dth=deathStart(i,m,W,H,lf.length?Math.max(lf[lf.length-1].t0,t-40):t);}
   if(dth){if(t>=dth.t0+dth.dur)return;const q=monRect(i,W,H),bob=Math.round(Math.sin(dth.t0/(m.boss?650:420)+i)*Math.max(1,q.h*0.012));deathDraw(g,dth,t,q.x,q.y,bob,W/Math.max(1,fcv.clientWidth));}
   else if(!fx.some(e=>e.i===i&&e.k!=="enemy"&&t<e.t0+e.dur))return;}
  let r;
  if(!dth){const f=fx.find(e=>e.i===i&&e.k!=="enemy"&&t>=e.t0&&t-e.t0<120);g.save();r=drawMon(g,m,i,W,H,t,!!f);g.restore();}else r=monRect(i,W,H);
  const na=deathNameAlpha(dth,t);if(na>0)labels.push({m,r,na});});
 labels.forEach(({m,r,na})=>{g.save();g.globalAlpha=na;
  const L=combatLayout(W,H),u=L.u,fs=L.fs;
  g.font="700 "+fs+"px Georgia,serif";g.textAlign="center";
  const tw=g.measureText(m.n).width,bw=Math.max(34*u,Math.min(r.w*.8,W*.3));
  const half=Math.max(tw,bw)/2;
  const lx=Math.max(6*u+half,Math.min(W-6*u-half,r.x));
  const ty=r.y-r.h-9*u;
  g.lineJoin="round";g.lineWidth=3*u;g.strokeStyle="rgba(8,5,14,.9)";g.strokeText(m.n,lx,ty-4*u);
  g.fillStyle="#f3d9b0";g.fillText(m.n,lx,ty-4*u);g.textAlign="start";
  g.fillStyle="#22152e";g.fillRect(lx-bw/2,ty,bw,Math.max(3,4*u));
  g.fillStyle="#c04060";g.fillRect(lx-bw/2,ty,bw*Math.max(0,m.hp/m.max),Math.max(3,4*u));g.restore();});
 live.party.forEach((c,i)=>{const L=combatLayout(W,H),r=L.heroes[i],x=r.x,y=r.y,u=L.u;drawHero(g,c,x,y,r.h,t,i===turnI&&!F.over,i,true);if(i===turnI&&!F.over&&c.hp>0){const ay=y-r.h-15*u+Math.sin(t/180)*1.5*u;g.fillStyle="#ffe08a";g.shadowColor="rgba(255,220,120,.9)";g.shadowBlur=s*0.15;g.beginPath();g.moveTo(x-5*u,ay);g.lineTo(x+5*u,ay);g.lineTo(x,ay+7*u);g.closePath();g.fill();g.shadowBlur=0;}});
 fx=fx.filter(e=>t<e.t0+e.dur);fx.forEach(e=>{if(t<e.t0)return;const p=(t-e.t0)/e.dur;
  if(e.k==="heal"){live.party.forEach((c,i)=>{if(c.hp>0)burst(g,hpos(i,W,H)[0],hpos(i,W,H)[1]-combatLayout(W,H).heroes[i].h*.5,s*0.6,p,"heal");});}
  else motionMarks(g,e,W,H,t);});
 if(window.__S4_MAGIC_HOLD&&F.m.length>1){burst(g,mpos(1,W,H)[0],mpos(1,W,H)[1],s,0.35,"magic");}else if(window.__S4_MAGIC_HOLD){burst(g,mpos(0,W,H)[0],mpos(0,W,H)[1],s,0.35,"magic");}
 ftimes.push(performance.now()-t0);if(ftimes.length>240)ftimes.shift();raf=requestAnimationFrame(loop);}
// ---------- hooks from the walk ----------
function zoneAt(x,y){return C.zoneOf[y*N+x];}
function fightHere(why){const p=S.state(),z=zoneAt(p.x,p.y),cf=R.centreFactor(p.x,p.y,N),pl=R.partyLevel(live.party);startFight((why==="room"?R.roomEncounter:R.encounter)(z,pl,cf,live.diff,(live.seed+fightNo*104729+p.x*65+p.y)>>>0,live.party),why);}
S.afterStep=rid=>{if(!live)return;s5init();live.steps++;checkSpoil();updHere();crystalDone();h6("step");if(DEV_OK&&localStorage.getItem(DEV_NOFIGHT)==="1")return;const p=S.state();stepsSince++;
 /* t2528u-t2539u: a seam tavern is entered by bumping its archway (S.onArchBump), never by stepping on a cell */
 if(R.isSavePoint(M,p.x,p.y)&&seamTav(p.x,p.y)<0){const t=M.taverns.findIndex(c=>c[0]===p.x&&c[1]===p.y);let joined="";
  if(t>=0){live.lastTav={t,x:p.x,y:p.y,f:p.f};/* t2759u rope */clearMealBuffs();/* t2778u */h6("reachedTavern",t);const def=R.companionFor(t,live.party,h6("plan"));if(def){const c=R.makeCompanion(def,R.partyLevel(live.party));live.party.push(c);joined=c.name+" joined the party! ";h6("joined",c,t);}}
  /* t3335u item 3: no save on arrival (tavern or camp); a tavern saves only from the leave picker, a camp from its Save tab (1 tent) */const said=joined+(joined&&pointsReminder()?pointsReminder()+" ":"")+(t>=0?"Welcome to "+placeName(p.x,p.y)+".":"You reached "+placeName(p.x,p.y)+". Rest, cook, craft or save here (saving uses 1 tent).");if(joined)remind(said);else toast(said);/* t2437u QA: the join + points reminder shows after the join scene */updBtn();updHere();
  /* t2530u/t2551u: stepping on a camp circle (Safe post) opens the camp tabs; still no auto-save */if(t<0){const k=campIdx(p.x,p.y);if(k>=0&&!ui){campScreen(k);campArrive(k);}}return;}
 if(S.panelOpen()||(S.storyOpen&&S.storyOpen()))return; // first entry into a room: the room itself decides (see onRoomOpen)
 const hide=window.SOTA_GEAR?window.SOTA_GEAR.hideMode(live.hide):null;if(hide==="pass")return; /* t2759u hide smell pass: no random fights (monster doors fight in onRoomOpen) */
 const stinky=live.stink>0;if(stinky)live.stink--; // t2342u failed craft: monsters smell the party
 const stink=stinky||hide==="fail"; /* t2759u hide smell fail: the same x3 as Stinky stew; the two never stack */
 if(!(stink&&stepsSince>=4)){if(stepsSince<10)return;}if(!roll)roll=R.rng(live.seed>>>0);const r=roll()/(stink?3:1); /* stink: after 4 steps, 3x chance */
 if(r<(rid>=0?0.25:0.06)){stepsSince=0;fightHere("random");}};
// Chest items wait for an explicit choice when bags are full. No stash, ground pile or sale.
function treasurePanel(l){const found=[],pending=l.items.slice();
 // The door opens on pointerdown: its trailing click must not drop/leave an item below it.
 function blockOpeningClick(){function release(){ov.removeEventListener("click",swallow,true);ov.removeEventListener("pointerdown",release,true);}
  function swallow(e){release();if(e.detail){e.preventDefault();e.stopImmediatePropagation();}}
  ov.addEventListener("click",swallow,true);ov.addEventListener("pointerdown",release,true);
 }
 const itemText=id=>{const it=R.ITEMS[id];return it.n+" — "+[it.atk&&"ATK +"+it.atk,it.mag&&"MAG +"+it.mag,it.def&&"DEF +"+it.def,it.hp&&"HP +"+it.hp].filter(Boolean).join(", ");};
 function tryFit(){while(pending.length){const id=pending[0],who=addLoot(id);if(!who)break;found.push({id,who});pending.shift();}}
 function draw(){const w=page("treasure");const scene=el("img","s4treasureScene");scene.src="art6/treasure-room.webp";scene.alt="Torchlit stone treasure chamber with a glowing, slightly open chest";w.appendChild(scene);w.appendChild(head("Treasure chest"));w.appendChild(el("div","s4lab",{equipment:"Equipment",gold:"Gold",jewelry:"Enchanted jewelry"}[l.kind]));
  if(l.forName)w.appendChild(el("div","s4note","For "+l.forName+" ("+R.CLASSES[l.forClass].name+")"));
  if(l.gold)w.appendChild(el("div","s4note","Found "+l.gold+" gold."));
  found.forEach(f=>w.appendChild(el("div","s4note",itemText(f.id)+(f.who?" (carried by "+f.who+")":" — Left it. Gone."))));
  if(pending.length){const id=pending[0],canMakeRoom=live.party.some(c=>R.canCarry(Object.assign({},c,{bag:[]}),id));
   w.appendChild(el("div","s4note",itemText(id)));w.appendChild(el("div","s4lab","Bags are full."));
   const leave=tapBtn("Leave it",()=>{found.push({id,who:null});pending.shift();tryFit();draw();},"s4go small");leave.dataset.chestleave="1";w.appendChild(leave);
   if(!canMakeRoom){w.appendChild(el("div","s4note","Too heavy. Even an empty bag cannot hold it. You can only leave it."));return;}
   w.appendChild(el("div","s4lab","Drop something to make room"));w.appendChild(el("div","s4note","Dropped items are gone. No gold."));
   live.party.forEach((c,ci)=>{if(!c.bag.length)return;w.appendChild(el("div","s4lab",c.name));E.stacks(c.bag).forEach(({id:drop,n})=>{
    const b=tapBtn("Drop 1 "+R.ITEMS[drop].n+(n>1?" ("+n+")":""),()=>{const k=c.bag.indexOf(drop);if(k<0)return;bagSplice(c,k);gone(drop);if(drop==="tent"&&!hasTent())live.tentWear=0;tryFit();draw();},"wide");b.dataset.chestdrop=ci;b.dataset.chestitem=drop;withIc(b,drop);w.appendChild(b);
   });});return;
  }
  if(found.some(f=>f.who))w.appendChild(el("div","s4note dim","Race and class limits still apply. Keep it for a companion, or sell at a tavern."));w.appendChild(tapBtn("Continue",closeUI,"s4go small"));
 }
 blockOpeningClick();tryFit();draw();
}
S.onRoomOpen=id=>{if(!live||DEV_OK&&localStorage.getItem(DEV_NOFIGHT)==="1")return;const r=M.rooms[id];
 lastOpenedRoomId=id;
 if(r.k==="monster"){stepsSince=0;fightHere("room");}
 else if(r.k==="treasure"){const l=R.treasure(r.z,(live.seed^(id*2654435761))>>>0,R.partyLevel(live.party),live.party);live.gold+=l.gold;treasurePanel(l);}
 else if(r.k==="story")h6("wall",id);};
S.onStoryDone=()=>{if(!ui)consumeRoomStepOut();};
// t3335u phase 4: a known art room entered again (talk-picker.js decides; at most once per room per rest)
S.onRoomRevisit=id=>{if(!live||ui||DEV_OK&&localStorage.getItem(DEV_NOFIGHT)==="1")return;const r=M.rooms[id];if(r&&r.k==="story")h6("wallAgain",id);};
// ================= Stage 5: economy, shops, cooking, tent =================
const E=window.ECON;
function s5init(){if(!live)return;if(live.steps==null)live.steps=0;live.fresh=live.fresh||{};live.recipes=live.recipes||{};if(live.tentWear==null)live.tentWear=0;cleanDishMixes();}
// ---- WO-SA-TAVERN-ECONOMY helpers (Jeremy t3278u) ----
function maybeMigrateEcon(L){if(L&&S.rpg&&typeof S.rpg.migrateEconomy==="function")S.rpg.migrateEconomy(L);}
function ensureCopies(){s5init();maybeMigrateEcon(live);live.gearCopies=live.gearCopies||{next:1,list:[]};if(!Array.isArray(live.gearCopies.list))live.gearCopies.list=[];if(!(live.gearCopies.next>=1))live.gearCopies.next=1;return live.gearCopies;}
function nextCopyUid(){const gc=ensureCopies();if(S.rpg&&typeof S.rpg.econNextUid==="function"){const u=S.rpg.econNextUid();if(u>0)return u;}/* pending Storage */return gc.next++;}
function copyByUid(uid){if(!uid||!live||!live.gearCopies||!Array.isArray(live.gearCopies.list))return null;return live.gearCopies.list.find(x=>x.uid===uid)||null;}
function bagPush(c,id,uid=0){c.bag.push(id);if(Array.isArray(c.bagUid)){while(c.bagUid.length<c.bag.length-1)c.bagUid.push(0);c.bagUid.push(uid|0);}else if(uid){c.bagUid=new Array(c.bag.length-1).fill(0);c.bagUid.push(uid|0);}}
function bagSplice(c,k){const id=c.bag.splice(k,1)[0];let uid=0;if(Array.isArray(c.bagUid)){while(c.bagUid.length<c.bag.length+1)c.bagUid.push(0);uid=c.bagUid.splice(k,1)[0]|0;}return {id,uid};}
function syncCharUpg(c){if(!c||!c.equip)return;const upg={};let any=false;for(const s of R.SLOTS){const id=c.equip[s],u=c.equipUid&&(c.equipUid[s]|0);if(!id||!u)continue;const cp=copyByUid(u);if(!cp||(!(cp.rank>0)&&!cp.sp))continue;const def=E.UPG_DEF&&E.UPG_DEF[cp.id];upg[s]={rank:cp.rank|0,sp:cp.sp||null,stat:def?def.stat:null,bonus:def?E.rankBonus(cp.id,cp.rank,def.stat):0};any=true;}if(any)c.upg=upg;else if(c.upg)delete c.upg;}
function syncAllUpg(){if(!live||!Array.isArray(live.party))return;live.party.forEach(syncCharUpg);}
function buildPoolNeed(q,partsPool,partsCount,junkPool,junkCount,foodPool,food){
 const need={};
 const takePool=(pool,cnt)=>{let left=cnt|0;for(const id of pool){if(left<=0)break;const avail=(q[id]||0)-(need[id]||0);if(avail>0){const d=Math.min(avail,left);need[id]=(need[id]||0)+d;left-=d;}}return left===0;};
 if(partsCount>0&&!takePool(partsPool,partsCount))return {ok:false,reason:"parts"};
 if(junkCount>0&&!takePool(junkPool,junkCount))return {ok:false,reason:"junk"};
 if(food>0&&!takePool(foodPool,food))return {ok:false,reason:"food"};
 return {ok:true,need};}
function haveN(id){return live.party.reduce((t,c)=>t+c.bag.filter(x=>x===id).length,0);}
function gone(id){const q=live.fresh&&live.fresh[id];if(q&&q.length)q.shift();}
function takeOne(id){for(let i=live.party.length-1;i>=0;i--){const c=live.party[i],k=c.bag.lastIndexOf(id);if(k>=0){bagSplice(c,k);gone(id);return c;}}return null;}
function giveDish(id){const who=addLoot(id);if(who){s5init();(live.fresh[id]=live.fresh[id]||[]).push(live.steps+E.SPOIL_STEPS);live.fresh[id].sort((a,b)=>a-b);}return who;}
function freshLeft(id){const q=live.fresh&&live.fresh[id];return q&&q.length?q[0]-live.steps:null;}
// cooked food spoils: each dish keeps for SPOIL_STEPS steps. Oldest copy goes first.
function checkSpoil(){s5init();const out=[];for(const id in live.fresh){const q=live.fresh[id];while(q.length&&q[0]<=live.steps){q.shift();for(const c of live.party){const k=c.bag.lastIndexOf(id);if(k>=0){bagSplice(c,k);out.push(R.ITEMS[id].n);break;}}}}if(out.length)toast(out.join(", ")+" spoiled");return out;}
function seamTav(x,y){return S.seamTavernAt?S.seamTavernAt(x,y):-1;}
// t2564u: a tap that ends a talk must not fall through to the tavern buttons under the dialogue box. The talk closes on pointerdown,
// so the same tap's click lands on whatever is below (Zone 1 / Shop / Zone 2) and kicked the player out to the save picker. Swallow
// the click of any press that started while a talk was open.
// The same goes for a maze press (arrow button or archway tap) that opens a screen on pointerdown, e.g. backing into an archway: its click
// must not land on the tavern's Zone 1 button that now sits under the finger.
{let downInTalk=false,downNoUi=false,downArmed=false,downOnTalk=false;if(typeof document!=="undefined"&&document.addEventListener){
 document.addEventListener("pointerdown",e=>{downArmed=true;downInTalk=!!(S.storyOpen&&S.storyOpen());downNoUi=!ui;const t=e&&e.target;downOnTalk=!!(t&&t.closest&&t.closest("#s6d"));},true);
 document.addEventListener("click",e=>{if(!downArmed)return;downArmed=false;const opened=downNoUi&&!!ui,was=downInTalk||opened,onTalk=downOnTalk;downInTalk=downNoUi=downOnTalk=false;if(!was)return;const t=e.target;if(t&&t.closest&&t.closest("#s6d"))return;
  /* t3335u E (playtest FIX 1): in the shop the talk box only catches taps on itself (the rest of #s6d lets taps through), so a press that
     did not start on the box changed nothing under the finger: its click is a real tap on an item or a tab and must not be swallowed */
  if(!onTalk&&document.documentElement.classList.contains("s5shop-open"))return;
  e.preventDefault();e.stopImmediatePropagation();},true);}}
function tavIdx(x,y){const k=seamTav(x,y);return k>=0?k:M.taverns.findIndex(c=>c[0]===x&&c[1]===y);}
// t2528u-t2539u: bumping or tapping a seam archway = arriving at that tavern (heal, companion, free save), then the tavern screen
let archPending=false;
S.onArchBump=(t,k)=>{if(!live||ui||hubBlocked()||archPending)return false;s5init();repairJoins();/* t3335u: an old save past a skipped join */let joined="";{const p=S.state();live.lastTav={t,x:p.x,y:p.y,f:p.f};}/* t2759u rope */clearMealBuffs();/* t2778u */h6("reachedTavern",t);
 const def=R.companionFor(t,live.party,h6("plan"));if(def){const c=R.makeCompanion(def,R.partyLevel(live.party));live.party.push(c);joined=c.name+" joined the party! ";h6("joined",c,t);}
 /* t3335u item 3: arriving no longer saves; save when leaving (slot picker) */const said=joined+(joined&&pointsReminder()?pointsReminder()+" ":"")+"Welcome to Tavern "+(t+1)+".";if(joined)remind(said);else toast(said);updBtn();
 let scene=!!(S.storyOpen&&S.storyOpen());
 archPending=true;const open=()=>{if(S.storyOpen&&S.storyOpen()){scene=true;setTimeout(open,200);return;}archPending=false;
  /* t2437u: after a join scene, leave the reminder on the maze (same as a live step-in). The here tab opens the tavern (heal + first-visit talk). With no scene, the bump still opens the tavern immediately. */
  if(!ui&&!scene){if(k!=null&&k>=0&&S.stepIntoArch&&S.stepIntoArch(k)){setTimeout(()=>{if(!ui)tavernScreen(t);},240);}else tavernScreen(t);}};open();return true;};
function campIdx(x,y){return M.camps.findIndex(c=>c[0]===x&&c[1]===y);}
function hasTent(){return haveN("tent")>0;}
/* t2778u: a meal buff (buff.meal) never counts down by fights; it lasts until the next cooked dish or a tavern */
function tickBuffs(){live.party.forEach(c=>{if(c.buff&&!c.buff.meal){c.buff.f--;if(c.buff.f<=0)delete c.buff;}if(c.poison){c.poison.f--;if(c.poison.f<=0)delete c.poison;}});}
// t2345u: failed-craft food does its effect only when eaten. Never knocks anyone out.
function eatBad(c,id){const it=R.ITEMS[id],mh=R.maxHp(c,hpMul()),mm=R.maxMp(c);
 if(it.stink){live.stink=(live.stink||0)+E.FAIL_STINK_STEPS;return;}
 if(it.bad==="hp"){if(c.hp>0)c.hp=Math.max(1,c.hp-Math.round(mh*E.BAD_HP/100));return;}
 if(it.bad==="mp"){c.mp=Math.max(0,c.mp-Math.round(mm*E.BAD_MP/100));return;}
 if(it.bad==="sta")c.buff={str:0,sta:-E.BAD_STA,f:E.BAD_STA_FIGHTS,n:it.n};}
function eatDish(c,id){const it=R.ITEMS[id];if(it.slot==="craft"){eatBad(c,id);return;}if(it.slot==="dish"){partyMeal(id);return;}h6("meal",it,null);const mh=R.maxHp(c,hpMul());c.hp=Math.min(mh,c.hp+Math.round(mh*(it.heal||0)));}
/* t2778u/t2779u/t2780u: ONE cooked dish feeds the WHOLE party (every current member). hp/mp refill for everyone awake (a meal never wakes a
   knocked-out member); the str/sta buff is stored on each member who ate, with no fight countdown, until the next cooked dish (which replaces
   it for everyone, or clears it when the new dish has no str/sta) or a tavern arrival (clearMealBuffs). A member who joins later has no buff
   until the next meal. Other buffs (failed-food stamina, crafted potions) keep their fight countdown and are only replaced by a buff dish. */
function mealBuffOf(d){const fx=d.fx;return fx.str||fx.sta?{str:fx.str||0,sta:fx.sta||0,n:d.n,meal:"d_"+d.id}:null;}
function partyMeal(id){const it=R.ITEMS[id],d=E.dish(it.dish),fx=d.fx,b=mealBuffOf(d);h6("meal",it,fx);
 live.party.forEach(c=>{const mh=R.maxHp(c,hpMul()),mm=R.maxMp(c);if(c.hp>0&&fx.hp)c.hp=Math.min(mh,c.hp+Math.round(mh*fx.hp/100));if(fx.mp)c.mp=Math.min(mm,c.mp+Math.round(mm*fx.mp/100));
  if(b)c.buff=Object.assign({},b);else if(c.buff&&c.buff.meal)delete c.buff;});
 /* favored-meal counts per companion + the brag talk when earned (package-dialogue.js H.ateMeal); a meal counts when EATEN, not when cooked */
 return !!h6("ateMeal",id,fx);}
function clearMealBuffs(){if(live)live.party.forEach(c=>{if(c.buff&&c.buff.meal)delete c.buff;});}
/* t2778u: old saves stored a dish buff as {str,sta,f,n} counting down by fights. Keep it as a meal buff (until the next meal or a tavern). */
function migrateMealBuffs(L){if(!L||!Array.isArray(L.party))return 0;let n=0;L.party.forEach(c=>{const b=c&&c.buff;if(!b||b.meal||!(b.f>0))return;const EC=window.ECON/* runs at boot, before const E */,d=EC&&EC.DISHES&&EC.DISHES.find(x=>x.n===b.n);if(!d||!mealBuffOf(d))return;c.buff={str:b.str||0,sta:b.sta||0,n:b.n,meal:"d_"+d.id};n++;});return n;}
function eatFrom(c,k){const id=c.bag[k];bagSplice(c,k);gone(id);eatDish(c,id);toast((R.ITEMS[id].slot==="dish"?"The party ate ":c.name+" ate ")+R.ITEMS[id].n);}
// cooking: the ingredients are always used up. Only a right mix makes a dish and teaches the recipe.
function cookTry(ings,where,src){s5init();ings=(ings||[]).filter(Boolean);const fromStock=src&&src.kind==="stock";
 if(!ings.length)return {err:"missing"};
 const d=E.cook(ings);
 if(fromStock){
  const q=shopCounts(src.t|0),need=E.countOf(ings.map(x=>"i_"+x));
  if(!Object.keys(need).every(id=>(q[id]||0)>=need[id]))return {err:"missing"};
  if(d&&!live.party.some(c=>R.canCarry(c,"d_"+d.id)))return {err:"heavy"};
  if(!E.stockTake(q,need))return {err:"missing"};
 }else{
  if(!ings.every(x=>haveN("i_"+x)>=ings.filter(y=>y===x).length))return {err:"missing"};
  if(d&&!live.party.some(c=>R.canCarry(c,"d_"+d.id)))return {err:"heavy"};
  ings.forEach(x=>takeOne("i_"+x));
 }
 if(!d)return {fail:true};if(!fromStock&&campVisit&&(!where||where==="c"+campVisit.k)){campVisit.cooked=true;campVisit.meal=d;}giveDish("d_"+d.id);const learnt=!live.recipes[d.id];if(learnt)live.recipes[d.id]="earned";
 const p=S.state(),t=fromStock?(src.t|0):(where?where[0]==="t"?+where.slice(1):-1:tavIdx(p.x,p.y));if(t>=0)h6("craft","food",t);
 return {dish:d,learnt};}
// WO-SA-TAVERN-ECONOMY: per-tavern stock seeded from E.stockStart(t); cap 30; turn-in refills stock, sell never changes h.
function shopCounts(t=0){s5init();maybeMigrateEcon(live);live.tavernStock=live.tavernStock||{};const q=live.tavernStock[t]=live.tavernStock[t]||{};
 const start=E.stockStart(t);for(const id in start){if(q[id]==null)q[id]=start[id];}return q;}
function buy(id,t=0){const q=shopCounts(t);if(q[id]===0){toast("Out of stock");return false;}const h=q[id]!=null?q[id]:3,p=E.dynBuy(id,h,t);if(live.gold<p){toast("Not enough gold");return false;}
 if(!live.party.some(c=>R.canCarry(c,id))){toast("Nobody can carry that");return false;}
 let uid=0;
 if(/^s([1-4])_/.test(id)){const gc=ensureCopies();uid=nextCopyUid();gc.list.push({uid,id,tav:t,rank:0,sp:null});}
 const who=addLoot(id,uid);if(!who){toast("Nobody can carry that");return false;}
 live.gold-=p;if(q[id]!=null)q[id]--;toast("Bought "+R.ITEMS[id].n+" ("+who+")");h6("shop");return true;}
function buyRecipe(did){const d=E.dish(did),p=E.RECIPE_PRICE[d.tier];if(live.recipes[did]){toast("You already know it");return false;}if(live.gold<p){toast("Not enough gold");return false;}live.gold-=p;live.recipes[did]="bought";toast("Recipe bought: "+d.n);h6("shop");return true;}
function sell(ci,k,t=0){const c=live.party[ci],id=c&&c.bag[k];if(id==null)return 0;const q=shopCounts(t),h=q[id]!=null?q[id]:0,v=E.dynSell(id,h);bagSplice(c,k);gone(id);if(id==="tent"&&!hasTent())live.tentWear=0;live.gold+=v;toast("Sold "+R.ITEMS[id].n+" +"+v+" gold");return v;}
function turnIn(ci,k,t=0){const c=live&&live.party[ci],id=c&&c.bag[k];if(id==null)return {ok:false,reason:"missing"};
 if(!E.isTurnInItem(id))return {ok:false,reason:"not_accepted",id};
 const q=shopCounts(t),h=q[id]||0;
 if(h+1>E.stockCap){toast("Stock full ("+E.stockCap+"/"+E.stockCap+").");return {ok:false,reason:"full",id,h};}
 bagSplice(c,k);gone(id);q[id]=h+1;toast("Turned in "+R.ITEMS[id].n+" (stock "+q[id]+")");return {ok:true,id,h:q[id]};}
function upgradeRank(uid,t=0){s5init();maybeMigrateEcon(live);const copy=copyByUid(uid);if(!copy)return {ok:false,reason:"not_found"};
 const plan=E.upgradePlan(copy,t);if(plan.reason)return {ok:false,reason:plan.reason};
 if(!plan.nextRank)return {ok:false,reason:"max_rank"};
 if(live.gold<plan.gold){toast("Not enough gold");return {ok:false,reason:"gold"};}
 const q=shopCounts(t),bn=buildPoolNeed(q,plan.partsPool,plan.partsCount,plan.junkPool,plan.junkCount,plan.foodPool,plan.food);
 if(!bn.ok){toast("Tavern stock short ("+bn.reason+")");return {ok:false,reason:bn.reason};}
 if(!E.stockTake(q,bn.need))return {ok:false,reason:"stock"};
 live.gold-=plan.gold;copy.rank=plan.nextRank;syncAllUpg();toast(R.ITEMS[copy.id].n+" upgraded to +"+copy.rank);return {ok:true,copy};}
function upgradeSpecial(uid,t=0,sp){s5init();maybeMigrateEcon(live);const copy=copyByUid(uid);if(!copy)return {ok:false,reason:"not_found"};
 if(copy.sp)return {ok:false,reason:"has_special"};
 const plan=E.upgradePlan(copy,t);if(plan.reason)return {ok:false,reason:plan.reason};
 const spec=(plan.specials||[]).find(x=>x.id===sp);if(!spec)return {ok:false,reason:"bad_special"};
 if(live.gold<spec.gold){toast("Not enough gold");return {ok:false,reason:"gold"};}
 const q=shopCounts(t);
 if(!E.stockTake(q,{[spec.rare]:1})){toast("Missing "+spec.rareName+" in tavern stock");return {ok:false,reason:"rare"};}
 live.gold-=spec.gold;copy.sp=sp;syncAllUpg();toast(R.ITEMS[copy.id].n+" gained "+spec.name);return {ok:true,copy};}
function commission(id,t=0){s5init();maybeMigrateEcon(live);const meta=E.POTION_TIERS&&E.POTION_TIERS[id];
 if(!meta||meta.prices[t]==null)return {ok:false,reason:"not_stocked"};
 const q=shopCounts(t);if((q[id]||0)>0)return {ok:false,reason:"in_stock"};
 const pr=E.tierPrice(id,t);if(live.gold<pr){toast("Not enough gold");return {ok:false,reason:"gold"};}
 for(const k in meta.need){if((q[k]||0)<meta.need[k]){toast("Tavern stock short");return {ok:false,reason:"stock"};}}
 if(!live.party.some(c=>R.canCarry(c,id))){toast("Nobody can carry that");return {ok:false,reason:"heavy"};}
 if(!E.stockTake(q,meta.need))return {ok:false,reason:"stock"};
 live.gold-=pr;const who=addLoot(id);toast("Ordered "+meta.n+" ("+who+")");return {ok:true,id,who,price:pr};}
// tent build: parts + a crafter fee. The fee is paid in gold, or with spare parts/junk at their sell value (gold covers the rest)
function tentNeed(){return Object.entries(E.TENT.parts).map(([id,n])=>({id,n,have:haveN(id)}));}
function spareJunk(){const need=E.TENT.parts,out=[];live.party.forEach(c=>c.bag.forEach(id=>{const it=R.ITEMS[id];if(it&&!it.rare&&(it.slot==="junk"||it.slot==="part"))out.push(id);}));
 const keep={...need};const spare=[];out.forEach(id=>{if(keep[id]>0)keep[id]--;else spare.push(id);});return spare.sort((a,b)=>E.sellPrice(b)-E.sellPrice(a));}
function buildTent(withJunk){if(!tentNeed().every(x=>x.have>=x.n)){toast("Missing parts");return false;}const pay=E.payFee(E.TENT.fee,live.gold,withJunk?spareJunk():[]);if(!pay){toast("Not enough gold for the fee");return false;}
 if(!live.party.some(c=>R.canCarry(c,"tent")))return false;Object.entries(E.TENT.parts).forEach(([id,n])=>{for(let j=0;j<n;j++)takeOne(id);});pay.parts.forEach(id=>takeOne(id));live.gold-=pay.gold;addLoot("tent");toast("Tent built! Fee: "+pay.gold+" gold"+(pay.parts.length?" + "+pay.parts.length+" junk":""));return true;}
// ---- the place tab: small "‹ Tavern 2" / "‹ Camp 3" tab while standing there ----
const here=el("button","ink s5here");here.id="s5here";document.body.appendChild(here);
function updHere(){const p=S.state&&S.state();let t=-1,k=-1;if(live&&!ui&&p&&!(S.mapOpen&&S.mapOpen())&&!(S.puzzleOpen&&S.puzzleOpen())){t=tavIdx(p.x,p.y);k=t<0?campIdx(p.x,p.y):-1;/* here tab on both cells in front of a seam archway, and on every maze tavern cell */}const on=t>=0||k>=0;here.style.display=on?"block":"none";if(on){here.textContent="‹ "+(t>=0?"Tavern "+(t+1):"Camp "+(k+1));here.dataset.t=t;here.dataset.k=k;}}
here.addEventListener("click",e=>{e.preventDefault();if(ui)return;const t=+here.dataset.t,k=+here.dataset.k;/* t3335u item 8: the here tab is the same arrival as a bump (join, meal reset, then the tavern) */if(t>=0)S.onArchBump(t);else if(k>=0){campScreen(k);campArrive(k);}});
setInterval(updHere,400);
// side tabs on a page: each opens a slide tree to its left
function sideTabs(w,list){const box=el("div","s5tabs");list.forEach(([label,kids,fn,key])=>{const b=el("button","s4bi s5tab",(kids?"‹ ":"")+label);b.dataset.tab=key;b.addEventListener("click",e=>{e.preventDefault();e.stopPropagation();if(fn){fn();return;}slideTree.at=b;slideTree(kids(),0);slideTree.at=null;});box.appendChild(b);});w.appendChild(box);return box;}
function goldLine(w){const g=el("div","s4note s5gold","Gold "+live.gold);g.id="s5gold";w.appendChild(g);}
function keeperArt(i){const cv=document.createElement("canvas");cv.width=cv.height=96;cv.className="s5keep";const g=cv.getContext("2d");
 const hair=["#7a4a24","#e8c860","#cfd6e6","#f4f1ea"][i],skin=["#d8a47c","#efc8a4","#e9d6c6","#8a5a3c"][i];
 g.fillStyle="#1c1230";g.fillRect(0,0,96,96);g.fillStyle="#3a2a52";g.beginPath();g.moveTo(14,96);g.quadraticCurveTo(48,52,82,96);g.fill();
 if(i===3){g.fillStyle=hair;g.beginPath();g.moveTo(26,30);g.lineTo(32,8);g.lineTo(42,26);g.moveTo(54,26);g.lineTo(64,8);g.lineTo(70,30);g.fill();}
 g.fillStyle=skin;g.beginPath();g.ellipse(48,46,i===0?22:18,22,0,0,7);g.fill();
 if(i===2){g.beginPath();g.moveTo(30,44);g.lineTo(16,32);g.lineTo(32,52);g.moveTo(66,44);g.lineTo(80,32);g.lineTo(64,52);g.fill();}
 g.fillStyle=hair;g.beginPath();g.ellipse(48,32,i===0?22:20,12,0,Math.PI,0);g.fill();if(i===2||i===3){g.fillRect(28,30,6,30);g.fillRect(62,30,6,30);}
 if(i===0){g.beginPath();g.moveTo(28,52);g.quadraticCurveTo(48,96,68,52);g.fill();}
 g.fillStyle="#0a0610";g.fillRect(39,44,4,4);g.fillRect(53,44,4,4);g.strokeStyle="#0a0610";g.lineWidth=3;g.strokeRect(1.5,1.5,93,93);return cv;}
// ---- WO-SA-TAVERN-UI: single I1/I2 adapter (calls real GL/ST functions when present; spec-exact stubs otherwise) ----
const TAV=(function(){
 const STOCK_CAP=30;
 const POTION_TIERS={
  p_gheal:{n:"Greater healing potion",slot:"use",w:0,v:12,heal:0.7,prices:{1:120,2:180,3:300},need:{i_moonleaf:1,i_sage:1,p_fang:1},fx:"Heals 70% HP"},
  p_gmana:{n:"Greater mana potion",slot:"use",w:0,v:12,mp:0.8,prices:{1:120,2:180,3:300},need:{i_fish:1,i_sage:1,i_moonleaf:1},fx:"Restores 80% MP"},
  p_grand:{n:"Grand elixir",slot:"use",w:0,v:20,heal:1,mp:1,prices:{2:300,3:480},need:{i_starfruit:1,i_firepepper:1,j_gem:1},fx:"Full HP & MP"},
  p_grevive:{n:"Grand smelling salts",slot:"use",w:0,v:16,revive:0.5,battle:true,prices:{2:240,3:400},need:{i_moonleaf:1,p_feather:1,p_horn:1},fx:"Revives 50% HP (battle only)"}
 };
 const RARES={
  r_briar_heart:{n:"Briar heart",slot:"rare",w:0.1,v:0,zone:2,tav:0},
  r_moonlit_fang:{n:"Moonlit fang",slot:"rare",w:0.1,v:0,zone:3,tav:1},
  r_griffin_talon:{n:"Griffin talon",slot:"rare",w:0.1,v:0,zone:4,tav:2},
  r_golem_ember:{n:"Golem ember",slot:"rare",w:0.1,v:0,zone:5,tav:3}
 };
 const stubItems=[];
 Object.entries(POTION_TIERS).forEach(([id,m])=>{if(!R.ITEMS[id]){R.ITEMS[id]={n:m.n,slot:m.slot,w:m.w,v:m.v,heal:m.heal,mp:m.mp,revive:m.revive,battle:m.battle};stubItems.push(id);}});
 Object.entries(RARES).forEach(([id,m])=>{if(!R.ITEMS[id]){R.ITEMS[id]={n:m.n,slot:m.slot,w:m.w,v:0};stubItems.push(id);}});
 const JUNK_IDS=["j_tooth","j_bone","j_scale","j_horn","j_gem"];
 const MON_ING=["i_griffinegg","i_hydrascale","i_dragonmeat"];
 const FINISHED=["ration","potion","ether","salts","p_gheal","p_gmana","p_grand","p_grevive"];
 const TAV_PARTS=[["p_shard","p_hide","p_ear"],["p_shard","p_pelt","p_fang"],["p_feather","p_horn"],["p_dscale","p_claw"]];
 const TAV_JUNK=[["j_bone","j_scale"],["j_scale","j_horn"],["j_horn","j_gem"],["j_gem"]];
 const TAV_FOODS=[["i_herbs","i_egg","i_meat"],["i_sage","i_fish","i_fowl"],["i_moonleaf","i_firepepper","i_griffinegg"],["i_starfruit","i_hydrascale","i_dragonmeat"]];
 const TAV_RARE=["r_briar_heart","r_moonlit_fang","r_griffin_talon","r_golem_ember"];
 const UPG_GOLD={
  s1_sword:[8,14,19,22],s1_dagger:[7,11,16,18],s1_bow:[8,14,19,22],s1_staff:[8,14,19,22],s1_vest:[8,14,19,22],s1_shield:[6,10,null,16],s1_cap:[6,10,null,16],
  s2_sword:[30,48,72,84],s2_dagger:[25,40,60,70],s2_bow:[30,48,72,84],s2_staff:[30,48,72,84],s2_vest:[30,48,72,84],s2_shield:[21,34,51,59],s2_cap:[21,34,51,59],
  s3_sword:[44,77,110,132],s3_dagger:[36,63,90,108],s3_bow:[44,77,110,132],s3_staff:[44,77,110,132],s3_vest:[44,77,110,132],s3_shield:[30,53,75,90],s3_cap:[30,53,null,90],
  s4_sword:[158,263,350,402],s4_dagger:[135,225,300,345],s4_bow:[158,263,350,402],s4_staff:[158,263,350,402],s4_vest:[158,263,350,402],s4_shield:[108,180,240,276],s4_cap:[108,180,null,276]
 };
 const RANK_GAIN={
  s1_sword:["ATK",1],s1_dagger:["ATK",1],s1_bow:["ATK",1],s1_staff:["MAG",1],s1_vest:["DEF",1],s1_shield:["DEF",1],s1_cap:["DEF",1],
  s2_sword:["ATK",2],s2_dagger:["ATK",1],s2_bow:["ATK",2],s2_staff:["MAG",2],s2_vest:["DEF",1],s2_shield:["DEF",1],s2_cap:["DEF",1],
  s3_sword:["ATK",2],s3_dagger:["ATK",2],s3_bow:["ATK",2],s3_staff:["MAG",2],s3_vest:["DEF",1],s3_shield:["DEF",2],s3_cap:["DEF",1],
  s4_sword:["ATK",3],s4_dagger:["ATK",2],s4_bow:["ATK",3],s4_staff:["MAG",3],s4_vest:["DEF",2],s4_shield:["DEF",2],s4_cap:["DEF",2]
 };
 const SPECIALS={
  S1:{id:"S1",name:"Staggering",desc:"12% chance to stagger 1 turn (blows ×0.80; no effect on the Iron Golem)",armour:false},
  S2:{id:"S2",name:"Leeching",desc:"Heal 4% of damage dealt",armour:false},
  S3:{id:"S3",name:"Keen",desc:"+6% crit on hits and spells",armour:false},
  S4:{id:"S4",name:"Warding",desc:"15% chance incoming blow is reduced by 25% (armour only)",armour:true}
 };
 function isFinished(id){return FINISHED.includes(id);}
 function isRare(id){return !!(RARES[id]||(R.ITEMS[id]&&R.ITEMS[id].slot==="rare"));}
 function isDynamicSell(id){const it=R.ITEMS[id];if(!it||isRare(id))return false;return ["part","junk","ing"].includes(it.slot)||isFinished(id);}
 function isTurnInOk(id){return isDynamicSell(id)||isRare(id);}
 function mult(h){const hc=Math.max(0,Math.min(STOCK_CAP,Number(h)||0));return Math.max(0.5,Math.min(1.5,6/(hc+3)));}
 function tierPrice(id,t){if(typeof E.tierPrice==="function")return E.tierPrice(id,t);return POTION_TIERS[id]&&POTION_TIERS[id].prices[t]||0;}
 function tiersFor(t){return Object.keys(POTION_TIERS).filter(id=>POTION_TIERS[id].prices[t]!=null);}
 function realStock(){return typeof E.stockStart==="function"||typeof E.dynSell==="function";}/* GL stock/pricing landed: shopCounts seeds, TAV must not */
 function stockMap(t=0){
  const q=shopCounts(t);
  if(realStock())return q;
  tiersFor(t).forEach(id=>{if(q[id]==null)q[id]=3;});
  MON_ING.forEach(id=>{if(q[id]==null)q[id]=0;});
  Object.keys(E.PARTS).forEach(id=>{if(q[id]==null)q[id]=(t>=2&&["p_silk","p_hide","p_shard"].includes(id))?3:0;});
  JUNK_IDS.forEach(id=>{if(q[id]==null)q[id]=0;});
  Object.keys(RARES).forEach(id=>{if(q[id]==null)q[id]=0;});
  Object.keys(q).forEach(id=>{if(typeof q[id]==="number")q[id]=Math.max(0,Math.min(STOCK_CAP,q[id]));});
  return q;
 }
 const FIN_SELL={ration:2,potion:4,ether:4,salts:7,p_gheal:12,p_gmana:12,p_grand:20,p_grevive:16};/* TE §3 / §9 sell bases */
 function clampH(h){return Math.max(0,Math.min(STOCK_CAP,Math.floor(Number(h)||0)));}
 function baseSell(id){if(isRare(id))return 0;if(FIN_SELL[id]!=null)return FIN_SELL[id];return E.sellPrice?E.sellPrice(id):(R.ITEMS[id]&&R.ITEMS[id].v||0);}
 function dynSell(id,h){
  if(typeof E.dynSell==="function")return E.dynSell(id,h);
  if(isRare(id))return 0;/* stub value only (UP §3 sell 0g); the UI decides from the returned price, not from a rare rule */
  const b=baseSell(id);
  if(!isDynamicSell(id))return b;
  return Math.max(1,Math.round(b*mult(clampH(h))));
 }
 function dynBuy(id,h,t=0){
  if(POTION_TIERS[id])return tierPrice(id,t);
  if(isFinished(id))return E.price(id);
  const it=R.ITEMS[id];
  if(it&&(it.slot==="ing"||it.slot==="part"||it.slot==="junk")){
   if(typeof E.dynBuy==="function")return E.dynBuy(id,h);
   const list=E.price(id)||(2*baseSell(id));
   return Math.max(2*list,Math.round(2*list*mult(h)));
  }
  return E.price(id);
 }
 function ensureCopies(){s5init();live.gearCopies=live.gearCopies||{next:1,list:[]};if(!Array.isArray(live.gearCopies.list))live.gearCopies.list=[];return live.gearCopies;}
 function copyByUid(uid){if(!uid||!live||!live.gearCopies||!Array.isArray(live.gearCopies.list))return null;return live.gearCopies.list.find(x=>x.uid===uid)||null;}
 function isUpgraded(uid){const c=copyByUid(uid);return !!(c&&(c.rank>0||c.sp));}
 function copyLabel(id,uid){const it=R.ITEMS[id];if(!it)return id;const c=copyByUid(uid);if(!c||(c.rank<=0&&!c.sp))return it.n;const sp=c.sp&&SPECIALS[c.sp]?SPECIALS[c.sp].name:c.sp;return it.n+(c.rank>0?" +"+c.rank:"")+(sp?" ("+sp+")":"");}
 function bagUidAt(c,k){return c&&Array.isArray(c.bagUid)?(c.bagUid[k]|0):0;}
 function equipUidAt(c,s){return c&&c.equipUid?(c.equipUid[s]|0):0;}
 function tagBagItem(c,k,id,t){
  const gc=ensureCopies();
  c.bagUid=Array.isArray(c.bagUid)?c.bagUid:c.bag.map(()=>0);
  while(c.bagUid.length<c.bag.length)c.bagUid.push(0);
  let uid;
  if(S.rpg&&typeof S.rpg.econNextUid==="function"){uid=S.rpg.econNextUid();if(!(uid>0))uid=gc.next++;}/* I3: Storage's single allocator when present */
  else uid=gc.next++;
  const cp={uid,id,tav:t,rank:0,sp:null};
  gc.list.push(cp);
  c.bagUid[k]=uid;
  return cp;
 }
 function bagEntries(c){
  const out=[],plain=new Map();
  c.bag.forEach((id,k)=>{
   const uid=bagUidAt(c,k),cp=uid?copyByUid(uid):null;
   if(cp&&(cp.rank>0||cp.sp)){out.push({id,n:1,k,uid,copy:cp});return;}
   if(!plain.has(id)){const e={id,n:1,k,uid:0,copy:null};plain.set(id,e);out.push(e);}
   else plain.get(id).n++;
  });
  return out;
 }
 function findCopyHolder(uid){
  if(!live||!Array.isArray(live.party))return null;
  for(let ci=0;ci<live.party.length;ci++){
   const c=live.party[ci];
   if(c.equipUid){for(const s of R.SLOTS){if((c.equipUid[s]|0)===uid&&c.equip[s])return {ci,where:"equip",slot:s,name:c.name};}}
   if(Array.isArray(c.bagUid)){const k=c.bagUid.indexOf(uid);if(k>=0&&c.bag[k])return {ci,where:"bag",k,name:c.name};}
  }
  return null;
 }
 function removeBagAt(c,k){
  const id=c.bag[k];if(id==null)return null;
  c.bag.splice(k,1);
  if(Array.isArray(c.bagUid)&&c.bagUid.length>k)c.bagUid.splice(k,1);
  return id;
 }
 function buyItem(id,t=0){
  if(typeof buy==="function")return buy(id,t);/* WO-SA-PARTY-MERGE: real GL buy (dynamic price, stock, shop-gear copy uid via Storage's econNextUid) */
  const q=stockMap(t);
  if(q[id]===0){toast("Out of stock");return false;}
  const p=dynBuy(id,q[id]!=null?q[id]:3,t);
  if(live.gold<p){toast("Not enough gold");return false;}
  const beforeLen=live.party.map(c=>c.bag.length);
  const who=addLoot(id);
  if(!who){toast("Nobody can carry that");return false;}
  live.gold-=p;
  if(q[id]!=null)q[id]=Math.max(0,q[id]-1);
  if(R.ITEMS[id]&&R.ITEMS[id].shop){
   const ci=live.party.findIndex((c,idx)=>c.bag.length>beforeLen[idx]);
   if(ci>=0)tagBagItem(live.party[ci],live.party[ci].bag.length-1,id,t);
  }
  toast("Bought "+R.ITEMS[id].n+" ("+who+")");
  h6("shop");
  return true;
 }
 function sellItem(ci,k,t=0){
  if(typeof E.dynSell==="function")return sell(ci,k,t);
  const c=live.party[ci],id=c&&c.bag[k];if(id==null)return 0;
  const q=stockMap(t);
  const h=q[id]!=null?q[id]:0;
  const v=dynSell(id,h);
  if(!(v>0)){toast("You can't sell rares. Turn them in.");return 0;}
  removeBagAt(c,k);
  gone(id);
  if(id==="tent"&&!hasTent())live.tentWear=0;
  live.gold+=v;
  toast("Sold "+R.ITEMS[id].n+" +"+v+" gold");
  return v;
 }
 function turnIn(ci,k,t=0){
  if(typeof window!=="undefined"&&typeof window.turnIn==="function")return window.turnIn(ci,k,t);
  const c=live.party[ci],id=c&&c.bag[k];
  if(id==null)return {ok:false,reason:"missing"};
  if(!isTurnInOk(id))return {ok:false,reason:"not_accepted"};
  const q=stockMap(t);
  const h=q[id]||0;
  if(h+1>STOCK_CAP){toast("Stock full (30/30).");return {ok:false,reason:"full",id,h};}
  removeBagAt(c,k);
  gone(id);
  q[id]=h+1;
  toast("Turned in "+R.ITEMS[id].n+" (Stock "+q[id]+"/"+STOCK_CAP+")");
  return {ok:true,id,h:q[id]};
 }
 function poolSum(q,ids){return ids.reduce((s,id)=>s+(q[id]||0),0);}
 function takeFromPool(q,ids,need){
  if(poolSum(q,ids)<need)return false;
  let left=need;
  for(const id of ids){
   if(left<=0)break;
   const take=Math.min(q[id]||0,left);
   q[id]=(q[id]||0)-take;
   left-=take;
  }
  return true;
 }
 function upgradePlan(copy,t){
  if(typeof E.upgradePlan==="function")return E.upgradePlan(copy,t);
  if(!copy||!UPG_GOLD[copy.id])return {reason:"not_eligible"};
  if(copy.tav!==t)return {reason:"wrong_tavern"};
  const row=UPG_GOLD[copy.id],maxRanks=row[2]==null?2:3;
  const it=R.ITEMS[copy.id],isArm=it&&["chest","offhand","helmet"].includes(it.slot);
  const nextRank=copy.rank<maxRanks?copy.rank+1:null;
  const gold=nextRank?row[nextRank-1]:0;
  const partsCount=nextRank?(maxRanks===2?1:(nextRank===1?1:2)):0;
  const junkCount=nextRank&&isArm&&nextRank>1?1:0;
  const partsPool=TAV_PARTS[t]||[],junkPool=TAV_JUNK[t]||[],foodPool=TAV_FOODS[t]||[];
  const need={};
  if(partsCount)need._parts=partsCount;
  if(junkCount)need._junk=junkCount;
  if(nextRank)need._food=1;
  const rareId=TAV_RARE[t],spGold=row[3];
  const specials=copy.sp?[]:Object.values(SPECIALS).filter(s=>isArm?s.armour:!s.armour).map(s=>({id:s.id,name:s.name,desc:s.desc,gold:spGold,rare:rareId,rareName:R.ITEMS[rareId]?R.ITEMS[rareId].n:rareId}));
  const gain=RANK_GAIN[copy.id]||["ATK",1];
  return {nextRank,maxRanks,gold,need,food:nextRank?1:0,partsCount,partsPool,junkCount,junkPool,foodPool,gainStat:gain[0],gainPerRank:gain[1],specials};
 }
 function upgradeRank(uid,t){
  if(typeof window!=="undefined"&&typeof window.upgradeRank==="function")return window.upgradeRank(uid,t);
  const copy=copyByUid(uid);if(!copy)return {ok:false,reason:"not_found"};
  const plan=upgradePlan(copy,t);if(plan.reason)return {ok:false,reason:plan.reason};
  if(!plan.nextRank)return {ok:false,reason:"max_rank"};
  const q=stockMap(t);
  if(live.gold<plan.gold){toast("Not enough gold");return {ok:false,reason:"gold"};}
  if(poolSum(q,plan.partsPool)<plan.partsCount){toast("Not enough parts in tavern stock");return {ok:false,reason:"parts"};}
  if(plan.junkCount&&poolSum(q,plan.junkPool)<plan.junkCount){toast("Not enough junk in tavern stock");return {ok:false,reason:"junk"};}
  if(poolSum(q,plan.foodPool)<plan.food){toast("Not enough zone food in tavern stock");return {ok:false,reason:"food"};}
  live.gold-=plan.gold;
  takeFromPool(q,plan.partsPool,plan.partsCount);
  if(plan.junkCount)takeFromPool(q,plan.junkPool,plan.junkCount);
  takeFromPool(q,plan.foodPool,plan.food);
  copy.rank=plan.nextRank;
  toast("Upgraded "+copyLabel(copy.id,copy.uid)+"!");
  return {ok:true,copy};
 }
 function upgradeSpecial(uid,t,sp){
  if(typeof window!=="undefined"&&typeof window.upgradeSpecial==="function")return window.upgradeSpecial(uid,t,sp);
  const copy=copyByUid(uid);if(!copy)return {ok:false,reason:"not_found"};
  if(copy.sp)return {ok:false,reason:"has_special"};
  const plan=upgradePlan(copy,t);if(plan.reason)return {ok:false,reason:plan.reason};
  const spec=(plan.specials||[]).find(x=>x.id===sp);if(!spec)return {ok:false,reason:"bad_special"};
  const q=stockMap(t);
  if(live.gold<spec.gold){toast("Not enough gold");return {ok:false,reason:"gold"};}
  if((q[spec.rare]||0)<1){toast("Missing "+spec.rareName+" in tavern stock");return {ok:false,reason:"rare"};}
  live.gold-=spec.gold;
  q[spec.rare]--;
  copy.sp=sp;
  toast("Added "+spec.name+" to "+copyLabel(copy.id,copy.uid)+"!");
  return {ok:true,copy};
 }
 function commission(id,t){
  if(typeof window!=="undefined"&&typeof window.commission==="function")return window.commission(id,t);
  const meta=POTION_TIERS[id];if(!meta||meta.prices[t]==null)return {ok:false,reason:"not_stocked"};
  const q=stockMap(t);
  if((q[id]||0)>0)return {ok:false,reason:"in_stock"};
  const price=tierPrice(id,t);
  if(live.gold<price){toast("Not enough gold");return {ok:false,reason:"gold"};}
  for(const [k,n] of Object.entries(meta.need)){if((q[k]||0)<n){toast("Tavern stock short on "+(R.ITEMS[k]?R.ITEMS[k].n:k));return {ok:false,reason:"stock"};}}
  const who=addLoot(id);if(!who){toast("Nobody can carry that");return {ok:false,reason:"heavy"};}
  live.gold-=price;
  for(const [k,n] of Object.entries(meta.need))q[k]-=n;
  toast("Ordered "+meta.n+" ("+who+")");
  return {ok:true,id,who,price};
 }
 function cookFromStock(ings,t){
  if(cookTry.length>=3)return cookTry(ings,"t"+t,{kind:"stock",t});
  if(!ings||ings.length<2)return {err:"missing"};
  const q=stockMap(t),need={};
  ings.forEach(x=>{const id="i_"+x;need[id]=(need[id]||0)+1;});
  if(!Object.entries(need).every(([id,n])=>(q[id]||0)>=n))return {err:"missing"};
  const d=E.cook(ings);
  if(d&&!live.party.some(c=>R.canCarry(c,"d_"+d.id)))return {err:"heavy"};
  Object.entries(need).forEach(([id,n])=>{q[id]-=n;});
  if(!d)return {fail:true};
  giveDish("d_"+d.id);
  const learnt=!live.recipes[d.id];if(learnt)live.recipes[d.id]="earned";
  return {dish:d,learnt};
 }
 function craftFromStock(ids,t){
  if(craftTry.length>=2)return craftTry(ids,{kind:"stock",t});
  ids=(ids||[]).filter(Boolean);
  const q=stockMap(t),need=E.countOf(ids);
  if(ids.length<2||ids.length>E.CRAFT_BOXES||!ids.every(craftable))return {err:"count"};
  if(!Object.entries(need).every(([id,n])=>(q[id]||0)>=n))return {err:"missing"};
  const cr=E.craftMatch(ids),dish=craftDish(ids);
  if(cr&&!live.party.some(c=>R.canCarry(c,cr.out)))return {err:"heavy"};
  if(dish&&!live.party.some(c=>R.canCarry(c,"d_"+dish.id)))return {err:"heavy"};
  Object.entries(need).forEach(([id,n])=>{q[id]-=n;});
  live.crafts=live.crafts||{};
  if(cr){if(cr.out.startsWith("d_"))giveDish(cr.out);else addLoot(cr.out);const learnt=!live.crafts[cr.id];if(learnt)live.crafts[cr.id]="earned";return {craft:cr,kind:cr.id,item:cr.out,learnt};}
  if(dish){giveDish("d_"+dish.id);const learnt=!live.recipes[dish.id];if(learnt)live.recipes[dish.id]="earned";return {craft:{id:dish.id,n:dish.n,out:"d_"+dish.id,dish:true},dish,kind:"ration",item:"d_"+dish.id,learnt};}
  return {fail:"useless",kind:"useless",item:null};
 }
 return {STOCK_CAP,POTION_TIERS,RARES,SPECIALS,TAV_PARTS,TAV_JUNK,TAV_FOODS,TAV_RARE,stubItems,isFinished,isRare,isDynamicSell,isTurnInOk,tierPrice,tiersFor,stockMap,baseSell,dynSell,dynBuy,ensureCopies,copyByUid,isUpgraded,copyLabel,bagUidAt,equipUidAt,tagBagItem,bagEntries,findCopyHolder,buyItem,sellItem,turnIn,poolSum,upgradePlan,upgradeRank,upgradeSpecial,commission,cookFromStock,craftFromStock};
})();
function stackList(ci,fn,filter){const c=live.party[ci];return TAV.bagEntries(c).filter(s=>!filter||filter(s.id)).map(s=>({t:TAV.copyLabel(s.id,s.uid)+(s.n>1?" ×"+s.n:"")+" · "+E.sellPrice(s.id)+"g",d:{sell:s.id},fn:()=>fn(ci,s.uid?s.k:c.bag.lastIndexOf(s.id))}));}
const WAIT_UPDATE="Please wait for update to continue.";
const tavernLabels=t=>["Zone "+(t+1),"Shop","Zone "+(t+2)];
function zoneOpen(z){const cap=S.contentCap;if(cap&&cap.isZoneOpen)return cap.isZoneOpen(z);
 return z<=(window.SOTA_CONTENT_CAP?window.SOTA_CONTENT_CAP.DEFAULT.maxZone:5);}
function hubBlocked(){return !!(S.storyOpen&&S.storyOpen());}
/* t3335u E (playtest FIX 1): in the shop ONE tap on the talk box closes the whole talk (story.js is a locked file: it still goes one line
   per tap and ignores taps while a line types). The box hides at once; the talk is then run to its end at speed 0 by the box's own taps. */
const SHOP_TALK={busy:false,speed:24};
function endShopTalk(doc,s6,later){if(SHOP_TALK.busy||!s6||!s6.open())return false;SHOP_TALK.busy=true;const root=doc.documentElement,box=doc.getElementById("s6d");root.classList.add("s6shop-closing");s6.setSpeed(0);let n=0;
 const step=()=>{if(!s6.open()||n++>400){s6.setSpeed(SHOP_TALK.speed);root.classList.remove("s6shop-closing");SHOP_TALK.busy=false;return;}const l=s6.line();if(l&&!l.typing&&box)box.dispatchEvent(new PointerEvent("pointerdown",{bubbles:true,cancelable:true}));later(step,16);};step();return true;}
if(typeof document!=="undefined"&&document.addEventListener&&typeof PointerEvent==="function")document.addEventListener("pointerdown",e=>{if(!document.documentElement.classList.contains("s5shop-open"))return;const t=e.target;
 if(!t||!t.closest||!t.closest("#s6d .s6box")||t.closest(".s6btns button"))return;e.preventDefault();e.stopPropagation();endShopTalk(document,S.rpg&&S.rpg.s6,setTimeout);},true);

/* t2517u/t2564u: the tap that ends a talk or cut scene closes the dialogue box on pointerdown, then the browser's click from that same tap
   lands on the tavern button now under the finger (Zone 1 / Shop / Zone 2) and left the tavern. Remember whether each tap started while a
   scene was open, and let the tavern buttons ignore every click until 1500 ms have passed, or until a new pointerdown/touchstart begins
   after the talk has ended. A second synthetic click with no new touch must not open the save picker. */
let hubTapInStory=false,hubTapAt=0;
window.addEventListener("pointerdown",()=>{hubTapInStory=hubBlocked();hubTapAt=Date.now();},true);
function hubGhostClick(){return !!(hubTapInStory&&Date.now()-hubTapAt<1500);}
function leaveTavern(t,z){if(hubBlocked())return false;if(!zoneOpen(z)){
 if(S.rpg.s6&&S.rpg.s6.play)S.rpg.s6.play("wait-for-update",[["N","calm",WAIT_UPDATE]],{bg:tavernBg(t)});return false;}
 if(S.seamExit&&S.seams&&S.seams().some(s=>s.t===t)){/* t2565u: pick a slot, save there (taverns never use a tent), land on that side facing away. Cancel = stay, nothing moves */
  const before=()=>{const snap=S.mazeSnap?S.mazeSnap():null;S.seamExit(t,z);return ()=>{if(snap&&S.applyMaze)S.applyMaze(snap);};};
  savePicker("save",closeUI,()=>tavernScreen(t,false),before,{leave:()=>{before();closeUI();}});return true;}
 savePicker("save",closeUI,()=>tavernScreen(t,false),null,{leave:closeUI});return true;}
function tavernScreen(t,arrival=true){s5init();campVisit=null;const w=page("tavern");w.classList.add("s5scene","s5hub");w.style.backgroundImage='url("'+tavernBg(t)+'")';w.appendChild(head("Tavern "+(t+1)));
 const nav=el("div","s5hubnav");tavernLabels(t).forEach((label,i)=>{const b=tapBtn(label,()=>{if(hubBlocked()||hubGhostClick())return;if(i===1)buyScreen(t);else leaveTavern(t,i===0?t+1:t+2);},"small");b.dataset.hub=i;nav.appendChild(b);});w.appendChild(nav);portraitDock();
 if(arrival){live.party.forEach(c=>{c.hp=R.maxHp(c,hpMul());c.mp=R.maxMp(c);});h6("ownerVisit",t);h6("tavern",t);}}
/* t3335u item 3: leaving the shop goes straight back to the tavern (no save picker) */function leaveShop(t){tavernScreen(t,false);}
// t2445u/t2452u/t2453u/t2454u scene framing. Story pictures end at the top of the dialogue box (--s6top).
// t2522u/t2655u: in a tavern owner's shop the tabs sit in a bottom grid so the owner's background art shows and no tab covers
// the face. The owner's face and upper body (OWNER_BODY, fractions of the 528x516 art) are centred in the free area under the
// header/Gold line (and the party inset during a talk) and above the bottom tab row or the dialogue box. List screens
// (Recipes, Food, Craft, Sell, tent) keep the owner in a band under the gold line (--ownBand) and the list starts below it.
const OWNER_FACE=[[.36,.02,.72,.36],[.38,.01,.64,.32],[.38,.01,.64,.34],[.38,.03,.68,.38]],OWNER_AR=516/528;let frameLast=null;
const OWNER_BODY=OWNER_FACE.map(f=>[Math.max(0,f[0]-.14),f[1],Math.min(1,f[2]+.14),Math.min(.68,f[3]+.30)]);
function frameScenes(){const d=$("s6d"),root=document.documentElement,W=innerWidth,H=innerHeight;
 if(d){const b=d.querySelector(".s6box");if(b){const dr=d.getBoundingClientRect(),br=b.getBoundingClientRect();if(br.height)d.style.setProperty("--s6top",Math.max(60,Math.round(br.top-dr.top-6))+"px");}}
 const w=ov.querySelector(".s5shop");if(!w||ui===null){frameLast=null;root.classList.remove("s5shop-sub");return null;}
 const t=Math.max(0,Math.min(3,+(w.dataset.owner||0))),tb=w.querySelector(".s5tabs"),hd=w.querySelector(".s4head"),gd=w.querySelector(".s5gold");
 const gb=gd&&gd.getBoundingClientRect().width?gd.getBoundingClientRect().bottom:0,top0=Math.max(hd?hd.getBoundingClientRect().bottom:50,gb)+8;
 const tr=tb&&tb.getBoundingClientRect(),tabTop=tr&&tr.height?tr.top:H;if(tr&&tr.height)root.style.setProperty("--s5tabsH",Math.round(H-tr.top)+"px");
 const dlg=!!(d&&d.classList.contains("on")),box=dlg&&d.querySelector(".s6box"),boxTop=box?box.getBoundingClientRect().top:H,land=W>H,sub=!tb;
 let inset=null;if(dlg&&d.classList.contains("hasbg")){const iw=Math.round(land?Math.min(W*.3,320):Math.min(W*.42,200)),ar=frameScenes.ar||387/720,ih=Math.round(iw*ar),dr=d.getBoundingClientRect();
  inset={l:8,t:top0,r:8+iw,b:top0+ih};d.style.setProperty("--shopInsetX",(8-dr.left)+"px");d.style.setProperty("--shopInsetY",(top0-dr.top)+"px");d.style.setProperty("--shopInsetW",iw+"px");d.style.setProperty("--shopInsetH",ih+"px");}
 const x0=land&&inset?inset.r+8:8,x1=W-8,y0=(!land&&inset?inset.b:top0)+8;let y1;
 if(sub){const band=Math.round(Math.max(150,Math.min(land?H*.5:H*.36,360)));y1=y0+band;w.style.setProperty("--ownBand",Math.max(0,Math.round(y1+8-gb))+"px");
  /* t3335u E (playtest FIX 1): a talk in a shop list (Food, Recipes, Craft, Sell) sits inside the owner band above the list, never over it */
  root.classList.add("s5shop-sub");root.style.setProperty("--shopTalkB",Math.max(8,Math.round(H-y1))+"px");root.style.setProperty("--shopTalkH",Math.max(80,Math.round(y1-y0))+"px");}
 else{root.classList.remove("s5shop-sub");w.style.setProperty("--ownBand","0px");y1=Math.max(y0+60,Math.min(tabTop,boxTop)-8);}
 const f=OWNER_FACE[t],g=OWNER_BODY[t],gw=g[2]-g[0],gh=(g[3]-g[1])*OWNER_AR;
 const S=Math.min(Math.max(120,Math.min((x1-x0)/gw,(y1-y0)/gh)),land?H*1.1:W);/* never wider than the screen in portrait */
 const left=Math.round((x0+x1)/2-(g[0]+g[2])/2*S),top=Math.round(y0+Math.max(0,(y1-y0-gh*S)/2)-g[1]*S*OWNER_AR);
 w.style.setProperty("--ownS",Math.round(S)+"px auto");w.style.setProperty("--ownX",left+"px");w.style.setProperty("--ownY",top+"px");
 const R=q=>({l:left+q[0]*S,t:top+q[1]*S*OWNER_AR,r:left+q[2]*S,b:top+q[3]*S*OWNER_AR});
 /* WO-SA-TAVERN-UI v2 (Hephaestus ask-k2k2j4): on shop sub-screens the content under the Gold line starts below the whole keeper
    picture (art bottom = top + S*OWNER_AR), not only below the owner band, so no note, tab or row covers the scene art.
    Only --ownBand (the Gold line's bottom margin) grows; the art size and position above are unchanged. */
 if(sub){const artB=top+S*OWNER_AR,cur=parseFloat(w.style.getPropertyValue("--ownBand"))||0;w.style.setProperty("--ownBand",Math.max(cur,Math.round(artB+8-gb))+"px");}
 frameLast={owner:t,sub,face:R(f),body:R(g),area:{l:x0,t:y0,r:x1,b:y1},inset,art:{l:left,t:top,w:S,h:S*OWNER_AR}};return frameLast;}
{let q=0;const go=()=>{if(q)return;q=requestAnimationFrame(()=>{q=0;frameScenes();});};addEventListener("resize",go);
 if(typeof MutationObserver==="function"&&document.body)new MutationObserver(go).observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:["class","data-line"]});/* guarded: node test harnesses have no MutationObserver/Image */
 if(typeof Image==="function"){const im=new Image();im.onload=()=>{if(im.naturalWidth)frameScenes.ar=im.naturalHeight/im.naturalWidth;};im.src="art6/tavern/tavern-1-human.webp";}}
function shopPage(kind,t,title,back){const w=page(kind);w.classList.add("s5scene","s5shop");w.style.backgroundImage='url("art6/shop/owner-'+(t+1)+'.webp")';w.dataset.owner=t;
 document.documentElement.classList.add("s5shop-open");w.appendChild(head(title,back));return w;}
// Shop root Back and Done save, while subpages go up one screen.
function buyScreen(t,line=true){s5init();const w=shopPage("buy",t,E.KEEPERS[t].name+" · Shop",()=>leaveShop(t));goldLine(w);
 sideTabs(w,[["Recipes",null,()=>shopList(t,"recipes"),"recipes"],["Food",null,()=>shopList(t,"food"),"food"],["Craft",null,()=>shopList(t,"craft"),"craft"],["Sell",null,()=>sellScreen(t),"sell"],["Upgrade",null,()=>upgradeScreen(t),"upgrade"],["Cook & Brew",null,()=>tavernCookScreen(t,"cook"),"kitchen"],["Done",null,()=>leaveShop(t),"done"]]);
 if(line)h6("owner",t,"STOCK");}
function shopRow(w,label,data,fn,off){const o=el("button","s4opt s5row"+(off?" off":""));for(const k in data)o.dataset[k]=data[k];{const iid=data.buy||data.sell||data.commission||(data.recipe&&(R.ITEMS["d_"+data.recipe]?"d_"+data.recipe:data.recipe))||(data.tentb?"tent":null);if(iid)withIc(o,iid);}/* t2476u */o.appendChild(el("span","s4on",label));o.addEventListener("click",e=>{e.preventDefault();fn();});w.appendChild(o);return o;}
function shopList(t,kind){s5init();const st=E.stock(t),w=shopPage("shop-"+kind,t,{recipes:"Recipes",food:"Food",craft:"Craft"}[kind],()=>buyScreen(t,false));w.dataset.list=kind;goldLine(w);
 const q=TAV.stockMap(t),item=id=>{const pr=TAV.dynBuy(id,q[id]!=null?q[id]:3,t);return shopRow(w,R.ITEMS[id].n+" · "+pr+"g"+(q[id]!=null?" · Left "+q[id]:""),{buy:id},()=>{TAV.buyItem(id,t);shopList(t,kind);},live.gold<pr||q[id]===0);};
 if(kind==="recipes"){const l=E.recipesFor(t).filter(id=>!live.recipes[id]);if(!l.length)w.appendChild(el("div","s4note dim","You know all the recipes sold here."));
  l.forEach(id=>{const d=E.dish(id);shopRow(w,d.n+" · "+E.RECIPE_PRICE[d.tier]+"g",{recipe:id},()=>{buyRecipe(id);shopList(t,kind);},live.gold<E.RECIPE_PRICE[d.tier]);});}
 else if(kind==="food"){
  ["ration","potion","ether","salts"].forEach(item);
  const tiers=TAV.tiersFor(t);
  if(tiers.length){
   w.appendChild(el("div","s4lab","Potions"));
   tiers.forEach(id=>{
    const m=TAV.POTION_TIERS[id],pr=TAV.tierPrice(id,t),h=q[id]||0;
    if(h>0){shopRow(w,m.n+" · "+pr+"g · Left "+h+" · "+m.fx,{buy:id},()=>{TAV.buyItem(id,t);shopList(t,kind);},live.gold<pr);}
    else{
     const needOk=Object.entries(m.need).every(([k,n])=>(q[k]||0)>=n),needTxt=Object.entries(m.need).map(([k,n])=>(R.ITEMS[k]?R.ITEMS[k].n:k)+" "+(q[k]||0)+"/"+n).join(" + ");
     shopRow(w,"Order "+m.n+" · "+pr+"g · Left 0 ("+needTxt+")",{commission:id},()=>{TAV.commission(id,t);shopList(t,kind);},live.gold<pr||!needOk);
    }
   });
  }
  w.appendChild(el("div","s4lab","Ingredients"));
  st.ing.forEach(item);
 }
 else{w.appendChild(el("div","s4lab","Tent"));item("tent");shopRow(w,"‹ Build a tent from parts",{tentb:"1"},()=>tentScreen(t)).querySelector(".s4on").classList.add("s5more");
  w.appendChild(el("div","s4lab","Gear"));st.gear.forEach(item);/* t2793u: plain lockpick/rope off the shelf; worn gear stays */
  specialRows(w,t);
  if(st.parts.length){w.appendChild(el("div","s4lab","Parts"));st.parts.forEach(item);}
  w.appendChild(el("div","s4note dim","Dead warriors' gear is cheap but worse than new."));}}
// Sell & Turn in: lists every party member's bag (upgraded copies separated), with dynamic sell price and stock turn-in.
function sellScreen(t){s5init();const w=shopPage("sell",t,"Sell & Turn in",()=>buyScreen(t,false));goldLine(w);
 const q=TAV.stockMap(t);
 w.appendChild(el("div","s4note","Sell for gold, or turn in to fill the tavern's shelves."));
 let any=0;
 live.party.forEach((c,ci)=>{
  const entries=TAV.bagEntries(c);if(!entries.length)return;
  w.appendChild(el("div","s4lab",c.name));
  entries.forEach(x=>{
   any++;
   const id=x.id,canTurn=TAV.isTurnInOk(id),h=q[id]!=null?q[id]:0;
   const price=TAV.dynSell(id,h),noSell=!(price>0),bagIdx=x.uid?x.k:c.bag.lastIndexOf(id);
   const card=el("div","s5txcard");
   const top=el("div","s5txtop");
   withIc(top,id);
   top.appendChild(el("span","s5txname",TAV.copyLabel(id,x.uid)+(x.n>1?" ×"+x.n:"")));
   if(canTurn)top.appendChild(el("span","s5txstk","Left "+h+"/"+TAV.STOCK_CAP));
   card.appendChild(top);
   const acts=el("div","s5txacts");
   const sb=el("button","s4opt s5txbtn"+(noSell?" off":""),noSell?"Can't be sold":"Sell · "+price+"g");
   sb.type="button";sb.dataset.sell=id;sb.dataset.who=String(ci);if(x.uid)sb.dataset.uid=String(x.uid);
   sb.addEventListener("click",e=>{e.preventDefault();if(noSell){toast("You can't sell rares. Turn them in.");return;}TAV.sellItem(ci,bagIdx,t);sellScreen(t);});
   acts.appendChild(sb);
   if(canTurn){
    const full=h>=TAV.STOCK_CAP;
    const tb=el("button","s4opt s5txbtn s5turn"+(full?" off":""),full?"Shelves full":"Turn in");
    tb.type="button";tb.dataset.turnin=id;tb.dataset.who=String(ci);
    tb.addEventListener("click",e=>{e.preventDefault();TAV.turnIn(ci,bagIdx,t);sellScreen(t);});
    acts.appendChild(tb);
   }
   card.appendChild(acts);
   w.appendChild(card);
  });
 });
 if(!any)w.appendChild(el("div","s4note dim","You have nothing to sell or turn in."));}
// Upgrade tab: ranks and specials for gear bought at this tavern, drawing parts, junk, food and rares from tavern stock.
function upgradeScreen(t){s5init();const w=shopPage("upgrade",t,"Upgrade",()=>buyScreen(t,false));goldLine(w);
 const q=TAV.stockMap(t),gc=TAV.ensureCopies();
 w.appendChild(el("div","s4note","Upgrade gear bought here. It uses what's on the shelves."));
 const hereCopies=[],otherCopies=[];
 gc.list.forEach(cp=>{const h=TAV.findCopyHolder(cp.uid);if(!h)return;if(cp.tav===t)hereCopies.push({cp,h});else otherCopies.push({cp,h});});
 if(!hereCopies.length){
  w.appendChild(el("div","s4note dim","You have no gear bought here in a bag or worn. Buy shop gear in Craft first."));
 }
 hereCopies.forEach(({cp,h})=>{
  const plan=TAV.upgradePlan(cp,t);
  const card=el("div","s5upcard");card.dataset.upgcopy=String(cp.uid);
  const top=el("div","s5txtop");
  withIc(top,cp.id);
  top.appendChild(el("span","s5txname",TAV.copyLabel(cp.id,cp.uid)));
  top.appendChild(el("span","s5txstk",(h.where==="equip"?"Equipped":"Bag")+" · "+h.name+" · "+cp.rank+"/"+plan.maxRanks));
  card.appendChild(top);
  if(plan.nextRank){
   const pHave=TAV.poolSum(q,plan.partsPool),jHave=TAV.poolSum(q,plan.junkPool),fHave=TAV.poolSum(q,plan.foodPool);
   const pNames=plan.partsPool.map(id=>R.ITEMS[id]?R.ITEMS[id].n:id).join("/");
   const fNames=plan.foodPool.map(id=>R.ITEMS[id]?R.ITEMS[id].n:id).join("/");
   const jNames=plan.junkPool.map(id=>R.ITEMS[id]?R.ITEMS[id].n:id).join("/");
   const costs=el("div","s5upcosts");
   costs.appendChild(el("div","s5upchip"+(live.gold>=plan.gold?" ok":" no"),"Gold "+plan.gold+"g"));
   costs.appendChild(el("div","s5upchip"+(pHave>=plan.partsCount?" ok":" no"),"Parts "+plan.partsCount+" (Left "+pHave+": "+pNames+")"));
   if(plan.junkCount)costs.appendChild(el("div","s5upchip"+(jHave>=plan.junkCount?" ok":" no"),"Junk "+plan.junkCount+" (Left "+jHave+": "+jNames+")"));
   costs.appendChild(el("div","s5upchip"+(fHave>=plan.food?" ok":" no"),"Food "+plan.food+" (Left "+fHave+": "+fNames+")"));
   card.appendChild(costs);
   const canRank=live.gold>=plan.gold&&pHave>=plan.partsCount&&(!plan.junkCount||jHave>=plan.junkCount)&&fHave>=plan.food;
   const rb=el("button","s4opt s5txbtn s5upbtn"+(canRank?"":" off"),"Upgrade to +"+plan.nextRank+" (+"+plan.gainPerRank+" "+plan.gainStat+") · "+plan.gold+"g");
   rb.type="button";rb.dataset.upgrank=String(cp.uid);
   rb.addEventListener("click",e=>{e.preventDefault();TAV.upgradeRank(cp.uid,t);upgradeScreen(t);});
   card.appendChild(rb);
  }else{
   card.appendChild(el("div","s4sub","Fully upgraded (+"+cp.rank+" · +"+(cp.rank*plan.gainPerRank)+" "+plan.gainStat+")."));
  }
  if(cp.sp){
   const spObj=TAV.SPECIALS[cp.sp];
   card.appendChild(el("div","s5spdone","Special: "+(spObj?spObj.name+". "+spObj.desc:cp.sp)));
  }else if(plan.specials&&plan.specials.length){
   card.appendChild(el("div","s4sub","One special per item, any rank:"));
   plan.specials.forEach(sp=>{
    const rHave=q[sp.rare]||0,canSp=live.gold>=sp.gold&&rHave>=1;
    const sb=el("button","s4opt s5spbtn"+(canSp?"":" off"));sb.type="button";sb.dataset.upgsp=cp.uid+":"+sp.id;
    sb.appendChild(el("span","s5spname",sp.name+" · "+sp.gold+"g + 1 "+sp.rareName+" (Left "+rHave+")"));
    sb.appendChild(el("span","s5spdesc",sp.desc));
    sb.addEventListener("click",e=>{e.preventDefault();TAV.upgradeSpecial(cp.uid,t,sp.id);upgradeScreen(t);});
    card.appendChild(sb);
   });
  }
  w.appendChild(card);
 });
 if(otherCopies.length)w.appendChild(el("div","s4note dim",otherCopies.length+" piece"+(otherCopies.length===1?"":"s")+" bought at another tavern must be upgraded there."));}
// Tavern Cook, Craft & Brew screen: draws ingredients/parts from this tavern's stock; also commissions out-of-stock potion tiers.
let tavCookSel=[];
function tavernCookScreen(t,mode="cook"){s5init();const w=shopPage("tavern-cook",t,"Cook & Brew",()=>{tavCookSel=[];buyScreen(t,false);});goldLine(w);
 const q=TAV.stockMap(t);
 const nav=el("div","s5subnav");
 [["cook","Cook"],["craft","Brew & Craft"],["commission","Order"]].forEach(([k,lbl])=>{
  const b=el("button","s4opt s5subtab"+(mode===k?" sel":""),lbl);b.type="button";b.dataset.submode=k;
  b.addEventListener("click",e=>{e.preventDefault();tavernCookScreen(t,k);});nav.appendChild(b);
 });
 w.appendChild(nav);
 if(mode==="cook"){
  w.appendChild(el("div","s4note","Cook dishes from the tavern shelves. Pick 2 to 4 ingredients."));
  const have=Object.keys(q).filter(id=>q[id]>0&&R.ITEMS[id]&&R.ITEMS[id].slot==="ing").sort((a,b)=>R.ITEMS[a].n.localeCompare(R.ITEMS[b].n));
  const chips=el("div","s5chips");
  have.forEach(id=>{
   const x=id.slice(2),n=tavCookSel.filter(y=>y===x).length,b=el("button","s4bi s5chip"+(n?" sel":""),R.ITEMS[id].n+" ×"+q[id]+(n?" ("+n+")":""));
   b.dataset.taving=x;withIc(b,id);
   b.addEventListener("click",e=>{e.preventDefault();if(n<q[id]&&tavCookSel.length<4)tavCookSel.push(x);else tavCookSel=tavCookSel.filter(y=>y!==x);tavernCookScreen(t,"cook");});
   chips.appendChild(b);
  });
  if(!have.length)chips.appendChild(el("div","s4note dim","No ingredients on the tavern shelves. Turn in ingredients first."));
  w.appendChild(chips);
  const cb=tapBtn("Cook a dish"+(tavCookSel.length?" ("+tavCookSel.map(x=>R.ITEMS["i_"+x].n).join(" + ")+")":""),()=>{
   const r=TAV.cookFromStock(tavCookSel,t);tavCookSel=[];
   if(r.err)toast(r.err==="heavy"?"Nobody can carry the dish":"The tavern is short on ingredients");
   else if(r.fail)toast("That didn't work. The ingredients were used up.");
   else toast("Cooked "+r.dish.n+" at the tavern"+(r.learnt?"! Recipe learned.":""));
   tavernCookScreen(t,"cook");
  },"small");cb.dataset.tavcook="1";if(tavCookSel.length<2)cb.disabled=true;
  const row=el("div","s4row");row.appendChild(cb);w.appendChild(row);
  const known=E.DISHES.filter(d=>live.recipes[d.id]);
  if(known.length){
   w.appendChild(el("div","s4lab","Known recipes"));
   known.forEach(d=>{
    const ok=d.ing.every(x=>(q["i_"+x]||0)>=d.ing.filter(y=>y===x).length);
    const o=el("button","s4opt"+(ok?"":" off"));o.dataset.tavagain=d.id;
    o.appendChild(el("span","s4on",d.n+" · "+d.ing.map(x=>R.ITEMS["i_"+x].n+" ("+(q["i_"+x]||0)+")").join(", ")));
    o.addEventListener("click",e=>{e.preventDefault();if(!ok){toast("The tavern is short");return;}tavCookSel=d.ing.slice();tavernCookScreen(t,"cook");});
    w.appendChild(o);
   });
  }
 }else if(mode==="craft"){
  w.appendChild(el("div","s4note","Brew potions and craft items from the tavern shelves."));
  E.CRAFTS.forEach(cr=>{
   const ids=E.needList(cr.need),ok=Object.entries(cr.need).every(([id,n])=>(q[id]||0)>=n);
   const needTxt=Object.entries(cr.need).map(([id,n])=>(R.ITEMS[id]?R.ITEMS[id].n:id)+" "+(q[id]||0)+"/"+n).join(" + ");
   const card=el("div","s5txcard");
   const top=el("div","s5txtop");withIc(top,cr.out);top.appendChild(el("span","s5txname",cr.n));top.appendChild(el("span","s5txstk",cr.kind==="potion"?"Potion":"Craft"));card.appendChild(top);
   card.appendChild(el("div","s4sub",needTxt));
   const b=el("button","s4opt s5txbtn"+(ok?"":" off"),(cr.kind==="potion"?"Brew ":"Craft ")+cr.n);
   b.type="button";b.dataset.tavcraft=cr.id;
   b.addEventListener("click",e=>{e.preventDefault();const r=TAV.craftFromStock(ids,t);if(r.err)toast(r.err==="heavy"?"Nobody can carry that":"The tavern is short");else toast("Made "+cr.n+" at the tavern!");tavernCookScreen(t,"craft");});
   card.appendChild(b);w.appendChild(card);
  });
 }else{
  w.appendChild(el("div","s4note","Order a potion they're out of. It uses the tavern shelves and costs the shop price."));
  const tiers=TAV.tiersFor(t);
  if(!tiers.length){w.appendChild(el("div","s4note dim","Better potions are sold at later taverns."));}
  tiers.forEach(id=>{
   const m=TAV.POTION_TIERS[id],pr=TAV.tierPrice(id,t),h=q[id]||0;
   const needOk=Object.entries(m.need).every(([k,n])=>(q[k]||0)>=n);
   const needTxt=Object.entries(m.need).map(([k,n])=>(R.ITEMS[k]?R.ITEMS[k].n:k)+" "+(q[k]||0)+"/"+n).join(" + ");
   const card=el("div","s5txcard");
   const top=el("div","s5txtop");withIc(top,id);top.appendChild(el("span","s5txname",m.n+" · "+pr+"g"));top.appendChild(el("span","s5txstk","Left "+h));card.appendChild(top);
   card.appendChild(el("div","s4sub",m.fx+" · Needs: "+needTxt));
   if(h>0){
    const b=el("button","s4opt s5txbtn"+(live.gold>=pr?"":" off"),"Buy · "+pr+"g");b.type="button";b.dataset.buy=id;
    b.addEventListener("click",e=>{e.preventDefault();TAV.buyItem(id,t);tavernCookScreen(t,"commission");});card.appendChild(b);
   }else{
    const b=el("button","s4opt s5txbtn"+(live.gold>=pr&&needOk?"":" off"),"Order · "+pr+"g");b.type="button";b.dataset.commission=id;
    b.addEventListener("click",e=>{e.preventDefault();TAV.commission(id,t);tavernCookScreen(t,"commission");});card.appendChild(b);
   }
   w.appendChild(card);
  });
 }}
let campVisit=null;
// t2262u / t2266u: fixed painted seats, never extra race/class/gender bodies.
const CAMP_ART=Object.freeze({eating:"art6/camp/camp-eating.webp",injured:"art6/camp/camp-injured.webp",celebrating:"art6/camp/camp-celebrating.webp",arguing:"art6/camp/camp-arguing-weapons.webp"});
const SEAT_ORDER=["dwarf","human","elf","cat"];
function joinedCompanion(code){const def={Q:["quirky","Mira"],S:["scholar","Sorrel"],A:["angry","Brunn"]}[code];
 const party=live&&live.party||[];return party.slice(1).some(c=>c.role===def[0]||c.name===def[1])||!!(S.rpg&&S.rpg.s6&&S.rpg.s6.who&&S.rpg.s6.who(code));}
function partySeats(){const race=live&&live.party&&live.party[0]&&live.party[0].race||"human";
 return SEAT_ORDER.filter(r=>r===race||(r==="cat"&&joinedCompanion("Q"))||(r==="elf"&&joinedCompanion("S"))||(r==="dwarf"&&joinedCompanion("A")));}
function occupancyArt(path){const seats=partySeats();return seats.length===4?path:path.replace(/\.webp$/,"-"+seats.join("-")+".webp");}
function campArt(mood){return occupancyArt(CAMP_ART[mood]||CAMP_ART.celebrating);}
function tavernBg(t){const n=Math.max(1,Math.min(5,t+1)),path="art6/tavern-"+n+".webp";return partySeats().length===4?path:occupancyArt("art6/tavern/tavern-"+n+".webp");}
function weaponsDrawn(talk){if(!talk)return false;if(/weapon/i.test(talk.gate||""))return true;
 const text=(talk.lines||[]).map(l=>Array.isArray(l)?l[2]:l.text||"").join(" ")+" "+(talk.text||"");
 return /\b(?:weapons?|swords?|blades?|daggers?)\s+(?:are\s+|were\s+)?(?:drawn|out|unsheathed)\b|\b(?:draws?|drawing|unsheath(?:s|ing)?)\s+(?:(?:his|her|their|a|the)\s+)?(?:weapons?|swords?|blades?|daggers?)\b/i.test(text);}
function campMood(talk){if(weaponsDrawn(talk))return joinedCompanion("Q")||joinedCompanion("S")||joinedCompanion("A")?"arguing":"celebrating";
 const condition=talk&&talk.condition||"",story=live&&live.story||{};
 if(talk&&talk.gate==="cooked"||/cook|meal|rations?/i.test(condition)||campVisit&&campVisit.cooked||talk&&(story.lastMeal==="cooked"||story.lastMeal==="ration"))return "eating";
 if(talk&&(talk.gate==="hurt"||talk.gate==="close")||/beat[ -]up/i.test(condition)||live&&live.party.some(c=>c.hp>0&&c.hp<R.maxHp(c,hpMul())))return "injured";
 return "celebrating";}
function campBg(talk){return campArt(campMood(talk));}

function campArrive(k,why,cooked){flushCampNotes(k);/* t3265u (Jeremy): the camp talk picker fires on its own at camp arrival and at every rest; no Talk tab. Falls back to the old camp chain only where it ran before (a cooked rest); arrival and plain rest stay quiet, as today. */
 try{const TP=window.TalkPicker;if(TP&&typeof TP.campAuto==="function"&&TP.campAuto(k,why||"arrive"))return;}catch(e){console.error(e);}
 if(why==="rest"&&cooked)h6("camp",k);}
function campRest(k){s5init();live.party.forEach(c=>{c.mp=R.maxMp(c);});/* t3078u (Jeremy): sleeping at camp restores mana only; HP is never restored by rest */
 const cooked=campVisit&&campVisit.k===k&&campVisit.cooked;campScreen(k);
 if(cooked){const meal=campVisit.meal;campVisit.cooked=false;if(meal)h6("meal",R.ITEMS["d_"+meal.id],meal.fx);campArrive(k,"rest",true);}else campArrive(k,"rest",false);toast("Party rested. Mana restored. Sleeping does not heal: eat food, drink a health potion, or have Sorrel heal you to recover health.");}
function campScreen(k){s5init();if(!campVisit||campVisit.k!==k)campVisit={k,cooked:false,meal:null};const w=page("camp");w.classList.add("s5scene","s5camp");w.style.backgroundImage='url("'+campBg()+'")';w.appendChild(head("Camp "+(k+1)));
 if(k===0&&live&&!live.campTut){live.campTut="shown";tutStep=1;}/* t2356u: first-camp lesson, once per save */
 const cb=tapBtn("Craft",()=>{craftReset();craftLast=null;craftPop(k);},"small s5craftb");cb.dataset.craftopen="1";w.appendChild(cb);
 w.appendChild(el("div","s4note",hasTent()?"Tents: "+haveN("tent")+". Each tent is good for 1 save at a camp.":"No tent: you can still cook, craft and rest here. You need a tent to save at camp."));
 sideTabs(w,[["Cook",null,()=>cookScreen("c"+k),"cook"],["Eat",null,()=>eatScreen(k),"eat"],["Rest",null,()=>campRest(k),"rest"],["Save",null,()=>campSave(k),"save"],["Return",null,closeUI,"return"]]);if(k===0)tutDraw();portraitDock();}
// t2778u/t2779u/t2780u: camp Eat tab. A picker of COOKED dishes only (no rations, potions, crafted food or ingredients) from the party's bags,
// labelled with whose bag when more than one bag has dishes. Picking one takes ONE dish out of that bag and feeds the whole party.
function buffText(b){const o=[];if(b.str)o.push("+"+b.str+"% strength");if(b.sta)o.push("+"+b.sta+"% stamina");return o.join(", ");}
function mealLine(c){const b=c.buff;return b&&b.meal?b.n+": "+buffText(b)+" until the next meal or a tavern":"No meal buff";}
function cookedChoices(){const out=[];live.party.forEach((c,ci)=>E.stacks(c.bag).forEach(s=>{const it=R.ITEMS[s.id];if(it&&it.slot==="dish")out.push({ci,id:s.id,n:s.n});}));return out;}
/* t3078u (Jeremy): portrait camp + tavern menus. The painted scene (::after, contain, from index.html) is framed whole in a
   stage between the compact header/note and a bottom action dock, so no button, tab or note sits on the art. Landscape is untouched. */
function portraitDock(){if(typeof window==="undefined"||typeof innerWidth==="undefined"||typeof innerHeight==="undefined"||typeof document==="undefined"||!document.documentElement||!ov||typeof ov.querySelector!=="function")return;const root=document.documentElement,w=ov.querySelector(".s4page");
 const camp=ui==="camp"&&w&&w.classList.contains("s5camp"),tav=ui==="tavern"&&w&&w.classList.contains("s5hub");
 if((!camp&&!tav)||innerWidth>=innerHeight){root.classList.remove("s5pdock");return;}
 root.classList.add("s5pdock");
 const set=(k,v)=>w.style.setProperty(k,Math.round(v)+"px");
 const dock=w.querySelector(camp?".s5tabs":".s5hubnav");
 if(typeof requestAnimationFrame!=="function"||!dock||typeof dock.getBoundingClientRect!=="function")return;
 requestAnimationFrame(()=>{if(!dock||!dock.isConnected)return;const dr=dock.getBoundingClientRect();if(!dr.height)return;
  let top=0;w.querySelectorAll(":scope > .s4head, :scope > .s4note, :scope > .s5craftb, :scope > .s5tut").forEach(e=>{if(typeof e.getBoundingClientRect!=="function")return;const r=e.getBoundingClientRect();if(r.height)top=Math.max(top,r.bottom);});
  set("--s5dockH",innerHeight-dr.top);document.documentElement.style.setProperty("--s5dockH",Math.round(innerHeight-dr.top)+"px");set("--s5artT",top+8);set("--s5artB",innerHeight-dr.top+8);});}
if(typeof addEventListener==="function")addEventListener("resize",()=>{if((typeof document!=="undefined"&&document.documentElement&&document.documentElement.classList.contains("s5pdock"))||ui==="camp"||ui==="tavern"){if(ui==="camp"&&$("s5tut"))tutDraw();else portraitDock();}});
function eatScreen(k){s5init();const w=page("eat");w.classList.add("s5scene","s5camp");w.style.backgroundImage='url("'+campArt("eating")+'")';w.appendChild(head("Eat",()=>campScreen(k)));
 w.appendChild(el("div","s4note","Pick a cooked dish. One dish feeds the whole party. Its buff lasts until the next meal or a tavern."));
 const ls=el("div","s5meals");ls.id="s5meals";live.party.forEach((c,ci)=>{const r=el("div","s4sub s5meal",c.name+" · "+mealLine(c));r.dataset.mealbuff=String(ci);r.dataset.meal=c.buff&&c.buff.meal||"";ls.appendChild(r);});w.appendChild(ls);
 const ch=cookedChoices(),bags=new Set(ch.map(x=>x.ci)).size;
 if(!ch.length){const n=el("div","s4note","No cooked dishes in your bags. Cook one first.");n.dataset.nodish="1";w.appendChild(n);return;}
 ch.forEach(x=>{const it=R.ITEMS[x.id],d=E.dish(it.dish),b=tapBtn(it.n+(x.n>1?" ×"+x.n:"")+(bags>1?" ("+live.party[x.ci].name+"'s bag)":"")+" · "+E.fxText(d.fx),()=>eatCooked(k,x.ci,x.id),"wide");b.dataset.eatdish=x.id;b.dataset.bag=String(x.ci);if(typeof withIc==="function")withIc(b,x.id);w.appendChild(b);});}
function eatCooked(k,ci,id){const c=live.party[ci],it=R.ITEMS[id],j=c&&it&&it.slot==="dish"?c.bag.lastIndexOf(id):-1;if(j<0){toast("That dish is not in that bag.");eatScreen(k);return false;}
 bagSplice(c,j);gone(id);partyMeal(id);eatScreen(k);toast("The party ate "+it.n+".");return true;}
// t2446u/t2449u/t2450u: saving at a camp is a choice. Already pitched here (t2356u): free, straight to the slot picker. Otherwise it asks
// "Use 1 tent to save?" first; without a tent it says how to get one. The tent is only used when a slot is actually written.
function campPitched(){const p=S.state();return !!(save&&save.at&&save.at.x===p.x&&save.at.y===p.y);}
function campSave(k,done){if(!live)return;const free=campPitched(),p=S.state();const old=$("s5tentask");if(old)old.remove();
 const refill=()=>{const was=live.party.map(c=>[c.hp,c.mp]);live.party.forEach(c=>{c.mp=R.maxMp(c);});/* t3078u: tent save restores mana only, never HP */return ()=>live.party.forEach((c,j)=>{c.hp=was[j][0];c.mp=was[j][1];});};
 const pick=()=>savePicker("save",()=>{campScreen(k);toast("Game saved at "+placeName(p.x,p.y)+". Mana restored; sleeping does not heal"+(free?". Tent already pitched here: no tent used.":". 1 tent used."));if(done)done();},()=>campScreen(k),refill);/* t2451u: refill + tent + slot write happen together on picking a slot */
 if(free){pick();return;}
 const d=el("div","s5pop");d.id="s5tentask";d.setAttribute("role","dialog");
 if(!hasTent()){d.appendChild(el("div","s4note","You need a tent to save at a camp. Make one with Craft: 1 Spider silk + 1 Boar hide. Tavern shops sell them too."));const okb=tapBtn("OK",()=>d.remove(),"small");okb.dataset.tentok="1";d.appendChild(okb);ov.appendChild(d);return;}
 d.appendChild(el("div","s4note","Use 1 tent to save? You have "+haveN("tent")+"."));const r=el("div","s4row");
 const y=tapBtn("Yes, use 1 tent",()=>{d.remove();pick();},"small");y.dataset.tentyes="1";const n=tapBtn("No",()=>d.remove(),"small");n.dataset.tentno="1";r.append(y,n);d.appendChild(r);ov.appendChild(d);}
function foodTree(back){const out=[];live.party.forEach((c,ci)=>E.stacks(c.bag).forEach(s=>{const it=R.ITEMS[s.id];if(it.slot==="dish"||s.id==="ration")out.push({t:it.n+(s.n>1?" ×"+s.n:"")+" ("+c.name+")",d:{food:s.id},kids:()=>live.party.map(m=>({t:"Feed "+m.name,fn:()=>{const k=c.bag.lastIndexOf(s.id);if(k<0)return;bagSplice(c,k);gone(s.id);eatDish(m,s.id);toast(m.name+" ate "+it.n);back();}}))});}));return out.length?out:[{t:"No food",off:true}];}
let cookSel=[];
function cookScreen(where){s5init();const k=where&&where[0]==="c"?+where.slice(1):Math.max(0,campIdx(S.state().x,S.state().y));where="c"+k;const back=()=>campScreen(k);const w=page("cook");w.classList.add("s5scene","s5camp");w.style.backgroundImage='url("'+campArt("eating")+'")';w.appendChild(head("Cooking",()=>{cookSel=[];back();}));
 w.appendChild(tapBtn("Cooking guide",()=>cookbook(()=>cookScreen(where)),"small"));
 const have=E.stacks(live.party.flatMap(c=>c.bag)).filter(s=>R.ITEMS[s.id].slot==="ing");
 w.appendChild(el("div","s4note","Pick 2 to 4 ingredients, then cook. A wrong mix ruins them and teaches nothing."));
 const chips=el("div","s5chips");have.forEach(s=>{const x=s.id.slice(2),n=cookSel.filter(y=>y===x).length,b=el("button","s4bi s5chip"+(n?" sel":""),R.ITEMS[s.id].n+" ×"+s.n+(n?" ("+n+")":""));b.dataset.ing=x;withIc(b,s.id);
  b.addEventListener("click",e=>{e.preventDefault();if(n<s.n&&cookSel.length<4)cookSel.push(x);else cookSel=cookSel.filter(y=>y!==x);cookScreen(where);});chips.appendChild(b);});
 if(!have.length)chips.appendChild(el("div","s4note dim","No ingredients. Monsters drop food, taverns sell it."));w.appendChild(chips);
 const row=el("div","s4row");const cb=tapBtn("Cook"+(cookSel.length?" ("+cookSel.map(x=>R.ITEMS["i_"+x].n).join(" + ")+")":""),()=>{const r=cookTry(cookSel,where);cookSel=[];
  if(r.err)toast(r.err==="heavy"?"Nobody can carry the dish":"Missing ingredients");else if(r.fail)toast("That didn't work. The ingredients are ruined.");else toast("You cooked "+r.dish.n+(r.learnt?"! Recipe added to your guide.":""));cookScreen(where);},"small");cb.id="s5cook";if(cookSel.length<2)cb.disabled=true;row.appendChild(cb);w.appendChild(row);
 const known=E.DISHES.filter(d=>live.recipes[d.id]);if(known.length){w.appendChild(el("div","s4lab","Known recipes"));known.forEach(d=>{const ok=d.ing.every(x=>haveN("i_"+x)>=d.ing.filter(y=>y===x).length),o=el("button","s4opt"+(ok?"":" off"));o.dataset.again=d.id;
  o.appendChild(el("span","s4on",d.n+" · "+d.ing.map(x=>R.ITEMS["i_"+x].n).join(", ")));o.addEventListener("click",e=>{e.preventDefault();if(!ok){toast("Missing ingredients");return;}cookSel=d.ing.slice();cookScreen(where);});w.appendChild(o);});}}
// ---- Jeremy t2345u/t2347u/t2348u: camp crafting pop-up (Craft button at the top of every camp, tent or not).
// 4 boxes, each holds ONE single item. Picking a second copy fills the next empty box. Crafting uses up every box. ----
let craftBox=[null,null,null,null],craftAt=null,craftPicking=false,craftLast=null,craftK=0;
function craftable(id){const it=R.ITEMS[id];return !!it&&!it.rare&&(it.slot==="part"||it.slot==="ing");}
function craftLeft(id){return haveN(id)-craftBox.filter(x=>x===id).length;}
function craftChoices(){return [...new Set(live.party.flatMap(c=>c.bag))].filter(craftable).map(id=>({id,n:craftLeft(id)})).filter(x=>x.n>0);}
function craftPut(id){if(!craftable(id)||craftLeft(id)<=0)return -1;const i=craftAt!=null&&!craftBox[craftAt]?craftAt:craftBox.indexOf(null);if(i<0)return -1;craftBox[i]=id;craftAt=null;return i;}
function craftClear(i){if(i>=0&&i<craftBox.length)craftBox[i]=null;}
function craftReset(){craftBox=[null,null,null,null];craftAt=null;craftPicking=false;}
function craftFill(ids){if(ids.length>E.CRAFT_BOXES)return false;const need=E.countOf(ids);if(!Object.keys(need).every(id=>haveN(id)>=need[id]))return false;craftReset();ids.forEach((id,i)=>craftBox[i]=id);return true;}
/* t3335u item 4: only ingredients (i_*) and a known dish set (order free, E.cook sorts) */
function craftDish(ids){return ids.length&&ids.every(id=>typeof id==="string"&&id.startsWith("i_"))?E.cook(ids.map(id=>id.slice(2))):null;}
/* t3335u item 4: an old save may list a dish set as a failed or odd craft mix; drop those so the warning and the odd list stay true */
function cleanDishMixes(){["failedMixes","oddMixes"].forEach(k=>{const m=live[k];if(!m)return;Object.keys(m).forEach(key=>{if(craftDish(key.split("+")))delete m[key];});});}
function craftTry(ids,src){s5init();ids=(ids||[]).filter(Boolean);const need=E.countOf(ids),fromStock=src&&src.kind==="stock";
 if(ids.length<2||ids.length>E.CRAFT_BOXES||!ids.every(craftable))return {err:"count"};
 const cr=E.craftMatch(ids),dish=craftDish(ids);
 if(fromStock){
  const q=shopCounts(src.t|0);
  if(!Object.keys(need).every(id=>(q[id]||0)>=need[id]))return {err:"missing"};
  if(cr&&!live.party.some(c=>R.canCarry(c,cr.out)))return {err:"heavy"};
  if(dish&&!live.party.some(c=>R.canCarry(c,"d_"+dish.id)))return {err:"heavy"};
  if(!E.stockTake(q,need))return {err:"missing"};
 }else{
  if(!Object.keys(need).every(id=>haveN(id)>=need[id]))return {err:"missing"};
  if(cr&&!live.party.some(c=>R.canCarry(c,cr.out)))return {err:"heavy"};
  if(dish&&!live.party.some(c=>R.canCarry(c,"d_"+dish.id)))return {err:"heavy"};
  ids.forEach(id=>takeOne(id));
 }
 live.crafts=live.crafts||{};live.failedMixes=live.failedMixes||{};live.oddMixes=live.oddMixes||{};const key=E.mixKey(ids);
 if(cr){if(cr.out.startsWith("d_"))giveDish(cr.out);else addLoot(cr.out);const learnt=!live.crafts[cr.id];if(learnt)live.crafts[cr.id]="earned";return {craft:cr,kind:cr.id,item:cr.out,learnt};}
 /* t3335u item 4: a cooking recipe's ingredients in the Craft boxes (any order) make that dish, the same as Cook; it is saved in the cookbook */
 if(dish){if(campVisit){campVisit.cooked=true;campVisit.meal=dish;}giveDish("d_"+dish.id);const learnt=!live.recipes[dish.id];if(learnt)live.recipes[dish.id]="earned";return {craft:{id:dish.id,n:dish.n,out:"d_"+dish.id,dish:true},dish,kind:"ration",item:"d_"+dish.id,learnt};}
 const kind=E.craftFail(ids);if(kind==="useless"){live.failedMixes[key]=ids.slice().sort();return {fail:kind,kind,item:null};}
 const item=E.FAIL_ITEM[kind],who=addLoot(item);live.oddMixes[key]={ids:ids.slice().sort(),kind};return {fail:kind,kind,item,lost:!who};}
function craftIdsText(ids){return ids.map(id=>R.ITEMS[id]?R.ITEMS[id].n:id).join(" + ");}
function craftNeedText(cr){return craftIdsText(E.needList(cr.need));}
function craftMsg(r){if(r.craft)return "You made "+r.craft.n+"!"+(r.learnt?(r.dish?" Recipe saved in your cookbook.":" Recipe saved in your journal."):"");
 if(r.item)return "Something odd came out: "+R.ITEMS[r.item].n+". "+E.badText(r.item)+"."+(r.lost?" No room in any bag, so it was left behind.":"");
 return "Nothing useful came out. The mix is saved under Failed recipes.";}
// 8-bit picture of the result: square pixels on a small canvas (pixel art like the fight sprites; no painted art)
function drawPix(cv,kind){const a=E.pixelArt(kind),n=a.rows.length,z=6;cv.width=cv.height=n*z;const g=cv.getContext&&cv.getContext("2d");if(!g||!g.fillRect)return 0;if(g.clearRect)g.clearRect(0,0,n*z,n*z);let cnt=0;
 a.rows.forEach((row,y)=>{for(let x=0;x<row.length;x++){const col=a.pal[row[x]];if(row[x]==="."||!col)continue;g.fillStyle=col;g.fillRect(x*z,y*z,z,z);cnt++;}});return cnt;}
function craftPop(k){s5init();if(k!=null)craftK=k;campScreen(craftK);const old=$("s5craftpop");if(old)old.remove();
 const p=el("div","s5pop s5craftpop");p.id="s5craftpop";p.setAttribute("role","dialog");p.appendChild(el("div","s4lab","Craft"));
 p.appendChild(el("div","s4note","Tap a box to add a part or ingredient. Tap a full box to empty it. 2 to 4 items. Everything in the boxes is used up."));
 const boxes=el("div","s5cboxes");craftBox.forEach((id,i)=>{const b=el("button","s4bi s5cbox"+(id?" full":"")+(craftAt===i?" sel":""),id?R.ITEMS[id].n:"+");b.dataset.cbox=i;if(id){b.dataset.item=id;withIc(b,id);}
  b.addEventListener("click",e=>{e.preventDefault();if(craftBox[i]){craftClear(i);craftAt=null;}else{craftAt=i;craftPicking=true;}craftLast=null;craftPop();});boxes.appendChild(b);});p.appendChild(boxes);
 if(!craftBox.includes(null))craftPicking=false;
 if(craftPicking){const pk=el("div","s5cpick");pk.id="s5cpick";const ch=craftChoices();if(!ch.length)pk.appendChild(el("div","s4note dim","No parts or ingredients left. Monsters drop them."));
  ch.forEach(({id,n})=>{const b=el("button","s4bi s5chip",R.ITEMS[id].n+" ×"+n);b.dataset.cpick=id;withIc(b,id);b.addEventListener("click",e=>{e.preventDefault();craftPut(id);craftPop();});pk.appendChild(b);});p.appendChild(pk);}
 const filled=craftBox.filter(Boolean),fm=live.failedMixes||{};if(filled.length>=2&&fm[E.mixKey(filled)]){const wn=el("div","s4note bad","You tried this mix before. Nothing useful came out.");wn.dataset.triedfail="1";p.appendChild(wn);}
 const go=tapBtn("Craft",()=>{const r=craftTry(craftBox.filter(Boolean));if(r.err){toast(r.err==="heavy"?"Nobody can carry that":r.err==="count"?"Put 2 to 4 items in the boxes":"Missing items");craftPop();return;}craftLast=r;craftReset();if(tutStep&&r.craft&&r.craft.id==="tent")tutStep=4;toast(craftMsg(r));craftPop();},"small");go.id="s5craft";if(filled.length<2)go.disabled=true;p.appendChild(go);
 if(craftLast){const res=el("div","s5cres");const cv=el("canvas");cv.id="s5craftpic";cv.dataset.result=craftLast.kind;cv.dataset.px=drawPix(cv,craftLast.kind);res.appendChild(cv);res.appendChild(el("div","s4note",craftMsg(craftLast)));p.appendChild(res);}
 const known=E.CRAFTS.filter(c=>live.crafts&&live.crafts[c.id]),odd=Object.entries(live.oddMixes||{});
 if(known.length||odd.length){p.appendChild(el("div","s4lab","Known recipes"));
  known.forEach(cr=>{const o=tapBtn(cr.n+" · "+craftNeedText(cr),()=>{if(!craftFill(E.needList(cr.need))){toast("Missing items in your bags");return;}craftLast=null;craftPop();},"small wide");o.dataset.known=cr.id;p.appendChild(o);});
  odd.forEach(([key,m])=>{const o=tapBtn(R.ITEMS[E.FAIL_ITEM[m.kind]].n+" · "+craftIdsText(m.ids),()=>{if(!craftFill(m.ids)){toast("Missing items in your bags");return;}craftLast=null;craftPop();},"small wide");o.dataset.oddmix=key;p.appendChild(o);});}
 const cl=tapBtn("Close",()=>{craftReset();craftLast=null;p.remove();if(craftK===0)tutDraw();},"small");cl.dataset.craftclose="1";p.appendChild(cl);ov.appendChild(p);if(craftK===0)tutDraw();return p;}
// ---- Jeremy t2356u/t2357u: first-camp lesson (Camp 1, once; live.campTut is kept in the save). The player crafts the tent
// themselves (1 spider silk + 1 boar hide from the starting kit); nothing is handed over. Then Save uses exactly 1 tent. ----
let tutStep=0;
function tutDraw(){const old=$("s5tut");if(old)old.remove();{const p0=$("s5craftpop");if(p0&&p0.style){p0.style.maxHeight="";p0.style.top="";}}ov.querySelectorAll(".s5hl").forEach(e=>e.classList.remove("s5hl"));if(!tutStep||!live||ui!=="camp"){portraitDock();return;}/* t3078u: lesson over, the art stage grows back */
 const pop=$("s5craftpop"),t=el("div","s5tut");t.id="s5tut";t.setAttribute("role","dialog");let step,txt,hl=null;
 if(tutStep===4){step=4;txt="You made a tent! You can only save at camping spots, only with a tent in your bag, and each save uses one tent.";}
 else if(!pop){step=1;txt="Tap Craft at the top. Crafting turns monster parts and food into useful things.";hl=ov.querySelector("[data-craftopen]");}
 else if(craftBox.includes("p_silk")&&craftBox.includes("p_hide")&&craftBox.filter(Boolean).length===2){step=3;txt="Now press Craft to make your tent.";hl=pop.querySelector("#s5craft");}
 else{step=2;txt="Tap a box and put in 1 Spider silk. Then put 1 Boar hide in the next box.";hl=pop.querySelector(".s5cboxes");}
 t.dataset.step=step;t.appendChild(el("div","s4lab","Camp lesson · step "+step+" of 4"));t.appendChild(el("div","s4note",txt));
 const row=el("div","s4row");
 if(step===4){const sv=tapBtn("Save",()=>{const cp=$("s5craftpop");if(cp)cp.remove();campSave(0,()=>{tutStep=0;campScreen(0);});},"small");sv.dataset.tutsave="1";row.appendChild(sv);hl=sv;}
 const sk=tapBtn(step===4?"Done":"Skip",()=>{tutStep=0;tutDraw();},"small");sk.dataset.tutskip="1";row.appendChild(sk);t.appendChild(row);
 const pg=ov.querySelector(":scope > .s5camp"),dockOn=pg&&typeof innerWidth!=="undefined"&&typeof innerHeight!=="undefined"&&innerWidth<innerHeight;/* t3078u: portrait camp puts the lesson in the page flow under the header/note, never on the painting */
 if(dockOn){const nt=pg.querySelector(":scope > .s4note");if(nt&&nt.after)nt.after(t);else pg.appendChild(t);}else ov.appendChild(t);if(hl)hl.classList.add("s5hl");
 /* t2437u QA: on short screens (360x640) the lesson panel covered the pop-up's Close; the pop-up now ends above the panel and scrolls inside */
 if(dockOn&&pop&&pop.style&&t.getBoundingClientRect){/* portrait: the Craft pop-up starts below the lesson and ends above the bottom dock */
  const tb=t.getBoundingClientRect().bottom,dk=pg.querySelector(".s5tabs"),db=dk&&dk.getBoundingClientRect?dk.getBoundingClientRect().top:innerHeight;
  if(tb){pop.style.top=Math.ceil(tb+8)+"px";if(db){const room=Math.floor(db-8-(tb+8));pop.style.maxHeight=Math.max(120,room)+"px";const over=pop.getBoundingClientRect().bottom-(db-8);/* padding and border sit outside max-height */if(over>0)pop.style.maxHeight=Math.max(120,room-Math.ceil(over))+"px";}}}
 else if(pop&&pop.style&&pop.getBoundingClientRect&&t.getBoundingClientRect){const pr=pop.getBoundingClientRect(),tr=t.getBoundingClientRect();if(tr.height&&pr.bottom>tr.top-6){const mh=Math.floor(tr.top-6-pr.top);pop.style.maxHeight=Math.max(120,mh)+"px";const over=pop.getBoundingClientRect().bottom-(tr.top-6);/* padding and border sit outside max-height */if(over>0)pop.style.maxHeight=Math.max(120,mh-Math.ceil(over))+"px";}}
 portraitDock();}
function cookbook(back){s5init();const w=page("cookbook");w.appendChild(head("Cooking guide",back||partyScreen));const n=Object.keys(live.recipes).length;w.appendChild(el("div","s4note",n+" of 20 recipes · ✎ cooked yourself · ◉ bought"));
 const g=el("div","s5book");E.DISHES.forEach((d,i)=>{const how=live.recipes[d.id],c=el("div","s5rc"+(how?" known "+how:""));c.dataset.rc=d.id;
  if(how){c.appendChild(el("b","",(how==="earned"?"✎ ":"◉ ")+d.n));c.appendChild(el("div","s4sub",d.ing.map(x=>R.ITEMS["i_"+x].n).join(" + ")));c.appendChild(el("div","s4sub s5fx",E.fxText(d.fx)+" · "+E.TIERN[d.tier]));c.appendChild(el("div","s4sub dim",how==="earned"?"learned by cooking":"bought at a tavern"));}
  else{c.appendChild(el("b","dim",(i+1)+". ? ? ?"));c.appendChild(el("div","s4sub dim","not learned"));}g.appendChild(c);});w.appendChild(g);}
function tentScreen(t){s5init();const w=shopPage("tent",t,"Build a tent",()=>shopList(t,"craft"));goldLine(w);
 w.appendChild(el("div","s4note","A tent weighs nothing. You need one to save at a camp. Each tent is good for 1 save at a camp. Taverns save for free. Tents owned: "+haveN("tent")+"."));
 const bt=tapBtn("Buy a tent · "+E.TENT.buy+" gold",()=>{buy("tent");tentScreen(t);},"small");bt.dataset.buytent="1";if(live.gold<E.TENT.buy)bt.classList.add("off");const br0=el("div","s4row");br0.appendChild(bt);w.appendChild(br0);
 w.appendChild(el("div","s4lab","Or build one: parts + "+E.TENT.fee+" gold fee"));const need=tentNeed();
 need.forEach(x=>{const P=E.PARTS[x.id],z=P[2],r=el("div","s4st s5need"+(x.have>=x.n?" ok":""));r.dataset.need=x.id;withIc(r,x.id);r.appendChild(el("span","s4k",R.ITEMS[x.id].n+" ("+(z.length===1?"only zone "+z[0]:"zones "+z[0]+"-"+z[z.length-1])+")"));r.appendChild(el("span","s4v",Math.min(x.have,x.n)+" / "+x.n));w.appendChild(r);});
 const ok=need.every(x=>x.have>=x.n),row=el("div","s4row"),sj=spareJunk().reduce((s,id)=>s+E.sellPrice(id),0);
 const b1=tapBtn("Build, pay "+E.TENT.fee+" gold",()=>{buildTent(false);tentScreen(t);},"small");b1.dataset.build="gold";const b2=tapBtn("Build, pay with junk",()=>{buildTent(true);tentScreen(t);},"small");b2.dataset.build="junk";
 if(!ok){b1.classList.add("off");b2.classList.add("off");}row.appendChild(b1);row.appendChild(b2);w.appendChild(row);w.appendChild(el("div","s4note dim","Spare junk you carry is worth "+sj+" gold toward the fee."+(t>=2?" This tavern sells tent parts (Buy ‹ Craft).":"")));}
// ---- level-up popup after a won fight ----
function lvlPopup(lines){const old=$("s5lvl");if(old)old.remove();const p=el("div","s5pop");p.id="s5lvl";p.setAttribute("role","dialog");p.appendChild(el("div","s4win","Level up!"));lines.forEach(l=>p.appendChild(el("div","s4note",l)));
 const b=tapBtn("OK",()=>{p.remove();remind(pointsReminder());},"small");/* t2437u QA: same as the join reminder */b.id="s5lvlok";p.appendChild(b);ov.appendChild(p);}
// ---------- top button + hint ----------
const pb=$("partyb");function updBtn(){pb.classList.toggle("need",!live);$("s4hint").style.display=live?"none":"block";}
pb.addEventListener("click",e=>{e.preventDefault();if(S.mapOpen&&S.mapOpen())return;if(S.puzzleOpen&&S.puzzleOpen())return;if(ui)return;if(!live)creation();else partyScreen();});
if(save)restore();
updBtn();if(!(DEV_OK&&localStorage.getItem(DEV_NOFIGHT)==="1")){const boot=()=>{if(window.SOTA_INTRO_BOOT)window.SOTA_INTRO_BOOT();else if(!live)creation();};if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",boot);else boot();}/* t2103u: intro.js shows the title-only menu first */window.addEventListener("resize",()=>{if(fcv&&ui==="fight")sizeF();closeBranch();});
const csCSS=el("style");csCSS.textContent=`
.csgrid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;width:100%}
.csCard{position:relative;display:flex;flex-direction:column;align-items:stretch;min-height:44px;padding:6px 6px 8px;margin:0;border-radius:14px 11px 15px 10px;border:2.5px solid #6b4a22;background:linear-gradient(180deg,#2a1c10,#1a110a);color:#f3e2b5;font:700 16px Georgia,serif;box-shadow:0 2px 0 rgba(0,0,0,.55),inset 0 0 10px rgba(0,0,0,.45);touch-action:manipulation;-webkit-tap-highlight-color:transparent;cursor:pointer;overflow:hidden}
.csCard .csArt{display:block;width:auto;max-width:100%;height:auto;max-height:17vh;aspect-ratio:3/4;object-fit:contain;margin:0 auto;border-radius:9px;background:#120c08;border:1.5px solid #4a3118;box-sizing:border-box}
.csText{display:flex;flex-direction:column;align-items:center;gap:1px;padding-top:6px;line-height:1.15}
.csName{font:700 18px Georgia,serif;color:#f6e6bb}
.csCls{font:italic 15px Georgia,serif;color:#d9b25a}
.csCard.sel{border-color:#ffe08a;box-shadow:0 0 0 2px #c9a24a,0 0 18px 3px rgba(255,214,110,.75),inset 0 0 10px rgba(0,0,0,.35);background:linear-gradient(180deg,#3a2814,#241708)}
.csCard.sel .csName{color:#ffe9a6}
.csTick{position:absolute;top:10px;right:10px;width:30px;height:30px;border-radius:50%;display:flex;align-items:center;justify-content:center;font:700 18px Georgia,serif;color:#2b1a0e;background:radial-gradient(circle at 35% 30%,#ffe9a6,#d9b25a);border:2px solid #6b4a22}
.csChosen{color:#ffe08a}
.csSpacer{flex:0 0 auto;height:0;pointer-events:none}
@media (max-height:880px){.csCard .csArt{max-height:11.5vh}}/* shorter phones (e.g. 390x844): keep all 4 name/class labels above the sticky Confirm bar */
@media (orientation:landscape) and (min-width:640px){
.csgrid{grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}.csName{font-size:16px}.csCls{font-size:14px}
}
@media (orientation:landscape) and (min-width:640px) and (max-height:520px){
.s4page.cc{gap:4px;padding-top:4px}.s4page.cc .s4lab{margin-top:2px}
.csCard{flex-direction:row;align-items:center;gap:8px;padding:5px 6px}.csCard .csArt{flex:0 0 auto;height:52px;max-height:52px;width:39px}
.csText{flex:1;padding-top:0}.csTick{top:4px;right:4px;width:22px;height:22px;font-size:14px}
}
`;document.head.appendChild(csCSS);
const sceneCSS=el("style");sceneCSS.textContent=`
.s6tap{display:flex;flex-direction:column;gap:4px;padding:4px 0}.s6tapStats{display:grid;grid-template-columns:1fr 1fr;gap:2px 12px}.s6tapRow{display:flex;justify-content:space-between;gap:6px;border-bottom:1px solid rgba(200,160,90,.22);font-size:14px}.s6tapDesc{font-size:15px;line-height:1.35}
.s6cmp{position:fixed;inset:0;z-index:45;background:rgba(5,2,12,.62);display:flex;align-items:center;justify-content:center;padding:16px;box-sizing:border-box}
.s6cmpCard{width:100%;max-width:360px;max-height:calc(100vh - 48px);overflow-y:auto;box-sizing:border-box;background:#1c1230;border:2px solid #c8a05a;border-radius:12px;padding:12px 14px;color:#efe0b8;font:16px/1.35 Georgia,serif;box-shadow:0 8px 30px rgba(0,0,0,.7)}
.s6cmpTop{display:flex;align-items:center;gap:10px;margin-bottom:8px}.s6cmpName{flex:1;font-size:19px;line-height:1.2}.s6cmpNow{margin:2px 0 8px}
.s6cmpRows{display:flex;flex-direction:column;gap:4px;margin-bottom:12px}.s6cmpRow{display:flex;justify-content:space-between;gap:8px;padding:4px 8px;border-radius:8px;background:rgba(255,255,255,.05);font-size:17px}
.s6cmpRow.up b{color:#7dff8a}.s6cmpRow.down b{color:#ff8a7a}.s6cmpRow.same{color:#c8b890}.s6cmpFT{color:#c8b890;font-size:14px}
.s6cmpBtns{display:flex;gap:10px}.s6cmpBtns .s4b{flex:1;min-height:48px}
#s4 .s5scene{box-sizing:border-box;max-width:none;min-height:100%;background-position:center;background-size:cover;background-repeat:no-repeat;padding-bottom:100px}
#s4 .s5scene.s5hub{background-size:contain;background-position:center}
.s5scene .s4head,.s5scene .s4note,.s5scene .s4opt{background-color:rgba(12,8,18,.88);border-radius:8px;padding:10px;color:#efe0b8}
.s5hubnav{position:fixed;bottom:calc(14px + env(safe-area-inset-bottom));left:12px;right:12px;display:flex;justify-content:space-between;gap:10px}
.s5hubnav button{min-height:48px;min-width:80px;max-width:30%;flex:0 1 130px}
html.s6open #s4.tavern .s5hubnav{visibility:hidden;pointer-events:none}
.s5camp .s5tabs{position:fixed;right:12px;top:calc(74px + env(safe-area-inset-top));width:150px}
/* t2522u/t2655u owner shop: tabs in a bottom grid (3+2 portrait, 5 in a row landscape), 48px, bottom safe area; header and Gold on top, Back top right compact so the owner name stays on one line at 360 */
#s4 .s5shop .s5tabs{position:fixed;left:8px;right:8px;top:auto;bottom:calc(8px + env(safe-area-inset-bottom));width:auto;max-width:560px;margin:0 auto;display:grid;grid-template-columns:repeat(12,1fr);gap:6px;align-items:stretch;z-index:5}
#s4 .s5shop .s5tabs .s5tab{width:auto;min-width:0;min-height:48px;grid-column:span 3;padding:6px 4px;font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#s4 .s5shop .s5tabs .s5tab:nth-child(n+5){grid-column:span 4}
@media(orientation:landscape){#s4 .s5shop .s5tabs{grid-template-columns:repeat(7,1fr);max-width:none}#s4 .s5shop .s5tabs .s5tab:nth-child(n){grid-column:auto;font-size:13px}}
.s5txcard,.s5upcard{box-sizing:border-box;width:100%;max-width:520px;background:rgba(18,11,28,.92);border:1px solid rgba(200,160,90,.48);border-radius:10px;padding:10px;margin:6px 0;display:flex;flex-direction:column;gap:8px;color:#efe0b8}
.s5txtop{display:flex;align-items:center;gap:8px;flex-wrap:wrap}.s5txname{flex:1 1 140px;font-weight:700;font-size:15px;line-height:1.25;min-width:0;word-break:break-word}
.s5txstk{font-size:12px;color:#d6be86;background:rgba(200,160,90,.14);border:1px solid rgba(200,160,90,.35);border-radius:6px;padding:2px 7px;white-space:nowrap}
.s5txacts{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:8px;width:100%}
.s5txbtn{min-height:48px!important;width:100%!important;box-sizing:border-box;justify-content:center;text-align:center;font-size:14px;padding:8px 10px!important;margin:0!important}
.s5turn{border-color:rgba(130,196,140,.55)!important;background:rgba(22,36,28,.92)!important}
.s5upcosts{display:flex;flex-wrap:wrap;gap:6px}.s5upchip{font-size:12px;padding:4px 8px;border-radius:6px;background:rgba(255,255,255,.06);border:1px solid rgba(200,160,90,.3)}
.s5upchip.ok{border-color:rgba(125,255,138,.45);color:#cfeec8}.s5upchip.no{border-color:rgba(255,138,122,.45);color:#f5b4a8}
.s5upbtn{border-color:#c8a05a!important;background:rgba(46,31,14,.95)!important;color:#ffebb8!important;font-weight:700}
.s5spbtn{min-height:48px!important;width:100%!important;box-sizing:border-box;display:flex!important;flex-direction:column!important;align-items:flex-start!important;gap:2px;padding:8px 10px!important;margin:0!important;text-align:left}
.s5spname{font-weight:700;font-size:14px;color:#f5dca0}.s5spdesc{font-size:12px;color:#d6c8a8;line-height:1.3}
.s5spdone{font-size:13px;color:#a8e6a3;background:rgba(60,120,70,.2);border:1px solid rgba(125,255,138,.35);border-radius:6px;padding:6px 8px}
.s5subnav{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;width:100%;max-width:520px;margin:4px 0 8px}
.s5subtab{min-height:46px!important;width:100%!important;box-sizing:border-box;justify-content:center;text-align:center;padding:6px 4px!important;font-size:13px;margin:0!important}
.s5subtab.sel{border-color:#f0c975!important;background:rgba(58,38,16,.96)!important;color:#fff1c4!important;font-weight:700}
.s4sq.upg{border-color:#f0c975!important;box-shadow:inset 0 0 0 1px rgba(240,201,117,.45)}
.s5upg{position:absolute;top:2px;left:3px;font-size:11px;font-weight:700;background:#3a260f;color:#ffdf8c;border:1px solid #c8a05a;border-radius:4px;padding:0 3px;line-height:1.3}
.s5scene .s5tabs button{min-height:46px;background:rgba(12,8,18,.95)}
.s5shop .s4back{position:fixed;right:12px;top:calc(12px + env(safe-area-inset-top));width:auto;min-width:64px;min-height:46px;padding-left:14px;padding-right:14px}
.s5shop .s4head{margin-right:0;padding-right:88px}.s5shop .s4title{white-space:nowrap}
.s5shop .s5gold{align-self:flex-start;margin-bottom:var(--ownBand,0px)}
.s5shop .s4opt,.s5shop .s4lab{max-width:520px}
html.s5shop-open #s6d{right:0;overflow:hidden;clip-path:inset(0);background:transparent;pointer-events:none}
html.s5shop-open #s6d .s6box{left:8px;right:8px;bottom:calc(12px + env(safe-area-inset-bottom));max-height:40vh;overflow-y:auto;pointer-events:auto}
html.s5shop-open:has(#s4 .s5shop .s5tabs) #s6d .s6box{bottom:calc(var(--s5tabsH,118px) + 8px)}/* t2522u: the talk sits above the bottom tabs */
html.s5shop-open.s5shop-sub:not(:has(#s4 .s5shop .s5tabs)) #s6d .s6box{bottom:var(--shopTalkB,40vh);max-height:var(--shopTalkH,30vh)}/* t3335u E: shop lists: the talk stays in the owner band above the list */
html.s5shop-open.s5shop-sub:not(:has(#s4 .s5shop .s5tabs)) #s6d .s6pf{display:block;width:66px;height:88px !important;flex:none;align-self:flex-end;border-radius:6px}
#s4 .s5shop{padding-bottom:136px}
#s4 .s5shop .s4head{padding-right:96px}
#s4 .s5scene.s5hub{background-color:#1a130e}
#s4 .s5scene.s5hub::before{filter:blur(18px) brightness(.42) sepia(.28);transform:scale(1.14)}
#s4 .s5scene.s5hub::after{inset:calc(68px + env(safe-area-inset-top)) 12px calc(122px + env(safe-area-inset-bottom)) 12px;border:5px solid #5c3c22;border-radius:10px;box-shadow:inset 0 0 0 2px #c49b56,0 10px 28px rgba(0,0,0,.72),0 0 0 3px #2b211b;background-color:#201610;background-size:cover;background-position:center}
html.s6shop-closing #s6d .s6box{visibility:hidden}
.s5camp .s5craftb{position:fixed;top:calc(10px + env(safe-area-inset-top));left:50%;transform:translateX(-50%);z-index:6;min-height:44px;min-width:92px;margin:0}
#s4 .s5craftpop{top:9%;width:min(360px,92vw);max-height:84vh;overflow-y:auto;z-index:40}
html:has(.s5craftpop) #s4toast{top:auto;bottom:calc(12px + env(safe-area-inset-bottom))}/* t2404u: "You made ...!" no longer covers the Tap a box hint */
.s5cboxes{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;width:100%}
.s5cbox{min-height:64px;font-size:12px;text-align:center;line-height:1.15;padding:4px;border:2px dashed #8a7a5a;background:rgba(30,20,40,.9);color:#efe0b8;border-radius:8px}
.s5cbox.full{border-style:solid;border-color:#ffe08a}.s5cbox.sel{outline:2px solid #ffe08a}
.s5cpick{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;width:100%}
.s5cres{display:flex;flex-direction:column;align-items:center;gap:4px}
#s5craftpic{width:72px;height:72px;image-rendering:pixelated;background:#d8c8a0;border:2px solid #ffe08a;border-radius:4px}
#s4 .s5tut{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(14px + env(safe-area-inset-bottom));width:min(360px,92vw);z-index:45;background:rgba(14,8,30,.97);border:2px solid #ffe08a;border-radius:12px;padding:10px 12px;display:flex;flex-direction:column;gap:6px;text-align:center}
#s4 .s5hl{box-shadow:0 0 0 3px #ffe08a,0 0 18px 6px rgba(255,224,138,.75);animation:s5hlp 1.1s ease-in-out infinite alternate}
@keyframes s5hlp{from{box-shadow:0 0 0 2px #ffe08a,0 0 8px 2px rgba(255,224,138,.5)}to{box-shadow:0 0 0 4px #ffe08a,0 0 22px 8px rgba(255,224,138,.9)}}
#s4.save-picker{z-index:70}
#s4.save-picker button[data-save-slot]{min-height:64px}
/* t2721u fix1: final locks. The letter ends above the dialogue box (--s6top); on a tall phone the speaker portrait steps aside while a
   lock is open; on a wide screen the letter sits left and the talk with the lock sits right. The lock's arrow buttons keep their size. */
#s6d:has(.s7lock) .s6wall{max-width:88vw;max-height:calc(var(--s6top,50vh) - 18px - env(safe-area-inset-top))}
#s6d .s7lock{align-items:flex-start}
@media(max-aspect-ratio:1/1){#s6d:has(.s7lock) .s6pf{display:none}}
@media(min-aspect-ratio:1/1){#s6d:has(.s7lock) .s6box{left:calc(50% + 8px);right:12px}#s6d:has(.s7lock) .s6wall{left:25%;max-width:calc(50vw - 28px);max-height:calc(100vh - 28px - env(safe-area-inset-top) - env(safe-area-inset-bottom))}}
@media(max-width:480px){.s5shop .s4head{font-size:14px}.s5camp>.s4note{margin-right:166px}.s5hubnav{gap:6px}}
/* t3078u portrait camp/tavern: art stage (--s5artT..--s5artB) between compact top header and warm dark-wood/gold bottom dock */
@media (orientation:portrait){
html.s5pdock #s4.camp .s5scene.s5camp::after,html.s5pdock #s4.tavern .s5scene.s5hub::after{top:var(--s5artT,64px);bottom:var(--s5artB,150px);left:6px;right:6px;background-size:contain;background-position:center;filter:drop-shadow(0 0 1px #c8a05a) drop-shadow(0 6px 18px rgba(0,0,0,.7))}
html.s5pdock #s4.camp .s5camp>.s4head,html.s5pdock #s4.tavern .s5hub>.s4head{margin:0 0 6px;padding:8px 12px;background:linear-gradient(180deg,rgba(48,31,18,.94),rgba(22,14,9,.94));border:1px solid rgba(200,160,90,.75);border-radius:10px;box-shadow:0 2px 10px rgba(0,0,0,.5),inset 0 0 0 1px rgba(255,224,138,.12);color:#f3e2b4}
html.s5pdock #s4.camp .s5camp>.s4head{margin-right:118px;min-height:46px;box-sizing:border-box;display:flex;align-items:center}
html.s5pdock #s4.camp .s5camp .s5craftb{top:calc(11px + env(safe-area-inset-top));right:12px;left:auto;right:18px;transform:none;min-height:44px}
html.s5pdock #s4.camp .s5camp>.s4note{margin:0 0 6px;padding:7px 10px;font-size:14px;line-height:1.3;background:linear-gradient(180deg,rgba(40,27,16,.92),rgba(20,13,9,.92));border:1px solid rgba(200,160,90,.5);border-radius:9px}
html.s5pdock #s4.camp .s5camp .s5tabs{position:fixed;left:8px;right:8px;top:auto;bottom:calc(8px + env(safe-area-inset-bottom));width:auto;display:grid;grid-template-columns:repeat(6,1fr);gap:7px;padding:8px;box-sizing:border-box;border-radius:14px;background:linear-gradient(180deg,#3a2616 0%,#24170d 55%,#180f08 100%);border:1.5px solid #c8a05a;box-shadow:0 -4px 22px rgba(0,0,0,.6),inset 0 0 0 1px rgba(255,224,138,.18),inset 0 1px 0 rgba(255,224,138,.25);z-index:5}
html.s5pdock #s4.camp .s5camp .s5tabs .s5tab{width:auto;min-width:0;min-height:48px;grid-column:span 2;margin:0;font-size:16px}
html.s5pdock #s4.camp .s5camp .s5tabs .s5tab:nth-child(n+4){grid-column:span 3}
html.s5pdock #s4.tavern .s5hubnav{left:8px;right:8px;bottom:calc(8px + env(safe-area-inset-bottom));gap:8px;justify-content:stretch;padding:8px;box-sizing:border-box;border-radius:14px;background:linear-gradient(180deg,#3a2616 0%,#24170d 55%,#180f08 100%);border:1.5px solid #c8a05a;box-shadow:0 -4px 22px rgba(0,0,0,.6),inset 0 0 0 1px rgba(255,224,138,.18),inset 0 1px 0 rgba(255,224,138,.25)}
html.s5pdock #s4.tavern .s5hubnav button{flex:1 1 0;max-width:none;min-width:0;min-height:48px;margin:0}
html.s5pdock #s4.camp .s5camp>#s5tut{position:static;left:auto;transform:none;bottom:auto;width:auto;margin:0;box-sizing:border-box}
}
`;document.head.appendChild(sceneCSS);
/* t2721u fix1: watch for the ending's credits, then offer the end-of-game save once the story box closes */
if(typeof MutationObserver==="function"&&document.body){new MutationObserver(ms=>{for(const m of ms)if(m.target&&m.target.dataset&&m.target.dataset.endScreen==="credits")endSeen=true;}).observe(document.body,{subtree:true,attributes:true,attributeFilter:["data-end-screen"]});
 new MutationObserver(()=>{if(endSeen&&!document.documentElement.classList.contains("s6open")){endSeen=false;setTimeout(offerEndSave,0);}}).observe(document.documentElement,{attributes:true,attributeFilter:["class"]});}
// ================= t2759u special class gear (Jeremy t2745u-t2758u; rules in gear.js) =================
// Hero only (party[0]) and only that class; a pass or a fail uses the item up; a refused use keeps it. The roll uses only the item's stat.
const GEAR=window.SOTA_GEAR||null;
let specialRoll=()=>Math.random();
function zoneHere(){const p=S.state();return p.zone||+C.zoneOf[p.y*N+p.x]||1;}
function clsName(k){return R.CLASSES[k]?R.CLASSES[k].name:k;}
const SPECIAL_WHAT={g_lockpick:"Skips a room's puzzle. If it fails, the door needs two puzzles.",g_crystal:"Shows the way to the nearest tavern, camp or door you have not found. If it fails, this zone's map is forgotten.",
 g_hide:"No wandering monsters for 5 minutes (monster doors still fight). If it fails, monsters come 3 times as often for 5 minutes.",g_rope:"Takes the party to the last tavern you reached. If it fails, back to the very first square."};
function specialFits(h,g){return !!(h&&g&&(h.cls===g.cls||(g.cls==="warrior"&&(h.cls==="knight"||h.cls==="berserker"))));}/* matches gear.js heroCheck */
function legacyClassText(){return isLegacySave()||!!(live&&Array.isArray(live.party)&&live.party.some(c=>c&&c.cls==="archer"));}/* EGL-63: legacy saves (or a party with an archer) keep the old class text */
function specialWho(g){if(!g)return "";if(g.cls==="warrior"){const keepW=!!(live&&live.party&&live.party[0]&&live.party[0].cls==="warrior");return keepW?"Warrior, Knight or Berserker":"Knight or Berserker";}if(g.cls==="archer"&&!legacyClassText())return "";/* EGL-63: archer is hidden for new games; no current class can use Archer's hide smell (gear.js heroCheck) */return clsName(g.cls);}
function specialDesc(id){const g=GEAR&&GEAR.ITEMS[id];if(!g)return "A tool for the road.";const h=live&&live.party[0],mine=specialFits(h,g);
 const sw=specialWho(g);return (sw?"Special gear for a "+sw+" hero only. ":"Special gear. ")+SPECIAL_WHAT[id]+" Uses "+GEAR.STAT_NAME[g.stat]+(mine?": "+Math.round(GEAR.chance(GEAR.statOf(h,id))*100)+"% chance now.":".")+" Used up either way.";}
// shop: every shop lists all four; only the hero's class can buy. The price is the zone's (always above the Tent, the priciest shop item).
function specialRows(w,t){if(!GEAR||!live)return;const z=zoneHere(),h=live.party[0];w.appendChild(el("div","s4lab","Special gear"));
 GEAR.IDS.forEach(id=>{const g=GEAR.ITEMS[id],p=GEAR.price(z),mine=specialFits(h,g);shopRow(w,g.icon+" "+g.n+" · "+p+"g"+(mine||!specialWho(g)?"":" · "+specialWho(g)+" only"),{buy:id,special:id},()=>riskAsk(id,t),!mine||live.gold<p);});
 w.appendChild(el("div","s4note dim","Hero only. Used up when used, pass or fail."));}
function closeRisk(){const p=document.getElementById("s7risk");if(p){p.remove();return true;}return false;}
// t2758u: the warning shows before any gold is taken; gold moves only on Buy
function riskAsk(id,t){closeRisk();const g=GEAR&&GEAR.ITEMS[id];if(!g||!live)return null;const p=GEAR.price(zoneHere()),h=live.party[0];
 if(!specialFits(h,g)){toast((specialWho(g)?"Only a "+specialWho(g)+" hero can use this.":"Your hero can't use this."));return null;}
 const bg=el("div","s6cmp");bg.id="s7risk";bg.dataset.item=id;bg.setAttribute("role","dialog");bg.setAttribute("aria-modal","true");bg.setAttribute("aria-label","Buy "+g.n+"?");
 const card=el("div","s6cmpCard");card.appendChild(el("b","s6cmpName",g.icon+" Buy "+g.n+" for "+p+" gold?"));
 const warn=el("div","s7riskWarn","Use at your own risk");warn.dataset.risk="1";warn.style.cssText="margin:10px 0;padding:8px 10px;border:2px solid #a12119;border-radius:8px;background:#f8e0c8;color:#7a1410;font:700 18px Georgia,serif;text-align:center";card.appendChild(warn);
 card.appendChild(el("div","s4note",specialDesc(id)));
 const btns=el("div","s6cmpBtns"),cn=tapBtn("Cancel",()=>closeRisk(),"small"),ok=tapBtn("Buy",()=>{closeRisk();buySpecial(id,t);shopList(t,"craft");},"small");cn.dataset.riskcancel="1";ok.dataset.riskbuy="1";if(live.gold<p)ok.disabled=true;
 btns.appendChild(cn);btns.appendChild(ok);card.appendChild(btns);card.addEventListener("click",e=>e.stopPropagation());bg.addEventListener("click",e=>{e.preventDefault();closeRisk();});bg.appendChild(card);document.body.appendChild(bg);return bg;}
function buySpecial(id,t){const g=GEAR&&GEAR.ITEMS[id];if(!g||!live)return false;const h=live.party[0];if(!specialFits(h,g)){toast((specialWho(g)?"Only a "+specialWho(g)+" hero can use this.":"Your hero can't use this."));return false;}
 const p=GEAR.price(zoneHere());if(live.gold<p){toast("Not enough gold");return false;}const who=addLoot(id);if(!who){toast("Nobody can carry that");return false;}live.gold-=p;toast("Bought "+g.n+" ("+who+")");h6("shop");return true;}
function nearBoss(){const p=S.state();return Math.abs(p.x-M.centre[0])+Math.abs(p.y-M.centre[1])<=2;}
// rope pass target: the last tavern reached (live.lastTav); old saves fall back to the tavern they were saved at; else none
function ropeTarget(){const L=live&&live.lastTav;if(L&&Number.isInteger(L.t)&&Number.isInteger(L.x)&&Number.isInteger(L.y)&&tavIdx(L.x,L.y)===L.t)return {t:L.t,x:L.x,y:L.y,f:(L.f|0)&3};
 const a=save&&save.at;if(a&&Number.isInteger(a.x)&&Number.isInteger(a.y)&&tavIdx(a.x,a.y)>=0)return {t:tavIdx(a.x,a.y),x:a.x,y:a.y,f:(a.f|0)&3};return null;}
// crystal ball: nearest tavern, camp or room door that the map has not found, along real maze edges (through unwalked maze, never through
// a room door on the way or a tavern archway; zone cap respected)
function crystalRoute(){if(!GEAR||!S.map||!S.map.isFound||!C.mask||!S.roomAt)return null;const p=S.state(),start=p.y*N+p.x,kinds=new Map(),X=i=>i%N,Y=i=>(i/N)|0;
 M.camps.forEach(c=>kinds.set(c[1]*N+c[0],"camp"));M.taverns.forEach(c=>kinds.set(c[1]*N+c[0],"tavern"));M.rooms.forEach(r=>kinds.set(r.c[1]*N+r.c[0],"door"));
 return GEAR.route({N,mask:C.mask,start,kindOf:i=>kinds.get(i),isTarget:i=>kinds.has(i)&&!S.map.isFound(X(i),Y(i)),isRoom:i=>S.roomAt(X(i),Y(i))>=0,
  noCross:(i,d)=>!!S.archAhead&&S.archAhead(X(i),Y(i),d)>=0,isOpen:i=>!S.contentCap||S.contentCap.isOpen(X(i),Y(i))});}
function crystalDone(){const r=live&&live.crystal;if(!r||!S.map||!S.map.isFound)return;if(S.map.isFound(r.to%N,(r.to/N)|0)){delete live.crystal;toast("You found it! The crystal ball's path fades.");}}
function specialWhyNot(id,opt){const g=GEAR&&GEAR.ITEMS[id];if(!g||!live)return "That is not special gear.";if(!live.party.some(c=>c.bag.includes(id)))return "You don't have one.";
 const why=GEAR.heroCheck(live.party,id);if(why==="class")return (g.cls==="archer"&&!legacyClassText()?"Your hero can't use this.":"Only a "+clsName(g.cls)+" hero can use this.");if(why==="down")return "Your hero is knocked out.";if(why)return "Only your hero can use this.";
 if(inFight())return "Not during a fight.";if(S.storyOpen&&S.storyOpen())return "Not now.";
 if(g.use==="lockpick"){const rid=opt&&opt.room;if(!(rid>=0)||!M.rooms[rid])return "Use it on a puzzle door.";if(C.solvedR[rid])return "That door is already open.";if(live.lockFail&&live.lockFail[rid]>0)return "This lock is jammed. Solve the puzzles.";}
 if(id==="g_crystal"&&nearBoss())return "It doesn't work on the boss door.";
 if(id==="g_rope"&&!ropeTarget())return "You haven't reached a tavern yet.";
 if(id==="g_crystal"&&!crystalRoute())return "There is nothing left to find from here.";
 if(id==="g_hide"&&GEAR.hideMode(live.hide))return "Hide smell is still working.";
 return null;}
function useSpecial(id,opt){const why=specialWhyNot(id,opt);if(why){toast(why);return {ok:false,why};}
 const g=GEAR.ITEMS[id],h=live.party[0],p=GEAR.chance(GEAR.statOf(h,id)),pass=specialRoll()<p,route=id==="g_crystal"&&pass?crystalRoute():null,tg=id==="g_rope"?ropeTarget():null;
 takeOne(id);if(g.use!=="lockpick")closeUI();let msg="";
 if(id==="g_hide"){live.hide={mode:pass?"pass":"fail",left:GEAR.HIDE_MS};msg=pass?"Hide smell worked! No wandering monsters for 5 minutes. Monster doors still fight.":"Hide smell went wrong! Monsters smell you and come 3 times as often for 5 minutes.";}
 else if(id==="g_rope"){if(pass){S.teleport(tg.x,tg.y,tg.f);/* counts as walking in: heal, companion, tavern screen (t3335u item 3: no save on arrival) */if(S.onArchBump)S.onArchBump(tg.t);msg="The rope worked! You are at Tavern "+(tg.t+1)+".";}
  else{S.teleport(M.entrance[0],M.entrance[1],0);msg="The rope snapped! You are back at the very first square.";}}
 else if(id==="g_crystal"){if(pass){live.crystal={to:route.to,kind:route.kind,path:route.path.slice()};msg="The crystal ball shows the way to the nearest "+(route.kind||"place")+" you have not found. Look at the map.";}
  else{const z=zoneHere();if(S.wipeZone)S.wipeZone(z);if(live.crystal&&+C.zoneOf[live.crystal.to]===z)delete live.crystal;msg="The crystal ball cracked! Your map of Zone "+z+" is gone. Walk it again to draw it.";}}
 else if(id==="g_lockpick"){if(!pass){live.lockFail=live.lockFail||{};live.lockFail[opt.room]=GEAR.LOCK_ROUNDS;}msg=pass?"Click! The lockpick opened the door.":"The lockpick broke and jammed the lock! Now you must solve two puzzles.";}
 toast(msg);updHere();return {ok:true,pass,p};}
// hide smell: 5 minutes of real play time, counted only while the maze is showing (paused in menus, fights, map, puzzles, talks and while
// the app is hidden). Kept as time left in live, so a camp or tavern save keeps it and loading that save brings it back.
let hideAt=null;
function hideTick(ms){const now=performance.now(),dt=ms!=null?ms:(hideAt==null?0:now-hideAt);hideAt=now;if(!live||!live.hide)return;
 if(!(live.hide.left>0)||!GEAR||!GEAR.hideMode(live.hide)){delete live.hide;return;}
 if(ui||F||(S.storyOpen&&S.storyOpen())||(S.mapOpen&&S.mapOpen())||(S.puzzleOpen&&S.puzzleOpen())||(S.panelOpen&&S.panelOpen())||(typeof document!=="undefined"&&document.hidden))return;
 live.hide.left-=Math.max(0,Math.min(dt,1000));/* a long sleep of the app never eats the timer */if(live.hide.left<=0){delete live.hide;toast("Hide smell wore off.");}}
setInterval(()=>hideTick(),250);
S.gearLock={total:GEAR?GEAR.LOCK_ROUNDS:2,rounds:rid=>live&&live.lockFail&&live.lockFail[rid]>0?live.lockFail[rid]|0:0,
 solvedRound:rid=>{if(live&&live.lockFail&&live.lockFail[rid]>0){live.lockFail[rid]--;if(live.lockFail[rid]<=0)delete live.lockFail[rid];}},
 can:rid=>!!GEAR&&!!live&&!specialWhyNot("g_lockpick",{room:rid}),use:rid=>useSpecial("g_lockpick",{room:rid})};
// test and debug hooks (no network, no secrets)
S.party=Object.assign(S.party||{},{playerChar,effectivePlayerChar,isLegacySave,setPlayerChar,PLAYER_CHARS:PLAYER_CHARS.slice()});
S.rpg={playerChar,effectivePlayerChar,isLegacySave,setPlayerChar,migrateEconomy,econNextUid,econStockStartPending:()=>econStockStartPending,syncMazeSlots,tapMazeSlot,assignMazeSlot,clearMazeSlot,clearMazeSlots,mazeSlotChoices,useMazeSlot,s5:{CAMP_ART,partySeats,occupancyArt,tavernBg,campArt,campMood,campBg,tavernLabels,leaveTavern,leaveShop,campRest,zoneOpen,shopCounts,buyScreen,shopList,sellScreen,upgradeScreen,tavernCookScreen,tavernScreen,campScreen,TAV,turnIn,upgradeRank,upgradeSpecial,commission,syncAllUpg,cookScreen,eatScreen,eatCooked,cookedChoices,partyMeal,clearMealBuffs,migrateMealBuffs,mealLine,cookbook,tentScreen,cookTry,craftPop,craftTry,craftNeedText,craftIdsText,craftPut,craftClear,craftReset,craftFill,craftChoices,craftBoxes:()=>craftBox.slice(),tutStep:()=>tutStep,tutDraw,drawPix,eatFrom,buy,sell,buyRecipe,buildTent,giveDish,checkSpoil,eatDish,haveN,lvlPopup,updHere,tickBuffs,spareJunk},startBoss:()=>{keepFinalLocks();return startFight([R.makeBoss(live.diff)],"boss");},live:()=>live,save:()=>save,closeUI,savePicker,moveItems,moveItem,campSave,frameScenes,saveSlots,loadSlot,activeSlot:()=>activeSlot,spotName,slotName,lossLoad,offerEndSave,endSaveDue,doSave:()=>doSave(false),restore,startFight:(mons)=>startFight(mons,"test"),fightHere,fight:()=>F,ui:()=>ui,creation,partyScreen,statScreen,skillScreen,openSkills,repairJoins,tavReached,skillsOpen:()=>skOpen,equipScreen,bagScreen,fightTimes:()=>ftimes.slice(),
 gear:GEAR_API,itemInfo:{quick:itemQuick,desc:itemDesc,compare:equipCompare,openCompare:cmpPanel,closeCompare:closeCmp},setLive:o=>{live=o;maybeMigrateEcon(live);syncAllUpg();syncMazeSlots();},forceEnd:how=>{if(F){F.over=how;drawMenu();}},branch,closeBranch,charScreen,act:(cmd,arg,t)=>doAct(cmd,arg,t),turn:()=>turnI,
 figs:()=>{if(!fcv||!F)return null;const W=fcv.width,H=fcv.height,s=scl(W,H),d=fcv.width/fcv.clientWidth,hh=heroH(W,H);const bx=(l,r,t,b)=>({l:l/d,r:r/d,t:t/d,b:b/d});
  const L=combatLayout(W,H);return{w:fcv.clientWidth,h:fcv.clientHeight,s:s/d,view:L.view,pxPerFoot:L.p/d,tallestFeet:L.tallest,mons:F.m.map((m,i)=>{const q=monRect(i,W,H);return Object.assign(bx(q.x-q.w/2,q.x+q.w/2,q.y-q.h,q.y),{name:m.n,feet:foeFeet(m)});}),heroes:live.party.map((c,i)=>{const q=L.heroes[i];return Object.assign(bx(q.x-q.w/2,q.x+q.w/2,q.y-q.h,q.y),{name:c.name,feet:heroFeet(c)});}),bgv:F.bgv,sprites:F.m.map(monKey),attack:live.party.map((c,i)=>{const q=c.hp>0?heroAttackPose(i,W,H,performance.now()):null;return q?Object.assign(bx(q.x-q.w/2,q.x+q.w/2,q.y-q.h,q.y),{name:c.name,k:q.k,target:q.target}):null;})};}};
S.rpg.special={buy:buySpecial,ask:riskAsk,closeAsk:closeRisk,use:useSpecial,whyNot:specialWhyNot,route:()=>live&&live.crystal||null,crystalRoute,ropeTarget,tick:hideTick,desc:specialDesc,zoneHere,
 setRoll:f=>{specialRoll=typeof f==="function"?f:(()=>Math.random());}};
if(typeof window!=="undefined"){window.turnIn=turnIn;window.upgradeRank=upgradeRank;window.upgradeSpecial=upgradeSpecial;window.commission=commission;}
syncMazeSlots();
})();
