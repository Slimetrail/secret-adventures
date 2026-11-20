"""t3335u title fix (VER 110): the puzzle screen title always shows in full, in the real game.
For every puzzle type in every zone (room puzzles, the first room of each type and zone), plus the longest title
(a doubled pipes door: "Pipe connections · Zone 2 · Double (1 of 2)"), the boss-row rooms 77 and 84 ("Pipe connections · Boss Door",
plain and doubled; t3418u), at 360x780@3, 412x915@1 and 800x400 (landscape):
 each " · " part stays on one line, the whole text shows (no ellipsis, no clipping, no horizontal overflow), at most 2 lines, font >= 16 CSS px,
 the title box overlaps no visible button (reset, close, the fixed Party button, ...), and the board still fits on screen.
Shots at 360x780@3 (toasts cleared, overflow + clip checks): pipes, Sudoku, Lights Out and the longest title.
Usage: python tests/t3335u_title_fit_browser_test.py [base_url]   (T3335_TITLE_SHOTS=dir for screenshots)"""
import sys,os,json
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
BASE=sys.argv[1] if len(sys.argv)>1 else 'http://127.0.0.1:8825/'
sys.argv=[sys.argv[0],BASE]
import stage4_fix_tests as T
from playwright.sync_api import sync_playwright
SHOTS=os.environ.get('T3335_TITLE_SHOTS','');passed=failed=0;ev=T.ev
P2=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'t3335u_phase2_browser_test.py')).read()
OVER=P2.split("OVER='''",1)[1].split("'''",1)[0];CLIP=P2.split("CLIP='",1)[1].split("'\n",1)[0]
def run(name,f,p):
  global passed,failed
  try:f(p);passed+=1;print('PASS',name,flush=True)
  except Exception as e:failed+=1;print('FAIL',name,repr(e)[:900],flush=True)
def story(pg):return ev(pg,'!!(SOTA.storyOpen&&SOTA.storyOpen())')
def step(pg):ev(pg,'''(()=>{const d=document.getElementById("s6d");if(!d)return;const b=d.querySelector(".s6btns button:not([disabled])");(b||d).dispatchEvent(new PointerEvent("pointerdown",{bubbles:true,cancelable:true}));})()''')
def settle(pg):
  for _ in range(80):
    if not ev(pg,'!!(SOTA.rpg.s6.line()&&SOTA.rpg.s6.line().typing)'):return
    pg.wait_for_timeout(50)
def drain(pg,n=400):
  for _ in range(n):
    if not story(pg):return
    settle(pg);step(pg);pg.wait_for_timeout(30)
def cave(pg):
  for _ in range(40):
    if ev(pg,'!!(SOTA.intro&&SOTA.intro.caveOpen())'):break
    pg.wait_for_timeout(100)
  for _ in range(150):
    if not ev(pg,'!!(SOTA.intro&&SOTA.intro.caveOpen())'):return
    if ev(pg,'(document.getElementById("icave")||{dataset:{}}).dataset.titleShown==="1"'):pg.touchscreen.tap(200,450)
    pg.wait_for_timeout(100)
  T.check(False,'cave card did not close')
def game(p,w,h,dpr):
  # the hero is made in portrait (character creation is a portrait screen), then the phone turns if w>h
  b=p.chromium.launch();c=b.new_context(viewport={'width':min(w,h),'height':max(w,h)},device_scale_factor=dpr,has_touch=True,is_mobile=True,service_workers='block')
  pg=T.fresh(c);T.full_create(pg,'Tess','human','warrior');drain(pg);cave(pg);drain(pg)
  if w>h:pg.set_viewport_size({'width':w,'height':h});pg.wait_for_timeout(400)
  return b,pg
def noover(pg,n):
  o=ev(pg,OVER);o['clip']=ev(pg,CLIP);print('OVERFLOW-CHECK',n,json.dumps(o),flush=True);T.check(o['W']==360 and o['dpr']==3,f'viewport {o}');T.check(o['sw']<=360 and not o['out'],f'{n}: overflow {o}');T.check(not o['clip'],f'{n}: clipped {o["clip"]}')
