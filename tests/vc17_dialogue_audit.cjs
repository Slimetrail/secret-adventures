
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const ROOT = "/workspace/projects/secret-adventures";
const storyDataSrc = fs.readFileSync(path.join(ROOT, "story-data.js"), "utf8");
const portraitsSrc = fs.readFileSync(path.join(ROOT, "portraits-data.js"), "utf8");

// Load STORY and SA_PORTRAITS
const ctx = { window: {}, globalThis: {} };
ctx.window = ctx;
ctx.globalThis = ctx;
vm.runInNewContext(storyDataSrc, ctx);
vm.runInNewContext(portraitsSrc, ctx);

const STORY = ctx.STORY;
const PT = ctx.SA_PORTRAITS;

const errors = [];
function fail(msg) { errors.push(msg); }

// 1. Exact counts
const tavAll = [0, 1, 2, 3].flatMap(i => (STORY.tavern[i] || []).map(sc => ({ bucket: "tavern[" + i + "]", sc })));
const stayAll = ["fun", "dark"].flatMap(k => (STORY.stay[k] || []).map(sc => ({ bucket: "stay." + k, sc })));
const campAll = ["fun", "dark"].flatMap(k => (STORY.camp[k] || []).map(sc => ({ bucket: "camp." + k, sc })));
const all = [...tavAll, ...stayAll, ...campAll];

if (tavAll.length !== 42) fail("Expected tavern=42, got " + tavAll.length);
if (stayAll.length !== 26) fail("Expected stay=26, got " + stayAll.length);
if (campAll.length !== 52) fail("Expected camp=52, got " + campAll.length);
if (all.length !== 120) fail("Expected total=120, got " + all.length);

// Unique IDs & zero duplicate lines
const seenIds = new Set();
const seenLines = new Map();
for (const { bucket, sc } of all) {
  if (seenIds.has(sc.id)) fail("Duplicate scene id: " + sc.id);
  seenIds.add(sc.id);
  if (!Array.isArray(sc.lines) || sc.lines.length < 3) fail("Too few lines in " + sc.id);
  for (const [w, e, t] of sc.lines) {
    const key = w + "|" + t.trim();
    if (seenLines.has(key)) fail("Duplicate line in " + sc.id + " and " + seenLines.get(key) + ": " + t);
    seenLines.set(key, sc.id);
  }
}

// 2. Role tokens only (no hardcoded character names)
const NAME_RE = /\b(Mira|Sorrel|Brunn|Alden|Hero)\b/i;
// 3. Canon & V2_RULES checks
const DAD_RE = /\b(dad|father|papa)\b/i;
const INVENTED_RE = /\b(village|brother|sister|hometown)\b/i;
const GENDER_RE = /\b(he|him|his|she|her|hers|boy|girl|man|woman|lad|lass|guy|gal)\b/i;
const RACE_WEAP_RE = /\b(tail|ears|beard|sword|axe|staff|cat|elf|dwarf|human)\b/i;

const LEADS = ["hero", "mira", "sorrel", "brunn"];
const SHEET = { human: "knight", elf: "elf", dwarf: "dwarf", cat: "cat" };
const BASE_RACE = { H: "human", Q: "cat", S: "elf", A: "dwarf" };

let moodChecks = 0;
let fileChecks = new Set();

for (const { bucket, sc } of all) {
  const isNew = sc.id.includes("_");
  for (let i = 0; i < sc.lines.length; i++) {
    const [w, e, t] = sc.lines[i];
    if (NAME_RE.test(t)) fail("Hardcoded name in " + sc.id + "[" + i + "]: " + t);
    if (DAD_RE.test(t) && sc.after !== "reveal") fail("Pre-reveal Dad leak in " + sc.id + "[" + i + "]: " + t);
    if (INVENTED_RE.test(t)) fail("Invented lore in " + sc.id + "[" + i + "]: " + t);
    if (isNew && GENDER_RE.test(t)) fail("Gendered word in " + sc.id + "[" + i + "]: " + t);
    if (isNew && RACE_WEAP_RE.test(t)) fail("Race/weapon word in " + sc.id + "[" + i + "]: " + t);

    // 4. Mood tags & portrait file resolution across ALL 4 leads
    if (w !== "N") {
      const allowed = PT.SPEAKER_MOODS[w];
      if (!allowed || !allowed.includes(e)) {
        fail("Invalid mood '" + e + "' for speaker '" + w + "' in " + sc.id + "[" + i + "] (allowed: " + (allowed||[]).join(",") + ")");
      }
      for (const lead of LEADS) {
        const tbl = Object.assign({}, PT, { playerChar: lead });
        const pt = PT.portrait(w, SHEET[BASE_RACE[w]], BASE_RACE[w], e, tbl);
        if (!pt || !pt.src) {
          fail("Portrait lookup failed for " + sc.id + "[" + i + "] w=" + w + " e=" + e + " lead=" + lead);
        } else {
          moodChecks++;
          const fullPath = path.join(ROOT, pt.src);
          if (!fileChecks.has(fullPath)) {
            if (!fs.existsSync(fullPath)) fail("Missing portrait file on disk: " + pt.src);
            fileChecks.add(fullPath);
          }
        }
      }
    }
  }
}

