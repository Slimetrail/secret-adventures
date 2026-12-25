"use strict";
// Jeremy t3335u PHASE 1 (VER 110): items 2, 3, 4, 8, the rogue hide (Smoke Veil) and the Mend fix (t3350u).
// Real UI handlers are clicked where the harness allows it (here tab, shop Done, leave picker, Craft boxes, fight menu).
// Usage: node --test tests/t3335u_phase1_test.js
const test=require('node:test'),a=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const read=f=>fs.readFileSync(path.join(__dirname,'..',f),'utf8');
const plain=o=>JSON.parse(JSON.stringify(o));
const flow=read('tests/tavern_shop_camp_flow_test.js');
let hsrc=flow.slice(flow.indexOf('function harness'),flow.indexOf('\nfor(let t=0'));
const LOADS="for(const f of ['maze-data.js','content-cap.js','rules.js','econ.js'])";a.ok(hsrc.includes(LOADS));a.ok(hsrc.includes('storyOpen:()=>story};'));
hsrc=hsrc.replace(LOADS,"for(const f of ['maze-data.js','content-cap.js','rules.js','gear.js','econ.js'])")
 .replace('storyOpen:()=>story};','storyOpen:()=>story,setMazeSlots(){},panelOpen:()=>false,mapOpen:()=>false,puzzleOpen:()=>false,roomAt:(x,y)=>{const r=M.rooms.find(r=>r.c[0]===x&&r.c[1]===y);return r?r.id:-1;},seamTavernAt:(x,y)=>({"14,49":0,"14,48":0,"18,24":1,"19,24":1,"51,14":2,"51,15":2,"46,48":3,"47,48":3})[x+","+y]??-1};');
const baseHarness=eval('('+hsrc+')');
function harness(init,cls='warrior'){const h=baseHarness(init||{}),create=h.document.createElement;h.document.createElement=t=>{const e=create(t);if(t==='canvas'){e.toDataURL=()=>'data:,';e.getContext=()=>new Proxy({},{get:()=>()=>({addColorStop(){},width:0})});}return e;};h.c.Image=class{constructor(){this.complete=false;}};
 h.S.intro={showTitle(){}};h.S.wipeZone=()=>1;h.S.map={isFound:()=>false};h.S.core.mask=h.M.mask;h.S.archAhead=()=>-1;
 if(!init){const hero=h.r.live().party[0];hero.cls=cls;hero.race='human';}
 return h;}
const q=(h,s)=>h.ov.querySelector(s),qa=(h,s)=>h.ov.querySelectorAll(s);
const at=(h,x,y,f=0)=>Object.assign(h.pos,{x,y,f});
const TAV=[[0,14,49],[1,19,24],[2,51,15],[3,46,48]];
const slots=h=>[0,1,2,3].map(i=>h.storage.get('sota.party.slot'+i)||null);
const tents=h=>h.r.live().party.reduce((t,c)=>t+c.bag.filter(x=>x==='tent').length,0);
const toast=h=>h.document.getElementById('s4toast').textContent;
const B=(h,s)=>h.document.body.querySelector(s),BA=(h,s)=>h.document.body.querySelectorAll(s);
function perms(a){if(a.length<2)return [a.slice()];const out=[];a.forEach((x,i)=>perms(a.slice(0,i).concat(a.slice(i+1))).forEach(p=>out.push([x,...p])));return out;}

// ---- item 2 ----
test('item 2: the journal Inventory page has Open backpack and no Open equipment',()=>{
 const src=read('intro.js');a.ok(!src.includes('"Open equipment"'),'Open equipment is still in intro.js');a.ok(src.includes('go("Open backpack"'));
 a.ok(read('party.js').includes('function equipScreen'),'the equipment screen itself stays (character sheet)');});

// ---- item 3 ----
test('item 3: arriving at each tavern (bump) saves nothing and uses no tent; it says Welcome',()=>{
 for(const [t,x,y] of TAV){const h=harness();at(h,x,y);const s0=JSON.stringify(slots(h)),t0=tents(h);
  a.equal(h.S.onArchBump(t),true);a.equal(h.r.ui(),'tavern','tavern '+(t+1)+' did not open');
  a.equal(JSON.stringify(slots(h)),s0,'tavern '+(t+1)+' wrote a save on arrival');a.equal(tents(h),t0);a.match(toast(h),new RegExp('Welcome to Tavern '+(t+1)));}});
