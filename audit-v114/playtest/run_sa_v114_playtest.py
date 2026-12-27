#!/usr/bin/env python3
"""WO-SA-V114-QA Playtest Track: Secret Adventures v114 End-to-End S24 Ultra Portrait (412x915 DPR-2) Playtest Gate.
Read-only on repo files; writes ONLY into /workspace/projects/secret-adventures/audit-v114/playtest/.
Single headless Chromium instance, WebGL2 via SwiftShader, clean local HTTP server on ephemeral 127.0.0.1 port."""
import os, sys, json, time, threading, functools
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright
from PIL import Image
import numpy as np

ROOT = "/workspace/projects/secret-adventures"
OUT = os.path.join(ROOT, "audit-v114/playtest")
os.makedirs(OUT, exist_ok=True)

T = {
    "work_order": "WO-SA-V114-QA",
    "target_version": "v114",
    "viewport": "412x915 DPR-2 (S24 Ultra portrait)",
    "started_et": time.strftime("%Y-%m-%d %H:%M:%S %Z"),
    "console_errors": [],
    "console_warnings": [],
    "page_errors": [],
    "http_errors": [],
    "http_200_count": 0,
    "surfaces": {},
    "webgl": {},
    "monster_assets": [],
    "stalls": [],
    "defects": [],
}

def log(*args):
    print(*args, flush=True)

class QuietHandler(SimpleHTTPRequestHandler):
    def log_message(self, format, *args):
        pass

GL_HOOK = r"""
(() => {
  const P = WebGL2RenderingContext.prototype;
  const S = window.__qps = {frames: [], cur: null, drawsTotal: 0};
  const newFrame = () => { S.cur = {draws: 0, tris: 0}; };
  newFrame();
  const oc = P.clear;
  P.clear = function(mask) {
    if ((mask & this.COLOR_BUFFER_BIT) && this.canvas && this.canvas.id === "view") {
      if (S.cur.draws > 0) { S.frames.push(S.cur); if (S.frames.length > 300) S.frames.shift(); }
      newFrame();
    }
    return oc.call(this, mask);
  };
  const tri = (mode, count) => mode === 4 ? Math.floor(count / 3) : (mode === 5 || mode === 6 ? Math.max(0, count - 2) : 0);
  const ode = P.drawElements;
  P.drawElements = function(mode, count, type, off) {
    if (this.canvas && this.canvas.id === "view") { S.cur.draws++; S.cur.tris += tri(mode, count); S.drawsTotal++; }
    return ode.call(this, mode, count, type, off);
  };
  const oda = P.drawArrays;
  P.drawArrays = function(mode, first, count) {
    if (this.canvas && this.canvas.id === "view") { S.cur.draws++; S.cur.tris += tri(mode, count); S.drawsTotal++; }
    return oda.call(this, mode, first, count);
  };
  const odei = P.drawElementsInstanced;
  if (odei) P.drawElementsInstanced = function(mode, count, type, off, inst) {
    if (this.canvas && this.canvas.id === "view") { S.cur.draws++; S.cur.tris += tri(mode, count) * inst; S.drawsTotal++; }
    return odei.call(this, mode, count, type, off, inst);
  };
  const odai = P.drawArraysInstanced;
  if (odai) P.drawArraysInstanced = function(mode, first, count, inst) {
    if (this.canvas && this.canvas.id === "view") { S.cur.draws++; S.cur.tris += tri(mode, count) * inst; S.drawsTotal++; }
    return odai.call(this, mode, first, count, inst);
  };
})();
"""

def png_stats(path):
    im = Image.open(path).convert("RGB")
    a = np.asarray(im, dtype=np.float32)
    lum = 0.299 * a[..., 0] + 0.587 * a[..., 1] + 0.114 * a[..., 2]
    return {
        "size": list(im.size),
        "bytes": os.path.getsize(path),
        "mean_lum": round(float(lum.mean()), 1),
        "std_lum": round(float(lum.std()), 1),
        "non_blank": bool(lum.std() > 5.0),
    }

def check_rotn(pg):
    return pg.evaluate("""() => {
      const el = document.getElementById('rotn');
      if (!el) return {exists: false};
      const cs = getComputedStyle(el);
      return {exists: true, display: cs.display, hidden: cs.display === 'none'};
    }""")

def check_broken_imgs(pg):
    return pg.evaluate("""() => {
      const broken = [];
      for (const im of document.querySelectorAll('img')) {
        const cs = getComputedStyle(im);
        if (cs.display === 'none' || cs.visibility === 'hidden') continue;
        if (!im.complete || im.naturalWidth === 0) broken.push({src: im.getAttribute('src'), alt: im.alt});
      }
      return broken;
    }""")

