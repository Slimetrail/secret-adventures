// t3335u phase 4 (t3338u): talk-picker core, validator, mood fallback, portrait table, repeat rate, wiring. One file, node --test.
"use strict";
const test=require("node:test"),a=require("node:assert"),fs=require("fs"),path=require("path"),vm=require("vm"),crypto=require("crypto");
const root=path.join(__dirname,".."),read=f=>fs.readFileSync(path.join(root,f),"utf8");
const T=require(path.join(root,"talk-picker.js")),P=require(path.join(root,"portraits-data.js")),CK=require(path.join(root,"tools","check-t3338u-talks.js")),SIM=require("./t3338u_repeat_sim.js");
const rooms=CK.roomArt(),FIX=path.join(__dirname,"fixtures","t3338u-talks-test.js");
const fixture=()=>CK.load(FIX).batches;
const good=()=>({id:"T38-art-5-mira-01",slot:"art-room",place:"zone1-02-slime",room_id:5,zones:[1],mix:"mira",brunn:null,visit:"first",teller:null,moment:null,lines:[["Q","calm","[test] a."]],journal:null});
const batch=talks=>[{version:1,brief:"t3338u",batch:"X",talks}];
const errs=t=>T.validate(batch([t]),rooms).errors.map(e=>e.why).join(" | ");
test("validator: the TEST-ONLY fixture passes only with allowTest; it is skipped (0 talks) otherwise",()=>{
 const v=T.validate(fixture(),rooms,{allowTest:true});a.equal(v.errors.length,0,JSON.stringify(v.errors.slice(0,3)));a.equal(v.talks.length,61);a.equal(v.warnings.length,0,JSON.stringify(v.warnings.slice(0,3)));a.ok(v.talks.every(t=>/^TEST01-/.test(t.id)),"t3335u phase 5 (Eve): every fixture id is TEST01-only, never a real T38- id");
 const v2=T.validate(fixture(),rooms);a.equal(v2.talks.length,0);a.ok(v2.batches[0].skipped);a.equal(T.validate(batch([good()]),rooms).talks.length,1);});
test("validator rejects: moods outside the 9, class/race words, spoilers, speakers outside the mix, bad rooms, tavern pairs, teller, fight length, duplicates",()=>{
 const m=(f,re)=>{const t=good();f(t);a.match(errs(t),re);};
 m(t=>t.lines[0][1]="grumpy",/mood grumpy/);m(t=>t.lines[0][1]="Calm",/mood Calm/);
 for(const w of ["the warrior","an elf","our mage","a dwarf","that cat","human"])m(t=>t.lines[0][2]="[test] "+w+" here.",/class or race word/);
 for(const w of ["your father","the rite","harnessed","the drawer"])m(t=>t.lines[0][2]="[test] "+w+".",/spoiler word/);
 m(t=>t.lines.push(["S","calm","[test] b."]),/speaker S is not in mix mira/);m(t=>t.lines.push(["X","calm","x"]),/speaker X/);
 m(t=>t.lines[0][2]="[test] {S} is here.",/token \{S\}/);m(t=>t.lines[0][2]="[test] {Hero}.",/unknown token/);
 m(t=>t.place="zone1-01-rat-entrance",/does not match room 5/);m(t=>{t.room_id=80;},/room 80|does not match/);m(t=>{t.zones=[2];},/zones must be null or \[1\]/);
 m(t=>t.visit=null,/visit must be first or later/);m(t=>t.mix="sorrel",/mix must be/);m(t=>t.brunn="save",/Brunn is not in the mix/);
 m(t=>Object.assign(t,{slot:"tavern",place:"tavern:4",room_id:null,zones:null,teller:"Q"}),/mix mira cannot be at tavern:4/);
 m(t=>Object.assign(t,{slot:"tavern",place:"tavern:1",room_id:null,zones:null,teller:null}),/teller/);
 m(t=>Object.assign(t,{slot:"tavern",place:"tavern:1",room_id:null,zones:null,teller:"S"}),/teller S|speaker S/);
 m(t=>Object.assign(t,{slot:"tavern",place:"tavern:2",room_id:null,zones:null,mix:"brunn+mira+sorrel",teller:"A",lines:[["A","calm","x"]]}),/need brunn save or died/);
 m(t=>Object.assign(t,{slot:"fight",place:null,room_id:null,zones:null,visit:null,moment:"win",lines:[["Q","calm","a"],["Q","calm","b"],["Q","calm","c"]]}),/1-2 lines/);
 m(t=>Object.assign(t,{slot:"fight",place:null,room_id:null,zones:null,visit:null,moment:"lowhp"}),/moment must be/);
 const r=room=>{const t=good();t.room_id=room;t.place=rooms[room][1];t.zones=[5];return errs(t);};a.match(r(80),/stay fixed/);a.match(r(84),/stay fixed/);
 a.match(T.validate(batch([good(),good()]),rooms).errors.map(e=>e.why).join(),/duplicate id/);
 a.match(T.validate([{version:1,brief:"x",batch:"B",talks:[]}],rooms).errors[0].why,/batch must be/);});
