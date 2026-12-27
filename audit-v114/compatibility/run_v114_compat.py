#!/usr/bin/env python3
"""WO-SA-V114-QA Compatibility Track: Secret Adventures v114, S24 Ultra portrait 412x915 DPR-2.
Read-only on repo files; writes only into audit-v114/compatibility/. Local ThreadingHTTPServer on 127.0.0.1:0,
headless /usr/bin/google-chrome via Playwright with SwiftShader WebGL2."""
import sys, os, json, time, threading, http.server, socketserver
from playwright.sync_api import sync_playwright
sys.path.insert(0, "/workspace/projects/secret-adventures/tests")
import splash_helper as SPL

ROOT = "/workspace/projects/secret-adventures"
OUT = os.path.join(ROOT, "audit-v114/compatibility")
VW, VH = 412, 915

class H(http.server.SimpleHTTPRequestHandler):
    def __init__(s, *a, **k): super().__init__(*a, directory=ROOT, **k)
    def log_message(s, *a): pass

MEASURE = r"""
() => {
  const VW = innerWidth, VH = innerHeight;
  const desc = e => e.tagName.toLowerCase() + (e.id ? '#' + e.id : '') + (typeof e.className === 'string' && e.className ? '.' + e.className.trim().split(/\s+/).slice(0,3).join('.') : '');
  const label = e => ((e.getAttribute('aria-label') || e.innerText || e.textContent || e.getAttribute('alt') || '') + '').trim().replace(/\s+/g,' ').slice(0,40);
  function chainVisible(e) {
    for (let n = e; n && n.nodeType === 1; n = n.parentElement) {
      const s = getComputedStyle(n);
      if (s.display === 'none' || s.visibility === 'hidden' || +s.opacity < 0.05) return false;
      if (n.hidden) return false;
    }
    return true;
  }
  function scrollableAncestor(e) {
    for (let n = e.parentElement; n && n !== document.body; n = n.parentElement) {
      const s = getComputedStyle(n);
      if (/(auto|scroll)/.test(s.overflowY + s.overflowX) && (n.scrollHeight > n.clientHeight + 2 || n.scrollWidth > n.clientWidth + 2)) return n;
    }
    const de = document.scrollingElement;
    if (de && de.scrollHeight > de.clientHeight + 2) return de;
    return null;
  }
  // visible rect after clipping by overflow ancestors and viewport
  function clipInfo(e) {
    const r = e.getBoundingClientRect();
    let L = r.left, T = r.top, R = r.right, B = r.bottom;
    const clippers = [];
    for (let n = e.parentElement; n; n = n.parentElement) {
      const s = getComputedStyle(n);
      const cx = s.overflowX !== 'visible', cy = s.overflowY !== 'visible';
      if (cx || cy) {
        const c = n.getBoundingClientRect();
        const nl = c.left + n.clientLeft, nt = c.top + n.clientTop, nr = nl + n.clientWidth, nb = nt + n.clientHeight;
        const scrollable = /(auto|scroll)/.test(s.overflowY) || /(auto|scroll)/.test(s.overflowX);
        if (cx) { L = Math.max(L, nl); R = Math.min(R, nr); }
        if (cy) { T = Math.max(T, nt); B = Math.min(B, nb); }
        clippers.push({by: desc(n), scrollable});
      }
    }
    L = Math.max(L, 0); T = Math.max(T, 0); R = Math.min(R, VW); B = Math.min(B, VH);
    const area = Math.max(0, r.width) * Math.max(0, r.height);
    const vis = Math.max(0, R - L) * Math.max(0, B - T);
    return {r, clippedPct: area > 0 ? +(100 * (1 - vis / area)).toFixed(2) : 0, clippers};
  }
  const sel = 'button, a[href], [role=button], input, select, textarea, .s4opt, .s4tab, .s5tab, .s4bi, h1, h2, h3, .s4title, .s4head, img, canvas, .s6t, .da-person, .s4card, [data-slot]';
  const all = [...document.querySelectorAll(sel)].filter(chainVisible).filter(e => { const r = e.getBoundingClientRect(); return r.width >= 1 && r.height >= 1; });
  const interactive = e => e.matches('button, a[href], [role=button], input, select, textarea, .s4opt, .s4bi, [data-slot]');
  const items = [];
  for (const e of all) {
    const ci = clipInfo(e);
    const r = ci.r;
    const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    let hit = 'offscreen';
    if (cx >= 0 && cy >= 0 && cx < VW && cy < VH) {
      const t = document.elementFromPoint(cx, cy);
      hit = t ? ((t === e || e.contains(t) || t.contains(e)) ? 'self' : 'covered:' + desc(t)) : 'none';
    }
    const sc = scrollableAncestor(e);
    items.push({el: desc(e), label: label(e), rect: [r.left, r.top, r.right, r.bottom].map(v => +v.toFixed(1)),
      clippedPct: ci.clippedPct, hit, interactive: interactive(e), img: e.tagName === 'IMG',
      scrollableAncestor: sc ? desc(sc) : null});
  }
  // on-screen, actually painted on top (centre hit self) items
  const shown = items.filter(i => i.hit === 'self');
  const clipped = shown.filter(i => i.clippedPct > 0.5);
  // scrollable content currently out of view (not a clip defect if reachable by scrolling)
  const scrollHidden = items.filter(i => i.hit !== 'self' && i.clippedPct > 0.5 && i.scrollableAncestor);
  // overlaps among shown interactive controls (same layer = both hit-test visible)
  const interEls = [];
  for (const e of all) { if (!interactive(e)) continue; const r = e.getBoundingClientRect(); const cx = r.left + r.width/2, cy = r.top + r.height/2;
    if (cx < 0 || cy < 0 || cx >= VW || cy >= VH) continue; const t = document.elementFromPoint(cx, cy); if (!(t && (t === e || e.contains(t)))) continue;
    if (r.width >= VW * 0.98 && r.height >= VH * 0.98) continue; interEls.push(e); }
  const inter = interEls.map(e => { const r = e.getBoundingClientRect(); return {el: desc(e), label: label(e), rect: [r.left, r.top, r.right, r.bottom], node: e}; });
  const overlaps = [];
  for (let a = 0; a < inter.length; a++) for (let b = a + 1; b < inter.length; b++) {
    if (interEls[a].contains(interEls[b]) || interEls[b].contains(interEls[a])) continue;
    const A = inter[a].rect, B = inter[b].rect;
    const w = Math.min(A[2], B[2]) - Math.max(A[0], B[0]), h = Math.min(A[3], B[3]) - Math.max(A[1], B[1]);
    if (w > 1 && h > 1) overlaps.push({a: inter[a].el + ' "' + inter[a].label + '"', b: inter[b].el + ' "' + inter[b].label + '"', area: +(w*h).toFixed(1), box: [Math.max(A[0],B[0]), Math.max(A[1],B[1]), Math.min(A[2],B[2]), Math.min(A[3],B[3])].map(v=>+v.toFixed(1))});
  }
  // interactive controls whose centre is covered by another element (occlusion), excluding hidden maze controls under opaque full screens is reported separately
  const occludedInteractive = items.filter(i => i.interactive && i.hit.startsWith('covered')).map(i => ({el: i.el, label: i.label, rect: i.rect, hit: i.hit}));
  const imgs = [...document.images].filter(chainVisible).map(im => { const r = im.getBoundingClientRect();
     const onscreen = r.width > 0 && r.height > 0 && r.right > 0 && r.bottom > 0 && r.left < VW && r.top < VH;
     return {src: (im.currentSrc || im.src).replace(location.origin + '/', ''), complete: im.complete, nw: im.naturalWidth, onscreen, rect: [r.left, r.top, r.right, r.bottom].map(v => +v.toFixed(1))}; }).filter(x => x.onscreen);
  const broken = imgs.filter(x => !(x.complete && x.nw > 0));
  // background images of visible big panels (check URL loaded later via HTTP log)
  return {viewport: [VW, VH], dpr: devicePixelRatio, shownCount: shown.length, shownInteractive: inter.length,
    clipped, clippedCount: clipped.length, maxClippedPct: clipped.reduce((m, i) => Math.max(m, i.clippedPct), 0),
    scrollHidden: scrollHidden.map(i => ({el: i.el, label: i.label, rect: i.rect, clippedPct: i.clippedPct, in: i.scrollableAncestor})),
    overlaps, overlapCount: overlaps.length, occludedInteractive, imgsVisible: imgs.length, brokenImgs: broken,
    shown: shown.map(i => ({el: i.el, label: i.label, rect: i.rect, clippedPct: i.clippedPct}))};
}
"""