def shot(pg,n):
  for _ in range(60):
    if ev(pg,'!document.querySelector("#s4toast.on")'):break
    pg.wait_for_timeout(200)
  T.check(ev(pg,'!document.querySelector("#s4toast.on")'),f'{n}: toast still showing');pg.wait_for_timeout(250);noover(pg,n)
  if SHOTS:os.makedirs(SHOTS,exist_ok=True);pg.screenshot(path=os.path.join(SHOTS,n))
MEASURE='''(()=>{const t=document.getElementById("ptitle"),cs=getComputedStyle(t),r=t.getBoundingClientRect(),fs=parseFloat(cs.fontSize),lh=parseFloat(cs.lineHeight)||fs*1.2;
 const hit=[...document.querySelectorAll("button")].filter(b=>{const q=b.getBoundingClientRect();if(!q.width||!q.height)return false;const e=document.elementFromPoint(q.left+q.width/2,q.top+q.height/2);return e&&(e===b||b.contains(e));})
  .map(b=>({id:b.id||b.className,r:b.getBoundingClientRect()})).filter(x=>x.r.left<r.right&&x.r.right>r.left&&x.r.top<r.bottom&&x.r.bottom>r.top).map(x=>x.id);
 // Eve (Phase 5 review): box intersection of the title TEXT (a Range over it) and the title box against EVERY header button
 // (any shown button in the top 120 px: reset, close, the fixed Party/hint button, lockpick ...), no visibility guess
 const rg=document.createRange();rg.selectNodeContents(t);const tr=rg.getBoundingClientRect(),boxes=[tr,r];
 const head=[...document.querySelectorAll("button")].filter(b=>{const q=b.getBoundingClientRect(),cs2=getComputedStyle(b);return q.width>0&&q.height>0&&q.top<120&&cs2.visibility!=="hidden"&&cs2.display!=="none";})
  .filter(b=>{const q=b.getBoundingClientRect();return boxes.some(x=>q.left<x.right&&q.right>x.left&&q.top<x.bottom&&q.bottom>x.top);}).map(b=>b.id||b.getAttribute("aria-label")||b.className);
 const bd=document.querySelector("#pboard").getBoundingClientRect();
 return {text:t.textContent,parts:[...t.querySelectorAll("span")].map(x=>x.getClientRects().length),fs,lines:Math.round(r.height/lh),sw:t.scrollWidth,cw:t.clientWidth,sh:t.scrollHeight,ch:t.clientHeight,ell:cs.textOverflow,ws:cs.whiteSpace,ovx:cs.overflowX,
  left:r.left,right:r.right,top:r.top,bottom:r.bottom,overlap:hit,headHit:head,text_box:[tr.left,tr.top,tr.right,tr.bottom],boardBottom:bd.bottom,boardRight:bd.right,vw:innerWidth,vh:innerHeight}})()'''
def check_title(pg,label):
  m=ev(pg,MEASURE);print('TITLE',label,json.dumps(m,ensure_ascii=False),flush=True)
  T.check(m['fs']>=16,f'{label}: font under 16 px {m}');T.check(m['lines']<=2,f'{label}: more than 2 lines {m}')
  T.check(m['sw']<=m['cw']+1 and m['sh']<=m['ch']+1,f'{label}: title text cut {m}');T.check(m['ell']!='ellipsis','ellipsis');T.check(m['parts'] and all(n==1 for n in m['parts']),f'{label}: a title part is split across lines {m}')
  T.check(m['left']>=0 and m['right']<=m['vw'] and m['top']>=0,f'{label}: title off screen {m}');T.check(not m['overlap'],f'{label}: title under buttons {m["overlap"]}');T.check(not m['headHit'],f'{label}: a header button box intersects the title {m["headHit"]}')
  # t3418u (commit D): the zone 4-5 mirror boards now fit too (they reached x=368 at 360 before), no allowance left
  T.check(m['boardRight']<=m['vw']+1,f'{label}: board off screen {m}')
  T.check(m['boardBottom']<=m['vh']+1,f'{label}: board below the screen {m}');return m
