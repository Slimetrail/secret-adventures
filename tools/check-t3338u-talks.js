#!/usr/bin/env node
/* t3338u talk batch validator (Game Builder, t3335u phase 4). Same rules the game uses (talk-picker.js validate).
   Usage: node tools/check-t3338u-talks.js [batch.js ...] [--allow-test] [--json]
   With no files it checks every t3338u-talks-b*.js in the game root. Each file must be a JS wrapper:
     (window.SA_TALKS_T3338U=window.SA_TALKS_T3338U||[]).push({"version":1,"brief":"t3338u","batch":"B01","talks":[...]});
   Checks: batch shape, unique ids (across all files given), slot, mix (hero | mira | mira+sorrel | brunn+mira+sorrel), brunn branch,
   art-room room_id <-> place (story.js ROOM_ART) and zone, rooms 80/84 fixed, tavern place and the 12 tavern pairs, visit, teller speaks,
   fight moment and 1-2 lines, speakers in the mix, the 9 moods only, {H}{Q}{S}{A} tokens, no class or race words, a spoiler word list.
   Warnings (exit 0) are for reading by hand: watch words, lines over 110 characters, the hero speaking with companions, id pattern.
   Exit 1 on any error. Prints no line text except the word that tripped a rule. */
"use strict";
const fs=require("fs"),path=require("path"),vm=require("vm");
const ROOT=path.join(__dirname,"..");
const T=require(path.join(ROOT,"talk-picker.js"));
function roomArt(){const src=fs.readFileSync(path.join(ROOT,"story.js"),"utf8");const m=/const ROOM_ART=(\{[^;]*\});/.exec(src);if(!m)throw new Error("ROOM_ART not found in story.js");return JSON.parse(m[1].replace(/(\d+):/g,'"$1":'));}
function load(file){const ctx={window:{}};ctx.window.window=ctx.window;vm.createContext(ctx);const src=fs.readFileSync(file,"utf8");
 if(!/^\s*(\/\*[\s\S]*?\*\/\s*)?\(window\.SA_TALKS_T3338U=window\.SA_TALKS_T3338U\|\|\[\]\)\.push\(/.test(src))return {error:"not the SA_TALKS_T3338U wrapper"};
 try{vm.runInContext(src,ctx,{filename:file,timeout:2000});}catch(e){return {error:"does not run: "+e.message};}const b=ctx.window.SA_TALKS_T3338U;return Array.isArray(b)?{batches:JSON.parse(JSON.stringify(b))}:{error:"pushed nothing"};}
function main(argv){const args=argv.filter(a=>!a.startsWith("--")),allowTest=argv.includes("--allow-test"),json=argv.includes("--json");
 const files=args.length?args:fs.readdirSync(ROOT).filter(f=>/^t3338u-talks-b\d+\.js$/.test(f)).sort().map(f=>path.join(ROOT,f));
 const rooms=roomArt(),all=[],fileErr=[];for(const f of files){const r=load(f);if(r.error)fileErr.push({file:path.basename(f),why:r.error});else r.batches.forEach(b=>all.push(b));}
 const v=T.validate(all,rooms,{allowTest});const by={};v.talks.forEach(t=>{const k=t.slot+(t.moment?":"+t.moment:"")+" "+t.mix+(t.brunn?":"+t.brunn:"");by[k]=(by[k]||0)+1;});
 const out={files:files.map(f=>path.basename(f)),fileErrors:fileErr,batches:v.batches,talks:v.talks.length,errors:v.errors,warnings:v.warnings,counts:by,ok:!fileErr.length&&!v.errors.length};
 if(json)console.log(JSON.stringify(out,null,1));else{
  console.log("t3338u talks check: "+out.files.length+" file(s), "+v.batches.map(b=>b.batch+" "+b.n+(b.test?" (TEST)":"")+(b.skipped?" skipped, use --allow-test":"")).join(", "));
  fileErr.forEach(e=>console.log("FILE ERROR "+e.file+": "+e.why));v.errors.forEach(e=>console.log("ERROR "+e.batch+" "+(e.id||"")+": "+e.why));
  v.warnings.forEach(e=>console.log("warn  "+e.batch+" "+e.id+": "+e.why));Object.keys(by).sort().forEach(k=>console.log("  "+k+": "+by[k]));
  console.log((out.ok?"PASS":"FAIL")+": "+v.talks.length+" valid talk(s), "+(v.errors.length+fileErr.length)+" error(s), "+v.warnings.length+" warning(s)");}
 return out.ok?0:1;}
if(require.main===module)process.exit(main(process.argv.slice(2)));
module.exports={main,roomArt,load};
