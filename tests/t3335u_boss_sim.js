"use strict";
// t3335u phase 3: Iron Golem (the only boss:true fight) per difficulty. Party mixes and builds are t2732u's (every legal mix, L50,
// main/main/CON, best zone 5 gear, every skill learned). Fight k of mix i uses seed (i*100003 + k*7919 + 17) >>> 0 on every difficulty.
// Heroes start at full HP for the difficulty (Story x2). Players: attack-only, sensible (t2732u's) with the game's default loadout
// (strongest 5, RPG.strongest5), --best5 (best heal + strongest damage, the sim's own pick) or --first5 (the Phase 2 default, first 5 learned).
// Usage: nice -n 19 node tests/t3335u_boss_sim.js [fightsPerMix=2000] [--sensible] [--kit] [--best5] [--first5] [--split] [--diff=story,normal,hard] [--chip=story:x,normal:y,hard:z] [--json]
const S=require("./t2732u_golem_balance_sim.js"),R=S.R;
function best5(c){const defs=c.skills.map(id=>R.SKILLS[c.cls].find(x=>x.id===id)).filter(Boolean);
 const h=defs.filter(d=>d.k==="heal").sort((a,b)=>b.p-a.p).slice(0,1),dm=defs.filter(d=>d.k==="phys"||d.k==="magic").sort((a,b)=>b.p-a.p);
 c.active=h.concat(dm).slice(0,R.LOADOUT).map(d=>d.id);return c;}
// --split: combo builds (main / second / CON, the plan's G6 build) instead of t2732u's main/main/CON
const PAIR={warrior:["str","sta"],archer:["sta","str"],rogue:["sta","str"],mage:["man","sta"]};
function split(c){c.stats={...R.RACES[c.race].base};c.spent=0;const o=[PAIR[c.cls][0],PAIR[c.cls][1],"con"];let i=0,f=0;while(f<3){if(R.raise(c,o[i++%3]))f=0;else f++;}c.hp=R.maxHp(c,1);c.mp=R.maxMp(c);return c;}
function party(mx,o){const p=S.party(mx);if(o&&o.split)p.forEach(split);if(o&&o.best5)p.forEach(best5);if(o&&o.first5)p.forEach(c=>{c.active=c.skills.slice(0,R.LOADOUT);});if(o&&o.kit)S.giveKit(p);return p;}
function fight(p,seed,player,diff){const F=new R.Fight(p,[R.makeBoss(diff)],diff,seed);p.forEach(c=>{c.hp=R.maxHp(c,F.d.hp);});
 for(let r=0;r<200&&!F.over;r++){player(F);if(!F.over)F.monstersTurn();}return {win:F.over==="win",rounds:F.turn,hpLeft:F.m[0].hp/F.m[0].max};}
function wilson(w,n){if(!n)return [0,0];const z=1.96,p=w/n,d=1+z*z/n,c=(p+z*z/(2*n))/d,h=z*Math.sqrt(p*(1-p)/n+z*z/(4*n*n))/d;return [100*Math.max(0,c-h),100*Math.min(1,c+h)];}
function run(N,diffs,o){const M=S.mixes(),player=o.sensible?S.sensible:S.attackOnly,out={};
 for(const diff of diffs){out[diff]=M.map((mx,mi)=>{let w=0,rd=0;for(let k=0;k<N;k++){const r=fight(party(mx,o),(mi*100003+k*7919+17)>>>0,player,diff);w+=r.win;rd+=r.rounds;}
  return {mix:`${mx.race} ${mx.cls} hero + ${mx.plan.map(d=>d.race+" "+d.cls).join(", ")}`,hero:mx.cls,n:N,w,win:100*w/N,ci:wilson(w,N),rounds:rd/N};});}
 return out;}
module.exports={best5,split,party,fight,wilson,run,R,S};
if(require.main===module){const a=process.argv.slice(2),N=+(a.find(x=>/^\d+$/.test(x))||2000),opt=k=>a.includes(k),val=k=>{const x=a.find(y=>y.startsWith(k+"="));return x?x.split("=")[1]:null;};
 const diffs=(val("--diff")||"story,normal,hard").split(",");
 if(val("--chip"))val("--chip").split(",").forEach(kv=>{const [d,v]=kv.split(":");R.DIFF[d].golemChip=+v;});
 const o={sensible:opt("--sensible"),kit:opt("--kit"),best5:opt("--best5"),first5:opt("--first5"),split:opt("--split")},res=run(N,diffs,o);
 console.log(JSON.stringify({N,opts:o,chip:Object.fromEntries(diffs.map(d=>[d,R.DIFF[d].golemChip])),res}));}
