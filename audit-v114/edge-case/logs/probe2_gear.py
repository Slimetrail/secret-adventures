import json, time, hashlib
from playwright.sync_api import sync_playwright
from probe_common import *
R = {"probe": "2 rapid gear/helmet swaps on human-rogue", "shots": [], "steps": {}}
FIG = """()=>{const cv=[...document.querySelectorAll('#s4 canvas.s4fig')][0];if(!cv)return null;const g=cv.getContext('2d');const d=g.getImageData(0,0,cv.width,cv.height).data;
 let n=0,x0=1e9,y0=1e9,x1=-1,y1=-1;for(let y=0;y<cv.height;y++)for(let x=0;x<cv.width;x++){const a=d[(y*cv.width+x)*4+3];if(a>20){n++;if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y;}}
 let h=2166136261;for(let i=0;i<d.length;i+=4){h^=d[i]+d[i+1]*3+d[i+2]*7+d[i+3]*11;h=Math.imul(h,16777619);}
 return {w:cv.width,h:cv.height,look:cv.dataset.look,opaque:n,bbox:[x0,y0,x1,y1],hash:(h>>>0).toString(16),canvases:document.querySelectorAll('#s4 canvas.s4fig').length};}"""
with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=ARGS)
    c = new_ctx(b); pg = c.new_page(); mon = Mon(pg, "gear")
    boot(pg, saved=False)
    tap(pg, '[data-race=human]'); tap(pg, '[data-cls=rogue]'); pg.fill('#ccname', 'RogueQA')
    for k in ('dex','dex','dex'):
        if pg.locator(f'[data-inc={k}]').count(): tap(pg, f'[data-inc={k}]')
    sk = pg.evaluate("[...document.querySelectorAll('[data-skill]')].map(b=>b.dataset.skill)")
    if sk: tap(pg, f'[data-skill={sk[0]}]')
    tap(pg, '[data-diff=normal]'); tap(pg, '#ccgo')
    if pg.evaluate("SOTA.rpg.ui()") == 'create': tap(pg, '#ccgo')
    pg.wait_for_timeout(2000)
    R["steps"]["opening_taps"] = skip_story(pg)
    pg.wait_for_timeout(800)
    R["steps"]["hero"] = pg.evaluate("SOTA.rpg.live().party.map(c=>[c.name,c.race,c.cls])")
    pg.evaluate("""()=>{const c=SOTA.rpg.live().party[0];c.bag.push('cap','helm','z1_cave_leather_cap','z2_forest_hood','z3_night_hood','z4_runic_helm','z5_crystal_helm','w_helm','robe','plate','leather');}""")
    tap(pg, '#partyb'); pg.wait_for_timeout(600); tap(pg, '[data-card="0"]'); pg.wait_for_timeout(1200)
    R["steps"]["anchors_human_rogue"] = pg.evaluate("fetch('art6/gear/anchors.json').then(r=>r.json()).then(a=>a.poses['human-rogue'])")
    R["steps"]["fig_start"] = pg.evaluate(FIG)
    R["shots"].append(shot(pg, "p2_gear_sheet_start_no_helmet.png"))
    helmets = ['cap','helm','z1_cave_leather_cap','z2_forest_hood','z3_night_hood','z4_runic_helm','z5_crystal_helm','w_helm']
    confirms = [0]
    def pick(slot, item):
        tap(pg, f'[data-slot={slot}]', 80)
        o = pg.locator(f'[data-opt="{item}"]')
        if o.count() == 0: return "no-opt"
        bb = o.first.bounding_box(); pg.touchscreen.tap(bb['x']+bb['width']/2, bb['y']+bb['height']/2); pg.wait_for_timeout(80)
        cf = pg.locator('[data-cmpconfirm]')
        if cf.count() and cf.first.is_visible():
            bb = cf.first.bounding_box(); pg.touchscreen.tap(bb['x']+bb['width']/2, bb['y']+bb['height']/2); confirms[0] += 1; pg.wait_for_timeout(80)
        if pg.locator('[data-opt]').count():
            tap(pg, f'[data-slot={slot}]', 80)
        return "ok"
    seq = []
    N = 32
    for i in range(N):
        h = helmets[i % len(helmets)]
        r1 = pick('helmet', h)
        chest = ['robe','plate','leather'][i % 3]
        r2 = pick('chest', chest) if i % 2 == 0 else "skip"
        pg.wait_for_timeout(150)
        eq = pg.evaluate("(()=>{const c=SOTA.rpg.live().party[0];return [c.equip.helmet,c.equip.chest]})()")
        f = pg.evaluate(FIG)
        seq.append({"i": i, "want_helmet": h, "res": [r1, r2], "equip": eq, "fig": f})
        if i in (7, 19): R["shots"].append(shot(pg, "p2_gear_swap_%02d.png" % i))
    pg.wait_for_timeout(800)
    R["steps"]["final_fig"] = pg.evaluate(FIG)
    R["steps"]["final_equip"] = pg.evaluate("SOTA.rpg.live().party[0].equip")
    R["shots"].append(shot(pg, "p2_gear_after_32_swaps.png"))
    burst = pg.evaluate("""async()=>{const hs=['cap','helm','z4_runic_helm','z2_forest_hood'];let n=0;const fire=el=>{if(!el)return false;for(const t of ['pointerdown','pointerup','click'])el.dispatchEvent(new PointerEvent(t,{bubbles:true,cancelable:true}));return true;};
      for(let i=0;i<24;i++){fire(document.querySelector('#s4 [data-slot=helmet]'));await new Promise(r=>setTimeout(r,15));fire(document.querySelector('#s4 [data-opt="'+hs[i%4]+'"]'));await new Promise(r=>setTimeout(r,15));const cf=document.querySelector('#s4 [data-cmpconfirm]');if(cf)fire(cf);n++;await new Promise(r=>setTimeout(r,10));}
      await new Promise(r=>setTimeout(r,600));return {burst:n,helmet:window.SOTA.rpg.live().party[0].equip.helmet};}""")
    pg.wait_for_timeout(800)
    R["steps"]["burst"] = burst
    R["steps"]["fig_after_burst"] = pg.evaluate(FIG)
    R["shots"].append(shot(pg, "p2_gear_after_burst_24.png"))
    R["steps"]["swaps"] = seq
    mism = [s for s in seq if s["res"][0] == "ok" and s["equip"][0] != s["want_helmet"]]
    R["steps"]["helmet_mismatch_count"] = len(mism)
    R["steps"]["helmet_mismatches"] = mism[:5]
    R["steps"]["no_opt_count"] = sum(1 for s in seq if s["res"][0] == "no-opt")
    figs = [s["fig"] for s in seq if s["fig"]]
    R["steps"]["fig_missing_frames"] = sum(1 for s in seq if not s["fig"])
    R["steps"]["max_fig_canvases"] = max([f["canvases"] for f in figs] or [0])
    R["steps"]["empty_fig_frames"] = [s["i"] for s in seq if s["fig"] and s["fig"]["opaque"] < 500]
    byh = {}
    for s in seq:
        if s["fig"]:
            byh.setdefault(str(s["equip"]), set()).add(s["fig"]["hash"])
    R["steps"]["same_equip_distinct_hashes"] = {k: len(v) for k, v in byh.items()}
    R["steps"]["distinct_fig_hashes"] = len({f["hash"] for f in figs})
    R["steps"]["confirms"] = confirms[0]
    R["steps"]["save_keys"] = sorted(ls_all(pg))
    try:
        json.loads(pg.evaluate("localStorage.getItem('sota.party')")); R["steps"]["save_json_valid"] = True
    except Exception: R["steps"]["save_json_valid"] = False
    R["steps"]["mon"] = mon.dump()
    c.close(); b.close()
json.dump(R, open(OUT + "/logs/probe2_gear.json", "w"), indent=1, default=str)
print(json.dumps({k: v for k, v in R["steps"].items() if k != "swaps"}, indent=1, default=str)[:7000])
print("swaps sample", json.dumps(R["steps"]["swaps"][::4], default=str)[:3000])
