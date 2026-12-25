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
