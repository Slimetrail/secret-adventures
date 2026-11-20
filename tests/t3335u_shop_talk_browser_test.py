"""t3335u commit E (playtest FIX 1 on dd9cfd5, /workspace/followups/playtest/sa-110-dd9cfd5.md) in the real game at 360x780@3:
the tester's path, all by real taps: New Game (hero made by taps, story ON), walk with the maze buttons from the start to Tavern 1
(14,49) (fights on the way are fought by taps), tap '‹ Tavern 1', then Shop, then Food, and buy Bread, Butter and Herbs.
 checks: while Brannoc's shop line is up, the Food tab works at once (VER 109 playtest #3); after the 3rd buy a talk line opens and
 (a) it does not cover any list row on screen, (b) a tap on a fully visible item buys it (gold goes down, toast), (c) ONE tap on the
 talk box closes it; no page errors. Shots: talk up on the shop page and over the Food list, and after the buy.
Usage: python tests/t3335u_shop_talk_browser_test.py [base_url]   (T3335_SHOP_SHOTS=dir for screenshots)"""
import sys,os,json
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
BASE=sys.argv[1] if len(sys.argv)>1 else 'http://127.0.0.1:8825/'
HERE=os.path.dirname(os.path.abspath(__file__))
sys.argv=[sys.argv[0],BASE]
import stage4_fix_tests as T
import splash_helper as SPL
from playwright.sync_api import sync_playwright
SHOTS=os.environ.get('T3335_SHOP_SHOTS','');passed=failed=0
_s=open(os.path.join(HERE,'t2721u_zone5_e2e_browser_test.py')).read();exec(_s[_s.index("WAIT='Please wait"):_s.index('SOLVE_JS=')])
P2=open(os.path.join(HERE,'t3335u_phase2_browser_test.py')).read();OVER=P2.split("OVER='''",1)[1].split("'''",1)[0];CLIP=P2.split("CLIP='",1)[1].split("'\n",1)[0]
_t=open(os.path.join(HERE,'t3335u_title_fit_browser_test.py')).read();exec(_t[_t.index('def cave(pg):'):_t.index('def game(')])
def run(name,f,p):
  global passed,failed
  try:f(p);passed+=1;print('PASS',name,flush=True)
  except Exception as e:failed+=1;print('FAIL',name,repr(e)[:900],flush=True)
def snap(pg,n):
  for _ in range(40):
    if ev(pg,'!document.querySelector("#s4toast.on")'):break
    pg.wait_for_timeout(150)
  o=ev(pg,OVER);o['clip']=ev(pg,CLIP);print('OVERFLOW-CHECK',n,json.dumps(o),flush=True);T.check(o['W']==360 and o['dpr']==3,f'viewport {o}');T.check(o['sw']<=360 and not o['out'],f'{n}: overflow {o}')
  if SHOTS:os.makedirs(SHOTS,exist_ok=True);pg.screenshot(path=os.path.join(SHOTS,n))
TALK='''(()=>{const d=document.getElementById("s6d");if(!d||!d.classList.contains("on"))return null;const b=d.querySelector(".s6box").getBoundingClientRect();
 return {scene:d.dataset.scene,who:d.dataset.who,text:(d.querySelector(".s6t")||{}).textContent,box:[b.left,b.top,b.right,b.bottom]}})()'''
ROWS='''(()=>[...document.querySelectorAll("#s4 .s5row,#s4 .s5tab")].map(e=>{const r=e.getBoundingClientRect();return {id:e.dataset.buy||e.dataset.tab||e.textContent.trim().slice(0,20),r:[r.left,r.top,r.right,r.bottom]}}).filter(x=>x.r[3]>0&&x.r[1]<innerHeight&&x.r[2]>x.r[0]))()'''
def covered(pg):
  t=ev(pg,TALK)
  if not t:return []
  bx=t['box'];return [r['id'] for r in ev(pg,ROWS) if r['r'][0]<bx[2] and r['r'][2]>bx[0] and r['r'][1]<bx[3] and r['r'][3]>bx[1]]
def gold(pg):return ev(pg,'SOTA.rpg.live().gold')
def fully_visible_row(pg,skip=()):
  # a list row whose centre is really on top (no talk box over it), tapped by the finger at its centre
  return ev(pg,'''sk=>{for(const e of document.querySelectorAll("#s4 .s5row[data-buy]")){if(sk.includes(e.dataset.buy)||e.classList.contains("off"))continue;const r=e.getBoundingClientRect();if(r.top<0||r.bottom>innerHeight)continue;
  const t=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);if(t&&(t===e||e.contains(t)))return {id:e.dataset.buy,x:r.left+r.width/2,y:r.top+r.height/2};}return null;}''',list(skip))