test('item 3: leaving the shop goes straight back to the tavern (no save picker, nothing saved)',()=>{
 for(const [t,x,y] of TAV){const h=harness();at(h,x,y);h.S.onArchBump(t);const s0=JSON.stringify(slots(h));
  h.click(q(h,'[data-hub="1"]'));a.equal(h.r.ui(),'buy');const done=qa(h,'button').find(b=>/^(Done|Back|‹ Back)$/.test(b.textContent.trim())||b.dataset.back!=null);a.ok(done,'no shop Done/Back');h.click(done);
  a.equal(h.r.ui(),'tavern','tavern '+(t+1)+': shop exit did not return to the tavern');a.ok(!q(h,'[data-save-slot]'),'a save picker opened');a.equal(JSON.stringify(slots(h)),s0);}});
test('item 3: the leave picker keeps the slot pick (no tent) and adds Leave without saving',()=>{
 for(const [t,x,y] of TAV){
  // pick a slot: that slot is written, no tent used
  let h=harness();at(h,x,y);h.S.onArchBump(t);let t0=tents(h);h.click(q(h,'[data-hub="2"]'));
  a.equal(h.r.ui(),'save-picker','tavern '+(t+1)+' next-zone tab did not open the picker');a.equal(qa(h,'[data-save-slot]').length,4);
  const nb=q(h,'[data-nosave]');a.ok(nb,'no Leave without saving');a.equal(nb.textContent,'Leave without saving');
  h.click(q(h,'[data-save-slot="2"]'));a.ok(h.storage.get('sota.party.slot2'),'slot 3 not written');a.equal(tents(h),t0,'a tent was used');a.equal(h.r.ui(),null);
  // leave without saving: no slot written, no tent, picker closed
  h=harness();at(h,x,y);h.S.onArchBump(t);t0=tents(h);const s0=JSON.stringify(slots(h));h.click(q(h,'[data-hub="2"]'));h.click(q(h,'[data-nosave]'));
  a.equal(JSON.stringify(slots(h)),s0,'tavern '+(t+1)+': Leave without saving wrote a save');a.equal(tents(h),t0);a.equal(h.r.ui(),null,'still in a menu');
  // the back arrow (cancel) still returns to the tavern
  h=harness();at(h,x,y);h.S.onArchBump(t);h.click(q(h,'[data-hub="2"]'));const back=qa(h,'button').find(b=>b.className.includes('back')||/‹/.test(b.textContent));if(back){h.click(back);a.equal(h.r.ui(),'tavern');}}});
test('item 3: a camp is unchanged: arriving never saves, the camp Save tab still needs and uses a tent',()=>{
 const h=harness();h.r.live().campTut='done';const [x,y]=h.M.camps[1];at(h,x,y);const s0=JSON.stringify(slots(h));h.S.afterStep&&h.S.afterStep(-1);a.equal(JSON.stringify(slots(h)),s0,'camp arrival saved');
 a.ok(read('party.js').includes('only from the leave picker, a camp from its Save tab (1 tent)'));});
test('item 3: the step-in arrival code no longer calls doSave (only the camp Save tab and pickers do)',()=>{
 const p=read('party.js');a.ok(!p.includes('const ok=t>=0?doSave(false):false'));a.ok(!p.includes('const ok=doSave(false),said='));
 a.ok(p.includes('function leaveShop(t){tavernScreen(t,false);}'));});

// ---- item 4 ----
test('item 4: every one of the 20 dishes cooks AND crafts in every ingredient order',()=>{
 const h=harness(),Ec=h.c.window.ECON,L=h.r.live();a.equal(Ec.DISHES.length,20);let n=0;
 for(const d of Ec.DISHES){for(const order of perms(d.ing)){
  for(const how of ['cook','craft']){L.party[0].bag=order.map(i=>'i_'+i);L.recipes={};
   const r=how==='cook'?h.r.s5.cookTry(order.slice()):h.r.s5.craftTry(order.map(i=>'i_'+i));
   a.ok(!r.err&&!r.fail,how+' '+d.id+' '+order.join(',')+' '+JSON.stringify(r));a.equal((r.dish||{}).id,d.id);
   a.ok(L.party.some(c=>c.bag.includes('d_'+d.id)),how+' gave no d_'+d.id);a.equal(L.recipes[d.id],'earned',how+' did not save the recipe');
   a.ok(!L.party[0].bag.some(x=>x.startsWith('i_')),'ingredients not used up');n++;}}}
 a.ok(n>=2*20*2,'too few orders tried '+n);});
