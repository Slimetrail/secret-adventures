"use strict";
// Jeremy t3335u PHASE 2 (VER 110): item 1, skills to level 50. Picks every 3 levels (L3..48 + L50 = 17), 3 cards (1 upgrade + 2 new,
// fill rule), ranks 1-3 (MP ceil(mp*(1+0.4(r-1))), power p*(1+0.2(r-1))), 64 skills, active loadout of 5 per member, Vanish hide,
// old-save migration (first 5 active, catch-up picks = picksReached(lvl) - (skills-1)), Skills tab, fight menu = active 5.
// Usage: node --test tests/t3335u_phase2_test.js
const test=require('node:test'),a=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),cp=require('node:child_process'),os=require('node:os'),vm=require('node:vm');
const read=f=>fs.readFileSync(path.join(__dirname,'..',f),'utf8');
const plain=o=>JSON.parse(JSON.stringify(o));
const R=require('../rules.js');
// the Phase 1 harness (same as tests/t3335u_phase1_test.js)
const flow=read('tests/tavern_shop_camp_flow_test.js');
let hsrc=flow.slice(flow.indexOf('function harness'),flow.indexOf('\nfor(let t=0'));
hsrc=hsrc.replace("for(const f of ['maze-data.js','content-cap.js','rules.js','econ.js'])","for(const f of ['maze-data.js','content-cap.js','rules.js','gear.js','econ.js'])")
 .replace('storyOpen:()=>story};','storyOpen:()=>story,setMazeSlots(){},panelOpen:()=>false,mapOpen:()=>false,puzzleOpen:()=>false,roomAt:(x,y)=>{const r=M.rooms.find(r=>r.c[0]===x&&r.c[1]===y);return r?r.id:-1;},seamTavernAt:(x,y)=>({"14,49":0,"14,48":0,"18,24":1,"19,24":1,"51,14":2,"51,15":2,"46,48":3,"47,48":3})[x+","+y]??-1};');
const baseHarness=eval('('+hsrc+')');
function harness(init,cls='warrior'){const h=baseHarness(init||{}),create=h.document.createElement;h.document.createElement=t=>{const e=create(t);if(t==='canvas'){e.toDataURL=()=>'data:,';e.getContext=()=>new Proxy({},{get:()=>()=>({addColorStop(){},width:0})});}return e;};h.c.Image=class{constructor(){this.complete=false;}};
 h.S.intro={showTitle(){}};h.S.wipeZone=()=>1;h.S.map={isFound:()=>false};h.S.core.mask=h.M.mask;h.S.archAhead=()=>-1;
 if(!init){const hero=h.r.live().party[0];hero.cls=cls;hero.race='human';hero.skills=[R.SKILLS[cls][0].id];}
 return h;}
const q=(h,s)=>h.ov.querySelector(s),qa=(h,s)=>h.ov.querySelectorAll(s);
const txt=e=>(e.textContent||'')+[...(e.children||[])].map(txt).join(' ');/* the harness DOM keeps text per node */
const cls=(h,sel,c)=>[...qa(h,sel)].filter(e=>e.className.split(/\s+/).includes(c));
const B=(h,s)=>h.document.body.querySelector(s),BA=(h,s)=>h.document.body.querySelectorAll(s);
const ch=(cls,lvl,skills)=>{const c=R.newChar('T','human',cls==='warrior'||cls==='rogue'||cls==='archer'||cls==='mage'?cls:'warrior',{},R.SKILLS[cls][0].id);c.lvl=lvl;if(skills)c.skills=skills.slice();return c;};

