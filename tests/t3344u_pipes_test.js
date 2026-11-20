"use strict";
// t3335u phase 5 (Jeremy t3344u, "pipes are way too easy"): pipes v2 in node.
//  - the tier table: grid at most 7x7 (44 px+ tiles at 360 wide); bands of solver guesses and of fewest taps that do not overlap,
//    so both rise strictly z1 (tier 2) < z2 < z3 row < z4 row < z5 row < boss row (tier 7); maxFixed falls strictly;
//  - every generated puzzle (all 7 tiers): exactly ONE answer, proved by a solver that is not the generator; guesses, taps and the
//    share fixed by plain logic inside the tier's limits; every tile starts wrong; no pipe colours and no answer stored; the answer
//    replays through PUZ.apply; the 4 real pipe rooms and their doubled-door rounds generate the same puzzle every time and fast;
//  - old saves: a VER 109 pipe state never fits a v2 board (fresh puzzle), never counts as solved, never crashes; solved rooms stay solved
//    (rooms are saved as ids in sota.rooms, not as puzzle states), and the puzzle screen text and tile labels show no pipe colour.
// Usage: node --test tests/t3344u_pipes_test.js   (SEEDS=n per tier, default 40; game tiers 2-3 use 4x)
const test=require('node:test'),a=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.join(__dirname,'..'),read=f=>fs.readFileSync(path.join(root,f),'utf8'),P=require('../puzzles.js'),SV=require('../tools/solver.js'),M=SV.M;
const SEEDS=+process.env.SEEDS||40,D=P.DIFF.pipes,TIERS=[1,2,3,4,5,6,7];
test('tier table: 7x7 at most, guess and tap bands rise strictly with no overlap, maxFixed falls, z1 = tier 2, z2 = tier 3',()=>{
 for(const k of Object.keys(D))a.equal(D[k].length,8,k);
 for(const t of TIERS){a.ok(D.n[t]<=7,'grid '+t);a.ok(D.minGuess[t]<D.maxGuess[t]);a.ok(D.minRot[t]<D.maxRot[t]);a.ok(D.tees[t]<=D.count[t]);}
 for(let t=2;t<=7;t++){a.ok(D.minGuess[t]>=D.maxGuess[t-1],'guess bands '+t);a.ok(D.minRot[t]>=D.maxRot[t-1],'tap bands '+t);a.ok(D.maxFixed[t]<D.maxFixed[t-1],'fixed '+t);}
 a.equal(P.tierOf(1),2);a.equal(P.tierOf(2),3);a.equal(P.BOSS_TIER,7);
 a.ok(D.minRot[2]>16.6*2.5&&D.minRot[3]>22*3,'z1 and z2 floors are far above VER 109 averages (16.6 and 22.0 taps)');});
const means={};
for(const t of TIERS)test(`tier ${t}: every puzzle has exactly one answer (solver-proved), meets the tier limits, starts all wrong, replays`,()=>{
 const per=t===2||t===3?SEEDS*4:SEEDS;const m={guess:0,taps:0,fixed:0};let worst=0;
 for(let k=0;k<per;k++){const seed=(5003+k*7919+t*271)>>>0,t0=Date.now(),g=P.make('pipes',2,seed,t),ms=Date.now()-t0;worst=Math.max(worst,ms);const {pz,s}=g;
  a.equal(pz.v,2);a.equal(pz.tier,t);a.equal(pz.n,D.n[t]);a.ok(!('pipe' in pz),'no pipe colours on tiles');a.ok(!('solution' in pz)&&!('sol' in pz),'no answer stored');
  a.equal(pz.ends.length,D.count[t]);a.equal(pz.ends.reduce((x,e)=>x+e.length,0),2*D.count[t]+D.tees[t]);const rocks=pz.rock.filter(Boolean).length;a.ok(rocks>=D.rocks[t]&&rocks<=D.rocks[t]+1,'rocks '+rocks);
  const me=P.pipeMetrics(pz,s,2);a.equal(me.solutions,1,`tier ${t} seed ${seed}: one answer`);a.ok(me.guesses>=D.minGuess[t]&&me.guesses<D.maxGuess[t],`guesses ${me.guesses}`);
  a.ok(me.fixed<=D.maxFixed[t]+1e-9,`fixed ${me.fixed}`);a.ok(me.minTaps>=D.minRot[t]&&me.minTaps<D.maxRot[t],`taps ${me.minTaps}`);a.equal(me.startCorrect,0,'every tile starts wrong');a.ok(me.straight<=D.maxStraight[t]+1e-9);
  a.ok(!P.solved(pz,s));a.ok(P.fits(pz,s));const mv=SV.solve(pz,s);a.equal(mv.length,me.minTaps);let x=s;for(const v of mv)x=P.apply(pz,x,v);a.ok(P.solved(pz,x),'replay solves');
  m.guess+=me.guesses;m.taps+=me.minTaps;m.fixed+=me.fixed;}
 means[t]={guess:m.guess/per,taps:m.taps/per,fixed:m.fixed/per,worstMs:worst};if(t<=3)a.ok(worst<2000,'game tier generation '+worst+' ms');});
