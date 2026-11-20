/* t3335u phase 4: the exact story.js code edits of Phase 4 (portrait box from portraits-data.js, speaker race for the mood table,
   tall box CSS). undo(text) turns the Phase 4 story.js back into the fa809cd file, so the older story.js locks
   (t2255u, t2675u, t2766u) still prove that no story text and nothing else in story.js changed. Any other edit leaves a difference. */
const P4=[
[
" return {w,e:e||\"calm\",t:fill(t),name:/^K[1-4]$/.test(w)?[\"Brannoc\",\"Wynn\",\"Sylvaine\",\"Miso\"][+w[1]-1]:w===\"N\"?\"\":w===\"D\"?\"Dad\":(window.CompanionDisplay?window.CompanionDisplay.displayName(m,live()):m.name),art:m?(SHEET[m.race]||\"knight\"):null,race:m?m.race:null};});}",
" return {w,e:e||\"calm\",t:fill(t),name:/^K[1-4]$/.test(w)?[\"Brannoc\",\"Wynn\",\"Sylvaine\",\"Miso\"][+w[1]-1]:w===\"N\"?\"\":w===\"D\"?\"Dad\":(window.CompanionDisplay?window.CompanionDisplay.displayName(m,live()):m.name),art:m?(SHEET[m.race]||\"knight\"):null};});}"
],
[
"// only the current speaker's mood is loaded; on a load error: PNG (if the sheet has one), then the existing race art, then nothing\nfunction setPortrait(p,pt,ln){const PT=window.SA_PORTRAITS,tries=[[pt.src,pt.x2?pt.src+\" 1x, \"+pt.x2+\" 2x\":null]];if(pt.png)tries.push([pt.png,null]);\n if(pt.kind===\"party\"&&ln.art){const lg=PT.portrait(\"?\",ln.art,ln.race,ln.e,{PARTY:{},OWNERS:{}});if(lg)tries.push([lg.src,null]);}\n const key=tries.map(t=>t[0]).join(\"|\");p.dataset.art=pt.sheet;p.dataset.emo=pt.mood;if(p.dataset.tries===key)return;p.dataset.tries=key;let k=0;\n const put=()=>{const t=tries[k];p.setAttribute(\"srcset\",t[1]||t[0]+\" 1x\");p.setAttribute(\"src\",t[0]);};/* an explicit 1x: Chrome otherwise keeps the 2x density after a fallback */\n p.onerror=()=>{if(p.dataset.tries!==key)return;k++;if(k<tries.length)put();else{p.onerror=null;p.removeAttribute(\"srcset\");p.removeAttribute(\"src\");}};put();}\n",
""
],
[
" /* t3335u phase 4: the portrait comes from portraits-data.js (mood fallback table, owner slot K1-K4, tall box at the art's ratio, top anchored, WebP then PNG, 2x) */\n const PT=window.SA_PORTRAITS,pt=PT&&!paintedCamp&&(ln.art||/^K[1-4]$/.test(ln.w))?PT.portrait(ln.w,ln.art,ln.race,ln.e):null;\n if(PT){pf.className=\"s6pf\"+(pt?\"\":ln.w===\"D\"?\" dad\":\" none\");if(pt){const h=PT.boxHeight(pt);pf.dataset.kind=pt.kind;pf.style.height=h+\"px\";box.style.setProperty(\"--pfh\",h+\"px\");setPortrait(p,pt,ln);}\n  else{delete pf.dataset.kind;pf.style.height=\"\";box.style.removeProperty(\"--pfh\");p.removeAttribute(\"src\");p.removeAttribute(\"srcset\");delete p.dataset.tries;p.dataset.art=\"\";p.dataset.emo=\"\";}}\n else{pf.className=\"s6pf\"+(!paintedCamp&&ln.art?\"\":ln.w===\"D\"?\" dad\":\" none\");if(ln.art&&!paintedCamp){const src=\"art6/\"+ln.art+\"-\"+ln.e+\".webp\";if(p.getAttribute(\"src\")!==src)p.setAttribute(\"src\",src);p.dataset.art=ln.art;p.dataset.emo=ln.e;}else{p.removeAttribute(\"src\");p.dataset.art=\"\";p.dataset.emo=\"\";}}",
" pf.className=\"s6pf\"+(!paintedCamp&&ln.art?\"\":ln.w===\"D\"?\" dad\":\" none\");if(ln.art&&!paintedCamp){const src=\"art6/\"+ln.art+\"-\"+ln.e+\".webp\";if(p.getAttribute(\"src\")!==src)p.setAttribute(\"src\",src);p.dataset.art=ln.art;p.dataset.emo=ln.e;}else{p.removeAttribute(\"src\");p.dataset.art=\"\";p.dataset.emo=\"\";}"
],
[
".s6wall{display:none;position:absolute;left:50%;top:calc(12px + env(safe-area-inset-top));transform:translateX(-50%);max-width:88vw;max-height:calc(100vh - 236px - var(--pfh,124px));border:2px solid #6f58b8;border-radius:6px;box-shadow:0 0 24px rgba(0,0,0,.8)}",
".s6wall{display:none;position:absolute;left:50%;top:calc(12px + env(safe-area-inset-top));transform:translateX(-50%);max-width:88vw;max-height:calc(100vh - 360px);border:2px solid #6f58b8;border-radius:6px;box-shadow:0 0 24px rgba(0,0,0,.8)}"
],
[
".s6pf img{width:100%;height:100%;display:block;object-fit:cover;object-position:50% 0}",
".s6pf img{width:100%;height:100%;display:block;object-fit:cover}"
]
];
function undo(t){t=String(t);for(const [n,o] of P4){if(t.split(n).length!==2)return t;t=t.replace(n,()=>o);}return t;}
module.exports={undo,P4};