// ---- data ----
test('64 skills: 16 per class, unique ids, unlock levels 1,1,1,6,9,12 then 15..39 step 3 and 45; old 24 keep MP and power',()=>{
 const ids=Object.values(R.SKILLS).flat().map(s=>s.id);a.equal(ids.length,64);a.equal(new Set(ids).size,64);
 for(const cls of ['warrior','rogue','archer','mage']){const L=R.SKILLS[cls];a.equal(L.length,16);a.deepEqual(L.map(s=>s.lv),[1,1,1,6,9,12,15,18,21,24,27,30,33,36,39,45]);
  L.forEach(s=>{a.match(s.id,/^[a-z]+$/);a.ok(['phys','magic','heal','guard'].includes(s.k));a.ok(s.mp>0&&s.p>0);});}
 const old=path.join(os.tmpdir(),'t3335u-rules-e115074.js');fs.writeFileSync(old,cp.execSync('git show e115074:rules.js',{cwd:path.join(__dirname,'..')}));const O=require(old);
 for(const cls in O.SKILLS)O.SKILLS[cls].forEach((s,k)=>{const n=R.SKILLS[cls][k];a.deepEqual([n.id,n.n,n.k,n.p,n.mp,!!n.all],[s.id,s.n,s.k,s.p,s.mp,!!s.all],cls+' '+s.id);});
 a.equal(R.SKILLS.rogue.find(s=>s.id==='vanish').hide,1);a.equal(R.SKILLS.rogue.find(s=>s.id==='smoke').hide,1);
 a.equal(Object.values(R.SKILLS).flat().filter(s=>s.hide).length,2);});
test('picks: every 3 levels L3..L48 plus L50, 17 in all',()=>{
 const at=[];for(let l=1;l<=50;l++)if(R.picksReached(l)>R.picksReached(l-1))at.push(l);
 a.deepEqual(at,[3,6,9,12,15,18,21,24,27,30,33,36,39,42,45,48,50]);a.equal(R.picksReached(50),17);a.equal(R.picksReached(1),0);a.equal(R.picksReached(99),17);});
test('ranks: MP = ceil(mp*(1+0.4(r-1))), power = p*(1+0.2(r-1)); an upgrade always costs more MP',()=>{
 for(const s of Object.values(R.SKILLS).flat()){const m=[1,2,3].map(r=>R.rankMp(s,r));a.deepEqual(m,[s.mp,Math.ceil(s.mp*1.4-1e-9),Math.ceil(s.mp*1.8-1e-9)]);
  a.ok(m[1]>m[0]&&m[2]>m[1],s.id);[1,2,3].forEach(r=>a.ok(Math.abs(R.rankPow(s,r)-s.p*(1+0.2*(r-1)))<1e-12));}
 a.deepEqual([1,2,3].map(r=>R.rankMp({mp:2},r)),[2,3,4]);a.deepEqual([1,2,3].map(r=>R.rankMp({mp:12},r)),[12,17,22]);});
test('ranks in a fight: the rank MP is paid and a rank 3 hit is bigger (same seed); Mend heals by rank',()=>{
 const mk=r=>{const c=ch('warrior',20,['titan']);c.ranks={titan:r};c.mp=99;const m=R.encounter(1,20,.2,'normal',1).map(x=>Object.assign(x,{hp:99999,maxhp:99999,def:0}));const F=new R.Fight([c],m,'normal',4);const t=F.act(0,'skill','titan',0);return {c,dmg:99999-F.m[0].hp,t};};
 const x1=mk(1),x3=mk(3);a.equal(99-x1.c.mp,12);a.equal(99-x3.c.mp,22);a.ok(x3.dmg>x1.dmg*1.3,x1.dmg+' vs '+x3.dmg);
 const heal=r=>{const m=R.newChar('S','elf','mage',{man:3},'mend');m.lvl=10;m.ranks={mend:r};m.mp=99;const w=R.newChar('W','human','warrior',{},'cleave');w.lvl=10;w.hp=1;const F=new R.Fight([m,w],R.encounter(1,1,.2,'normal',1),'normal',1);F.act(0,'skill','mend',0,1);return w.hp-1;};
 const h1=heal(1),h3=heal(3),mp=(()=>{const m=R.newChar('S','elf','mage',{man:3},'mend');m.lvl=10;return R.magicPower(m);})();a.equal(h1,Math.round(mp*1.6));a.equal(h3,Math.round(mp*1.6*1.4));});