// 5. Simulate actual story.js gating & no-repeat cycling across solo/duo/trio/full & Zones 1..5
const storyJsSrc = fs.readFileSync(path.join(ROOT, "story.js"), "utf8");
// Extract helper logic by running story.js in a minimal mock harness
let simZone = 1;
let simParty = [{ name: "Hero", race: "human" }];
const simSave = { party: simParty, steps: 0, story: { v: 1, seen: {}, walls: {}, told: {} } };
const playedLog = [];

const domStub = {
  createElement: () => ({ id:"", className:"", textContent:"", innerHTML:"", style:{setProperty:()=>{}}, dataset:{}, classList:{add:()=>{},remove:()=>{},toggle:()=>{}}, addEventListener:()=>{}, appendChild:()=>{}, querySelector:()=>({style:{},dataset:{},classList:{add:()=>{},remove:()=>{}},removeAttribute:()=>{},setAttribute:()=>{},appendChild:()=>{},innerHTML:""}), remove:()=>{} }),
  body: { appendChild: () => {} },
  head: { appendChild: () => {} },
  getElementById: () => null,
};
const sCtx = {
  window: null,
  addEventListener: () => {},
  document: domStub,
  setTimeout: () => 0,
  clearTimeout: () => {},
  setInterval: () => 0,
  clearInterval: () => {},
  STORY,
  SA_PORTRAITS: PT,
  StoryGates: { naming: () => ({}), reading: () => "warning", allArt: () => false, brunnAtJoin: () => "died" },
  PACKAGE_STORY: { rewrite: { intro: [{ n: 1, line: ["H", "calm", "Intro"] }] } },
  MAZE: { rooms: [], centre: [0, 0] },
  RPG: { planParty: () => [] },
  PUZ: { make: () => ({ pz: {}, s: {} }), clone: x => x, BOSS_TIER: 1 },
  SOTA: {
    state: () => ({ zone: simZone, x: 10, y: 10 }),
    rpg: {
      live: () => simSave,
      s5: { tavernBg: () => "", campBg: () => "" }
    },
    rooms: () => ({ solved: [] })
  }
};
sCtx.window = sCtx;
vm.runInNewContext(storyJsSrc, sCtx);

const s6 = sCtx.SOTA.rpg.s6;

function setParty(size) {
  const full = [
    { name: "Hero", race: "human" },
    { name: "Mira", race: "cat", role: "quirky" },
    { name: "Sorrel", race: "elf", role: "scholar" },
    { name: "Brunn", race: "dwarf", role: "angry" }
  ];
  simSave.party = full.slice(0, size);
}

function presentSet(size) {
  const map = { 1: ["H","N"], 2: ["H","N","Q"], 3: ["H","N","Q","S"], 4: ["H","N","Q","S","A"] };
  return new Set(map[size]);
}

// Test no-leak gating across every (partySize 1..4) x (zone 1..5) x (tavern 0..3, stay, camp)
for (const size of [1, 2, 3, 4]) {
  setParty(size);
  const allowedSpeakers = presentSet(size);
  for (const z of [1, 2, 3, 4, 5]) {
    simZone = z;
    const tone = z >= 4 ? "dark" : "fun";
    const pools = [
      ...([0,1,2,3].map(t => ({ name: "tavern["+t+"]", pool: STORY.tavern[t] }))),
      { name: "stay." + tone, pool: STORY.stay[tone] },
      { name: "camp." + tone, pool: STORY.camp[tone] },
    ];
    for (const { name, pool } of pools) {
      simSave.story.seen = {};
      simSave.story.lastScene = null;
      const pickedIds = [];
      for (let step = 0; step < 15; step++) {
        const sc = s6.seenFirst(pool, simSave.story);
        if (!sc) { fail("No eligible scene for size=" + size + " z=" + z + " pool=" + name); break; }
        simSave.story.seen[sc.id] = 1;
        pickedIds.push(sc.id);
        // Verify ZERO unrecruited speakers or tokens!
        for (const [w, , t] of sc.lines) {
          if (!allowedSpeakers.has(w)) fail("LEAK speaker '" + w + "' for size=" + size + " in " + sc.id);
          let m; const re = /\{([QSA])\}/g;
          while ((m = re.exec(t))) {
            if (!allowedSpeakers.has(m[1])) fail("LEAK token '{" + m[1] + "}' for size=" + size + " in " + sc.id);
          }
        }
        // Verify zone gating when zone-matched scenes exist
        const hasZoneMatch = pool.some(x => s6.sceneEligible(x, simSave.story, false));
        if (hasZoneMatch && !s6.sceneZoneOk(sc, z)) {
          fail("Zone mismatch: picked " + sc.id + " (minZ=" + sc.minZ + ",maxZ=" + sc.maxZ + ") in z=" + z);
        }
      }
      // Verify no back-to-back repeats when >1 eligible scene
      const eligCount = pool.filter(x => s6.sceneEligible(x, simSave.story, false)).length || pool.filter(x => s6.sceneEligible(x, simSave.story, true)).length;
      if (eligCount > 1) {
        for (let i = 1; i < pickedIds.length; i++) {
          if (pickedIds[i] === pickedIds[i-1]) fail("Back-to-back repeat " + pickedIds[i] + " in " + name + " size=" + size + " z=" + z);
        }
      }
    }
  }
}

