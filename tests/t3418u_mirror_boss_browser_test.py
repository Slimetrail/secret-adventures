"""t3418u (Jeremy via Eve, commit D) in the real game (headless Chromium):
 mirror boards: EVERY mirror room in every zone (opened one by one) at 360x780@3 and 412x915@1: the board (with its border) is fully
   on screen (zones 4-5 reached x=368 at 360 before D), no horizontal overflow, no clipped buttons; mirror tap targets reported (>= 44 px).
 real play (old saves from tests/fixtures/t3335u_saves loaded by Continue, then a walk with real maze taps and a tap on the door in the
   3D view): the nearest zone 4 mirror room, the nearest zone 5 mirror room, and the boss-row pipe rooms 77 and 84, whose titles say
   "Boss Door". Random fights are off for the walk only (sota.dev.nofight=1, set after the save loaded).
Usage: python tests/t3418u_mirror_boss_browser_test.py [base_url]   (T3418_SHOTS=dir for screenshots)"""
import sys,os,json
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
BASE=sys.argv[1] if len(sys.argv)>1 else 'http://127.0.0.1:8825/'
HERE=os.path.dirname(os.path.abspath(__file__))
_z=open(os.path.join(HERE,'t3335u_pipes_z35_browser_test.py')).read();exec(_z[_z.index('sys.argv=[sys.argv[0],BASE]'):_z.index('def case(')])
SHOTS=os.environ.get('T3418_SHOTS','')
MEAS='''(()=>{const g=document.querySelector("#pboard .pgrid"),r=g.getBoundingClientRect(),ms=[...document.querySelectorAll("#pboard .pmir")].map(b=>b.getBoundingClientRect());
 const de=document.documentElement;return {left:r.left,right:r.right,width:r.width,height:r.height,bottom:r.bottom,vw:innerWidth,vh:innerHeight,sw:Math.max(de.scrollWidth,document.body.scrollWidth),
  minTap:ms.length?Math.min(...ms.map(q=>Math.min(q.width,q.height))):null,mirrors:ms.length,mode:document.getElementById("puz").dataset.mode||"",title:document.getElementById("ptitle").textContent}})()'''
WIDTHS={}
def all_mirrors(p,w,h,dpr):
  b,c=p.chromium.launch(),None;c=b.new_context(viewport={'width':w,'height':h},device_scale_factor=dpr,has_touch=True,is_mobile=True,service_workers='block')
  pg=T.fresh(c);T.full_create(pg,'Tess','human','warrior');drain(pg);cave(pg);drain(pg)
  rooms=ev(pg,'MAZE.rooms.filter(r=>r.p===0).map(r=>[r.id,r.z])');T.check(len(rooms)>=15,f'mirror rooms {rooms}')
  for rid,z in rooms:
    ev(pg,f'SOTA.openPuzzle({rid})');pg.wait_for_timeout(150);m=ev(pg,MEAS);o=ev(pg,OVER);cl=ev(pg,CLIP)
    print('MIRROR',w,json.dumps({'room':rid,'zone':z,**{k:m[k] for k in ('left','right','width','minTap','mirrors')},'sw':o['sw'],'out':o['out'],'clip':cl}),flush=True)
    WIDTHS.setdefault((w,z),set()).add((round(m['width']),round(m['left'],1),round(m['right'],1),round(m['minTap'],1)))
    T.check(m['title'].startswith('Mirror beams'),f'room {rid} is not a mirror room {m["title"]}')
    T.check(m['left']>=0 and m['right']<=w,f'{w}: room {rid} z{z} board off screen {m}');T.check(o['sw']<=w and not o['out'],f'{w}: room {rid} overflow {o}');T.check(not cl,f'{w}: room {rid} clipped {cl}')
    T.check(m['bottom']<=h+1,f'{w}: room {rid} board below the screen {m}');T.check(m['minTap']>=44,f'{w}: room {rid} mirror tap target {m["minTap"]} px')
    T.ttap(pg,'#pclose');pg.wait_for_timeout(100)
  b.close()