// ---- 3 cards and the fill rule ----
const kinds=o=>o.map(x=>x.kind).join(',');
test('fill rule: 1 upgrade + 2 new normally; new = lowest unlock level first',()=>{
 const c=ch('warrior',3,['cleave']);const o=R.pickOptions(c,1);a.equal(kinds(o),'up,new,new');a.equal(o[0].id,'cleave');a.equal(o[0].rank,2);a.equal(o[0].mp,5);
 a.deepEqual(o.slice(1).map(x=>x.id).sort(),['bash','rally']);
 const d=ch('warrior',18,['cleave','bash','rally','rage','quake','titan']);d.pk=5;const p=R.pickOptions(d,3);a.equal(kinds(p),'up,new,new');a.deepEqual(p.slice(1).map(x=>x.id),['sunder','whirl']);});
test('fill rule: fewer than 2 new -> extra upgrades; nothing to upgrade -> extra new; fewer than 3 options -> what exists; none -> no pick',()=>{
 const all=R.SKILLS.warrior.map(s=>s.id);
 let c=ch('warrior',15,all.slice(0,6));c.pk=4;a.equal(kinds(R.pickOptions(c,1)),'up,new,up','1 new unlocked (sunder) -> up,new,up');
 c=ch('warrior',12,all.slice(0,6));c.pk=3;a.equal(kinds(R.pickOptions(c,1)),'up,up,up','0 new -> 3 upgrades');
 c=ch('warrior',9,['cleave','bash']);c.ranks={cleave:3,bash:3};c.pk=0;const o=R.pickOptions(c,1);a.equal(kinds(o),'new,new,new','nothing upgradable -> 3 new');a.deepEqual(o.map(x=>x.id).sort(),['quake','rage','rally']);
 c=ch('warrior',3,['cleave','bash','rally']);c.ranks={cleave:3,bash:3,rally:2};c.pk=0;a.deepEqual(R.pickOptions(c,1).map(x=>x.kind+':'+x.id),['up:rally'],'only 1 option exists');
 c=ch('warrior',50,all);c.ranks=Object.fromEntries(all.map(id=>[id,3]));c.pk=10;a.ok(R.picksPending(c)>0);a.deepEqual(R.pickOptions(c,1),[],'no options: nothing offered');a.equal(R.takePick(c,{kind:'up',id:'cleave'},1),false);a.equal(R.picksPending(c),7,'and nothing lost');
 c=ch('warrior',2,['cleave']);a.equal(R.picksPending(c),0);a.deepEqual(R.pickOptions(c,1),[]);});
test('the upgrade card comes from the active 5 first; cards are the same when reopened and differ only with the seed',()=>{
 const c=ch('rogue',30,['stab','poison','smoke','flurry','shadow','assassin']);R.migrateSkills(c);c.ranks.assassin=1;
 for(let s=1;s<=50;s++){const o=R.pickOptions(c,s);a.ok(c.active.includes(o[0].id),'upgrade not from the active 5 at seed '+s);a.deepEqual(R.pickOptions(c,s),o);}
 c.active.forEach(id=>c.ranks[id]=3);a.equal(R.pickOptions(c,9)[0].id,'assassin','then the rest');
 const seen=new Set();for(let s=1;s<=40;s++)seen.add(R.pickOptions(ch('mage',3,['bolt']),s).map(x=>x.id).sort().join());a.equal(seen.size,1,'L3 mage: frost+mend are the only new -> same set of cards');
 const many=new Set();for(let s=1;s<=40;s++){const c2=ch('mage',30,['bolt','frost','mend','storm','nova']);c2.pk=4;many.add(R.pickOptions(c2,s)[0].id);}a.ok(many.size>1,'seed changes the upgrade pick');});
