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
 c.active.forEach(id=>c.ranks[id]=3);a.equal(R.pickOptions(c,9)[0].id,c.skills.find(id=>!c.active.includes(id)),'then the rest');/* t3335u phase 3: strongest 5 active, so Smoke Veil is the one left out */
 const seen=new Set();for(let s=1;s<=40;s++)seen.add(R.pickOptions(ch('mage',3,['bolt']),s).map(x=>x.id).sort().join());a.equal(seen.size,1,'L3 mage: frost+mend are the only new -> same set of cards');
 const many=new Set();for(let s=1;s<=40;s++){const c2=ch('mage',30,['bolt','frost','mend','storm','nova']);c2.pk=4;many.add(R.pickOptions(c2,s)[0].id);}a.ok(many.size>1,'seed changes the upgrade pick');});
test('taking cards: only offered cards work; a new skill joins the active list while it has room; 17 picks reach L50 and every pick had 3 cards',()=>{
 for(const cls of ['warrior','rogue','archer','mage'])for(const pol of ['new','up','mix']){const c=ch(cls,1);R.migrateSkills(c);let n=0;
  for(let l=1;l<=50;l++){c.lvl=l;while(R.picksPending(c)>0){const o=R.pickOptions(c,77);a.equal(o.length,3,cls+' '+pol+' L'+l+' only '+o.length+' cards');
   a.equal(R.takePick(c,{kind:'up',id:'nope'},77),false);const pick=pol==='new'?(o.find(x=>x.kind==='new')||o[0]):pol==='up'?o[0]:o[n%3];a.ok(R.takePick(c,pick,77));n++;}}
  a.equal(n,17);a.equal(R.picksTaken(c),17);a.ok(R.activeOf(c).length<=5);a.ok(c.active.every(id=>c.skills.includes(id)));
  if(pol==='new'){const want=cls==='archer'?16:19;a.equal(c.skills.length,want,cls+': taking new every time learns all '+want+' by L50'+(cls==='archer'?'':' (incl. the free L50 capstone)'));}}
 const c=ch('warrior',15,['cleave','bash','rally','rage','quake']);R.migrateSkills(c);c.pk=4;const o=R.pickOptions(c,1);const nw=o.find(x=>x.kind==='new');R.takePick(c,nw,1);
 a.equal(c.active.length,5);a.ok(c.skills.includes(nw.id));/* t3335u phase 3: Sunder (2.6) is clearly better (>=1.25x) than the weakest active damage skill, Shield Bash (1.4), so it replaces it */a.ok(c.active.includes(nw.id),'clearly better new skill is auto-slotted');a.ok(!c.active.includes('bash'));a.ok(c.active.includes('rally'),'a guard is never auto-replaced');
 const d=ch('warrior',18,['cleave','bash','rally','rage','quake','titan']);R.migrateSkills(d);/* t3335u phase 4 (Eve): all-target skills x2.0 (Earthquake 1.9->3.8, Cleave 1.6->3.2) */a.deepEqual(plain(d.active),['quake','titan','cleave','rage','bash']);d.pk=5;
 d.lvl=21;d.pk=6;const ob=R.pickOptions(d,3).find(x=>x.id==='bulwark');if(ob){const tk=R.takePick(d,ob,3);a.equal(tk,true,'a guard never pushes out a damage skill when full');a.ok(!d.active.includes('bulwark'));}});

