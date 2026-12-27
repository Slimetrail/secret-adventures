#!/usr/bin/env python3
"""WO-SA2-QA-UPGRADE Playtest & Visual Track: Secret Adventures v112 3D Maze PBR & Relit Camp visual gate.
Read-only on repo files; writes only into audit-v112/playtest/. Headless Chrome 915x412 DPR-2, WebGL2 via SwiftShader."""
import sys, os, json, time, glob, hashlib, subprocess
from playwright.sync_api import sync_playwright
from PIL import Image
import numpy as np
sys.path.insert(0, "/workspace/projects/secret-adventures/tests")
import splash_helper as SPL, stage4_tests as s4

ROOT = "/workspace/projects/secret-adventures"
OUT = os.path.join(ROOT, "audit-v112/playtest")
PORT = int(os.environ.get("QPS_PORT", "19420"))
BASE = f"http://127.0.0.1:{PORT}/"
T = {"work_order": "WO-SA2-QA-UPGRADE", "viewport": "915x412 DPR-2", "started_et": time.strftime("%Y-%m-%d %H:%M:%S %Z")}

def log(*a):
    print(*a)

GL_HOOK = r"""
(() => {
  const P = WebGL2RenderingContext.prototype;
  const S = window.__qps = {frames: [], cur: null, ctxIsWebGL2: null, drawsTotal: 0};
  const newFrame = () => { S.cur = {draws: 0, tris: 0, calls: []}; };
  newFrame();
  const oc = P.clear;
  P.clear = function(mask) {
    if ((mask & this.COLOR_BUFFER_BIT) && this.canvas && this.canvas.id === "view") {
      if (S.cur.draws > 0) { S.frames.push(S.cur); if (S.frames.length > 400) S.frames.shift(); }
      newFrame();
    }
    return oc.call(this, mask);
  };
  const tri = (mode, count) => mode === 4 ? Math.floor(count / 3) : (mode === 5 || mode === 6 ? Math.max(0, count - 2) : 0);
  const ode = P.drawElements;
  P.drawElements = function(mode, count, type, off) { if (this.canvas && this.canvas.id === "view") { S.cur.draws++; S.cur.tris += tri(mode, count); S.drawsTotal++; } return ode.call(this, mode, count, type, off); };
  const oda = P.drawArrays;
  P.drawArrays = function(mode, first, count) { if (this.canvas && this.canvas.id === "view") { S.cur.draws++; S.cur.tris += tri(mode, count); S.drawsTotal++; } return oda.call(this, mode, first, count); };
  const odei = P.drawElementsInstanced;
  if (odei) P.drawElementsInstanced = function(mode, count, type, off, inst) { if (this.canvas && this.canvas.id === "view") { S.cur.draws++; S.cur.tris += tri(mode, count) * inst; S.drawsTotal++; } return odei.call(this, mode, count, type, off, inst); };
  const odai = P.drawArraysInstanced;
  if (odai) P.drawArraysInstanced = function(mode, first, count, inst) { if (this.canvas && this.canvas.id === "view") { S.cur.draws++; S.cur.tris += tri(mode, count) * inst; S.drawsTotal++; } return odai.call(this, mode, first, count, inst); };
})();
"""

def lum_stats(img, box=None):
    im = img.convert("RGB")
    if box: im = im.crop(box)
    a = np.asarray(im).astype(float)
    lum = 0.299 * a[..., 0] + 0.587 * a[..., 1] + 0.114 * a[..., 2]
    return {"mean_lum": round(float(lum.mean()), 1), "p5_lum": round(float(np.percentile(lum, 5)), 1),
            "p95_lum": round(float(np.percentile(lum, 95)), 1), "min_lum": round(float(lum.min()), 1),
            "pure_black_pct": round(float(((a < 8).all(axis=2)).mean() * 100), 3),
            "dark_lt16_pct": round(float((lum < 16).mean() * 100), 3)}