test('taking cards: only offered cards work; a new skill joins the active list while it has room; 17 picks reach L50 and every pick had 3 cards',()=>{
 for(const cls of ['warrior','rogue','archer','mage'])for(const pol of ['new','up','mix']){const c=ch(cls,1);R.migrateSkills(c);let n=0;
  for(let l=1;l<=50;l++){c.lvl=l;while(R.picksPending(c)>0){const o=R.pickOptions(c,77);a.equal(o.length,3,cls+' '+pol+' L'+l+' only '+o.length+' cards');
   a.equal(R.takePick(c,{kind:'up',id:'nope'},77),false);const pick=pol==='new'?(o.find(x=>x.kind==='new')||o[0]):pol==='up'?o[0]:o[n%3];a.ok(R.takePick(c,pick,77));n++;}}
  a.equal(n,17);a.equal(R.picksTaken(c),17);a.ok(R.activeOf(c).length<=5);a.ok(c.active.every(id=>c.skills.includes(id)));
  if(pol==='new'){a.equal(c.skills.length,16,cls+': taking new every time learns all 16 by L50');}}
 const c=ch('warrior',15,['cleave','bash','rally','rage','quake']);R.migrateSkills(c);c.pk=4;const o=R.pickOptions(c,1);const nw=o.find(x=>x.kind==='new');R.takePick(c,nw,1);
 a.equal(c.active.length,5);a.ok(!c.active.includes(nw.id),'6th skill is learned but not active');a.ok(c.skills.includes(nw.id));});

// ---- loadout cap of 5 ----
test('loadout: at most 5 active per member, swap when full, 1 always stays, members independent',()=>{
 const all=R.SKILLS.archer.map(s=>s.id),c=ch('archer',50,all),d=ch('archer',50,all);R.migrateSkills(c);R.migrateSkills(d);
 a.deepEqual(c.active,all.slice(0,5));a.equal(R.setActive(c,'comet',true),false,'6th refused without a swap');a.equal(c.active.length,5);
 a.ok(R.setActive(c,'comet',true,'volley'));a.deepEqual(c.active,['aimed','comet','pin','hawk','rain']);a.deepEqual(d.active,all.slice(0,5),'other member unchanged');
 for(const id of ['aimed','comet','pin','hawk'])a.ok(R.setActive(c,id,false));a.equal(R.setActive(c,'rain',false),false,'last one stays');a.deepEqual(c.active,['rain']);
 for(const id of all)R.setActive(c,id,true);a.equal(c.active.length,5);a.equal(R.setActive(c,'bogus',true),false);
 c.active=all.slice();a.equal(R.activeOf(c).length,5,'a hand-edited save with 16 active still fights with 5');});
test('fights use only the active 5: a learned but inactive skill falls back to Attack (no MP), simulate never uses it',()=>{
 const c=ch('warrior',50,R.SKILLS.warrior.map(s=>s.id));R.migrateSkills(c);c.mp=200;const m=R.encounter(1,50,.2,'normal',2).map(x=>Object.assign(x,{hp:99999,maxhp:99999}));
 const F=new R.Fight([c],m,'normal',2);const t=F.act(0,'skill','worldbreaker',0);a.match(t,/ hits /);a.equal(c.mp,200);
 const t2=F.act(0,'skill','quake',0);a.match(t2,/uses Ground Slam/);a.equal(c.mp,192);
 const used=new Set();const P=R.Fight.prototype,keep=P.act;P.act=function(ci,cmd,arg,...r){if(cmd==='skill')used.add(arg);return keep.call(this,ci,cmd,arg,...r);};
 try{for(let s=1;s<=20;s++){const x=ch('warrior',50,R.SKILLS.warrior.map(s=>s.id));x.active=['titan','rally'];x.mp=60;R.simulate([x],R.encounter(5,50,.2,'normal',s),'normal',s,30);}}finally{P.act=keep;}
 a.deepEqual([...used].sort(),['titan']);});