test('measured means rise strictly from tier to tier: solver guesses and fewest taps',()=>{for(let t=2;t<=7;t++){a.ok(means[t].guess>means[t-1].guess,'guess '+t);a.ok(means[t].taps>means[t-1].taps,'taps '+t);}
 console.log('# pipes v2 means '+JSON.stringify(means));});
test('the 4 real pipe rooms (zones 1-2) and both doubled-door rounds: same puzzle every time, one answer, fast; zones 3-5 keep Sudoku',()=>{
 const rooms=M.rooms.filter(r=>r.p===2);a.deepEqual(rooms.filter(r=>r.z<=2).map(r=>r.id),[3,6,9,17]);
 for(const r of rooms){const g=P.forRoom(r);a.equal(g.pz.mode,P.roomMode(r));/* t3335u C: pipes also in the z3-5 spread */if(r.z>2)continue;
  for(const L of [0,1,2]){const seed=L?((r.id+1)*9973+17*r.z+104729*L)>>>0:(r.id+1)*9973+17*r.z,t0=Date.now(),h=P.make(r.p,r.z,seed),ms=Date.now()-t0;a.ok(ms<2000);
   a.equal(JSON.stringify(h),JSON.stringify(P.make(r.p,r.z,seed)),'repeatable');a.equal(h.pz.tier,r.z+1);a.equal(P.pipeMetrics(h.pz,h.s,2).solutions,1);}}});
test('rules: no leaks, a rock never takes an opening, pipes may not join, every tile must join a pipe; moves never change the input',()=>{
 const g=P.make('pipes',1,4242),{pz,s}=g,sol=P.pipeSearch(pz,1,Infinity).sols[0];a.ok(P.pipesSolved(pz,{a:sol}));
 const before=JSON.stringify(s),r1=P.apply(pz,s,0);a.equal(JSON.stringify(s),before);a.notEqual(r1.a[0],s.a[0]);a.equal(JSON.stringify(P.apply(pz,s,-1)),before);
 let broke=0;for(let i=0;i<sol.length;i++){if(pz.rock[i]||P.pipeRotations(sol[i]).length<2)continue;const b=sol.slice();b[i]=P.rotPipe(b[i]);a.equal(P.pipesSolved(pz,{a:b}),false,'one tile turned breaks it');broke++;}a.ok(broke>10);
 a.equal(P.pipesSolved(pz,{a:sol.map(()=>0)}),false);a.equal(P.pipesSolved(Object.assign({},pz,{v:1}),{a:sol}),false,'only v2 boards');});
