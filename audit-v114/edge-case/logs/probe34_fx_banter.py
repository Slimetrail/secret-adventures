import json, time
from playwright.sync_api import sync_playwright
from probe_common import *
OUTJ = {}
def fight_state(pg):
    return pg.evaluate("(()=>{const f=SOTA.rpg.fight();return f?{over:f.over,m:f.m.map(m=>[m.n,m.hp,m.max,!!m.boss]),ui:SOTA.rpg.ui(),result:(document.getElementById('s4')||{dataset:{}}).dataset.result||null}:null})()")
def heap(pg):
    try: return pg.evaluate("performance.memory?performance.memory.usedJSHeapSize:null")
    except Exception: return None

P3 = {"probe": "3 rapid/multi-kill Shadow-Smoke Shatter death FX", "shots": [], "steps": {}, "rounds": []}
P4 = {"probe": "4 rapid Dialogue Phase 2 banter skips/advances/unlocks (zone 4 camp + tavern)", "shots": [], "steps": {}, "rounds": []}

def kill_round(pg, label, n, boss=False, shots=None):
    mons = "Array.from({length:%d},(_,k)=>RPG.makeMonster(%d,k%%3,1,0,'normal'))" % (n, 4 if not boss else 5)
    pg.evaluate("SOTA.rpg.startFight(%s.map(m=>{m.hp=m.max=1;return m}))" % mons)
    pg.wait_for_timeout(900)
    st0 = fight_state(pg)
    if shots: P3["shots"].append(shot(pg, shots[0]))
    # lethal: set all monster hp 0 in the same JS turn (simultaneous multi-kill), presentation FX follows
    t0 = time.time()
    pg.evaluate("(()=>{const f=SOTA.rpg.fight();f.m.forEach(m=>{m.hp=0});})()")
    frames = []
    for k in range(14):
        pg.wait_for_timeout(90)
        frames.append(round(time.time()-t0, 2))
        if shots and k == 3: P3["shots"].append(shot(pg, shots[1]))
    pg.wait_for_timeout(1200)
    st1 = fight_state(pg)
    res = {"label": label, "n": n, "before": st0, "after": st1, "heap": heap(pg)}
    if shots: P3["shots"].append(shot(pg, shots[2]))
    # close fight if over
    closed = False
    for _ in range(6):
        if pg.evaluate("SOTA.storyOpen()"):
            skip_story(pg, 30); pg.wait_for_timeout(300)
        if pg.locator('#fdone').count() and pg.locator('#fdone').first.is_visible():
            tap(pg, '#fdone'); closed = True; pg.wait_for_timeout(500)
        if pg.evaluate("SOTA.rpg.ui()") != 'fight': break
        pg.wait_for_timeout(400)
    res["closed"] = closed; res["ui_after_close"] = pg.evaluate("SOTA.rpg.ui()")
    res["story_after"] = pg.evaluate("SOTA.storyOpen()")
    return res

