import http.server, json, os, socketserver, threading
from playwright.sync_api import sync_playwright

ROOT = "/workspace/projects/secret-adventures"
OUT_DIR = "/workspace/play-prep/secret-adventures/qa-vc17"
os.makedirs(OUT_DIR, exist_ok=True)

class QuietHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=ROOT, **kwargs)
    def log_message(self, format, *args):
        pass

httpd = socketserver.ThreadingTCPServer(("127.0.0.1", 0), QuietHandler)
httpd.daemon_threads = True
port = httpd.server_address[1]
t = threading.Thread(target=httpd.serve_forever, daemon=True)
t.start()
url = f"http://127.0.0.1:{port}/"

console_errors = []
console_warnings = []
page_errors = []

with sync_playwright() as p:
    browser = p.chromium.launch(headless=True, executable_path="/usr/bin/google-chrome")
    ctx = browser.new_context(viewport={"width": 390, "height": 844}, device_scale_factor=2, ignore_https_errors=True)
    page = ctx.new_page()
    page.on("console", lambda m: console_errors.append(m.text) if m.type == "error" else (console_warnings.append(m.text) if m.type == "warning" else None))
    page.on("pageerror", lambda e: page_errors.append(f"{e}\n{e.stack}"))

    page.goto(url, wait_until="domcontentloaded")
    page.wait_for_function("() => window.SOTA && SOTA.splash && SOTA.intro && SOTA.rpg", timeout=10000)

    # Dismiss splash cleanly
    for _ in range(3):
        if page.evaluate("SOTA.splash.state()") == "done":
            break
        page.mouse.click(195, 422)
        page.wait_for_timeout(400)
    page.wait_for_function("() => SOTA.splash.state() === 'done'", timeout=12000)
    page.wait_for_timeout(400)

    info = page.evaluate("""() => {
      const st = window.STORY;
      const tav = [0,1,2,3].reduce((s,i)=>s+(st.tavern[i]||[]).length,0);
      const stay = st.stay.fun.length + st.stay.dark.length;
      const camp = st.camp.fun.length + st.camp.dark.length;
      const foot = document.querySelector("#ititle-foot .ititle-foot-v")?.textContent || "";
      return {
        tav, stay, camp, total: tav + stay + camp,
        foot,
        hasSeenFirst: typeof window.SOTA?.rpg?.s6?.seenFirst === "function",
        hasAudioBgPause: !!document.querySelector('script[src*="audio-bg-pause"]'),
        hasSecretResume: typeof window.SOTA?.intro?.longPress === "function"
      };
    }""")

    # Short tap title to open character creation
    if page.evaluate("SOTA.intro.titleOpen()"):
        page.evaluate("SOTA.intro.shortTap()")
    page.wait_for_function("() => SOTA.rpg.ui() === 'create'", timeout=5000)

    # Complete Hero creation via data-char=hero, starting skill, and Confirm hero
    page.locator("[data-char=hero]").click()
    page.wait_for_timeout(150)
    page.locator("[data-skill]").first.click()
    page.wait_for_timeout(150)
    page.locator("#ccgo").click()
    page.wait_for_timeout(200)
    if not page.evaluate("!!SOTA.rpg.live()"):
        page.locator("#ccgo").click()
        page.wait_for_timeout(200)
    page.wait_for_function("() => !!SOTA.rpg.live()", timeout=5000)

    # Dismiss opening & cave overlay cleanly
    page.evaluate("""() => {
      const S = window.SOTA;
      if (S.rpg?.s6?.skipOpening) S.rpg.s6.skipOpening();
      if (S.rpg?.s6?.finish) { for (let i = 0; i < 10 && S.storyOpen && S.storyOpen(); i++) S.rpg.s6.finish(); }
    }""")
    page.wait_for_timeout(400)
    page.evaluate("""() => {
      const cv = document.getElementById("icave");
      if (cv) { cv.classList.remove("on"); cv.style.display = "none"; }
      document.documentElement.classList.remove("icave-open");
    }""")
    # 1) Hero lead at Tavern 3 (full party) -> brand-new tavern banter scene
    tav_play = page.evaluate("""() => {
      const S = window.SOTA;
      const l = S.rpg.live();
      l.playerChar = "hero";
      const base = l.party[0];
      l.party = [
        base,
        Object.assign(structuredClone(base), { name: "Mira", race: "cat", cls: "rogue", role: "quirky" }),
        Object.assign(structuredClone(base), { name: "Sorrel", race: "elf", cls: "mage", role: "scholar" }),
        Object.assign(structuredClone(base), { name: "Brunn", race: "dwarf", cls: "berserker", role: "angry" })
      ];
      const s = S.rpg.s6.st();
      s.seen.t2a = 1; s.seen.t2b = 1;
      s.visit = null;
      // Dismiss cave intro overlay cleanly (it is a full-screen overlay created right after Hero confirm)
      const cave = document.querySelector(".icave-hero")?.closest("div");
      if (cave && cave.parentElement === document.body) cave.remove();
      else document.querySelectorAll(".icave-hero").forEach(el => { let p = el; while (p.parentElement && p.parentElement !== document.body) p = p.parentElement; p.remove(); });
      S.rpg.s6.setSpeed(0);
      const sc = S.rpg.s6.seenFirst(window.STORY.tavern[2], s);
      if (sc) {
        s.seen[sc.id] = 1;
        S.rpg.s6.play("tavern", sc.lines, { bg: S.rpg.s5.tavernBg(2) });
      }
      return { pickedId: sc && sc.id, lines: sc && sc.lines.length };
    }""")
    page.evaluate("() => { const cv = document.getElementById('icave'); if (cv) { cv.classList.remove('on'); cv.style.display = 'none'; } document.documentElement.classList.remove('icave-open'); }")
    page.wait_for_timeout(1200)
    print("TOP_EL_TAV:", page.evaluate("() => { const e = document.elementFromPoint(195, 700); return e ? e.tagName+'#'+e.id+'.'+e.className : null; }"))

    tav_layout = page.evaluate("""() => {
      const box = document.querySelector("#s6d");
      const img = document.querySelector("#s6d .s6p");
      const name = document.querySelector("#s6d .s6name")?.textContent || "";
      const txt = document.querySelector("#s6d .s6t");
      const rTxt = txt?.getBoundingClientRect();
      return {
        visible: !!box && getComputedStyle(box).display !== "none",
        name,
        text: txt?.textContent || "",
        imgSrc: img?.getAttribute("src") || "",
        imgOk: !!img && img.complete && img.naturalWidth > 0,
        overflowY: txt ? txt.scrollHeight > txt.clientHeight + 2 : false,
        inViewport: rTxt ? (rTxt.left >= 0 && rTxt.right <= 391 && rTxt.bottom <= 845) : false
      };
    }""")
    page.screenshot(path=os.path.join(OUT_DIR, "01-tavern-new-banter.png"))

    # 2) Brunn lead (non-Hero lead -> A swaps to Alden!) at Zone 5 Camp -> brand-new camp banter
    camp_play = page.evaluate("""() => {
      const S = window.SOTA;
      if (S.rpg?.s6?.finish) { for (let i = 0; i < 10 && S.storyOpen && S.storyOpen(); i++) S.rpg.s6.finish(); }
      const l = S.rpg.live();
      l.playerChar = "brunn";
      const base = l.party[0];
      l.party = [
        Object.assign(structuredClone(base), { name: "Brunn", race: "dwarf", cls: "berserker", role: undefined }),
        Object.assign(structuredClone(base), { name: "Mira", race: "cat", cls: "rogue", role: "quirky" }),
        Object.assign(structuredClone(base), { name: "Sorrel", race: "elf", cls: "mage", role: "scholar" }),
        Object.assign(structuredClone(base), { name: "Brunn", race: "dwarf", cls: "berserker", role: "angry" })
      ];
      const z5Room = window.MAZE.rooms.find(r => r.z === 5);
      if (z5Room && S.teleport) S.teleport(z5Room.c[0], z5Room.c[1], 0);
      const s = S.rpg.s6.st();
      ["c5","c6","c7","c8"].forEach(id => s.seen[id] = 1);
      const sc = S.rpg.s6.seenFirst(window.STORY.camp.dark, s);
      if (sc) {
        s.seen[sc.id] = 1;
        S.rpg.s6.play("camp", sc.lines, { bg: S.rpg.s5.campBg(sc) });
      }
      return { pickedId: sc && sc.id, zone: S.state().zone };
    }""")
    page.evaluate("() => { const cv = document.getElementById('icave'); if (cv) { cv.classList.remove('on'); cv.style.display = 'none'; } document.documentElement.classList.remove('icave-open'); }")
    page.wait_for_timeout(1200)
    print("TOP_EL_CAMP:", page.evaluate("() => { const e = document.elementFromPoint(195, 700); return e ? e.tagName+'#'+e.id+'.'+e.className : null; }"))

    camp_layout = page.evaluate("""() => {
      const box = document.querySelector("#s6d");
      const name = document.querySelector("#s6d .s6name")?.textContent || "";
      const txt = document.querySelector("#s6d .s6t");
      const rTxt = txt?.getBoundingClientRect();
      const img = document.querySelector("#s6d .s6p");
      const pf = document.querySelector("#s6d .s6pf");
      return {
        visible: !!box && getComputedStyle(box).display !== "none",
        name,
        text: txt?.textContent || "",
        imgSrc: img?.getAttribute("src") || "",
        imgOk: !pf || getComputedStyle(pf).display === "none" || (!!img && img.complete && img.naturalWidth > 0),
        overflowY: txt ? txt.scrollHeight > txt.clientHeight + 2 : false,
        inViewport: rTxt ? (rTxt.left >= 0 && rTxt.right <= 391 && rTxt.bottom <= 845) : false
      };
    }""")
    page.screenshot(path=os.path.join(OUT_DIR, "02-camp-new-banter.png"))

    browser.close()

out = {
    "info": info,
    "tav_play": tav_play,
    "tav_layout": tav_layout,
    "camp_play": camp_play,
    "camp_layout": camp_layout,
    "console_errors": console_errors,
    "console_warnings": console_warnings,
    "page_errors": page_errors,
}
print(json.dumps(out, indent=2))
app_warnings = [w for w in console_warnings if "GPU stall due to ReadPixels" not in w]
assert not console_errors and not app_warnings and not page_errors, f"Console/page errors detected: {console_errors} {app_warnings} {page_errors}"
assert tav_layout["visible"] and tav_layout["imgOk"] and not tav_layout["overflowY"] and tav_layout["inViewport"], "Tavern layout failed!"
assert camp_layout["visible"] and camp_layout["imgOk"] and not camp_layout["overflowY"] and camp_layout["inViewport"], "Camp layout failed!"
