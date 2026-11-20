/* Secret of the Adventure - Stage 3 puzzle logic (no drawing). Same code runs in the game and in node (tools/solver.js).
   Every puzzle is made from a fixed seed per room, so a reload gives the same puzzle. Types: 0 mirror beams, 1 Lights Out (t2768u, was levers),
   2 pipe connections (zones 1-2; v2 since t3335u phase 5) or Sudoku (zones 3-5), 3 moving blocks, 4 sliding tiles.
   t2768u: type 1 (was levers) is now Lights Out: a square grid of lights; a press flips that light and its 4 neighbours; goal is all lights off. */
(function(root){
"use strict";
function rng(seed){let a=seed>>>0;return()=>{a=(a+0x6D2B79F5)>>>0;let t=a;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296;};}
const ri=(r,n)=>Math.floor(r()*n);
const NAMES=["Mirror beams","Lights Out","Pipes / Sudoku","Moving blocks","Sliding tiles"];
// t2766u/t2771u: ONE tier table (index = tier). Zone z uses tier ZONE_TIER[z] = z+1; the boss door (story.js FINAL_LOCK*) uses tier 7.
// Tier 1 is the old zone 1 row (no zone uses it now). Every type gets strictly harder on tiers 2..7 (z1<z2<z3<z4<z5<boss) in a number
// the generator GUARANTEES and the tests measure with a solver: mirror minFlip (fewest mirror turns), lights minPress (fewest presses),
// pipes size, Sudoku blanks (81-clues), block minMoves (fewest block steps, by full search), tile minDist (Manhattan lower bound on slides).
// t2768u: lights = Lights Out (type 1, was levers): n x n, start made by pressing tiles from all-off.
const DIFF={
 mirror:{n:[0,4,5,6,6,7,7,7],m:[0,3,6,8,10,12,14,16],hit:[0,2,3,4,5,6,7,8],minFlip:[0,1,2,3,4,5,6,7]},
 lights:{n:[0,3,4,4,5,5,5,5],minPress:[0,2,6,7,9,11,12,14]},
 /* t3335u phase 5 (t3344u): pipes v2. Grid at most 7x7 so tiles stay 44 px+ at 360 wide. The bands (min..max-1) of solver guesses and of
    fewest taps do not overlap, so both rise strictly z1<z2<...<boss; maxFixed (share of tiles fixed by plain neighbour logic) falls. VER 109: n [0,4,5,6,7,8,9,10], count [0,2,3,4,5,6,7,8]. */
 pipes:{n:[0,5,6,7,7,7,7,7],count:[0,2,3,3,3,3,3,2],tees:[0,0,0,1,1,0,0,1],rocks:[0,1,1,2,1,1,1,1],minGuess:[0,2,12,60,150,300,500,800],maxGuess:[0,12,60,150,300,500,800,1300],
  maxFixed:[0,.8,.6,.5,.45,.4,.35,.3],minRot:[0,30,50,72,84,92,100,108],maxRot:[0,40,64,84,92,100,108,116],maxStraight:[0,.45,.45,.45,.45,.45,.45,.45]},
 sudoku:{n:[0,4,6,6,9,9,9,9],bh:[0,2,2,2,3,3,3,3],clues:[0,8,20,16,34,29,26,25]},
 block:{n:[0,4,6,6,6,6,6,6],b:[0,3,6,7,8,9,10,11],minMoves:[0,3,10,13,16,19,22,28]},
 tile:{n:[0,3,3,4,4,4,5,5],minDist:[0,4,14,22,30,36,56,72]}};
const ZONE_TIER=[0,2,3,4,5,6],BOSS_TIER=7,TIERS=7;
const tierOf=z=>ZONE_TIER[Math.min(5,Math.max(1,z|0))];
function shuffle(r,a){for(let i=a.length-1;i>0;i--){const j=ri(r,i+1);[a[i],a[j]]=[a[j],a[i]];}return a;}
// ---- 0 mirrors ----
function trace(pz,s){const n=pz.n;let x=-1,y=pz.r,dx=1,dy=0;const pts=[[x,y]];const om=new Map();pz.mir.forEach((c,k)=>om.set(c,k));let hits=0;
 for(let g=0;g<400;g++){x+=dx;y+=dy;if(x<0||y<0||x>=n||y>=n){pts.push([x,y]);return{pts,exit:x+","+y,hits};}
  const k=om.get(y*n+x);if(k!==undefined){hits++;pts.push([x,y]);if(s.o[k]===0){const t=dx;dx=-dy;dy=-t;}else{const t=dx;dx=dy;dy=t;}}}
 return{pts,exit:"loop",hits};}
function mirrorWithin(pz,s,k){const m=pz.mir.length,o=s.o.slice();function rec(start,left){if(trace(pz,{o}).exit===pz.tgt)return true;if(!left)return false;
  for(let i=start;i<m;i++){o[i]^=1;const hit=rec(i+1,left-1);o[i]^=1;if(hit)return true;}return false;}return rec(0,k);}
function genMirror(z,r){/* z = tier */const n=DIFF.mirror.n[z],m=DIFF.mirror.m[z],hit=DIFF.mirror.hit[z],need=DIFF.mirror.minFlip[z];
 for(let tr=0;tr<3000;tr++){const cells=shuffle(r,[...Array(n*n).keys()]).slice(0,m);const pz={t:0,n,r:ri(r,n),mir:cells};
  const sol={o:cells.map(()=>ri(r,2))};const tt=trace(pz,sol);if(tt.hits<hit||tt.exit===(-1)+","+pz.r||tt.exit==="loop")continue;pz.tgt=tt.exit;
  for(let k=0;k<40;k++){const s={o:cells.map(()=>ri(r,2))};if(!mirrorWithin(pz,s,need-1))return{pz,s};}}
 throw new Error("mirror gen");}
// ---- 1 Lights Out (t2768u) ----
// state s.g = n*n lights (1 on, 0 off). press(i) flips i and its 4 orthogonal neighbours.
function lightsMask(n,i){const x=i%n,y=(i/n)|0,o=[i];if(y>0)o.push(i-n);if(x<n-1)o.push(i+1);if(y<n-1)o.push(i+n);if(x>0)o.push(i-1);return o;}
function lightsPress(n,g,i){g=g.slice();for(const j of lightsMask(n,i))g[j]^=1;return g;}
// GF(2) solve: all press sets that turn g fully off; returns the smallest one (array of tile indices) or null if none.
function lightsSolve(n,g){const N=n*n,rows=[];for(let j=0;j<N;j++){const r=new Uint8Array(N+1);for(const i of lightsMask(n,j))r[i]=1;r[N]=g[j]?1:0;rows.push(r);}
 const piv=[];let rk=0;for(let c=0;c<N&&rk<N;c++){let p=-1;for(let k=rk;k<N;k++)if(rows[k][c]){p=k;break;}if(p<0)continue;[rows[rk],rows[p]]=[rows[p],rows[rk]];
  for(let k=0;k<N;k++)if(k!==rk&&rows[k][c])for(let t=c;t<=N;t++)rows[k][t]^=rows[rk][t];piv.push(c);rk++;}
 for(let k=rk;k<N;k++)if(rows[k][N])return null;const free=[];for(let c=0;c<N;c++)if(!piv.includes(c))free.push(c);let best=null;
 for(let m=0;m<(1<<free.length);m++){const x=new Uint8Array(N);free.forEach((c,k)=>{x[c]=(m>>k)&1;});
  for(let k=rk-1;k>=0;k--){const c=piv[k];let v=rows[k][N];for(let t=c+1;t<N;t++)if(rows[k][t]&&x[t])v^=1;x[c]=v;}
  const sol=[];for(let i=0;i<N;i++)if(x[i])sol.push(i);if(!best||sol.length<best.length)best=sol;}
 return best;}
function lightsOk(pz,s){return !!s&&Array.isArray(s.g)&&s.g.length===pz.n*pz.n&&s.g.every(v=>v===0||v===1);}
// made only by pressing tiles from all-off, so it is always solvable (5x5 has states that are not)
function genLights(z,r){const n=DIFF.lights.n[z],N=n*n,need=DIFF.lights.minPress[z];
 for(let tr=0;tr<4000;tr++){let g=Array(N).fill(0);const pr=[];for(let i=0;i<N;i++)if(r()<.5){g=lightsPress(n,g,i);pr.push(i);}
  if(!g.some(Boolean))continue;const mp=lightsSolve(n,g).length;if(mp<need)continue;return{pz:{t:1,n,start:g.slice(),minPress:mp},s:{g}};}
 throw new Error("lights gen");}
function bits(v){let c=0;while(v){c+=v&1;v>>=1;}return c;}
function minPress(pz,s){const m=lightsSolve(pz.n,(s&&lightsOk(pz,s)?s.g:pz.start));return m?m.length:-1;}
// ---- 2 pipe connections / Sudoku: search-verified, with no stored answers ----
// t3335u phase 5 (Jeremy t3344u, "pipes are way too easy"): pipes v2. VER 109 pipes were row snakes made of straights, every tile
// coloured with its pipe number, so plain neighbour logic fixed 100% of tiles with no guessing. v2 rules (pz.v=2):
//  - pipes are winding routes between numbered outlets on the edge; a T-pipe has 3 outlets; every other tile is a dead-end branch
//    hanging off a pipe (end caps, corners, tees); a few rocks (fixed stone) bend the routes;
//  - tiles are NOT coloured: only the outlets show colour and number; the player works out which tile belongs to which pipe;
//  - solved = every opening meets an opening on the next tile or faces the outer wall (never a rock); every outlet is met; each pipe's
//    outlets are joined; two pipes never join; every tile belongs to a pipe that reaches an outlet;
//  - the generator keeps a puzzle only if the solver proves exactly ONE answer and it lands in the tier's band of solver guesses
//    (branch points), at most maxFixed of the tiles are fixed by plain neighbour logic, and every tile starts wrong with the
//    minimum rotations inside the tier's band. The answer is not stored; the generator retries on the same seed stream (repeatable).
const PIPE_DIR=[[0,-1],[1,0],[0,1],[-1,0]];
const rotPipe=m=>((m<<1)&15)|(m>>3);
function pipeRotations(m){const a=[];for(let k=0;k<4;k++){if(!a.includes(m))a.push(m);m=rotPipe(m);}return a;}
const pipeCanon=m=>Math.min(...pipeRotations(m)),pipeBits=m=>(m&1)+(m>>1&1)+(m>>2&1)+(m>>3&1);
function pipeNb(n,i,d){const x=i%n+PIPE_DIR[d][0],y=(i/n|0)+PIPE_DIR[d][1];return x<0||y<0||x>=n||y>=n?-1:y*n+x;}
function pipeTaps(from,to){let m=from;for(let k=0;k<4;k++){if(m===to)return k;m=rotPipe(m);}return 99;}
// the rotations a tile may take before any neighbour logic: outlets must be met, no opening faces a rock; rocks have none
function pipeDomains(pz){const n=pz.n,port=new Set();pz.ends.forEach(e=>e.forEach(([i,d])=>port.add(i*4+d)));
 return pz.shape.map((m,i)=>pz.rock[i]?[0]:pipeRotations(m).filter(v=>{for(let d=0;d<4;d++){const j=pipeNb(n,i,d);if(j<0){if(port.has(i*4+d)&&!(v&(1<<d)))return false;}else if(pz.rock[j]&&(v&(1<<d)))return false;}return true;}));}
// joins: each pipe's outlets in one network, no network with two pipes, every tile in a network that reaches an outlet
function pipeNetOk(pz,a){const n=pz.n,comp=new Array(a.length).fill(-1);let c=0;
 for(let i=0;i<a.length;i++){if(comp[i]>=0||pz.rock[i])continue;const q=[i];comp[i]=c;while(q.length){const k=q.pop();for(let d=0;d<4;d++)if(a[k]&(1<<d)){const j=pipeNb(n,k,d);if(j>=0&&!pz.rock[j]&&comp[j]<0){comp[j]=c;q.push(j);}}}c++;}
 const owner=new Map();for(let p=0;p<pz.ends.length;p++){const cs=new Set(pz.ends[p].map(([i])=>comp[i]));if(cs.size!==1)return false;const k=[...cs][0];if(owner.has(k))return false;owner.set(k,p);}
 for(let i=0;i<a.length;i++)if(!pz.rock[i]&&!owner.has(comp[i]))return false;return true;}
function pipesSolved(pz,s){if(!s||!Array.isArray(s.a)||!pz||pz.v!==2||s.a.length!==pz.shape.length)return false;const n=pz.n,ds=pipeDomains(pz);if(s.a.some((m,i)=>!ds[i].includes(m)))return false;
 for(let i=0;i<s.a.length;i++)for(let d=0;d<4;d++){const j=pipeNb(n,i,d);if(j>=0&&!pz.rock[i]&&!pz.rock[j]&&!!(s.a[i]&(1<<d))!==!!(s.a[j]&(1<<((d+2)%4))))return false;}return pipeNetOk(pz,s.a);}
// the solver: neighbour logic (arc consistency on every shared side) + guessing on the tile with the fewest choices.
// Returns {sols (up to lim), guesses (branch points), dead (branches that failed), fixed (share of tiles fixed by logic alone), over}.
function pipeSearch(pz,lim,maxGuess){const n=pz.n,N=pz.shape.length,R=pipeDomains(pz),ON=[],st={sols:[],guesses:0,dead:0,fixed:0,over:false};
 for(let i=0;i<N;i++){ON.push([0,0,0,0]);R[i].forEach((m,k)=>{for(let d=0;d<4;d++)if(m&(1<<d))ON[i][d]|=1<<k;});}
 const FULL=R.map(r=>(1<<r.length)-1),pc=x=>(x&1)+(x>>1&1)+(x>>2&1)+(x>>3&1),wall=(i,d)=>{const j=pipeNb(n,i,d);return j<0||pz.rock[j];};
 function prop(dom,q){while(q.length){const i=q.pop();if(pz.rock[i])continue;for(let d=0;d<4;d++){const j=pipeNb(n,i,d);if(j<0||pz.rock[j])continue;const e=(d+2)%4,jOn=dom[j]&ON[j][e],jOff=dom[j]&~ON[j][e]&FULL[j];
    let k=dom[i];if(!jOn)k&=~ON[i][d];if(!jOff)k&=ON[i][d];if(k!==dom[i]){if(!k)return false;dom[i]=k;q.push(i);for(let d2=0;d2<4;d2++){const j2=pipeNb(n,i,d2);if(j2>=0&&!pz.rock[j2])q.push(j2);}}}}return true;}
 const d0=Int8Array.from(FULL);if(!prop(d0,[...Array(N).keys()]))return st;let tiles=0,fx=0;for(let i=0;i<N;i++)if(!pz.rock[i]){tiles++;if(pc(d0[i])===1)fx++;}st.fixed=fx/tiles;
 (function rec(dom){if(st.sols.length>=lim||st.over)return;let k=-1,kc=9;for(let i=0;i<N;i++){const c=pc(dom[i]);if(c>1&&c<kc){k=i;kc=c;}}
  if(k<0){const a=R.map((r,i)=>r[31-Math.clz32(dom[i])]);if(pipesSolved(pz,{a}))st.sols.push(a);else st.dead++;return;}
  if(++st.guesses>maxGuess){st.over=true;return;}
  for(let b=0;b<R[k].length;b++){if(!(dom[k]&(1<<b)))continue;const nx=dom.slice();nx[k]=1<<b;const q=[];for(let d=0;d<4;d++){const j=pipeNb(n,k,d);if(j>=0&&!pz.rock[j])q.push(j);}if(prop(nx,q))rec(nx);else st.dead++;if(st.sols.length>=lim||st.over)return;}})(d0);
 return st;}
// moves = tile taps from state s to the one answer (null if none)
function solvePipes(pz,s){const st=pipeSearch(pz,1,Infinity);if(!st.sols.length)return null;const a=st.sols[0],moves=[];for(let i=0;i<a.length;i++){for(let k=pipeTaps(s.a[i],a[i]);k>0;k--)moves.push(i);}return moves;}
// difficulty meter (tests, tools/pipe-metrics.js): fewest taps, answers (capped), guesses, dead ends, fixed share, pieces
function pipeMetrics(pz,s,cap){const st=pipeSearch(pz,cap||50,Infinity),tiles=pz.shape.filter((m,i)=>!pz.rock[i]);
 return {n:pz.n,pipes:pz.count,outlets:pz.ends.reduce((t,e)=>t+e.length,0),rocks:pz.rock.filter(Boolean).length,solutions:st.sols.length,
  minTaps:st.sols.length?Math.min(...st.sols.map(a=>a.reduce((t,m,i)=>t+pipeTaps(s.a[i],m),0))):null,guesses:st.guesses,deadEnds:st.dead,fixed:st.fixed,
  capTiles:tiles.filter(m=>pipeBits(m)===1).length,teeTiles:tiles.filter(m=>pipeBits(m)===3).length,straight:tiles.filter(m=>m===5).length/tiles.length,startCorrect:st.sols.length?s.a.filter((m,i)=>!pz.rock[i]&&m===st.sols[0][i]&&pipeRotations(m).length>1).length:null};}
function pipeRoute(n,r,blocked,from,goal){const w=Array.from({length:n*n},()=>1+ri(r,9)),dist=new Array(n*n).fill(1e9),prev=new Array(n*n).fill(-1),done=new Uint8Array(n*n);dist[from]=0;
 for(;;){let u=-1;for(let i=0;i<n*n;i++)if(!done[i]&&dist[i]<1e9&&(u<0||dist[i]<dist[u]))u=i;if(u<0)return null;done[u]=1;if(goal.has(u)&&u!==from){const p=[u];while(p[0]!==from)p.unshift(prev[p[0]]);return p;}
  for(let d=0;d<4;d++){const j=pipeNb(n,u,d);if(j<0||done[j]||(blocked[j]&&!goal.has(j)))continue;if(dist[u]+w[j]<dist[j]){dist[j]=dist[u]+w[j];prev[j]=u;}}}}
function pipeBuild(z,r){const D=DIFF.pipes,n=D.n[z],N=n*n,rock=new Array(N).fill(false),used=new Array(N).fill(false),mask=new Array(N).fill(0),ends=[];
 for(let k=0;k<D.rocks[z];){const i=ri(r,N),x=i%n,y=i/n|0;if(x===0||y===0||x===n-1||y===n-1||rock[i])continue;rock[i]=true;k++;}
 const ports=[];for(let i=0;i<n;i++)ports.push([i,0],[(n-1)*n+i,2],[i*n,3],[i*n+n-1,1]);const portCell=new Set();
 const take=()=>{for(let t=0;t<60;t++){const p=ports[ri(r,ports.length)];if(!portCell.has(p[0])&&!used[p[0]]){portCell.add(p[0]);return p;}}return null;};
 const link=(i,j)=>{for(let d=0;d<4;d++)if(pipeNb(n,i,d)===j){mask[i]|=1<<d;mask[j]|=1<<((d+2)%4);}};
 for(let p=0;p<D.count[z];p++){const a=take(),b=a&&take();if(!b)return null;const path=pipeRoute(n,r,used.map((u,i)=>u||rock[i]),a[0],new Set([b[0]]));if(!path||path.length<4)return null;
  path.forEach(i=>used[i]=true);for(let k=0;k<path.length-1;k++)link(path[k],path[k+1]);mask[a[0]]|=1<<a[1];mask[b[0]]|=1<<b[1];const e=[a,b];
  if(p<D.tees[z]){const c=take();if(!c)return null;const on=new Set(path.filter(i=>i!==a[0]&&i!==b[0]&&pipeBits(mask[i])<3)),pth=pipeRoute(n,r,used.map((u,i)=>(u||rock[i])&&!on.has(i)),c[0],on);if(!pth)return null;
   pth.slice(0,-1).forEach(i=>used[i]=true);for(let k=0;k<pth.length-1;k++)link(pth[k],pth[k+1]);mask[c[0]]|=1<<c[1];e.push(c);}
  ends.push(e);}
 for(;;){const opts=[];let free=0;for(let i=0;i<N;i++){if(used[i]||rock[i])continue;free++;for(let d=0;d<4;d++){const j=pipeNb(n,i,d);if(j>=0&&used[j]&&pipeBits(mask[j])<3)opts.push([i,j]);}}
  if(!free)break;if(!opts.length){/* a pocket no branch can reach becomes stone (at most one extra rock) */for(let i=0;i<N;i++)if(!used[i]&&!rock[i])rock[i]=true;break;}const [i,j]=opts[ri(r,opts.length)];link(i,j);used[i]=true;}
 if(rock.filter(Boolean).length>D.rocks[z]+1)return null;return {n,rock,mask,ends};}
function genPipes(z,r){/* z = tier */const D=DIFF.pipes;
 for(let tries=1;tries<=4000;tries++){const b=pipeBuild(z,r);if(!b)continue;const shape=b.mask.map((m,i)=>b.rock[i]?0:pipeCanon(m)),pz={t:2,mode:'pipes',v:2,n:b.n,count:b.ends.length,shape,rock:b.rock,ends:b.ends};
  const tiles=shape.filter((m,i)=>!b.rock[i]);if(tiles.filter(m=>m===5).length>D.maxStraight[z]*tiles.length)continue;/* t3335u (Eve): per-tier cap; the list times a number was NaN, so the cap never ran */
  const st=pipeSearch(pz,2,D.maxGuess[z]-1);if(st.over||st.sols.length!==1||st.guesses<D.minGuess[z]||st.fixed>D.maxFixed[z])continue;const sol=st.sols[0];
  // every tile starts wrong; then the fewest taps is moved into the tier's band by turning 4-way tiles one step past (3 taps) or one short (1 tap)
  const a=sol.map((m,i)=>{if(b.rock[i])return 0;const o=pipeRotations(m).filter(v=>v!==m);return o.length?o[ri(r,o.length)]:m;}),taps=()=>a.reduce((t,m,i)=>t+pipeTaps(m,sol[i]),0);
  const four=shuffle(r,a.map((_,i)=>i).filter(i=>pipeRotations(sol[i]).length===4));
  for(const i of four){const t=taps();if(t>=D.minRot[z]&&t<D.maxRot[z])break;if(t<D.minRot[z]&&pipeTaps(a[i],sol[i])<3)a[i]=rotPipe(sol[i]);else if(t>=D.maxRot[z]&&pipeTaps(a[i],sol[i])>1)a[i]=rotPipe(rotPipe(rotPipe(sol[i])));}
  const t=taps();if(t<D.minRot[z]||t>=D.maxRot[z])continue;const s={a};pz.tries=tries;return {pz,s};}
 throw new Error('pipe generation failed');}
function sudokuGroups(pz){const n=pz.n,groups=[];for(let y=0;y<n;y++)groups.push(Array.from({length:n},(_,x)=>y*n+x));for(let x=0;x<n;x++)groups.push(Array.from({length:n},(_,y)=>y*n+x));
 for(let y=0;y<n;y+=pz.bh)for(let x=0;x<n;x+=pz.bw){const g=[];for(let dy=0;dy<pz.bh;dy++)for(let dx=0;dx<pz.bw;dx++)g.push((y+dy)*n+x+dx);groups.push(g);}return groups;}
function sudokuValid(pz,a,complete){if(!Array.isArray(a)||a.length!==pz.n*pz.n||a.some(v=>!Number.isInteger(v)||v<0||v>pz.n||complete&&v===0))return false;
 if(pz.given.some((v,i)=>v&&a[i]!==v))return false;return sudokuGroups(pz).every(g=>{const values=g.map(i=>a[i]).filter(Boolean);return new Set(values).size===values.length;});}
function sudokuSearch(pz,a,limit){const groups=sudokuGroups(pz),peers=Array.from({length:a.length},(_,i)=>[...new Set(groups.filter(g=>g.includes(i)).flat().filter(j=>j!==i))]);const out=[];a=a.slice();if(!sudokuValid(pz,a,false))return out;
 function rec(){if(out.length>=limit)return;let best=-1,opts;for(let i=0;i<a.length;i++)if(!a[i]){const used=new Set(peers[i].map(j=>a[j])),v=Array.from({length:pz.n},(_,k)=>k+1).filter(k=>!used.has(k));if(!v.length)return;if(best<0||v.length<opts.length){best=i;opts=v;if(v.length===1)break;}}
  if(best<0){out.push(a.slice());return;}for(const v of opts){a[best]=v;rec();if(out.length>=limit)break;}a[best]=0;}
 rec();return out;}
function solveSudoku(pz,s){const a=sudokuSearch(pz,pz.given,1)[0];return a?a.flatMap((v,i)=>s.a[i]===v?[]:[[i,v]]):null;}
function genSudoku(z,r){/* z = tier */const n=DIFF.sudoku.n[z],bh=DIFF.sudoku.bh[z],bw=n/bh,pattern=(y,x)=>(bw*(y%bh)+(y/bh|0)+x)%n,target=DIFF.sudoku.clues[z];let best=null;
 for(let tr=0;tr<12&&!(best&&best.left<=target);tr++){
 const rows=shuffle(r,Array.from({length:n/bh},(_,k)=>k)).flatMap(b=>shuffle(r,Array.from({length:bh},(_,k)=>b*bh+k))),cols=shuffle(r,Array.from({length:n/bw},(_,k)=>k)).flatMap(b=>shuffle(r,Array.from({length:bw},(_,k)=>b*bw+k))),digits=shuffle(r,Array.from({length:n},(_,k)=>k+1));
 const given=rows.flatMap(y=>cols.map(x=>digits[pattern(y,x)])),pz={t:2,mode:'sudoku',n,bh,bw,given};let left=n*n;
 for(const i of shuffle(r,Array.from({length:n*n},(_,k)=>k))){if(left<=target)break;const v=given[i];given[i]=0;if(sudokuSearch(pz,given,2).length!==1)given[i]=v;else left--;}
 if(!best||left<best.left)best={pz,left};}
 const pz=best.pz,s={a:pz.given.slice(),wrong:0};if(!solveSudoku(pz,s)||sudokuValid(pz,s.a,true))throw new Error('Sudoku generation verification failed');return {pz,s};}
// the pipes/Sudoku choice stays by ZONE (zones 1-2 pipes, 3-5 Sudoku); the settings come from the tier
function genContent(t,r,zone){return zone<=2?genPipes(t,r):genSudoku(t,r);}/* make(2,...) without a room (no caller in the game now; rooms go through forRoom/roomMode) */
// ---- 3 moving blocks (slide the gold key block out to the right) ----
function occ(pz,s){const n=pz.n,o=new Int8Array(n*n).fill(-1);pz.blk.forEach((b,i)=>{const[x,y]=s.q[i];for(let k=0;k<b.len;k++)o[(b.h?y:y+k)*n+(b.h?x+k:x)]=i;});return o;}
function blockMoves(pz,s){const n=pz.n,o=occ(pz,s),out=[];pz.blk.forEach((b,i)=>{const[x,y]=s.q[i];
  if(b.h){if(x>0&&o[y*n+x-1]<0)out.push([i,-1]);if(x+b.len<n&&o[y*n+x+b.len]<0)out.push([i,1]);}
  else{if(y>0&&o[(y-1)*n+x]<0)out.push([i,-1]);if(y+b.len<n&&o[(y+b.len)*n+x]<0)out.push([i,1]);}});return out;}
function bkey(s){return s.q.map(p=>p[0]+","+p[1]).join(";");}
function bstep(pz,s,i,d){const q=s.q.map(p=>p.slice());if(pz.blk[i].h)q[i][0]+=d;else q[i][1]+=d;return{q};}
function bsolved(pz,s){return s.q[0][0]+pz.blk[0].len===pz.n;}
function bfsBlocks(pz,s0,cap){const seen=new Map([[bkey(s0),null]]),q=[s0];let h=0;
 while(h<q.length&&seen.size<(cap||60000)){const s=q[h++];if(bsolved(pz,s)){const path=[];let k=bkey(s);while(seen.get(k)){const[pk,mv]=seen.get(k);path.push(mv);k=pk;}return path.reverse();}
  for(const[i,d] of blockMoves(pz,s)){const t=bstep(pz,s,i,d),k=bkey(t);if(!seen.has(k)){seen.set(k,[bkey(s),[i,d]]);q.push(t);}}}return null;}
function genBlock(z,r){const n=DIFF.block.n[z],B=DIFF.block.b[z],need=DIFF.block.minMoves[z];let best=null;
 for(let tr=0;tr<2000;tr++){const ry=ri(r,n);const pz={t:3,n,r:ry,blk:[{h:1,len:2}]};const s={q:[[n-2,ry]]};
  let o=occ(pz,s);for(let b=0,g=0;b<B&&g<300;g++){const h=r()<0.4?1:0,len=(n>=6&&r()<0.3)?3:2,x=ri(r,h?n-len+1:n),y=ri(r,h?n:n-len+1);
   if(h&&y===ry)continue;let ok=true;for(let k=0;k<len;k++)if(o[(h?y:y+k)*n+(h?x+k:x)]>=0)ok=false;if(!ok)continue;pz.blk.push({h,len});s.q.push([x,y]);o=occ(pz,s);b++;}
  if(pz.blk.length<=B)continue;
  const fs=farBlocks(pz,s,12000);if(fs&&(!best||fs.d>best.d))best={pz,s:fs.s,d:fs.d};
  if(best&&best.d>=need)break;}
 if(!best)throw new Error("block gen");return{pz:best.pz,s:best.s};}
// t2766u: true farthest state. BFS the whole reachable set from the solved start, then BFS back from every solved state in it;
// the state with the largest distance needs that many block steps at least (moves are reversible). Numeric keys keep it fast on a phone.
function farBlocks(pz,s0,cap){const n=pz.n,B=pz.blk.length,H=pz.blk.map(b=>b.h),LEN=pz.blk.map(b=>b.len),fix=s0.q.map(p=>p.slice()),pw=[];for(let i=0,v=1;i<B;i++,v*=n)pw.push(v);
 const pos0=s0.q.map((p,i)=>H[i]?p[0]:p[1]),key=a=>{let k=0;for(let i=0;i<B;i++)k+=a[i]*pw[i];return k;};
 const ids=new Map(),states=[],o=new Int8Array(n*n);const fill=a=>{o.fill(-1);for(let i=0;i<B;i++){const x=H[i]?a[i]:fix[i][0],y=H[i]?fix[i][1]:a[i];for(let k=0;k<LEN[i];k++)o[(H[i]?y:y+k)*n+(H[i]?x+k:x)]=i;}};
 const nbrs=a=>{fill(a);const out=[];for(let i=0;i<B;i++){const p=a[i],x=H[i]?p:fix[i][0],y=H[i]?fix[i][1]:p;
   if(H[i]){if(x>0&&o[y*n+x-1]<0)out.push(i,-1);if(x+LEN[i]<n&&o[y*n+x+LEN[i]]<0)out.push(i,1);}else{if(y>0&&o[(y-1)*n+x]<0)out.push(i,-1);if(y+LEN[i]<n&&o[(y+LEN[i])*n+x]<0)out.push(i,1);}}return out;};
 ids.set(key(pos0),0);states.push(Int8Array.from(pos0));const adj=[];
 for(let h=0;h<states.length;h++){if(states.length>=cap)return null;const a=states[h],nb=nbrs(a),list=[];for(let j=0;j<nb.length;j+=2){const t=a.slice();t[nb[j]]+=nb[j+1];const k=key(t);let id=ids.get(k);if(id===undefined){id=states.length;ids.set(k,id);states.push(t);}list.push(id);}adj.push(list);}
 const dist=new Int32Array(states.length).fill(-1),q=[];for(let k=0;k<states.length;k++)if(states[k][0]+LEN[0]===n){dist[k]=0;q.push(k);}
 for(let h=0;h<q.length;h++){const k=q[h];for(const j of adj[k])if(dist[j]<0){dist[j]=dist[k]+1;q.push(j);}}
 let b=0;for(let k=1;k<states.length;k++)if(dist[k]>dist[b])b=k;if(!(dist[b]>0))return null;
 const qq=fix.map((p,i)=>H[i]?[states[b][i],p[1]]:[p[0],states[b][i]]);return{s:{q:qq},d:dist[b]};}
// ---- 4 sliding tiles (put the numbers in order, gap at the end) ----
function tileNb(n,b){const x=b%n,y=(b/n)|0,o=[];if(y>0)o.push(b-n);if(x<n-1)o.push(b+1);if(y<n-1)o.push(b+n);if(x>0)o.push(b-1);return o;}
function tsolved(pz,s){for(let i=0;i<s.a.length-1;i++)if(s.a[i]!==i+1)return false;return true;}
function tileMan(n,a){let h=0;for(let i=0;i<a.length;i++){const v=a[i];if(v){const g=v-1;h+=Math.abs(g%n-i%n)+Math.abs(((g/n)|0)-((i/n)|0));}}return h;}
// made by sliding from the solved board (always solvable); keeps sliding until the Manhattan distance (a lower bound on the slides needed) reaches minDist
function genTile(z,r){const n=DIFF.tile.n[z],need=DIFF.tile.minDist[z];
 for(let tr=0;tr<50;tr++){const a=[...Array(n*n-1).keys()].map(x=>x+1);a.push(0);let b=n*n-1,prev=-1;
  for(let i=0;i<20000;i++){const nb=tileNb(n,b).filter(p=>p!==prev);const p=nb[ri(r,nb.length)];a[b]=a[p];a[p]=0;prev=b;b=p;if(i>=need&&b===n*n-1&&tileMan(n,a)>=need)break;}
  const s={a};if(!tsolved({n},s)&&tileMan(n,a)>=need)return{pz:{t:4,n,minDist:tileMan(n,a)},s};}
 throw new Error("tile gen");}
// ---- common ----
const GEN=[genMirror,genLights,genContent,genBlock,genTile];
// make(type, zone, seed[, tier]): tier defaults to the zone's tier (ZONE_TIER); the boss door passes BOSS_TIER. pz.zone stays the zone (colours, title).
function make(type,zone,seed,tier){const t=tier||tierOf(zone),r=rng(seed);const g=(type==="pipes"?genPipes:type==="sudoku"?genSudoku:GEN[type])(t,r,zone);g.pz.zone=zone;g.pz.tier=t;g.pz.seed=seed;return g;}
// t2768u: a kept state from before this change (old lever shape {p:[...]}) or any state that does not fit the puzzle is not used; the caller starts fresh.
function fits(pz,s){if(!s||typeof s!=="object")return false;if(pz.t===0)return Array.isArray(s.o)&&s.o.length===pz.mir.length;if(pz.t===1)return lightsOk(pz,s);
 if(pz.t===2){if(pz.mode!=="pipes")return Array.isArray(s.a)&&s.a.length===pz.n*pz.n;/* t3335u phase 5: a kept pipe state must be v2 tile turns of this board */const ds=pz.v===2?pipeDomains(pz):null;return !!ds&&Array.isArray(s.a)&&s.a.length===pz.shape.length&&s.a.every((m,i)=>pz.rock[i]?m===0:pipeRotations(pz.shape[i]).includes(m));}if(pz.t===3)return Array.isArray(s.q)&&s.q.length===pz.blk.length;return Array.isArray(s.a)&&s.a.length===pz.n*pz.n;}
// t3335u COMMIT C (Jeremy, 5:35 AM ET "Add pipe puzzles to zones 3 to 5 too"): in zones 3-5 some slot-2 rooms are pipes, the rest stay Sudoku.
// Spread: about one in three slot-2 rooms per zone, never the first Sudoku room a player meets in a zone; the boss row (the slot-2 rooms
// next to the boss door, within 7 cells of the centre) gets the boss tier. Value: 0 = the zone's tier, 1 = BOSS_TIER.
// Pipes: z1 t2, z2 t3, z3 t4 (room 26), z4 t5 (42, 54), z5 t6 (61), boss row t7 (77, 84). Sudoku stays in 25, 34, 40, 49, 57, 68, 69, 82.
const PIPE_ROOMS={26:0,42:0,54:0,61:0,77:1,84:1};
function roomMode(room){return room.p!==2?null:(room.z<=2||PIPE_ROOMS[room.id]!=null)?"pipes":"sudoku";}
function roomTier(room){return roomMode(room)==="pipes"&&PIPE_ROOMS[room.id]===1?BOSS_TIER:tierOf(room.z);}
// L = doubled-door round (t2759u Rogue's lockpick): a fresh seed per round, the same type and tier
function forRoom(room,L){const seed=((room.id+1)*9973+17*room.z+(L>0?104729*L:0))>>>0,m=roomMode(room);return m?make(m,room.z,seed,roomTier(room)):make(room.p,room.z,seed);}
function clone(s){return JSON.parse(JSON.stringify(s));}
// apply one move; returns the new state (input not changed). Moves: 0 mirror k, 1 Lights Out tile i, 2 pipe tile index or Sudoku [cell, value], 3 [block, dir], 4 tile position
function apply(pz,s,mv){s=clone(s);
 if(pz.t===0){if(mv>=0&&mv<pz.mir.length)s.o[mv]^=1;}
 else if(pz.t===1){if(lightsOk(pz,s)&&Number.isInteger(mv)&&mv>=0&&mv<pz.n*pz.n)s.g=lightsPress(pz.n,s.g,mv);}
 else if(pz.t===2){if(pz.mode==="pipes"){if(Array.isArray(s.a)&&Number.isInteger(mv)&&mv>=0&&mv<s.a.length&&!(pz.rock&&pz.rock[mv]))s.a[mv]=rotPipe(s.a[mv]);/* t3335u phase 5: rocks never turn; a broken state is left alone */}
  else if(pz.mode==="sudoku"&&Array.isArray(mv)){const [i,v]=mv;if(Number.isInteger(i)&&i>=0&&i<s.a.length&&!pz.given[i]&&Number.isInteger(v)&&v>=0&&v<=pz.n){s.a[i]=v;s.wrong=sudokuValid(pz,s.a,false)?0:1;}}}
 else if(pz.t===3){const[i,d]=mv;if(blockMoves(pz,s).some(m=>m[0]===i&&m[1]===d))return bstep(pz,s,i,d);}
 else if(pz.t===4){const b=s.a.indexOf(0);if(tileNb(pz.n,b).includes(mv)){s.a[b]=s.a[mv];s.a[mv]=0;}}
 return s;}
function solved(pz,s){if(pz.t===0)return trace(pz,s).exit===pz.tgt;if(pz.t===1)return lightsOk(pz,s)&&s.g.every(v=>v===0);
 if(pz.t===2)return pz.mode==="pipes"?pipesSolved(pz,s):pz.mode==="sudoku"&&sudokuValid(pz,s.a,true);if(pz.t===3)return bsolved(pz,s);return tsolved(pz,s);}
function paramsTier(t){const D=DIFF;return{mirror:`${D.mirror.n[t]}x${D.mirror.n[t]}, ${D.mirror.m[t]} mirrors, beam uses ${D.mirror.hit[t]}+, ${D.mirror.minFlip[t]}+ turns`,lights:`${D.lights.n[t]}x${D.lights.n[t]} Lights Out, ${D.lights.minPress[t]}+ presses`,
 pipes:`${D.pipes.n[t]}x${D.pipes.n[t]}, ${D.pipes.count[t]} pipes${D.pipes.tees[t]?", "+D.pipes.tees[t]+" with 3 outlets":""}, ${D.pipes.rocks[t]} rock${D.pipes.rocks[t]>1?"s":""}, ${D.pipes.minRot[t]}+ turns`,sudoku:`${D.sudoku.n[t]}x${D.sudoku.n[t]} Sudoku, ${D.sudoku.clues[t]} or fewer clues`,block:`${D.block.n[t]}x${D.block.n[t]}, ${D.block.b[t]} blocks, ${D.block.minMoves[t]}+ moves`,tile:`${D.tile.n[t]}x${D.tile.n[t]}, ${D.tile.minDist[t]}+ slides`};}
function params(z){return paramsTier(tierOf(z));}
const P={rng,make,forRoom,roomMode,roomTier,PIPE_ROOMS,apply,solved,fits,trace,lightsMask,lightsPress,lightsSolve,mirrorWithin,tileMan,occ,farBlocks,blockMoves,bfsBlocks,solvePipes,pipeSearch,pipeMetrics,pipeDomains,pipeNetOk,pipeTaps,pipeRotations,solveSudoku,sudokuSearch,sudokuValid,pipesSolved,rotPipe,tileNb,minPress,DIFF,ZONE_TIER,BOSS_TIER,TIERS,tierOf,NAMES,params,paramsTier,clone};
if(typeof module!=="undefined"&&module.exports)module.exports=P;else root.PUZ=P;
})(this);
