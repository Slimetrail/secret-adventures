"""t3335u PHASE 5 (Jeremy t3344u, pipes v2, VER 110) in the real game at 360x780 CSS, DPR 3 (headless Chromium):
 zone 1 (room 3) and zone 2 (room 9) pipe rooms: board fits, tiles 44 px+, tiles plain (no pipe colour), outlets coloured, rocks are
   not buttons; zone 1 solved through real taps (the answer comes from the solver, tapped tile by tile): the door counts as solved.
 zone 3, zone 5 and boss rows: the game has no pipe rooms there (zones 3-5 use Sudoku in that slot; the boss door is Lights Out,
   sliding tiles and blocks). Their pipe rows (tiers 4, 6, 7) are shown on the real puzzle screen through a TEST-ONLY hook
   (PUZ.forRoom swapped in the page for one room), to prove they fit and are tappable.
   (t3335u commit C: zones 3-5 and the boss row now DO have pipe rooms (26, 42, 54, 61, 77, 84); the real walk-in path for those is
   tested in tests/t3335u_pipes_z35_browser_test.py. These hook rows are kept as an extra fit check.)
 FINAL_LOCK: the real boss door lock screen, unchanged (Lights Out).
 old save: a VER 109 room save (sota.rooms with room 3 solved) loads; room 3 stays solved; room 6 opens a fresh v2 board.
Every screenshot waits for the toast to go and checks overflow past 360 px and clipped buttons.
Usage: python tests/t3344u_pipes_browser_test.py [base_url]   (T3344_SHOTS=dir for screenshots)"""
import sys,os,json
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
BASE=sys.argv[1] if len(sys.argv)>1 else 'http://127.0.0.1:8825/'
sys.argv=[sys.argv[0],BASE]
import stage4_fix_tests as T
from playwright.sync_api import sync_playwright
SHOTS=os.environ.get('T3344_SHOTS','');passed=failed=0;ev=T.ev
P2=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'t3335u_phase2_browser_test.py')).read()
OVER=P2.split("OVER='''",1)[1].split("'''",1)[0];CLIP=P2.split("CLIP='",1)[1].split("'\n",1)[0]
def run(name,f,p):
  global passed,failed
  try:f(p);passed+=1;print('PASS',name,flush=True)
  except Exception as e:failed+=1;print('FAIL',name,repr(e)[:900],flush=True)
def noover(pg,n):
  o=ev(pg,OVER);o['clip']=ev(pg,CLIP);print('OVERFLOW-CHECK',n,json.dumps(o),flush=True);T.check(o['W']==360 and o['dpr']==3,f'viewport {o}');T.check(o['sw']<=360 and not o['out'],f'{n}: overflow {o}');T.check(not o['clip'],f'{n}: clipped {o["clip"]}')
def shot(pg,n):
  for _ in range(60):
    if ev(pg,'!document.querySelector("#s4toast.on")'):break
    pg.wait_for_timeout(200)
  T.check(ev(pg,'!document.querySelector("#s4toast.on")'),f'{n}: toast still showing');pg.wait_for_timeout(250);noover(pg,n)
  if SHOTS:os.makedirs(SHOTS,exist_ok=True);pg.screenshot(path=os.path.join(SHOTS,n))
def ctx(p):
  b=p.chromium.launch();c=b.new_context(viewport={'width':360,'height':780},device_scale_factor=3,has_touch=True,is_mobile=True,service_workers='block');return b,c
def story(pg):return ev(pg,'!!(SOTA.storyOpen&&SOTA.storyOpen())')
def step(pg):ev(pg,'''(()=>{const d=document.getElementById("s6d");if(!d)return;const b=d.querySelector(".s6btns button:not([disabled])");(b||d).dispatchEvent(new PointerEvent("pointerdown",{bubbles:true,cancelable:true}));})()''')
def settle(pg):
  for _ in range(80):
    if not ev(pg,'!!(SOTA.rpg.s6.line()&&SOTA.rpg.s6.line().typing)'):return
    pg.wait_for_timeout(50)
def drain(pg,stop=None,n=400):
  for _ in range(n):
    if not story(pg) or (stop and stop()):return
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
def game(p,extra=None):
  b,c=ctx(p);pg=T.fresh(c,extra);T.full_create(pg,'Tess','human','warrior');drain(pg);cave(pg);drain(pg);return b,pg
BOARD='''(()=>{const g=document.querySelector("#pboard .ppipes"),t=[...document.querySelectorAll("#pboard .ppipe")],r=t.map(e=>e.getBoundingClientRect()),gb=g.getBoundingClientRect();
 return {tiles:t.length,rocks:document.querySelectorAll("#pboard .prock").length,rockBtns:document.querySelectorAll("#pboard button.prock").length,minW:Math.min(...r.map(x=>x.width)),minH:Math.min(...r.map(x=>x.height)),left:gb.left,right:gb.right,bottom:gb.bottom,vh:innerHeight,
  inkOnly:t.every(e=>[...e.querySelectorAll("path,circle")].every(x=>(x.getAttribute("stroke")||x.getAttribute("fill"))==="#3b2a1a")),ports:document.querySelectorAll("#pboard .ppipes > svg circle").length,
  title:document.getElementById("ptitle").textContent,mode:document.getElementById("puz").dataset.mode}})()'''
