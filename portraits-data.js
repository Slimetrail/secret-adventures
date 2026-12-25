/* DATA: dialogue portraits and moods (t3335u phase 4 / t3345u / WO-SA-DIALOGUE-ART-REPLACE-ALL / t3213u). No story text.
   Every spoken line carries a hidden tag [speaker, mood, text]. The speaker code is the role tag: H = player (party[0]), Q = quirky,
   S = scholar, A = angry. The portrait comes ONLY from that tag.
   SPEAKER_MOODS: the moods each speaker's approved sheet has (the approved pack files exactly):
     H hero: calm, happy, sad, scared, shock, thinking, tired        Q Mira: all 9
     S Sorrel r3: angry, calm, happy, sad, shock, thinking, tired   A Brunn: angry, calm, sad, shock, tired
   MOODS: the union of those sets (the 9 tag words). A mood that is missing, untagged or outside the speaker's own set shows that
   speaker's calm portrait. Nothing walks to another mood (no laugh -> happy, no scared -> shock).
   PARTY: approved sheets under art-portraits/<name>/ (768x1024 lossless WebP, 3:4, framed to just above the knee in the art).
   Hero (t3181s9746): H and every H.<race> key use the approved human-knight hero set, for every race the player can pick.
   OWNERS: tavern owners K1 Brannoc, K2 Wynn, K3 Sylvaine, K4 Miso (waist crop), unchanged existing owner art (art6/shop/owner-N.webp).
   A sheet entry: {base, moods:[...] (files base-<mood>.webp), ratio:[w,h]}. The WebP stem is requested; no PNG and no @2x copies.
   DROP-IN for a new sheet (no code): put the files under art-portraits/<name>/ and set its entry here, for example
     Q:{base:"art-portraits/mira/mira",moods:["calm","happy","laugh","thinking","sad","scared","shock","angry","tired"],ratio:[3,4]}
   then add the exact file names to the sw.js media tiers (and the Android staged list). Version bumps are done once, together.
   The approved sheets are cleared: Mira, Hero and Brunn r1 plus Sorrel r3. */