test('Vanish (rogue L21, guard) hides her like Smoke Veil: next hit is a sure x2.0 crit',()=>{
 const r=R.newChar('Mira','cat','rogue',{sta:3},'stab');r.lvl=21;r.skills=['stab','vanish'];r.mp=60;const m=R.encounter(2,21,.4,'normal',3).map(x=>Object.assign(x,{hp:99999,maxhp:99999}));
 const F=new R.Fight([r],m,'normal',3);a.match(F.act(0,'skill','vanish'),/Mira uses Vanish\. Mira is hidden/);a.equal(F.isHidden(0),true);a.match(F.act(0,'attack',null,0),/strikes from hiding .*Critical hit!/);a.equal(F.isHidden(0),false);
 const w=R.newChar('W','human','warrior',{},'cleave');w.lvl=21;w.skills=['bulwark'];w.mp=50;const G=new R.Fight([w],R.encounter(1,1,.2,'normal',1),'normal',1);G.act(0,'skill','bulwark');a.equal(G.isHidden(0),false,'other guard skills hide nobody');});
test('old sims still work: learn() follows the old skillSlots count below L50 and needs the unlock level',()=>{
 for(const cls of Object.keys(R.SKILLS))for(const lvl of [1,3,9,12,15,18,30,45,49]){const c=ch(cls,lvl);c.skills=[];c.skills.push(R.SKILLS[cls][0].id);
  while(c.skills.length<R.skillSlots(lvl)){const s=R.SKILLS[cls].find(x=>!c.skills.includes(x.id));if(!s)break;a.ok(R.learn(c,s.id),cls+' L'+lvl+' '+s.id);}
  a.equal(c.skills.length,Math.min(16,R.skillSlots(lvl)));a.equal(R.learn(c,R.SKILLS[cls].find(x=>!c.skills.includes(x.id))?.id),false);}
 const c=ch('mage',14,['bolt','frost','mend','storm']);a.equal(R.learn(c,'flame'),false,'flame unlocks at L15');a.ok(R.learn(c,'nova'));
 for(const lvl of [1,10,30]){const e=ch('rogue',lvl);e.skills=[];while(e.skills.length<R.skillSlots(lvl)){const s=R.SKILLS.rogue.find(x=>!e.skills.includes(x.id));if(!s||!R.learn(e,s.id))break;}a.equal(e.skills.length,R.skillSlots(lvl),'from an empty list (t2721u sims) at L'+lvl);}});

// ---- migration ----
const fx=n=>JSON.parse(read('tests/fixtures/t3335u/browser-v109-'+n+'.json'));
function migrated(o){const h=harness({'sota.party.slot0':JSON.stringify(o),'sota.party':JSON.stringify(o),'sota.party.active':'0'});return h;}
test('migration L12 (VER 109 save, 5 skills): all kept, active = all 5, rank 1, no catch-up picks',()=>{
 const o=fx('L12'),h=migrated(o),L=h.r.live();L.party.forEach((c,k)=>{a.deepEqual(plain(c.skills),o.party[k].skills);a.deepEqual(plain(c.active),o.party[k].skills.slice(0,5));
  a.ok(c.skills.every(id=>c.ranks[id]===1));a.equal(h.R.picksPending(c),0);});});
test('migration L24 (VER 109 save, 6 skills): 6th stays learned (not active), 3 catch-up picks each, shown on the party list',()=>{
 const o=fx('L24'),h=migrated(o),L=h.r.live();L.party.forEach((c,k)=>{a.deepEqual(plain(c.skills),o.party[k].skills);a.deepEqual(plain(c.active),o.party[k].skills.slice(0,5));a.equal(h.R.picksPending(c),3);});
 h.r.partyScreen();a.equal(cls(h,'div','glowt').filter(e=>/3 skill picks ready/.test(e.textContent)).length,3);});