def board(pg,n,tier,label):
  pg.wait_for_timeout(400);o=ev(pg,BOARD);print('BOARD',label,json.dumps(o),flush=True)
  T.check(o['mode']=='pipes' and o['tiles']+o['rocks']==n*n,f'{label} board {o}');T.check(o['minW']>=44 and o['minH']>=44,f'{label} tiles under 44 px {o}')
  T.check(o['left']>=0 and o['right']<=360,f'{label} board off screen {o}');T.check(o['rockBtns']==0 and o['inkOnly'],f'{label} rocks/ink {o}');T.check(o['ports']>=4,f'{label} outlets {o}')
  T.check(ev(pg,f'PUZ.DIFF.pipes.n[{tier}]')==n,'tier size');return o
def t_z1(p):
  b,pg=game(p);ev(pg,'SOTA.openPuzzle(3)');board(pg,6,2,'zone 1 room 3');shot(pg,'pipes-z1-room3-tier2.png')
  mv=ev(pg,'PUZ.solvePipes(PUZ.forRoom(MAZE.rooms[3]).pz,PUZ.forRoom(MAZE.rooms[3]).s)');T.check(len(mv)>=50,f'zone 1 needs 50+ taps, {len(mv)}')
  for i,m in enumerate(mv):  # the game closes the puzzle and walks through the door on the solving tap
    T.check(ev(pg,'!!SOTA.puzzle.state()'),f'puzzle closed early after {i} of {len(mv)} taps');T.ttap(pg,f'#pboard [data-mv="{m}"]')
  pg.wait_for_timeout(400);T.check(not ev(pg,'SOTA.puzzle.state()'),'puzzle still open after the solver taps');T.check(3 in ev(pg,'SOTA.rooms().solved'),'room 3 not solved')
  print('Z1-TAPS',len(mv),flush=True);b.close()
def t_z2(p):
  b,pg=game(p);ev(pg,'SOTA.openPuzzle(9)');board(pg,7,3,'zone 2 room 9');shot(pg,'pipes-z2-room9-tier3.png')
  ev(pg,'document.querySelector("#pboard [data-mv]").dispatchEvent(new PointerEvent("pointerdown",{bubbles:true,cancelable:true}))');pg.wait_for_timeout(200)
  T.check(ev(pg,'SOTA.puzzle.state().solved')==False,'one tap solved it?');b.close()
def hooked(p,rid,zone,tier,name,label):
  b,pg=game(p);ev(pg,f'(()=>{{const f=PUZ.forRoom;PUZ.forRoom=r=>r.id==={rid}?PUZ.make("pipes",r.z,(r.id+1)*9973+17*r.z,{tier}):f(r);}})()')  # TEST-ONLY hook
  ev(pg,f'SOTA.openPuzzle({rid})');o=board(pg,7,tier,label);T.check(f'Zone {zone}' in o['title'],f'title {o}');shot(pg,name);b.close()
def t_z3(p):hooked(p,25,3,4,'pipes-z3-row-tier4-TEST-HOOK.png','zone 3 row (tier 4), test hook')
def t_z5(p):hooked(p,61,5,6,'pipes-z5-row-tier6-TEST-HOOK.png','zone 5 row (tier 6), test hook')
def t_boss(p):hooked(p,68,5,7,'pipes-boss-row-tier7-TEST-HOOK.png','boss row (tier 7), test hook')
def t_final_lock(p):
  b,pg=game(p);ev(pg,'SOTA.rpg.s6.bossNote()');drain(pg,stop=lambda:ev(pg,'!!document.querySelector("[data-s6b=open]")'))
  T.check(ev(pg,'!!document.querySelector("[data-s6b=open]")'),'boss door lock box not shown')
  g=ev(pg,'(()=>{const g=SOTA.rpg.s6.finalLock();return {t:g.pz.t,n:g.pz.n,tier:g.pz.tier,seed:g.pz.seed}})()');print('FINAL_LOCK',json.dumps(g),flush=True)
  T.check(g['t']==1 and g['tier']==7 and g['seed']==713507,f'FINAL_LOCK is still Lights Out at the boss tier {g}');shot(pg,'final-lock-boss-door-unchanged.png');b.close()
def t_old_save(p):
  # a VER 109 room save: solved rooms are stored as ids, so the save loads untouched (kept puzzle states were memory-only)
  b,c=ctx(p);pg=T.fresh(c,{'sota.rooms':json.dumps({'s':[3],'c':[]})})
  T.check(ev(pg,'SOTA.rooms().solved')==[3],'old save: room 3 lost its solved state')
  ev(pg,'SOTA.openPuzzle(6)');pg.wait_for_timeout(300);T.check(ev(pg,'document.getElementById("puz").dataset.mode')=='pipes' and ev(pg,'PUZ.forRoom(MAZE.rooms[6]).pz.v')==2,'room 6 is not a v2 board')
  T.check(ev(pg,'SOTA.puzzle.state().solved')==False,'room 6 starts solved');b.close()
with sync_playwright() as p:
  for name,f in [('zone 1 room 3: fits, 44 px+, plain tiles, solved through real taps',t_z1),('zone 2 room 9: fits, 44 px+, plain tiles',t_z2),
                 ('zone 3 row (tier 4) on the puzzle screen (test hook)',t_z3),('zone 5 row (tier 6) on the puzzle screen (test hook)',t_z5),('boss row (tier 7) on the puzzle screen (test hook)',t_boss),
                 ('FINAL_LOCK boss door unchanged (Lights Out, tier 7)',t_final_lock),('old VER 109 room save loads; solved room kept; v2 board fresh',t_old_save)]:run(name,f,p)
  run('no page errors',lambda p:T.check(not T.ERRS,f'errors {T.ERRS[:5]}'),p)
print(f'T3344U: {passed} passed, {failed} failed',flush=True);print('T3344U_EXIT:'+('0' if failed==0 else '1'));sys.exit(0 if failed==0 else 1)