DOORS='''rid=>{const N=SOTA.N,D=SOTA.core.DIRS,[x,y]=MAZE.rooms[rid].c,o=[];for(let d=0;d<4;d++){const nx=x-D[d][0],ny=y-D[d][1];if(nx<0||ny<0||nx>=N||ny>=N)continue;
 if(SOTA.roomAt(nx,ny)<0&&SOTA.canMove(nx,ny,d)&&SOTA.contentCap.isOpen(nx,ny))o.push([nx,ny,d]);}return o;}'''
def nearest_door(pg,rids):
  best=None
  for rid in rids:
    for dd in ev(pg,DOORS,rid):
      pth=ev(pg,PATH_JS,dd[:2])
      if pth is not None and (best is None or len(pth)<best[2]):best=(rid,dd,len(pth))
  T.check(best is not None,f'no reachable door among {rids}');return best
def walk_in(pg,rids,label,expect_title):
  rid,dd,n=nearest_door(pg,rids);steps=walk(pg,dd[:2]);face(pg,dd[2]);tp=tap_door(pg,rid);st=ev(pg,'SOTA.puzzle.state()')
  T.check(st and st['id']==rid,f'{label}: tapping the door did not open room {rid}: {st}');m=ev(pg,MEAS)
  print('WALKIN',label,json.dumps({'room':rid,'steps':steps,'door':dd,'tap':tp,**m}),flush=True)
  T.check(m['title']==expect_title(rid),f'{label}: title {m["title"]!r}');T.check(m['left']>=0 and m['right']<=360,f'{label}: board off screen {m}')
  if m['minTap'] is not None:T.check(m['minTap']>=44,f'{label}: tap {m["minTap"]}')
  return rid,m
def t_real_mirror(key,zone):
  def f(p):
    b,pg,info=load(p,'v109',key);ev(pg,'(()=>localStorage.setItem("sota.dev.nofight","1"))()')
    rids=ev(pg,f'(()=>{{const s=new Set(SOTA.rooms().solved);return MAZE.rooms.filter(r=>r.p===0&&r.z==={zone}&&!s.has(r.id)).map(r=>r.id)}})()')
    rid,m=walk_in(pg,rids,f'{key} mirror',lambda r:f'Mirror beams \u00b7 Zone {zone}')
    if SHOTS:shot(pg,f'z{zone}-mirror-room{rid}-from-v109-save.png')
    else:noover(pg,f'z{zone} mirror room {rid}')
    b.close()
  return f
def t_real_boss(p):
  b,pg,info=load(p,'v109','boss');ev(pg,'(()=>localStorage.setItem("sota.dev.nofight","1"))()')
  for rid in (77,84):
    r,m=walk_in(pg,[rid],f'boss room {rid}',lambda r:'Pipe connections \u00b7 Boss Door')
    T.check(m['mode']=='pipes' and ev(pg,f'PUZ.roomTier(MAZE.rooms[{rid}])')==7,f'room {rid} not boss-tier pipes')
    if SHOTS:shot(pg,f'boss-door-room{rid}-pipes-tier7-from-v109-save.png')
    else:noover(pg,f'boss room {rid}')
    T.ttap(pg,'#pclose');pg.wait_for_timeout(300);drain(pg)
  b.close()
with sync_playwright() as p:
  run('360x780@3: every mirror board in every zone fits, taps >= 44 px',lambda p:all_mirrors(p,360,780,3),p)
  run('412x915@1: every mirror board in every zone fits, taps >= 44 px',lambda p:all_mirrors(p,412,915,1),p)
  run('real play: v109 zone 4 save -> walk -> zone 4 mirror room fits at 360',t_real_mirror('z4',4),p)
  run('real play: v109 zone 5 save -> walk -> zone 5 mirror room fits at 360',t_real_mirror('z5',5),p)
  run('real play: v109 boss-row save -> walk -> rooms 77 and 84 titled Boss Door',t_real_boss,p)
  run('no page errors',lambda p:T.check(not T.ERRS,f'errors {T.ERRS[:5]}'),p)
for k in sorted(WIDTHS):print('WIDTHS',k,sorted(WIDTHS[k]),flush=True)
print(f'T3418U: {passed} passed, {failed} failed',flush=True);print('T3418U_EXIT:'+('0' if failed==0 else '1'));sys.exit(0 if failed==0 else 1)