// ---- loadout cap of 5 ----
test('loadout: at most 5 active per member, swap when full, 1 always stays, members independent',()=>{
 const all=R.SKILLS.archer.map(s=>s.id),c=ch('archer',50,all),d=ch('archer',50,all);R.migrateSkills(c);R.migrateSkills(d);const top=['meteor','tempest','comet','thorns','sunshot'];/* t3335u phase 3: strongest 5 (power x rank); phase 4: all-target x2.0 */
 a.deepEqual(plain(c.active),top);a.equal(R.setActive(c,'aimed',true),false,'6th refused without a swap');a.equal(c.active.length,5);
 a.ok(R.setActive(c,'aimed',true,'sunshot'));a.deepEqual(plain(c.active),['meteor','tempest','comet','thorns','aimed']);a.deepEqual(plain(d.active),top,'other member unchanged');
 for(const id of ['tempest','comet','thorns','aimed'])a.ok(R.setActive(c,id,false));a.equal(R.setActive(c,'meteor',false),false,'last one stays');a.deepEqual(plain(c.active),['meteor']);
 for(const id of all)R.setActive(c,id,true);a.equal(c.active.length,5);a.equal(R.setActive(c,'bogus',true),false);
 c.active=all.slice();a.equal(R.activeOf(c).length,5,'a hand-edited save with 16 active still fights with 5');});
test('fights use only the active 5: a learned but inactive skill falls back to Attack (no MP), simulate never uses it',()=>{
 const c=ch('warrior',50,R.SKILLS.warrior.map(s=>s.id));R.migrateSkills(c);c.mp=200;const m=R.encounter(1,50,.2,'normal',2).map(x=>Object.assign(x,{hp:99999,maxhp:99999}));
 const F=new R.Fight([c],m,'normal',2);a.ok(!c.active.includes('cleave'),'strongest 5 leave Cleave out');const t=F.act(0,'skill','cleave',0);a.match(t,/ hits /);a.equal(c.mp,200);
 const wb=R.SKILLS.warrior.find(s=>s.id==='worldbreaker');const t2=F.act(0,'skill','worldbreaker',0);a.match(t2,/uses Worldbreaker/);a.equal(c.mp,200-wb.mp);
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
  a.equal(c.skills.length,Math.min(cls==='archer'?16:17,R.skillSlots(lvl)));/* approved L42/L48/L50 skills: 17 learned by L49 (archer has none new: 16) */a.equal(R.learn(c,R.SKILLS[cls].find(x=>!c.skills.includes(x.id))?.id),false);}
 const c=ch('mage',14,['bolt','frost','mend','storm']);a.equal(R.learn(c,'flame'),false,'flame unlocks at L15');a.ok(R.learn(c,'nova'));
 for(const lvl of [1,10,30]){const e=ch('rogue',lvl);e.skills=[];while(e.skills.length<R.skillSlots(lvl)){const s=R.SKILLS.rogue.find(x=>!e.skills.includes(x.id));if(!s||!R.learn(e,s.id))break;}a.equal(e.skills.length,R.skillSlots(lvl),'from an empty list (t2721u sims) at L'+lvl);}});

// ---- migration ----
const fx=n=>JSON.parse(read('tests/fixtures/t3335u/browser-v109-'+n+'.json'));
function migrated(o){const h=harness({'sota.party.slot0':JSON.stringify(o),'sota.party':JSON.stringify(o),'sota.party.active':'0'});return h;}
test('migration L12 (VER 109 save, 5 skills): all kept, active = all 5, rank 1, no catch-up picks',()=>{
 const o=fx('L12'),h=migrated(o),L=h.r.live();L.party.forEach((c,k)=>{a.deepEqual(plain(c.skills),o.party[k].skills);a.deepEqual(plain(c.active).sort(),o.party[k].skills.slice(0,5).sort());/* t3335u phase 3: all 5 (strongest first) */
  a.ok(c.skills.every(id=>c.ranks[id]===1));a.equal(h.R.picksPending(c),0);});});
test('migration L24 (VER 109 save, 6 skills): 6th stays learned (not active), 3 catch-up picks each, shown on the party list',()=>{
 const o=fx('L24'),h=migrated(o),L=h.r.live();L.party.forEach((c,k)=>{a.deepEqual(plain(c.skills),o.party[k].skills);a.equal(c.active.length,5);a.equal(c.active.filter(id=>!c.skills.includes(id)).length,0);a.equal(h.R.picksPending(c),3);});/* t3335u phase 3: which 5 = the strongest-5 test below */
 h.r.partyScreen();a.equal(cls(h,'div','glowt').filter(e=>/3 skill picks ready/.test(e.textContent)).length,3);});