// Simulate a realistic 100-stop 10-hour run (36 tavern + 16 stay + 48 camp) progressing from Solo -> Full party across Zones 1..5
simSave.story.seen = {};
simSave.story.lastScene = null;
const runPicked = [];
const stops = [
  // Zone 1: Solo -> Duo (Tavern 1 x6, Stay fun x3, Camp fun x9)
  ...Array(2).fill({ size: 1, z: 1, kind: "tavern", t: 0 }),
  ...Array(3).fill({ size: 1, z: 1, kind: "camp" }),
  ...Array(1).fill({ size: 1, z: 1, kind: "stay" }),
  ...Array(4).fill({ size: 2, z: 1, kind: "tavern", t: 0 }),
  ...Array(2).fill({ size: 2, z: 1, kind: "stay" }),
  ...Array(6).fill({ size: 2, z: 1, kind: "camp" }),
  // Zone 2: Duo -> Trio (Tavern 2 x9, Stay fun x4, Camp fun x10)
  ...Array(3).fill({ size: 2, z: 2, kind: "tavern", t: 1 }),
  ...Array(2).fill({ size: 2, z: 2, kind: "camp" }),
  ...Array(6).fill({ size: 3, z: 2, kind: "tavern", t: 1 }),
  ...Array(4).fill({ size: 3, z: 2, kind: "stay" }),
  ...Array(8).fill({ size: 3, z: 2, kind: "camp" }),
  // Zone 3: Trio -> Full (Tavern 3 x9, Stay fun x3, Camp fun x10)
  ...Array(4).fill({ size: 3, z: 3, kind: "tavern", t: 2 }),
  ...Array(5).fill({ size: 3, z: 3, kind: "camp" }),
  ...Array(5).fill({ size: 4, z: 3, kind: "tavern", t: 2 }),
  ...Array(3).fill({ size: 4, z: 3, kind: "stay" }),
  ...Array(5).fill({ size: 4, z: 3, kind: "camp" }),
  // Zone 4: Full (Tavern 4 x6, Stay dark x3, Camp dark x10)
  ...Array(6).fill({ size: 4, z: 4, kind: "tavern", t: 3 }),
  ...Array(3).fill({ size: 4, z: 4, kind: "stay" }),
  ...Array(10).fill({ size: 4, z: 4, kind: "camp" }),
  // Zone 5: Full (Tavern 4 x6, Stay dark x3, Camp dark x9)
  ...Array(6).fill({ size: 4, z: 5, kind: "tavern", t: 3 }),
  ...Array(3).fill({ size: 4, z: 5, kind: "stay" }),
  ...Array(9).fill({ size: 4, z: 5, kind: "camp" }),
];
for (const stp of stops) {
  setParty(stp.size);
  simZone = stp.z;
  const tone = stp.z >= 4 ? "dark" : "fun";
  const pool = stp.kind === "tavern" ? STORY.tavern[stp.t] : stp.kind === "stay" ? STORY.stay[tone] : STORY.camp[tone];
  const sc = s6.seenFirst(pool, simSave.story);
  if (!sc) { fail("Run stop returned null: " + JSON.stringify(stp)); continue; }
  simSave.story.seen[sc.id] = 1;
  runPicked.push(sc.id);
}
const uniqueInRun = new Set(runPicked).size;

console.log(JSON.stringify({
  counts: { tavern: tavAll.length, stay: stayAll.length, camp: campAll.length, total: all.length },
  lines: {
    tavern: tavAll.reduce((s,x)=>s+x.sc.lines.length,0),
    stay: stayAll.reduce((s,x)=>s+x.sc.lines.length,0),
    camp: campAll.reduce((s,x)=>s+x.sc.lines.length,0),
    total: all.reduce((s,x)=>s+x.sc.lines.length,0)
  },
  moodChecks,
  uniquePortraitFilesVerified: fileChecks.size,
  simRunStops: stops.length,
  simRunUniqueScenes: uniqueInRun,
  errorCount: errors.length,
  errors: errors.slice(0, 30)
}, null, 2));

if (errors.length) process.exit(1);
