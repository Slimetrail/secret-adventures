import json, time
from playwright.sync_api import sync_playwright
from probe_common import *
R = {"probe": "1b offline reload then Continue into game (partial and full)", "cases": {}}
def title_continue(pg):
    info = pg.evaluate("[...document.querySelectorAll('button')].filter(b=>b.textContent.trim()==='Continue').map(b=>{const r=b.getBoundingClientRect();return {vis:b.offsetParent!==null,x:r.x+r.width/2,y:r.y+r.height/2}})")
    for it in info:
        if it["vis"]:
            pg.touchscreen.tap(it["x"], it["y"]); break
    pg.wait_for_timeout(2500)
    if pg.evaluate("SOTA.intro.titleOpen()"):
        pg.evaluate("SOTA.intro.longPress()"); pg.wait_for_timeout(2500)
    return info
def _valid(v):
    try: json.loads(v); return True
    except Exception: return False
with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=ARGS)
    for case in ("partial", "full"):
        c = new_ctx(b); pg = c.new_page(); mon = Mon(pg, case)
        pg.goto(BASE + "__qa_seed"); pg.evaluate("fix=>{for(const k in fix)localStorage.setItem(k,fix[k])}", FIX)
        boot(pg, saved=True)
        pg.evaluate("SOTA_OFFLINE.start()")
        t0 = time.time()
        while time.time() - t0 < 300:
            st = pg.evaluate("SOTA_OFFLINE.status()")
            if case == "partial" and st["cached"] >= 60 and st["downloading"]:
                pg.evaluate("SOTA_OFFLINE.cancel()"); pg.wait_for_timeout(1500); break
            if st["done"] or (not st["downloading"] and time.time() - t0 > 3): break
            pg.wait_for_timeout(500)
        res = {"status_before_offline": pg.evaluate("SOTA_OFFLINE.status()"), "caches": caches_info(pg)}
        before = ls_all(pg)
        mon.offline = True; c.set_offline(True)
        pg.goto(BASE + "index.html", wait_until="domcontentloaded", timeout=120000)
        wait_js(pg, "window.SOTA&&SOTA.rpg", 60000); SPL.pass_splash(pg, timeout=60000); pg.wait_for_timeout(1500)
        res["reload_title"] = pg.evaluate("SOTA.intro.titleOpen()")
        res["controller"] = pg.evaluate("!!navigator.serviceWorker.controller")
        res["continue_buttons"] = title_continue(pg)
        res["title_after_continue"] = pg.evaluate("SOTA.intro.titleOpen()")
        res["state"] = pg.evaluate("SOTA.state()")
        res["party"] = pg.evaluate("SOTA.rpg.live()?SOTA.rpg.live().party.map(c=>c.name):null")
        res["shot_after_continue"] = shot(pg, "p1b_%s_offline_after_continue.png" % case)
        f0 = pg.evaluate("SOTA.state()")
        pg.evaluate("SOTA.act('right')"); pg.wait_for_timeout(700)
        pg.evaluate("SOTA.act('fwd')"); pg.wait_for_timeout(900)
        res["state_after_turn_fwd"] = pg.evaluate("SOTA.state()")
        res["shot_after_walk"] = shot(pg, "p1b_%s_offline_after_walk.png" % case)
        # open party screen offline to exercise gear art
        try:
            tap(pg, '#partyb'); pg.wait_for_timeout(1200)
            res["ui_party"] = pg.evaluate("SOTA.rpg.ui()")
            res["shot_party"] = shot(pg, "p1b_%s_offline_party.png" % case)
        except Exception as e:
            res["party_err"] = str(e)[:200]
        after = ls_all(pg)
        res["save_compare"] = {k: ("same" if before.get(k) == after.get(k) else "changed") for k in before}
        diffs = {}
        for k in before:
            if before[k] != after.get(k):
                try:
                    a, bb = json.loads(before[k]), json.loads(after[k])
                    if isinstance(a, dict) and isinstance(bb, dict):
                        diffs[k] = {kk: [a.get(kk) if not isinstance(a.get(kk), str) or len(a.get(kk)) < 60 else "str", bb.get(kk) if not isinstance(bb.get(kk), str) or len(bb.get(kk)) < 60 else "str"] for kk in set(a) | set(bb) if a.get(kk) != bb.get(kk)}
                except Exception as e:
                    diffs[k] = "unparsable " + str(e)
        res["save_diffs"] = diffs
        res["save_json_valid"] = all(_valid(v) for v in [after.get(k) for k in after])
        res["broken_images"] = pg.evaluate("[...document.images].filter(i=>i.complete&&i.naturalWidth===0).map(i=>i.src).slice(0,20)")
        res["canvas_count"] = pg.evaluate("document.querySelectorAll('canvas').length")
        res["mon"] = mon.dump()
        R["cases"][case] = res
        c.close()
    b.close()
json.dump(R, open(OUT + "/logs/probe1b_offline_continue.json", "w"), indent=1, default=str)
print(json.dumps(R, indent=1, default=str)[:8000])
