// t3335u phase 5 (Jeremy t3344u): pipe puzzle meter, VER 109 vs now, per tier (z1 = tier 2 ... boss row = tier 7).
// Usage: node tools/pipe-metrics.js [seeds=200] [--old=/path/to/VER-109/puzzles.js] [--json]
// Measures every generated puzzle with a solver that enumerates answers (capped at 50):
//   minTaps  fewest tile taps from the start to an answer (a tap turns a tile 90 degrees clockwise)
//   solutions number of answers; guesses = branch points the solver needs after plain neighbour logic; deadEnds = branches that failed
//   straights share of straight pieces (avg, and the worst puzzle: the cap is 45% per tier, DIFF.pipes.maxStraight)
//   fixed    share of tiles fixed by plain neighbour logic alone (lower = harder); capTiles / teeTiles = dead-end and branch pieces
// VER 109 is measured with ITS rules (tiles coloured by pipe, a pipe must fill its colour); now = pipes v2 (puzzles.js pipeMetrics).
"use strict";
const P=require("../puzzles.js"),args=process.argv.slice(2),N=+(args.find(a=>/^\d+$/.test(a))||200),oldPath=(args.find(a=>a.startsWith("--old="))||"").slice(6),json=args.includes("--json");
const LABEL=["","tier 1 (no zone)","zone 1 (tier 2)","zone 2 (tier 3)","zone 3 row (tier 4)","zone 4 row (tier 5)","zone 5 row (tier 6)","boss row (tier 7)"];
const seedOf=(t,k)=>(k*7919+101+t*131)>>>0;
function v109Metrics(O,pz,s){const DIR=[[0,-1],[1,0],[0,1],[-1,0]],n=pz.n,rot=O.rotPipe,rots=m=>{const a=[];for(let k=0;k<4;k++){if(!a.includes(m))a.push(m);m=rot(m);}return a;};
 const ports=new Set();pz.ends.forEach(e=>e.forEach(([i,d])=>ports.add(i+":"+d)));
 const dom0=()=>pz.shape.map((mask,i)=>rots(mask).filter(m=>DIR.every(([dx,dy],d)=>{const x=i%n+dx,y=(i/n|0)+dy,j=y*n+x,on=!!(m&(1<<d));if(x<0||y<0||x>=n||y>=n)return on===ports.has(i+":"+d);if(pz.pipe[j]!==pz.pipe[i])return !on;return true;})));
 const prop=dom=>{let ch=true;while(ch){ch=false;for(let i=0;i<dom.length;i++){if(!dom[i].length)return false;for(let d=0;d<4;d++){const [dx,dy]=DIR[d],x=i%n+dx,y=(i/n|0)+dy;if(x<0||y<0||x>=n||y>=n)continue;const j=y*n+x,k=dom[i].filter(m=>dom[j].some(v=>!!(m&(1<<d))===!!(v&(1<<((d+2)%4)))));if(k.length!==dom[i].length){dom[i]=k;ch=true;}}}}return dom.every(v=>v.length);};
 const tap=(f,t)=>{let m=f;for(let k=0;k<4;k++){if(m===t)return k;m=rot(m);}return 99;};const st={sols:[],guesses:0,dead:0};const d0=dom0();prop(d0);const fixed=d0.filter(v=>v.length===1).length/d0.length;
 (function rec(dom){if(st.sols.length>=50)return;let k=-1;for(let i=0;i<dom.length;i++)if(dom[i].length>1&&(k<0||dom[i].length<dom[k].length))k=i;
  if(k<0){const a=dom.map(v=>v[0]);if(O.pipesSolved(pz,{a}))st.sols.push(a);else st.dead++;return;}st.guesses++;for(const v of dom[k]){const nx=dom.map(a=>a.slice());nx[k]=[v];if(prop(nx))rec(nx);else st.dead++;if(st.sols.length>=50)return;}})(d0);
 const bits=m=>(m&1)+(m>>1&1)+(m>>2&1)+(m>>3&1);
 return {n:pz.n,pipes:pz.count,outlets:pz.ends.reduce((t,e)=>t+e.length,0),rocks:0,solutions:st.sols.length,minTaps:Math.min(...st.sols.map(a=>a.reduce((t,m,i)=>t+tap(s.a[i],m),0))),guesses:st.guesses,deadEnds:st.dead,fixed,
  capTiles:pz.shape.filter(m=>bits(m)===1).length,teeTiles:pz.shape.filter(m=>bits(m)===3).length,straight:pz.shape.filter(m=>m===5).length/pz.shape.length,startCorrect:pz.shape.filter((m,i)=>s.a[i]===st.sols[0][i]).length};}
