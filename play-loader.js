/* Secret of the Adventure - Async ordered play-only bundle loader (WO-SA-VC5-LAST-FRAME-HOLD).
   Loads the 37 gameplay/story/dialogue/journal/talk scripts in exact original execution order
   without blocking HTML parsing, DOMContentLoaded, or #ititle readiness. */
(function(){"use strict";
const SCRIPTS=[
 "portraits-data.js?v=2",
 "dialogue-tree-data.js?v=2",
 "story-data.js?v=16",
 "package-story-data.js?v=2",
 "package-pools-data.js?v=2",
 "package-rooms.js?v=5",
 "story-gates.js?v=2",
 "story.js?v=29",
 "dialogue-variants.js?v=1",
 "variety.js?v=3",
 "dialogue-art-data.js?v=1",
 "dialogue-art.js?v=4",
 "batch1-talks.js?v=6",
 "batch2-talks.js?v=2",
 "batch3-talks.js?v=1",
 "batch4-talks.js?v=2",
 "batch5-talks.js?v=1",
 "batch6-talks.js?v=1",
 "batch7-talks.js?v=1",
 "batch8-talks.js?v=1",
 "batch9-talks.js?v=1",
 "batch10-talks.js?v=1",
 "batch11-talks.js?v=1",
 "batch12-talks.js?v=1",
 "batch13-talks.js?v=1",
 "batch14-talks.js?v=1",
 "package-dialogue.js?v=8",
 "t2103u-text.js?v=3",
 "story-journal-hold.js?v=2",
 "dialogue-view.js?v=4",
 "story-journal-split.js?v=2",
 "story-journal-pages.js?v=1",
 "story-journal-generator.js?v=1",
 "story-journal-install.js?v=1",
 "zone4-banter.js?v=3",
 "t3338u-talks-artdisc-z1z2.js?v=1",
 "t3338u-talks-fight-talks-z1z2.js?v=1",
 "t3338u-talks-hurtcamp-solo-z1.js?v=1",
 "t3338u-talks-meal-talks-z1z2.js?v=1",
 "t3338u-talks-meal-talks-z1z2-b2.js?v=1",
 "t3338u-talks-meal-talks-z3z5.js?v=1",
 "t3338u-talks-shop-talks-z1z2.js?v=1",
 "t3338u-talks-shop-talks-z3z5.js?v=1",
 "t3338u-talks-solo-camp-talks-z1.js?v=1",
 "t3338u-talks-storyart-path.js?v=1",
 "t3338u-talks-storyart-z1z2.js?v=1",
 "t3338u-talks-tavern-talks-z1z2.js?v=1",
 "t3338u-talks-camp-tone.js?v=1",
 "t3338u-talks-thin-cells.js?v=1",
 "talk-picker.js?v=6",
 "dialogue-tree.js?v=2"
];
let resolveReady=null,started=false,timer=0;
const ready=new Promise(r=>{resolveReady=r;});
ready.done=false;ready.loaded=0;ready.total=SCRIPTS.length;ready.failed=[];ready.startedAt=0;ready.finishedAt=0;
window.SOTA_PLAY_SCRIPTS=SCRIPTS.slice();
window.SOTA_PLAY_READY=ready;

function finish(){
 if(ready.done)return;
 ready.done=true;
 ready.finishedAt=performance.now();
 try{if(window.SOTA&&window.SOTA.intro&&window.SOTA.intro.syncPlayBundles)window.SOTA.intro.syncPlayBundles();}catch(e){setTimeout(()=>{throw e;});}
 resolveReady(true);
}

function start(){
 if(started)return;
 started=true;
 clearTimeout(timer);timer=0;
 ready.startedAt=performance.now();
 const host=document.body||document.head||document.documentElement;
 let remaining=SCRIPTS.length;
 if(!remaining){finish();return;}
 for(let i=0;i<SCRIPTS.length;i++){
  const src=SCRIPTS[i];
  const el=document.createElement("script");
  el.src=src;
  el.async=false; // parallel download, exact ordered execution
  const onDone=ok=>{
   if(ok)ready.loaded++;else ready.failed.push(src);
   remaining--;
   if(remaining===0)finish();
  };
  el.onload=()=>onDone(true);
  el.onerror=()=>onDone(false);
  host.appendChild(el);
 }
}

window.SOTA_PLAY_NOW=start;
const schedule=()=>{if(!started)timer=setTimeout(start,150);};
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",schedule,{once:true});
else schedule();
})();