test('migration fake L30 with 6 skills gives 5 catch-up picks; L1 gives 0; L50 with 6 gives 12; L17 with 6 gives 0',()=>{
 const o=fx('L24');const c0=o.party[0];const mk=(lvl,skills)=>{const x=plain(o);x.party=[Object.assign(plain(c0),{lvl,skills})];delete x.party[0].pk;return migrated(x);};
 const s6=['bolt','frost','mend','storm','nova','rift'];
 for(const [lvl,sk,want] of [[30,s6,5],[1,['bolt'],0],[50,s6,12],[17,s6,0],[12,s6.slice(0,5),0]]){const h=mk(lvl,sk),c=h.r.live().party[0];a.equal(h.R.picksPending(c),want,'L'+lvl+' '+sk.length);a.deepEqual(plain(c.skills),sk);a.equal(c.active.length,Math.min(5,sk.length));}
 // and the catch-up picks really work: 5 cards taken, then none
 const h=mk(30,s6),c=h.r.live().party[0];for(let k=0;k<5;k++){const op=h.R.pickOptions(c,9);a.equal(op.length,3);a.ok(h.R.takePick(c,op[1],9));}a.equal(h.R.picksPending(c),0);a.equal(c.skills.length,s6.length+5-0-(0));});
test('a companion joins with only the start skill active and gets the picks for its level',()=>{
 for(const d of R.COMPANIONS){const c=R.makeCompanion(d,24);a.deepEqual(plain(R.activeOf(c)),[d.skill]);a.equal(R.picksPending(c),R.picksReached(24));}
 const h=harness();const L=h.r.live();L.party[0].lvl=9;Object.assign(h.pos,{x:14,y:49,f:0});h.S.onArchBump(0);const m=L.party.find(c=>c.name==='Mira');a.ok(m,'Mira joined');a.deepEqual(plain(h.R.activeOf(m)),['stab']);});

// ---- UI (harness) ----
test('fight menu lists only the active 5 with rank MP; an inactive learned skill is not in it',()=>{
 const h=harness(undefined,'mage'),L=h.r.live(),c=L.party[0];h.c.innerWidth=360;h.c.innerHeight=780;c.lvl=40;c.skills=R.SKILLS.mage.map(s=>s.id);h.R.migrateSkills(c);c.active=['bolt','frost','storm','nova','starfall'];c.ranks.bolt=3;c.mp=R.maxMp(c);
 h.r.startFight([Object.assign(R.encounter(1,1,.2,'normal',1)[0],{atk:0.0001,hp:9999,maxhp:9999})]);h.click(BA(h,'button').find(b=>b.className.includes('s4nl')&&!b.disabled));h.click(B(h,'[data-cmd4="spells"]'));
 const sk=[...BA(h,'[data-sk]')].map(b=>b.dataset.sk);a.deepEqual(sk.sort(),['bolt','frost','nova','starfall','storm']);a.match(txt(B(h,'[data-sk="bolt"]')),/Arcane Bolt R3 6MP/);a.match(txt(B(h,'[data-sk="starfall"]')),/Starfall 30MP/);});