test("mood list and the ONE fallback table: laugh->happy, thinking->calm, sad->calm, scared->shock, tired->sad->calm, unknown->calm",()=>{
 a.deepEqual(P.MOODS,["calm","happy","laugh","thinking","sad","scared","shock","angry","tired"]);a.deepEqual(T.MOODS,P.MOODS);
 // WO-SA-DIALOGUE-ART-REPLACE-ALL / t3213u: no walk table any more; a mood outside the speaker's own approved set shows that speaker's calm
 a.deepEqual(P.MOOD_FALLBACK,{});a.equal(P.LEGACY,null);
 a.deepEqual(P.SPEAKER_MOODS,{H:["calm","happy","sad","scared","shock","thinking","tired"],Q:["angry","calm","happy","laugh","sad","scared","shock","thinking","tired"],S:["angry","calm","happy","sad","shock","thinking","tired"],A:["angry","calm","sad","shock","tired"]});
 a.deepEqual(P.chain("tired"),["tired","calm"]);a.equal(P.moodFor("tired",["calm","sad"]),"calm");a.equal(P.moodFor("laugh",["calm","laugh"]),"laugh");
 a.equal(P.portrait("A",null,null,"happy").mood,"calm");a.equal(P.portrait("H","elf","elf","angry").mood,"calm");a.equal(P.portrait("S",null,null,"laugh").mood,"calm");a.equal(P.portrait("Q",null,null,"laugh").mood,"laugh");
 // nothing else in the code base carries a second mood table
 for(const f of ["talk-picker.js","story.js"])a.doesNotMatch(read(f),/laugh\s*:\s*["']happy/);});
test("portrait table: approved art-portraits pack for everyone, owner slot K1-K4, tall box by ratio, no PNG or 2x copies",()=>{
 // WO-SA-DIALOGUE-ART-REPLACE-ALL: the approved pack under art-portraits/ (768x1024, 3:4); hero is the approved human-knight set for every race
 const HERO={base:"art-portraits/hero/hero",moods:P.SPEAKER_MOODS.H,ratio:[3,4]};
 a.deepEqual(P.PARTY,{H:HERO,"H.human":HERO,"H.elf":HERO,"H.dwarf":HERO,"H.cat":HERO,Q:{base:"art-portraits/mira/mira",moods:P.SPEAKER_MOODS.Q,ratio:[3,4]},S:{base:"art-portraits/sorrel/sorrel",moods:P.SPEAKER_MOODS.S,ratio:[3,4]},A:{base:"art-portraits/brunn/brunn",moods:P.SPEAKER_MOODS.A,ratio:[3,4]}});
 for(const [k,e] of Object.entries(P.PARTY))for(const m of e.moods)a.ok(fs.existsSync(path.join(root,e.base+"-"+m+".webp")),k+" "+m);a.deepEqual(Object.keys(P.OWNERS),["K1","K2","K3","K4"]);a.deepEqual(Object.values(P.OWNERS).map(o=>o.name),["Brannoc","Wynn","Sylvaine","Miso"]);
 for(const k of ["K1","K2","K3","K4"])a.ok(fs.existsSync(path.join(root,P.OWNERS[k].base+".webp")),k);
 const q=P.portrait("Q","cat","cat","laugh");a.equal(q.src,"art-portraits/mira/mira-laugh.webp");a.equal(q.kind,"party");a.equal(P.boxHeight(q),Math.round(124*4/3));
 for(const r of ["human","elf","dwarf","cat"])a.equal(P.portrait("H",null,r,"calm").src,"art-portraits/hero/hero-calm.webp",r);
 a.equal(P.portrait("A","dwarf","dwarf","happy").src,"art-portraits/brunn/brunn-calm.webp");a.equal(P.portrait("S","elf","elf","scared").src,"art-portraits/sorrel/sorrel-calm.webp");
 for(const c of ["H","Q","S","A"])for(const m of P.MOODS)a.doesNotMatch(P.portrait(c,null,null,m).src,/^art6\/|^art-dialogue\//);
 const k=P.portrait("K3",null,null,"tired");a.equal(k.src,"art6/shop/owner-3.webp");a.equal(k.kind,"owner");a.equal(P.boxHeight(k),Math.round(124*516/528));
 const tbl={PARTY:{Q:{base:"x/mira",moods:["calm","happy","sad"],ratio:[1,2],png:true,x2:true}},OWNERS:{K1:{base:"x/k1",moods:["calm"],ratio:[3,5],x2:true}}};
 const m=P.portrait("Q","cat","cat","tired",tbl);a.deepEqual([m.src,m.x2,m.png,m.mood,P.boxHeight(m)],["x/mira-calm.webp",null,null,"calm",248]); // tired not in that sheet -> calm; no PNG / 2x copies
 const o=P.portrait("K1",null,null,"angry",tbl);a.deepEqual([o.src,P.boxHeight(o)],["x/k1.webp",207]);a.equal(P.portrait("D",null,null,"calm"),null);
 a.deepEqual([P.BOX.width,P.BOX.party,P.BOX.owner],[124,[3,4],[3,5]]);});
test("shuffle bag: every talk once per bag, never back-to-back (pool >= 2), never within the last 3 (pool >= 4), new talks join without a reset",()=>{
 for(const n of [2,3,4,5,7,12,20]){const ids=[...Array(n)].map((_,i)=>"t"+i),st={},seq=[];for(let i=0;i<n*40;i++)seq.push(T.draw(st,ids,777,"k"));
  for(let i=1;i<seq.length;i++)a.notEqual(seq[i],seq[i-1],"n="+n);const k=T.recentK(n);for(let i=0;i<seq.length;i++)a.ok(!seq.slice(Math.max(0,i-k),i).includes(seq[i]),"n="+n+" within "+k);
  for(let s=0;s<seq.length;s+=n)a.equal(new Set(seq.slice(s,s+n)).size,n);}
 const st={},ids=["a","b","c","d","e"];const first=[T.draw(st,ids,5,"k"),T.draw(st,ids,5,"k")];const more=ids.concat(["f","g"]);const rest=[];for(let i=0;i<5;i++)rest.push(T.draw(st,more,5,"k"));
 a.equal(new Set(first.concat(rest)).size,7,"bag finished with the added talks before any repeat");
 // ok() skips an unplayable talk without losing it from the bag
 const s2={};const got=[];for(let i=0;i<5;i++)got.push(T.draw(s2,ids,9,"k",id=>id!=="c"||i>=3));a.equal(new Set(got).size,5);});
test("pools: exact mix first, then smaller mixes (largest first), hero-alone talks only for a hero alone, brunn branch, down falls back to low-hp",()=>{
 const ts=T.validate(fixture(),rooms,{allowTest:true}).talks;
 a.deepEqual(T.subsetMixes("brunn+mira+sorrel"),["brunn+mira+sorrel","mira+sorrel","mira"]);a.deepEqual(T.subsetMixes("mira"),["mira"]);a.deepEqual(T.subsetMixes("hero"),["hero"]);
 const ctx=(o)=>Object.assign({zone:1,brunn:null},o);
 let p=T.pools(ts,ctx({slot:"art-room",room:4,visit:"first",mix:["Q","S"]}));a.deepEqual(p.map(x=>[x.mix,x.tier]),[["mira","subset"]]);
 p=T.pools(ts,ctx({slot:"art-room",room:4,visit:"first",mix:[]}));a.deepEqual(p.map(x=>x.mix),["hero"]);a.equal(p[0].key,"t38:art-room:r4:hero:first");
 p=T.pools(ts,ctx({slot:"tavern",tavern:4,visit:"first",mix:["A","Q","S"],brunn:"died"}));a.equal(p[0].list.length,1);a.equal(p[0].list[0].brunn,"died");a.equal(p[0].key,"t38:tavern:t4:brunn+mira+sorrel:died:first");
 p=T.pools(ts,ctx({slot:"camp",zone:3,mix:["Q"]}));a.equal(p.length,0,"zones [1,2] only");
 const dts=ts.filter(t=>!(t.moment==="down"&&t.mix==="mira"));p=T.pools(dts,ctx({slot:"fight",moment:"down",mix:["Q"]}));a.ok(p[0].key.endsWith(":low-hp"));
 // speaker asleep/hurt: can() filters inside the bag
 const dev=T.freshDevice(3),save={};const r=T.pick(ts,ctx({slot:"fight",moment:"low-hp",mix:["Q"],can:c=>c!=="Q"}),dev,save);a.equal(r,null,"no mira line when mira is the one hurt and there is no other mix");});
test("device memory survives a new game; the save copy is used only when the device copy is gone; a KO restore does not replay",()=>{
 const ts=SIM.talksOf(5,"art-room"),ctx=SIM.ctxOf("art-room"),dev=T.freshDevice(42);let save={};const a1=[];for(let i=0;i<3;i++)a1.push(T.pick(ts,ctx,dev,save).talk.id);
 const savedCopy=JSON.parse(JSON.stringify(save));
 save={};const b1=T.pick(ts,ctx,dev,save).talk.id;const b2=T.pick(ts,ctx,dev,save).talk.id;a.equal(new Set(a1.concat([b1,b2])).size,5,"new game continues the same bag");
 // KO restore: the save goes back to savedCopy (3 heard) but the device knows 5 were heard -> no replay of b1/b2 now
 const after=T.pick(ts,ctx,dev,JSON.parse(JSON.stringify(savedCopy))).talk.id;a.ok([a1[0],a1[1]].includes(after),"the device bag decides: the next play is none of the last 3 heard ("+after+")");
 // device cleared (other phone): the save copy carries the bag
 const dev2=T.freshDevice(7),sv=JSON.parse(JSON.stringify(savedCopy));const c1=T.pick(ts,ctx,dev2,sv).talk.id,c2=T.pick(ts,ctx,dev2,sv).talk.id;a.equal(new Set(a1.concat([c1,c2])).size,5,"save copy used");
 // storage helpers
 const mem={d:{},getItem(k){return this.d[k]||null;},setItem(k,v){this.d[k]=v;}};a.equal(T.loadDevice(mem),null);T.saveDevice(mem,dev);a.deepEqual(T.loadDevice(mem),JSON.parse(JSON.stringify(dev)));a.equal(T.DEVICE_KEY,"sota-talk-heard-v1");
 mem.d[T.DEVICE_KEY]="{bad";a.equal(T.loadDevice(mem),null);});
test("repeat rate across new games: 0 back-to-back and 0 within the last k for every pool size, vs plain random 1/n",()=>{
 for(const x of SIM.run()){a.equal(x.picker.b2b,0,x.slot+" "+x.pool+" "+x.games);a.equal(x.picker.withinK,0);a.equal(x.picker.incompleteBags,0);
  a.ok(Math.abs(x.random.b2bPct-100/x.pool)<8,"baseline "+x.random.b2bPct+" vs "+100/x.pool);}});
test("fight gaps: low-hp in about 1 of 3 fights (gap 2-4), win line every 3-5 wins; seeded, never the same gap twice in a row",()=>{
 let prev=null;for(let k=0;k<200;k++){const g=T.gap(99,"t38:lowgap:"+k,2,4,prev);a.ok(g>=2&&g<=4);a.notEqual(g,prev);prev=g;}
 prev=null;let sum=0;for(let k=0;k<300;k++){const g=T.gap(99,"t38:wingap:"+k,3,5,prev);a.ok(g>=3&&g<=5);a.notEqual(g,prev);prev=g;sum+=g;}a.ok(Math.abs(sum/300-4)<0.3);
 const src=read("talk-picker.js");a.match(src,/F\.m\.some\(m=>m\.boss\)\)return r;/);a.match(src,/afterDue\(s\)\)return r;/);a.match(src,/ev\.warn\)return false/);a.match(src,/fightState\.low\|\|!fightState\.lowOk/);});
test("wiring: index order, sw SHELL, pins, VER 110, hooks in party.js / game.js / story.js, fixture not shipped, Mend r9 icons",()=>{
 const h=read("index.html"),sw=read("sw.js");a.match(sw,/^const VER="110",/);
 const srcs=[...h.matchAll(/<script src="([^"]+)"/g)].map(m=>m[1]);const zb=srcs.indexOf("zone4-banter.js?v=2");a.equal(srcs[srcs.length-1],"talk-picker.js?v=3");a.ok(zb>=0&&srcs.slice(zb+1).every(s=>/^(t3338u-talks-b\d+|talk-picker)\.js\?v=\d+$/.test(s)));
 a.ok(srcs.indexOf("portraits-data.js?v=1")>=0&&srcs.indexOf("portraits-data.js?v=1")<srcs.indexOf("story.js?v=27"));
 for(const f of ["portraits-data.js?v=1","talk-picker.js?v=3","story.js?v=27","game.js?v=27","party.js?v=50","skill-icons.js?v=2"]){a.ok(sw.includes('"'+f+'"'),"sw "+f);a.ok(h.includes('"'+f+'"'),"html "+f);}
 a.ok(!/t3338u-talks-test|fixtures\//.test(h+sw),"the test fixture is not shipped");
 const batches=fs.readdirSync(root).filter(f=>/^t3338u-talks-b\d+\.js$/.test(f));for(const b of batches){a.ok(h.includes(b+"?v="));a.ok(sw.includes(b+"?v="));}
 const loaded=batches.map(b=>CK.load(path.join(root,b))).flatMap(r=>r.batches||[]);a.equal(T.validate(loaded,rooms).errors.length,0,"shipped batches pass the validator");
 const party=read("party.js");a.match(party,/h6\("fightLow",low\)/);a.match(party,/S\.onRoomRevisit=id=>/);a.match(party,/h6\("wallAgain",id\)/);
 a.match(read("game.js"),/else\{saveRooms\(\);\/\*[^*]*\*\/if\(window\.SOTA&&SOTA\.onRoomRevisit\)SOTA\.onRoomRevisit\(rid\);\}/);
 const st=read("story.js");a.match(st,/window\.SA_PORTRAITS/);a.match(st,/object-position:50% 0/);a.match(st,/var\(--pfh,124px\)/);a.match(st,/race:m\?m\.race:null/);
 const icons=fs.readFileSync(path.join(root,"skill-icons.js"));a.equal(crypto.createHash("sha256").update(icons).digest("hex").slice(0,8),"b8138593");});
test("talk-picker in a fake browser: hooks wrap in place and stay quiet with no approved batches",()=>{
 const H={wall(){return "w";},camp(){return "c";},tavern(){return "t";},ateMeal(){return false;},fightStart(){return "s";},fightEnd(){return "e";},fightContinue(){return "f";}};
 const win={SOTA:{rpg:{s6:{roomArt:()=>rooms,st:()=>({walls:{},seen:{}}),who:()=>null,play:()=>true,brunnVer:()=>null},live:()=>({party:[{}],vseed:1,steps:0}),s5:{campBg:()=>null,tavernBg:()=>null}},state:()=>({zone:1})},S6H:H,
  localStorage:{getItem:()=>null,setItem(){}},document:{createElement:()=>({}),head:{appendChild(){}}},console};
 win.window=win;const ctx=vm.createContext(win);vm.runInContext(read("variety.js"),ctx);vm.runInContext(read("portraits-data.js"),ctx);vm.runInContext(read("talk-picker.js"),ctx);
 a.ok(win.TalkPicker&&win.TalkPicker.test);a.equal(win.TalkPicker.test.talks().length,0);a.equal(H.camp(0),"c");a.equal(H.tavern(0),"t");a.equal(H.fightStart(),"s");a.equal(typeof H.fightLow,"function");a.equal(typeof H.wallAgain,"function");});