function row(make,meter,t){const acc={},min={},max={};let ms=0,msMax=0;
 for(let k=0;k<N;k++){const t0=Date.now(),g=make(t,seedOf(t,k)),dt=Date.now()-t0;ms+=dt;msMax=Math.max(msMax,dt);const m=meter(g.pz,g.s);
  for(const [key,v] of Object.entries(m)){acc[key]=(acc[key]||0)+v;min[key]=Math.min(min[key]??1e9,v);max[key]=Math.max(max[key]??-1e9,v);}}
 const avg=Object.fromEntries(Object.entries(acc).map(([k,v])=>[k,v/N]));return {tier:t,label:LABEL[t],seeds:N,avg,min,max,genMs:ms/N,genMsMax:msMax};}
const now=[],old=[];for(let t=1;t<=7;t++)now.push(row((t,sd)=>P.make("pipes",2,sd,t),(pz,s)=>P.pipeMetrics(pz,s,50),t));
if(oldPath){const O=require(oldPath);for(let t=1;t<=7;t++)old.push(row((t,sd)=>O.make("pipes",2,sd,t),(pz,s)=>v109Metrics(O,pz,s),t));}
if(json){console.log(JSON.stringify({seeds:N,now,old}));process.exit(0);}
const f1=x=>x.toFixed(1),pct=(a,b)=>b?((a-b)/b*100>=0?"+":"")+((a-b)/b*100).toFixed(0)+"%":"n/a",ba=(o,nw,fmt)=>o?`${fmt(o)} → ${fmt(nw)}`:fmt(nw);
console.log(`| row | grid | pipes / outlets | rocks | fewest taps, avg (lowest) | change | answers | solver guesses, avg (lowest) | dead ends, avg | tiles fixed by plain logic | end-cap / tee pieces, avg | straights | straights, worst puzzle | gen ms avg / max |`);
console.log(`|---|---|---|---|---|---|---|---|---|---|---|---|---|---|`);
for(let i=0;i<now.length;i++){const a=now[i],b=old[i];const A=a.avg,B=b&&b.avg;
 console.log(`| ${a.label} | ${b?b.avg.n+"x"+b.avg.n+" → ":""}${A.n}x${A.n} | ${b?`${B.pipes}/${B.outlets} → `:""}${A.pipes}/${f1(A.outlets)} | ${b?"0 → ":""}${f1(A.rocks)} | ${b?`${f1(B.minTaps)} (${b.min.minTaps}) → `:""}${f1(A.minTaps)} (${a.min.minTaps}) | ${b?pct(A.minTaps,B.minTaps):""} | ${b?`${f1(B.solutions)} → `:""}${f1(A.solutions)} (max ${a.max.solutions}) | ${b?`${f1(B.guesses)} → `:""}${f1(A.guesses)} (${a.min.guesses}) | ${b?`${f1(B.deadEnds)} → `:""}${f1(A.deadEnds)} | ${b?`${(100*B.fixed).toFixed(0)}% → `:""}${(100*A.fixed).toFixed(0)}% | ${b?`${f1(B.capTiles)}/${f1(B.teeTiles)} → `:""}${f1(A.capTiles)}/${f1(A.teeTiles)} | ${b?`${(100*B.straight).toFixed(0)}% → `:""}${(100*A.straight).toFixed(0)}% | ${b?`${(100*b.max.straight).toFixed(1)}% → `:""}${(100*a.max.straight).toFixed(1)}% | ${b?`${f1(b.genMs)}/${b.genMsMax} → `:""}${f1(a.genMs)}/${a.genMsMax} |`);}
