import http.server, json, os, socketserver, threading
from playwright.sync_api import sync_playwright

ROOT = "/workspace/projects/secret-adventures"
OUT_DIR = "/workspace/play-prep/secret-adventures/qa-vc18"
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
    ctx = browser.new_context(viewport={"width": 390, "height": 844}, device_scale_factor=2, has_touch=True, ignore_https_errors=True)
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

    page.evaluate("""() => {
      window.QA = {
        close() {
          const S=window.SOTA;
          for(let i=0;i<30 && S.storyOpen();i++) S.rpg.s6.finish();
          if(window.TalkPicker?.closeStickers) TalkPicker.closeStickers();
        },
        party(lead="hero") {
          const S=window.SOTA,l=S.rpg.live();
          if(S.party?.setPlayerChar) S.party.setPlayerChar(lead);
          l.playerChar=lead;
          const base=structuredClone(l.party[0]);
          const defs={hero:["Hero","human","knight"],mira:["Mira","cat","rogue"],sorrel:["Sorrel","elf","mage"],brunn:["Brunn","dwarf","berserker"]};
          const mk=(id,role)=>Object.assign(structuredClone(base),{name:defs[id][0],race:defs[id][1],cls:defs[id][2],role});
          l.party=[mk(lead,undefined),mk("mira","quirky"),mk("sorrel","scholar"),mk("brunn","angry")];
        },
        play(kind,lines,opt) {this.close();return SOTA.rpg.s6.play(kind,lines,opt||{});},
        state() {
          const h=document.querySelector('#t38camp')||document.querySelector('#s6d');
          if(!h)return null;
          const rect=e=>{if(!e)return null;const r=e.getBoundingClientRect();return {x:+r.x.toFixed(1),y:+r.y.toFixed(1),w:+r.width.toFixed(1),h:+r.height.toFixed(1),b:+r.bottom.toFixed(1),r:+r.right.toFixed(1)}};
          const vis=e=>{const c=getComputedStyle(e);return c.display!=='none'&&c.visibility!=='hidden'&&e.getClientRects().length>0};
          const t=h.querySelector('.s6t,.t38camp-t'),p=h.querySelector('.s6box,.t38camp-box'),bg=h.querySelector('.vn-painting');
          return {
            open:SOTA.storyOpen(),line:SOTA.rpg.s6.line(),
            name:h.querySelector('.s6name,.t38camp-name')?.textContent,
            text:t?.textContent,mode:h.dataset.vnBackground,
            bg:bg?.getAttribute('src'),bgRect:rect(bg),panel:rect(p),textRect:rect(t),
            overflow:t?t.scrollHeight>t.clientHeight+2||t.scrollWidth>t.clientWidth+2:false,
            oldPortrait:[...h.querySelectorAll('.s6pf,.s6p,.da-person,.ia-person,.t38camp-p')].filter(vis).length,
            chars:[...h.querySelectorAll('.vn-char')].map(e=>({src:e.getAttribute('src'),who:e.dataset.who,side:e.dataset.side,cls:e.className,ok:e.complete&&e.naturalWidth>0,rect:rect(e),border:getComputedStyle(e).borderWidth,background:getComputedStyle(e).backgroundColor})),
            panelBg:p?getComputedStyle(p).backgroundColor:null
          };
        }
      };
      QA.party("hero");
      SOTA.rpg.s6.setSpeed(0);
    }""")

    def settle():
        try:
            page.wait_for_function("""() => {
              const l=SOTA.rpg.s6.line();
              return (!l || !l.typing) && [...document.querySelectorAll('#s6d .vn-painting,#s6d .vn-char,#t38camp .vn-char')].every(i=>i.complete);
            }""",timeout=12000)
        except Exception:
            print("SETTLE FAILED",json.dumps(page.evaluate("QA.state()")),flush=True)
            print("ERR",console_errors,page_errors,flush=True)
            page.screenshot(path="/tmp/vc18/fail.png")
            raise
        page.wait_for_timeout(250)

    results={}
    def capture(name,path=None):
        settle()
        st=page.evaluate("QA.state()")
        print("CAPTURE",name,flush=True)
        results[name]=st
        if path: page.screenshot(path=path)
        return st

    def play(kind,lines,opt=None):
        page.evaluate("""([kind,lines,opt])=>QA.play(kind,lines,opt)""",[kind,lines,opt or {}])

    tavern=page.evaluate("""() => {
      const sc=STORY.tavern[2].find(sc=>new Set(sc.lines.map(l=>l[0]).filter(w=>/^[HQSA]$/.test(w))).size>=2);
      return {lines:sc.lines,bg:SOTA.rpg.s5.tavernBg(2),id:sc.id};
    }""")
    play("tavern",tavern["lines"],{"bg":tavern["bg"]})
    # Advance through narration to a character line using real touch input.
    for _ in range(8):
        settle()
        if page.evaluate("SOTA.rpg.s6.line().who")!="N": break
        page.touchscreen.tap(195,760)
    capture("tavern",os.path.join(OUT_DIR,"01-tavern-vn-dialogue.png"))

    camp=page.evaluate("""() => {
      const sc=STORY.camp.fun.find(sc=>new Set(sc.lines.map(l=>l[0]).filter(w=>/^[HQSA]$/.test(w))).size>=2);
      return {lines:sc.lines,bg:SOTA.rpg.s5.campBg(sc),id:sc.id};
    }""")
    play("camp",camp["lines"],{"bg":camp["bg"]})
    for _ in range(8):
        settle()
        if page.evaluate("SOTA.rpg.s6.line().who")!="N": break
        page.touchscreen.tap(195,760)
    capture("camp",os.path.join(OUT_DIR,"02-camp-vn-dialogue.png"))

    story=page.evaluate("""() => {
      const lines=STORY.wall[1][0];
      return {lines,wall:"art6/zone1-01-rat-entrance.webp"};
    }""")
    play("wall",story["lines"],{"wall":story["wall"]})
    for _ in range(8):
        settle()
        if page.evaluate("SOTA.rpg.s6.line().who")!="N": break
        page.touchscreen.tap(195,760)
    capture("story",os.path.join(OUT_DIR,"03-story-vn-dialogue.png"))

    play("stay",[["H","calm","The room is warm."],["A","calm","I will take the chair."]],{"bg":tavern["bg"]})
    capture("inn", "/tmp/vc18/inn.png")
    play("camp",[["H","happy","Just me and the fire."]],{"bg":camp["bg"]})
    capture("solo","/tmp/vc18/solo.png")
    play("camp",[["N","calm","The fire crackles softly."],["H","calm","Hello."]],{"bg":camp["bg"]})
    capture("narrator")

    for lead in ["hero","mira","sorrel","brunn"]:
        page.evaluate("(lead)=>{QA.close();QA.party(lead)}",lead)
        play("tavern",[["H","calm","My turn."],["A","calm","And mine."]],{"bg":tavern["bg"]})
        capture("lead-"+lead)
        page.touchscreen.tap(195,760)
        capture("lead-"+lead+"-second")
    page.evaluate("()=>{QA.close();QA.party('hero')}")

    page.evaluate("""() => {
      QA.close();
      const nodes=DialogueTree.nodes();
      const n=nodes.find(n=>n.choices&&n.choices.length>=3)||nodes[0];
      DialogueTree.playNode(n,{bg:SOTA.rpg.s5.campBg()});
    }""")
    for _ in range(20):
        settle()
        if page.locator("#s6d .s6tree-btn").count(): break
        page.touchscreen.tap(195,760)
    capture("choices","/tmp/vc18/choices.png")
    if page.locator("#s6d .s6tree-btn").count():
        page.locator("#s6d .s6tree-btn").first.tap()
        page.wait_for_timeout(200)
        results["choice_after"]=page.evaluate("QA.state()")

    page.evaluate("()=>{QA.close();SOTA.rpg.s6.H.created();}")
    capture("opening","/tmp/vc18/opening.png")

    page.evaluate("()=>{QA.close();SOTA.rpg.s6.H.owner(0,'GREET');}")
    capture("owner","/tmp/vc18/owner.png")

    page.evaluate("()=>QA.close()")
    page.evaluate("()=>SOTA.rpg.s6.H.camp(0)")
    page.wait_for_timeout(500)
    if page.evaluate("SOTA.storyOpen()"):
        capture("actual-camp","/tmp/vc18/actual-camp.png")

    browser.close()

out={"results":results,"console_errors":console_errors,"console_warnings":console_warnings,"page_errors":page_errors}
with open("/tmp/vc18/qa.json","w") as f:json.dump(out,f,indent=2)
for k,v in results.items():
 if not v: 
   print(k,v);continue
 print(k,json.dumps({x:v.get(x) for x in ["name","text","mode","overflow","oldPortrait","panel","bgRect"]}))
 print("  ",[(c["src"],c["side"],c["ok"],c["rect"]) for c in v.get("chars",[])])
print("ERRORS",console_errors,page_errors,"WARNINGS",console_warnings)
assert not console_errors and not page_errors