test('migration fake L30 with 6 skills gives 5 catch-up picks; L1 gives 0; L50 with 6 gives 12; L17 with 6 gives 0',()=>{
 const o=fx('L24');const c0=o.party[0];const mk=(lvl,skills)=>{const x=plain(o);x.party=[Object.assign(plain(c0),{lvl,skills})];delete x.party[0].pk;return migrated(x);};
 const s6=['bolt','frost','mend','storm','nova','rift'];
 for(const [lvl,sk,want] of [[30,s6,5],[1,['bolt'],0],[50,s6,12],[17,s6,0],[12,s6.slice(0,5),0]]){const h=mk(lvl,sk),c=h.r.live().party[0];a.equal(h.R.picksPending(c),want,'L'+lvl+' '+sk.length);a.deepEqual(plain(c.skills),lvl>=50&&c.cls==='mage'?sk.concat(['starseal']):sk);/* approved: L50 mage is granted the free capstone starseal */a.equal(c.active.length,Math.min(5,sk.length));}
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
 a.equal(qa(h,'[data-skslot]').length,5);a.equal(cls(h,'[data-skslot]','empty').length,2);a.match(txt(q(h,'[data-skslot="1"]')),/Shield Bash.*R1.*2\u00a0MP/);/* t3335u phase 3: Graphics' two-line rank block */a.match(q(h,'.skttl').textContent,/Skills \(3 of 5\)/);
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
test('VER 110 with rules.js v30 (t3335u phase 3), party.js v48, intro.js v23 pinned in index.html and sw.js',()=>{
 const sw=read('sw.js'),html=read('index.html');a.match(sw,/^const VER="110",/);for(const p of ['rules.js?v=30','party.js?v=50','intro.js?v=23'])for(const s of [sw,html])a.ok(s.includes(p),p);});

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

// ---- t3335u phase 3 (Eve's check of 3f579b9): strongest 5 on load, one-time note ----
test('phase 3: L24 fixture loads with the STRONGEST 5 active: Tess and Sorrel keep Crystal Rift (and Mend), Mira keeps Final Cut',()=>{
 const o=fx('L24'),h=migrated(o),L=h.r.live(),by=n=>L.party.find(c=>c.name===n);
 for(const n of ['Tess','Sorrel']){const c=by(n);a.deepEqual(plain(c.active),['mend','rift','storm','nova','bolt'],n);/* phase 4: Void Storm hits all (1.4 x 2.0) */a.ok(c.skills.includes('frost'),'Frost Shard (1.6, now the weakest) stays learned');a.equal(c.slotv,1);}
 const m=by('Mira');a.deepEqual(plain(m.active),['smoke','assassin','flurry','shadow','stab']);/* phase 4 (Eve): her hide skill always keeps a slot */a.ok(m.active.includes('smoke'));a.ok(m.active.includes('assassin'),'Final Cut kept');a.ok(m.skills.includes('poison'),'Poison Blade (1.5, weakest) stays learned');
 h.r.partyScreen();});
test('phase 3: strongest = power x rank; the best heal is kept for a healer; guards come last; a ranked-up skill can win a slot',()=>{
 const m=ch('mage',24,['bolt','frost','mend','storm','nova','rift']);a.deepEqual(R.strongest5(m),['mend','rift','storm','nova','bolt'],'phase 4: Void Storm hits all, 1.4 x 2.0 = 2.8');
 m.ranks={storm:3};a.ok(Math.abs(R.skillScore(m,'storm')-1.4*1.4*2)<1e-9);m.ranks={frost:3};a.ok(Math.abs(R.skillScore(m,'frost')-1.6*1.4)<1e-9);a.deepEqual(R.strongest5(m),['mend','rift','storm','nova','frost'],'Frost Shard R3 (2.24) beats Arcane Bolt (1.8)');
 const h=ch('mage',33,['bolt','mend','renew','greatmend','nova','fallstar','flame']);a.deepEqual(R.strongest5(h),['greatmend','fallstar','nova','flame','bolt'],'one heal (the best), the rest damage');
 const w=ch('warrior',6,['cleave','bash','rally']);a.deepEqual(R.strongest5(w),['cleave','bash','rally'],'guards fill only spare slots');
 const r=ch('rogue',24,['stab','smoke','assassin']);a.equal(R.skillScore(r,'smoke'),3.4,'phase 4: hide = her best single hit (Final Cut 3.4)');a.deepEqual(R.strongest5(r),['smoke','assassin','stab']);});
test('phase 3: new picks auto-slot: room -> in; full -> replaces the weakest damage skill only when >=1.25x; a heal replaces a heal; guards never push out',()=>{
 const c=ch('mage',27,['bolt','frost','mend','storm','nova']);R.migrateSkills(c);c.pk=4;
 const a1=R.autoSlot(c,'x');a.equal(a1,null,'unknown id');
 c.skills.push('fallstar');c.ranks.fallstar=1;a.deepEqual(plain(R.autoSlot(c,'fallstar')),{in:'fallstar',out:'frost'},'phase 4: Void Storm (all) 2.8 now outranks Frost Shard 1.6');
 c.ranks.bolt=2;c.skills.push('flame');c.ranks.flame=1;a.equal(R.autoSlot(c,'flame'),null,'Flame 2.6 vs weakest Arcane Bolt R2 2.16: 1.25x (2.7) not reached');
 c.skills.push('renew');c.ranks.renew=1;a.deepEqual(plain(R.autoSlot(c,'renew')),{in:'renew',out:'mend'},'Renewal 2.4 >= 1.25 x Mend 1.6');
 c.skills.push('ward');c.ranks.ward=1;a.equal(R.autoSlot(c,'ward'),null);a.equal(c.active.length,5);
 const s=ch('mage',3,['bolt']);R.migrateSkills(s);s.skills.push('frost');a.deepEqual(plain(R.autoSlot(s,'frost')),{in:'frost',out:null});});
test('phase 3: one-time note on load: "swap skills in the Skills tab"; not again after it was shown and saved; not for saves with 5 or fewer skills',()=>{
 const h=migrated(fx('L24'));h.r.repairJoins();const t=h.document.getElementById('s4toast').textContent;a.match(t,/Swap skills any time in the Skills tab/);a.equal(h.r.live().skNote,1);
 h.document.getElementById('s4toast').textContent='';h.r.repairJoins();a.equal(h.document.getElementById('s4toast').textContent,'','shown once');
 a.equal(h.r.doSave(),true);const again=harness(Object.fromEntries(h.storage));again.r.repairJoins();a.doesNotMatch(again.document.getElementById('s4toast').textContent||'',/Skills tab/);
 const h12=migrated(fx('L12'));h12.r.repairJoins();a.doesNotMatch(h12.document.getElementById('s4toast').textContent||'',/Skills tab/);a.equal(h12.r.live().skNote,undefined);});
test('phase 3: the pick toast says where the new skill went',()=>{
 const src=read('party.js');a.match(src,/" It replaces "\+od\.n\+" in the 5\."/);a.match(src,/" Swap it in from the Skills tab\."/);});

// ---- t3335u phase 3: Graphics' skill icons + Skills tab art ----
const root=path.join(__dirname,'..');
test('phase 3: skill-icons.js, skills-tab.css and the 4 tab/paper WebP files are loaded and in the sw.js SHELL; VER stays 110',()=>{
 const sw=read('sw.js'),html=read('index.html');a.match(sw,/^const VER="110",/);
 for(const f of ['skill-icons.js?v=2','skills-tab.css?v=1','art-skills/paper-tile@2x.webp','art-skills/paper-tile@3x.webp','art-skills/tab-skills@2x.webp','art-skills/tab-skills@3x.webp'])a.ok(sw.includes('"'+f+'"'),f);
 a.match(html,/<script src="item-icons\.js\?v=4"><\/script><script src="skill-icons\.js\?v=2"><\/script>/);a.match(html,/<link rel="stylesheet" href="skills-tab\.css\?v=1">/);
 for(const f of ['skill-icons.js','skills-tab.css','art-skills/paper-tile@2x.webp','art-skills/paper-tile@3x.webp','art-skills/tab-skills@2x.webp','art-skills/tab-skills@3x.webp'])a.ok(fs.existsSync(path.join(root,f)),f);
 const css=read('skills-tab.css').replace(/\/\*[\s\S]*?\*\//g,'');a.match(css,/\.skic\{[^}]*image-rendering:pixelated/);a.match(css,/--sk-icon: 32px;/);a.match(css,/--sk-icon-sm: 16px;/);a.doesNotMatch(css,/break-all|overflow-wrap:\s*anywhere/);a.match(css,/hyphens:manual/);});
test('phase 3: every one of the 64 skills has an icon at ranks 1-3 (SOTA_SKILL_ICONS API); the game draws it in slots, rows and pick cards; a missing file falls back to the letter',()=>{
 const I=require(path.join(root,'skill-icons.js'));for(const cls of Object.keys(R.SKILLS))for(const s of R.SKILLS[cls])for(const r of [1,2,3]){a.ok(I.has(s.id),s.id);a.match(I.svg(s.id,r),/^<svg class="sic-svg"/);}
 const h=harness(undefined,'warrior');h.c.SOTA_SKILL_ICONS=I;if(h.c.window)h.c.window.SOTA_SKILL_ICONS=I;const c=h.r.live().party[0];c.lvl=12;c.skills=['cleave','bash','rally','rage','quake','titan'];c.slotv=1;h.R.migrateSkills(c);c.ranks.quake=2;h.r.openSkills(0);
 const ics=cls(h,'span','skic'),ic=ics[0];a.ok(ic,'slot icon');a.equal(ic.dataset.skic,c.active[0]);a.equal(ic.textContent,'','no letter when the art is loaded');a.ok(/art/.test(ic.className),'art class');a.equal(c.active[0],'quake');a.match(ic.innerHTML,/data-icon-id="quake2"/);/* phase 4: Earthquake (all) leads */
 const rw=ics.find(e=>/\bsm\b/.test(e.className));a.ok(rw&&!c.active.includes(rw.dataset.skic),'16 px row icon');
 const h2=harness(undefined,'warrior');const c2=h2.r.live().party[0];c2.lvl=3;c2.skills=['cleave'];h2.R.migrateSkills(c2);h2.r.openSkills(0);a.equal(q(h2,'[data-skic="cleave"]').textContent,'C','letter fallback without the file');});
test('phase 3: soft-hyphen names (Graphics table, 21 words) in the slots; learned rows keep one line "R1 · N MP"',()=>{
 const src=read('party.js');for(const w of ['Back|stab','World|break|er','Earth|split|ter','Heart|seek|er','War|lord\'s','Co|los|sus','Re|new|al','Shad|ow'])a.ok(src.includes('"'+w+'"'),w);
 const m=(src.match(/const SK_SHY=\{([^}]*)\}/)||[])[1]||'';a.equal((m.match(/":"/g)||[]).length,21);
 const h=harness(undefined,'warrior'),c=h.r.live().party[0];c.lvl=50;c.skills=R.SKILLS.warrior.map(s=>s.id);c.slotv=1;h.R.migrateSkills(c);c.active=['worldbreaker','earth','warlord','colossus','whirl'];h.r.openSkills(0);
 const nm=cls(h,'span','skname');a.equal(nm[0].textContent,'World\u00adbreak\u00ader');a.equal(nm[2].textContent,'War\u00adlord\'s Wrath');
 a.equal(cls(h,'span','skrk-r')[0].textContent,'R1');a.match(cls(h,'span','skrk-mp')[0].textContent,/^\d+\u00a0MP$/);a.match(txt(q(h,'[data-skrow="cleave"]')),/R1 · 3 MP/);});

// ---- t3335u phase 4 (Eve's check of fa809cd): hide skills get a real score; all-target skills x the average foe count ----
test('phase 4: a rogue\'s strongest 5 always keep one hide skill (migration AND auto-slot); hide = HIDE_VALUE x her best single-target hit',()=>{
 a.equal(R.HIDE_VALUE,1.0);a.equal(R.HIDE_MUL,2.0);
 let rnd=12345;const rn=()=>((rnd=(rnd*1103515245+12345)%2147483648)/2147483648);const rog=R.SKILLS.rogue;let n=0;
 for(let t=0;t<400;t++){const lvl=1+Math.floor(rn()*50),can=rog.filter(s=>s.lv<=lvl);if(!can.some(s=>s.hide))continue;
  const pick=can.filter((s,i)=>i===0||rn()<0.6||s.hide&&rn()<0.5).map(s=>s.id);if(!pick.some(id=>rog.find(s=>s.id===id).hide))pick.push(can.find(s=>s.hide).id);
  const c=ch('rogue',lvl,pick);c.ranks=Object.fromEntries(pick.map(id=>[id,1+Math.floor(rn()*3)]));R.migrateSkills(c);
  const hides=c.active.filter(id=>rog.find(s=>s.id===id).hide),hits=pick.filter(id=>rog.find(s=>s.id===id).k!=='guard').length;a.ok(hides.length>=1,'L'+lvl+' '+pick+' -> '+c.active);if(hits>=4)a.equal(hides.length,1,'only spare slots take a second hide: '+c.active);n++;
  a.equal(R.skillScore(c,hides[0]),R.bestSingle(c));}
 a.ok(n>200);
 for(const pol of ['new','up','mix']){const c=ch('rogue',1);R.migrateSkills(c);let k=0;
  for(let l=1;l<=50;l++){c.lvl=l;while(R.picksPending(c)>0){const o=R.pickOptions(c,31);const p=pol==='new'?(o.find(x=>x.kind==='new')||o[0]):pol==='up'?o[0]:o[k%3];R.takePick(c,p,31);k++;
   if(c.skills.some(id=>rog.find(s=>s.id===id).hide))a.ok(R.activeOf(c).filter(id=>rog.find(s=>s.id===id).hide).length>=1,pol+' L'+l+' '+R.activeOf(c));}}}
 const f=ch('rogue',30,['stab','poison','flurry','shadow','assassin']);R.migrateSkills(f);a.equal(f.active.length,5);f.skills.push('smoke');a.deepEqual(plain(R.autoSlot(f,'smoke')),{in:'smoke',out:'poison'},'full: a first hide skill replaces the weakest damage skill');
 f.skills.push('vanish');a.equal(R.autoSlot(f,'vanish'),null,'Vanish scores the same as Smoke Veil: no swap, still one hide');
 const w=ch('warrior',21,['cleave','bash','rally','bulwark']);a.equal(R.skillScore(w,'bulwark'),0,'other guards still score 0');});
test('phase 4: all-target damage skills count x AOE_TARGETS (2.0, the measured average foe count); heals and single hits are not weighted',()=>{
 a.equal(R.AOE_TARGETS,2.0);const m=ch('mage',50,R.SKILLS.mage.map(s=>s.id));
 for(const s of R.SKILLS.mage){const sc=R.skillScore(m,s.id);if(s.k==='guard')continue;a.ok(Math.abs(sc-s.p*(s.all&&/^(phys|magic)$/.test(s.k)?2:1))<1e-9,s.id+' '+sc);}
 for(const cls of Object.keys(R.SKILLS)){const c=ch(cls,50,R.SKILLS[cls].map(s=>s.id));R.migrateSkills(c);a.equal(c.active.length,5,cls);}});
