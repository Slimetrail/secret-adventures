/* Secret of the Adventure - SlimeTrail portrait studio intro -> SA portrait intro -> intro.js title menu
   (WO-INTROS-T3103U-WIRE, t5383u / M-717469; gapless dual-video playlist; playback-start safety timer M-606082).
   ZERO tap gate: auto-plays on launch and hands off directly to SOTA_INTRO_BOOT (intro.js showTitle).
   Local files only (video/, art-intro/brand/), no network hosts, no ads.
   WO-SA-INTRO-EARLY-SPLASH: loaded as the first <body> script right after #isplash, so the studio clip starts while the game scripts load behind it.
   Boot hold works in any order: window.SOTA_INTRO_BOOT is trapped with a setter (intro.js defines it later), party.js's call is held until the
   splash fade, and the fade itself waits on the clip's last frame until the real showTitle exists and has been requested. showTitle runs once. */
(function(){"use strict";
var started=false,sp=document.getElementById("isplash");
if(!sp){ // #isplash not parsed yet (e.g. script placed in <head>): wait for it with a MutationObserver; no game-script dependency
 var moSp=new MutationObserver(function(){var el=document.getElementById("isplash");if(el){moSp.disconnect();startSplash(el);}});
 moSp.observe(document.documentElement,{childList:true,subtree:true});
 document.addEventListener("DOMContentLoaded",function(){moSp.disconnect();var el=document.getElementById("isplash");if(el)startSplash(el);},{once:true});
 return;}
startSplash(sp);
function startSplash(sp){"use strict";
if(started)return;started=true;
var cfg=window.SLIME_SPLASH_CONFIG||{};
function num(v,d){v=+v;return isFinite(v)&&v>0?v:d;}
function url(u,dflt){if(u===undefined||u===null||u==="")u=dflt;if(!u||typeof u!=="string")return null;return /^(blob:|data:|https?:|\/|\.\/|video\/|art-intro\/)/.test(u)?u:"./video/"+u;}
var DEF_STUDIO="./video/slimetrail-intro-portrait-from-landscape.mp4";
var DEF_TITLE="./video/secret-adventures-intro-portrait.mp4";
function playlist(){
 var out=[],i;
 if("videos" in cfg){
  if(!Array.isArray(cfg.videos))return [];
  for(i=0;i<cfg.videos.length;i++){var u=url(cfg.videos[i],null);if(u)out.push(u);}
  return out;
 }
 if("videoSrc" in cfg){
  var first=cfg.videoSrc;
  if(first===false||first===null||first==="")return [];
  var f=url(first,null);if(f)out.push(f);
  if(out.length&&cfg.nextVideoSrc){var n=cfg.nextVideoSrc;
   if(typeof n==="string")n=[n];
   if(Array.isArray(n))for(i=0;i<n.length;i++){var v=url(n[i],null);if(v)out.push(v);}}
  return out;
 }
 return [DEF_STUDIO,DEF_TITLE];
}
var CLIPS=playlist();
var img=sp.querySelector("img"),snd=sp.querySelector("audio");
var MEDIA={videos:CLIPS.slice(),videoSrc:CLIPS[0]||null,
 imageSrc:url(cfg.imageSrc,(img&&img.getAttribute("src"))||"art-intro/brand/logo3-neon-chosen-v1.jpg"),
 soundSrc:url(cfg.soundSrc,(snd&&snd.getAttribute("src"))||"art-intro/brand/logo-sound-3-neon-glow.mp3")};
if(img&&cfg.imageSrc)img.src=MEDIA.imageSrc;
if(snd&&cfg.soundSrc)snd.src=MEDIA.soundSrc;
var HOLD_MS=num(cfg.durationMs,2000),FADE_MS=num(cfg.fadeMs,450);
var MAX_VIDEO_MS=num(cfg.maxVideoMs,15000),SAFETY_MS=num(cfg.safetyMs,1500);
var st="init",startedAt=0,fadeAt=0,bootWanted=false,booted=false,waiters=[],holdT=0,safeT=0;
var audioState="pending",mode=CLIPS.length?"video":"image";
var els=[null,null],act=0,ci=0,clipPlayed=false,clipStartAt=0,playedClips=[],fallbackWhy=null,wantMute=false;
// Order-independent boot hold. intro.js later does "window.SOTA_INTRO_BOOT=showTitle"; the setter captures the real
// showTitle. Anything that calls window.SOTA_INTRO_BOOT (party.js on DOMContentLoaded) gets the wrapper, which only records
// the request. The real showTitle runs exactly once, from runBoot(), and only once the splash has started to fade.
var realBoot=(typeof window.SOTA_INTRO_BOOT==="function")?window.SOTA_INTRO_BOOT:null,fadeWanted=false,bootRuns=0,heldAt=0;
function bootWrapper(){bootWanted=true;if(st==="fade"||st==="done")runBoot();else if(fadeWanted)maybeRelease();}
try{Object.defineProperty(window,"SOTA_INTRO_BOOT",{configurable:true,enumerable:true,
 get:function(){return bootWrapper;},
 set:function(fn){if(fn===bootWrapper)return;realBoot=(typeof fn==="function")?fn:null;if(fadeWanted)maybeRelease();}});}
catch(e){window.SOTA_INTRO_BOOT=bootWrapper;}
function runBoot(){if(booted||!bootWanted||!realBoot)return;booted=true;bootRuns++;try{realBoot();}catch(e){setTimeout(function(){throw e;});}}
// S.splash is read by music.js (no game music while the splash is open); window.SOTA is defined later by game.js, so trap it.
var sotaRef=window.SOTA||null,apiRef=null;
function attachApi(){if(sotaRef&&apiRef){try{sotaRef.splash=apiRef;}catch(e){}}}
if(!sotaRef){try{Object.defineProperty(window,"SOTA",{configurable:true,enumerable:true,
 get:function(){return sotaRef;},
 set:function(v){sotaRef=v;attachApi();}});}catch(e){}}
// Fade gate: if the clips end before intro.js/party.js are ready, keep the last frame up until showTitle exists and was requested.
function bootReady(){return !!(realBoot&&bootWanted);}
function requestFade(){if(st!=="show")return;if(!bootReady()){if(!fadeWanted){fadeWanted=true;heldAt=performance.now();}return;}fadeWanted=false;fade();}
function maybeRelease(){if(fadeWanted&&st==="show"&&bootReady()){fadeWanted=false;fade();}}
function mkVideo(){
 var v=document.createElement("video");v.setAttribute("playsinline","");v.setAttribute("webkit-playsinline","");
 v.preload="auto";v.controls=false;v.disablePictureInPicture=true;v.muted=false;v.className="isplash-clip";
 try{v.style.cssText="position:absolute;object-fit:contain;object-position:center;display:block;pointer-events:none;margin:0;padding:0;border:0;max-width:none;max-height:none;background:#000;"+
  "left:0;right:0;top:0;bottom:0;width:100%;height:100%;opacity:0;z-index:1;";}catch(e){}
 return v;}
function bindClip(v){
 v.onloadedmetadata=function(){if(v===els[act])armSafety();};
 v.onplaying=function(){if(v===els[act])began(v);};
 v.ontimeupdate=function(){if(v===els[act]&&!clipPlayed&&v.currentTime>0)began(v);};
 v.onended=function(){if(v===els[act])clipDone("ended");};
 v.onerror=function(){if(v===els[act])clipFail("error");};
}
function began(v){if(clipPlayed||st!=="show")return;clipPlayed=true;
 playedClips.push({index:ci,src:CLIPS[ci],at:performance.now(),endedAt:0});
 v.style.opacity="1";v.style.zIndex="2";
 var other=els[1-act];
 if(other&&other!==v&&ci>0){
  other.style.opacity="0";other.style.zIndex="1";
  if(ci+1<CLIPS.length){try{other.pause();other.src=CLIPS[ci+1];other.load();}catch(e){}}
 }
 armSafety();}
function blocked(err){audioState=(err&&err.name==="NotAllowedError")?"blocked":"failed";}
function playSound(){if(!snd)return;try{snd.currentTime=0;var p=snd.play();
  if(p&&p.then)p.then(function(){audioState="playing";},blocked);else audioState="playing";}catch(e){blocked(e);}}
function playVideo(v){if(!v||st!=="show"||v!==els[act]||mode!=="video")return;
 try{v.muted=wantMute;var p=v.play();
  if(p&&p.then)p.then(function(){audioState=v.muted?"muted":"playing";},function(err){
   if(st!=="show"||v!==els[act])return;
   if(err&&err.name==="AbortError"){setTimeout(function(){if(st==="show"&&v===els[act]&&v.paused)mutedRetry(v);},300);return;}
   blocked(err);mutedRetry(v);});
  else audioState="playing";
 }catch(e){blocked(e);mutedRetry(v);}}
function mutedRetry(v){if(!v||st!=="show"||v!==els[act])return;
 wantMute=true;
 try{v.muted=true;var q=v.play();if(q&&q.then)q.then(function(){audioState="muted";},function(){clipFail("muted-play-failed");});}
 catch(e){clipFail("muted-play-threw");}}
function clipFail(why){if(mode!=="video"||st!=="show")return;
 if(playedClips.length===0){videoFallback(why);return;}
 var v=els[act];try{v.pause();}catch(e){}
 clipDone("skip:"+why);}
function videoFallback(why){if(mode!=="video")return;
 mode="image";fallbackWhy=why;sp.dataset.mode="image";sp.dataset.fallback=why;clearTimeout(safeT);
 for(var k=0;k<2;k++){if(els[k]){try{els[k].pause();}catch(e){}els[k].style.display="none";}}
 if(img)img.style.visibility="";
 if(st==="show"){playSound();clearTimeout(holdT);holdT=setTimeout(requestFade,HOLD_MS);}}
function clipDone(why){if(st!=="show"||mode!=="video")return;
 clearTimeout(safeT);
 var now=performance.now();
 if(playedClips.length&&playedClips[playedClips.length-1].index===ci&&!playedClips[playedClips.length-1].endedAt){
  playedClips[playedClips.length-1].endedAt=now;
 }
 var cur=els[act],nxt=ci+1;
 if(nxt>=CLIPS.length){requestFade();return;}
 ci=nxt;act=1-act;clipPlayed=false;clipStartAt=now;
 var v=els[act];
 cur.onloadedmetadata=null;cur.onplaying=null;cur.ontimeupdate=null;cur.onended=null;cur.onerror=null;
 v.onloadedmetadata=null;v.onplaying=null;v.ontimeupdate=null;v.onended=null;v.onerror=null;
 bindClip(v);
 if(!v.getAttribute("src")||v.src!==new URL(CLIPS[ci],location.href).href){v.src=CLIPS[ci];}
 try{v.currentTime=0;}catch(e){}
 playVideo(v);
 armSafety();
}
function armSafety(){clearTimeout(safeT);if(st!=="show")return;
 var ms,v=els[act];
 if(mode==="video"&&v){
  if(clipPlayed){var rem=(isFinite(v.duration)&&v.duration>0)?(v.duration-v.currentTime)*1000:MAX_VIDEO_MS;ms=Math.max(0,Math.min(rem,MAX_VIDEO_MS))+SAFETY_MS;
   safeT=setTimeout(function(){clipDone("safety");},ms);return;}
  ms=Math.max(250,MAX_VIDEO_MS-(performance.now()-clipStartAt));
  safeT=setTimeout(function(){clipFail("preplay-timeout");},ms);return;
 }
 ms=Math.max(0,HOLD_MS-(performance.now()-startedAt))+SAFETY_MS;
 safeT=setTimeout(function(){requestFade();},ms);}
function go(){if(st!=="init")return;st="show";startedAt=clipStartAt=performance.now();sp.classList.add("shown");
 if(mode==="video")playVideo(els[0]);else{playSound();holdT=setTimeout(requestFade,HOLD_MS);}
 armSafety();}
function fade(){if(st!=="show")return;st="fade";fadeAt=performance.now();clearTimeout(holdT);clearTimeout(safeT);
 if(playedClips.length&&!playedClips[playedClips.length-1].endedAt)playedClips[playedClips.length-1].endedAt=fadeAt;
 sp.classList.add("out");runBoot();
 var w=waiters;waiters=[];for(var i=0;i<w.length;i++){try{w[i]();}catch(e){setTimeout(function(){throw e;});}}
 try{dispatchEvent(new Event("slimesplash:done"));}catch(e){}
 setTimeout(end,FADE_MS);}
function end(){st="done";sp.hidden=true;document.documentElement.classList.remove("isplash-open");
 try{for(var k=0;k<2;k++)if(els[k])els[k].pause();if(snd)snd.pause();}catch(e){}}
// Build video elements inside #isplash and auto-start with zero tap gate
sp.dataset.mode=mode;
var tapEl=sp.querySelector(".isplash-tap");if(tapEl)tapEl.remove();
if(mode==="video"){
 for(var k=0;k<2;k++){els[k]=mkVideo();sp.appendChild(els[k]);}
 els[0].src=CLIPS[0];els[0].autoplay=true;
 if(CLIPS.length>1){els[1].src=CLIPS[1];try{els[1].load();}catch(e){}}
 bindClip(els[0]);
 if(img)img.style.visibility="hidden";
}
// Optional silent skip on tap or Enter/Space/Escape (never required)
var eat=function(e){e.preventDefault();e.stopPropagation();};
sp.addEventListener("pointerup",function(e){eat(e);requestFade();});
sp.addEventListener("click",function(e){eat(e);requestFade();});
sp.addEventListener("contextmenu",function(e){e.preventDefault();});
addEventListener("keydown",function(e){if(st==="done"||st==="fade")return;e.preventDefault();e.stopImmediatePropagation();if(e.key==="Enter"||e.key===" "||e.key==="Escape")requestFade();},true);
document.documentElement.classList.add("isplash-open");
var api={open:function(){return st!=="done";},state:function(){return st;},startedAt:function(){return startedAt;},tappedAt:function(){return startedAt;},fadedAt:function(){return fadeAt;},
 audio:function(){return snd||els[act];},audioState:function(){return audioState;},mode:function(){return mode;},media:MEDIA,playlist:function(){return CLIPS.slice();},
 clipIndex:function(){return ci;},playedClips:function(){return playedClips.slice();},fallback:function(){return fallbackWhy;},
 HOLD_MS:HOLD_MS,FADE_MS:FADE_MS,autoplay:true,skip:function(){requestFade();},
 whenDone:function(fn){if(st==="fade"||st==="done")fn();else waiters.push(fn);}};
api.bootRuns=function(){return bootRuns;};api.heldAt=function(){return heldAt;};api.bootReady=bootReady;api.fadeWanted=function(){return fadeWanted;};
apiRef=api;attachApi();
if(!window.SlimeSplash)window.SlimeSplash=api;
go();
}
})();
