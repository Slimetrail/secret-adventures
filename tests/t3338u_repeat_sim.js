// t3335u phase 4: repeat-rate simulation for talk-picker.js. Many visits to one pool across several NEW GAMES on one device.
// Each new game starts with an empty save (vpools {}); the device store (localStorage copy) carries over, as on a phone.
// Compares with two baselines: plain random (Math.random-like, seeded) and a per-save bag that restarts with every new game.
// Usage: node tests/t3338u_repeat_sim.js [--json]
"use strict";
const path=require("path"),T=require(path.join(__dirname,"..","talk-picker.js")),V=require(path.join(__dirname,"..","variety.js"));
function talksOf(n,slot){return [...Array(n)].map((_,i)=>({id:"T38-sim-"+slot+"-"+String(i+1).padStart(2,"0"),slot,place:slot==="art-room"?"zone1-01-rat-entrance":slot==="tavern"?"tavern:1":null,room_id:slot==="art-room"?4:null,zones:null,
 mix:"mira",brunn:null,visit:slot==="art-room"||slot==="tavern"?"later":null,teller:slot==="tavern"?"Q":null,moment:slot==="fight"?"win":null,lines:[["Q","calm","x"]],journal:null}));}
function ctxOf(slot){return {slot,room:4,tavern:1,zone:1,mix:["mira"],brunn:null,visit:slot==="art-room"||slot==="tavern"?"later":null,moment:slot==="fight"?"win":null};}
function stats(seq,games,n){let b2b=0,w3=0,pairs=0,early=0;const k=T.recentK(n);
 for(let i=1;i<seq.length;i++){pairs++;if(seq[i]===seq[i-1])b2b++;}
 for(let i=0;i<seq.length;i++){if(seq.slice(Math.max(0,i-k),i).includes(seq[i]))w3++;}
 // a repeat before every talk of the pool was heard once (within each window of n plays from the start)
 for(let s=0;s+n<=seq.length;s+=n){if(new Set(seq.slice(s,s+n)).size<n)early++;}
 const gb=games.map((g,i)=>i?(seq[g]===seq[g-1]?1:0):0).reduce((a,b)=>a+b,0);
 return {plays:seq.length,pairs,b2b,b2bPct:+(100*b2b/pairs).toFixed(3),withinK:w3,k,incompleteBags:early,bags:Math.floor(seq.length/n),newGameBoundaryRepeats:gb};}
function picker(n,games,visits,seed,slot){const talks=talksOf(n,slot),dev=T.freshDevice(seed),seq=[],starts=[];
 for(let g=0;g<games;g++){const save={};starts.push(seq.length);for(let v=0;v<visits;v++){const r=T.pick(talks,ctxOf(slot),dev,save);seq.push(r.talk.id);}dev.pools=JSON.parse(JSON.stringify(dev.pools));}return stats(seq,starts,n);}
function random(n,games,visits,seed){const rnd=V.stream(seed,"rand"),seq=[],starts=[];for(let g=0;g<games;g++){starts.push(seq.length);for(let v=0;v<visits;v++)seq.push(Math.floor(rnd()*n));}return stats(seq,starts,n);}
function perSave(n,games,visits,seed){const ids=[...Array(n)].map((_,i)=>String(i)),seq=[],starts=[];for(let g=0;g<games;g++){const st={},vs=V.hash(seed+":"+g);starts.push(seq.length);for(let v=0;v<visits;v++)seq.push(V.walkState(st,"k",ids,()=>true,true,vs));}return stats(seq,starts,n);}
function run(){const out=[];
 for(const [slot,n] of [["art-room",5],["tavern",10],["camp",20],["fight",4],["art-room",3],["art-room",2]])for(const [games,visits] of [[2,50],[10,12],[200,3]]){
  const seeds=[11,22,33,44,55];const agg=f=>{const r=seeds.map(s=>f(s));return {plays:r.reduce((a,x)=>a+x.plays,0),b2b:r.reduce((a,x)=>a+x.b2b,0),pairs:r.reduce((a,x)=>a+x.pairs,0),withinK:r.reduce((a,x)=>a+x.withinK,0),k:r[0].k,incompleteBags:r.reduce((a,x)=>a+x.incompleteBags,0),bags:r.reduce((a,x)=>a+x.bags,0),newGameBoundaryRepeats:r.reduce((a,x)=>a+x.newGameBoundaryRepeats,0)};};
  const P=agg(s=>picker(n,games,visits,s,slot)),R=agg(s=>random(n,games,visits,s)),B=agg(s=>perSave(n,games,visits,s));
  const pct=x=>+(100*x.b2b/x.pairs).toFixed(2);out.push({slot,pool:n,games,visitsPerGame:visits,seeds:seeds.length,picker:Object.assign(P,{b2bPct:pct(P)}),random:Object.assign(R,{b2bPct:pct(R)}),perSaveBag:Object.assign(B,{b2bPct:pct(B)})});}
 return out;}
module.exports={run,picker,random,perSave,talksOf,ctxOf};
if(require.main===module){const r=run();if(process.argv.includes("--json"))console.log(JSON.stringify(r,null,1));else{
 console.log("pool | games x visits | picker: back-to-back, within last k, incomplete bags | plain random: back-to-back | per-save bag: back-to-back, at new-game start");
 r.forEach(x=>console.log(`${x.slot} ${x.pool} | ${x.games}x${x.visitsPerGame} (x${x.seeds} seeds, ${x.picker.plays} plays) | ${x.picker.b2b}/${x.picker.pairs} (${x.picker.b2bPct}%), withinK(k=${x.picker.k}) ${x.picker.withinK}, ${x.picker.incompleteBags}/${x.picker.bags} | ${x.random.b2b}/${x.random.pairs} (${x.random.b2bPct}%) | ${x.perSaveBag.b2b} (${x.perSaveBag.b2bPct}%), ${x.perSaveBag.newGameBoundaryRepeats}`));}}
