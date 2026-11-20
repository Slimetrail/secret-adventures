// t3335u COMMIT C (Jeremy, 5:35 AM ET via Eve: "Add pipe puzzles to zones 3 to 5 too"), plus Eve's straight-cap fix.
// Pipes now also appear in zones 3-5 and on the boss row (tiers 4-7); Sudoku and Lights Out stay in those zones; FINAL_LOCK stays Lights Out.
const test=require("node:test"),a=require("node:assert"),fs=require("fs"),path=require("path"),vm=require("vm");
const ROOT=path.join(__dirname,".."),P=require(path.join(ROOT,"puzzles.js"));
const ctx={window:{}};vm.createContext(ctx);vm.runInContext(fs.readFileSync(path.join(ROOT,"maze-data.js"),"utf8"),ctx);const M=ctx.window.MAZE;
const SPREAD={26:4,42:5,54:5,61:6,77:7,84:7};
test("spread: the pipe rooms and tiers in zones 3-5 and the boss row; Sudoku stays in the other slot-2 rooms",()=>{
 a.deepEqual(JSON.parse(JSON.stringify(P.PIPE_ROOMS)),{26:0,42:0,54:0,61:0,77:1,84:1});
 for(const r of M.rooms.filter(r=>r.p===2)){const m=P.roomMode(r);if(r.z<=2)a.equal(m,"pipes");else a.equal(m,SPREAD[r.id]?"pipes":"sudoku","room "+r.id);
  if(m==="pipes")a.equal(P.roomTier(r),r.z<=2?[0,2,3][r.z]:SPREAD[r.id],"tier of room "+r.id);}
 for(const z of [3,4,5]){const s=M.rooms.filter(r=>r.z===z&&r.p===2);a.ok(s.some(r=>P.roomMode(r)==="sudoku"),"Sudoku stays in zone "+z);a.ok(s.some(r=>P.roomMode(r)==="pipes"),"pipes in zone "+z);
  a.ok(M.rooms.some(r=>r.z===z&&r.p===1),"Lights Out stays in zone "+z);}
 for(const id of [77,84]){const r=M.rooms[id];a.equal(r.z,5);a.ok(Math.abs(r.c[0]-M.centre[0])+Math.abs(r.c[1]-M.centre[1])<=7,"boss row room "+id+" sits next to the boss door");}});
test("every pipe room in the game: exactly 1 answer (full search), every tile starts wrong, solvable by solvePipes, in its tier's bands",()=>{
 const D=P.DIFF.pipes;for(const r of M.rooms.filter(r=>P.roomMode(r)==="pipes"))for(const L of [0,1,2]){const g=P.forRoom(r,L),t=P.roomTier(r);a.equal(g.pz.v,2);a.equal(g.pz.tier,t);a.equal(g.pz.zone,r.z);
  const st=P.pipeSearch(g.pz,2,1e9);a.equal(st.sols.length,1,"room "+r.id+" L"+L);a.ok(st.guesses>=D.minGuess[t]&&st.guesses<D.maxGuess[t],"guesses "+r.id);
  const mv=P.solvePipes(g.pz,g.s);let s=g.s;for(const m of mv)s=P.apply(g.pz,s,m);a.ok(P.solved(g.pz,s),"solves "+r.id);a.ok(mv.length>=D.minRot[t]&&mv.length<D.maxRot[t],"taps "+r.id+" "+mv.length);
  a.ok(g.s.a.every((m,i)=>g.pz.rock[i]||m!==st.sols[0][i]),"every tile starts wrong "+r.id);
  const tiles=g.pz.shape.filter((m,i)=>!g.pz.rock[i]);a.ok(tiles.filter(m=>m===5).length<=D.maxStraight[t]*tiles.length,"straights "+r.id);}});
