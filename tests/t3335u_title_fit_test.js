// t3335u title fix (VER 110): the puzzle screen title shows in full (no ellipsis), wraps to at most 2 lines on its own row
// under the buttons, and shrinks no lower than 16 CSS px. The real layout is checked in tests/t3335u_title_fit_browser_test.py.
const test=require("node:test"),a=require("node:assert"),fs=require("fs"),path=require("path");
const R=f=>fs.readFileSync(path.join(__dirname,"..",f),"utf8");
test("title CSS: own row under the buttons, wraps, no ellipsis or nowrap",()=>{const h=R("index.html");const m=/#ptitle\{([^}]*)\}/.exec(h);a.ok(m,"#ptitle rule");
 a.match(m[1],/margin:52px 2px 2px/);a.match(m[1],/line-height:1\.2/);a.match(m[1],/white-space:normal/);a.doesNotMatch(m[1],/ellipsis|nowrap|overflow:hidden/);
 a.doesNotMatch(h,/#ptitle[^{]*\{[^}]*(text-overflow|nowrap)/);});
test("fitTitle: 2 lines at most, 21 px (19 landscape) down to 16 px, run on open and on resize",()=>{const s=R("puzzle-ui.js");
 a.match(s,/function fitTitle\(\)\{[^\n]*max=el\.classList\.contains\("land"\)\?19:21;[^\n]*while\(f>16&&ttl\.scrollHeight>Math\.ceil\(2\*1\.2\*f\)\+2\)/);
 a.match(s,/lockBtn\(\);render\(\);fitTitle\(\);\}/);a.match(s,/addEventListener\("resize",\(\)=>\{if\(openFlag\)\{render\(\);fitTitle\(\);\}/);
 a.match(s,/ah=land\?innerHeight-20:innerHeight-296/);});
test("fitTitle shrinks a long title and stops at 16 px (fake element)",()=>{const s=R("puzzle-ui.js");const src="function keepParts(){}"+/function fitTitle\(\)\{[^\n]*\}/.exec(s)[0];
 const mk=(chars,land)=>{const st={},ttl={style:st,dataset:{},get scrollHeight(){const f=parseFloat(st.fontSize),perLine=Math.floor(336/(f*0.5));return Math.ceil(chars/perLine)*Math.ceil(f*1.2);}};
  const el={classList:{contains:c=>c==="land"&&land}};new Function("ttl","el",src+";fitTitle();")(ttl,el);return parseFloat(st.fontSize);};
 a.equal(mk(20,false),21);a.equal(mk(20,true),19);const f=mk(80,false);a.ok(f<21&&f>=16,"shrinks "+f);a.equal(mk(400,false),16);});
test("pins: puzzle-ui.js v21 or later (v22 since t3335u commit C, v23 since t3418u D) in index.html and sw.js, VER 110",()=>{const h=R("index.html"),w=R("sw.js");const v=+/puzzle-ui\.js\?v=(\d+)"/.exec(h)[1];a.ok(v>=21);a.ok(w.includes('"puzzle-ui.js?v='+v+'"'));a.match(w,/^const VER="110",/);a.doesNotMatch(h+w,/puzzle-ui\.js\?v=20"/);});
test("keepParts: each \u00B7 part becomes one nowrap span, the text stays the same",()=>{const s=R("puzzle-ui.js");const src=/function keepParts\(\)\{[^\n]*\}/.exec(s)[0];
 const nodes=[];const ttl={textContent:"Pipe connections \u00B7 Zone 2 \u00B7 Double (1 of 2)",replaceChildren(...n){nodes.push(...n);this.textContent=n.map(x=>x.textContent).join("");}};
 const document={createElement:()=>({style:{},textContent:""}),createTextNode:t=>({textContent:t})};
 new Function("ttl","document",src+";keepParts();")(ttl,document);a.equal(ttl.textContent,"Pipe connections \u00B7 Zone 2 \u00B7 Double (1 of 2)");
 const spans=nodes.filter(x=>x.style);a.deepEqual(spans.map(x=>x.textContent),["Pipe connections","Zone 2","Double (1 of 2)"]);a.ok(spans.every(x=>x.style.whiteSpace==="nowrap"));});