# ---------- offline asset checks ----------
def asset_checks():
    d = os.path.join(ROOT, "assets-v2/maze-pbr")
    webps = sorted(os.path.basename(p) for p in glob.glob(os.path.join(d, "*.webp")))
    painted = []
    for n in ["door_z1", "door_z2", "door_z3", "door_z4", "door_z5", "camp_hearth_stone", "tavern_timber", "door_open_threshold"]:
        for m in ["albedo", "normal", "rme"]:
            painted.append(f"{n}_{m}.webp")
    painted.append("tavern_sign_emblem.webp")
    dec = {}
    for w in webps:
        im = Image.open(os.path.join(d, w)); im.load()
        dec[w] = {"format": im.format, "mode": im.mode, "size": list(im.size)}
    T["maze_pbr_dir"] = {"webp_count_on_disk": len(webps), "webp_files": webps, "referenced_by_maze_pbr_js": painted,
                         "referenced_count": len(painted), "unreferenced_webp": [w for w in webps if w not in painted],
                         "decode": dec}
    camps = sorted(glob.glob(os.path.join(ROOT, "art6/camp/camp-*.webp")))
    rows = []
    for p in camps:
        r = {"file": os.path.relpath(p, ROOT)}
        try:
            im = Image.open(p); im.load()
            r.update({"valid_webp": im.format == "WEBP", "mode": im.mode, "size": list(im.size)})
            r.update(lum_stats(im))
            r["relit_nonblack"] = r["mean_lum"] > 25 and r["dark_lt16_pct"] < 60
        except Exception as e:
            r.update({"valid_webp": False, "error": str(e), "relit_nonblack": False})
        rows.append(r)
    T["camp_art"] = {"count": len(rows), "valid_webp": sum(1 for r in rows if r.get("valid_webp")),
                     "relit_nonblack": sum(1 for r in rows if r.get("relit_nonblack")), "files": rows}
    log("camp art:", len(rows), "valid", T["camp_art"]["valid_webp"], "relit", T["camp_art"]["relit_nonblack"])