(function(root){"use strict";
const MOODS=["calm","happy","laugh","thinking","sad","scared","shock","angry","tired"];
const SPEAKER_MOODS={
 H:["calm","happy","sad","scared","shock","thinking","tired"],
 Q:["angry","calm","happy","laugh","sad","scared","shock","thinking","tired"],
 S:["angry","calm","happy","sad","shock","thinking","tired"],
 A:["angry","calm","sad","shock","tired"]};
const MOOD_FALLBACK={}; // t3213u: a missing mood goes straight to that speaker's calm
const LEGACY=null; // the old 240x240 art6/ race sheets are archived and never used for dialogue
const HERO={base:"art-portraits/hero/hero",moods:SPEAKER_MOODS.H,ratio:[3,4]};
const PARTY={H:HERO,"H.human":HERO,"H.elf":HERO,"H.dwarf":HERO,"H.cat":HERO,
 Q:{base:"art-portraits/mira/mira",moods:SPEAKER_MOODS.Q,ratio:[3,4]},
 S:{base:"art-portraits/sorrel/sorrel",moods:SPEAKER_MOODS.S,ratio:[3,4]},
 A:{base:"art-portraits/brunn/brunn",moods:SPEAKER_MOODS.A,ratio:[3,4]}};
const OWNERS={
 K1:{name:"Brannoc",base:"art6/shop/owner-1",one:true,ratio:[528,516]},
 K2:{name:"Wynn",base:"art6/shop/owner-2",one:true,ratio:[528,516]},
 K3:{name:"Sylvaine",base:"art6/shop/owner-3",one:true,ratio:[528,516]},
 K4:{name:"Miso",base:"art6/shop/owner-4",one:true,ratio:[528,516]}};
// box heights by kind (same width): party 3:4 (whole approved image), owners 3:5
const BOX={width:124,party:[3,4],owner:[3,5]};
const ROLE_OF_SHEET={knight:"H",cat:"Q",elf:"S",dwarf:"A"};
// role code for a speaker: H/Q/S/A as tagged; a legacy race sheet name maps to the role that used it
function roleOf(code,sheet){if(SPEAKER_MOODS[code])return code;return ROLE_OF_SHEET[sheet]||null;}
// moods the speaker's sheet has: its entry's moods, else the role's approved set
function moodsOf(code,entry){if(entry&&Array.isArray(entry.moods))return entry.moods;return SPEAKER_MOODS[code]||MOODS;}
// mood -> itself if the sheet has it, else calm (calm missing -> the sheet's first mood)
function moodFor(mood,has){const ok=m=>typeof has==="function"?has(m):Array.isArray(has)?has.includes(m):true;if(typeof mood==="string"&&ok(mood))return mood;if(ok("calm"))return "calm";return Array.isArray(has)&&has.length?has[0]:"calm";}
function chain(mood){return typeof mood==="string"&&MOODS.includes(mood)&&mood!=="calm"?[mood,"calm"]:["calm"];}
// true if the mood tag is valid for this speaker (used by validators)
function validMood(code,mood){const set=SPEAKER_MOODS[code];if(!set)return typeof mood==="string"&&MOODS.includes(mood);return typeof mood==="string"&&set.includes(mood);}
// portrait for one dialogue line: code (H/Q/S/A/K1-K4), race sheet name (kept for callers), race (human/elf/dwarf/cat), mood tag
// t3213u pool rows: a row "mood" is a plain string (named speaker) or, for speaker "Any", an object keyed by speaker code.
// Returns the raw tag for the resolved speaker, or undefined when absent.
function poolMoodTag(row,code){const m=row&&row.mood;if(m==null)return undefined;if(typeof m==="string")return m;if(typeof m==="object"&&!Array.isArray(m))return m[code];return undefined;}
// runtime mood for a pool row: the tag if it is in the resolved speaker's own set, else that speaker's calm
function poolMood(row,code){const t=poolMoodTag(row,code);return validMood(code,t)?t:"calm";}
// pool validator: errors for a mood outside the speaker's set, and for an "Any" row whose mood object lacks a key for a speaker who can say it
function validatePoolMoods(pools,anySpeakers){const errors=[],pending=[];anySpeakers=anySpeakers||["H"]; // speaker "Any" is spoken by the hero (package-dialogue.js code.Any="H", zone4-banter.js L46); other keys present are still checked
 if(!pools||typeof pools!=="object")return {errors:["pools missing"],pending,rows:0,withMood:0};let rows=0,withMood=0;
 const NAME={Quirky:"Q",Scholar:"S",Angry:"A",Any:"H",Hero:"H"};
 Object.keys(pools).forEach(pk=>{const list=pools[pk];if(!Array.isArray(list))return;list.forEach(r=>{rows++;const at=pk+":"+r.id;
  if(!("mood" in r)||r.mood==null){pending.push(at+": no mood field");return;}withMood++;
  if(r.speaker==="Any"){if(typeof r.mood!=="object"||Array.isArray(r.mood)){errors.push(at+": Any row mood must be an object keyed by speaker code");return;}
   [...new Set(anySpeakers.concat(Object.keys(r.mood).filter(c=>SPEAKER_MOODS[c])))].forEach(c=>{if(!(c in r.mood))errors.push(at+": Any row mood has no key for "+c);else if(!validMood(c,r.mood[c]))errors.push(at+": mood "+String(r.mood[c])+" not in "+c+" mood set");});
   Object.keys(r.mood).forEach(c=>{if(!anySpeakers.includes(c))errors.push(at+": Any row mood key "+c+" is not a speaker code");});return;}
  const c=NAME[r.speaker]||r.speaker;if(typeof r.mood!=="string"){errors.push(at+": named-speaker mood must be a string");return;}
  if(!validMood(c,r.mood))errors.push(at+": mood "+r.mood+" not in "+c+" mood set");});});
 return {errors,pending,rows,withMood};}
/* WO-SA-CS-PORTRAIT-MAP: portrait follows the actual character, not the slot code.
   Player (H) uses the picked character's approved set; the swapped companion slot uses the approved knight hero set (H).
   Hero pick and legacy saves (effectivePlayerChar()==="hero") are unchanged. */
const PC_ROLE={hero:"H",mira:"Q",sorrel:"S",brunn:"A"};
function effChar(){try{const s=root.SOTA,f=s&&((s.party&&s.party.effectivePlayerChar)||(s.rpg&&s.rpg.effectivePlayerChar));
 const v=typeof f==="function"?f():null;return PC_ROLE[v]?v:"hero";}catch(e){return "hero";}}
function charRoleOf(role,pc){const sw=PC_ROLE[pc||effChar()]||"H";if(sw==="H")return role;if(role==="H")return sw;if(role===sw)return "H";return role;}
function portrait(code,sheet,race,mood,tbl){tbl=tbl||API;const owner=/^K[1-4]$/.test(code);
 if(owner){const e=tbl.OWNERS[code];if(!e||!e.base)return null;return {src:e.base+".webp",x2:null,png:null,ratio:e.ratio||BOX.owner,kind:"owner",mood:"calm",sheet:e.base};}
 const role=roleOf(code,sheet);if(!role)return null;
 const cr=charRoleOf(role,tbl.playerChar);
 let e=(cr==="H"&&role==="H"&&race&&tbl.PARTY["H."+race])||tbl.PARTY[cr]||PARTY[cr];
 if(!e||!e.base)e=PARTY[cr];
 const m=moodFor(mood,moodsOf(cr,e)),stem=e.base+"-"+m;
 return {src:stem+".webp",x2:null,png:null,ratio:e.ratio||BOX.party,kind:"party",mood:m,sheet:e.base,role,charRole:cr,calm:e.base+"-calm.webp"};}
function boxHeight(p,w){w=w||BOX.width;const r=p&&p.ratio||[1,1];return Math.round(w*r[1]/r[0]);}
const API={v:2,MOODS,SPEAKER_MOODS,MOOD_FALLBACK,LEGACY,PARTY,OWNERS,BOX,roleOf,charRoleOf,moodsOf,moodFor,chain,validMood,poolMoodTag,poolMood,validatePoolMoods,portrait,boxHeight};
root.SA_PORTRAITS=API;if(typeof module!=="undefined"&&module.exports)module.exports=API;
})(typeof window!=="undefined"?window:globalThis);