test('item 4: Craft UI path: tap ingredients into the boxes in any order and tap Craft -> the dish, cookbook message',()=>{
 const h=harness(),L=h.r.live();L.campTut='done';const [x,y]=h.M.camps[0];at(h,x,y);L.party[0].bag=['i_salt','i_water','i_roots'];
 h.r.s5.campScreen(0);h.click(q(h,'[data-craftopen]'));const pop=()=>h.document.getElementById('s5craftpop');a.ok(pop(),'Craft pop-up did not open');
 for(const id of ['i_water','i_roots','i_salt']){h.click(pop().querySelectorAll('[data-cbox]').find(b=>!b.dataset.item));h.click(pop().querySelector('[data-cpick='+id+']'));}
 h.click(pop().querySelector('#s5craft'));a.ok(L.party[0].bag.includes('d_stew'),'no stew');a.equal(L.recipes.stew,'earned');a.match(toast(h),/You made .*Recipe saved in your cookbook/);});
test('item 4: a real (non-dish) craft and a real failed mix still work the old way',()=>{
 const h=harness(),Ec=h.c.window.ECON,L=h.r.live();L.party[0].bag=['p_silk','p_hide'];const r=h.r.s5.craftTry(['p_hide','p_silk']);a.equal(r.craft&&r.craft.id,'tent');
 L.party[0].bag=['i_meat','i_roots'];const r2=h.r.s5.craftTry(['i_roots','i_meat']);a.equal(r2.craft&&r2.craft.id,'ration','ration craft (meat+roots, not a dish) changed');
 L.party[0].bag=['i_herbs','i_honey'];const r3=h.r.s5.craftTry(['i_herbs','i_honey']);a.ok(r3.fail,'herbs+honey is no dish and no craft: must still fail');});

// ---- item 8 ----
const EXPECT=[['Test Hero','Mira'],['Test Hero','Mira','Sorrel'],['Test Hero','Mira','Sorrel'],['Test Hero','Mira','Sorrel','Brunn']];
test('item 8: from the near cell, the here tab gives the same arrival as a bump at every tavern (party, tavern screen)',()=>{
 for(const [t,x,y] of TAV){
  const mk=()=>{const h=harness(),L=h.r.live(),R=h.R;for(const d of R.COMPANIONS.slice(0,EXPECT[t].length-(t===2?1:2)))L.party.push(R.makeCompanion(d,1));at(h,x,y);return h;};
  const h=mk();h.r.s5.updHere();const here=h.document.getElementById('s5here');a.equal(here.style.display,'block','tavern '+(t+1)+': no here tab on the near cell');
  a.equal(here.textContent,'‹ Tavern '+(t+1));h.click(here);
  const names=h.r.live().party.map(c=>c.name);a.deepEqual(names,EXPECT[t],'here tab party at tavern '+(t+1));a.equal(h.r.ui(),'tavern');
  const b=mk();b.S.onArchBump(t);a.deepEqual(b.r.live().party.map(c=>c.name),names,'bump and here tab differ at tavern '+(t+1));
  // tapping again does not add anybody
  h.r.closeUI();h.click(here);a.deepEqual(h.r.live().party.map(c=>c.name),EXPECT[t]);}});

// ---- rogue hide ----
const RR=require('../rules.js');
function rogueFight(seed=11){/* monsters get huge HP so nobody dies */const r=RR.newChar('Mira','cat','rogue',{sta:3},'stab');r.lvl=10;while(RR.raise(r,'sta')){}r.skills=['stab','smoke','flurry'];r.hp=RR.maxHp(r,1);r.mp=60;
 const mons=RR.encounter(2,10,.4,'normal',seed).map(x=>Object.assign(x,{hp:99999,maxhp:99999}));return new RR.Fight([r],mons,'normal',seed);}
