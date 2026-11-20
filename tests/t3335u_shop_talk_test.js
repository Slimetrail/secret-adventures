"use strict";
// t3335u commit E (playtest FIX 1 on dd9cfd5, sa-110-dd9cfd5.md): in the Tavern shop a talk line (Brannoc's "Have a look at my stock",
// the 3rd-buy "stay" talk) blocked buying: every item/tab tap was swallowed while it was up, it covered the bottom of the list,
// and closing it took a tap per line (taps while a line typed did nothing). The real screen: tests/t3335u_shop_talk_browser_test.py.
const test=require('node:test'),a=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const read=f=>fs.readFileSync(path.join(__dirname,'..',f),'utf8');
const party=read('party.js');
// the real capture-phase guard block from party.js (t2564u), run against a fake document
function guard({shop,talkOpen}){const blk=/\{let downInTalk=false[^\n]*\n document\.addEventListener\("pointerdown"[\s\S]*?\},true\);\}\}/.exec(party);a.ok(blk,'guard block');
 const H={},cls=new Set(shop?['s5shop-open']:[]);const document={addEventListener:(k,f)=>{H[k]=f;},documentElement:{classList:{contains:c=>cls.has(c)}}};
 new Function('document','S','ui',blk[0])(document,{storyOpen:()=>talkOpen},shop?'shop-food':null);
 const node=onTalk=>({closest:s=>s==='#s6d'&&onTalk?{}:null});
 return (downOnTalk,clickOnTalk)=>{const ev={target:node(downOnTalk)};H.pointerdown(ev);let prevented=false;const ce={target:node(clickOnTalk),preventDefault(){prevented=true;},stopImmediatePropagation(){prevented=true;}};H.click(ce);return prevented;};}
test('shop: while a talk is up, a tap on an item or tab (not on the talk box) is NOT swallowed',()=>{const g=guard({shop:true,talkOpen:true});
 a.equal(g(false,false),false,'item tap swallowed');a.equal(g(false,false),false,'second item tap swallowed');});
test('shop: the press that starts on the talk box (and closes it) still has its click swallowed, so it never buys the row under it',()=>{
 const g=guard({shop:true,talkOpen:true});a.equal(g(true,false),true);});
test('outside the shop the t2564u guard is unchanged (tavern buttons under a closing talk stay safe)',()=>{const g=guard({shop:false,talkOpen:true});
 a.equal(g(false,false),true);a.equal(g(true,false),true);const n=guard({shop:false,talkOpen:false});a.equal(n(false,false),false);});