test('Skills tab on the Backpack screen: 5 slots (empty ones dashed), unused rows with Use, swap asks which to swap out',()=>{
 const h=harness(undefined,'warrior'),L=h.r.live(),c=L.party[0];c.lvl=12;c.skills=['cleave','bash','rally'];h.R.migrateSkills(c);
 h.r.bagScreen(0);a.ok(q(h,'[data-sktab]'),'no Skills tab');a.ok(!q(h,'#skpanel'));h.click(q(h,'[data-sktab]'));a.ok(q(h,'#skpanel'),'tab did not open the panel');
 a.equal(qa(h,'[data-skslot]').length,5);a.equal(cls(h,'[data-skslot]','empty').length,2);a.match(txt(q(h,'[data-skslot="1"]')),/Shield Bash.*R1 · 2 MP/);a.match(q(h,'.skttl').textContent,/Skills \(3 of 5\)/);
 a.ok(q(h,'[data-skic="cleave"]'),'icon hook missing');a.equal(q(h,'[data-skic="cleave"]').textContent,'C','placeholder letter until skill-icons.js');
 c.skills.push('rage','quake','titan');c.ranks.rage=c.ranks.quake=c.ranks.titan=1;c.active.push('rage','quake');h.r.bagScreen(0);a.ok(q(h,'#skpanel'),'panel stays open on the sheet');h.click(q(h,'[data-sktab]'));a.ok(!q(h,'#skpanel'),'tab closes it');h.r.openSkills(0);
 a.equal(cls(h,'[data-skslot]','empty').length,0);a.ok(q(h,'[data-skrow="titan"]'));h.click(q(h,'[data-skuse="titan"]'));a.ok(q(h,'[data-skswapnote="titan"]'),'no swap prompt');
 h.click(q(h,'[data-skslot="1"]'));a.deepEqual(plain(c.active),['cleave','titan','rally','rage','quake']);a.ok(q(h,'[data-skrow="bash"]'));
 h.click(q(h,'[data-skslot="4"]'));a.deepEqual(plain(c.active),['cleave','titan','rally','rage']);h.click(q(h,'[data-skuse="quake"]'));a.equal(c.active.length,5,'Use with room adds directly');
 a.ok(cls(h,'div','s4sub').some(e=>e.textContent==='Skills: Cleave, Titan Strike, Rally, Berserk Blow, Ground Slam'),'side line shows the active 5');});
test('pick screen: 3 cards from the Backpack, taking one spends the pick and returns to the open panel; journal Skills button opens the same panel',()=>{
 const h=harness(undefined,'rogue'),L=h.r.live(),c=L.party[0];c.lvl=6;c.skills=['stab'];h.R.migrateSkills(c);a.equal(h.R.picksPending(c),2);
 h.r.bagScreen(0);a.match(txt(q(h,'[data-learn="0"]')),/Pick skill \(2\)/);h.click(q(h,'[data-learn="0"]'));a.equal(h.r.ui(),'skill');
 const cards=qa(h,'[data-pick-kind]');a.equal(cards.length,3);a.deepEqual([...cards].map(b=>b.dataset.pickKind),['up','new','new']);
 const id=cards[1].dataset.pickId;h.click(cards[1]);a.ok(c.skills.includes(id));a.equal(h.r.ui(),'skill','second pick shows next');h.click(qa(h,'[data-pick-kind]')[0]);
 a.equal(h.R.picksPending(c),0);a.equal(h.r.ui(),'equip');a.ok(q(h,'#skpanel'),'panel open after the last pick');
 a.ok(read('intro.js').includes('S.rpg.openSkills(0)')&&read('intro.js').includes('go("Skills"'));h.r.closeUI();h.r.openSkills(0);a.ok(q(h,'#skpanel'));});
test('level-up popup says "Skill pick ready!" only when a pick was reached',()=>{
 const p=read('party.js');a.ok(p.includes('R.picksPending(c)>pp0?" Skill pick ready!":""'));a.ok(!p.includes('New skill ready'));a.ok(!p.includes('"Learn skill"'));});
test('VER 110 with rules.js v29, party.js v47, intro.js v23 pinned in index.html and sw.js',()=>{
 const sw=read('sw.js'),html=read('index.html');a.match(sw,/^const VER="110",/);for(const p of ['rules.js?v=29','party.js?v=47','intro.js?v=23'])for(const s of [sw,html])a.ok(s.includes(p),p);});