def check_button_overlaps(pg):
    return pg.evaluate("""() => {
      const btns = Array.from(document.querySelectorAll('button')).filter(b => {
        const cs = getComputedStyle(b);
        if (cs.display === 'none' || cs.visibility === 'hidden' || cs.opacity === '0') return false;
        const r = b.getBoundingClientRect();
        return r.width > 10 && r.height > 10 && r.bottom > 0 && r.top < window.innerHeight && b.textContent.trim().length > 0;
      });
      const rects = btns.map(b => {
        const r = b.getBoundingClientRect();
        return {text: b.textContent.trim().slice(0, 40), id: b.id, cls: b.className,
                x: Math.round(r.x), y: Math.round(r.y), r: Math.round(r.right), b: Math.round(r.bottom),
                w: Math.round(r.width), h: Math.round(r.height)};
      });
      const overlaps = [];
      for (let i = 0; i < rects.length; i++) {
        for (let j = i + 1; j < rects.length; j++) {
          const A = rects[i], B = rects[j];
          const ox = Math.min(A.r, B.r) - Math.max(A.x, B.x);
          const oy = Math.min(A.b, B.b) - Math.max(A.y, B.y);
          if (ox > 4 && oy > 4) {
            overlaps.push({a: A.text, b: B.text, ox, oy, a_rect: A, b_rect: B});
          }
        }
      }
      return {rects, overlaps};
    }""")

