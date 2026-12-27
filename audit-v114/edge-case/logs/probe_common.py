"""WO-SA-V114-QA edge-case shared helpers. Read-only on repo; seed page is served by Playwright route (no disk write)."""
import json, time, sys, os
sys.path.insert(0, "/workspace/projects/secret-adventures/tests")
import splash_helper as SPL
PORT = open("/workspace/sa-v114-edge-work/server.port").read().strip()
BASE = f"http://127.0.0.1:{PORT}/"
OUT = "/workspace/projects/secret-adventures/audit-v114/edge-case"
FIX = json.load(open("/workspace/projects/secret-adventures/tests/fixtures/t3335u_saves/3c6b766-z4.json"))["localStorage"]
ARGS = ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"]

class Mon:
    def __init__(s, pg, name):
        s.name = name; s.console_errors = []; s.pageerrors = []; s.http_err = []; s.reqfail = []; s.offline = False
        pg.on("console", lambda m: s.console_errors.append({"text": m.text[:300], "url": (m.location or {}).get("url", ""), "offline": s.offline}) if m.type == "error" else None)
        pg.on("pageerror", lambda e: s.pageerrors.append(str(e)[:400]))
        pg.on("response", lambda r: s.http_err.append({"status": r.status, "url": r.url, "offline": s.offline}) if r.status >= 400 else None)
        pg.on("requestfailed", lambda r: s.reqfail.append({"url": r.url, "err": r.failure, "offline": s.offline}))
    def dump(s):
        return {"console_errors": s.console_errors, "pageerrors": s.pageerrors, "http_ge_400": s.http_err, "requestfailed": s.reqfail}

def new_ctx(b):
    c = b.new_context(viewport={"width": 412, "height": 915}, device_scale_factor=2, has_touch=True, is_mobile=True)
    c.route("**/__qa_seed", lambda r: r.fulfill(status=200, content_type="text/html", body="<html><body>seed</body></html>"))
    return c

def tap(pg, sel, wait=150):
    l = pg.locator(sel).first; l.scroll_into_view_if_needed(); bb = l.bounding_box()
    pg.touchscreen.tap(bb['x'] + bb['width']/2, bb['y'] + bb['height']/2); pg.wait_for_timeout(wait)

def wait_js(pg, expr, timeout=120000):
    t=time.time()
    while time.time()-t < timeout/1000:
        try:
            if pg.evaluate("()=>!!(" + expr + ")"): return True
        except Exception: pass
        pg.wait_for_timeout(250)
    raise TimeoutError("wait_js timeout: "+expr)

def boot(pg, saved=False):
    pg.goto(BASE + "index.html", wait_until="domcontentloaded", timeout=120000)
    wait_js(pg,'window.SOTA&&SOTA.rpg')
    SPL.pass_splash(pg, timeout=60000); pg.wait_for_timeout(800)
    if pg.evaluate("SOTA.intro.titleOpen()"):
        if saved:
            try: tap(pg, "text=Continue")
            except Exception: pass
            pg.wait_for_timeout(1200)
            if pg.evaluate("SOTA.intro.titleOpen()"): pg.evaluate("SOTA.intro.longPress()")
        else:
            try: tap(pg, "text=New Game")
            except Exception: pg.touchscreen.tap(206, 450)
            pg.wait_for_timeout(800)
            if pg.evaluate("SOTA.intro.titleOpen()"): pg.evaluate("SOTA.intro.shortTap()")
    pg.wait_for_timeout(1200)

def skip_story(pg, maxn=120):
    n = 0
    for i in range(maxn):
        if not pg.evaluate("SOTA.storyOpen&&SOTA.storyOpen()"): break
        sk = pg.locator("text=Skip")
        if sk.count() and sk.first.is_visible():
            bb = sk.first.bounding_box(); pg.touchscreen.tap(bb['x']+bb['width']/2, bb['y']+bb['height']/2)
        else:
            pg.touchscreen.tap(206, 800)
        n += 1; pg.wait_for_timeout(220)
    return n

def ls_all(pg):
    return pg.evaluate("Object.fromEntries(Object.keys(localStorage).sort().map(k=>[k,localStorage.getItem(k)]))")

def caches_info(pg):
    return pg.evaluate("caches.keys().then(async ks=>{const o={};for(const k of ks)o[k]=(await (await caches.open(k)).keys()).length;return o})")

def shot(pg, name):
    p = os.path.join(OUT, "shots", name); pg.screenshot(path=p); return "shots/" + name