with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=ARGS)
    # ---------- Probe 4 first on zone-4 save (party of 3) then reuse? separate sessions ----------
    c = new_ctx(b); pg = c.new_page(); mon = Mon(pg, "banter")
    pg.goto(BASE + "__qa_seed"); pg.evaluate("fix=>{for(const k in fix)localStorage.setItem(k,fix[k])}", FIX)
    boot(pg, saved=True)
    P4["steps"]["loaded"] = pg.evaluate("({state:SOTA.state(),party:SOTA.rpg.live().party.map(c=>[c.name,c.race,c.cls])})")
    P4["steps"]["save_loaded"] = ls_all(pg)
    tap(pg, 'text=Camp 26'); pg.wait_for_timeout(1000)
    P4["steps"]["camp_ui"] = pg.evaluate("SOTA.rpg.ui()")
    total_taps = 0; opened = 0; stuck = []; lines_seen = []
    for rnd in range(8):
        if pg.evaluate("SOTA.rpg.ui()") != 'camp':
            # try get back to camp
            if pg.locator('text=Camp 26').count() and pg.locator('text=Camp 26').first.is_visible():
                tap(pg, 'text=Camp 26'); pg.wait_for_timeout(600)
        tap(pg, '[data-tab=save]'); pg.wait_for_timeout(500)
        slot = '[data-saveSlot="%d"]' % (rnd % 4)
        if pg.locator(slot).count(): tap(pg, slot); pg.wait_for_timeout(500)
        # overwrite confirm?
        for sel in ['[data-saveconfirm]', '[data-overwrite]', 'text=Overwrite', 'text=Yes']:
            try:
                l = pg.locator(sel)
                if l.count() and l.first.is_visible(): tap(pg, sel); pg.wait_for_timeout(400); break
            except Exception: pass
        for _ in range(10):
            if pg.evaluate("SOTA.storyOpen()"): break
            pg.wait_for_timeout(200)
        so = pg.evaluate("SOTA.storyOpen()")
        if so: opened += 1
        if rnd == 0:
            P4["shots"].append(shot(pg, "p4_camp_save_banter_open.png"))
            P4["steps"]["after_first_save_dom"] = pg.evaluate("[...document.querySelectorAll('button')].filter(b=>b.offsetParent).map(b=>[JSON.stringify(b.dataset),b.textContent.trim().slice(0,30)])")
        # rapid spam taps on dialogue box: 12 taps at ~60 ms, including while typing
        taps = 0
        for k in range(14):
            if not pg.evaluate("SOTA.storyOpen()"): break
            ln = pg.evaluate("SOTA.rpg.s6.line()")
            lines_seen.append(ln)
            pg.touchscreen.tap(206, 820); taps += 1; pg.wait_for_timeout(60)
        total_taps += taps
        # then paced advances until closed
        paced = 0
        for k in range(40):
            if not pg.evaluate("SOTA.storyOpen()"): break
            pg.touchscreen.tap(206, 820); paced += 1; pg.wait_for_timeout(450)
        still = pg.evaluate("SOTA.storyOpen()")
        if still: stuck.append(rnd)
        P4["rounds"].append({"round": rnd, "banter_opened": so, "spam_taps": taps, "paced_taps": paced, "still_open_after": still, "ui": pg.evaluate("SOTA.rpg.ui()"), "line": pg.evaluate("SOTA.rpg.s6.line()")})
        if rnd == 3: P4["shots"].append(shot(pg, "p4_after_round3_spam.png"))
        # leave save picker if open
        for _ in range(3):
            if pg.evaluate("SOTA.rpg.ui()") in ('camp', None): break
            bk = pg.locator('#s4 .s4back, button:has-text("Back")')
            if bk.count() and bk.first.is_visible():
                bb = bk.first.bounding_box(); pg.touchscreen.tap(bb['x']+bb['width']/2, bb['y']+bb['height']/2); pg.wait_for_timeout(400)
            else: break
    P4["steps"]["camp_rounds_opened"] = opened
    P4["steps"]["total_spam_taps"] = total_taps
    P4["steps"]["stuck_rounds"] = stuck
    P4["steps"]["lines_seen_sample"] = lines_seen[:12]
    P4["steps"]["distinct_lines"] = len({json.dumps(l, sort_keys=True) for l in lines_seen})
    P4["shots"].append(shot(pg, "p4_after_8_camp_rounds.png"))
    # rapid UI open/close stress (unlock/transition churn)
    for k in range(10):
        if pg.evaluate("SOTA.rpg.ui()") == 'camp':
            tap(pg, '[data-tab=return]', 60)
        if pg.locator('text=Camp 26').count() and pg.locator('text=Camp 26').first.is_visible():
            tap(pg, 'text=Camp 26', 60)
    P4["steps"]["ui_after_camp_churn"] = pg.evaluate("SOTA.rpg.ui()")
    P4["steps"]["story_after_camp_churn"] = pg.evaluate("SOTA.storyOpen()")
    sv = ls_all(pg)
    bad = []
    for k, v in sv.items():
        if k.startswith("sota."):
            try: json.loads(v)
            except Exception:
                if k not in ("sota.party.active", "sota.hud"): bad.append(k)
    P4["steps"]["save_keys_after"] = sorted(sv)
    P4["steps"]["save_invalid_json"] = bad
    try:
        sp = json.loads(sv.get("sota.party") or "null")
        P4["steps"]["story_seen_count"] = len((sp or {}).get("story", {}).get("seen", {}) or {})
        P4["steps"]["party_valid_v"] = (sp or {}).get("v")
    except Exception as e:
        P4["steps"]["party_parse_err"] = str(e)
    # reload and verify persistence
    pg.reload(wait_until="domcontentloaded", timeout=120000); wait_js(pg, "window.SOTA&&SOTA.rpg"); SPL.pass_splash(pg, timeout=60000); pg.wait_for_timeout(800)
    boot_saved_title = pg.evaluate("SOTA.intro.titleOpen()")
    if boot_saved_title:
        try: tap(pg, "text=Continue")
        except Exception: pass
        pg.wait_for_timeout(1200)
        if pg.evaluate("SOTA.intro.titleOpen()"): pg.evaluate("SOTA.intro.longPress()")
        pg.wait_for_timeout(1500)
    P4["steps"]["after_reload"] = pg.evaluate("({state:SOTA.state(),party:SOTA.rpg.live()?SOTA.rpg.live().party.map(c=>c.name):null,story:SOTA.storyOpen(),ui:SOTA.rpg.ui()})")
    P4["shots"].append(shot(pg, "p4_after_reload_persist.png"))
    # input not soft-locked: turn
    f0 = pg.evaluate("SOTA.state().f"); pg.evaluate("SOTA.act('right')"); pg.wait_for_timeout(400)
    P4["steps"]["turn_responsive"] = [f0, pg.evaluate("SOTA.state().f")]
    P4["steps"]["mon"] = mon.dump()
    c.close()
    json.dump(P4, open(OUT + "/logs/probe4_banter.json", "w"), indent=1, default=str)

    # ---------- Probe 3 ----------
    c = new_ctx(b); pg = c.new_page(); mon = Mon(pg, "fx")
    pg.goto(BASE + "__qa_seed"); pg.evaluate("fix=>{for(const k in fix)localStorage.setItem(k,fix[k])}", FIX)
    boot(pg, saved=True)
    P3["steps"]["loaded"] = pg.evaluate("({state:SOTA.state(),party:SOTA.rpg.live().party.map(c=>c.name)})")
    P3["steps"]["heap_start"] = heap(pg)
    plan = [("multi3", 3), ("multi5", 5), ("multi6", 6), ("multi4", 4), ("multi5b", 5), ("multi3b", 3), ("multi6b", 6), ("multi5c", 5)]
    for idx, (lab, n) in enumerate(plan):
        shots = ("p3_multikill_before.png", "p3_multikill_shatter_mid.png", "p3_multikill_after.png") if idx == 1 else None
        try:
            r = kill_round(pg, lab, n, shots=shots)
        except Exception as e:
            r = {"label": lab, "error": str(e)[:300]}
        P3["rounds"].append(r)
    # rapid consecutive: one fight, kill monsters one by one quickly via attack if possible; approximate by sequential hp=0 with delays
    pg.evaluate("SOTA.rpg.startFight(Array.from({length:6},(_,k)=>RPG.makeMonster(4,k%3,1,0,'normal')).map(m=>{m.hp=m.max=50;return m}))")
    pg.wait_for_timeout(800)
    seqk = []
    for k in range(6):
        pg.evaluate("k=>{const f=SOTA.rpg.fight();if(f.m[k])f.m[k].hp=0}", k)
        pg.wait_for_timeout(180)
        seqk.append(fight_state(pg))
    pg.wait_for_timeout(1500)
    P3["shots"].append(shot(pg, "p3_rapid_sequential_kills_after.png"))
    P3["steps"]["sequential_kills"] = seqk
    for _ in range(6):
        if pg.evaluate("SOTA.storyOpen()"): skip_story(pg, 30)
        if pg.locator('#fdone').count() and pg.locator('#fdone').first.is_visible(): tap(pg, '#fdone'); pg.wait_for_timeout(500)
        if pg.evaluate("SOTA.rpg.ui()") != 'fight': break
        pg.wait_for_timeout(400)
    P3["steps"]["ui_after_sequential"] = pg.evaluate("SOTA.rpg.ui()")
    # real combat kill via UI attack on 1-hp monster
    try:
        pg.evaluate("SOTA.rpg.startFight([RPG.makeMonster(1,0,1,0,'normal')].map(m=>{m.hp=1;return m}))"); pg.wait_for_timeout(800)
        for t in range(12):
            st = fight_state(pg)
            if st and (st["over"] or st["m"][0][1] <= 0): break
            nm = pg.locator('#fparty button.s4nl:not([disabled])')
            if nm.count(): 
                bb = nm.first.bounding_box(); pg.touchscreen.tap(bb['x']+bb['width']/2, bb['y']+bb['height']/2); pg.wait_for_timeout(250)
            if pg.locator('[data-cmd4=attack]').count():
                tap(pg, '[data-cmd4=attack]', 250)
                if pg.locator('[data-tgt="0"]').count(): tap(pg, '[data-tgt="0"]', 250)
            pg.wait_for_timeout(500)
        pg.wait_for_timeout(300)
        P3["shots"].append(shot(pg, "p3_ui_attack_kill.png"))
        P3["steps"]["ui_attack_kill"] = fight_state(pg)
    except Exception as e:
        P3["steps"]["ui_attack_kill_err"] = str(e)[:300]
    for _ in range(6):
        if pg.evaluate("SOTA.storyOpen()"): skip_story(pg, 30)
        if pg.locator('#fdone').count() and pg.locator('#fdone').first.is_visible(): tap(pg, '#fdone'); pg.wait_for_timeout(500)
        if pg.evaluate("SOTA.rpg.ui()") != 'fight': break
        pg.wait_for_timeout(400)
    P3["steps"]["ui_final"] = pg.evaluate("SOTA.rpg.ui()")
    P3["steps"]["story_final"] = pg.evaluate("SOTA.storyOpen()")
    f0 = pg.evaluate("SOTA.state()"); pg.evaluate("SOTA.act('right')"); pg.wait_for_timeout(400)
    P3["steps"]["responsive_after"] = [f0, pg.evaluate("SOTA.state()")]
    P3["steps"]["heap_end"] = heap(pg)
    P3["steps"]["canvases"] = pg.evaluate("document.querySelectorAll('canvas').length")
    P3["shots"].append(shot(pg, "p3_after_all_rounds_maze.png"))
    sv = ls_all(pg); bad = []
    for k, v in sv.items():
        try: json.loads(v)
        except Exception:
            if k not in ("sota.party.active", "sota.hud"): bad.append(k)
    P3["steps"]["save_invalid_json"] = bad
    P3["steps"]["mon"] = mon.dump()
    c.close(); b.close()
json.dump(P3, open(OUT + "/logs/probe3_fx.json", "w"), indent=1, default=str)
print("P4", json.dumps({k: v for k, v in P4["steps"].items() if k != "save_loaded"}, indent=1, default=str)[:5000])
print("P4 rounds", json.dumps(P4["rounds"], default=str)[:3000])
print("P3", json.dumps(P3["steps"], indent=1, default=str)[:4000])
print("P3 rounds", json.dumps(P3["rounds"], default=str)[:5000])
