/* t2076u compositor. No story wrappers: the existing sequential selector supplies
   a backdrop marker through story's normal options. Observe its current line. */
(function(root){"use strict";
const lines=typeof module!=="undefined"&&module.exports?require("./dialogue-art-data.js"):root.DialogueArtData;
const talks={};lines.forEach(l=>(talks[l.talkId]||(talks[l.talkId]=[])).push(l));
function frame(id,index,text){const l=talks[id]&&talks[id][index];return l&&(text===undefined||l.lineText===text)?l:null;}
function sceneOptions(t,opt){const art=talks[t.id];if(!art||t.lines.length!==art.length||!t.lines.every((l,i)=>l[2]===art[i].lineText))return opt;
 return Object.assign({},opt,{bg:"art-dialogue/"+art[0].backdrop});}
const api={frame,sceneOptions};
if(typeof module!=="undefined"&&module.exports){module.exports=api;return;}
const style=document.createElement("style");style.textContent=`
.da-stage{position:absolute;inset:0;overflow:hidden;pointer-events:none;isolation:isolate;background:#100c17 center/cover no-repeat}
.da-stage:after{content:"";position:absolute;inset:0;background:linear-gradient(transparent 55%,rgba(8,5,14,.5))}
.da-person{position:absolute;bottom:0;height:92%;aspect-ratio:3 / 4;filter:drop-shadow(0 5px 8px #100b18);z-index:1}
.da-person.left{left:0}.da-person.right{right:0}
.da-person img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;object-position:50% 100%;pointer-events:none}
.da-active .s6pf,html.da-sample .s6pf{display:none!important}
.da-active .s6bg,.da-active .s6wall{visibility:hidden!important}
.da-active .s6box{z-index:3;left:23%;right:23%;bottom:7%;}
.da-active .s6t{font-size:clamp(16px,2.2vw,22px);min-height:4.2em;box-shadow:0 5px 25px #000b}
#dv.da-active #dvbox{z-index:3;width:50%;max-width:700px;bottom:6%;box-sizing:border-box}
#dv.da-active #dvsp{display:none}
@media(orientation:portrait){
 .da-person{height:min(65vh,95vw);bottom:25%;}.da-person.left{left:-4%}.da-person.right{right:-4%}
 #s6d.da-active .da-person{height:min(72vh,110vw);bottom:15%}
 .da-active .s6box{left:5%;right:5%;bottom:5%}
 #dv.da-active #dvbox{width:90%;bottom:4%;padding:12px}
 #dv.da-active #dvl{font-size:18px;min-height:4.2em}
}
@media(max-height:480px) and (orientation:landscape){
 .da-active .s6box{left:24%;right:24%;bottom:4%}.da-active .s6t{font-size:16px;min-height:3em;padding:8px 10px 16px}
 #dv.da-active #dvbox{width:52%;bottom:3%;padding:8px 12px}
 #dv.da-active #dvt{display:none}#dv.da-active #dvl{font-size:16px;min-height:3em}#dv.da-active #dvctl{margin-top:6px}#dv.da-active #dvctl button{min-height:34px;font-size:15px}
}`;document.head.appendChild(style);
function approved(code,mood){const PT=root.SA_PORTRAITS;return code&&PT&&PT.portrait?PT.portrait(code,null,null,mood):null;}
function clear(host){if(host.classList.contains("da-active"))host.classList.remove("da-active");const stage=host.querySelector(".da-stage");if(stage)stage.remove();if(host.id==="dv")document.documentElement.classList.remove("da-sample");}
const COMP_CODE={mira:"Q",sorrel:"S",brunn:"A"};
function codeOf(x){if(!x)return null;x=String(x);if(/^[QSA]$/.test(x))return x;return COMP_CODE[x.toLowerCase()]||null;}
function partyWho(){try{const S=root.SOTA,rpg=S&&S.rpg;if(!rpg||!rpg.live||!rpg.live()||!rpg.s6||!rpg.s6.who)return null;return rpg.s6.who;}catch(e){return null;}}
function presentSides(host,l){const who=partyWho(),keep=name=>{const c=codeOf(name);return !c||!who||!!who(c);};
 const out=[];["left","right"].forEach(side=>{if(l[side]&&keep(l[side]))out.push([side,l[side]]);});
 const spk=l.speaker||host&&host.dataset&&host.dataset.who,sc=codeOf(spk);
 if(sc&&keep(sc)&&!out.some(x=>codeOf(x[1])===sc)){const name=Object.keys(l.portraits||{}).find(n=>codeOf(n)===sc);
  if(name&&l.crops&&l.crops[name]){const free=["left","right"].find(sd=>!out.some(x=>x[0]===sd));if(free)out.push([free,name]);}}
 return out;}
function render(host,id,index,text){const l=frame(id,index,text);if(!l){clear(host);return false;}
 let stage=host.querySelector(".da-stage");if(!stage){stage=document.createElement("div");stage.className="da-stage";stage.setAttribute("aria-hidden","true");host.prepend(stage);}
 if(!host.classList.contains("da-active"))host.classList.add("da-active");if(host.id==="dv")document.documentElement.classList.add("da-sample");
 // t2269u: draw only people the live party has; a present speaking companion must appear.
 const sides=presentSides(host,l),key=id+":"+index+":"+sides.map(x=>x.join("=")).join(",")+":"+(host&&host.dataset?(host.dataset.who||"")+"/"+(host.dataset.emo||""):"");if(stage.dataset.frame===key)return true;
 stage.dataset.frame=key;stage.style.backgroundImage='url("art-dialogue/'+l.backdrop+'")';stage.replaceChildren();
 // WO-SA-DIALOGUE-ART-REPLACE-ALL + t3213u: approved single 3:4 portraits, whole figure (no crop), side by side over the same backdrop.
 // The speaking character shows the mood from the current line's hidden tag; the listener shows calm.
 const spk=host&&host.dataset?host.dataset.who:null,emo=host&&host.dataset?host.dataset.emo:null;
 sides.forEach(([side,name])=>{const code=codeOf(name),pt=approved(code,code&&code===spk?emo:"calm");if(!pt)return;
  const person=document.createElement("div");person.className="da-person "+side;person.dataset.character=name;person.dataset.emo=pt.mood;
  const img=document.createElement("img");img.alt="";img.src=pt.src;img.onerror=()=>{img.onerror=null;if(pt.calm&&img.getAttribute("src")!==pt.calm)img.src=pt.calm;};person.appendChild(img);stage.appendChild(person);
 });
 // Decode the next line's pair ahead of the next advance; all stay local/offline.
 const next=frame(id,index+1);if(next){const im=new Image();im.src="art-dialogue/"+next.backdrop;}return true;}
function sync(){const host=document.getElementById("s6d");if(!host)return;
 const bg=host.querySelector(".s6bg"),match=bg&&bg.style.backgroundImage.match(/art-dialogue\/([CA][1-6])\/backdrop\.webp/);
 if(host.classList.contains("on")&&match&&/^(camp|after-fight)$/.test(host.dataset.scene))render(host,match[1],+host.dataset.line);else clear(host);
}
const observer=new MutationObserver(ms=>{if(ms.some(m=>m.target.id==="s6d"||m.target.classList&&m.target.classList.contains("s6bg")||[...m.addedNodes].some(n=>n.id==="s6d")))sync();});
observer.observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:["class","style","data-line","data-scene","data-emo","data-who"]});
Object.assign(api,{render,clear});root.DialogueArt=api;
})(typeof window!=="undefined"?window:globalThis);