R = {"work_order": "WO-SA-V114-QA", "viewport": "412x915 DPR-2", "started_et": time.strftime("%Y-%m-%d %H:%M:%S %Z"), "surfaces": {}, "nav": []}
console_errors, console_warnings, canvas_warnings, page_errors, http_bad, failed, responses = [], [], [], [], [], [], []

def nav(msg):
    R["nav"].append(msg); print(msg, flush=True)

def settle(pg, ms=1200):
    pg.wait_for_timeout(ms)

def capture(pg, key, fname, extra=None):
    settle(pg, 600)
    pg.screenshot(path=os.path.join(OUT, fname))
    m = pg.evaluate(MEASURE)
    m["screenshot"] = fname
    m["state"] = pg.evaluate("({ui: SOTA.rpg && SOTA.rpg.ui ? SOTA.rpg.ui() : null, story: SOTA.storyOpen ? SOTA.storyOpen() : null, pos: SOTA.state ? SOTA.state() : null, party: (SOTA.rpg && SOTA.rpg.live && SOTA.rpg.live()) ? SOTA.rpg.live().party.map(c=>c.name) : null})")
    if extra: m.update(extra)
    R["surfaces"][key] = m
    nav(f"{key}: shown={m['shownCount']} clipped={m['clippedCount']} overlaps={m['overlapCount']} brokenImgs={len(m['brokenImgs'])} imgs={m['imgsVisible']} state={m['state']}")
    return m

