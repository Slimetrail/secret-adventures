/* Offline worker registration (same safe pattern as Dino Colossus: fixed sw.js name, updateViaCache none, re-check on open). */
(function(){if(!("serviceWorker"in navigator)||location.protocol==="file:")return;const sw=navigator.serviceWorker,b=document.getElementById("updb");const had=!!sw.controller;
 let regRef=null;
 sw.register("sw.js",{updateViaCache:"none"}).then(reg=>{regRef=reg;const chk=()=>{if(reg&&reg.update)reg.update().catch(()=>{});};/* t2437u QA: a blocked/odd register() can resolve without a registration */document.addEventListener("visibilitychange",()=>{if(!document.hidden)chk();});setInterval(chk,300000);}).catch(()=>{});
 sw.addEventListener("controllerchange",()=>{if(!had)return;let p=null;try{p=localStorage.getItem("sota.party");}catch(e){}if(!p){location.reload();return;}b.style.display="block";});b.addEventListener("click",()=>location.reload());
 /* v114 Option 2: resumable "Download All for Offline" UI + idle next-zone/hero prefetch */
 const off={cached:0,total:420,percent:0,downloading:false,paused:false,done:false,error:null,loaded:false};
 function targetSw(){return sw.controller||(regRef&&regRef.active)||null;}
 function postSw(msg){const t=targetSw();if(t){try{t.postMessage(msg);return true;}catch(_){}}return false;}
 function offLabel(){
  if(off.done)return "Offline Ready (100%)";
  if(off.downloading)return "Downloading offline: "+off.cached+"/"+off.total+" ("+off.percent+"%) — tap to pause";
  if(off.error)return "Offline paused ("+off.cached+"/"+off.total+") — retry online";
  if(off.loaded&&off.cached>0&&off.cached<off.total)return "Resume Offline Pack ("+off.cached+"/"+off.total+" · "+off.percent+"%)";
  return "Download All for Offline";
 }
 function paintOff(){
  const txt=offLabel();
  document.querySelectorAll(".ioff").forEach(btn=>{
   btn.textContent=txt;
   btn.dataset.state=off.done?"done":off.downloading?"downloading":off.paused?"paused":"idle";
   btn.setAttribute("aria-busy",off.downloading?"true":"false");
  });
 }
 function applyStatus(d){
  if(!d)return;
  if(typeof d.cached==="number")off.cached=d.cached;
  if(typeof d.total==="number")off.total=d.total;
  if(typeof d.percent==="number")off.percent=d.percent;
  off.downloading=!!d.downloading;
  off.paused=!!d.paused;
  off.done=!!d.done;
  off.error=d.error||null;
  off.loaded=true;
  paintOff();
 }
 function queryStatus(){
  if(postSw({type:"GET_OFFLINE_STATUS"}))return;
  if(sw.ready)sw.ready.then(r=>{regRef=r;postSw({type:"GET_OFFLINE_STATUS"});}).catch(()=>{});
 }
 function toggleDownload(){
  if(off.done){queryStatus();return;}
  if(off.downloading){postSw({type:"CANCEL_DOWNLOAD_ALL"});return;}
  if(!navigator.onLine){off.error="offline";paintOff();return;}
  off.error=null;
  if(!postSw({type:"DOWNLOAD_ALL_OFFLINE"})){
   if(sw.ready)sw.ready.then(r=>{regRef=r;postSw({type:"DOWNLOAD_ALL_OFFLINE"});}).catch(()=>{});
  }
 }
 function attachTo(box){
  if(!box||box.querySelector(".ioff"))return;
  const btn=document.createElement("button");
  btn.type="button";
  btn.className="ink s4b small ioff";
  btn.dataset.offlineBtn="1";
  btn.textContent=offLabel();
  const stop=e=>{e.stopPropagation();};
  btn.addEventListener("pointerdown",stop);
  btn.addEventListener("pointerup",stop);
  btn.addEventListener("click",e=>{e.preventDefault();e.stopPropagation();toggleDownload();});
  const hint=box.querySelector(".ihint");
  if(hint)box.insertBefore(btn,hint);else box.appendChild(btn);
  paintOff();
 }
 function scanControls(){document.querySelectorAll(".iapp").forEach(attachTo);}
 sw.addEventListener("message",e=>{const d=e.data;if(d&&(d.type==="OFFLINE_STATUS"||d.type==="OFFLINE_PROGRESS"))applyStatus(d);});
 sw.addEventListener("controllerchange",queryStatus);
 if(typeof MutationObserver==="function"){
  const mo=new MutationObserver(scanControls);
  mo.observe(document.documentElement,{childList:true,subtree:true});
 }
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",scanControls,{once:true});else scanControls();
 queryStatus();
 /* Idle next-zone + hero-intro prefetch */
 const prefetchedZones=new Set(),prefetchedHeroes=new Set();
 function idlePrefetch(){
  if(!navigator.onLine||off.downloading||off.done||!targetSw())return;
  try{
   const S=window.SOTA;
   if(!prefetchedZones.has(1)){prefetchedZones.add(1);postSw({type:"PREFETCH_ZONE",zone:1});}
   const z=S&&S.state?Math.max(1,Math.min(5,+S.state().zone||1)):1;
   const nextZ=z+1;
   if(nextZ<=5&&!prefetchedZones.has(nextZ)){prefetchedZones.add(nextZ);postSw({type:"PREFETCH_ZONE",zone:nextZ});}
   const live=S&&S.rpg&&S.rpg.live?S.rpg.live():null;
   const h=live&&live.party&&live.party[0]||null;
   if(h&&h.race){
    const key=h.race+"-"+(h.cls||h.class||"");
    if(!prefetchedHeroes.has(key)){prefetchedHeroes.add(key);postSw({type:"PREFETCH_HERO",race:h.race,cls:h.cls||h.class||""});}
   }
  }catch(_){}
 }
 const scheduleIdle=fn=>{if(typeof requestIdleCallback==="function")requestIdleCallback(fn,{timeout:3000});else setTimeout(fn,1500);};
 setTimeout(()=>{scheduleIdle(idlePrefetch);setInterval(()=>scheduleIdle(idlePrefetch),8000);},2500);
 window.SOTA_OFFLINE={status:()=>Object.assign({},off),refresh:queryStatus,start:toggleDownload,cancel:()=>postSw({type:"CANCEL_DOWNLOAD_ALL"})};
})();
/* portrait only: ask the phone to stay upright where allowed (installed/fullscreen); the CSS notice covers the rest */
(function(){const L=()=>{try{const o=screen.orientation;if(o&&o.lock){window.__sotaLock="tried";o.lock("portrait").then(()=>{window.__sotaLock="ok";}).catch(()=>{});}}catch(e){}};L();document.addEventListener("pointerdown",L,{once:true});})();