// the real endShopTalk() from party.js, against a fake talk (story.js is locked and stays one line per tap; ignores taps while typing)
function endRun({lines=3,typeTicks=2,choice=false}={}){const src=/const SHOP_TALK=\{[^\n]*\}\;\nfunction endShopTalk\(doc,s6,later\)\{[^\n]*\n const step=[^\n]*\n/.exec(party);a.ok(src,'endShopTalk block');
 const cls=new Set(),speeds=[];let i=0,typing=typeTicks,open=true,taps=0;const timers=[];
 const s6={open:()=>open,line:()=>open?{i,typing:typing>0}:null,setSpeed:v=>speeds.push(v)};
 const box={dispatchEvent(){taps++;if(typing>0||choice)return;i++;if(i>=lines)open=false;else typing=typeTicks;}};
 const doc={documentElement:{classList:{add:c=>cls.add(c),remove:c=>cls.delete(c),contains:c=>cls.has(c)}},getElementById:id=>id==='s6d'?box:null};
 const later=(f)=>{timers.push(f);};
 global.PointerEvent=class{constructor(t){this.type=t;}};
 const end=new Function('S',src[0]+';return endShopTalk;')({});const started=end(doc,s6,later);const hiddenAtOnce=cls.has('s6shop-closing');
 for(let k=0;k<1000&&timers.length;k++){if(typing>0)typing--;timers.shift()();}
 return {started,hiddenAtOnce,open,taps,speeds,hiddenAfter:cls.has('s6shop-closing'),pending:timers.length};}
test('shop: ONE tap on the talk box ends the whole talk (box hidden at once; every line, even one still typing, is run out at speed 0)',()=>{
 const r=endRun({lines:3,typeTicks:3});a.equal(r.started,true);a.equal(r.hiddenAtOnce,true,'box hidden on the tap');a.equal(r.open,false,'talk still open');
 a.equal(r.taps,3,'one box tap per line, only when a line has finished typing');a.deepEqual(r.speeds,[0,24],'speed restored');a.equal(r.hiddenAfter,false);a.equal(r.pending,0);});
test('a talk that ends on choice buttons is never forced; it gives up and restores (no endless loop)',()=>{const r=endRun({lines:2,typeTicks:0,choice:true});
 a.equal(r.open,true);a.deepEqual(r.speeds,[0,24]);a.equal(r.hiddenAfter,false);});
test('the one-tap rule only runs in the shop, only for taps on the talk box (not its choice buttons), before story.js sees the tap',()=>{
 a.match(party,/document\.addEventListener\("pointerdown",e=>\{if\(!document\.documentElement\.classList\.contains\("s5shop-open"\)\)return;const t=e\.target;\n if\(!t\|\|!t\.closest\|\|!t\.closest\("#s6d \.s6box"\)\|\|t\.closest\("\.s6btns button"\)\)return;e\.preventDefault\(\);e\.stopPropagation\(\);endShopTalk\(document,S\.rpg&&S\.rpg\.s6,setTimeout\);\},true\);/);
 a.match(party,/html\.s6shop-closing #s6d \.s6box\{visibility:hidden\}/);});
test('story.js (locked) is unchanged from D 4d9b054',()=>{const cp=require('node:child_process');let ok=null;try{ok=cp.execSync('git show 4d9b054:story.js',{cwd:path.join(__dirname,'..'),maxBuffer:1<<26}).equals(fs.readFileSync(path.join(__dirname,'..','story.js')));}catch(e){}if(ok!==null)a.ok(ok);});
test('shop lists: the talk box sits in the owner band above the list (CSS vars set by frameScenes), portrait hidden there',()=>{
 a.match(party,/root\.classList\.add\("s5shop-sub"\);root\.style\.setProperty\("--shopTalkB",Math\.max\(8,Math\.round\(H-y1\)\)\+"px"\);root\.style\.setProperty\("--shopTalkH"/);
 a.match(party,/html\.s5shop-open\.s5shop-sub:not\(:has\(#s4 \.s5shop \.s5tabs\)\) #s6d \.s6box\{bottom:var\(--shopTalkB,40vh\);max-height:var\(--shopTalkH,30vh\)\}/);
 a.match(party,/html\.s5shop-open #s6d\{[^}]*pointer-events:none\}/,'the talk layer still lets taps through');
 a.match(party,/frameLast=null;root\.classList\.remove\("s5shop-sub"\);return null;/);});
test('the shop lines and the talk picker are unchanged (no talk text or picker edits)',()=>{const cp=require('node:child_process');let base;try{base=cp.execSync('git rev-parse --verify -q 4d9b054^{commit}',{cwd:path.join(__dirname,'..')}).toString().trim();}catch(e){}
 if(!base)return;for(const f of ['talk-picker.js','story-data.js'])a.ok(cp.execSync('git show 4d9b054:'+f,{cwd:path.join(__dirname,'..'),maxBuffer:1<<26}).equals(fs.readFileSync(path.join(__dirname,'..',f))),f);});
test('pins: party.js v50 in index.html and sw.js (story.js stays v27, locked); VER 110',()=>{const h=read('index.html'),w=read('sw.js');for(const s of [h,w]){for(const p of ['party.js?v=50','story.js?v=27'])a.equal(s.split(p).length-1,1,p);a.ok(!s.includes('party.js?v=49'));}a.match(w,/^const VER="110",/);});
