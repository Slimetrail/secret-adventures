#!/usr/bin/env python3
"""WO-SA2-QA-UPGRADE-DELTA Playtest & Visual Track: Secret Adventures v112 D1 tavern sign orientation delta.
Read-only on repo files; writes only into audit-v112/delta/playtest/. Headless Chrome 915x412 DPR-2, WebGL2 via SwiftShader.
Reuses setup/view coordinates from audit-v112/playtest/run_sa2_v112.py."""
import sys, os, json, time, glob, hashlib, subprocess
from playwright.sync_api import sync_playwright
from PIL import Image
import numpy as np
sys.path.insert(0, "/workspace/projects/secret-adventures/tests")
import splash_helper as SPL, stage4_tests as s4
from PIL import ImageDraw, ImageFont

ROOT = "/workspace/projects/secret-adventures"
OUT = os.path.join(ROOT, "audit-v112/delta/playtest")
PORT = int(os.environ.get("QPS_PORT", "19462"))
BASE = f"http://127.0.0.1:{PORT}/"
T = {"work_order": "WO-SA2-QA-UPGRADE-DELTA", "viewport": "915x412 DPR-2", "started_et": time.strftime("%Y-%m-%d %H:%M:%S %Z")}
T["maze_gl_sha256"] = hashlib.sha256(open(os.path.join(ROOT, "maze-gl.js"), "rb").read()).hexdigest()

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

# ---------- browser ----------
def main():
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
            views[name] = {"teleport": [x, y, f], "pose": pg.evaluate("SOTA.state()"), "frames_sampled": len(fr),
                           "hook_max_draw_calls": max([q["draws"] for q in fr], default=None),
                           "hook_max_triangles": max([q["tris"] for q in fr], default=None),
                           "glStats_drawCalls": st["drawCalls"], "glStats_triangles": st["triangles"],
                           "png_size": list(Image.open(os.path.join(OUT, name)).size)}
            log(name, views[name])

        D = [(0, -1), (1, 0), (0, 1), (-1, 0)]
        seams = pg.evaluate("SOTA.seams()")
        T["seams"] = seams
        WANT = {(0, "prev"), (0, "next"), (2, "prev"), (2, "next"), (3, "prev"), (3, "next")}
        order = []
        for sm in seams:
            for side in ("prev", "next"):
                sd = sm[side]; d = sd["toArch"]
                x = sd["x"] - D[d][0]; y = sd["y"] - D[d][1]
                nm = f"05_arch{sm['t']}_{side}_sign_915x412.png"
                shot(nm, x, y, d)
                if (sm["t"], side) in WANT: order.append(nm)
        T["views"] = views
        T["required_six"] = order
        T["console_errors"] = console_errors
        T["console_warnings"] = console_warnings
        T["page_errors"] = page_errors
        T["http_bad"] = http_bad
        T["responses_total"] = len(responses)
        mp = [r for r in responses if "assets-v2/maze-pbr/" in r["url"]]
        T["maze_pbr_http"] = mp
        T["maze_pbr_http_200_count"] = sum(1 for r in mp if r["status"] == 200)
        log("maze-pbr HTTP:", [(r["url"], r["status"]) for r in mp])
        log("errors: console", len(console_errors), "page", len(page_errors), "http", len(http_bad), "warnings", console_warnings)
        b.close()
    T["finished_et"] = time.strftime("%Y-%m-%d %H:%M:%S %Z")
    json.dump(T, open(os.path.join(OUT, "playtest_delta_telemetry.json"), "w"), indent=2, default=str)
    log("DONE")

if __name__ == "__main__":
    main()
