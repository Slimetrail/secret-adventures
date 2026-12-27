/* Secret of the Adventure - Branching Dialogue Decision Tree runtime (WO-SA-T3078U-WIRE-DIALOGUE-TREE)
   Consumes window.SA_DIALOGUE_TREE (dialogue-tree-data.js) per specs/sa-dialogue-tree-spec.md.
   Outermost H.camp and H.wall wrappers, save-safe lazy hydration, camp-state derivation,
   partySubset "at_least" + specificity tie-break, presentOnly orphan guard, strict 9-mood defense,
   and touch-first vertical portrait choice UI with double-tap commit-once guard. */
(function(root){"use strict";
const DEFAULT_MOODS=["calm","happy","laugh","thinking","sad","scared","shock","angry","tired"]; // t3213u: union of the per-speaker sets below
// t3213u: each speaker's own mood set = the moods its approved sheet has. A mood is valid only if it is in its speaker's set.
const DEFAULT_SPEAKER_MOODS={
  H:["calm","happy","sad","scared","shock","thinking","tired"],
  Q:["angry","calm","happy","laugh","sad","scared","shock","thinking","tired"],
  S:["angry","calm","happy","sad","shock","thinking","tired"],
  A:["angry","calm","sad","shock","tired"]};
const ALLOWED_SPEAKERS={H:1,Q:1,S:1,A:1,N:1};
const ALLOWED_CATEGORIES={camp:1,art:1,bonding:1};
const ALLOWED_SUBSETS={any:1,solo:1,Q:1,S:1,A:1,QS:1,QA:1,SA:1,QSA:1};
const ALLOWED_CAMP_STATES={hurt:1,happy:1,concerned:1};
const COMP_CODES=["Q","S","A"];
const TOKEN_RE=/\{([^}]+)\}/g;

function getMoodsList(override){
  if(Array.isArray(override)&&override.length)return override;
  const pt=root&&root.SA_PORTRAITS;
  if(pt&&Array.isArray(pt.MOODS)&&pt.MOODS.length)return pt.MOODS;
  return DEFAULT_MOODS;
}

function clampBond(v){
  return Number.isFinite(v)?Math.max(0,Math.min(6,Math.round(v))):0;
}

function treeState(s){
  if(!s||typeof s!=="object")return s;
  if(!s.bond||typeof s.bond!=="object"||Array.isArray(s.bond))s.bond={};
  COMP_CODES.forEach(c=>{const v=s.bond[c];s.bond[c]=clampBond(v);});
  if(!s.treeSeen||typeof s.treeSeen!=="object"||Array.isArray(s.treeSeen))s.treeSeen={};
  if(!s.treeFlags||typeof s.treeFlags!=="object"||Array.isArray(s.treeFlags))s.treeFlags={};
  return s;
}

function applyBondDelta(s,bondDelta,whoFn){
  if(!s||!bondDelta||typeof bondDelta!=="object")return;
  treeState(s);
  COMP_CODES.forEach(c=>{
    if(!whoFn||!whoFn(c))return;
    const d=bondDelta[c];
    if(Number.isFinite(d))s.bond[c]=clampBond(s.bond[c]+Math.round(d));
  });
}

function speakerMoods(speaker){
  const pt=root&&root.SA_PORTRAITS;
  if(pt&&pt.SPEAKER_MOODS&&Array.isArray(pt.SPEAKER_MOODS[speaker]))return pt.SPEAKER_MOODS[speaker];
  return DEFAULT_SPEAKER_MOODS[speaker]||null;
}
// runtime: the tag's mood if the speaker's sheet has it; untagged, unknown or outside the speaker's set -> that speaker's calm
function sanitizeMood(speaker,mood,moodsList){
  const own=speakerMoods(speaker);
  if(own)return typeof mood==="string"&&own.indexOf(mood)>=0?mood:"calm";
  const list=getMoodsList(moodsList);
  return typeof mood==="string"&&list.indexOf(mood)>=0?mood:"calm";
}

function sanitizeLines(lines,moodsList){
  if(!Array.isArray(lines))return [];
  const list=getMoodsList(moodsList);
  return lines.map(ln=>[ln[0],sanitizeMood(ln[0],ln[1],list),ln[2]]);
}

function checkPlaceholders(text){
  if(typeof text!=="string")return "text not string";
  let m;
  TOKEN_RE.lastIndex=0;
  while((m=TOKEN_RE.exec(text))!==null){
    if(!/^[HQSA]$/.test(m[1]))return "invalid placeholder {"+m[1]+"}";
  }
  return null;
}

function validateLine(ln,moodsSet,where){
  if(!Array.isArray(ln)||ln.length<3)return where+": line must be [speaker,mood,text]";
  const [w,e,t]=ln;
  if(!ALLOWED_SPEAKERS[w])return where+": invalid speaker "+String(w);
  if(typeof e!=="string"||!moodsSet[e])return where+": invalid mood "+String(e);
  const own=speakerMoods(w);
  if(own&&own.indexOf(e)<0)return where+": mood "+e+" not in "+w+" mood set ("+own.join(", ")+")";
  if(w==="A"&&(e==="happy"||e==="laugh"))return where+": Brunn mood "+e+" forbidden";
  if(typeof t!=="string")return where+": text must be string";
  const ph=checkPlaceholders(t);
  if(ph)return where+": "+ph;
  return null;
}

function validateNode(node,roomArtStems,moodsList){
  const errors=[],warnings=[];
  if(!node||typeof node!=="object"||Array.isArray(node))return {ok:false,errors:["node not object"],warnings};
  const id=node.id;
  if(typeof id!=="string"||!id.trim())errors.push("missing/empty id");
  const tag=id||"<unknown>";
  if(!ALLOWED_CATEGORIES[node.category])errors.push(tag+": invalid category "+String(node.category));
  if(typeof node.trigger!=="string"||!node.trigger.trim())warnings.push(tag+": missing trigger");
  if(!ALLOWED_SUBSETS[node.partySubset])errors.push(tag+": invalid partySubset "+String(node.partySubset));
  if(node.campState!==null&&!ALLOWED_CAMP_STATES[node.campState])errors.push(tag+": invalid campState "+String(node.campState));
  if(node.category==="art"){
    if(typeof node.artId!=="string"||!node.artId)errors.push(tag+": art node missing artId");
    else if(roomArtStems&&!roomArtStems[node.artId])errors.push(tag+": unknown artId "+node.artId);
  }else if(node.artId!==null&&node.artId!==undefined){
    errors.push(tag+": non-art node must have artId:null");
  }
  if(node.companion!==null&&!/^[QSA]$/.test(String(node.companion)))errors.push(tag+": invalid companion "+String(node.companion));
  if(!Number.isInteger(node.minBond)||node.minBond<0||node.minBond>6)errors.push(tag+": invalid minBond "+String(node.minBond));
  if(!Number.isInteger(node.minZone)||node.minZone<1||node.minZone>5)errors.push(tag+": invalid minZone "+String(node.minZone));
  if(!Number.isInteger(node.maxZone)||node.maxZone<1||node.maxZone>5)errors.push(tag+": invalid maxZone "+String(node.maxZone));
  if(Number.isInteger(node.minZone)&&Number.isInteger(node.maxZone)&&node.minZone>node.maxZone)errors.push(tag+": minZone>maxZone");
  if(node.requiresRevealed!==null&&typeof node.requiresRevealed!=="boolean")errors.push(tag+": invalid requiresRevealed");
  if(!Array.isArray(node.requiresFlags)||node.requiresFlags.some(f=>typeof f!=="string"))errors.push(tag+": invalid requiresFlags");

  const list=getMoodsList(moodsList),moodsSet={};
  list.forEach(m=>{moodsSet[m]=1;});

  if(!Array.isArray(node.opener)||!node.opener.length)errors.push(tag+": opener must be non-empty array");
  else node.opener.forEach((ln,i)=>{const err=validateLine(ln,moodsSet,tag+".opener["+i+"]");if(err)errors.push(err);});

  if(!Array.isArray(node.choices)||node.choices.length<2||node.choices.length>4){
    errors.push(tag+": choices must have 2..4 items");
  }else{
    const cids={};
    node.choices.forEach((ch,ci)=>{
      const ct=tag+".choices["+ci+"]";
      if(!ch||typeof ch!=="object"){errors.push(ct+": not object");return;}
      if(typeof ch.id!=="string"||!ch.id.trim())errors.push(ct+": missing id");
      else if(cids[ch.id])errors.push(ct+": duplicate choice id "+ch.id);
      else cids[ch.id]=1;
      if(typeof ch.label!=="string"||!ch.label.trim())errors.push(ct+": missing label");
      else{const ph=checkPlaceholders(ch.label);if(ph)errors.push(ct+".label: "+ph);}
      if(ch.bondDelta!==undefined&&ch.bondDelta!==null){
        if(typeof ch.bondDelta!=="object"||Array.isArray(ch.bondDelta))errors.push(ct+": invalid bondDelta");
        else Object.keys(ch.bondDelta).forEach(k=>{
          if(/^[QSA]$/.test(k)&&!Number.isInteger(ch.bondDelta[k]))errors.push(ct+".bondDelta."+k+": not integer");
        });
      }
      if(!Array.isArray(ch.setFlags)||ch.setFlags.some(f=>typeof f!=="string"))errors.push(ct+": invalid setFlags");
      if(!Array.isArray(ch.reply))errors.push(ct+": reply must be array");
      else ch.reply.forEach((ln,ri)=>{const err=validateLine(ln,moodsSet,ct+".reply["+ri+"]");if(err)errors.push(err);});
    });
  }
  return {ok:!errors.length,errors,warnings};
}

function extractNodes(rawPack){
  if(Array.isArray(rawPack))return rawPack;
  if(rawPack&&typeof rawPack==="object"&&Array.isArray(rawPack.nodes))return rawPack.nodes;
  return null;
}

function validatePack(rawPack,roomArtMap,moodsList){
  const list=extractNodes(rawPack);
  if(!list)return {nodes:[],errors:["pack missing or invalid"],warnings:[]};
  let stems=null;
  if(roomArtMap&&typeof roomArtMap==="object"){
    stems={};
    Object.values(roomArtMap).forEach(v=>{if(Array.isArray(v)&&typeof v[1]==="string")stems[v[1]]=1;});
  }
  const seenIds={},nodes=[],errors=[],warnings=[];
  list.forEach(node=>{
    const res=validateNode(node,stems,moodsList);
    if(res.warnings.length)warnings.push.apply(warnings,res.warnings);
    if(!res.ok){errors.push.apply(errors,res.errors);return;}
    if(seenIds[node.id]){errors.push("duplicate node id "+node.id);return;}
    seenIds[node.id]=1;
    nodes.push(node);
  });
  return {nodes,errors,warnings};
}

function matchesPartySubset(subset,presentCodes){
  if(subset==="any")return true;
  if(typeof subset!=="string"||!subset)return false;
  const pc=String(presentCodes||"");
  // "solo": matches only when no companion (Q/S/A) is present. partyCodes is built from Q/S/A only, never H.
  if(subset==="solo")return ![...pc].some(c=>c==="Q"||c==="S"||c==="A");
  for(let i=0;i<subset.length;i++){
    if(pc.indexOf(subset[i])<0)return false;
  }
  return true;
}

function linePresentOnly(ln,whoFn){
  if(!Array.isArray(ln)||ln.length<3)return false;
  const w=ln[0],t=ln[2];
  if(/^[QSA]$/.test(w)&&!whoFn(w))return false;
  if(typeof t==="string"){
    let m;TOKEN_RE.lastIndex=0;
    while((m=TOKEN_RE.exec(t))!==null){
      if(/^[QSA]$/.test(m[1])&&!whoFn(m[1]))return false;
    }
  }
  return true;
}

function labelPresentOnly(label,whoFn){
  if(typeof label!=="string")return false;
  let m;TOKEN_RE.lastIndex=0;
  while((m=TOKEN_RE.exec(label))!==null){
    if(/^[QSA]$/.test(m[1])&&!whoFn(m[1]))return false;
  }
  return true;
}

function passesPresentOnly(node,whoFn){
  if(!node||!Array.isArray(node.opener)||!node.opener.length)return false;
  for(let i=0;i<node.opener.length;i++){
    if(!linePresentOnly(node.opener[i],whoFn))return false;
  }
  if(!Array.isArray(node.choices)||!node.choices.length)return false;
  for(let ci=0;ci<node.choices.length;ci++){
    const ch=node.choices[ci];
    if(!labelPresentOnly(ch.label,whoFn))return false;
    const rep=ch.reply||[];
    for(let ri=0;ri<rep.length;ri++){
      if(!linePresentOnly(rep[ri],whoFn))return false;
    }
  }
  return true;
}

// Shared flag-matching helper (delegates to TalkPicker.matchFlags; supports "!flag" NOT syntax).
function matchFlags(required,flagsMap){
  let fn=root.TalkPicker&&root.TalkPicker.matchFlags;
  if(!fn&&typeof module!=="undefined"&&module.exports){try{fn=require("./talk-picker.js").matchFlags;}catch(e){}}
  if(typeof fn==="function")return fn(required,flagsMap);
  if(!Array.isArray(required)||!required.length)return true;
  const fm=flagsMap&&typeof flagsMap==="object"?flagsMap:{};
  for(let i=0;i<required.length;i++){const raw=required[i];if(typeof raw!=="string"||!raw)return false;
    if(raw[0]==="!"){const k=raw.slice(1);if(!k||fm[k])return false;}else if(!fm[raw])return false;}
  return true;
}

function deriveCampState(ctx){
  const s=ctx.s,l=ctx.l,R=ctx.R;
  if(!s||!l||!Array.isArray(l.party)||!l.party.length||!R||!R.maxHp)return null;
  const diffObj=(R.DIFF&&R.DIFF[l.diff])||(R.DIFF&&R.DIFF.normal)||{hp:1};
  const hpMul=diffObj.hp;
  const max=c=>R.maxHp(c,hpMul);
  const ko=l.party.some(c=>c.hp<=0);
  const hurtLiving=l.party.some(c=>c.hp>0&&c.hp<0.55*max(c));
  if(ko||hurtLiving)return "hurt";
  const crackKey=ctx.letterKeys&&ctx.letterKeys.crack;
  const crack=!!(crackKey!=null&&s.walls&&s.walls[crackKey]);
  if(ctx.dark||s.revealed||crack)return "concerned";
  if(l.party.every(c=>c.hp>=0.80*max(c)))return "happy";
  return null;
}

function isEligible(node,ctx){
  if(!node||!ctx||!ctx.s)return false;
  const s=treeState(ctx.s);
  if(ctx.category&&node.category!==ctx.category)return false;
  if(s.treeSeen[node.id])return false;
  if(!matchesPartySubset(node.partySubset,ctx.partyCodes))return false;

  if(node.companion){
    if(!ctx.who(node.companion))return false;
    if(s.bond[node.companion]<node.minBond)return false;
  }else{
    const present=COMP_CODES.filter(c=>!!ctx.who(c));
    if(!present.length){
      if(node.minBond!==0)return false;
    }else{
      const lowest=Math.min.apply(null,present.map(c=>s.bond[c]));
      if(lowest<node.minBond)return false;
    }
  }

  const z=ctx.zone|0;
  if(z<node.minZone||z>node.maxZone)return false;

  if(node.requiresRevealed===true&&!s.revealed)return false;
  if(node.requiresRevealed===false&&s.revealed)return false;
  if(Array.isArray(node.requiresFlags)&&!matchFlags(node.requiresFlags,s.treeFlags))return false;

  if(node.category==="art"){
    if(ctx.artId!==undefined&&node.artId!==ctx.artId)return false;
    if(node.campState!==null&&node.campState!==ctx.campState)return false;
  }else{
    if(node.campState!==null&&node.campState!==ctx.campState)return false;
  }

  if(!passesPresentOnly(node,ctx.who))return false;
  return true;
}

function subsetSpecificity(subset){
  return subset==="any"?0:(typeof subset==="string"?subset.length:0);
}

function selectNode(nodes,ctx){
  if(!Array.isArray(nodes)||!nodes.length)return null;
  const cands=[];
  for(let i=0;i<nodes.length;i++){
    if(isEligible(nodes[i],ctx))cands.push({node:nodes[i],idx:i});
  }
  if(!cands.length)return null;
  cands.sort((a,b)=>{
    const rf=(Array.isArray(b.node.requiresFlags)&&b.node.requiresFlags.length>0?1:0)-(Array.isArray(a.node.requiresFlags)&&a.node.requiresFlags.length>0?1:0);
    if(rf!==0)return rf;
    const sp=subsetSpecificity(b.node.partySubset)-subsetSpecificity(a.node.partySubset);
    if(sp!==0)return sp;
    const cs=(b.node.campState!==null?1:0)-(a.node.campState!==null?1:0);
    if(cs!==0)return cs;
    const mb=(b.node.minBond|0)-(a.node.minBond|0);
    if(mb!==0)return mb;
    return a.idx-b.idx;
  });
  return cands[0].node;
}

function commitChoice(s,node,choice,whoFn){
  if(!s||!node||!choice)return;
  treeState(s);
  applyBondDelta(s,choice.bondDelta,whoFn);
  if(Array.isArray(choice.setFlags)){
    choice.setFlags.forEach(f=>{if(typeof f==="string"&&f)s.treeFlags[f]=true;});
  }
  s.treeSeen[node.id]=(s.treeSeen[node.id]|0)+1;
}

const CORE={
  DEFAULT_MOODS,
  DEFAULT_SPEAKER_MOODS,
  speakerMoods,
  clampBond,
  treeState,
  applyBondDelta,
  sanitizeMood,
  sanitizeLines,
  validateNode,
  validatePack,
  matchesPartySubset,
  passesPresentOnly,
  matchFlags,
  deriveCampState,
  isEligible,
  selectNode,
  commitChoice
};

if(typeof module!=="undefined"&&module.exports){module.exports=CORE;return;}

// ================= browser wiring =================
const S=root.SOTA,R=root.RPG,H=root.S6H;
const API=Object.assign({},CORE);
root.DialogueTree=API;
if(!S||!S.rpg||!S.rpg.s6||!H||!R)return;
const api=S.rpg.s6;
api.tree=API;

const pack=validatePack(root.SA_DIALOGUE_TREE,api.roomArt?api.roomArt():null,getMoodsList());
if(pack.errors.length){
  try{console.warn("dialogue-tree: "+pack.errors.length+" node(s) rejected",pack.errors.slice(0,5));}catch(e){}
}
if(pack.warnings.length){
  try{console.warn("dialogue-tree: "+pack.warnings.length+" warning(s)",pack.warnings.slice(0,5));}catch(e){}
}
const NODES=pack.nodes;
API.nodes=()=>NODES.slice();
API.validation=()=>({count:NODES.length,errors:pack.errors.slice(),warnings:pack.warnings.slice()});

// §2.3 Graceful no-op: if pack is missing/empty or every node failed validation, wrap nothing.
if(!NODES.length)return;

function live(){try{return S.rpg.live();}catch(e){return null;}}
function zoneNow(){try{return S.state().zone||1;}catch(e){return 1;}}
function darkNow(){return zoneNow()>=4;}
function partyCodes(){return COMP_CODES.filter(c=>api.who(c)).join("");}
function campStateNow(){
  const s=api.st(),l=live();
  if(!s||!l)return null;
  return deriveCampState({s,l,R,dark:darkNow(),letterKeys:api.LETTER_KEYS});
}
API.campStateNow=campStateNow;

function fillText(t){
  if(typeof api.fill==="function")return api.fill(t);
  const out=String(t).replace(/\{([HQSA])\}/g,(_,c)=>{const m=api.who(c);return m?m.name:"friend";});
  return root.CompanionDisplay?(root.CompanionDisplay.resolve||root.CompanionDisplay.rewrite)(out,live()):out;
}

function playTreeNode(node,baseOpt){
  baseOpt=baseOpt||{};
  const opener=sanitizeLines(node.opener);
  const doneCb=baseOpt.done;
  const sceneOpt=Object.assign({},baseOpt);
  delete sceneOpt.done;

  function showChoices(){
    const boxEl=document.getElementById("s6d");
    if(!boxEl)return;
    const btnsEl=boxEl.querySelector(".s6btns");
    const moreEl=boxEl.querySelector(".s6more");
    if(!btnsEl)return;
    if(moreEl)moreEl.classList.remove("on");
    boxEl.classList.add("s6tree-open");
    btnsEl.classList.add("s6tree-btns");
    btnsEl.innerHTML="";
    let locked=false;

    node.choices.forEach(ch=>{
      const b=document.createElement("button");
      b.type="button";
      b.className="ink s4b s6tree-btn";
      b.textContent=fillText(ch.label);
      b.dataset.treeChoice=ch.id;
      b.addEventListener("pointerdown",e=>{
        e.preventDefault();
        e.stopPropagation();
        if(locked)return;
        locked=true;
        const all=btnsEl.querySelectorAll("button");
        for(let i=0;i<all.length;i++)all[i].disabled=true;

        const s=api.st();
        if(s)commitChoice(s,node,ch,api.who);

        btnsEl.innerHTML="";
        btnsEl.classList.remove("s6tree-btns");
        boxEl.classList.remove("s6tree-open");

        const rep=sanitizeLines(ch.reply||[]);
        if(rep.length){
          const repOpt=Object.assign({},sceneOpt,{first:true});
          if(doneCb)repOpt.done=doneCb;
          api.play("tree",rep,repOpt);
          if(typeof api.finish==="function")api.finish();
        }else{
          if(sceneOpt.wall&&typeof api.finishTreeChoice==="function")api.finishTreeChoice(doneCb);
          else{
            if(typeof api.finish==="function")api.finish();
            if(doneCb)doneCb();
          }
        }
      });
      btnsEl.appendChild(b);
    });
  }

  return api.play("tree",opener,Object.assign({},sceneOpt,{end:showChoices}));
}
API.playNode=playTreeNode;

// §6a Outermost camp wrapper (bonding > camp > previous chain; sequential keeps priority)
const oCamp=H.camp;
H.camp=function(k){
  const s=api.st(),l=live();
  if(!s||!l)return oCamp?oCamp.apply(this,arguments):undefined;
  treeState(s);
  if(api.sequential&&typeof api.sequential.select==="function"&&api.sequential.select("camp")){
    return oCamp?oCamp.apply(this,arguments):undefined;
  }
  const ctx={
    s,
    who:api.who,
    partyCodes:partyCodes(),
    zone:zoneNow(),
    campState:campStateNow()
  };
  const picked=selectNode(NODES,Object.assign({category:"bonding"},ctx))
    ||selectNode(NODES,Object.assign({category:"camp"},ctx));
  if(!picked)return oCamp?oCamp.apply(this,arguments):undefined;

  if(root.Variety&&typeof root.Variety.flushJournal==="function"){
    try{root.Variety.flushJournal(k);}catch(e){}
  }
  if(l.t38&&typeof l.t38==="object")l.t38.rest=(l.t38.rest|0)+1;
  const bg=S.rpg&&S.rpg.s5&&typeof S.rpg.s5.campBg==="function"?S.rpg.s5.campBg():null;
  return playTreeNode(picked,{bg});
};

// §6b Outermost wall wrapper (first find only, appended after fixed piece & add-ons)
const oWall=H.wall;
H.wall=function(id){
  const s0=api.st();
  const before=!!(s0&&s0.walls&&s0.walls[id]);
  const r=oWall?oWall.apply(this,arguments):undefined;
  const s=api.st();
  if(!s||before||!s.walls||!s.walls[id])return r;
  const raMap=api.roomArt?api.roomArt():null;
  if(!raMap||!raMap[id]||!raMap[id][1])return r;
  if(root.StoryGates&&typeof root.StoryGates.namingHeld==="function"&&root.StoryGates.namingHeld(id,raMap))return r;
  treeState(s);
  const stem=raMap[id][1];
  const picked=selectNode(NODES,{
    s,
    category:"art",
    artId:stem,
    who:api.who,
    partyCodes:partyCodes(),
    zone:zoneNow(),
    campState:campStateNow()
  });
  if(picked){
    playTreeNode(picked,{wall:"art6/"+stem+".webp"});
  }
  return r;
};
// WO-SA-BRANCH-FLAGS: Brunn's Tavern 4 join is played by package-dialogue.js, which replaces H.joined.
// Re-read the story state after any join so the frozen brunn_* flags are mirrored straight away (st() syncs them).
const oJoinedBF=H.joined;
H.joined=function(){const r=oJoinedBF?oJoinedBF.apply(this,arguments):undefined;if(api&&typeof api.st==="function")api.st();return r;};
})(typeof window!=="undefined"?window:globalThis);
