/* Secret of the Adventure - Stage 6 story layer: dialogue box with painted portraits that change pose by line,
   opening, companion joins, tavern/camp/wall-art banter, fight start/end lines, boss-door note, endings, memory lines.
   Text only (no sound). Banter can't be skipped or fast-forwarded: a tap only moves on once the line has fully appeared.
   Offline: all art is in art6/. No network, no ads. */
(function(){"use strict";
const S=window.SOTA,R=window.RPG,M=window.MAZE,D=window.STORY,G=window.StoryGates;if(!S||!R||!M||!D)return;
const live=()=>S.rpg&&S.rpg.live&&S.rpg.live();
const SHEET={human:"knight",elf:"elf",dwarf:"dwarf",cat:"cat"},ROLE={Q:"quirky",S:"scholar",A:"angry"},IDX={Q:1,S:2,A:3};
// Wall-art rooms. OPEN QUESTION for Jeremy: do monster/treasure rooms carry art too? Then set WALL_ART_ROOMS=85 (= every room).
const WALL_ART_ROOMS=28;
const WALLS=WALL_ART_ROOMS>=M.rooms.length?M.rooms.slice():M.rooms.filter(r=>r.k==="story"),TOTAL_P=M.rooms.length,TOTAL_W=WALL_ART_ROOMS,MEM_STEP=8;
// Each story room has ONE fixed piece (Jeremy 2026-11-06, t1822u-t1830u): its own painting and its own thoughts.
// Find the room or miss that piece; how many walls were found before does not matter.
// Pieces: zone 1..5 scenes in order, then the legacy Dad data last. Playback below overrides picnic/bedside only.
const PIECES=[1,2,3,4,5].reduce((a,z)=>a.concat(D.wall[z]),[]).concat(D.wall.dad),DAD_FROM=PIECES.length-2;
// room id -> [piece index, art6 file]. Order by maze PATH distance (BFS): z1 from the entrance (rat, slime, spider nearest tavern 1),
// z2/z3/z4 from tavern 1/2/3, z5 pieces 1-7 from tavern 4, picnic = farthest from tavern 4, bedside = nearest the centre.
const ROOM_ART={4:[0,"zone1-01-rat-entrance"],5:[1,"zone1-02-slime"],1:[2,"zone1-03-spider-toward-tavern"],9:[3,"zone2-01-no-way-out"],13:[4,"zone2-02-maze-guy-question-mark"],15:[5,"zone2-03-maze-guy-xs"],17:[6,"zone2-04-maze-xs-guy-outside"],26:[7,"zone3-01-crystal-defined-monsters"],23:[8,"zone3-02-crystal-monsters-eyes-forming"],22:[9,"zone3-03-crystal-hands-and-monster-shapes"],29:[10,"zone3-04-crystal-hands-only"],36:[11,"zone3-05-crystal-cracked-smoke"],37:[12,"zone4-01-robed-circle-crystal"],46:[13,"zone4-02-robed-circle-raised-hands"],38:[14,"zone4-03-robed-circle-purple-tendrils"],50:[15,"zone4-04-dark-robes-purple-tendrils"],55:[16,"zone4-05-dark-robes-cracked-crystal"],57:[17,"zone4-06-dark-robes-cracked-smoke"],42:[18,"zone4-07-figures-thrown-back-smoke"],60:[19,"zone5-01-handshake-crystal"],69:[20,"zone5-02-figure-holding-book"],58:[21,"zone5-03-figure-hood-down"],67:[22,"zone5-04-crystal-between-two-figures"],83:[23,"zone5-05-figure-before-council"],78:[24,"zone5-06-tavern-toast"],62:[25,"zone5-07-shop-glowing-stones"],80:[26,"zone5-08-picnic-farthest"],84:[27,"zone5-09-bedside-center"]};
const pieceFor=id=>ROOM_ART[id]?ROOM_ART[id][0]:-1; // id = room id
const cd=r=>Math.abs(r.c[0]-M.centre[0])+Math.abs(r.c[1]-M.centre[1]);
let speed=24; // ms per letter
// ---------- story state (kept inside the save) ----------
function st(){const l=live();if(!l||!l.party||!l.party.length)return null;let s=l.story;
 if(!s||typeof s!=="object")s=l.story={v:1};["seen","walls","told"].forEach(k=>{if(!s[k]||typeof s[k]!=="object")s[k]={};});
 if(!Array.isArray(s.plan))s.plan=R.planParty(l.party[0],(l.seed|0)>>>0);Object.assign(s,G.naming(s.walls,ROOM_ART));delete s.picnicFirstMotive;if(!s.bond||typeof s.bond!=="object"||Array.isArray(s.bond))s.bond={};["Q","S","A"].forEach(c=>{const v=s.bond[c];s.bond[c]=Number.isFinite(v)?Math.max(0,Math.min(6,Math.round(v))):0;});if(!s.treeSeen||typeof s.treeSeen!=="object"||Array.isArray(s.treeSeen))s.treeSeen={};if(!s.treeFlags||typeof s.treeFlags!=="object"||Array.isArray(s.treeFlags))s.treeFlags={};if(s.ending===undefined)s.ending=null;return syncBranchFlags(s);}
// WO-SA-BRANCH-FLAGS: engine-set branch flags mirrored into s.treeFlags (spec sa-branch-map-t3215u-r2 section 3.3).
// prog_* are exclusive current states (seal -> crack -> restored, forward only); dad_* are exclusive; brunn_* mirror the frozen s.brunnJoin;
// wall_<roomId> is additive and never cleared. Recomputed on every st() (load / new game) and at the end of H.wall.
function syncBranchFlags(s){if(!s)return s;if(!s.treeFlags||typeof s.treeFlags!=="object"||Array.isArray(s.treeFlags))s.treeFlags={};const f=s.treeFlags,w=s.walls&&typeof s.walls==="object"?s.walls:{};
 const rd=G.reading(w,ROOM_ART);f.prog_restored=!!G.allArt(w,ROOM_ART);f.prog_crack=!f.prog_restored&&rd==="half";f.prog_seal=!f.prog_restored&&!f.prog_crack&&rd==="warning";
 f.brunn_saveworld=s.brunnJoin==="save";f.brunn_revenge=s.brunnJoin==="died";
 const pic=!!w[80],bed=!!w[84];f.dad_none=!pic&&!bed;f.dad_picnic=pic&&!bed;f.dad_bedside=bed&&!pic;f.dad_both=pic&&bed;
 Object.keys(ROOM_ART).forEach(id=>{if(w[id])f["wall_"+id]=true;});return s;}
function who(code){const l=live();if(!l)return null;if(code==="H")return l.party[0];if(!ROLE[code])return null;
 return l.party.find(c=>c.role===ROLE[code])||(l.party[IDX[code]]&&!l.party[IDX[code]].role?l.party[IDX[code]]:null);}
function fill(t){const cd=window.CompanionDisplay;const out=t.replace(cd?/\{([QSA])\}/g:/\{([HQSA])\}/g,(_,c)=>{const m=who(c);return m?m.name:"friend";});return cd?(cd.resolve||cd.rewrite)(out,live()):out;}
// t2270u: a talk that has or needs a missing companion does not play at all (never a leftover fragment).
const COMP_NAME={mira:"Q",sorrel:"S",brunn:"A"};
function compCode(x){if(!x)return null;x=String(x);return /^[QSA]$/.test(x)?x:COMP_NAME[x.toLowerCase()]||null;}
function lineCompCodes(lines,deps){const set=new Set();[].concat(deps||[]).forEach(d=>{const c=compCode(d);if(c)set.add(c);});
 (lines||[]).forEach(l=>{const w=compCode(Array.isArray(l)?l[0]:l&&(l.w||l.speaker));if(w)set.add(w);
  const txt=Array.isArray(l)?l[2]:l&&(l.t||l.text);if(typeof txt==="string"){let m;const re=/\{([QSA])\}/g;while((m=re.exec(txt)))set.add(m[1]);}});
 return [...set];}
function talkPresent(lines,deps){return lineCompCodes(lines,deps).every(c=>!!who(c));}
function sceneCompCount(sc){return sc?lineCompCodes(sc.lines,sc.need).length:0;}
function sceneZoneOk(sc,z){if(!sc)return false;z=z==null?zoneNow():z;return (!sc.minZ||z>=sc.minZ)&&(!sc.maxZ||z<=sc.maxZ);}
function sceneEligible(sc,s,ignoreZone){return !!sc&&(!sc.need||!!who(sc.need))&&talkPresent(sc.lines,sc.need)&&(!sc.after||(s&&s.revealed))&&(ignoreZone||sceneZoneOk(sc));}
const PARTIAL_OK={opening:1,wall:1,"art-room":1,boss:1,ending:1};
function resolve(lines){return lines.filter(([w])=>w==="N"||w==="D"||/^K[1-4]$/.test(w)||who(w)).map(([w,e,t])=>{const m=w==="N"||w==="D"||/^K[1-4]$/.test(w)?null:who(w);
 return {w,e:e||"calm",t:fill(t),name:/^K[1-4]$/.test(w)?["Brannoc","Wynn","Sylvaine","Miso"][+w[1]-1]:w==="N"?"":w==="D"?"Dad":(window.CompanionDisplay?(window.CompanionDisplay.speakerLabel||window.CompanionDisplay.displayName)(m,live()):m.name),art:m?(SHEET[m.race]||"knight"):null,race:m?m.race:null};});}
function zoneNow(){try{return S.state().zone||1;}catch(e){return 1;}}
const dark=()=>zoneNow()>=4;
function explored(){const s=st();return (S.rooms?S.rooms().solved.length:0)+(s?Object.keys(s.walls).length:0);}
function endingFor(){return {warning:"low",half:"mid",apology:"high"}[letterReading()];}
function memUnlocked(code){return Math.min(D.memory[code].length,Math.floor(explored()/MEM_STEP));}
function memLine(){const s=st();if(!s)return null;for(const c of["Q","S","A"]){if(!who(c))continue;const n=s.told[c]|0;if(n<memUnlocked(c)){s.told[c]=n+1;return [c,"calm",D.memory[c][n]];}}return null;}
function withMem(lines){const m=memLine();return m&&talkPresent([m])?lines.concat([["N","calm","(A memory, shared by the fire.)"],m]):lines;}
// ---------- dialogue box ----------
let cur=null;const queue=[];let box=null;
function el(t,c,x){const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e;}
function build(){if(box)return box;box=el("div","s6d");box.id="s6d";
 box.innerHTML='<div class="s6bg"></div><img class="s6wall" alt=""><div class="s6box"><div class="s6pf"><img class="s6p" alt=""></div><div class="s6name"></div><div class="s6t"></div><div class="s6more">▼</div><div class="s6btns"></div></div>';
 box.addEventListener("pointerdown",tap);box.addEventListener("click",e=>{e.preventDefault();e.stopPropagation();});document.body.appendChild(box);return box;}
function q(sel){return box.querySelector(sel);}
function play(kind,lines,opt){opt=opt||{};if(!PARTIAL_OK[kind]&&!talkPresent(lines,opt.need)){if(opt.done)opt.done();return false;}const L=resolve(lines||[]);if(!L.length){if(opt.done)opt.done();return false;}if(opt.first)queue.unshift({kind,L,opt});else queue.push({kind,L,opt});if(!cur)nextScene();return true;}
// t3482u: after all dialogue over a wall painting, let the player inspect the whole painting.
function wallOf(sc){if(!sc||!sc.opt)return null;if(sc.opt.wall)return sc.opt.wall;
 const bg=sc.opt.bg;return typeof bg==="string"&&/^(?:\.\/)?art6\/zone[1-5]-\d\d-.*\.webp$/.test(bg)?bg:null;}
function clearWallReveal(){if(!box)return;box.classList.remove("vn-wall-reveal");
 box.querySelectorAll(".vn-wall-full,.vn-wall-hint").forEach(e=>e.remove());
 const p=box.querySelector(".s6box");if(p&&p.hasAttribute("data-wall-hidden")){p.removeAttribute("aria-hidden");p.removeAttribute("data-wall-hidden");}}
function revealWall(after,extraDone){const sc=cur;if(sc.tm)clearTimeout(sc.tm);sc.typing=false;sc.ending=false;
 if(sc.L.length)sc.i=sc.L.length-1;
 sc.wallReveal=true;sc.wallAfter=after;sc.wallExtraDone=extraDone||null;clearWallReveal();
 const full=el("div","vn-wall-full"),im=el("img");im.alt="";im.src=wallOf(sc);full.appendChild(im);
 const hint=el("div","vn-wall-hint","Tap anywhere to continue");hint.setAttribute("role","status");
 box.append(full,hint);box.classList.add("vn-wall-reveal");
 const p=q(".s6box");p.setAttribute("aria-hidden","true");p.setAttribute("data-wall-hidden","1");}
function moreOfSameWall(sc){const w=wallOf(sc);return !!(w&&queue.length&&wallOf(queue[0])===w&&queue[0].kind!=="boss");}
function finishTreeChoice(doneCb){
 const complete=()=>{finish();if(doneCb)doneCb();};
 if(cur&&wallOf(cur)&&!moreOfSameWall(cur)){revealWall(()=>finish(),doneCb);return;}
 complete();}
function nextScene(){const sc=queue.shift();if(!sc){close();return;}build();clearWallReveal();cur={kind:sc.kind,L:sc.L,opt:sc.opt,i:-1,typing:false};
 box.className="s6d on"+(sc.opt.bg?" hasbg":"")+(sc.opt.wall?" haswall":"")+(sc.kind==="camp"&&/^art6\/camp\//.test(sc.opt.bg||"")?" camp-scene":"");box.dataset.scene=sc.kind;delete box.dataset.endScreen;
 q(".s6bg").style.backgroundImage=sc.opt.bg?'url("'+sc.opt.bg+'")':"none";const w=q(".s6wall");if(sc.opt.wall){w.src=sc.opt.wall;w.style.display="block";}else{w.removeAttribute("src");w.style.display="none";}
 q(".s6btns").innerHTML="";document.documentElement.classList.add("s6open");if(sc.opt.visualOnly){cur.ending=true;cur.typing=false;q(".s6name").textContent="";q(".s6name").style.visibility="hidden";q(".s6pf").className="s6pf none";q(".s6t").textContent="";btns([["Back to the maze",()=>finish(),"back"]]);if(window.DialogueVN)window.DialogueVN.show(box,cur);revealWall(()=>finish());}else adv();}
function adv(){if(!cur)return;
 if(cur.wallReveal){const after=cur.wallAfter;cur.wallReveal=false;cur.wallAfter=null;clearWallReveal();after();return;}
 cur.i++;if(cur.i>=cur.L.length){const sc=cur;
  const complete=()=>{cur=null;if(sc.opt.end){cur=sc;cur.i=sc.L.length-1;cur.ending=true;sc.opt.end();return;}
   if(queue.length)nextScene();else close();if(sc.opt.done)sc.opt.done();};
  // The pre-boss letter is already displayed whole, without characters, and continues directly to the door locks.
  // Dialogue trees show their choices first; consecutive segments over the same wall reveal it only once, at the end.
  if(wallOf(sc)&&sc.kind!=="boss"&&!sc.opt.end&&!moreOfSameWall(sc)){revealWall(complete);return;}
  complete();return;}show();}
// only the current speaker's mood is loaded; on a load error: the same speaker's approved calm portrait (never the old art), then nothing
function setPortrait(p,pt,ln){const PT=window.SA_PORTRAITS,tries=[[pt.src,pt.x2?pt.src+" 1x, "+pt.x2+" 2x":null]];if(pt.png)tries.push([pt.png,null]);
 if(pt.kind==="party"&&pt.calm&&pt.calm!==pt.src)tries.push([pt.calm,null]);
 const key=tries.map(t=>t[0]).join("|");p.dataset.art=pt.sheet;p.dataset.emo=pt.mood;if(p.dataset.tries===key)return;p.dataset.tries=key;let k=0;
 const put=()=>{const t=tries[k];p.setAttribute("srcset",t[1]||t[0]+" 1x");p.setAttribute("src",t[0]);};/* an explicit 1x: Chrome otherwise keeps the 2x density after a fallback */
 p.onerror=()=>{if(p.dataset.tries!==key)return;k++;if(k<tries.length)put();else{p.onerror=null;p.removeAttribute("srcset");p.removeAttribute("src");}};put();}
function show(){const ln=cur.L[cur.i],pf=q(".s6pf"),p=q(".s6p");box.dataset.line=cur.i;box.dataset.who=ln.w;box.dataset.emo=ln.e;
 const paintedCamp=false; /* vc18: camp dialogue also shows approved standing cutouts. */
 /* t3335u phase 4: the portrait comes from portraits-data.js (mood fallback table, owner slot K1-K4, tall box at the art's ratio, top anchored, WebP then PNG, 2x) */
 /* t3213u: the portrait comes only from the line's hidden tag: speaker role code ln.w (resolved to the party member who fills that role) + mood ln.e */
 const PT=window.SA_PORTRAITS,pt=PT&&!paintedCamp&&(/^[HQSA]$/.test(ln.w)||/^K[1-4]$/.test(ln.w))?PT.portrait(ln.w,ln.art,ln.race,ln.e):null;
 if(PT){pf.className="s6pf"+(pt?"":ln.w==="D"?" dad":" none");if(pt){const h=PT.boxHeight(pt);pf.dataset.kind=pt.kind;pf.style.height=h+"px";box.style.setProperty("--pfh",h+"px");setPortrait(p,pt,ln);}
  else{delete pf.dataset.kind;pf.style.height="";box.style.removeProperty("--pfh");p.removeAttribute("src");p.removeAttribute("srcset");delete p.dataset.tries;p.dataset.art="";p.dataset.emo="";}}
 else{pf.className="s6pf"+(ln.w==="D"?" dad":" none");p.removeAttribute("src");p.removeAttribute("srcset");p.dataset.art="";p.dataset.emo="";}/* portraits-data.js missing: no portrait, never the old art */
 pf.classList.remove("flash");void pf.offsetWidth;pf.classList.add("flash");
 q(".s6name").textContent=ln.name;q(".s6name").style.visibility=ln.name?"visible":"hidden";q(".s6more").classList.remove("on");
 const tx=q(".s6t");tx.textContent="";tx.classList.toggle("note",ln.w==="N");cur.typing=true;let k=0,lastTick=Date.now();const me=cur;
 const step=()=>{if(cur!==me)return;const now=Date.now();if(k===0)k=1;else if(speed<=0)k=ln.t.length;else k=Math.min(ln.t.length,k+Math.max(1,Math.floor((now-lastTick)/speed)));lastTick=now;tx.textContent=ln.t.slice(0,k);if(k<ln.t.length)me.tm=setTimeout(step,speed);else{me.typing=false;q(".s6more").classList.add("on");}};step();if(window.DialogueVN)window.DialogueVN.show(box,cur);}
function tap(e){e.preventDefault();e.stopPropagation();if(!cur||cur.typing||cur.ending)return;if(cur.wallReveal&&e.isPrimary===false)return;if(e.target&&e.target.closest&&e.target.closest(".s6btns button"))return;adv();}
function close(){if(box){clearWallReveal();box.className="s6d";box.dataset.scene="";if(window.DialogueVN)window.DialogueVN.clear(box);}document.documentElement.classList.remove("s6open");}
window.addEventListener("keydown",e=>{if(!cur)return;e.preventDefault();e.stopImmediatePropagation();if((e.key==="Enter"||e.key===" ")&&!cur.typing&&!cur.ending){if(cur.wallReveal&&e.repeat)return;adv();}},true);
function btns(list){const b=q(".s6btns");b.innerHTML="";q(".s6more").classList.remove("on");list.forEach(([t,fn,id,off])=>{const x=el("button","ink s4b small",t);x.dataset.s6b=id;x.disabled=!!off;x.addEventListener("pointerdown",e=>{e.preventDefault();e.stopPropagation();fn();});b.appendChild(x);});}
function finish(){const sc=cur;cur=null;if(queue.length)nextScene();else{close();if(S.onStoryDone)S.onStoryDone();}if(sc&&sc.opt.done)sc.opt.done();if(sc&&sc.wallExtraDone){const cb=sc.wallExtraDone;sc.wallExtraDone=null;cb();}}
function skipOpening(){if(!cur||cur.kind!=="opening")return false;if(cur.tm)clearTimeout(cur.tm);finish();return true;}
// Local scripted scenes: Dialogue Lead's checked intro / reveal-and-endings sheets.
// Sequential pairs only; the locked STORY data and all picker pools remain untouched.
const REWRITE=window.PACKAGE_STORY.rewrite;
function pair(key,tags){const rows=REWRITE[key]||[],out=[];for(const n of [...new Set(rows.map(r=>r.n))]){const choices=rows.filter(r=>r.n===n);const hit=choices.find(r=>r.tag&&(tags||[]).includes(r.tag))||choices.find(r=>!r.tag)||choices[0];out.push(hit.line);}return out;}
const INTRO_LINES=pair("intro");
// t2191u approved first-picture naming; motive only after both pictures.
function picnicLines(){
  const s=st(), first=!s.walls[84]; // called BEFORE H.wall records the current find
  const Q=!!who("Q"), Sch=!!who("S"), A=!!who("A");
  let out=[];
  if(Q){
    if(!first && !Sch) out=pair("R1", ["bedside-already-found AND Sorrel missing"]);
    else out=pair("R1", ["picnic-first; also bedside-already-found if R2 will play"]);
  } else if(Sch) out=pair("R1-alt", first?["picnic-first"]:["bedside-already-found"]);
  else if(A) out=pair("R1-alt2", first?["picnic-first"]:["bedside-already-found"]);
  else out=[pair("R1")[0], pair("R1")[2]];
  if(Q&&Sch) out=out.concat(pair("R2", first?["picnic-first"]:["bedside-already-found"]));
  if(A&&(Q||Sch)) out=out.concat(pair("R3"));
  return out;
}
function bedsideLines(){
  if(st().revealed) return []; // picnic already found; this is bedside-first only
  let out=who("Q")?pair("B1"):who("S")?pair("B1-alt"):who("A")?pair("B1-alt2"):[pair("B1")[0],pair("B1")[2]];
  if(who("Q")&&who("S")) out=out.concat(pair("B2"));
  if(who("A")&&(who("Q")||who("S"))) out=out.concat(pair("B3"));
  return out;
}
function endingLines(k){const s=st(),Q=!!who("Q"),Sch=!!who("S"),A=!!who("A"),w=s.walls,K=LETTER_KEYS;let out=[];
 if(k==="low"){if(Q&&Sch){out=pair("D2");if(A)out=out.concat(pair("D3"));}else if(Q&&A)out=pair("D2-alt");else if(Sch&&A)out=pair("D2-alt2");else if(Q)out=[pair("D2")[0]];else if(Sch)out=[pair("D2-alt2")[0]];else if(A)out=[pair("D2-alt")[1]];}
 else if(k==="mid"){if(Q)out=out.concat(pair("C1",s.revealed?["father already named from zone5-08 OR zone5-09"]:[]));if(Sch)out=out.concat(pair("C2",w[K.wizard]?["wizard found"]:w[K.council]?["council found"]:["default"]));if(A){if(!Q&&!Sch)out.push(["H","calm","We're alive. It's still bleeding."]);out=out.concat(pair(brunnVer()==="save"?"C3a":"C3b"));}}
 else{const f=pair("F1",s.wifeMotive?["save-his-wife unlocked: BOTH zone5-08 AND zone5-09 found, either order"]:[]);out=Q?f:[f[0]];if(Sch)out=out.concat(pair("F2",[w[K.wizard]?(w[K.council]?"council and wizard both found":"wizard found, council not found"):"council found, wizard not found"]));if(A&&brunnVer()==="save")out=out.concat(pair("F3"));}return out;}
// ---------- scenes ----------
const tavBg=t=>S.rpg.s5.tavernBg(t);
function wallArt(id){return "art6/"+ROOM_ART[id][1]+".webp";}
function showArtOnly(id){queue.push({kind:"wall",L:[],opt:{wall:wallArt(id),visualOnly:true}});if(!cur)nextScene();}
function seenFirst(pool,s){if(!Array.isArray(pool)||!pool.length||!s)return null;
 let elig=pool.filter(sc=>sceneEligible(sc,s,false));
 if(!elig.length)elig=pool.filter(sc=>sceneEligible(sc,s,true));
 if(!elig.length)return null;
 let unseen=elig.filter(sc=>!s.seen[sc.id]);
 if(!unseen.length){elig.forEach(sc=>{delete s.seen[sc.id];});unseen=elig.filter(sc=>sc.id!==s.lastScene);if(!unseen.length)unseen=elig;}
 let best=-1;unseen.forEach(sc=>{const n=sceneCompCount(sc);if(n>best)best=n;});
 const pick=unseen.find(sc=>sceneCompCount(sc)===best)||unseen[0];
 if(pick)s.lastScene=pick.id;
 return pick;}
const H={};
H.plan=()=>{const s=st();return s?s.plan:null;};
H.created=()=>{const s=st();if(!s)return;s.seen.opening=1;play("opening",INTRO_LINES,{bg:null});};
H.joined=(c,t)=>{const s=st();if(!s)return;if(t===3&&!s.brunnJoin)s.brunnJoin=G.brunnAtJoin(s.walls,ROOM_ART);if(t===3)syncBranchFlags(s);s.seen["join"+t]=1;play("join",D.join[t]||[],{bg:tavBg(t)});};
H.tavern=t=>{const s=st(),l=live();if(!s)return;const vk=t+":"+l.steps;if(s.visit===vk)return;s.visit=vk;s.shopN=0;
 const sc=seenFirst(D.tavern[t]||[],s);if(sc){s.seen[sc.id]=1;play("tavern",withMem(sc.lines),{bg:tavBg(t)});}};
H.shop=()=>{const s=st();if(!s||!s.visit)return;s.shopN=(s.shopN|0)+1;if(s.shopN%3)return;const sc=seenFirst(D.stay[dark()?"dark":"fun"],s);
 if(sc){s.seen[sc.id]=1;play("stay",sc.lines,{bg:tavBg(+s.visit.split(":")[0])});}};
H.camp=k=>{const s=st();if(!s)return;const sc=seenFirst(D.camp[dark()?"dark":"fun"],s);if(sc){s.seen[sc.id]=1;play("camp",withMem(sc.lines),{bg:S.rpg.s5.campBg(sc)});}};
function partyCodes(){return ["Q","S","A"].filter(c=>who(c)).join("");}
H.wall=id=>{const s=st(),r=M.rooms[id];if(!s||!r||!WALLS.includes(r))return;if(!s.wallHeard||typeof s.wallHeard!=="object")s.wallHeard={};
 const pc=partyCodes(),first=!s.walls[id];if(!first&&s.wallHeard[id]==null){s.wallHeard[id]=pc;return;} // old save: assume heard with current party
 if(!first&&![...pc].some(c=>!s.wallHeard[id].includes(c)))return;
 const pi=pieceFor(id);if(pi<0)return;const added=window.PackageRooms?window.PackageRooms.lines(id,pc,s,ROOM_ART,who,brunnVer):[];let lines=id===LETTER_KEYS.picnic?(first?picnicLines():[]):id===84?(first?bedsideLines():[]):PIECES[pi].slice();
 if(!window.PackageRooms&&r.z!==3&&who("S")&&pi<DAD_FROM)lines.push(["S","calm",r.z<3?"(Sorrel sulks and scribbles notes.) Hm. Not my zone.":"(Sorrel is lost in study and doesn't hear anyone for a while.)"]);
 s.walls[id]=1;s.wallHeard[id]=[...new Set(s.wallHeard[id]||"")].concat([...pc]).filter((c,i,a)=>a.indexOf(c)===i).join("");if(!Array.isArray(s.order))s.order=[];if(first)s.order.push(id);s.lastPiece=pi;
 Object.assign(s,G.naming(s.walls,ROOM_ART));syncBranchFlags(s);
 if(G.namingHeld(id,ROOM_ART)){showArtOnly(id);return;}
 play("wall",pi>=DAD_FROM?lines:withMem(lines),{wall:wallArt(id)});if(window.PackageDialogue&&S.rpg.s6.packageDialogue)S.rpg.s6.packageDialogue.pool("wall-art",{zone:r.z,id},{wall:wallArt(id)});if(added.length)play("art-room",added,{wall:wallArt(id)});};
H.step=()=>{const s=st();if(!s||s.seen.boss)return;const p=S.state();if(Math.abs(p.x-M.centre[0])+Math.abs(p.y-M.centre[1])>2)return;s.seen.boss=1;bossNote();};
// Centre lock: type 1 (t2768u Lights Out, was levers) at the boss tier (t2766u). It is not an 86th room.
const FINAL_LOCK=window.PUZ.make(1,5,713507,window.PUZ.BOSS_TIER);let lockState=window.PUZ.clone(FINAL_LOCK.s);
// Boss door locks 2 and 3 reuse existing Stage 3 types at zone 5 (no new type, no room, no markSolved).
// Fixed seeds: 731117 (sliding tiles) and 731119 (moving blocks); both differ from 713507 and from every room seed (id+1)*9973+17*z.
const FINAL_LOCK2=window.PUZ.make(4,5,731117,window.PUZ.BOSS_TIER),FINAL_LOCK3=window.PUZ.make(3,5,731119,window.PUZ.BOSS_TIER);let lockState2=window.PUZ.clone(FINAL_LOCK2.s),lockState3=window.PUZ.clone(FINAL_LOCK3.s),lockSel3=0;
function bossChoices(){const s=st(),P=window.PUZ;let lock=q(".s7lock");if(lock)lock.remove();
 const box=()=>{lock=el("div","s7lock");lock.style.cssText="margin-top:8px;display:flex;gap:4px;flex-wrap:wrap";q(".s6t").appendChild(lock);return lock;};
 const tap=(b,f)=>b.addEventListener("pointerdown",e=>{e.preventDefault();e.stopPropagation();f();bossChoices();});
 if(!s.finalLock){box();
  lock.appendChild(el("div","","Final lock: Lights Out. Tap a light to flip it and the lights next to it. Turn every light off."));const pz=FINAL_LOCK.pz,n=pz.n,c=50;if(!P.fits(pz,lockState))lockState=P.clone(FINAL_LOCK.s);
  const g=el("div","pgrid plights");g.dataset.s7lock="1";g.style.cssText=`width:${n*c}px;height:${n*c}px;background:#2b1a0e;flex-basis:100%;max-width:${n*c}px`;
  lockState.g.forEach((v,i)=>{const b=el("button","plight"+(v?" on":""),"");b.dataset.s7light=i;b.setAttribute("aria-label","Light "+(i+1)+(v?", on":", off"));b.style.cssText=`left:${i%n*c+3}px;top:${((i/n)|0)*c+3}px;width:${c-6}px;height:${c-6}px`;
   b.addEventListener("pointerdown",e=>{e.preventDefault();e.stopPropagation();lockState=P.apply(pz,lockState,i);if(P.solved(pz,lockState))s.finalLock=true;bossChoices();});g.appendChild(b);});lock.appendChild(g);}
 else if(!s.finalLock2){box();const pz=FINAL_LOCK2.pz,n=pz.n,c=52;
  lock.appendChild(el("div","","Second lock: sliding tiles. Slide the tiles into order, 1 first, gap last."));
  const g=el("div","pgrid");g.dataset.s7lock="2";g.style.cssText=`width:${n*c}px;height:${n*c}px;background:#8f6db555;flex-basis:100%;max-width:${n*c}px`;
  lockState2.a.forEach((v,p)=>{if(!v)return;const b=el("button","ptile",String(v));b.dataset.s7tile=p;b.style.cssText=`left:${p%n*c+2}px;top:${((p/n)|0)*c+2}px;width:${c-4}px;height:${c-4}px;font-size:${Math.round(c*.42)}px`;
   tap(b,()=>{lockState2=P.apply(pz,lockState2,p);if(P.solved(pz,lockState2))s.finalLock2=true;});g.appendChild(b);});lock.appendChild(g);}
 else if(!s.finalLock3){box();const pz=FINAL_LOCK3.pz,n=pz.n,c=48,W=n*c;
  lock.appendChild(el("div","","Third lock: moving blocks. Slide the blocks so the gold block leaves on the right."));
  const g=el("div","pgrid pblocks");g.dataset.s7lock="3";g.style.cssText=`width:${W}px;height:${W}px;background-size:${c}px ${c}px;background-color:#8f6db533`;
  pz.blk.forEach((bk,i)=>{const[x,y]=lockState3.q[i];const b=el("button","pblk"+(i===0?" key":"")+(lockSel3===i?" sel":""),"");b.dataset.s7blk=i;b.setAttribute("aria-label","Block "+i);
   b.style.cssText=`left:${x*c+1}px;top:${y*c+1}px;width:${(bk.h?bk.len*c:c)-2}px;height:${(bk.h?c:bk.len*c)-2}px`;tap(b,()=>{lockSel3=i;});g.appendChild(b);});
  const ex=el("div","pexit");ex.style.cssText=`left:${W}px;top:${pz.r*c}px;height:${c}px;width:${Math.round(c*.3)}px`;g.appendChild(ex);lock.appendChild(g);
  const vert=!pz.blk[lockSel3].h;[[-1,vert?"▲":"◀","Move back"],[1,vert?"▼":"▶","Move on"]].forEach(([d,lab,al])=>{const b=el("button","ink s4b small",lab);b.dataset.s7dir=d;b.setAttribute("aria-label",al);b.style.cssText="min-height:44px;min-width:60px";
   tap(b,()=>{lockState3=P.apply(pz,lockState3,[lockSel3,d]);if(P.solved(pz,lockState3))s.finalLock3=true;});lock.appendChild(b);});}
 btns([["‹ Open the door",()=>{if(!(s.finalLock&&s.finalLock2&&s.finalLock3))return;finish();S.rpg.startBoss();},"open",!(s.finalLock&&s.finalLock2&&s.finalLock3)],["Not yet",()=>finish(),"later"]]);}
// ---------- letter (Note before you enter) companion reactions: /workspace/dialogue-team/pool-letter.md rows 1-13, main Line text ----------
const LETTER_POOL={
 warning:{N:"This is a warning. That thing guarding the crystal will not stand down.",
  Q:"That's a lot to read right before we walk in. I'm still going if you are.",
  S:"Treat this as instruction. Something is leaking, and the guard has a single command.",
  A:{died:"It doesn't know why it stands there. My team died to that. To an order."}},
 half:{N:"Someone tried to stop what broke. This is how little it helped.",
  Q:"I'm glad we read it, and I hate what it asks.",
  S:"This is a record of a failed sealing. The writer remained after the others fled, then made a guardian when the work would not close.",
  A:{save:"What's leaking still has to be stopped. We end this.",died:"My team walked into that order. That's what took them."}},
 apology:{N:"This was meant for you. He is telling you what he left in that room.",
  Q:"That's your dad. He tried, and it still cost him. I'm right here, okay?",
  S:"The later pieces and this note are the same account. Your father stayed when the others ran, and this is what that choice left behind.",
  A:{save:"Your father built that golem. We're ending what he left. That's not on you."}}};
// key rooms by ROOM_ART file name
const artRoom=n=>+Object.keys(ROOM_ART).find(k=>ROOM_ART[k][1]===n);
const LETTER_KEYS={crack:artRoom("zone3-05-crystal-cracked-smoke"),z4:Object.keys(ROOM_ART).filter(k=>/^zone4-0[1-7]-/.test(ROOM_ART[k][1])).map(Number),
 picnic:artRoom("zone5-08-picnic-farthest"),wizard:artRoom("zone5-07-shop-glowing-stones"),council:artRoom("zone5-05-figure-before-council")};
function letterReading(){const s=st();return s?G.reading(s.walls,ROOM_ART):"warning";}
function brunnJoinVersion(){const s=st();return s?G.brunnAtJoin(s.walls,ROOM_ART):"died";}
function brunnVer(){const s=st();if(!s)return "died";if(s.brunnJoin)return s.brunnJoin;const version=brunnJoinVersion();if(who("A")){s.brunnJoin=version;syncBranchFlags(s);}return version;}
function letterLines(){const r=letterReading(),P=LETTER_POOL[r],out=[];const v=r==="warning"?"died":r==="apology"?"save":brunnVer();
 const qm=r==="warning"?"scared":r==="apology"?"sad":"thinking",sm="thinking",am=r==="apology"?"sad":"angry";
 if(who("Q"))out.push(["Q",qm,P.Q]);if(who("S"))out.push(["S",sm,P.S]);if(who("A")&&P.A[v])out.push(["A",am,P.A[v]]);
 return out.length?out:[["N","calm",P.N]];}
function bossNote(){const s=st();if(!s)return;if(!s.finalLock&&window.PUZ.solved(FINAL_LOCK.pz,lockState))lockState=window.PUZ.clone(FINAL_LOCK.s);if(!s.finalLock2&&window.PUZ.solved(FINAL_LOCK2.pz,lockState2))lockState2=window.PUZ.clone(FINAL_LOCK2.s);if(!s.finalLock3&&window.PUZ.solved(FINAL_LOCK3.pz,lockState3)){lockState3=window.PUZ.clone(FINAL_LOCK3.s);lockSel3=0;}play("boss",letterLines(),{wall:"art6/letter-note-before-you-enter.webp",end:bossChoices});}
function showEnding(){const s=st();if(!s)return;const k=endingFor(),E=D.ending[k];s.ending=k;
 const title=()=>{const t=q(".s6t");t.classList.remove("note");t.innerHTML="";t.appendChild(el("div","s6title","Ending: "+E.title));
  t.appendChild(el("div","s6cnt","Puzzles solved: "+(S.rooms().solved.length)+" / "+TOTAL_P+"  ·  Wall art found: "+Object.keys(s.walls).length+" / "+TOTAL_W));
  q(".s6name").style.visibility="hidden";q(".s6pf").className="s6pf none";box.dataset.ending=k;
  box.dataset.endScreen="review";if(window.DialogueVN)window.DialogueVN.clear(box);btns([["Continue",credits,"continue"]]);};
 // t2393u: the end-game review comes first; Continue opens the credits on their own screen, which keeps Back to the maze
 const credits=()=>{const t=q(".s6t");t.classList.remove("note");t.innerHTML="";box.dataset.endScreen="credits";
  if(window.SOTA_ENDING_CREDITS)window.SOTA_ENDING_CREDITS(box);btns([["Back to the maze",()=>finish(),"back"]]);};
 const lines=endingLines(k);
 if(lines.length)play("ending",lines,{end:title});
 // A solo death has no speech. play([]) calls done, not end; open a title-only scene without a dummy line.
 else play("ending",[],{done:()=>{build();clearWallReveal();cur={kind:"ending",L:[],opt:{end:title},i:-1,typing:false,ending:true};
  box.className="s6d on";box.dataset.scene="ending";box.dataset.line="";box.dataset.who="";box.dataset.emo="";
  q(".s6bg").style.backgroundImage="none";q(".s6wall").removeAttribute("src");q(".s6wall").style.display="none";
  document.documentElement.classList.add("s6open");if(window.DialogueVN)window.DialogueVN.show(box,cur);title();}});}
// The note is one-shot; the centre door stays usable after "Not yet".
const door=el("button","ink s4b small","‹ Centre door");door.id="s7door";door.style.cssText="display:none;position:fixed;top:64px;left:12px;z-index:12";document.body.appendChild(door);
door.addEventListener("click",()=>{const s=st();if(!s||S.storyOpen()||S.uiOpen()||S.puzzleOpen()||S.mapOpen())return;if(s.golemDefeated)showEnding();else bossNote();});
setInterval(()=>{const l=live(),p=S.state();door.style.display=l&&Math.abs(p.x-M.centre[0])+Math.abs(p.y-M.centre[1])<=2&&!S.storyOpen()&&!S.uiOpen()&&!S.puzzleOpen()&&!S.mapOpen()?"block":"none";},250);
// ---------- fights: one short line at the start and one at the end, nothing in between ----------
let fightNo=0;
function fightLine(phase,how){const l=live();if(!l)return;const st0=document.querySelector(".s4stage");if(!st0)return;let fl=document.getElementById("s6fl");if(fl)fl.remove();
 const tone=dark()?"dark":"fun",cs=["Q","S","A"].filter(c=>who(c)&&who(c).hp>0);let code=null,text=null;
 if(phase==="end"&&how==="ran"){code=cs[0]||"H";text=D.fight.ran;}else if(phase==="end"&&how!=="win")return;
 else{if(!cs.length)return;code=cs[(fightNo+(phase==="end"?1:0))%cs.length];const pool=D.fight[phase][code][tone];text=pool[fightNo%pool.length];}
 const m=who(code);fl=el("div","s6fl");fl.id="s6fl";fl.dataset.phase=phase;fl.dataset.who=code;const im=el("img","s6flp");const fpt=window.SA_PORTRAITS&&window.SA_PORTRAITS.portrait(code,SHEET[m.race]||"knight",m.race,phase==="start"?(code==="A"?"angry":"happy"):"happy");if(fpt){im.src=fpt.src;im.onerror=()=>{im.onerror=null;if(fpt.calm)im.src=fpt.calm;};}im.alt="";
 fl.appendChild(im);fl.appendChild(el("span","s6fln",(window.CompanionDisplay?(window.CompanionDisplay.speakerLabel||window.CompanionDisplay.displayName)(m,live()):m.name)+": "));fl.appendChild(el("span","s6flt",fill(text)));st0.appendChild(fl);
 if(phase==="start"){const bot=document.getElementById("fbot");const hide=()=>{if(fl.dataset.phase==="start")fl.remove();};if(bot)bot.addEventListener("pointerdown",hide,{once:true});setTimeout(hide,3200);}}
H.bossWon=()=>{const s=st();if(s)s.golemDefeated=true;showEnding();};
H.fightStart=()=>{fightNo++;fightLine("start");};
H.fightEnd=how=>{fightLine("end",how);};
window.S6H=H;
S.storyOpen=()=>!!cur;
S.rpg.s6={finishTreeChoice,talkPresent,seenFirst,sceneEligible,sceneCompCount,sceneZoneOk,play,finish,fill,skipOpening,letterReading,letterLines,brunnVer,brunnJoinVersion,LETTER_KEYS,st,who,explored,endingFor,memUnlocked,WALL_ART_ROOMS,PIECES:()=>PIECES.length,DAD_FROM,pieceFor,roomArt:()=>JSON.parse(JSON.stringify(ROOM_ART)),artRooms:()=>WALLS.map(r=>r.id),TOTAL_P,TOTAL_W,MEM_STEP,showEnding,bossNote,open:()=>!!cur,line:()=>cur?{i:cur.i,typing:cur.typing,kind:cur.kind,who:cur.L[cur.i]&&cur.L[cur.i].w}:null,
 finalLock:()=>({pz:window.PUZ.clone(FINAL_LOCK.pz),s:window.PUZ.clone(lockState)}),finalLock2:()=>({pz:window.PUZ.clone(FINAL_LOCK2.pz),s:window.PUZ.clone(lockState2)}),finalLock3:()=>({pz:window.PUZ.clone(FINAL_LOCK3.pz),s:window.PUZ.clone(lockState3),sel:lockSel3}),setSpeed:v=>{speed=v;},queue:()=>queue.length,H,pair,picnicLines,bedsideLines,endingLines};
// styles (portrait only, small name tab)
const css=document.createElement("style");css.textContent=`
.s6d{display:none;position:fixed;inset:0;z-index:45;background:radial-gradient(ellipse at 50% 30%,#241838,#08050e 75%);color:#efe0b8;font:16px Georgia,serif;user-select:none;touch-action:none}
.s6d.on{display:block}
.s6d.camp-scene .s6bg{height:100%;opacity:1;mask-image:none;-webkit-mask-image:none}
.s6d.camp-scene .s6pf{display:none}
.s6bg{position:absolute;left:0;right:0;top:0;height:42vh;background-size:cover;background-position:center;-webkit-mask-image:linear-gradient(#000 60%,transparent);mask-image:linear-gradient(#000 60%,transparent);opacity:.95}
.s6wall{display:none;position:absolute;left:50%;top:calc(12px + env(safe-area-inset-top));transform:translateX(-50%);max-width:88vw;max-height:calc(100vh - 236px - var(--pfh,124px));border:2px solid #6f58b8;border-radius:6px;box-shadow:0 0 24px rgba(0,0,0,.8)}
.s6box{position:absolute;left:10px;right:10px;bottom:calc(14px + env(safe-area-inset-bottom))}
.s6pf{width:124px;height:124px;border:2px solid #b89cff;border-radius:10px;overflow:hidden;background:#140c22;box-shadow:0 4px 14px rgba(0,0,0,.7)}
.s6pf img{width:100%;height:100%;display:block;object-fit:contain;object-position:50% 100%}
.s6pf.none{visibility:hidden;height:0;border:0}
.s6pf.dad img{display:none}.s6pf.dad{background:radial-gradient(circle at 50% 38%,#3a3048 0 17%,transparent 18%),radial-gradient(ellipse at 50% 100%,#3a3048 0 45%,transparent 46%),linear-gradient(#1c1428,#0c0812)}
.s6pf.flash{animation:s6f .28s ease-out}@keyframes s6f{0%{filter:brightness(1.9);transform:scale(1.05)}100%{filter:none;transform:none}}
.s6name{display:inline-block;margin-top:6px;padding:3px 10px;font:600 14px Georgia,serif;background:#2a1a48;border:1px solid #8f74e0;border-bottom:0;border-radius:8px 8px 0 0}
.s6t{min-height:100px;padding:12px 14px 20px;background:rgba(20,10,40,.95);border:1px solid #8f74e0;border-radius:0 10px 10px 10px;line-height:1.38;font-size:16px}
.s6t.note{font-style:italic;color:#d8cbb0}
.s6more{position:absolute;right:14px;bottom:6px;font-size:12px;opacity:0}.s6more.on{opacity:.9;animation:s6b 1s infinite}@keyframes s6b{50%{opacity:.3}}
.s6btns{display:flex;gap:8px;justify-content:flex-end;margin-top:8px}.s6btns:empty{display:none}
.s6d .vn-wall-full{position:absolute;inset:0;z-index:1;box-sizing:border-box;padding:env(safe-area-inset-top,0px) 0 calc(58px + env(safe-area-inset-bottom,0px));background:radial-gradient(ellipse at 50% 40%,#39332d 0%,#24201d 55%,#121110 100%);pointer-events:none;animation:s6wallIn .32s ease both}
.s6d .vn-wall-full img{display:block;width:100%;height:100%;max-width:none;max-height:none;object-fit:contain;object-position:center;border:0;border-radius:0;box-shadow:none;background:none}
html body #s6d.vn-wall-reveal{background:#171513!important;pointer-events:auto!important}
html body #s6d.vn-wall-reveal>.vn-stage,html body #s6d.vn-wall-reveal>.s6box,html body #s6d.vn-wall-reveal>.da-stage,html body #s6d.vn-wall-reveal>.ia-stage{opacity:0!important;visibility:hidden!important;pointer-events:none!important;transition:opacity .32s ease,visibility 0s linear .32s!important}
.s6d .vn-wall-hint{position:absolute;z-index:10;left:50%;bottom:calc(16px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);padding:6px 14px;border:1px solid rgba(216,183,117,.28);border-radius:999px;background:rgba(12,10,9,.62);color:#f1dfb8;font:400 13px/1.3 Georgia,serif;white-space:nowrap;pointer-events:none;animation:s6wallIn .32s ease both}
@keyframes s6wallIn{from{opacity:0}to{opacity:1}}
@media(prefers-reduced-motion:reduce){.s6d .vn-wall-full,.s6d .vn-wall-hint{animation:none}html body #s6d.vn-wall-reveal>.vn-stage,html body #s6d.vn-wall-reveal>.s6box{transition:none!important}}
.s6title{font:700 18px Georgia,serif;color:#ffe3a0;margin-bottom:6px}.s6cnt{font-size:14px;margin-top:4px}.s6cnt.dim{opacity:.7}
.s6fl{position:absolute;left:8px;right:8px;top:38%;display:flex;align-items:center;gap:8px;padding:6px 10px;background:rgba(20,10,40,.9);border:1px solid #8f74e0;border-radius:10px;font:14px Georgia,serif;color:#efe0b8;z-index:3;pointer-events:none}
.s6flp{width:36px;height:48px;border-radius:6px;object-fit:contain;object-position:50% 100%;flex:none;background:#140c22}.s6fln{font-weight:600;flex:none}
`;document.head.appendChild(css);
})();