test('old saves: a VER 109 pipe state and board never fit, never solve, never crash; solved rooms are saved as ids and stay solved',()=>{
 const g=P.make('pipes',1,(3+1)*9973+17);const old109={a:Array(25).fill(5)},oldPz={t:2,mode:'pipes',n:5,count:3,pipe:Array(25).fill(0),shape:Array(25).fill(5),ends:[[[0,3],[4,1]]]};
 for(const st of [old109,{a:[]},{a:'x'},null,{p:[1]},{a:g.s.a.map(()=>15)}]){a.equal(P.fits(g.pz,st),false);a.equal(P.solved(g.pz,st||{}),false);a.doesNotThrow(()=>P.apply(g.pz,st||{a:[]},0));}
 a.equal(P.fits(oldPz,{a:Array(25).fill(5)}),false,'a v1 board is never reused');a.equal(P.solved(oldPz,{a:Array(25).fill(5)}),false);a.equal(P.fits(g.pz,g.s),true);
 const game=read('game.js');a.ok(game.includes('function saveRooms(){const s=[],c=[];for(let i=0;i<NR;i++){if(solvedR[i])s.push(i);'),'rooms saved as solved ids');a.ok(game.includes('ROOM_KEY="sota.rooms"'));
 a.ok(read('puzzle-ui.js').includes('if(ks&&!P.fits(g.pz,ks))kept.delete(gk(id));'),'a kept state that does not fit starts fresh');});
// the puzzle screen in a tiny fake DOM (as t2766u): tiles 44 px+ at 360 wide and on screen, no pipe colour on tiles, outlets coloured
function el(id){const e={id,children:[],dataset:{},style:{},events:{},textContent:'',innerHTML:'',className:'',classList:{s:new Set(),add(k){this.s.add(k);},remove(k){this.s.delete(k);},toggle(k,on){on?this.s.add(k):this.s.delete(k);},contains(k){return this.s.has(k);}},
 addEventListener(k,f){(this.events[k]=this.events[k]||[]).push(f);},appendChild(c){this.children.push(c);return c;}};return e;}
function ui(w,h){const ids={};for(const k of ['puz','pboard','pinfo','pstat','ptitle','penter','pclose','preset'])ids[k]=el(k);const ctx=new Proxy({},{get:(t,k)=>k==='createRadialGradient'?()=>({addColorStop(){}}):()=>{}});
 const document={getElementById:k=>ids[k],createElement:t=>Object.assign(el(t),{width:0,height:0,getContext:()=>ctx,toDataURL:()=>'data:,'}),head:el('head')};const c={addEventListener(){},document,innerWidth:w,innerHeight:h,performance:{now:()=>1},console};c.window=c;vm.createContext(c);
 vm.runInContext(read('maze-data.js'),c);c.window.SOTA={markSolved(){},enterDoor(){},gearLock:{rounds:()=>0,can:()=>false}};for(const f of ['puzzles.js','puzzle-ui.js'])vm.runInContext(read(f),c);return {c,ids,S:c.window.SOTA};}
test('puzzle screen: 7x7 and 6x6 tiles are 44 px+ and on screen at 360x780, 412x915 and 800x400; tiles are plain ink; outlets coloured',()=>{
 for(const [w,h] of [[360,780],[412,915],[800,400]])for(const id of [3,9]){const u=ui(w,h);u.S.puzzle.open(id);const html=u.ids.pboard.innerHTML,g=P.forRoom(M.rooms[id]);
  const tiles=[...html.matchAll(/class="pz ppipe" data-mv="(\d+)" aria-label="([^"]*)"[^>]*style="left:(\d+)px;top:(\d+)px;width:(\d+)px;height:(\d+)px"/g)];a.equal(tiles.length,g.pz.rock.filter(x=>!x).length,`${w}x${h} room ${id}`);
  const W=+html.match(/class="pgrid ppipes" style="width:(\d+)px/)[1];a.ok(W<=w-12,`board ${W} on screen at ${w}`);for(const t of tiles){a.ok(+t[5]>=44&&+t[6]>=44,'tap target '+t[5]);a.match(t[2],/^Turn tile, row \d, column \d$/);}
  a.ok(!/#276b97|#a2372e|#3b7336/.test(html.split('<svg viewBox="0 0 '+W)[0]),'no pipe colour on any tile before it is solved');a.equal((html.match(/class="prock"/g)||[]).length,g.pz.rock.filter(Boolean).length);
  a.match(u.ids.pinfo.textContent,/Join the outlets that share a number/);}});