// ---- old-save companion repair (plan item 8; Eve's add-on) ----
const MZ=(()=>{const c={window:{}};vm.createContext(c);vm.runInContext(read('maze-data.js'),c);return c.window.MAZE;})();
const cellIn=z=>{for(let i=0;i<MZ.n*MZ.n;i++)if(+MZ.zone[i]===z){const x=i%MZ.n,y=(i/MZ.n)|0;if(!MZ.camps.some(c=>c[0]===x&&c[1]===y))return [x,y];}};
function soloSave(at,extra){const o=fx('L12');o.party=o.party.slice(0,1);o.party[0].lvl=20;Object.assign(o,{at},extra||{});return o;}
const names=h=>plain(h.r.live().party.map(c=>c.name));
test('companion repair: past T1 without Mira (lastTav T1) -> Mira added once at the party level, start skill active; a 2nd run adds nobody',()=>{
 const h=migrated(soloSave({x:0,y:64,f:0,name:'the start'},{lastTav:{t:0,x:14,y:49,f:0}}));
 a.deepEqual(names(h),['Tess','Mira'],'repaired by the load itself');a.deepEqual(plain(h.r.live().joinRepair),['Mira']);const m=h.r.live().party[1];a.equal(m.lvl,h.R.partyLevel([h.r.live().party[0]]));a.deepEqual(plain(h.R.activeOf(m)),['stab']);
 a.deepEqual(plain(h.r.repairJoins()),[]);a.deepEqual(names(h),['Tess','Mira'],'no duplicate');});
test('companion repair: saved in zone 5 with the hero alone -> Mira, Sorrel, Brunn in that order (nobody for T3); zone 3 with Mira -> only Sorrel',()=>{
 const [x5,y5]=cellIn(5),h=migrated(soloSave({x:x5,y:y5,f:0,name:'zone 5'}));a.equal(h.r.tavReached(),3);a.deepEqual(plain(h.r.repairJoins()),[]);a.deepEqual(names(h),['Tess','Mira','Sorrel','Brunn']);
 a.deepEqual(plain(h.R.activeOf(h.r.live().party[3])),['cleave']);a.deepEqual(plain(h.r.live().joinRepair),['Mira','Sorrel','Brunn']);
 const [x3,y3]=cellIn(3),o=fx('L12');o.at={x:x3,y:y3,f:0,name:'zone 3'};const g=migrated(o);a.deepEqual(names(g),['Tess','Mira','Sorrel']);
 const [x1,y1]=cellIn(1),k=migrated(soloSave({x:x1,y:y1,f:0,name:'zone 1'}));a.deepEqual(names(k),['Tess'],'zone 1: no tavern passed');a.deepEqual(plain(k.r.repairJoins()),[]);});
test('companion repair: a save that already has everyone gets no duplicate; L12/L24 fixtures (at Tavern 1) are unchanged',()=>{
 const [x5,y5]=cellIn(5),o=soloSave({x:x5,y:y5,f:0,name:'zone 5'});const h0=migrated(o);const full=plain(h0.r.live());a.equal(full.party.length,4);
 const h=migrated(full);a.deepEqual(plain(h.r.repairJoins()),[]);a.deepEqual(names(h),['Tess','Mira','Sorrel','Brunn']);
 for(const n of ['L12','L24']){const g=migrated(fx(n));a.deepEqual(plain(g.r.repairJoins()),[]);a.deepEqual(names(g),fx(n).party.map(c=>c.name));}});
test('companion repair runs on load (loadSlot/restore) and before a tavern bump; init load schedules it after story.js',()=>{
 const o=soloSave({x:18,y:24,f:1,name:'Tavern 2'});const h=migrated({});h.storage.set('sota.party.slot1',JSON.stringify(o));a.ok(h.r.loadSlot(1));a.deepEqual(names(h),['Tess','Mira','Sorrel'],'T2 save: Mira and Sorrel');
 const p=read('party.js');a.ok(p.includes('setTimeout(repairJoins,0)'));a.ok(p.includes('s5init();repairJoins();'));
 const b=migrated(soloSave({x:0,y:64,f:0,name:'the start'},{lastTav:{t:0,x:14,y:49,f:0}}));Object.assign(b.pos,{x:19,y:24,f:3});b.S.onArchBump(1);a.deepEqual(names(b),['Tess','Mira','Sorrel'],'bump at T2 repairs Mira, then Sorrel joins as normal');});
