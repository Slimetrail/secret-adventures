import json, time
from playwright.sync_api import sync_playwright
from probe_common import *
R = {"probe": "3b multi-kill via real fight resolution (hp poked to 1, then party Defend turns until foes fall) + FX frame capture", "shots": [], "rounds": [], "steps": {}}
def fs(pg):
    return pg.evaluate("(()=>{const f=SOTA.rpg.fight();return f?{over:f.over,turn:f.turn,m:f.m.map(m=>[m.n,m.hp]),p:f.p.map(c=>[c.name,c.hp]),ui:SOTA.rpg.ui()}:null})()")
def defend_all(pg, maxsteps=40):
    steps = 0
    for s in range(maxsteps):
        st = fs(pg)
        if not st or st["over"]: break
        nm = pg.locator('#fparty button.s4nl:not([disabled])')
        if nm.count() and nm.first.is_visible():
            bb = nm.first.bounding_box(); pg.touchscreen.tap(bb['x']+bb['width']/2, bb['y']+bb['height']/2); pg.wait_for_timeout(200)
        d = pg.locator('[data-cmd4=defend]')
        if d.count() and d.first.is_visible():
            bb = d.first.bounding_box(); pg.touchscreen.tap(bb['x']+bb['width']/2, bb['y']+bb['height']/2); steps += 1; pg.wait_for_timeout(350)
        else:
            pg.wait_for_timeout(300)
    return steps
with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=ARGS)
    c = new_ctx(b); pg = c.new_page(); mon = Mon(pg, "fx")
    pg.goto(BASE + "__qa_seed"); pg.evaluate("fix=>{for(const k in fix)localStorage.setItem(k,fix[k])}", FIX)
    boot(pg, saved=True)
    pg.evaluate("SOTA.rpg.live().party.forEach(c=>{c.hp=RPG.maxHp(c,1)*50;c.stats.con=99})")
    heap0 = pg.evaluate("performance.memory?performance.memory.usedJSHeapSize:null")
    for rnd, n in enumerate([3, 5, 6, 4, 6, 5]):
        pg.evaluate("SOTA.rpg.live().party.forEach(c=>{c.hp=9999})")
        pg.evaluate("n=>SOTA.rpg.startFight(Array.from({length:n},(_,k)=>RPG.makeMonster(4,k%%3,1,0,'normal')).map(m=>{m.hp=1;m.atk=0;return m}))" .replace("%%", "%"), n)
        pg.wait_for_timeout(1200)
        before = fs(pg)
        # record canvas frames during resolution via rAF sampling of fight canvas hash not needed; capture mid frames
        steps = defend_all(pg)
        pg.wait_for_timeout(300)
        if rnd == 1:
            R["shots"].append(shot(pg, "p3b_after_multikill_round1.png"))
        mid = fs(pg)
        # wait for FX to finish and result
        for _ in range(20):
            st = fs(pg)
            if st and st["over"]: break
            pg.wait_for_timeout(300)
        pg.wait_for_timeout(1500)
        after = fs(pg)
        closed = False
        for _ in range(8):
            if pg.evaluate("SOTA.storyOpen()"): skip_story(pg, 30); pg.wait_for_timeout(300)
            fd = pg.locator('#fdone')
            if fd.count() and fd.first.is_visible():
                bb = fd.first.bounding_box(); pg.touchscreen.tap(bb['x']+bb['width']/2, bb['y']+bb['height']/2); closed = True; pg.wait_for_timeout(600)
            if pg.evaluate("SOTA.rpg.ui()") != 'fight': break
            pg.wait_for_timeout(400)
        R["rounds"].append({"round": rnd, "n": n, "before": before, "defend_steps": steps, "after": after, "closed": closed, "ui_after": pg.evaluate("SOTA.rpg.ui()"), "story": pg.evaluate("SOTA.storyOpen()"), "heap": pg.evaluate("performance.memory?performance.memory.usedJSHeapSize:null")})
    # boss multi? skip. Rapid re-entry: start fight, kill via UI attack quickly, repeat 6x
    rapid = []
    for k in range(6):
        pg.evaluate("SOTA.rpg.live().party.forEach(c=>{c.hp=9999})")
        pg.evaluate("SOTA.rpg.startFight([RPG.makeMonster(1,0,1,0,'normal'),RPG.makeMonster(1,1,1,0,'normal'),RPG.makeMonster(1,2,1,0,'normal')].map(m=>{m.hp=1;return m}))")
        pg.wait_for_timeout(700)
        for t in range(30):
            st = fs(pg)
            if st and st["over"]: break
            nm = pg.locator('#fparty button.s4nl:not([disabled])')
            if nm.count() and nm.first.is_visible():
                bb = nm.first.bounding_box(); pg.touchscreen.tap(bb['x']+bb['width']/2, bb['y']+bb['height']/2); pg.wait_for_timeout(150)
            a = pg.locator('[data-cmd4=attack]')
            if a.count() and a.first.is_visible():
                bb = a.first.bounding_box(); pg.touchscreen.tap(bb['x']+bb['width']/2, bb['y']+bb['height']/2); pg.wait_for_timeout(150)
                tg = pg.locator('[data-tgt]:not([disabled])')
                if tg.count():
                    bb = tg.first.bounding_box(); pg.touchscreen.tap(bb['x']+bb['width']/2, bb['y']+bb['height']/2)
            else:
                defend_all(pg, 3)
            pg.wait_for_timeout(250)
        if k == 2:
            pg.wait_for_timeout(250)
            R["shots"].append(shot(pg, "p3b_rapid_refight_3.png"))
        st = fs(pg)
        for _ in range(8):
            if pg.evaluate("SOTA.storyOpen()"): skip_story(pg, 30); pg.wait_for_timeout(300)
            fd = pg.locator('#fdone')
            if fd.count() and fd.first.is_visible():
                bb = fd.first.bounding_box(); pg.touchscreen.tap(bb['x']+bb['width']/2, bb['y']+bb['height']/2); pg.wait_for_timeout(500)
            if pg.evaluate("SOTA.rpg.ui()") != 'fight': break
            pg.wait_for_timeout(300)
        rapid.append({"k": k, "end": st, "ui_after": pg.evaluate("SOTA.rpg.ui()")})
    R["steps"]["rapid_refights"] = rapid
    R["steps"]["heap"] = [heap0, pg.evaluate("performance.memory?performance.memory.usedJSHeapSize:null")]
    R["steps"]["canvases"] = pg.evaluate("document.querySelectorAll('canvas').length")
    f0 = pg.evaluate("SOTA.state()"); pg.evaluate("SOTA.act('right')"); pg.wait_for_timeout(400)
    R["steps"]["responsive_after"] = [f0, pg.evaluate("SOTA.state()")]
    R["shots"].append(shot(pg, "p3b_after_all.png"))
    sv = ls_all(pg); bad = []
    for k, v in sv.items():
        try: json.loads(v)
        except Exception:
            if k != "sota.party.active": bad.append(k)
    R["steps"]["save_invalid_json"] = bad
    R["steps"]["mon"] = mon.dump()
    c.close(); b.close()
json.dump(R, open(OUT + "/logs/probe3b_fx_real.json", "w"), indent=1, default=str)
print(json.dumps(R["rounds"], default=str)[:5000]); print(json.dumps(R["steps"], default=str)[:3000])
