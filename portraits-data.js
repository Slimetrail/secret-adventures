/* DATA: dialogue portraits and moods (t3335u phase 4 / t3345u / Phone Tech G3). No story text. No code paths beyond the lookup in story.js.
   MOODS: the 9 mood tags a talk line may carry. MOOD_FALLBACK: the ONE fallback table. A mood whose art is missing for a speaker walks this
   table (tired -> sad -> calm), and anything unknown ends at calm. When a new sheet has a mood, that mood simply stops falling back for it.
   PARTY: per speaker code (H hero, Q Mira, S Sorrel, A Brunn), optional per race ("H.human"). null = the existing square race art in art6/.
   OWNERS: tavern owners K1 Brannoc, K2 Wynn, K3 Sylvaine, K4 Miso (waist crop). Until their sheets land they use the existing owner art
   (art6/shop/owner-N.webp, one picture for every mood).
   A sheet entry: {base, moods:[...] (files base-<mood>.webp) or one:true (base.webp for every mood), ratio:[w,h], png:true (base-<mood>.png
   if the WebP fails), x2:true (base-<mood>@2x.webp for 2x screens)}.
   DROP-IN for a new sheet (no code): put the files under art-portraits/<name>/ and set its entry here, for example
     Q:{base:"art-portraits/mira/mira",moods:["calm","happy","laugh","thinking","sad","scared","shock","angry","tired"],ratio:[1,2],png:true,x2:true}
   then add the exact file names to sw.js SHELL and bump portraits-data.js?v= in index.html and sw.js.
   Mira's new sheet is NOT cleared yet (Eve reviews first), so every entry below still points at existing art. Dad stays as he is. */
(function(root){"use strict";
const MOODS=["calm","happy","laugh","thinking","sad","scared","shock","angry","tired"];
const MOOD_FALLBACK={laugh:"happy",thinking:"calm",sad:"calm",scared:"shock",tired:"sad"};
const LEGACY={dir:"art6/",moods:["calm","happy","shock","angry"],ratio:[1,1]}; // existing 240x240 race sheets: knight, elf, dwarf, cat
const PARTY={H:null,Q:null,S:null,A:null};
const OWNERS={
 K1:{name:"Brannoc",base:"art6/shop/owner-1",one:true,ratio:[528,516]},
 K2:{name:"Wynn",base:"art6/shop/owner-2",one:true,ratio:[528,516]},
 K3:{name:"Sylvaine",base:"art6/shop/owner-3",one:true,ratio:[528,516]},
 K4:{name:"Miso",base:"art6/shop/owner-4",one:true,ratio:[528,516]}};
// box heights by kind once real sheets land (same width): party 1:2, owners 3:5
const BOX={width:124,party:[1,2],owner:[3,5]};
// mood -> the first mood this sheet has, walking MOOD_FALLBACK; unknown -> calm; calm missing -> the sheet's first mood
function moodFor(mood,has){const ok=m=>typeof has==="function"?has(m):Array.isArray(has)?has.includes(m):true;let m=MOODS.includes(mood)?mood:"calm";const seen={};
 while(!ok(m)&&!seen[m]){seen[m]=1;m=MOOD_FALLBACK[m]||"calm";}if(ok(m))return m;return Array.isArray(has)&&has.length?has[0]:"calm";}
function chain(mood){const out=[];let m=MOODS.includes(mood)?mood:"calm";while(m&&!out.includes(m)){out.push(m);m=m==="calm"?null:(MOOD_FALLBACK[m]||"calm");}return out;}
// portrait for one dialogue line: code (H/Q/S/A/K1-K4), race sheet name (knight/elf/dwarf/cat) and race (human/elf/dwarf/cat)
function portrait(code,sheet,race,mood,tbl){tbl=tbl||API;const owner=/^K[1-4]$/.test(code);const e=owner?tbl.OWNERS[code]:(tbl.PARTY[code+"."+race]||tbl.PARTY[code]||null);
 if(e&&e.base){const m=e.one?moodFor(mood,()=>true):moodFor(mood,e.moods||[]),stem=e.one?e.base:e.base+"-"+m;
  return {src:stem+".webp",x2:e.x2?stem+"@2x.webp":null,png:e.png?stem+".png":null,ratio:e.ratio||(owner?BOX.owner:BOX.party),kind:owner?"owner":"party",mood:m,sheet:e.base};}
 if(owner||!sheet)return null;const m=moodFor(mood,LEGACY.moods);return {src:LEGACY.dir+sheet+"-"+m+".webp",x2:null,png:null,ratio:LEGACY.ratio,kind:"legacy",mood:m,sheet};}
function boxHeight(p,w){w=w||BOX.width;const r=p&&p.ratio||[1,1];return Math.round(w*r[1]/r[0]);}
const API={v:1,MOODS,MOOD_FALLBACK,LEGACY,PARTY,OWNERS,BOX,moodFor,chain,portrait,boxHeight};
root.SA_PORTRAITS=API;if(typeof module!=="undefined"&&module.exports)module.exports=API;
})(typeof window!=="undefined"?window:globalThis);