INFO={}
def t_shop_path(p):
  b=p.chromium.launch();c=b.new_context(viewport={'width':360,'height':780},device_scale_factor=3,has_touch=True,is_mobile=True,service_workers='block')
  pg=T.fresh(c);hook(pg,'shop');T.full_create(pg,'Tess','human','warrior');drain(pg);cave(pg);drain(pg)
  s=walk_to(pg,(14,49));INFO['walk_fights']=dict(walk_fights);print('ARRIVED',s,walk_fights,flush=True)
  for _ in range(4):
    if ev(pg,'SOTA.state().f')==0:break
    T.ttap(pg,'[data-cmd=right]');pg.wait_for_timeout(200)
  drain(pg);pg.wait_for_timeout(300);T.check(ev(pg,'document.getElementById("s5here").textContent')=='‹ Tavern 1','no ‹ Tavern 1 tab')
  for _ in range(3):
    if T.ui(pg)=='tavern':break
    T.ttap(pg,'#s5here');pg.wait_for_timeout(400);drain(pg)
  T.check(T.ui(pg)=='tavern',f'tavern not open {T.ui(pg)}');drain(pg)
  T.ttap(pg,'[data-hub="1"]');pg.wait_for_timeout(400);T.check(T.ui(pg)=='buy',f'shop not open {T.ui(pg)}')
  t=ev(pg,TALK);print('SHOP-OPEN-TALK',json.dumps(t),flush=True);INFO['owner_line']=t
  if t:
    snap(pg,'e1-shop-owner-line-up.png');cv=covered(pg);T.check(not cv,f'owner line covers {cv}')
    T.ttap(pg,'[data-tab="food"]');pg.wait_for_timeout(400)
    T.check(T.ui(pg)=='shop-food',f'Food tab did nothing while the shop line was up (ui {T.ui(pg)})')
  else:T.ttap(pg,'[data-tab="food"]');pg.wait_for_timeout(400);T.check(T.ui(pg)=='shop-food','Food did not open')
  if ev(pg,TALK):tapbox_real(pg)
  ev(pg,'SOTA.rpg.s6.setSpeed(24)')  # the game's own typing speed for the talk under test (drain() set it to 0)
  buys=[];talk=None
  for item in ['i_bread','i_butter','i_herbs','i_bread','i_butter','i_herbs']:
    g0=gold(pg);T.ttap(pg,f'[data-buy="{item}"]');pg.wait_for_timeout(500);buys.append((item,g0,gold(pg)))
    T.check(gold(pg)<g0,f'buying {item} did not take gold ({g0} -> {gold(pg)})')
    talk=ev(pg,TALK)
    if talk:break
  print('BUYS',buys,'TALK',json.dumps(talk),flush=True);INFO['buys']=buys;INFO['talk']=talk
  T.check(talk is not None,'no talk line after the buys');pg.wait_for_timeout(1200)
  snap(pg,'e2-food-list-talk-up-after-3rd-buy.png')
  cv=covered(pg);print('COVERED',cv,'ROWS',json.dumps(ev(pg,ROWS))[:600],flush=True);T.check(not cv,f'the talk box covers list rows {cv}')
  row=fully_visible_row(pg);T.check(row is not None,'no fully visible row');g0=gold(pg)
  pg.touchscreen.tap(row['x'],row['y']);pg.wait_for_timeout(500);g1=gold(pg);toast=ev(pg,'document.getElementById("s4toast").textContent')
  print('TAP-WHILE-TALK',row,g0,g1,toast,flush=True);INFO['tap_while_talk']=[row['id'],g0,g1,toast]
  T.check(g1<g0 and toast.startswith('Bought'),f'tap on {row["id"]} while the talk was up did nothing ({g0}->{g1}, {toast!r})')
  snap(pg,'e3-bought-while-talk-up.png')
  if ev(pg,TALK):
    INFO['talk_line_before_close']=ev(pg,'SOTA.rpg.s6.line()');tapbox_real(pg);pg.wait_for_timeout(1500);pg.wait_for_timeout(300);INFO['one_tap_closed']=ev(pg,TALK) is None;T.check(ev(pg,TALK) is None,'one tap on the talk box did not close it');T.check(ev(pg,'!document.documentElement.classList.contains("s6shop-closing")'),'box left hidden')
  else:INFO['one_tap_closed']='talk had already ended after the buy'
  b.close()
def tapbox_real(pg):
  bx=ev(pg,TALK)['box'];pg.touchscreen.tap((bx[0]+bx[2])/2,(bx[1]+bx[3])/2);pg.wait_for_timeout(250)
with sync_playwright() as p:
  run('real path: new game -> Tavern 1 -> Shop -> Food -> buy; talk never blocks or covers the list; one tap closes it',t_shop_path,p)
  run('no page errors',lambda p:T.check(not ERRS and not T.ERRS,f'errors {(ERRS+T.ERRS)[:5]}'),p)
print('INFO',json.dumps(INFO,default=str),flush=True)
print(f'T3335U-SHOP: {passed} passed, {failed} failed',flush=True);print('T3335U_SHOP_EXIT:'+('0' if failed==0 else '1'));sys.exit(0 if failed==0 else 1)