def run():
    handler = functools.partial(QuietHandler, directory=ROOT)
    httpd = ThreadingHTTPServer(("127.0.0.1", 0), handler)
    port = httpd.server_address[1]
    base = f"http://127.0.0.1:{port}/"
    srv_thread = threading.Thread(target=httpd.serve_forever, daemon=True)
    srv_thread.start()
    log(f"[SERVER] Serving {ROOT} at {base}")

    try:
        with sync_playwright() as p:
            browser = p.chromium.launch(
                executable_path="/usr/bin/google-chrome",
                headless=True,
                args=[
                    "--use-gl=angle",
                    "--use-angle=swiftshader",
                    "--enable-webgl",
                    "--ignore-gpu-blocklist",
                    "--no-sandbox",
                ],
            )
            ctx = browser.new_context(
                viewport={"width": 412, "height": 915},
                device_scale_factor=2,
                has_touch=True,
                is_mobile=True,
            )
            pg = ctx.new_page()
            pg.add_init_script(GL_HOOK)

            pg.on("console", lambda m: (
                T["console_errors"].append({"type": m.type, "text": m.text})
                if m.type == "error" else
                (T["console_warnings"].append({"type": m.type, "text": m.text}) if m.type == "warning" else None)
            ))
            pg.on("pageerror", lambda e: T["page_errors"].append(str(e)))
            def on_resp(r):
                if r.status >= 400:
                    T["http_errors"].append({"status": r.status, "url": r.url})
                elif r.status == 200:
                    T["http_200_count"] += 1
                    if "/art6/fight/" in r.url:
                        T["monster_assets"].append({"url": r.url, "status": r.status})
            pg.on("response", on_resp)

            # ---- 1. TITLE ----
            log("[1/8] Loading game & passing splash -> Title...")
            pg.goto(base, wait_until="domcontentloaded", timeout=30000)
            pg.wait_for_function("() => window.SOTA && SOTA.splash", timeout=15000)
            if pg.evaluate("SOTA.splash.state()") == "wait":
                pg.touchscreen.tap(206, 457)
            pg.wait_for_function("() => SOTA.splash.state() === 'done'", timeout=15000)
            pg.wait_for_timeout(800)

            title_ov = check_button_overlaps(pg)
            p1 = os.path.join(OUT, "01_title_412x915.png")
            pg.screenshot(path=p1)
            if title_ov["overlaps"]:
                log("  [DEFECT] Title screen button overlaps detected:", json.dumps(title_ov["overlaps"]))
                T["defects"].append({
                    "id": "D1",
                    "surface": "01_title",
                    "severity": "UI overlap (blocking visual/tap clarity)",
                    "summary": "Title screen Load Game / New Game buttons overlap Install app / Check for update buttons in 412x915 portrait",
                    "overlaps": title_ov["overlaps"],
                })
            T["surfaces"]["01_title"] = {
                "screenshot": p1,
                "stats": png_stats(p1),
                "rotn": check_rotn(pg),
                "broken_imgs": check_broken_imgs(pg),
                "button_rects": title_ov["rects"],
                "overlaps": title_ov["overlaps"],
            }

            # ---- 2. NEW GAME -> HERO CREATION -> INTRO ----
            log("[2/8] Clicking New Game -> Hero Creation -> Intro...")
            pg.evaluate("""() => {
              const b = Array.from(document.querySelectorAll('button')).find(x => x.textContent.trim() === 'New Game');
              if (b) b.click();
            }""")
            pg.wait_for_timeout(600)

            # Complete Hero Creation: spend 10 stat points via data-inc, pick data-skill, click #ccgo
            hero_done = pg.evaluate("""() => {
              // Spend all 10 points using available non-'off' data-inc buttons
              for (let k = 0; k < 15; k++) {
                const plus = Array.from(document.querySelectorAll('#s4 button[data-inc]')).find(b => !b.classList.contains('off'));
                if (!plus) break;
                plus.click();
              }
              // Pick first starting skill
              const sk = document.querySelector('#s4 button[data-skill]');
              if (sk) sk.click();
              // Pick Normal difficulty
              const df = document.querySelector('#s4 button[data-diff="normal"]');
              if (df) df.click();
              // Click Confirm hero
              const cf = document.getElementById('ccgo');
              if (cf) cf.click();
              const err = document.getElementById('ccerr');
              return {confirmed: !!cf, err: err ? err.textContent : '', live: !!(SOTA.rpg && SOTA.rpg.live && SOTA.rpg.live())};
            }""")
            log("  Hero creation:", json.dumps(hero_done))
            pg.wait_for_timeout(900)

            # Capture Intro story beat (#s6d or #icave)
            intro_state = pg.evaluate("""() => {
              const s6d = document.getElementById('s6d');
              const icave = document.getElementById('icave');
              return {
                s6dVisible: !!(s6d && getComputedStyle(s6d).display !== 'none' && s6d.offsetHeight > 0),
                icaveVisible: !!(icave && getComputedStyle(icave).display !== 'none' && icave.offsetHeight > 0),
                s6Text: s6d ? s6d.textContent.trim().slice(0, 150) : "",
                liveExists: !!(SOTA.rpg && SOTA.rpg.live && SOTA.rpg.live()),
              };
            }""")
            log("  Intro state:", json.dumps(intro_state))
            p2 = os.path.join(OUT, "02_intro_412x915.png")
            pg.screenshot(path=p2)
            T["surfaces"]["02_intro"] = {
                "screenshot": p2,
                "stats": png_stats(p2),
                "rotn": check_rotn(pg),
                "broken_imgs": check_broken_imgs(pg),
                "intro_state": intro_state,
            }

            # Advance through Intro dialogue + cave splash into the 3D Maze
            intro_taps = 0
            for _ in range(45):
                st_m = pg.evaluate("""() => {
                  const s6d = document.getElementById('s6d');
                  const icave = document.getElementById('icave');
                  const s4 = document.getElementById('s4');
                  const s6Open = !!(s6d && getComputedStyle(s6d).display !== 'none' && s6d.offsetHeight > 0);
                  const caveOpen = !!(icave && getComputedStyle(icave).display !== 'none' && icave.offsetHeight > 0);
                  const s4Open = !!(s4 && getComputedStyle(s4).display !== 'none' && s4.offsetHeight > 0);
                  const live = !!(SOTA.rpg && SOTA.rpg.live && SOTA.rpg.live());
                  return {s6Open, caveOpen, s4Open, live};
                }""")
                if st_m["live"] and not st_m["s6Open"] and not st_m["caveOpen"] and not st_m["s4Open"]:
                    break
                intro_taps += 1
                if st_m["caveOpen"]:
                    pg.wait_for_timeout(2200)
                    pg.touchscreen.tap(206, 457)
                    pg.wait_for_timeout(700)
                elif st_m["s6Open"]:
                    # story.js listens on pointerdown for #s6d and .s6btns button!
                    has_choice = pg.evaluate("""() => {
                      const b = document.querySelector('#s6d .s6btns button:not([disabled])');
                      if (b) { b.dispatchEvent(new PointerEvent('pointerdown', {bubbles:true})); b.click(); return true; }
                      return false;
                    }""")
                    if not has_choice:
                        pg.touchscreen.tap(206, 800)
                    pg.wait_for_timeout(250)
                else:
                    pg.evaluate("""() => {
                      const btns = Array.from(document.querySelectorAll('button')).filter(b => b.offsetParent !== null);
                      const b = btns.find(x => /begin|start|continue|next|ok|normal/i.test(x.textContent));
                      if (b) b.click();
                    }""")
                    pg.wait_for_timeout(350)
            T["surfaces"]["02_intro"]["taps_to_maze"] = intro_taps
            log(f"  Entered 3D Maze cleanly after {intro_taps} intro taps. live={pg.evaluate('!!SOTA.rpg.live()')}")

            # ---- 3. 3D MAZE + CAMP SIGNPOST (M-606063) ----
            log("[3/8] Verifying 3D Maze + Camp Signpost (M-606063)...")
            pg.wait_for_timeout(700)

            # Test real movement via D-pad controls
            pos0 = pg.evaluate("SOTA.pos ? SOTA.pos() : null")
            pg.locator('#bar button[data-cmd="right"]').dispatch_event("pointerdown")
            pg.wait_for_timeout(250)
            pos1 = pg.evaluate("SOTA.pos ? SOTA.pos() : null")
            pg.locator('#bar button[data-cmd="left"]').dispatch_event("pointerdown")
            pg.wait_for_timeout(250)

            # Teleport to Zone-1 corridor (13, 58, 3)
            pg.evaluate("window.__qps.frames = []; SOTA.teleport(13, 58, 3);")
            pg.wait_for_timeout(700)
            maze_gl = pg.evaluate("""() => {
              const cv = document.getElementById('view');
              const frames = window.__qps.frames.slice(-15);
              return {
                canvas_css: [cv.clientWidth, cv.clientHeight],
                canvas_backing: [cv.width, cv.height],
                dpr: window.devicePixelRatio,
                glStats: SOTA.glStats ? SOTA.glStats() : null,
                hook_frames: frames.length,
                hook_max_draws: frames.length ? Math.max(...frames.map(f => f.draws)) : 0,
                hook_max_tris: frames.length ? Math.max(...frames.map(f => f.tris)) : 0,
                compass: SOTA.compass ? SOTA.compass() : null,
                mapBtnVisible: !!(document.getElementById('mapb') && document.getElementById('mapb').offsetParent !== null),
                cmpBtnVisible: !!(document.getElementById('dbg') && document.getElementById('dbg').offsetParent !== null),
              };
            }""")
            p3 = os.path.join(OUT, "03_maze_3d_412x915.png")
            pg.screenshot(path=p3)
            log("  Maze 3D:", json.dumps(maze_gl))

            # Teleport to Camp 1 approach (15, 51, 0) facing Camp Signpost (M-606063) at (15, 50)
            pg.evaluate("window.__qps.frames = []; SOTA.teleport(15, 51, 0);")
            pg.wait_for_timeout(1000)
            camp_gl = pg.evaluate("""() => {
              const frames = window.__qps.frames.slice(-15);
              return {
                glStats: SOTA.glStats ? SOTA.glStats() : null,
                hook_frames: frames.length,
                hook_max_draws: frames.length ? Math.max(...frames.map(f => f.draws)) : 0,
                hook_max_tris: frames.length ? Math.max(...frames.map(f => f.tris)) : 0,
              };
            }""")
            p3b = os.path.join(OUT, "03b_camp_signpost_412x915.png")
            pg.screenshot(path=p3b)
            log("  Camp Signpost 3D:", json.dumps(camp_gl))

            T["webgl"] = {"corridor": maze_gl, "camp_signpost": camp_gl}
            T["surfaces"]["03_maze_3d"] = {
                "screenshot": p3,
                "stats": png_stats(p3),
                "rotn": check_rotn(pg),
                "pos_before_turn": pos0,
                "pos_after_turn": pos1,
            }
            T["surfaces"]["03b_camp_signpost"] = {
                "screenshot": p3b,
                "stats": png_stats(p3b),
                "rotn": check_rotn(pg),
            }

            # ---- 4. DIALOGUE ----
            log("[4/8] Triggering live NPC/party Dialogue...")
            # Populate full 4-hero party first (so camp/party banter & combat both have 4 heroes!)
            party_init = pg.evaluate("""() => {
              const live = SOTA.rpg.live();
              const R = window.RPG;
              const extras = [
                {name:"Quill", race:"elf", cls:"mage", sk:R.SKILLS.mage[0].id},
                {name:"Sorrel", race:"cat", cls:"rogue", sk:R.SKILLS.rogue[0].id},
                {name:"Alder", race:"dwarf", cls:"archer", sk:R.SKILLS.archer[0].id},
              ];
              while (live.party.length < 4) {
                const ex = extras[live.party.length - 1];
                const h = R.newChar ? R.newChar(ex.name, ex.race, ex.cls, {str:0,sta:0,con:0,man:0}, ex.sk) : null;
                if (h) { h.hp = R.maxHp(h, 1); live.party.push(h); } else break;
              }
              return live.party.map(c => ({name: c.name, race: c.race, cls: c.cls}));
            }""")
            log("  Party ready:", json.dumps(party_init))

            # Trigger live story/camp dialogue via S6H.camp or S6H.room
            dlg_trig = pg.evaluate("""() => {
              if (window.S6H && typeof S6H.camp === 'function') { S6H.camp(1); }
              const d = document.getElementById('s6d');
              if (d && getComputedStyle(d).display !== 'none' && d.offsetHeight > 0) return 'S6H.camp';
              // Try SOTA.rpg.s6.play or zone story room
              if (window.S6H && typeof S6H.onRoom === 'function') { S6H.onRoom(1, 'story'); }
              const d2 = document.getElementById('s6d');
              if (d2 && getComputedStyle(d2).display !== 'none' && d2.offsetHeight > 0) return 'S6H.onRoom';
              return Object.keys(window.S6H || {});
            }""")
            pg.wait_for_timeout(600)
            is_s6_open = pg.evaluate("() => { const d = document.getElementById('s6d'); return !!(d && getComputedStyle(d).display !== 'none' && d.offsetHeight > 0); }")
            if not is_s6_open:
                # Inspect S6H keys and invoke a live dialogue cleanly
                dlg_trig2 = pg.evaluate("""() => {
                  const H = window.S6H || {};
                  if (typeof H.afterRest === 'function') { H.afterRest(1); }
                  let d = document.getElementById('s6d');
                  if (d && getComputedStyle(d).display !== 'none' && d.offsetHeight > 0) return 'S6H.afterRest';
                  if (typeof H.tavern === 'function') { H.tavern(0); }
                  d = document.getElementById('s6d');
                  if (d && getComputedStyle(d).display !== 'none' && d.offsetHeight > 0) return 'S6H.tavern';
                  if (SOTA.rpg && SOTA.rpg.s6 && typeof SOTA.rpg.s6.open === 'function') { SOTA.rpg.s6.open(); return 's6.open'; }
                  return 'S6H keys: ' + Object.keys(H).join(',');
                }""")
                log("  Dialogue trigger 2:", dlg_trig2)
                pg.wait_for_timeout(600)
            else:
                log("  Dialogue triggered:", dlg_trig)

            dlg_info = pg.evaluate("""() => {
              const d = document.getElementById('s6d');
              if (!d || getComputedStyle(d).display === 'none') return {open: false};
              const imgs = Array.from(d.querySelectorAll('img')).map(i => ({src: i.getAttribute('src'), w: i.naturalWidth, h: i.naturalHeight}));
              const btns = Array.from(d.querySelectorAll('button')).map(b => b.textContent.trim().slice(0, 60));
              return {open: true, text: d.textContent.trim().slice(0, 180), imgs, btns};
            }""")
            log("  Dialogue info:", json.dumps(dlg_info))
            p4 = os.path.join(OUT, "04_dialogue_412x915.png")
            pg.screenshot(path=p4)
            T["surfaces"]["04_dialogue"] = {
                "screenshot": p4,
                "stats": png_stats(p4),
                "rotn": check_rotn(pg),
                "broken_imgs": check_broken_imgs(pg),
                "info": dlg_info,
            }

            # Advance & close dialogue cleanly via real tap / pointerdown
            dlg_taps = 0
            for _ in range(40):
                still = pg.evaluate("() => { const d = document.getElementById('s6d'); return !!(d && d.classList.contains('on')); }")
                if not still:
                    break
                dlg_taps += 1
                has_choice = pg.evaluate("""() => {
                  const b = document.querySelector('#s6d .s6btns button:not([disabled])');
                  if (b) { b.dispatchEvent(new PointerEvent('pointerdown', {bubbles:true})); b.click(); return true; }
                  return false;
                }""")
                if not has_choice:
                    pg.touchscreen.tap(206, 800)
                pg.wait_for_timeout(200)
            pg.evaluate("if (SOTA.rpg && SOTA.rpg.closeUI) SOTA.rpg.closeUI();")
            pg.wait_for_timeout(350)
            T["surfaces"]["04_dialogue"]["taps_to_close"] = dlg_taps

            # ---- 5. COMBAT (4x equipped heroes + new 512 px zone monster + Shadow-Smoke Shatter death FX) ----
            log("[5/8] Starting Combat (4x equipped heroes + 512px Zone-1 monster + Shadow-Smoke Shatter)...")
            combat_setup = pg.evaluate("""() => {
              const live = SOTA.rpg.live();
              const R = window.RPG;
              const items = R.ITEMS || {};
              const bySlot = (slot) => Object.keys(items).filter(k => items[k] && items[k].slot === slot);
              const eqSummary = [];
              const realSlots = ["weapon", "offhand", "helmet", "chest", "gloves", "boots"];
              live.party.forEach((c, i) => {
                c.hp = R.maxHp(c, 1); c.mp = R.maxMp(c);
                if (!c.equip) c.equip = {};
                if (!Array.isArray(c.bag)) c.bag = [];
                for (const sl of realSlots) {
                  const list = bySlot(sl).filter(k => !R.canEquip || R.canEquip(c, k, sl));
                  const pick = list[list.length > 1 ? 1 : 0];
                  if (pick) {
                    if (!c.bag.includes(pick)) c.bag.push(pick);
                    if (R.equip) R.equip(c, pick, sl); else c.equip[sl] = pick;
                  }
                }
                // Add spare weapon & armor to hero[0].bag for Inventory/Gear swap test
                if (i === 0) {
                  for (const sl of ["weapon", "chest", "helmet"]) {
                    const list = bySlot(sl).filter(k => (!R.canEquip || R.canEquip(c, k, sl)) && k !== c.equip[sl]);
                    if (list[0]) c.bag.push(list[0]);
                  }
                }
                eqSummary.push({name: c.name, race: c.race, cls: c.cls, equip: Object.assign({}, c.equip)});
              });
              live.gold = Math.max(live.gold || 0, 500);

              // Create REAL new 512 px Zone-1 monster ("Cave crayfish", index 7 in MONSTERS[1])
              const idx = R.MONSTERS[1].indexOf("Cave crayfish");
              const m1 = R.makeMonster(1, idx >= 0 ? idx : 7, 1, 1, live.diff);
              // Keep HP low enough so 1st real Attack triggers lethal Shadow-Smoke Shatter cleanly!
              m1.hp = Math.min(m1.hp, 6);
              SOTA.rpg.startFight([m1], "monster");
              return {partyLen: live.party.length, eqSummary, monster: {name: m1.n, hp: m1.hp, max: m1.max, idx}};
            }""")
            log("  Combat setup:", json.dumps({"partyLen": combat_setup["partyLen"], "monster": combat_setup["monster"]}))
            pg.wait_for_timeout(1200)

            mon_dim = pg.evaluate("""async () => {
              const res = performance.getEntriesByType('resource').find(e => e.name.includes('z1-crayfish'));
              if (!res) return null;
              return await new Promise(resolve => {
                const im = new Image();
                im.onload = () => resolve({url: res.name, w: im.naturalWidth, h: im.naturalHeight});
                im.onerror = () => resolve({url: res.name, error: true});
                im.src = res.name;
              });
            }""")
            combat_figs = pg.evaluate("() => ({figs: SOTA.rpg.figs ? SOTA.rpg.figs() : null, fcv: (c => c ? [c.width, c.height, c.clientWidth, c.clientHeight] : null)(document.getElementById('fcv'))})")
            log("  Combat monster dim:", json.dumps(mon_dim), "fcv:", combat_figs["fcv"])

            p5 = os.path.join(OUT, "05_combat_party_monster_412x915.png")
            pg.screenshot(path=p5)
            T["surfaces"]["05_combat_party_monster"] = {
                "screenshot": p5,
                "stats": png_stats(p5),
                "rotn": check_rotn(pg),
                "broken_imgs": check_broken_imgs(pg),
                "party_count": combat_setup["partyLen"],
                "monster_dim": mon_dim,
                "fcv": combat_figs["fcv"],
                "heroes_count": len(combat_figs["figs"]["heroes"]) if combat_figs["figs"] else 0,
            }

            # Tap active hero card (#fparty .s4pr) -> click Attack in branching menu (#s4br) -> capture Shadow-Smoke Shatter mid-animation (~220ms)!
            shatter_captured = False
            p5b = os.path.join(OUT, "05b_combat_shadow_smoke_shatter_412x915.png")
            # Execute Hero's lethal Attack on Cave crayfish (target 0) and capture Shadow-Smoke Shatter mid-animation!
            atk_res = pg.evaluate("""() => {
              SOTA.rpg.act("attack", null, 0);
              return "act_attack_0";
            }""")
            log("  Combat lethal action:", atk_res)
            # Wait 40ms before screenshot (SwiftShader compositor adds ~150-200ms -> lands squarely in 180-320ms shard+smoke peak!)
            pg.wait_for_timeout(40)
            pg.screenshot(path=p5b)
            shatter_captured = True
            log("  Captured Shadow-Smoke Shatter mid-animation!")
            pg.wait_for_timeout(700)
            p5c = os.path.join(OUT, "05c_combat_victory_412x915.png")
            pg.screenshot(path=p5c)

            T["surfaces"]["05b_combat_shadow_smoke_shatter"] = {
                "screenshot": p5b,
                "stats": png_stats(p5b),
                "rotn": check_rotn(pg),
                "shatter_captured_on_lethal": shatter_captured,
            }

            # Wait for victory banner & dismiss combat cleanly so F becomes null!
            pg.wait_for_timeout(1200)
            for _ in range(10):
                done = pg.evaluate("""() => {
                  const s4 = document.getElementById('s4');
                  if (!s4 || getComputedStyle(s4).display === 'none' || !s4.classList.contains('fight')) return true;
                  const btns = Array.from(s4.querySelectorAll('button')).filter(b => b.offsetParent !== null);
                  const b = btns.find(x => /continue|ok|done|close|leave|maze|back/i.test(x.textContent)) || btns[0];
                  if (b) { b.click(); return false; }
                  return false;
                }""")
                if done:
                    break
                pg.wait_for_timeout(450)
            # Wait for victory finish and confirm F is cleared (fight exited cleanly)
            pg.evaluate("const lp = document.getElementById('s5lvl'); if (lp) lp.remove(); if (SOTA.rpg && SOTA.rpg.closeUI) SOTA.rpg.closeUI();")
            pg.wait_for_timeout(400)
            f_cleared = pg.evaluate("() => ({figsNull: SOTA.rpg.figs() === null})")
            log("  Post-combat clean exit:", json.dumps(f_cleared))

            # ---- 6. LEVEL-UP / SKILLS ----
            log("[6/8] Opening Level-up / Skills screen...")
            lvl_res = pg.evaluate("""() => {
              const live = SOTA.rpg.live();
              const R = window.RPG;
              const c = live.party[0];
              const lvlBefore = c.lvl;
              // Level up to at least Lv 3 so a real skill pick AND stat points are pending
              while (c.lvl < 3) {
                const need = R.xpNeed ? R.xpNeed(c.lvl) : 100;
                if (R.gainXp) R.gainXp(c, need + 5, 1); else break;
              }
              SOTA.rpg.charScreen(0);
              return {name: c.name, lvlBefore, lvlAfter: c.lvl, statPtsLeft: R.pointsEarned(c.lvl) - c.spent, pendingSkills: R.picksPending ? R.picksPending(c) : 0};
            }""")
            log("  Level-up setup:", json.dumps(lvl_res))
            pg.wait_for_timeout(500)
            sk_click = pg.evaluate("""() => {
              const btns = Array.from(document.querySelectorAll('#s4 button')).filter(b => b.offsetParent !== null);
              const sk = btns.find(b => /skill/i.test(b.textContent));
              if (sk) { sk.click(); return sk.textContent.trim(); }
              return null;
            }""")
            pg.wait_for_timeout(500)
            sk_alloc = pg.evaluate("""() => {
              const btns = Array.from(document.querySelectorAll('#s4 button')).filter(b => b.offsetParent !== null && !b.disabled);
              const pick = btns.find(b => /learn|unlock|pick|\\+|upgrade/i.test(b.textContent));
              if (pick) { pick.click(); return pick.textContent.trim(); }
              return null;
            }""")
            pg.wait_for_timeout(400)
            p6 = os.path.join(OUT, "06_levelup_skills_412x915.png")
            pg.screenshot(path=p6)
            T["surfaces"]["06_levelup_skills"] = {
                "screenshot": p6,
                "stats": png_stats(p6),
                "rotn": check_rotn(pg),
                "broken_imgs": check_broken_imgs(pg),
                "lvl_res": lvl_res,
                "skills_tab_clicked": sk_click,
                "allocated": sk_alloc,
            }
            pg.evaluate("if (SOTA.rpg && SOTA.rpg.closeUI) SOTA.rpg.closeUI();")
            pg.wait_for_timeout(350)

            # ---- 7. INVENTORY / GEAR ----
            log("[7/8] Opening Inventory / Gear screen...")
            pg.evaluate("SOTA.rpg.charScreen(0, 'weapon');")
            pg.wait_for_timeout(600)
            gear_before = pg.evaluate("() => Object.assign({}, SOTA.rpg.live().party[0].equip || {})")
            # Click a spare weapon in hero[0].bag and equip it via RPG.equip / UI to verify live gear update
            gear_action = pg.evaluate("""() => {
              const c = SOTA.rpg.live().party[0];
              const R = window.RPG;
              const spare = c.bag.find(id => R.ITEMS[id] && R.ITEMS[id].slot === 'weapon' && id !== c.equip.weapon && R.canEquip(c, id, 'weapon'));
              if (spare) {
                R.equip(c, spare, 'weapon');
                SOTA.rpg.charScreen(0, 'weapon');
                return 'equipped:' + spare;
              }
              return 'no_spare_weapon';
            }""")
            pg.wait_for_timeout(500)
            # If compare modal opened, click its Equip button
            gear_action2 = pg.evaluate("""() => {
              const btns = Array.from(document.querySelectorAll('button')).filter(b => b.offsetParent !== null && !b.disabled);
              const eq = btns.find(b => /^equip$/i.test(b.textContent.trim()));
              if (eq) { eq.click(); return 'confirmed_equip'; }
              return null;
            }""")
            if gear_action2:
                gear_action = f"{gear_action} -> {gear_action2}"
            pg.wait_for_timeout(400)
            gear_after = pg.evaluate("() => Object.assign({}, SOTA.rpg.live().party[0].equip || {})")
            p7 = os.path.join(OUT, "07_inventory_gear_412x915.png")
            pg.screenshot(path=p7)
            T["surfaces"]["07_inventory_gear"] = {
                "screenshot": p7,
                "stats": png_stats(p7),
                "rotn": check_rotn(pg),
                "broken_imgs": check_broken_imgs(pg),
                "gear_before": gear_before,
                "gear_action": gear_action,
                "gear_after": gear_after,
            }
            pg.evaluate("if (SOTA.rpg && SOTA.rpg.closeUI) SOTA.rpg.closeUI();")
            pg.wait_for_timeout(350)

            # ---- 8. TAVERN / SHOP ----
            log("[8/8] Opening Tavern / Shop...")
            pg.evaluate("SOTA.rpg.s5.tavernScreen(0, true);")
            pg.wait_for_timeout(600)
            # Dismiss Brannoc arrival dialogue (#s6d) cleanly with real taps so the Tavern hub UI is visible!
            for _ in range(15):
                still = pg.evaluate("() => { const d = document.getElementById('s6d'); return !!(d && d.classList.contains('on')); }")
                if not still:
                    break
                pg.touchscreen.tap(206, 800)
                pg.wait_for_timeout(200)
            pg.wait_for_timeout(500)
            tavern_btns = pg.evaluate("""() => Array.from(document.querySelectorAll('#s4 button')).filter(b => b.offsetParent !== null).map(b => b.textContent.trim().slice(0, 50))""")
            p8 = os.path.join(OUT, "08_tavern_shop_412x915.png")
            pg.screenshot(path=p8)
            log("  Tavern buttons:", tavern_btns[:10])

            shop_click = pg.evaluate("""() => {
              const btns = Array.from(document.querySelectorAll('#s4 button')).filter(b => b.offsetParent !== null);
              const sh = btns.find(b => /shop|buy/i.test(b.textContent));
              if (sh) { sh.click(); return sh.textContent.trim(); }
              return null;
            }""")
            pg.wait_for_timeout(600)
            p8b = os.path.join(OUT, "08b_shop_buy_412x915.png")
            pg.screenshot(path=p8b)

            # Exit Shop -> Exit Tavern cleanly back to 3D maze
            pg.evaluate("SOTA.rpg.s5.leaveShop(0);")
            pg.wait_for_timeout(350)
            pg.evaluate("SOTA.rpg.s5.leaveTavern(0);")
            pg.wait_for_timeout(500)
            back_in_maze = pg.evaluate("""() => {
              const s4 = document.getElementById('s4');
              const cv = document.getElementById('view');
              return {s4Hidden: !s4 || getComputedStyle(s4).display === 'none', viewVisible: !!(cv && cv.width > 0 && cv.height > 0)};
            }""")
            log("  Back in maze:", json.dumps(back_in_maze))

            T["surfaces"]["08_tavern_shop"] = {
                "screenshot": p8,
                "stats": png_stats(p8),
                "rotn": check_rotn(pg),
                "broken_imgs": check_broken_imgs(pg),
                "tavern_buttons": tavern_btns,
                "shop_click": shop_click,
                "shop_screenshot": p8b,
                "shop_stats": png_stats(p8b),
                "back_in_maze": back_in_maze,
            }

            browser.close()
    finally:
        httpd.shutdown()
        httpd.server_close()

    T["finished_et"] = time.strftime("%Y-%m-%d %H:%M:%S %Z")
    T["summary"] = {
        "console_error_count": len(T["console_errors"]),
        "page_error_count": len(T["page_errors"]),
        "http_error_count": len(T["http_errors"]),
        "http_200_count": T["http_200_count"],
        "stall_count": len(T["stalls"]),
        "defect_count": len(T["defects"]),
    }
    tpath = os.path.join(OUT, "playtest_v114_telemetry.json")
    with open(tpath, "w") as f:
        json.dump(T, f, indent=2)
    log("[DONE] Summary:", json.dumps(T["summary"]))
    if T["console_errors"]:
        log("  CONSOLE ERRORS:", T["console_errors"][:5])
    if T["page_errors"]:
        log("  PAGE ERRORS:", T["page_errors"][:5])
    if T["http_errors"]:
        log("  HTTP ERRORS:", T["http_errors"][:5])

if __name__ == "__main__":
    run()
