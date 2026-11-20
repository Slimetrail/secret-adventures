"use strict";
// t3335u phase 3: class stat combos (Easy/Story more, Normal base, Hard less) and the Golem chip per difficulty (attack-only about 5% everywhere).
const test=require("node:test"),a=require("node:assert");
const B=require("./t3335u_boss_sim.js"),R=B.R,S=B.S;
const near=(x,y,m)=>a.ok(Math.abs(x-y)<1e-9,(m||"")+" "+x+" vs "+y);
function hero(cls,lvl,st){const c=R.newChar("T","human",cls,{},R.SKILLS[cls][0].id);c.lvl=lvl;Object.assign(c.stats,st);c.hp=R.maxHp(c,2);c.mp=999;return c;}
const dummy=()=>({n:"Dummy",hp:1e6,max:1e6,atk:0,def:0,lvl:50,zone:5,kind:0});
test("combo high mark H(L)=5+0.35L and strength k: 0 below H, 0.5 at H, 1.0 at 1.5H, straight line between, capped at 1",()=>{
 near(R.comboH(10),8.5);near(R.comboH(30),15.5);near(R.comboH(50),22.5);
 const k=(cls,a1,a2)=>R.comboK(hero(cls,50,{[R.COMBO[cls].pair[0]]:a1,[R.COMBO[cls].pair[1]]:a2}));
 a.equal(k("warrior",40,22),0,"one stat below H");near(k("warrior",22.5,22.5),0.5);near(k("warrior",33.75,33.75),1);near(k("warrior",28.125,40),0.75);near(k("warrior",60,60),1);
 a.equal(k("mage",60,10),0);near(k("mage",22.5,40),0.5);near(k("archer",33.75,33.75),1);near(k("rogue",33.75,33.75),1);
 a.deepEqual([...R.COMBO.warrior.pair],["str","sta"]);a.deepEqual([...R.COMBO.archer.pair],["sta","str"]);a.deepEqual([...R.COMBO.rogue.pair],["sta","str"]);a.deepEqual([...R.COMBO.mage.pair],["man","sta"]);
});
test("difficulty scale: Story (Easy) x1.5, Normal x1 (the base), Hard x0.5; values at k=1 on Normal",()=>{
 a.equal(R.DIFF.story.combo,1.5);a.equal(R.DIFF.normal.combo,1);a.equal(R.DIFF.hard.combo,0.5);
 const full=cls=>hero(cls,50,{str:34,sta:34,man:34});
 const n=cls=>R.comboOf(full(cls),"normal");near(n("warrior").crit,0.10);near(n("archer").dmg,0.12);near(n("rogue").dmg,0.15);near(n("mage").mdmg,0.12);near(n("mage").mcrit,0.08);
 a.equal(n("warrior").dmg,0);a.equal(n("archer").crit,0);a.equal(n("mage").dmg,0);a.equal(R.MCRIT_MUL,1.5);
 for(const cls of ["warrior","archer","rogue","mage"])for(const key of ["crit","dmg","mdmg","mcrit"]){const v=n(cls)[key];near(R.comboOf(full(cls),"story")[key],v*1.5,cls+" story "+key);near(R.comboOf(full(cls),"hard")[key],v*0.5,cls+" hard "+key);}
 const none=R.comboOf(hero("archer",50,{sta:30,str:5}),"story");a.equal(none.dmg,0);a.equal(none.k,0);
});
test("warrior combo gives crits (x1.75) that a pure warrior never gets; more on Story than on Hard",()=>{
 const rate=(st,diff)=>{let n=0,c=0;for(let s=0;s<400;s++){const w=hero("warrior",50,st),F=new R.Fight([w],[dummy()],diff,s);const t=F.act(0,"attack",null,0);n++;if(/Critical/.test(t))c++;}return c/n;};
 a.equal(rate({str:40,sta:10},"story"),0,"no combo: no crit");
 const st={str:34,sta:34},e=rate(st,"story"),m=rate(st,"normal"),h=rate(st,"hard");a.ok(e>0.10&&e<0.21,"story "+e);a.ok(m>0.05&&m<0.15,"normal "+m);a.ok(h>0.01&&h<0.10,"hard "+h);a.ok(e>m&&m>h);
});
test("archer and rogue combo: physical damage x(1+bonus) on Attack and on physical skills; no combo = same as before",()=>{
 for(const cls of ["archer","rogue"]){const st={str:34,sta:34};const P=R.Fight.prototype,keep=P.combo;
  const dmg=(diff,off,skill)=>{const c=hero(cls,50,st),m=dummy();if(off)P.combo=function(){return {k:0,f:1,crit:0,dmg:0,mdmg:0,mcrit:0};};try{const F=new R.Fight([c],[m],diff,7);const sk=R.SKILLS[cls].find(s=>s.k==="phys"&&R.activeOf(c).includes(s.id));F.act(0,skill?"skill":"attack",skill?sk.id:null,0);return m.max-m.hp;}finally{P.combo=keep;}};
  const b=R.COMBO[cls].dmg;for(const [diff,f] of [["story",1.5],["normal",1],["hard",0.5]])for(const sk of [false,true]){const on=dmg(diff,false,sk),off=dmg(diff,true,sk);a.ok(Math.abs(on/off-(1+b*f))<0.01,cls+" "+diff+(sk?" skill ":" attack ")+on+"/"+off);}
  const plain=hero(cls,50,{sta:34,str:5}),F1=new R.Fight([plain],[dummy()],"story",7);a.equal(F1.combo(plain).dmg,0);}
});
test("mage combo: spells +12% (x scale) and a spell crit at x1.5 on its own stream; Mend heals are unchanged",()=>{
 const st={man:34,sta:34};let crits=0,n=0;
 for(let s=0;s<300;s++){const c=hero("mage",50,st),m=dummy(),F=new R.Fight([c],[m],"story",s);const t=F.act(0,"skill","bolt",0);n++;if(/Critical/.test(t))crits++;}
 a.ok(crits/n>0.06&&crits/n<0.19,"story spell crit "+crits/n);
 const pure=hero("mage",50,{man:40,sta:5});let pc=0;for(let s=0;s<200;s++){const F=new R.Fight([pure],[dummy()],"story",s);if(/Critical/.test(F.act(0,"skill","bolt",0)))pc++;}a.equal(pc,0,"no combo: no spell crit");
 const P=R.Fight.prototype,keep=P.combo;const heal=off=>{const c=hero("mage",50,st);c.hp=1;if(off)P.combo=function(){return {k:0,f:1,crit:0,dmg:0,mdmg:0,mcrit:0};};try{const F=new R.Fight([c],[dummy()],"story",3);F.act(0,"skill","mend",0,0);return c.hp;}finally{P.combo=keep;}};
 a.equal(heal(false),heal(true));
});
test("Golem plain-Attack chip: DIFF.golemChip Story 0.3458 / Normal 1 / Hard 1.13; combos never reach it, and it never crits",()=>{
 a.equal(R.DIFF.story.golemChip,0.3458);a.equal(R.DIFF.normal.golemChip,1);a.equal(R.DIFF.hard.golemChip,1.13);a.equal(R.BOSS.boss,true);
 for(const diff of ["story","normal","hard"]){const lo=Math.round(21000*R.GOLEM_CHIP*R.DIFF[diff].golemChip*0.85),hi=Math.round(21000*R.GOLEM_CHIP*R.DIFF[diff].golemChip*1.15);
  for(const cls of ["warrior","archer","rogue","mage"])for(let s=0;s<30;s++){const c=hero(cls,50,{str:34,sta:34,man:34}),g=R.makeBoss(diff),F=new R.Fight([c],[g],diff,s),t=F.act(0,"attack",null,0),d=g.max-g.hp;
   a.ok(d>=lo&&d<=hi,diff+" "+cls+" "+d);a.ok(!/Critical/.test(t));}}
 const c=hero("archer",50,{sta:34,str:34}),g=R.makeBoss("story");a.equal(R.golemChip(g,c,0.5),Math.round(21000*R.GOLEM_CHIP),"no difficulty = Normal");
 a.equal(R.golemChip(g,c,0.5,0.3458),Math.round(21000*R.GOLEM_CHIP*0.3458));
});
test("attack-only L50 boss: about 5% on Story, Normal and Hard (every legal mix, fixed seeds, 100 fights per mix here; full table at 2,000 in briefs/t3335u/p3-logs/boss-table.md)",()=>{
 const res=B.run(100,["story","normal","hard"],{});
 for(const d in res){const w=res[d].reduce((s,x)=>s+x.w,0),n=res[d].reduce((s,x)=>s+x.n,0),m=100*w/n;a.ok(m>=3&&m<=7,d+" mean "+m.toFixed(2));res[d].forEach((x,i)=>a.ok(x.win<=16,d+" mix "+i+" "+x.win));}
});
test("the only boss:true fight is the Iron Golem (powerful room foes are not bosses)",()=>{
 a.equal(R.makeBoss("normal").boss,true);a.equal(R.makeBoss("normal").mech,"iron");
 for(let z=1;z<=5;z++)for(let k=0;k<7;k++)a.equal(R.makeMonster(z,k,z*10,0,"normal").boss,false);
});