# ---------- browser ----------
def main():
    asset_checks()
    console_errors, console_warnings, page_errors, http_bad, responses = [], [], [], [], []
    with sync_playwright() as p:
        b = p.chromium.launch(executable_path="/usr/bin/google-chrome", headless=True,
                              args=["--use-gl=angle", "--use-angle=swiftshader", "--enable-webgl", "--ignore-gpu-blocklist"])
        c = b.new_context(viewport={"width": 915, "height": 412}, device_scale_factor=2, has_touch=True, is_mobile=True, service_workers="block")
        c.add_init_script("try{localStorage.setItem('sota.dev.nostory','1')}catch(e){}")
        c.add_init_script(GL_HOOK)
        pg = c.new_page()
        def on_console(m):
            if m.type == "error": console_errors.append(m.text)
            elif m.type == "warning": console_warnings.append(m.text)
        pg.on("console", on_console)
        pg.on("pageerror", lambda e: page_errors.append(str(e)))
        def on_resp(r):
            responses.append({"url": r.url.replace(BASE, ""), "status": r.status})
            if r.status >= 400: http_bad.append({"url": r.url, "status": r.status})
        pg.on("response", on_resp)
        pg.on("requestfailed", lambda r: http_bad.append({"url": r.url, "failed": r.failure}))

        pg.goto(BASE + "index.html")
        pg.wait_for_function("window.SOTA && SOTA.rpg", timeout=20000)
        SPL.pass_splash(pg)
        pg.wait_for_timeout(800)
        # As-shipped landscape view: portrait-only notice
        T["landscape_notice_display_asshipped"] = pg.evaluate("getComputedStyle(document.getElementById('rotn')).display")
        pg.screenshot(path=os.path.join(OUT, "00_landscape_rotate_notice_asshipped_915x412.png"))
        log("rotn display as shipped:", T["landscape_notice_display_asshipped"])
        # Hide the portrait-only notice in this test page only (no repo edit) so the 3D features can be inspected at 915x412
        pg.add_style_tag(content="#rotn{display:none!important}")
        pg.evaluate("SOTA.intro.shortTap()"); pg.wait_for_timeout(400)
        if pg.evaluate("SOTA.intro.titleOpen()"): pg.evaluate("SOTA.intro.shortTap()"); pg.wait_for_timeout(400)
        s4.create(pg)
        pg.wait_for_timeout(4500)  # let welcome toast clear
        pg.evaluate("SOTA.setAnim(false)")
        pg.wait_for_function("SOTA_GL.paintedStatus().state !== 'idle' && SOTA_GL.paintedStatus().uploaded.length + SOTA_GL.paintedStatus().failed.length >= 25", timeout=20000)
        pg.wait_for_timeout(500)

        cvinfo = pg.evaluate("(()=>{const c=document.getElementById('view');const g=c.getContext('webgl2');const dbg=g.getExtension('WEBGL_debug_renderer_info');return {id:c.id,backing:[c.width,c.height],css:[c.clientWidth,c.clientHeight],isWebGL2:g instanceof WebGL2RenderingContext,version:g.getParameter(g.VERSION),renderer:dbg?g.getParameter(dbg.UNMASKED_RENDERER_WEBGL):g.getParameter(g.RENDERER),dpr:devicePixelRatio}})()")
        T["canvas"] = cvinfo
        log("canvas:", cvinfo)
        ps = pg.evaluate("SOTA_GL.paintedStatus()")
        T["painted_status"] = ps
        log("painted:", ps["state"], len(ps["uploaded"]), "/", ps["expected"], "failed", ps["failed"], "sign", ps["sign"])

        views = {}
        def shot(name, x, y, f, settle=450):
            pg.evaluate(f"SOTA.teleport({x},{y},{f})")
            pg.evaluate("window.__qps.frames = []")
            pg.wait_for_timeout(settle)
            pg.evaluate("SOTA.renderOnce()")
            pg.screenshot(path=os.path.join(OUT, name))
            fr = pg.evaluate("window.__qps.frames.slice()")
            st = pg.evaluate("SOTA.glStats()")
            hook_max_d = max([x_["draws"] for x_ in fr], default=None)
            hook_max_t = max([x_["tris"] for x_ in fr], default=None)
            views[name] = {"pose": pg.evaluate("SOTA.state()"), "frames_sampled": len(fr), "hook_max_draw_calls": hook_max_d,
                           "hook_max_triangles": hook_max_t, "glStats": st,
                           "compass": pg.evaluate("SOTA.compass()"), "png_size": list(Image.open(os.path.join(OUT, name)).size),
                           "hud": pg.evaluate("(()=>{const vis=e=>{if(!e)return false;const r=e.getBoundingClientRect();const s=getComputedStyle(e);return r.width>0&&r.height>0&&s.visibility!=='hidden'&&s.display!=='none'};return {compass_btn:vis(document.getElementById('dbg')),compass_rose:vis(document.getElementById('cmp')),map_btn:vis(document.getElementById('mapb'))}})()")}
            log(name, views[name]["pose"], "hook draws<=", hook_max_d, "tris<=", hook_max_t, "glStats", st["drawCalls"], st["triangles"], "png", views[name]["png_size"])

        # 01 corridor: long straight zone-1 corridor
        shot("01_maze_pbr_corridor_915x412.png", 13, 58, 3)
        # 02 closed rune door zone 1 (room 0)
        shot("02_rune_door_closed_915x412.png", 12, 58, 3)
        # zone door sweep z1..z5 (one closed door per zone)
        D = [(0, -1), (1, 0), (0, 1), (-1, 0)]
        rooms = pg.evaluate("MAZE.rooms.map(r=>[r.id,r.c[0],r.c[1],r.z])")
        zone_doors = {}
        for rid, x, y, z in rooms:
            if z in zone_doors: continue
            for d in range(4):
                nx, ny = x - D[d][0], y - D[d][1]
                if 0 <= nx < 65 and 0 <= ny < 65 and pg.evaluate(f"SOTA.canMove({nx},{ny},{d})") and pg.evaluate(f"SOTA.roomAt({nx},{ny})") < 0:
                    zone_doors[z] = (rid, nx, ny, d); break
        for z in sorted(zone_doors):
            rid, nx, ny, d = zone_doors[z]
            if z == 1: continue
            shot(f"02z{z}_rune_door_zone{z}_closed_915x412.png", nx, ny, d)
        T["zone_doors"] = {str(k): v for k, v in zone_doors.items()}
        # 03 open door threshold (room 0 solved -> leaf swings open)
        pg.evaluate("SOTA.markSolved(0)")
        shot("03_open_door_threshold_915x412.png", 12, 58, 3, settle=900)
        T["room0_solved"] = pg.evaluate("SOTA.isSolved(0)")
        # 04 campfire hearth (camp index 1 at 15,50 seen from 15,51 facing N)
        shot("04_campfire_hearth_915x412.png", 15, 51, 0)
        # 05 tavern archway + sign, seam 0 from zone-1 side, one cell back so the sign is in frame
        shot("05_tavern_archway_915x412.png", 14, 50, 0)
        # all arch faces from one cell back (sign orientation audit)
        seams = pg.evaluate("SOTA.seams()")
        T["seams"] = seams
        for sm in seams:
            for side in ("prev", "next"):
                sd = sm[side]; d = sd["toArch"]
                x = sd["x"] - D[d][0]; y = sd["y"] - D[d][1]
                shot(f"05_arch{sm['t']}_{side}_sign_915x412.png", x, y, d)
        # 07 HUD map open check
        pg.evaluate("SOTA.teleport(13,58,3)")
        pg.wait_for_timeout(300)
        pg.locator("#mapb").dispatch_event("pointerdown")
        pg.wait_for_timeout(700)
        pg.screenshot(path=os.path.join(OUT, "07_hud_compass_map_check.png"))
        T["map_open_after_mapb"] = pg.evaluate("SOTA.mapOpen ? SOTA.mapOpen() : null")
        log("map open:", T["map_open_after_mapb"])
        pg.keyboard.press("Escape")
        if pg.locator("#mclose").count():
            try: pg.locator("#mclose").dispatch_event("pointerdown")
            except Exception: pass
        pg.wait_for_timeout(400)
        # 06 camp screen
        pg.evaluate("SOTA.teleport(...MAZE.camps[1],0)")
        pg.evaluate("SOTA.rpg.s5.campScreen(1)")
        pg.wait_for_timeout(1500)
        pg.screenshot(path=os.path.join(OUT, "06_camp_screen_915x412.png"))
        T["camp_screen"] = {"ui": pg.evaluate("SOTA.rpg.ui()"),
                            "bg": pg.evaluate("(()=>{const w=document.querySelector('.s5camp');return w?getComputedStyle(w).backgroundImage:null})()"),
                            "tabs": pg.evaluate("Array.from(document.querySelectorAll('.s5camp .s5tab')).map(b=>b.textContent)")}
        log("camp screen:", T["camp_screen"])
        T["views"] = views
        T["console_errors"] = console_errors
        T["console_warnings"] = console_warnings
        T["page_errors"] = page_errors
        T["http_bad"] = http_bad
        mp = [r for r in responses if "assets-v2/maze-pbr/" in r["url"]]
        T["maze_pbr_http"] = mp
        T["maze_pbr_http_200_count"] = sum(1 for r in mp if r["status"] == 200)
        T["maze_pbr_http_distinct"] = sorted(set(r["url"].split("?")[0] for r in mp))
        T["responses_total"] = len(responses)
        camp_http = [r for r in responses if "art6/camp/" in r["url"]]
        T["camp_art_http"] = camp_http
        log("maze-pbr HTTP:", [(r["url"], r["status"]) for r in mp])
        log("errors: console", len(console_errors), "page", len(page_errors), "http", len(http_bad), "warnings", console_warnings)
        b.close()

    # threshold luminance on 03
    im3 = Image.open(os.path.join(OUT, "03_open_door_threshold_915x412.png"))
    T["open_door_threshold_region"] = {"box_px": [560, 120, 1120, 640], **lum_stats(im3, (560, 120, 1120, 640))}
    log("threshold:", T["open_door_threshold_region"])
    json.dump(T, open(os.path.join(OUT, "playtest_telemetry.json"), "w"), indent=2, default=str)
    log("DONE")

if __name__ == "__main__":
    main()
