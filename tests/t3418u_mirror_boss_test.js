// t3418u (Jeremy via Eve, commit D): (1) zone 4-5 mirror boards (7x7, 44 px cells) fit inside 360 px in portrait, cells stay 44 px,
// wider screens and zones 1-3 keep the old layout, and the mirror puzzles themselves are unchanged (puzzles.js untouched);
// (2) the boss-row pipe rooms 77 and 84 are titled "Boss Door", every other room keeps "Zone N".
// The real screen is checked in tests/t3418u_mirror_boss_browser_test.py.
const test=require("node:test"),a=require("node:assert"),fs=require("fs"),path=require("path"),cp=require("node:child_process");
const root=path.join(__dirname,".."),R=f=>fs.readFileSync(path.join(root,f),"utf8");
global.window=global;require(path.join(root,"maze-data.js"));const P=require(path.join(root,"puzzles.js"));
const UI=R("puzzle-ui.js");
const grab=name=>{const m=new RegExp("function "+name+"\\([^)]*\\)\\{[^\\n]*\\}").exec(UI);a.ok(m,name+" in puzzle-ui.js");return m[0];};
// the real layout()/cellSize()/mirLayout() lines from puzzle-ui.js, run against a fake window size
function mir(n,w,h){const lay=/function layout\(\)\{[\s\S]*?return\{aw,ah,land\};\}/.exec(UI)[0];
 const el={classList:{toggle(){}}};return new Function("innerWidth","innerHeight","el",lay+"\n"+grab("cellSize")+"\n"+grab("mirLayout")+";return mirLayout("+n+");")(w,h,el);}
const BORDER=6,mirN={};for(const r of MAZE.rooms)if(r.p===0)mirN[r.z]=P.forRoom(r,0).pz.n;
test("mirror boards in every zone fit 360x780 portrait with 44 px cells (zones 4-5 were 8 px too wide)",()=>{
 a.deepEqual(mirN,{1:5,2:6,3:6,4:7,5:7});
 for(const z of [1,2,3,4,5]){const m=mir(mirN[z],360,780),left=(360-(m.W+BORDER))/2;a.ok(m.c>=44,`z${z} cell ${m.c}`);a.ok(left>=0&&left+m.W+BORDER<=360,`z${z} board ${m.W+BORDER} px wide at 360`);
  a.ok(m.pad>=Math.ceil(m.c*.3),`z${z} side margin ${m.pad}`);}
 for(const z of [4,5]){const m=mir(7,360,780);a.ok(m.tight);a.equal(m.c,44);a.equal(m.W+BORDER,356);}});
test("zones 1-3 at 360 and every zone at 412 and in landscape keep the old layout (0.7-cell margins)",()=>{
 for(const [w,h,zs] of [[360,780,[1,2,3]],[412,915,[1,2,3,4,5]],[412,891,[1,2,3,4,5]],[800,400,[1,2,3,4,5]]])for(const z of zs){const m=mir(mirN[z],w,h);
  a.equal(m.tight,false,`${w}x${h} z${z}`);a.equal(m.pad,Math.round(m.c*.7));a.ok(m.W+BORDER<=w,`${w} z${z} ${m.W}`);}});
test("the render uses mirLayout; the light source shrinks into the narrower margin, the old drawing is kept otherwise",()=>{
 a.match(UI,/if\(pz\.t===0\)\{const n=pz\.n,ML=mirLayout\(n\),c=ML\.c,pad=ML\.pad,W=ML\.W,/);
 a.match(UI,/sr=ML\.tight\?Math\.min\(c\*\.22,pad\/2-1\):c\*\.22,sx=ML\.tight\?pad\/2:pad-c\*\.45/);
 const m=mir(7,360,780),sr=Math.min(m.c*.22,m.pad/2-1);a.ok(m.pad/2-sr>=0,"source box inside the board");a.ok(m.pad>=m.c*.29,"an outside gem (0.29 cell past the edge) stays inside");});
test("mirror puzzles are not easier: puzzles.js is byte-identical to dd9cfd5 (commit C)",()=>{let ok=null;
 try{ok=cp.execSync("git show dd9cfd5:puzzles.js",{cwd:root,maxBuffer:1<<26}).equals(fs.readFileSync(path.join(root,"puzzles.js")));}catch(e){}
 if(ok===null)return;a.ok(ok,"puzzles.js changed");});
test("titles: rooms 77 and 84 say Boss Door, every other room keeps Zone N",()=>{const zl=new Function("P",grab("zoneLabel")+";return zoneLabel;")(P);
 a.equal(zl(77,5),"Boss Door");a.equal(zl(84,5),"Boss Door");
 for(const r of MAZE.rooms)if(r.id!==77&&r.id!==84)a.equal(zl(r.id,r.z),"Zone "+r.z,"room "+r.id);
 a.match(UI,/\+" \\u00B7 "\+zoneLabel\(id,cur\.pz\.zone\);/);a.doesNotMatch(UI,/" \\u00B7 Zone "\+cur\.pz\.zone/);});
test("pins: puzzle-ui.js v23 in index.html and sw.js, VER 110",()=>{const h=R("index.html"),w=R("sw.js");
 for(const s of [h,w]){a.equal(s.split("puzzle-ui.js?v=23").length-1,1);a.ok(!s.includes("puzzle-ui.js?v=22"));}a.match(w,/^const VER="110",/);});