def tap_story(pg, limit=80):
    n = 0
    while n < limit and pg.evaluate("SOTA.storyOpen ? SOTA.storyOpen() : false"):
        pg.touchscreen.tap(206, 800); pg.wait_for_timeout(650); n += 1
    return n

def main():
    srv = socketserver.ThreadingTCPServer(("127.0.0.1", 0), H); srv.daemon_threads = True
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    base = f"http://127.0.0.1:{srv.server_address[1]}/"
    R["server"] = base
    try:
        with sync_playwright() as p:
            b = p.chromium.launch(executable_path="/usr/bin/google-chrome", headless=True,
                                  args=["--use-gl=angle", "--use-angle=swiftshader", "--enable-webgl", "--ignore-gpu-blocklist"])
            R["chrome"] = b.version
            c = b.new_context(viewport={"width": VW, "height": VH}, device_scale_factor=2, has_touch=True, is_mobile=True)
            pg = c.new_page()
            def on_console(m):
                t = m.text
                if m.type == "error": console_errors.append(t[:300])
                elif m.type == "warning":
                    console_warnings.append(t[:300])
                    if "Canvas2D" in t or "canvas2d" in t or "willReadFrequently" in t: canvas_warnings.append(t[:300])
            pg.on("console", on_console)
            pg.on("pageerror", lambda e: page_errors.append(str(e)[:300]))
            pg.on("response", lambda r: (responses.append(r.status), http_bad.append({"url": r.url.replace(base, ""), "status": r.status}) if r.status >= 400 else None))
            pg.on("requestfailed", lambda r: failed.append({"url": r.url.replace(base, ""), "failure": r.failure}))

            pg.goto(base + "index.html")
            pg.wait_for_function("window.SOTA && SOTA.rpg", timeout=20000)
            R["sw_cache_hint"] = pg.evaluate("navigator.serviceWorker ? 'sw-available' : 'no-sw'")
            # splash
            SPL.pass_splash(pg)
            pg.wait_for_function("SOTA.intro.titleOpen()", timeout=10000)
            settle(pg, 1500)
            # 1 Title
            capture(pg, "01_title", "01_title.png", {"titleButtons": pg.evaluate("""() => ['ititle-load','ititle-new'].concat([]).map(id => { const e = document.getElementById(id); const r = e.getBoundingClientRect(); return [id, r.x, r.y, r.width, r.height]; }).concat([...document.querySelectorAll('#ititle .iapp button')].map(e => { const r = e.getBoundingClientRect(); const t = document.elementFromPoint(r.x + r.width/2, r.y + r.height/2); return [e.className + ' "' + e.textContent.trim() + '"', +r.x.toFixed(1), +r.y.toFixed(1), +r.width.toFixed(1), +r.height.toFixed(1), t ? (e.contains(t) ? 'hit:self' : 'hit:' + (t.id || t.className)) : 'none']; }))""")})
            # 2 Intro: New Game -> creation -> confirm -> sick-dad intro
            pg.evaluate("document.getElementById('ititle-new').click()")
            pg.wait_for_function("SOTA.rpg.ui() === 'create'", timeout=10000); settle(pg, 1200)
            capture(pg, "02a_creation_initial", "02a_creation_initial.png")
            pg.evaluate("document.querySelector('[data-skill]').scrollIntoView({block:'center'})"); settle(pg, 500)
            pg.evaluate("document.querySelector('[data-skill]').click()"); settle(pg, 300)
            for k in range(12):
                if not pg.evaluate("() => { const b=[...document.querySelectorAll('.s4pm:not(.off)')].filter(x=>x.textContent.trim()==='+')[0]; if (b) { b.click(); return true; } return false; }"): break
                pg.wait_for_timeout(120)
            capture(pg, "02b_creation_scrolled", "02b_creation_scrolled.png")
            pg.evaluate("document.getElementById('s4').scrollTop = document.getElementById('s4').scrollHeight"); settle(pg, 600)
            capture(pg, "02d_creation_bottom", "02d_creation_bottom.png")
            pg.evaluate("document.getElementById('ccgo').click()"); settle(pg, 1500)
            if pg.evaluate("SOTA.rpg.ui()") == "create":
                pg.evaluate("document.getElementById('ccgo').click()"); settle(pg, 1500)
            pg.wait_for_function("SOTA.storyOpen && SOTA.storyOpen()", timeout=15000); settle(pg, 1500)
            capture(pg, "02_intro", "02_intro.png", {"introText": pg.evaluate("(document.getElementById('s6d')||{}).innerText || ''")})
            n = tap_story(pg); nav(f"intro advanced with {n} taps; storyOpen={pg.evaluate('SOTA.storyOpen()')}")
            settle(pg, 2000)
            capture(pg, "02c_cave_tap_to_begin", "02c_cave_tap_to_begin.png")
            pg.touchscreen.tap(206, 450)
            pg.wait_for_function("!SOTA.intro.caveOpen()", timeout=10000); settle(pg, 2500)
            # 3 Maze + camp signpost: stand at (0,45) facing S shows wooden Safe sign + lantern
            pg.evaluate("SOTA.setAnim && SOTA.setAnim(false)")
            pg.evaluate("SOTA.teleport(0, 46, 0)"); settle(pg, 1500)
            capture(pg, "03a_maze_entrance", "03a_maze_entrance.png")
            pg.evaluate("SOTA.teleport(0, 45, 2)"); settle(pg, 1800)
            try:
                pg.wait_for_function("window.SOTA_GL && SOTA_GL.paintedStatus().sign === true", timeout=15000)
            except Exception as e:
                nav("sign upload wait failed: " + str(e)[:100])
            capture(pg, "03_maze_camp", "03_maze_camp.png", {"paintedStatus": pg.evaluate("window.SOTA_GL ? SOTA_GL.paintedStatus() : null"),
                    "gl": pg.evaluate("(() => { const c = document.getElementById('view'); const g = c.getContext('webgl2'); if (!g) return null; const d = g.getExtension('WEBGL_debug_renderer_info'); return {webgl2: g instanceof WebGL2RenderingContext, renderer: d ? g.getParameter(d.UNMASKED_RENDERER_WEBGL) : g.getParameter(g.RENDERER), backing: [c.width, c.height]}; })()")})
            # camp screen (dialogue candidate)
            pg.evaluate("document.getElementById('s5here') && document.getElementById('s5here').click()"); settle(pg, 2000)
            if pg.evaluate("SOTA.rpg.ui()") != "camp":
                pg.evaluate("SOTA.rpg.s5.campScreen(0)"); settle(pg, 2000)
            capture(pg, "04a_camp_screen", "04a_camp_screen.png")
            pg.evaluate("SOTA.rpg.closeUI()"); settle(pg, 800)
            # tavern visits to build a 4-hero party
            for t in range(4):
                pg.evaluate(f"SOTA.teleport(...MAZE.taverns[{t}], 0)"); settle(pg, 800)
                pg.evaluate(f"SOTA.onArchBump({t})"); settle(pg, 2000)
                if t == 0:
                    da_seen = []
                    for j in range(14):
                        d = pg.evaluate("({story: SOTA.storyOpen(), stages: document.querySelectorAll('.da-stage').length, persons: [...document.querySelectorAll('.da-person')].map(p => [p.dataset.character, p.className, [...p.querySelectorAll('img')].map(i => (i.getAttribute('src')||'').split('/').slice(-2).join('/'))]), text: ((document.getElementById('s6d')||{}).innerText||'').slice(0,120)})")
                        da_seen.append(d)
                        if d["persons"] and not any(x.get("shot") for x in da_seen):
                            capture(pg, "04_dialogue", "04_dialogue.png", {"dialogueArt": d, "line": j}); da_seen[-1]["shot"] = True
                        if not d["story"]: break
                        pg.touchscreen.tap(206, 800); pg.wait_for_timeout(800)
                    R["dialogue_scan_tavern0"] = da_seen
                    if "04_dialogue" not in R["surfaces"]:
                        capture(pg, "04_dialogue", "04_dialogue.png", {"dialogueArt": pg.evaluate("({stages: document.querySelectorAll('.da-stage').length, persons: document.querySelectorAll('.da-person').length, personImgs: [...document.querySelectorAll('.da-person img')].map(i => i.getAttribute('src')), text: ((document.getElementById('s6d')||{}).innerText||'').slice(0,200)})")})
                k = tap_story(pg); settle(pg, 1500)
                nav(f"tavern {t}: story taps {k}, ui={pg.evaluate('SOTA.rpg.ui()')}, party={pg.evaluate('JSON.stringify(SOTA.rpg.live().party.map(c=>c.name))')}")
                if t == 0:
                    if pg.evaluate("SOTA.rpg.ui()") != "tavern":
                        pg.evaluate("document.getElementById('s5here') && document.getElementById('s5here').click()"); settle(pg, 2000)
                    if pg.evaluate("SOTA.rpg.ui()") != "tavern":
                        pg.evaluate("SOTA.rpg.s5.tavernScreen(0, false)"); settle(pg, 2000)
                    nav(f"tavern screen ui={pg.evaluate('SOTA.rpg.ui()')}")
                    capture(pg, "07_tavern_shop", "07_tavern_shop.png")
                    # shop
                    shop = pg.evaluate("""() => { const b = [...document.querySelectorAll('#s4 button')].find(x => /buy|shop|wares|trade/i.test(x.textContent)); if (b) { b.click(); return b.textContent.trim(); } return null; }""")
                    settle(pg, 1800)
                    if not str(pg.evaluate("SOTA.rpg.ui()")).startswith("shop") and pg.evaluate("SOTA.rpg.ui()") != "buy":
                        pg.evaluate("SOTA.rpg.s5.buyScreen(0)"); settle(pg, 1800)
                    nav(f"shop open via: {shop}; ui={pg.evaluate('SOTA.rpg.ui()')}")
                    capture(pg, "07b_shop", "07b_shop.png", {"openedVia": shop})
                pg.evaluate("SOTA.rpg.closeUI()"); settle(pg, 600)
                tap_story(pg); settle(pg, 600)
                pg.evaluate("SOTA.rpg.closeUI()"); settle(pg, 600)
            nav(f"party after taverns: {pg.evaluate('JSON.stringify(SOTA.rpg.live().party.map(c=>c.name))')}")
            # 6 Inventory / Gear via Party button
            pg.evaluate("SOTA.teleport(0, 50, 0)"); settle(pg, 1000)
            pg.evaluate("document.getElementById('partyb').click()"); settle(pg, 1800)
            nav(f"party screen ui={pg.evaluate('SOTA.rpg.ui()')}")
            capture(pg, "06a_party", "06a_party.png")
            opened = pg.evaluate("""() => { const c = document.querySelector('#s4 .s4card'); if (c) { c.click(); return 'card'; } return null; }""")
            settle(pg, 1800)
            if pg.evaluate("SOTA.rpg.ui()") in (None, "party"):
                pg.evaluate("SOTA.rpg.equipScreen && SOTA.rpg.equipScreen(0)"); settle(pg, 1500)
            nav(f"gear via {opened}; ui={pg.evaluate('SOTA.rpg.ui()')}")
            capture(pg, "06_inventory_gear", "06_inventory_gear.png")
            pg.evaluate("SOTA.rpg.closeUI()"); settle(pg, 800)
            tap_story(pg)
            # 5 Combat
            pg.evaluate("SOTA.rpg.startFight([RPG.makeMonster(1, 0, 1, 0, 'normal'), RPG.makeMonster(1, 4, 1, 0, 'normal')])"); settle(pg, 3000)
            nav(f"fight ui={pg.evaluate('SOTA.rpg.ui()')} fight={pg.evaluate('!!SOTA.rpg.fight()')}")
            for w in range(20):
                if pg.evaluate("document.querySelectorAll('#fbot button').length") > 0: break
                pg.wait_for_timeout(500)
            settle(pg, 1500)
            capture(pg, "05_combat", "05_combat.png", {"fbotButtons": pg.evaluate("[...document.querySelectorAll('#fbot button')].map(b => b.textContent.trim().slice(0,30))"), "fight": pg.evaluate("(() => { const f = SOTA.rpg.fight(); return f ? {mons: (f.mons || f.enemies || []).map(m => m.name || m.n), party: SOTA.rpg.live().party.map(c => c.name)} : null; })()")})
            b.close()
    finally:
        srv.shutdown(); srv.server_close()
    R["runtime"] = {"console_errors": console_errors, "page_errors": page_errors, "http_4xx_5xx": http_bad, "failed_requests": failed,
                    "canvas2d_warnings": canvas_warnings, "console_warnings_all": console_warnings, "responses_total": len(responses)}
    R["finished_et"] = time.strftime("%Y-%m-%d %H:%M:%S %Z")
    with open(os.path.join(OUT, "compat_v114_results.json"), "w") as f: json.dump(R, f, indent=1)
    print(json.dumps(R["runtime"], indent=1)[:3000])

if __name__ == "__main__":
    main()
