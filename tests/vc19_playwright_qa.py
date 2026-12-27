import http.server, json, os, socketserver, threading
from playwright.sync_api import sync_playwright

ROOT = os.environ.get("SA_QA_ROOT", "/workspace/projects/secret-adventures")
OUT_DIR = "/workspace/play-prep/secret-adventures/qa-vc19"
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
    page.on('console', lambda m: print(m.text,flush=True) if m.text.startswith('QA ') else None)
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
        play(kind,lines,opt) {this.close();return SOTA.rpg.s6.play(kind,lines,opt||{});}
      };
    }""")

    page.evaluate("() => {SOTA.rpg.s6.setSpeed(0); QA.party('hero');}")

    def state():
        return page.evaluate("""() => {
          const h=document.querySelector('#s6d');
          const vis=e=>{if(!e)return false;const c=getComputedStyle(e);return c.display!=='none'&&c.visibility!=='hidden'&&Number(c.opacity)>0&&e.getClientRects().length>0;};
          const rect=e=>{if(!e)return null;const r=e.getBoundingClientRect();return {x:r.x,y:r.y,w:r.width,h:r.height,b:r.bottom,r:r.right};};
          const im=h.querySelector('.vn-wall-full img');
          let art=null;
          if(im){const r=im.getBoundingClientRect(),s=Math.min(r.width/im.naturalWidth,r.height/im.naturalHeight);const w=im.naturalWidth*s,hh=im.naturalHeight*s;art={x:r.x+(r.width-w)/2,y:r.y+(r.height-hh)/2,w,h:hh,b:r.y+(r.height+hh)/2,r:r.x+(r.width+w)/2};}
          const panel=h.querySelector('.s6box');
          return {open:h.classList.contains('on'),reveal:h.classList.contains('vn-wall-reveal'),story:SOTA.storyOpen(),
            htmlOpen:document.documentElement.classList.contains('s6open'),scene:h.dataset.scene,line:SOTA.rpg.s6.line(),
            queue:SOTA.rpg.s6.queue(),done:window.doneCount||0,
            chars:[...h.querySelectorAll('.vn-char')].filter(vis).map(e=>({src:e.getAttribute('src'),ok:e.complete&&e.naturalWidth>0,border:getComputedStyle(e).borderTopWidth})),
            stage:vis(h.querySelector('.vn-stage')),panel:vis(panel),panelBg:getComputedStyle(panel).backgroundColor,
            panelHidden:panel.getAttribute('aria-hidden'),text:h.querySelector('.s6t').textContent,
            artSrc:im&&im.getAttribute('src'),artLoaded:!!(im&&im.complete&&im.naturalWidth),fit:im&&getComputedStyle(im).objectFit,
            natural:im&&[im.naturalWidth,im.naturalHeight],art,
            hint:vis(h.querySelector('.vn-wall-hint'))?h.querySelector('.vn-wall-hint').textContent:null,
            hintRect:rect(h.querySelector('.vn-wall-hint')),leftovers:h.querySelectorAll('.vn-wall-full,.vn-wall-hint').length,
            choices:h.querySelectorAll('.s6tree-btn').length,locks:h.querySelectorAll('.s7lock').length};
        }""")

    def settle(ms=20):
        page.wait_for_timeout(ms)
        page.wait_for_function("() => !SOTA.rpg.s6.line() || !SOTA.rpg.s6.line().typing",timeout=5000)

    def tap(x=195,y=300):
        page.touchscreen.tap(x,y)
        settle()

    def start(kind,lines,opt):
        page.evaluate("""([kind,lines,opt]) => {
          QA.close();window.doneCount=0;SOTA.rpg.s6.setSpeed(0);
          opt.done=()=>{window.doneCount++;};
          SOTA.rpg.s6.play(kind,lines,opt);
        }""",[kind,lines,opt])
        settle(30)

    def key():
        page.keyboard.press("Enter")
        settle()

    def assert_closed():
        s=state()
        assert not s["open"] and not s["story"] and not s["htmlOpen"],s
        assert not s["reveal"] and s["leftovers"]==0 and s["panelHidden"] is None,s
        return s

    def assert_reveal(src=None, delay=450):
        page.wait_for_function("""() => {const i=document.querySelector('#s6d .vn-wall-full img');return i&&i.complete&&i.naturalWidth>0;}""",timeout=5000)
        page.wait_for_timeout(delay)
        s=state()
        assert s["open"] and s["reveal"],s
        assert not s["chars"] and not s["stage"] and not s["panel"],s
        assert s["fit"]=="contain" and s["artLoaded"],s
        assert s["hint"]=="Tap anywhere to continue",s
        a=s["art"];h=s["hintRect"]
        assert a["x"]>=-0.5 and a["y"]>=-0.5 and a["r"]<=390.5 and a["b"]<=844.5,s
        assert a["b"]<=h["y"]+0.5,s
        if src: assert s["artSrc"]==src,s
        return s

    results={}
    wall="art6/zone1-01-rat-entrance.webp"
    lines=[["H","shock","Who would make something like this down here?"],["H","calm","Whoever it was, they were scared. I can feel it just looking."],["H","calm","Focus. Gold for the medicine. That's the job."]]
    start("wall",lines,{"wall":wall})
    page.wait_for_timeout(500)
    s=state()
    assert s["open"] and not s["reveal"] and s["chars"] and s["panel"],s
    assert all(c["ok"] and c["border"]=="0px" for c in s["chars"]),s
    page.screenshot(path=OUT_DIR+"/01-wall-during-talk.png")
    results["during"]=s
    for i in range(len(lines)):
        s=state()
        assert s["open"] and not s["reveal"] and s["line"]["i"]==i,s
        tap()
    results["reveal"]=assert_reveal(wall)
    assert state()["done"]==0
    page.screenshot(path=OUT_DIR+"/02-wall-after-talk-clear.png")
    tap()
    s=assert_closed()
    assert s["done"]==1,s
    results["closed"]=s

    # Every wall painting: load and inspect each full image in the browser.
    rooms=page.evaluate("() => Object.entries(SOTA.rpg.s6.roomArt()).map(([id,a])=>[Number(id),'art6/'+a[1]+'.webp'])")
    for n,(rid,src) in enumerate(rooms[:3]):
        start("wall",[["H","calm","Look at this."],["Q","calm","I see it."]],{"wall":src})
        key();key()
        assert_reveal(src, delay=340)
        assert state()["done"]==0
        if n==0: tap(20,820)
        elif n==1: page.keyboard.press("Space")
        else: page.keyboard.press("Enter")
        settle()
        assert assert_closed()["done"]==1

    results["all_walls"]=page.evaluate("""async (rooms)=>{
      const h=document.querySelector('#s6d');
      const tick=()=>new Promise(r=>setTimeout(r,0));
      const press=()=>window.dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',bubbles:true,cancelable:true}));
      let count=0;
      for(const [rid,src] of rooms){
        QA.close();let done=0;
        SOTA.rpg.s6.play("wall",[["H","calm","Look at this."]],{wall:src,done:()=>done++});
        await tick();press();
        if(!h.classList.contains('vn-wall-reveal')||done!==0)throw new Error('No reveal for '+src);
        const im=h.querySelector('.vn-wall-full img');
        await im.decode();
        if(im.getAttribute('src')!==src||!im.naturalWidth||getComputedStyle(im).objectFit!=='contain')throw new Error('Bad wall image '+src);
        press();
        if(h.classList.contains('on')||SOTA.storyOpen()||done!==1)throw new Error('Did not close '+src);
        count++;
      }
      return count;
    }""",rooms)
    print("all walls passed",results["all_walls"],flush=True)

    # Actual maze wall entry point, including any queued companion and branching dialogue.
    actual=page.evaluate("""async (rooms) => {
      const out=[];
      const h=document.querySelector('#s6d');
      const tick=()=>new Promise(r=>setTimeout(r,20));
      for(const [rid,src] of rooms){
        QA.close();QA.party('hero');
        const s=SOTA.rpg.s6.st();delete s.walls[rid];if(s.wallHeard)delete s.wallHeard[rid];
        SOTA.rpg.s6.H.wall(rid);
        let reveals=0,scenes=[];
        for(let step=0;step<200 && h.classList.contains('on');step++){
          await tick();
          const line=SOTA.rpg.s6.line();
          if(line&&line.typing)continue;
          const choice=h.querySelector('.s6tree-btn');
          if(h.classList.contains('vn-wall-reveal')){
            reveals++;
            if(SOTA.rpg.s6.queue()!==0)throw new Error('Reveal before queued dialogue ended: '+rid);
            const im=h.querySelector('.vn-wall-full img');
            if(!im||im.getAttribute('src')!==src)throw new Error('Wrong wall art: '+rid);
          }else if(!choice){
            if(!scenes.length||scenes[scenes.length-1]!==h.dataset.scene)scenes.push(h.dataset.scene);
          }
          const target=choice&&!h.classList.contains('vn-wall-reveal')?choice:h;
          target.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,cancelable:true,isPrimary:true}));
        }
        if(h.classList.contains('on')||SOTA.storyOpen()||reveals!==1)
          throw new Error('Actual wall room failed: '+JSON.stringify({rid,reveals,scenes,open:h.className}));
        out.push({room:rid,scenes,reveals});
        console.log('QA actual room',rid);
      }
      return out;
    }""",[r for r in rooms if r[0] in (4,9,26,37,60,80,84)])
    results["actual_rooms"]=actual

    # Branching wall dialogue: choices first, then reply, then reveal.
    for reply in [True,False]:
        page.evaluate("""([wall,reply])=>{
          QA.close();window.doneCount=0;
          const n=DialogueTree.nodes().find(n=>n.choices&&n.choices.length);
          const node=Object.assign({},n,{opener:[["H","calm","What is this?"]],choices:[Object.assign({},n.choices[0],{label:"Look closer",reply:reply?[["H","calm","It is an old painting."]]:[]})]});
          DialogueTree.playNode(node,{wall,done:()=>{window.doneCount++;}});
        }""",[wall,reply])
        settle();tap()
        s=state();assert s["choices"]==1 and not s["reveal"],s
        page.locator("#s6d .s6tree-btn").first.tap();settle()
        if reply:
            s=state();assert not s["reveal"] and s["open"],s
            tap()
        assert_reveal(wall)
        assert state()["done"]==0
        tap()
        assert assert_closed()["done"]==1
    results["branches"]="passed"

    # Non-wall dialogue closes immediately after the final line.
    for kind in ["tavern","camp","stay","opening","join","after-fight"]:
        page.evaluate("""(kind)=>{
          QA.close();window.doneCount=0;
          let bg=null;
          if(kind==='tavern'||kind==='stay')bg=SOTA.rpg.s5.tavernBg(0);
          if(kind==='camp')bg=SOTA.rpg.s5.campBg();
          SOTA.rpg.s6.play(kind,[["H","calm","First line."],["H","calm","Last line."]],{bg,done:()=>{window.doneCount++;}});
        }""",kind)
        settle()
        tap()
        s=state();assert s["open"] and s["panel"] and not s["reveal"],(kind,s)
        tap()
        assert assert_closed()["done"]==1,kind
    results["non_wall"]="passed"

    # Actual tavern banter.
    page.evaluate("()=>{QA.close();SOTA.rpg.live().steps=(SOTA.rpg.live().steps||0)+100;SOTA.rpg.s6.H.tavern(1);}")
    settle()
    tavern_lines=0
    for _ in range(100):
        s=state()
        if not s["open"]:break
        assert not s["reveal"],s
        if s["choices"]:
            page.locator("#s6d .s6tree-btn").first.tap();settle()
        else:
            tavern_lines+=1;tap()
    assert tavern_lines>0
    assert_closed()
    results["actual_tavern_lines"]=tavern_lines

    # Pre-boss letter remains full-frame and proceeds directly to the locks.
    page.evaluate("()=>{QA.close();SOTA.rpg.s6.bossNote();}")
    settle(500)
    page.screenshot(path="/tmp/vc19-boss-letter.png")
    results["boss"]=page.evaluate("""()=>{const h=document.querySelector('#s6d'),i=h.querySelector('.s6wall');return {letter:h.classList.contains('vn-letter'),display:getComputedStyle(i).display,fit:getComputedStyle(i).objectFit,chars:h.querySelectorAll('.vn-char').length};}""")
    for _ in range(20):
        s=state()
        if s["locks"]:break
        assert not s["reveal"],s
        tap()
    s=state();assert s["locks"]==1 and s["panel"] and not s["reveal"],s
    page.evaluate("()=>QA.close()")
    assert_closed()

    # A queued different scene starts cleanly after the reveal.
    start("wall",[["H","calm","Wall."]],{"wall":wall})
    page.evaluate('''()=>{SOTA.rpg.s6.play('tavern',[['H','calm','Tavern next.']],{bg:SOTA.rpg.s5.tavernBg(0)});}''')
    tap();assert_reveal(wall);tap()
    s=state();assert s["open"] and not s["reveal"] and s["panel"] and s["chars"] and s["leftovers"]==0,s
    tap();assert_closed()
    results["queued_transition"]="passed"
    results["footer"]=page.evaluate("()=>document.querySelector('#ititle-foot .ititle-foot-v')?.textContent")
    browser.close()

out={"results":results,"console_errors":console_errors,"console_warnings":console_warnings,"page_errors":page_errors}
with open(OUT_DIR+"/qa.json","w") as f:json.dump(out,f,indent=2)
print(json.dumps({k:v for k,v in results.items() if k!="actual_rooms"},indent=2))
print("actual rooms",len(results["actual_rooms"]))
print("ERRORS",console_errors,page_errors,"WARNINGS",console_warnings)
assert not console_errors and not page_errors