/* t3476u/t3477u: borderless visual-novel dialogue. Approved character files are used unchanged. */
(function(root){"use strict";
if(typeof document==="undefined"||!document.body||typeof root.Image!=="function")return;
const css=document.createElement("style");css.id="vn-dialogue-style";
css.textContent=`
html body #s6d.vn-host{inset:0!important;overflow:hidden;isolation:isolate;background:#17111c!important}
html body #s6d.vn-host>.s6bg,html body #s6d.vn-host:not(.vn-letter)>.s6wall,
html body #s6d.vn-host>.da-stage,html body #s6d.vn-host>.ia-stage,
html body #s6d .s6pf{display:none!important}
html body #s6d .s6pf,html body #s6d .s6p{border:0!important;background:none!important;box-shadow:none!important;animation:none!important}
.vn-bg{position:absolute;inset:0;z-index:0;overflow:hidden;pointer-events:none;background:#17111c}
.vn-bg.vn-landscape{background:
 radial-gradient(ellipse at 50% 48%,rgba(139,88,48,.42),transparent 65%),
 linear-gradient(180deg,#30221c 0%,#211923 48%,#120d1c 100%)}
.vn-bg.vn-landscape::before{content:"";position:absolute;inset:0;opacity:.22;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='80' viewBox='0 0 120 80'%3E%3Cpath d='M0 0H120V40H0ZM0 40H120V80H0ZM30 0V40M90 0V40M0 40V80M60 40V80M120 40V80' fill='none' stroke='%23000' stroke-width='2'/%3E%3Cpath d='M2 2H88M2 42H58M62 42H118' stroke='%23b28b65' stroke-width='1' fill='none'/%3E%3C/svg%3E");pointer-events:none}
.vn-bg.vn-landscape .vn-painting{z-index:1}
.vn-painting{position:absolute;display:block;inset:0;width:100%;height:100%;object-fit:cover;object-position:center top;border:0;border-radius:0;box-shadow:none;max-width:none;max-height:none}
.vn-bg.vn-landscape .vn-painting{top:0;bottom:auto;height:auto;object-fit:contain;object-position:center top;border-bottom:2px solid rgba(190,145,83,.8);box-sizing:content-box;box-shadow:0 5px 16px rgba(0,0,0,.6)}
.vn-stage{position:absolute;inset:0;z-index:2;overflow:hidden;pointer-events:none}
.vn-char{position:absolute;display:block;margin:0;padding:0;border:0;border-radius:0;background:none;box-shadow:none;object-fit:contain;object-position:center bottom;max-width:none;max-height:none;pointer-events:none;transform-origin:50% 100%;transition:transform .18s ease,filter .18s ease;-webkit-user-drag:none}
.vn-char.vn-active{filter:brightness(1) drop-shadow(0 5px 7px rgba(5,2,12,.65));transform:scale(1.03);z-index:3}
.vn-char.vn-listener{filter:brightness(.68) drop-shadow(0 5px 7px rgba(5,2,12,.55));transform:scale(.95);z-index:1}
.vn-char.vn-solo{filter:brightness(1) drop-shadow(0 5px 7px rgba(5,2,12,.65));transform:scale(1);z-index:3}

html body #s6d.vn-host .s6box,html body #t38camp.vn-host .t38camp-box,html body #dv.vn-host #dvbox{
 position:absolute!important;left:12px!important;right:12px!important;bottom:calc(14px + env(safe-area-inset-bottom,0px))!important;top:auto!important;
 z-index:4!important;display:block;width:auto!important;max-width:640px;margin:0 auto;box-sizing:border-box;
 padding:18px 18px 30px!important;border:2px solid #ad83e8!important;border-radius:9px!important;
 background:rgba(16,10,32,.78)!important;-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px);
 box-shadow:0 0 0 1px #c6a15f,0 0 0 3px rgba(27,13,43,.9),0 8px 26px rgba(0,0,0,.55),inset 0 0 24px rgba(119,66,181,.23)!important;
 color:#fff8e8!important;overflow:visible!important;transform:none!important;max-height:none!important}
html body .vn-host .vn-panel::before{content:"";position:absolute;inset:4px;border:1px solid rgba(218,181,112,.55);border-radius:5px;pointer-events:none}
.vn-corner{position:absolute;width:8px;height:8px;background:#d8b775;border:1px solid #5c3b83;transform:rotate(45deg);pointer-events:none;z-index:2;box-shadow:0 0 0 2px rgba(126,83,190,.65)}
.vn-corner.c1{left:-5px;top:-5px}.vn-corner.c2{right:-5px;top:-5px}.vn-corner.c3{left:-5px;bottom:-5px}.vn-corner.c4{right:-5px;bottom:-5px}

html body .vn-host .s6name,html body #t38camp.vn-host .t38camp-name,html body #dv.vn-host #dvwho{
 position:absolute!important;left:18px;top:-30px;z-index:5;display:block;box-sizing:border-box;max-width:calc(100% - 40px);
 min-width:88px;margin:0!important;padding:4px 20px 5px!important;text-align:center;
 font:700 16px/1.2 Georgia,"Times New Roman",serif!important;letter-spacing:.3px;color:#24150e!important;text-shadow:0 1px 0 rgba(255,236,190,.55);
 background:linear-gradient(180deg,#e4c58e 0%,#c49b5e 48%,#a8783e 100%)!important;
 border:1.5px solid #f0d49b!important;border-radius:7px 7px 2px 2px!important;
 box-shadow:0 0 0 1.5px #593b2c,inset 0 0 0 2px rgba(112,70,32,.35),0 3px 7px rgba(0,0,0,.45)!important;
 overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
html body .vn-host .s6name:empty,html body #t38camp.vn-host .t38camp-name:empty{display:none!important}

html body #s6d.vn-host .s6t,html body #t38camp.vn-host .t38camp-t,html body #dv.vn-host #dvl{
 position:relative;display:block;box-sizing:border-box;width:100%;min-height:70px!important;max-height:30vh!important;
 margin:0!important;padding:0!important;border:0!important;border-radius:0!important;background:none!important;box-shadow:none!important;
 color:#fff9ed!important;font:400 17px/1.4 Georgia,"Times New Roman",serif!important;text-shadow:0 1px 2px #08040e,0 0 4px rgba(0,0,0,.7);
 white-space:pre-wrap;overflow-wrap:anywhere;overflow-x:hidden;overflow-y:auto;touch-action:pan-y;overscroll-behavior:contain}
html body #s6d.vn-host .s6t.note{font-style:italic;color:#f0e6d4!important}
html body #s6d.vn-host .s6t.vn-long,html body #t38camp.vn-host .t38camp-t.vn-long{font-size:15px!important;line-height:1.35!important}
html body .vn-host .s6more,html body .vn-host .vn-more{
 position:absolute!important;right:17px;bottom:10px;z-index:3;width:9px;height:9px;margin:0;padding:0;
 font-size:0!important;line-height:0;background:#e8c986;border:0;transform:rotate(45deg);
 box-shadow:0 0 5px rgba(232,201,134,.65);opacity:0;pointer-events:none}
html body .vn-host .s6more.on,html body .vn-host .vn-more.on{opacity:.95;animation:vnPulse 1.25s ease-in-out infinite}
@keyframes vnPulse{0%,100%{opacity:.95;transform:translateY(0) rotate(45deg)}50%{opacity:.4;transform:translateY(3px) rotate(45deg)}}
@media(prefers-reduced-motion:reduce){.vn-char{transition:none}html body .vn-host .s6more.on,html body .vn-host .vn-more.on{animation:none}}

html body #s6d.vn-host .s6btns{position:relative;display:flex;flex-wrap:wrap;gap:7px;justify-content:flex-end;margin:10px 0 0;padding:0;max-height:43vh;overflow-y:auto;touch-action:pan-y}
html body #s6d.vn-host .s6btns:empty{display:none!important}
html body #s6d.vn-host .s6btns.s6tree-btns{flex-direction:column;align-items:stretch}
html body #s6d.vn-host .s6btns button,html body #t38camp.vn-host .t38camp-b,html body #dv.vn-host #dvctl button{
 box-sizing:border-box;min-height:44px;padding:8px 12px!important;border:1px solid #b89a68!important;border-radius:6px!important;
 background:linear-gradient(180deg,rgba(65,39,105,.94),rgba(32,19,57,.94))!important;color:#fff2d2!important;
 font:600 15px/1.25 Georgia,serif!important;white-space:normal;overflow-wrap:anywhere;touch-action:manipulation;-webkit-tap-highlight-color:transparent;
 box-shadow:inset 0 0 0 1px rgba(166,123,221,.3)!important}
html body #s6d.vn-host .s6btns button:active,html body #t38camp.vn-host .t38camp-b:active{background:#68449a!important;border-color:#ffe3a0!important}
html body #s6d.vn-host .s6btns button:disabled{opacity:.5}
html body #s6d.vn-host.s6tree-open .s6t{min-height:48px!important;max-height:22vh!important}
html body #s6d.vn-host:has(.s7lock) .s6t{max-height:65vh!important}
html body #s6d.vn-host:has(.s7lock) .vn-stage,html body #s6d.vn-host[data-end-screen] .vn-stage{display:none!important}
html body #s6d.vn-host[data-end-screen="credits"] .s6box{bottom:calc(var(--bdg,56px) + 24px + env(safe-area-inset-bottom,0px))!important}
html body #s6d.vn-host[data-end-screen="credits"] .s6t{max-height:65vh!important}
html body #s6d.vn-host.vn-letter>.s6wall{
 display:block!important;visibility:visible!important;position:absolute!important;z-index:1!important;
 top:0!important;left:0!important;right:0!important;transform:none!important;width:100%!important;
 height:calc(var(--vn-letter-h,70vh))!important;max-width:none!important;max-height:none!important;
 object-fit:contain!important;object-position:center top!important;border:0!important;border-radius:0!important;box-shadow:none!important;background:none!important}
html body #s6d.vn-host .iskip{z-index:8!important}

html body #t38camp.vn-host{display:block!important;padding:0!important;background:#17111c!important;isolation:isolate;overflow:hidden}
html body #t38camp.vn-host>.t38camp-st{display:none!important}
html body #t38camp.vn-host .t38camp-ch{display:flex;flex-direction:column;gap:7px;margin-top:10px;max-height:43vh;overflow-y:auto;touch-action:pan-y}
html body #t38camp.vn-host .t38camp-ch:empty{display:none}
html body #dv.vn-host.da-active{background:#17111c!important}
html body #dv.vn-host.da-active>.da-stage{display:none!important}
html body #dv.vn-host #dvt,html body #dv.vn-host #dvsp,html body #dv.vn-host #dvc{display:none!important}
html body #dv.vn-host #dvctl{display:flex;gap:8px;justify-content:flex-end;margin-top:10px}

html.s5shop-open body #s6d.vn-host{background:transparent!important}
html.s5shop-open body #s6d.vn-host>.vn-bg{display:none!important}
html.s5shop-open body #s6d.vn-host .s6box{bottom:calc(12px + env(safe-area-inset-bottom,0px))!important;pointer-events:auto}
html.s5shop-open:has(#s4 .s5shop .s5tabs) body #s6d.vn-host .s6box{bottom:calc(var(--s5tabsH,118px) + 8px)!important}
html.s5shop-open.s5shop-sub:not(:has(#s4 .s5shop .s5tabs)) body #s6d.vn-host .s6box{bottom:var(--shopTalkB,40vh)!important;padding:12px 14px 24px!important}
html.s5shop-open.s5shop-sub:not(:has(#s4 .s5shop .s5tabs)) body #s6d.vn-host .s6t{min-height:40px!important;max-height:max(60px,calc(var(--shopTalkH,30vh) - 44px))!important}
html.s6shop-closing body #s6d.vn-host>.vn-stage{visibility:hidden!important}

html body .s6fl{background:rgba(16,10,32,.78)!important;-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px);border:1.5px solid #ad83e8!important;box-shadow:0 0 0 1px #c6a15f,0 5px 16px rgba(0,0,0,.45);color:#fff9ed!important}
html body .s6fl .s6flp{background:none!important;border:0!important;border-radius:0!important;box-shadow:none!important;width:48px;height:64px;filter:drop-shadow(0 3px 4px rgba(0,0,0,.65))}
html body .s6fl .s6fln{color:#efd19a}

@media(min-width:700px){
 html body #s6d.vn-host .s6box,html body #t38camp.vn-host .t38camp-box,html body #dv.vn-host #dvbox{left:max(12px,calc((100% - 640px)/2))!important;right:max(12px,calc((100% - 640px)/2))!important}
}
@media(max-height:500px){
 html body #s6d.vn-host .s6box,html body #t38camp.vn-host .t38camp-box{padding:10px 14px 22px!important}
 html body #s6d.vn-host .s6t,html body #t38camp.vn-host .t38camp-t{min-height:36px!important;max-height:35vh!important;font-size:15px!important}
}
`;
document.head.appendChild(css);

const states=new WeakMap(),hosts=new Set();
const bounds={
 hero:[.025,.108,.975],brunn:[.016,.191,.984],mira:[.12,.104,.885],sorrel:[.053,.086,.896]
};
function make(tag,cls){const e=document.createElement(tag);e.className=cls;return e;}
function cssUrl(v){const m=/url\((?:"([^"]*)"|'([^']*)'|([^)]*))\)/.exec(v||"");return m?(m[1]||m[2]||m[3]||""):"";}
function zoneBg(){let z=1;try{z=root.SOTA.state().zone||1;}catch(e){}return "art6/fight-bg/zone"+Math.max(1,Math.min(5,z))+".webp";}
function panelOf(host){return host.querySelector(host.id==="t38camp"?".t38camp-box":host.id==="dv"?"#dvbox":".s6box");}
function ensure(host){
 let st=states.get(host);if(st)return st;
 const bg=make("div","vn-bg"),painting=make("img","vn-painting"),stage=make("div","vn-stage");
 painting.alt="";bg.setAttribute("aria-hidden","true");stage.setAttribute("aria-hidden","true");
 bg.appendChild(painting);host.prepend(bg,stage);host.classList.add("vn-host");
 st={host,bg,painting,stage,src:"",chars:[],main:null};states.set(host,st);hosts.add(host);
 painting.addEventListener("load",()=>{classify(st);layout(st);});
 painting.addEventListener("error",()=>{
   const fallback=zoneBg();
   if(st.src!==fallback)setBackground(st,fallback);
 });
 if(root.ResizeObserver){st.ro=new ResizeObserver(()=>layout(st));st.ro.observe(host);const p=panelOf(host);if(p){st.ro.observe(p);st.observed=p;}}
 return st;
}
function decorate(st){
 if(!st.host.classList.contains("vn-host"))st.host.classList.add("vn-host");
 const p=panelOf(st.host);if(!p)return;
 if(!p.classList.contains("vn-panel"))p.classList.add("vn-panel");
 if(!p.querySelector(":scope > .vn-corner"))for(let i=1;i<=4;i++){const c=make("span","vn-corner c"+i);c.setAttribute("aria-hidden","true");p.appendChild(c);}
 if(st.ro&&st.observed!==p){if(st.observed)st.ro.unobserve(st.observed);st.ro.observe(p);st.observed=p;}
 return p;
}
function classify(st){
 const im=st.painting;if(!im.naturalWidth||!im.naturalHeight)return;
 const land=im.naturalWidth>im.naturalHeight;
 st.bg.classList.toggle("vn-landscape",land);
 const mode=land?"landscape":"vertical";
 if(st.host.dataset.vnBackground!==mode)st.host.dataset.vnBackground=mode;
}
function setBackground(st,src){
 src=src||zoneBg();
 if(st.src===src)return;
 st.src=src;
 // Known landscape folders avoid a one-frame layout jump before decoding.
 const known=/^(?:\.\/)?(?:art6\/tavern|art-dialogue\/|art6\/shop\/)/.test(src);
 st.bg.classList.toggle("vn-landscape",known);
 st.host.dataset.vnBackground=known?"landscape":"vertical";
 st.painting.src=src;
 st.bg.style.setProperty("--vn-scene",'url("'+src+'")');
 if(st.painting.complete&&st.painting.naturalWidth)classify(st);
}
function mainBackground(st){
 const h=st.host,sc=st.main;if(!sc)return zoneBg();
 const ia=h.classList.contains("ia-active")&&h.querySelector(".ia-stage");
 if(ia){const u=cssUrl(ia.style.backgroundImage);if(u)return u;}
 if(sc.opt.wall&&sc.kind==="boss")return zoneBg();
 if(sc.opt.wall)return sc.opt.wall;
 if(sc.opt.bg)return sc.opt.bg;
 return zoneBg();
}
function resolver(line,calm){
 const PT=root.SA_PORTRAITS,S=root.SOTA;if(!line||!PT)return null;
 const code=line.w||line[0];if(!code||code==="N"||code==="D")return null;
 const party=/^[HQSA]$/.test(code),owner=/^K[1-4]$/.test(code);
 if(!party&&!owner)return null;
 const m=party&&S&&S.rpg&&S.rpg.s6?S.rpg.s6.who(code):null;
 if(party&&!m)return null;
 const mood=calm?"calm":(Array.isArray(line)?line[1]:line.e);
 const sheet=m?({human:"knight",elf:"elf",dwarf:"dwarf",cat:"cat"}[m.race]||"knight"):null;
 const pt=PT.portrait(code,sheet,m?m.race:null,mood);
 if(!pt)return null;
 let src=pt.src;
 if(owner&&root.DialogueVN&&root.DialogueVN.ownerCutouts)src=root.DialogueVN.ownerCutouts[code]||src;
 return {id:pt.sheet||src,code,src,calm:owner?src:(pt.calm||src),ratio:pt.ratio||[3,4],kind:pt.kind};
}
function staging(lines,index){
 if(!lines||!lines[index])return [];
 const current=resolver(lines[index],false);if(!current)return [];
 const distinct=new Set();
 for(const l of lines){const r=resolver(l,true);if(r)distinct.add(r.id);}
 if(distinct.size<2)return [Object.assign({},current,{side:"solo",active:true})];
 let slots=[null,null],previous=null;
 for(let i=0;i<=index;i++){
   const r=resolver(lines[i],false);if(!r)continue;
   const at=slots.findIndex(x=>x&&x.id===r.id);
   if(at>=0)slots[at]=r;
   else if(!slots[0])slots[0]=r;
   else if(!slots[1])slots[1]=r;
   else slots[slots[0].id===previous?1:0]=r;
   if(!slots[1]){
     for(let j=i+1;j<lines.length;j++){const n=resolver(lines[j],true);if(n&&n.id!==slots[0].id){slots[1]=n;break;}}
   }
   previous=r.id;
 }
 return slots.map((r,i)=>{
   if(!r)return null;
   const active=r.id===current.id;
   return Object.assign({},r,{src:active?current.src:r.calm,side:i===0?"left":"right",active});
 }).filter(Boolean);
}
function draw(st,chars){
 const key=JSON.stringify(chars.map(c=>[c.id,c.code,c.src,c.side,c.active]));
 if(st.drawKey===key)return;
 st.drawKey=key;st.chars=chars;
 const old=new Map([...st.stage.children].map(e=>[e.dataset.id,e]));
 const keep=new Set();
 for(const c of chars){
   let im=old.get(c.id);
   if(!im){im=make("img","vn-char");im.alt="";im.draggable=false;im.dataset.id=c.id;st.stage.appendChild(im);}
   keep.add(c.id);
   im.className="vn-char "+(c.side==="solo"?"vn-solo":c.active?"vn-active":"vn-listener");
   im.dataset.side=c.side;im.dataset.who=c.code;im.dataset.kind=c.kind||"party";
   if(im.getAttribute("src")!==c.src){
     im.onerror=()=>{im.onerror=null;if(c.calm&&im.getAttribute("src")!==c.calm)im.src=c.calm;else im.style.visibility="hidden";};
     im.style.visibility="";im.src=c.src;
   }
 }
 for(const [id,im] of old)if(!keep.has(id))im.remove();
}
function layout(st){
 const h=st.host;
 if(!h.isConnected||(h.id==="s6d"&&!h.classList.contains("on")))return;
 if(h.id==="s6d"&&h.classList.contains("vn-wall-reveal"))return;
 const p=panelOf(h);if(!p)return;
 const hr=h.getBoundingClientRect(),pr=p.getBoundingClientRect(),W=hr.width,H=hr.height;
 if(!W||!H||!pr.height)return;
 const lip=pr.top-hr.top;
 if(h.classList.contains("vn-letter")){
   const value=Math.max(80,Math.round(lip-36))+"px";
   if(h.style.getPropertyValue("--vn-letter-h")!==value)h.style.setProperty("--vn-letter-h",value);
 }
 const land=st.bg.classList.contains("vn-landscape");
 const paintingBottom=land?st.painting.getBoundingClientRect().bottom-hr.top:0;
 const shop=document.documentElement.classList.contains("s5shop-open")&&h.id==="s6d";
 const top=land&&!shop?paintingBottom+8:Math.max(12,H*.06);
 const tuck=Math.max(24,Math.min(72,pr.height*.4));
 const bottom=lip+tuck;
 const duo=st.chars.length>1;
 for(const im of st.stage.children){
   const c=st.chars.find(x=>x.id===im.dataset.id);if(!c)continue;
   const ratio=(c.ratio&&c.ratio[0]&&c.ratio[1])?c.ratio[0]/c.ratio[1]:.75;
   const name=(c.id||"").match(/art-portraits\/(hero|brunn|mira|sorrel)\//);
   const ownerBounds={"art6/shop/owner-1":[0.042,0.045,1.0],"art6/shop/owner-2":[0.112,0.002,1.0],"art6/shop/owner-3":[0.044,0.0,1.0],"art6/shop/owner-4":[0.015,0.0,1.0]};
   const b=name?bounds[name[1]]:(ownerBounds[c.id]||[0,0,1]);
   const scale=c.active&&duo?1.03:1;
   let maxH=Math.max(40,(bottom-top)/scale);
   if(!land)maxH=Math.min(maxH,H*(duo?.64:.68));
   // Use a consistent height for both members of a pair.
   let height=Math.min(maxH,duo?Math.max(W*1.13,Math.min(H*.52,560)):Math.max(W*1.35,Math.min(H*.60,700)));
   if(c.kind==="owner")height=Math.min(height,duo?W*.72:W*.90);
   let width=height*ratio;
   const visible=Math.max(.3,b[2]-b[0]);
   const maxVisible=duo?Math.min(W*.70,520):Math.min(W*.96,650);
   if(width*visible>maxVisible){width=maxVisible/visible;height=width/ratio;}
   let left;
   // Let a small outer portion of wide weapons extend past the screen edge,
   // keeping both faces separated, as in a traditional two-character scene.
   const outer=0;
   if(c.side==="left")left=-outer-b[0]*width;
   else if(c.side==="right")left=W+outer-b[2]*width;
   else left=W*.5-(b[0]+b[2])/2*width;
   im.style.width=width.toFixed(2)+"px";
   im.style.height=height.toFixed(2)+"px";
   im.style.left=left.toFixed(2)+"px";
   im.style.top=(bottom-height).toFixed(2)+"px";
 }
}
function fitText(el,text){
 if(!el)return;
 el.classList.toggle("vn-long",String(text||"").length>190);
}
function show(host,sc){
 const st=ensure(host);st.main=sc;decorate(st);
 setBackground(st,mainBackground(st));
 const letter=sc.kind==="boss"&&!!sc.opt.wall;
 host.classList.toggle("vn-letter",letter);
 const hidden=sc.opt.visualOnly||sc.i<0||letter;
 draw(st,hidden?[]:staging(sc.L,sc.i));
 const ln=sc.L[sc.i];fitText(host.querySelector(".s6t"),ln&&ln.t);
 layout(st);
}
function clear(host){
 const st=host&&states.get(host);if(!st)return;
 draw(st,[]);
}
function camp(host,lines,index,bg,choosing){
 const st=ensure(host);decorate(st);st.camp={lines,index,bg};
 setBackground(st,bg||zoneBg());
 draw(st,staging(lines,index));
 const l=lines[index];fitText(host.querySelector(".t38camp-t"),l?host.querySelector(".t38camp-t").textContent:"");
 let more=panelOf(host).querySelector(".vn-more");
 if(!more){more=make("div","vn-more");more.setAttribute("aria-hidden","true");panelOf(host).appendChild(more);}
 more.classList.toggle("on",!choosing);
 layout(st);
}
function sample(host,frame,index,lines){
 const st=ensure(host);decorate(st);
 setBackground(st,"art-dialogue/"+frame.backdrop);
 const map={Mira:"Q",Sorrel:"S",Brunn:"A",Hero:"H"};
 const converted=lines.map(l=>[map[l[0]]||"N","calm",l[1]]);
 draw(st,staging(converted,index));layout(st);
}
function sampleClose(host){
 const st=states.get(host);if(!st)return;
 if(st.ro)st.ro.disconnect();
 st.bg.remove();st.stage.remove();host.classList.remove("vn-host");
 const p=panelOf(host);if(p){p.classList.remove("vn-panel");p.querySelectorAll(".vn-corner").forEach(e=>e.remove());}
 states.delete(host);hosts.delete(host);
}
function sync(){
 for(const h of [...hosts]){
   if(!h.isConnected){const st=states.get(h);if(st&&st.ro)st.ro.disconnect();hosts.delete(h);continue;}
   const st=states.get(h);
   if(h.id==="s6d"&&h.classList.contains("on")&&st.main){
     setBackground(st,mainBackground(st));
     if(h.dataset.endScreen)draw(st,[]);
     const p=decorate(st);
     if(p){
       const choices=p.querySelector(".s6btns");
       const more=p.querySelector(".s6more");
       if(choices&&choices.children.length&&more&&more.classList.contains("on"))more.classList.remove("on");
     }
   }
   layout(st);
 }
}
let pending=false;
function schedule(){if(pending)return;pending=true;root.requestAnimationFrame(()=>{pending=false;sync();});}
new MutationObserver(ms=>{
 if(ms.some(m=>{
   const t=m.target;
   if(t===document.documentElement)return true;
   if(t.id==="s6d"||t.id==="t38camp")return true;
   if(t.closest&&t.closest("#s6d .s6box,#t38camp .t38camp-box"))return true;
   return [...m.addedNodes,...m.removedNodes].some(n=>n.nodeType===1&&(n.id==="s6d"||n.id==="t38camp"||n.classList.contains("ia-stage")));
 }))schedule();
}).observe(document.documentElement,{subtree:true,childList:true,attributes:true,attributeFilter:["class","data-end-screen","style"]});
root.addEventListener("resize",schedule);
root.DialogueVN={show,clear,camp,sample,sampleClose,ownerCutouts:{K1:"art6/shop/owner-1-cutout.webp",K2:"art6/shop/owner-2-cutout.webp",K3:"art6/shop/owner-3-cutout.webp",K4:"art6/shop/owner-4-cutout.webp"}};
})(window);
