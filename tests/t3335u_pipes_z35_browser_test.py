"""t3335u commit C (Jeremy 5:35 "Add pipe puzzles to zones 3 to 5 too") in the real game at 360x780 CSS, DPR 3 (headless Chromium).
Old saves are REAL saves written by the old builds (VER 109 at 1f2258f and 3c6b766) with tests/../briefs mksave flow: a camp save in
zone 3, 4, 5 and the boss row, with one room solved and the room that is now a pipe room left open (it was Sudoku in that build).
Each save is loaded through the title screen (long-press Continue), then the hero WALKS with real taps on the maze buttons from the camp
to the pipe room's door, turns to it and taps the door drawn in the 3D view: the puzzle opens through the game's own door path (not a test hook).
 checks: position restored, the solved room stays solved, the open room is not solved, it opens as a fresh v2 pipe board at the
 room's tier (z3 t4, z4 t5, z5 t6, boss row t7), the title names the zone (the boss row says Boss Door since t3418u), board fits 360 px, no clipped buttons, no page errors.
 Random fights are switched off for the walk only (localStorage sota.dev.nofight=1, set AFTER the save has loaded).
 FINAL_LOCK: the boss door lock is still Lights Out at tier 7, seed 713507.
Usage: python tests/t3335u_pipes_z35_browser_test.py [base_url]   (Z35_SHOTS=dir for screenshots, Z35_SAVES=dir of saved json)"""
import sys,os,json
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
BASE=sys.argv[1] if len(sys.argv)>1 else 'http://127.0.0.1:8825/'
sys.argv=[sys.argv[0],BASE]
import stage4_fix_tests as T
from playwright.sync_api import sync_playwright
HERE=os.path.dirname(os.path.abspath(__file__))
SHOTS=os.environ.get('Z35_SHOTS','');SAVES=os.environ.get('Z35_SAVES',os.path.join(HERE,'fixtures','t3335u_saves'));passed=failed=0;ev=T.ev
src=open(os.path.join(HERE,'t3344u_pipes_browser_test.py')).read();exec(src[src.index('P2=open'):src.index('BOARD=')])
PATH_JS=open(os.path.join(HERE,'t2721u_zone5_e2e_browser_test.py')).read().split("PATH_JS='''",1)[1].split("'''",1)[0]
TIER={'z3':4,'z4':5,'z5':6,'boss':7};ZN={'z3':3,'z4':4,'z5':5,'boss':5}
def quiet(pg):
  for _ in range(20):
    if pg.evaluate('!(SOTA.mazeInputQuiet&&SOTA.mazeInputQuiet())'):return
    pg.wait_for_timeout(50)
def face(pg,d):
  s=ev(pg,'SOTA.state()');turns=(d-s['f'])%4;quiet(pg)
  if turns==3:T.ttap(pg,'[data-cmd=left]')
  else:
    for _ in range(turns):T.ttap(pg,'[data-cmd=right]');pg.wait_for_timeout(40)
def walk(pg,cell,maxsteps=300):
  n=0
  for _ in range(maxsteps):
    s=ev(pg,'SOTA.state()')
    if [s['x'],s['y']]==list(cell):return n
    if story(pg):drain(pg);continue
    T.check(T.ui(pg) in (None,),f'a screen opened on the walk: {T.ui(pg)}')
    p=ev(pg,PATH_JS,list(cell));T.check(p is not None,f'no open path {s} -> {cell}')
    face(pg,p[0]);quiet(pg);T.ttap(pg,'[data-cmd=fwd]');pg.wait_for_timeout(60);n+=1
  T.check(False,f'walk to {cell} did not arrive')
DOORTAP='''rid=>{SOTA.renderOnce();const sz=SOTA.size(),xs=[];for(let x=0;x<sz.W;x++){const k=SOTA.pick(x);if(k.door===rid&&k.y1>k.y0)xs.push(x);}if(!xs.length)return null;
 const x=xs[xs.length>>1],k=SOTA.pick(x),r=document.getElementById("view").getBoundingClientRect();return {cx:r.left+(x+0.5)/sz.W*r.width,cy:r.top+((k.y0+k.y1)/2)/sz.H*r.height,cols:xs.length};}'''
