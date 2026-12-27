import json, time
from playwright.sync_api import sync_playwright
from probe_common import *
R = {"probe": "4b zone-4 camp banter via successful camp save (tents added) + rapid spam taps", "shots": [], "rounds": [], "steps": {}}
def story_boxes(pg):
    return pg.evaluate("document.querySelectorAll('.s6box, [class*=s6]').length")
with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=ARGS)
    c = new_ctx(b); pg = c.new_page(); mon = Mon(pg, "banter")
    pg.goto(BASE + "__qa_seed"); pg.evaluate("fix=>{for(const k in fix)localStorage.setItem(k,fix[k])}", FIX)
    boot(pg, saved=True)
    R["steps"]["loaded"] = pg.evaluate("({state:SOTA.state(),party:SOTA.rpg.live().party.map(c=>c.name)})")
    pg.evaluate("SOTA.rpg.live().party.forEach(c=>c.bag.push('tent','tent','tent','tent','tent','tent','tent','tent','tent','tent'))")
    tap(pg, 'text=Camp 26'); pg.wait_for_timeout(1000)
    R["steps"]["camp_ui"] = pg.evaluate("SOTA.rpg.ui()")
    opened = 0; spam_total = 0; paced_total = 0; stuck = []; lines = []; ids = []
    for rnd in range(10):
        if pg.evaluate("SOTA.rpg.ui()") != 'camp':
            if pg.locator('text=Camp 26').count() and pg.locator('text=Camp 26').first.is_visible():
                tap(pg, 'text=Camp 26'); pg.wait_for_timeout(600)
        tap(pg, '[data-tab=save]'); pg.wait_for_timeout(500)
        slot = '[data-saveSlot="%d"]' % (rnd % 4)
        if pg.locator(slot).count() and pg.locator(slot).first.is_visible(): tap(pg, slot); pg.wait_for_timeout(500)
        for sel in ['[data-saveconfirm]', '[data-overwrite]', 'text=Overwrite']:
            l = pg.locator(sel)
            if l.count() and l.first.is_visible(): tap(pg, sel); pg.wait_for_timeout(400); break
        for _ in range(12):
            if pg.evaluate("SOTA.storyOpen()"): break
            pg.wait_for_timeout(200)
        so = pg.evaluate("SOTA.storyOpen()")
        if so: opened += 1
        if rnd == 0:
            pg.wait_for_timeout(1500)
            R["shots"].append(shot(pg, "p4b_camp_banter_open.png"))
            R["steps"]["first_line"] = pg.evaluate("SOTA.rpg.s6.line()")
        # spam: taps every 50ms (includes taps during typing, which the game ignores by design: story.js:3)
        spam = 0
        for k in range(12):
            if not pg.evaluate("SOTA.storyOpen()"): break
            lines.append(pg.evaluate("SOTA.rpg.s6.line()"))
            pg.touchscreen.tap(206, 830); spam += 1; pg.wait_for_timeout(50)
        if rnd == 0: R["shots"].append(shot(pg, "p4b_after_spam_round0.png"))
        spam_total += spam
        paced = 0
        for k in range(40):
            if not pg.evaluate("SOTA.storyOpen()"): break
            lines.append(pg.evaluate("SOTA.rpg.s6.line()"))
            pg.wait_for_timeout(350)
            pg.touchscreen.tap(206, 830); paced += 1; pg.wait_for_timeout(250)
        paced_total += paced
        still = pg.evaluate("SOTA.storyOpen()")
        if still:
            stuck.append(rnd)
            for k in range(20):
                if not pg.evaluate("SOTA.storyOpen()"): break
                pg.wait_for_timeout(400); pg.touchscreen.tap(206, 830)
        boxes = pg.evaluate("document.querySelectorAll('.s6box').length")
        seen = pg.evaluate("(()=>{const s=SOTA.rpg.s6.st();return s?Object.keys(s.seen||{}):null})()")
        R["rounds"].append({"round": rnd, "opened": so, "spam": spam, "paced": paced, "still_open": pg.evaluate("SOTA.storyOpen()"), "boxes": boxes, "ui": pg.evaluate("SOTA.rpg.ui()"), "seen_count": len(seen or []), "seen": seen})
        if rnd == 4: R["shots"].append(shot(pg, "p4b_round4.png"))
        # back out of picker if still open
        for _ in range(3):
            if pg.evaluate("SOTA.rpg.ui()") in ('camp', None) or pg.evaluate("SOTA.storyOpen()"): break
            bk = pg.locator('button:has-text("Back")')
            if bk.count() and bk.first.is_visible():
                bb = bk.first.bounding_box(); pg.touchscreen.tap(bb['x']+bb['width']/2, bb['y']+bb['height']/2); pg.wait_for_timeout(400)
            else: break
    R["steps"].update({"rounds_opened": opened, "spam_taps": spam_total, "paced_taps": paced_total, "stuck_rounds": stuck,
                       "distinct_line_states": len({json.dumps(l, sort_keys=True) for l in lines})})
    R["shots"].append(shot(pg, "p4b_after_10_rounds.png"))
    # rapid camp open/return churn
    for k in range(12):
        if pg.evaluate("SOTA.rpg.ui()") == 'camp': tap(pg, '[data-tab=return]', 50)
        if pg.locator('text=Camp 26').count() and pg.locator('text=Camp 26').first.is_visible(): tap(pg, 'text=Camp 26', 50)
    R["steps"]["after_churn"] = pg.evaluate("({ui:SOTA.rpg.ui(),story:SOTA.storyOpen(),boxes:document.querySelectorAll('.s6box').length})")
    sv = ls_all(pg); bad = []
    for k, v in sv.items():
        try: json.loads(v)
        except Exception:
            if k not in ("sota.party.active",): bad.append(k)
    R["steps"]["save_invalid_json"] = bad
    sp = json.loads(sv.get("sota.party") or "null")
    R["steps"]["saved_story_seen"] = (sp or {}).get("story", {}).get("seen")
    R["steps"]["slots_written"] = sorted(k for k in sv if k.startswith("sota.party.slot"))
    R["steps"]["active"] = sv.get("sota.party.active")
    pg.reload(wait_until="domcontentloaded", timeout=120000); wait_js(pg, "window.SOTA&&SOTA.rpg"); SPL.pass_splash(pg, timeout=60000); pg.wait_for_timeout(800)
    if pg.evaluate("SOTA.intro.titleOpen()"):
        info = pg.evaluate("[...document.querySelectorAll('button')].filter(b=>b.textContent.trim()==='Continue'&&b.offsetParent).map(b=>{const r=b.getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]})")
        if info: pg.touchscreen.tap(info[0][0], info[0][1])
        pg.wait_for_timeout(1500)
        if pg.evaluate("SOTA.intro.titleOpen()"): pg.evaluate("SOTA.intro.longPress()")
        pg.wait_for_timeout(1500)
    R["steps"]["after_reload"] = pg.evaluate("({state:SOTA.state(),party:SOTA.rpg.live()?SOTA.rpg.live().party.map(c=>c.name):null,story:SOTA.storyOpen(),seen:Object.keys(SOTA.rpg.s6.st().seen||{})})")
    f0 = pg.evaluate("SOTA.state().f"); pg.evaluate("SOTA.act('right')"); pg.wait_for_timeout(400)
    R["steps"]["turn_responsive"] = [f0, pg.evaluate("SOTA.state().f")]
    R["shots"].append(shot(pg, "p4b_after_reload.png"))
    R["steps"]["mon"] = mon.dump()
    c.close(); b.close()
json.dump(R, open(OUT + "/logs/probe4b_banter.json", "w"), indent=1, default=str)
print(json.dumps(R["steps"], indent=1, default=str)[:5000]); print(json.dumps(R["rounds"], default=str)[:4000])