test("each puzzle type rises strictly per zone (tier of every room of that type), pipes up to the boss row",()=>{
 const kinds={};for(const r of M.rooms){const k=r.p===2?P.roomMode(r):["mirror","lights","","blocks","tiles"][r.p];(kinds[k]=kinds[k]||{});const t=r.p===2?P.roomTier(r):P.forRoom(r).pz.tier;
  const key=r.p===2&&P.roomMode(r)==="pipes"&&P.PIPE_ROOMS[r.id]===1?6:r.z;(kinds[k][key]=kinds[k][key]||new Set()).add(t);}
 for(const [k,byZ] of Object.entries(kinds)){const zs=Object.keys(byZ).map(Number).sort((x,y)=>x-y);let prev=-1;
  for(const z of zs){const ts=[...byZ[z]];a.equal(ts.length,1,k+" zone "+z+" has one tier");a.ok(ts[0]>prev,k+" rises at zone "+z);prev=ts[0];}}
 a.deepEqual(Object.keys(kinds.pipes).map(Number).sort((x,y)=>x-y),[1,2,3,4,5,6]);a.deepEqual(Object.keys(kinds.sudoku).map(Number).sort(),[3,4,5]);
 // the generated pipe boards get strictly harder room by room up the tiers (mean taps and guesses per tier)
 const per={};for(const r of M.rooms.filter(r=>P.roomMode(r)==="pipes")){const g=P.forRoom(r),t=P.roomTier(r),st=P.pipeSearch(g.pz,2,1e9);(per[t]=per[t]||[]).push([P.solvePipes(g.pz,g.s).length,st.guesses]);}
 const ts=Object.keys(per).map(Number).sort((x,y)=>x-y);a.deepEqual(ts,[2,3,4,5,6,7]);const mean=(t,k)=>per[t].reduce((s,x)=>s+x[k],0)/per[t].length;
 for(let i=1;i<ts.length;i++){a.ok(mean(ts[i],0)>mean(ts[i-1],0),"taps rise at tier "+ts[i]);a.ok(mean(ts[i],1)>mean(ts[i-1],1),"guesses rise at tier "+ts[i]);}});
test("FINAL_LOCK unchanged: Lights Out at the boss tier with seed 713507 (locks 2/3 tiles and blocks)",()=>{const s=fs.readFileSync(path.join(ROOT,"story.js"),"utf8");
 a.match(s,/const FINAL_LOCK=window\.PUZ\.make\(1,5,713507,window\.PUZ\.BOSS_TIER\)/);a.match(s,/FINAL_LOCK2=window\.PUZ\.make\(4,5,731117,window\.PUZ\.BOSS_TIER\),FINAL_LOCK3=window\.PUZ\.make\(3,5,731119,window\.PUZ\.BOSS_TIER\)/);
 const g=P.make(1,5,713507,P.BOSS_TIER);a.equal(g.pz.t,1);a.equal(g.pz.tier,7);});
test("unchanged rooms generate byte-identical puzzles (every non-pipe room, and z1-z2 pipes, vs the old forRoom seed)",()=>{
 for(const r of M.rooms){if(P.roomMode(r)==="pipes"&&r.z>=3)continue;const seed=(r.id+1)*9973+17*r.z;const old=r.p===2?(r.z<=2?P.make("pipes",r.z,seed):P.make("sudoku",r.z,seed)):P.make(r.p,r.z,seed);
  a.deepEqual(P.forRoom(r),old,"room "+r.id);}
 for(const r of M.rooms.filter(r=>r.p!==2).slice(0,6))a.deepEqual(P.forRoom(r,1),P.make(r.p,r.z,((r.id+1)*9973+17*r.z+104729)>>>0),"doubled seed kept "+r.id);});
test("old saves: a kept Sudoku state on a room that is now pipes is refused (starts fresh); room saves are ids only",()=>{
 for(const id of Object.keys(SPREAD).map(Number)){const r=M.rooms[id],g=P.forRoom(r);const sud=P.make("sudoku",r.z,(r.id+1)*9973+17*r.z);
  a.equal(P.fits(g.pz,sud.s),false,"Sudoku state on pipe room "+id);a.equal(P.fits(g.pz,{a:"x"}),false);a.equal(P.fits(g.pz,null),false);a.equal(P.fits(g.pz,g.s),true);
  a.doesNotThrow(()=>P.apply(g.pz,sud.s,0));a.equal(P.solved(g.pz,sud.s),false);}});
test("Eve: the straight-piece cap is per tier (old code multiplied the list, got NaN, and never capped: tier 1 seed 221964 reached 45.8%)",()=>{
 const src=fs.readFileSync(path.join(ROOT,"puzzles.js"),"utf8");a.match(src,/D\.maxStraight\[z\]\*tiles\.length/);a.doesNotMatch(src,/D\.maxStraight\*tiles/);
 const g=P.make("pipes",2,221964,1);const tiles=g.pz.shape.filter((m,i)=>!g.pz.rock[i]);a.ok(tiles.filter(m=>m===5).length/tiles.length<=0.45,"tier 1 seed 221964 under the cap");
 for(let t=1;t<=7;t++)for(let k=0;k<12;k++){const g=P.make("pipes",2,k*7919+101+t*131,t),ts=g.pz.shape.filter((m,i)=>!g.pz.rock[i]);a.ok(ts.filter(m=>m===5).length<=P.DIFF.pipes.maxStraight[t]*ts.length,"tier "+t+" seed "+k);}});
test("puzzle-ui: the doubled round goes through forRoom (so a doubled pipe room in zones 3-5 stays pipes)",()=>{const s=fs.readFileSync(path.join(ROOT,"puzzle-ui.js"),"utf8");
 a.match(s,/gens\.set\(k,P\.forRoom\(r,L\)\)/);a.doesNotMatch(s,/P\.make\(r\.p,r\.z/);});