def tap_door(pg,rid):
  # the real way into a room: tap the door drawn in the 3D view (onViewPointer -> enterDoor -> locked -> openPuzzle(rid,"fwd"))
  for _ in range(30):
    if ev(pg,'SOTA.mazeInputQuiet&&SOTA.mazeInputQuiet()'):pg.wait_for_timeout(100);continue
    break
  pg.wait_for_timeout(250);t=ev(pg,DOORTAP,rid);T.check(t is not None,f'door of room {rid} is not drawn ahead');pg.touchscreen.tap(t['cx'],t['cy']);pg.wait_for_timeout(500);return t
def load(p,tag,key):
  d=json.load(open(os.path.join(SAVES,f'{tag}-{key}.json')));info=d['info']
  b,c=ctx(p);pg=T.fresh(c,d['localStorage'])  # fresh() reloads with the save in place and long-presses Continue on the title
  drain(pg);pg.wait_for_timeout(300);return b,pg,info
def case(tag,key,shoot):
  def f(p):
    b,pg,info=load(p,tag,key);s=ev(pg,'SOTA.state()');cc=info['camp_cell']
    T.check([s['x'],s['y']]==cc,f'position not restored: {s} vs camp {cc}')
    R=ev(pg,'SOTA.rooms()');T.check(info['solved_room'] in R['solved'],f'solved room {info["solved_room"]} lost');T.check(info['open_room'] not in R['solved'],'open room came back solved')
    T.check(ev(pg,'(()=>localStorage.setItem("sota.dev.nofight","1"))()') is None,'flag')
    door=info['door']['door'];n=walk(pg,door[:2]);face(pg,door[2]);rid=info['open_room'];tp=tap_door(pg,rid);st=ev(pg,'SOTA.puzzle.state()')
    T.check(st and st['id']==rid,f'walking into the door did not open room {rid}: {st}')
    mode=ev(pg,'document.getElementById("puz").dataset.mode');tier=ev(pg,f'PUZ.roomTier(MAZE.rooms[{rid}])');v=ev(pg,f'PUZ.forRoom(MAZE.rooms[{rid}],0).pz.v')
    title=ev(pg,'document.getElementById("ptitle").textContent');tiles=ev(pg,'document.querySelectorAll("#pboard [data-mv]").length')
    print('OPENED',json.dumps({'save':f'{tag}-{key}','steps_walked':n,'door_tap':tp,'room':rid,'mode':mode,'tier':tier,'v':v,'solved':st['solved'],'title':title,'tap_targets':tiles}),flush=True)
    T.check(mode=='pipes' and v==2,f'room {rid} is not a v2 pipe board ({mode},{v})');T.check(tier==TIER[key],f'tier {tier} != {TIER[key]}')
    T.check(st['solved'] is False,'pipe room opens solved');T.check((' \u00b7 Boss Door' if key=='boss' else f' \u00b7 Zone {ZN[key]}') in title,f'title {title!r}')  # t3418u D: boss-row rooms say Boss Door
    T.check(tiles>0,'no tappable tiles')
    if shoot:shot(pg,f'{key}-room{rid}-pipes-tier{tier}-from-{tag}-save.png')
    else:noover(pg,f'{tag}-{key}')
    b.close()
  return f
def t_final_lock(p):
  b,pg=game(p);ev(pg,'SOTA.rpg.s6.bossNote()');drain(pg,stop=lambda:ev(pg,'!!document.querySelector("[data-s6b=open]")'))
  g=ev(pg,'(()=>{const g=SOTA.rpg.s6.finalLock();return {t:g.pz.t,n:g.pz.n,tier:g.pz.tier,seed:g.pz.seed}})()');print('FINAL_LOCK',json.dumps(g),flush=True)
  T.check(g['t']==1 and g['tier']==7 and g['seed']==713507,f'FINAL_LOCK changed {g}');b.close()
with sync_playwright() as p:
  tests=[]
  for tag in ('v109','3c6b766'):
    for key in ('z3','z4','z5','boss'):tests.append((f'{tag} save {key}: loads, walk to the door, fresh v2 pipes at tier {TIER[key]}',case(tag,key,tag=='v109')))
  tests.append(('FINAL_LOCK still Lights Out (tier 7, seed 713507)',t_final_lock))
  for name,f in tests:run(name,f,p)
  run('no page errors',lambda p:T.check(not T.ERRS,f'errors {T.ERRS[:5]}'),p)
print(f'T3335U_Z35: {passed} passed, {failed} failed',flush=True);print('T3335U_Z35_EXIT:'+('0' if failed==0 else '1'));sys.exit(0 if failed==0 else 1)