ROOMS='''(()=>{const o=[];for(let z=1;z<=5;z++)for(let p=0;p<=4;p++){const r=MAZE.rooms.find(x=>x.z===z&&x.p===p);if(r)o.push([r.id,z,p]);}return o;})()'''
def all_titles(p,w,h,dpr,tag,shots=False):
  b,pg=game(p,w,h,dpr);rooms=ev(pg,ROOMS);T.check(len(rooms)>=20,f'rooms {rooms}');names=set()
  for rid,z,ty in rooms:
    ev(pg,f'SOTA.openPuzzle({rid})');pg.wait_for_timeout(200);m=check_title(pg,f'{tag} room {rid} z{z} p{ty}');names.add(m['text'].split(' \u00b7 ')[0])
    if shots and rid==3:shot(pg,'title-pipes-z1-room3.png')
    if shots and ty==1 and z==1:shot(pg,f'title-lights-out-z1-room{rid}.png')
    if shots and ty==2 and z==3:shot(pg,f'title-sudoku-z3-room{rid}.png')
    ev(pg,'SOTA.puzzle.close()')
  T.check({'Mirror beams','Lights Out','Pipe connections','Sudoku','Moving blocks','Sliding tiles'}<=names,f'types seen {names}')
  # t3418u: the boss-row pipe rooms 77 and 84 say "Boss Door" (not "Zone 5"), plain and doubled
  for rid in (77,84):
    ev(pg,f'SOTA.openPuzzle({rid})');pg.wait_for_timeout(200);m=check_title(pg,f'{tag} boss room {rid}');T.check(m['text']=='Pipe connections \u00b7 Boss Door',f'room {rid} title {m["text"]}')
    if shots:shot(pg,f'title-boss-door-room{rid}.png')
    ev(pg,'SOTA.puzzle.close()')
  ev(pg,'(()=>{const L=SOTA.rpg.live();L.lockFail=Object.assign(L.lockFail||{},{77:2});})()');ev(pg,'SOTA.openPuzzle(77)');pg.wait_for_timeout(200)
  m=check_title(pg,f'{tag} boss room 77 doubled');T.check(m['text']=='Pipe connections \u00b7 Boss Door \u00b7 Double (1 of 2)',f'doubled boss title {m["text"]}');ev(pg,'SOTA.puzzle.close()')
  # the longest title: a doubled pipes door (the Rogue's lockpick failed on it), zone 2 room 9
  ev(pg,'(()=>{const L=SOTA.rpg.live();L.lockFail=Object.assign(L.lockFail||{},{9:2});})()');ev(pg,'SOTA.openPuzzle(9)');pg.wait_for_timeout(200)
  m=check_title(pg,f'{tag} longest');T.check(m['text']=='Pipe connections \u00b7 Zone 2 \u00b7 Double (1 of 2)',f'longest title text {m["text"]}')
  if shots:shot(pg,'title-longest-doubled-pipes-z2-room9.png')
  print('LONGEST',tag,m['fs'],m['lines'],flush=True);b.close()
with sync_playwright() as p:
  run('360x780@3: every type and zone + longest title fit, shots',lambda p:all_titles(p,360,780,3,'360',True),p)
  run('412x915: every type and zone + longest title fit',lambda p:all_titles(p,412,915,1,'412'),p)
  run('800x400 landscape: every type and zone + longest title fit',lambda p:all_titles(p,800,400,1,'land'),p)
  run('no page errors',lambda p:T.check(not T.ERRS,f'errors {T.ERRS[:5]}'),p)
print(f'T3335U-TITLE: {passed} passed, {failed} failed',flush=True);print('T3335U_TITLE_EXIT:'+('0' if failed==0 else '1'));sys.exit(0 if failed==0 else 1)