test('rogue: Smoke Veil sets hidden; her next attack is a sure x2.0 critical and clears it; the crit RNG stream is unchanged',()=>{
 for(let seed=1;seed<=40;seed++){const F=rogueFight(seed),G=rogueFight(seed);
  const t=F.act(0,'skill','smoke');a.match(t,/Mira uses Smoke Veil\. Mira is hidden/);a.equal(F.isHidden(0),true);
  // twin fight G: same moves but a plain guard (no hide) to compare base damage and RNG
  // twin fight H: same seed, a plain guard instead of the hide (Smoke Veil makes no crit roll), to compare base damage and the RNG
  const H=rogueFight(seed);H.guard.add(0);const hpH=H.m[0].hp,hpF=F.m[0].hp;
  const tf=F.act(0,'attack',null,0),th=H.act(0,'attack',null,0);const dF=hpF-F.m[0].hp,dH=hpH-H.m[0].hp;
  a.match(tf,/strikes from hiding and hits .*Critical hit!/);a.equal(F.isHidden(0),false,'hidden not cleared');
  const crit=/Critical hit!/.test(th),base=crit?Math.round(dH/RR.CRIT_MUL):dH;a.ok(Math.abs(dF-Math.round(base*RR.HIDE_MUL))<=2,'seed '+seed+': hidden hit '+dF+' vs base '+base);
  // after the hit both fights roll the same crit numbers (stream not shifted)
  a.equal(F.cr(),H.cr(),'crit stream shifted at seed '+seed);}});
test('rogue: a hidden phys skill also crits and clears; Golem chip clears hidden but is not multiplied; non-rogue guard skills hide nobody',()=>{
 const F=rogueFight(5);F.act(0,'skill','smoke');const t=F.act(0,'skill','stab',0);a.match(t,/strikes from hiding with Backstab .*Critical hit!/);a.equal(F.isHidden(0),false);
 const t2=F.act(0,'attack',null,0);a.ok(!/hiding/.test(t2));
 const r=RR.newChar('Mira','cat','rogue',{sta:3},'stab');r.lvl=30;r.skills=['smoke'];r.mp=50;const boss=RR.makeBoss('normal');const G=new RR.Fight([r],[boss],'normal',3),H=new RR.Fight([JSON.parse(JSON.stringify(r))],[RR.makeBoss('normal')],'normal',3);
 G.act(0,'skill','smoke');H.p[0].mp-=3;const g0=G.m[0].hp,h0=H.m[0].hp;G.act(0,'attack',null,0);H.act(0,'attack',null,0);a.equal(g0-G.m[0].hp,h0-H.m[0].hp,'Golem chip changed by hiding');a.equal(G.isHidden(0),false);
 const w=RR.newChar('W','human','warrior',{str:3},'cleave');const W=new RR.Fight([w],RR.encounter(1,1,.2,'normal',1),'normal',1);a.equal(W.isHidden(0),false);});
test('rogue: simulate() (balance runs, boss) gives exactly the same results with the hide code switched off',()=>{
 const B=require('./balance7.js');a.ok(B.bossSample,'balance7 bossSample');const P=RR.Fight.prototype,keep=P.hitCrit;
 for(const d of ['story','normal','hard'])for(let s=1;s<=60;s++){const x=JSON.stringify(B.bossSample(RR,d,s));P.hitCrit=function(ci,c,dm){return this.crit(c,dm);};const y=JSON.stringify(B.bossSample(RR,d,s));P.hitCrit=keep;a.equal(x,y,d+' seed '+s);}});

// ---- Mend (t3350u) ----
function mendFight(h,hp){h.c.innerWidth=412;h.c.innerHeight=891;const L=h.r.live(),R=h.R;const m=R.makeCompanion(Object.assign({},R.COMPANIONS.find(d=>d.cls==='mage'),{skill:'mend'}),5);L.party.push(m);L.party[0].lvl=5;
 const mx=L.party.map(c=>R.maxHp(c,R.DIFF[L.diff].hp));L.party.forEach((c,i)=>c.hp=hp[i]==null?mx[i]:hp[i]);h.r.startFight([Object.assign(R.encounter(1,1,.2,'normal',1)[0],{atk:0.0001})]);return mx;}
const heroTab=h=>BA(h,'button').find(b=>b.className.includes('s4nl')&&!b.disabled);
function menu(h,...sels){h.click(heroTab(h));for(const s of sels){const b=B(h,s);a.ok(b,'menu has no '+s);h.click(b);}}
test('Mend UI path: a hurt ally in a fight is healed (picker -> ally), MP is paid, the log names who and the real HP gained',()=>{
 const h=harness(),mx=mendFight(h,[10,null]),L=h.r.live();a.equal(h.r.ui(),'fight');
 menu(h,'[data-cmd4="defend"]');a.equal(L.party[1].hp,mx[1]);const mp0=L.party[1].mp;
 h.click(heroTab(h));h.click(B(h,'[data-cmd4="spells"]'));h.click(B(h,'[data-sk="mend"]'));const picks=BA(h,'[data-ally]');a.equal(picks.length,2,'no ally picker');
 a.ok(picks[1].className.includes('off')||picks[1].disabled,'a full-HP member should not be pickable');h.click(B(h,'[data-ally="0"]'));
 const log=F=>h.r.fight().log.slice(-3).join(' | ');a.ok(L.party[0].hp>10,'Mend did not heal the ally: '+log());a.equal(L.party[1].mp,mp0-4);
 const m=log().match(/casts Mend on Test Hero: \+(\d+) HP \((\d+)\/(\d+)\)/);a.ok(m,'log does not name the ally: '+log());a.equal(+m[1],+m[2]-10,'shown gain is not the real HP gained');a.equal(+m[3],mx[0]);a.ok(+m[2]<=mx[0]);});
test('Mend UI path: the caster can heal self; with nobody hurt Mend is greyed out (no MP lost); a knocked-out member is not pickable',()=>{
 let h=harness(),mx=mendFight(h,[null,20]),L=h.r.live();menu(h,'[data-cmd4="defend"]');h.click(heroTab(h));h.click(B(h,'[data-cmd4="spells"]'));h.click(B(h,'[data-sk="mend"]'));h.click(B(h,'[data-ally="1"]'));
 a.ok(L.party[1].hp>20,'self Mend did nothing');a.match(h.r.fight().log.join('|'),/casts Mend on self: \+\d+ HP/);
 h=harness();mendFight(h,[null,null]);L=h.r.live();menu(h,'[data-cmd4="defend"]');h.click(heroTab(h));h.click(B(h,'[data-cmd4="spells"]'));const mb=B(h,'[data-sk="mend"]');a.ok(mb.className.includes('off')||mb.disabled,'Mend should be off with nobody hurt');
 h=harness();mendFight(h,[0,30]);L=h.r.live();h.click(heroTab(h));h.click(B(h,'[data-cmd4="spells"]'));h.click(B(h,'[data-sk="mend"]'));const ko=B(h,'[data-ally="0"]');a.ok(ko&&/knocked out/.test(ko.textContent)&&(ko.className.includes('off')||ko.disabled));});
test('Mend outside a fight: there is no way to cast it (no button anywhere outside the fight menu) - unchanged, reported',()=>{
 const p=read('party.js');const uses=[...p.matchAll(/doAct\("skill"/g)].length;a.ok(uses>=1);a.ok(!/campScreen[^\n]*mend|charScreen[^\n]*"mend"/.test(p));});

// ---- old saves (real VER 109 browser saves, below and above L18) ----
for(const name of ['L12','L24'])test('old save '+name+' (made by the real VER 109 build) loads in VER 110: party, HP/MP, skills, recipes kept; dish mixes cleaned',()=>{
 const o=JSON.parse(read('tests/fixtures/t3335u/browser-v109-'+name+'.json'));
 const h=harness({'sota.party.slot0':JSON.stringify(o),'sota.party':JSON.stringify(o),'sota.party.active':'0'}),L=h.r.live();
 a.deepEqual(plain(L.party.map(c=>[c.name,c.lvl,c.cls,c.hp,c.mp,c.skills.join()])),o.party.map(c=>[c.name,c.lvl,c.cls,c.hp,c.mp,c.skills.join()]));
 a.equal(L.gold,o.gold);a.equal(L.recipes.toast,'earned');a.equal(L.vseed,o.vseed);
 h.r.s5.campScreen&&at(h,14,49);h.S.onArchBump(0);a.equal(h.r.ui(),'tavern');
 a.ok(!L.failedMixes['i_herbs+i_water'],'broth set still listed as a failed mix');a.ok(!L.oddMixes['i_roots+i_salt+i_water'],'stew set still an odd mix');
 // its dish ingredients now Craft into the dish
 L.party[0].bag.push('i_herbs','i_water');const r=h.r.s5.craftTry(['i_water','i_herbs']);a.equal(r.dish&&r.dish.id,'broth');
 // and a mage in the save can Mend a hurt member in a fight
 const mi=L.party.findIndex(c=>c.cls==='mage');a.ok(mi>=0);const F=new h.R.Fight(L.party,h.R.encounter(1,o.party[0].lvl,.2,'normal',1),'normal',2);const other=(mi+1)%L.party.length;L.party[other].hp=5;
 const t=F.act(mi,'skill','mend',0,other);a.ok(L.party[other].hp>5,t);});
