"""t3335u PHASE 4 (VER 110) in the real game at 360x780 CSS, DPR 3 (headless Chromium), story ON, with the TEST-ONLY talk fixture
(tests/fixtures/t3338u-talks-test.js, placeholder text, test:true; the game itself ships no t3338u batch yet):
 art:      first find of room 4 alone -> a hero-alone talk after the fixed wall piece; revisits with Mira draw a 'later' talk once per rest.
 portrait: a test 1:2 sheet (tests/fixtures/t3338u-portraits) -> tall 124x248 box, top anchored, 2x file at DPR 3, laugh->happy,
           angry -> PNG fallback, tired->sad->calm; legacy square art stays 124x124; the wall art never overlaps the portrait.
 owners:   K1 Brannoc gets the existing owner art in the dialogue box; a test 3:5 owner sheet gives a 124x207 box.
 tavern/camp/after-food: owner greeting, then a first-visit story, later a later-visit story; camp and after-food talks.
 fights:   start line overlay; fightLow (down/low-hp) at most 1 per fight, none on a warning round; a real monster turn calls fightLow;
           win line on the Victory panel when due, never on a boss win.
 repeat:   6 new games on one device (save keys cleared, device key kept): the first-find talk of room 4 never repeats until all 5 played.
 icons:    Skills tab slot shots for Mend and Blade Flurry (final icon set, skill-icons.js 9782dd3d).
Every screenshot waits for the toast to go and checks overflow past 360 px and clipped buttons.
Usage: python tests/t3338u_phase4_browser_test.py [base_url]   (T3338_SHOTS=dir for screenshots)"""
import sys,os,json
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
BASE=sys.argv[1] if len(sys.argv)>1 else 'http://127.0.0.1:8825/'
sys.argv=[sys.argv[0],BASE]
import stage4_fix_tests as T
from playwright.sync_api import sync_playwright
SHOTS=os.environ.get('T3338_SHOTS','');passed=failed=0;ev=T.ev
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
  T.check(ev(pg,'!document.querySelector("#s4toast.on")'),f'{n}: toast still showing');T.check(ev(pg,'!(SOTA.intro&&SOTA.intro.caveOpen())'),f'{n}: the opening cave card covers the screen');pg.wait_for_timeout(250);noover(pg,n)
  if SHOTS:os.makedirs(SHOTS,exist_ok=True);pg.screenshot(path=os.path.join(SHOTS,n))
def ctx(p):
  b=p.chromium.launch();c=b.new_context(viewport={'width':360,'height':780},device_scale_factor=3,has_touch=True,is_mobile=True,service_workers='block');return b,c
def tap(pg,sel):T.ttap(pg,sel);pg.wait_for_timeout(150)
def story(pg):return ev(pg,'!!(SOTA.storyOpen&&SOTA.storyOpen())')
def cur(pg):return ev(pg,'(()=>{const d=document.getElementById("s6d");return d&&d.classList.contains("on")?{scene:d.dataset.scene||"",who:d.dataset.who||"",emo:d.dataset.emo||"",text:(d.querySelector(".s6t")||{}).textContent||""}:null})()')
def step(pg):ev(pg,'''(()=>{const d=document.getElementById("s6d");if(!d)return;const b=d.querySelector(".s6btns button:not([disabled])");(b||d).dispatchEvent(new PointerEvent("pointerdown",{bubbles:true,cancelable:true}));})()''')
def settle(pg):
  for _ in range(80):
    if not ev(pg,'!!(SOTA.rpg.s6.line()&&SOTA.rpg.s6.line().typing)'):return
    pg.wait_for_timeout(50)
def drain(pg,stop=None,n=400):
  lines=[]
  for _ in range(n):
    if not story(pg):return lines
    settle(pg);c=cur(pg)
    if c and (not lines or lines[-1]!=c):lines.append(c)
    if stop and c and stop(c):return lines
    step(pg);pg.wait_for_timeout(30)
  return lines
def cave(pg):
  # the opening cave card (intro.js) waits for its title, then a tap, like a player
  for _ in range(40):
    if ev(pg,'!!(SOTA.intro&&SOTA.intro.caveOpen())'):break
    pg.wait_for_timeout(100)
  for _ in range(150):
    if not ev(pg,'!!(SOTA.intro&&SOTA.intro.caveOpen())'):return
    if ev(pg,'(document.getElementById("icave")||{dataset:{}}).dataset.titleShown==="1"'):pg.touchscreen.tap(200,450)
    pg.wait_for_timeout(100)
  T.check(False,'cave card did not close')
def game(p,cls='warrior',race='human',mira=False,lvl=12):
  b,c=ctx(p);pg=T.fresh(c);T.full_create(pg,'Tess',race,cls);drain(pg);cave(pg);drain(pg)
  ev(pg,'window.T38_ALLOW_TEST=true');pg.add_script_tag(url=BASE+'tests/fixtures/t3338u-talks-test.js')
  n=ev(pg,'TalkPicker.test.useTalks(window.SA_TALKS_T3338U).talks.length');T.check(n==61,f'fixture talks {n}')
  if mira:ev(pg,f'(()=>{{const L=SOTA.rpg.live();L.party.push(RPG.makeCompanion(RPG.COMPANIONS[0],{lvl}));SOTA.rpg.s6.st().seen.join0=1;}})()')
  return b,pg
def last(pg):return ev(pg,'TalkPicker.test.last()')
def t_art(p):
  b,pg=game(p)
  ev(pg,'SOTA.onRoomOpen(4)');ls=drain(pg,stop=lambda c:c['text'].startswith('[test] room 4 alone'))
  T.check(ls and ls[-1]['text'].startswith('[test] room 4 alone, first find') and ls[-1]['scene']=='art-room',f'art first {ls[-3:]}')
  T.check(any(not x['text'].startswith('[test]') for x in ls),'the fixed wall piece plays before the new talk')
  shot(pg,'art-room-first-hero.png');drain(pg);l=last(pg)[-1];T.check(l['id'].startswith('TEST01-art-4-hero-') and l['visit']=='first',f'last {l}')
  ev(pg,'(()=>{const L=SOTA.rpg.live();L.party.push(RPG.makeCompanion(RPG.COMPANIONS[0],12));SOTA.rpg.s6.st().seen.join0=1;})()')
  ev(pg,'SOTA.onRoomRevisit(4)');T.check(not story(pg),'the first find counts for this rest: no revisit talk until a camp')
  ev(pg,'S6H.camp(0)');drain(pg)
  ev(pg,'SOTA.onRoomRevisit(4)');ls=drain(pg,stop=lambda c:c['text'].startswith('[test] room 4 revisit'));T.check(ls and ls[-1]['text'].startswith('[test] room 4 revisit'),f'revisit {ls}')
  shot(pg,'art-room-revisit-mira.png');drain(pg);id1=last(pg)[-1]['id']
  ev(pg,'SOTA.onRoomRevisit(4)');T.check(not story(pg),'second revisit in the same rest stays quiet')
  ev(pg,'S6H.camp(0)');drain(pg);ev(pg,'SOTA.onRoomRevisit(4)');ls=drain(pg);id2=last(pg)[-1]['id']
  T.check(id2.startswith('TEST01-art-4-mira-1') and id2!=id1,f'after a rest a different later talk {id1} {id2}');b.close()
def t_portraits(p):
  b,pg=game(p,race='cat',mira=True)
  ev(pg,'SA_PORTRAITS.PARTY.Q={base:"tests/fixtures/t3338u-portraits/test",moods:["calm","happy","shock","angry"],ratio:[1,2],png:true,x2:true}')
  ev(pg,'SOTA.rpg.s6.play("art-room",[["Q","laugh","[test] tall portrait, laugh."],["Q","angry","[test] png fallback."],["Q","tired","[test] tired."]],{wall:"art6/zone1-01-rat-entrance.webp"})')
  settle(pg);pg.wait_for_timeout(400)
  g=ev(pg,'''(()=>{const f=document.querySelector("#s6d .s6pf"),i=f.querySelector("img"),w=document.querySelector("#s6d .s6wall"),fr=f.getBoundingClientRect(),wr=w.getBoundingClientRect();
   return {w:f.clientWidth,h:f.clientHeight,kind:f.dataset.kind,src:i.currentSrc,nw:i.naturalWidth,op:getComputedStyle(i).objectPosition,emo:i.dataset.emo,wallBottom:wr.bottom,pfTop:fr.top,pfBottom:fr.bottom}})()''')
  print('PORTRAIT laugh',json.dumps(g),flush=True)
  T.check(g['w']==124 and g['h']==248 and g['kind']=='party',f'tall box {g}');T.check(g['src'].endswith('test-happy@2x.webp') and g['nw']==300,f'2x happy for laugh (naturalWidth is density-corrected: 600/2) {g}')
  T.check(g['op'] in ('50% 0%','50% 0px'),f'top anchored {g}');T.check(g['wallBottom']<=g['pfTop']+0.5,f'wall overlaps portrait {g}');shot(pg,'portrait-tall-test-laugh.png')
  step(pg);settle(pg);pg.wait_for_timeout(600);g=ev(pg,'(()=>{const i=document.querySelector("#s6d .s6p");return {src:i.currentSrc||i.src,nw:i.naturalWidth,emo:i.dataset.emo}})()')
  T.check(g['src'].endswith('test-angry.png') and g['nw']==300,f'PNG fallback {g}');shot(pg,'portrait-tall-test-png-fallback.png')
  step(pg);settle(pg);pg.wait_for_timeout(400);g=ev(pg,'(()=>{const i=document.querySelector("#s6d .s6p");return {src:i.currentSrc||i.src,emo:i.dataset.emo}})()')
  T.check(g['emo']=='calm' and 'test-calm' in g['src'],f'tired -> sad -> calm {g}');drain(pg)
  ev(pg,'SA_PORTRAITS.PARTY.Q=null');ev(pg,'SOTA.rpg.s6.play("art-room",[["Q","thinking","[test] legacy art."]],{wall:"art6/zone1-01-rat-entrance.webp"})');settle(pg);pg.wait_for_timeout(300)
  g=ev(pg,'(()=>{const f=document.querySelector("#s6d .s6pf"),i=f.querySelector("img");return {h:f.clientHeight,kind:f.dataset.kind,src:i.getAttribute("src"),nw:i.naturalWidth}})()')
  T.check(g['h']==124 and g['kind']=='legacy' and g['src']=='art6/cat-calm.webp' and g['nw']>0,f'legacy {g}');shot(pg,'portrait-legacy-thinking-calm.png');drain(pg);b.close()
def t_owners(p):
  b,pg=game(p,mira=True)
  ev(pg,'S6H.owner(0,"GREET")');settle(pg);pg.wait_for_timeout(400)
  g=ev(pg,'(()=>{const f=document.querySelector("#s6d .s6pf"),i=f.querySelector("img");return {who:document.getElementById("s6d").dataset.who,h:f.clientHeight,w:f.clientWidth,kind:f.dataset.kind,src:i.getAttribute("src"),nw:i.naturalWidth,vis:getComputedStyle(f).visibility}})()')
  T.check(g['who']=='K1' and g['kind']=='owner' and g['src']=='art6/shop/owner-1.webp' and g['nw']>0 and g['h']==121 and g['vis']=='visible',f'K1 {g}');shot(pg,'owner-K1-brannoc.png');drain(pg)
  ev(pg,'SA_PORTRAITS.OWNERS.K2={name:"Wynn",base:"tests/fixtures/t3338u-portraits/test",moods:["calm","happy","shock"],ratio:[3,5],x2:true}');ev(pg,'S6H.owner(1,"GREET")');settle(pg);pg.wait_for_timeout(400)
  g=ev(pg,'(()=>{const f=document.querySelector("#s6d .s6pf");return {h:f.clientHeight,w:f.clientWidth}})()');T.check(g['h']==207 and g['w']==124,f'3:5 owner box {g}');shot(pg,'owner-K2-tall-test.png');drain(pg);b.close()
def t_tavern_camp_food(p):
  b,pg=game(p,mira=True)
  ev(pg,'(()=>{const q=SOTA.rpg.s6.sequential;q.select=()=>null;})()') # the fixture path only: sequential beats keep priority in the game (checked in node)
  ev(pg,'S6H.ownerVisit(0);S6H.tavern(0)');ls=drain(pg,stop=lambda c:c['text'].startswith('[test] tavern'))
  T.check(ls[0]['who']=='K1','owner greeting first');T.check(ls[-1]['text'].startswith('[test] tavern 1 first visit') and ls[-1]['scene']=='tavern',f'first visit {ls}');shot(pg,'tavern-1-first-visit.png');drain(pg)
  ev(pg,'S6H.tavern(0)');T.check(not story(pg),'one story per arrival')
  ev(pg,'SOTA.rpg.live().steps+=3;S6H.ownerVisit(0);S6H.tavern(0)');ls=drain(pg);T.check(any(x['text'].startswith('[test] tavern 1 later visit') for x in ls),f'later {ls}')
  ev(pg,'S6H.camp(0)');ls=drain(pg,stop=lambda c:c['text'].startswith('[test] camp'));T.check(ls[-1]['text'].startswith('[test] camp talk'),f'camp {ls}');shot(pg,'camp-talk.png');drain(pg)
  ev(pg,'S6H.ateMeal("d_test",{hp:1})');ls=drain(pg);T.check(any(x['text'].startswith('[test] after food') for x in ls),f'after food {ls}');b.close()
def fight(pg,boss=False,atk=0.0001):
  ev(pg,f'(()=>{{const m=RPG.encounter(1,1,.2,"normal",1)[0];m.atk={atk};m.hp=m.maxhp=99999;{"m.boss=true;" if boss else ""}SOTA.rpg.startFight([m]);}})()');pg.wait_for_timeout(500)
def t_fights(p):
  b,pg=game(p,mira=True)
  ev(pg,'(()=>{const L=SOTA.rpg.live();L.t38=Object.assign(L.t38||{},{lowGap:1,lowN:0,winGap:1,winN:0});SOTA.rpg.s6.st().afterGap=99;})()')
  fight(pg);o=ev(pg,'(()=>{const f=document.getElementById("s6fl");return f?{t38:f.dataset.t38||"",phase:f.dataset.phase,text:f.textContent}:null})()')
  T.check(o and o['t38'].startswith('TEST01-fight-start-mira'),f'start overlay {o}');shot(pg,'fight-start-line.png')
  T.check(ev(pg,'S6H.fightLow({i:0,kind:"low-hp",warn:true})')==False,'no line on a warning round')
  T.check(ev(pg,'S6H.fightLow({i:1,kind:"down"})')==False,'Mira is the one down and only Mira lines exist -> silent')
  T.check(ev(pg,'S6H.fightLow({i:0,kind:"down"})')==True,'hero down -> Mira line');o=ev(pg,'(()=>{const f=document.getElementById("s6fl");return f?{t38:f.dataset.t38,phase:f.dataset.phase}:null})()')
  T.check(o['phase']=='down' and o['t38'].startswith('TEST01-fight-down-mira'),f'down {o}');shot(pg,'fight-down-line.png')
  T.check(ev(pg,'S6H.fightLow({i:0,kind:"low-hp"})')==False,'at most 1 per fight')
  # win: one line on the Victory panel
  ev(pg,'(()=>{const F=SOTA.rpg.fight();F.m.forEach(m=>{m.hp=1;});})()')
  for _ in range(12):
    if ev(pg,'!SOTA.rpg.fight()||!!SOTA.rpg.fight().over'):break
    i=ev(pg,'SOTA.rpg.turn()');T.ttap(pg,f'#fparty [data-hero="{i}"]');T.ttap(pg,'#s4br [data-cmd4=attack]');T.ttap(pg,'#s4br [data-tgt="0"]');pg.wait_for_timeout(300)
  pg.wait_for_timeout(500);w=ev(pg,'(()=>{const x=document.querySelector("#fmenu .t38win");return x?{t38:x.dataset.t38,text:x.textContent}:null})()')
  T.check(w and w['t38'].startswith('TEST01-fight-win-mira'),f'win line {w}');shot(pg,'fight-win-line.png');tap(pg,'#fdone');drain(pg)
  # boss win: never
  ev(pg,'(()=>{const L=SOTA.rpg.live();L.t38.winGap=1;L.t38.winN=0;})()');fight(pg,boss=True);ev(pg,'(()=>{const F=SOTA.rpg.fight();F.m.forEach(m=>{m.hp=1;});})()')
  for _ in range(12):
    if ev(pg,'!SOTA.rpg.fight()||!!SOTA.rpg.fight().over'):break
    i=ev(pg,'SOTA.rpg.turn()');T.ttap(pg,f'#fparty [data-hero="{i}"]');T.ttap(pg,'#s4br [data-cmd4=attack]');T.ttap(pg,'#s4br [data-tgt="0"]');pg.wait_for_timeout(300)
  pg.wait_for_timeout(400);T.check(ev(pg,'!document.querySelector("#fmenu .t38win")'),'no win line on a boss win');b.close()
def t_fightlow_real(p):
  # a real monster turn calls fightLow: members at 26% HP, a foe that hits; record the hook calls
  b,pg=game(p,mira=True)
  ev(pg,'(()=>{window.__low=[];const o=S6H.fightLow;S6H.fightLow=function(e){window.__low.push(JSON.parse(JSON.stringify(e)));return o.apply(this,arguments);};})()')
  fight(pg,atk=1)
  ev(pg,'(()=>{const L=SOTA.rpg.live(),F=SOTA.rpg.fight();F.m[0].atk=Math.max(...L.party.map(c=>RPG.maxHp(c,1)))*0.05+RPG.defense(L.party[0])*2;L.party.forEach(c=>{c.hp=Math.ceil(RPG.maxHp(c,RPG.DIFF[L.diff].hp)*0.26);});})()')
  for _ in range(16):
    if ev(pg,'window.__low.length>0||!SOTA.rpg.fight()||!!SOTA.rpg.fight().over'):break
    i=ev(pg,'SOTA.rpg.turn()');T.ttap(pg,f'#fparty [data-hero="{i}"]');T.ttap(pg,'#s4br [data-cmd4=defend]');pg.wait_for_timeout(300)
  low=ev(pg,'window.__low');print('FIGHTLOW-REAL',json.dumps(low),flush=True);T.check(low and low[0]['kind'] in ('low-hp','down') and 'warn' in low[0],f'fightLow from a real monster turn {low}');b.close()
def t_repeat_games(p):
  b,c=ctx(p);pg=T.fresh(c);ids=[]
  for g in range(6):
    if g:ev(pg,'(()=>{for(const k of Object.keys(localStorage))if(k!=="sota-talk-heard-v1")localStorage.removeItem(k);})()');pg.reload();pg.wait_for_function('window.SOTA&&SOTA.rpg');T.SPL.pass_splash(pg);ev(pg,'SOTA.setAnim(false)');T.past_title(pg)
    T.full_create(pg,'Tess','human','warrior');drain(pg);cave(pg);drain(pg);ev(pg,'window.T38_ALLOW_TEST=true');pg.add_script_tag(url=BASE+'tests/fixtures/t3338u-talks-test.js');ev(pg,'TalkPicker.test.useTalks(window.SA_TALKS_T3338U)')
    ev(pg,'SOTA.onRoomOpen(4)');drain(pg);ids.append(last(pg)[-1]['id'])
  print('REPEAT-GAMES room 4 first find, 6 new games:',ids,flush=True)
  T.check(len(set(ids[:5]))==5,f'5 games, 5 different talks {ids}');T.check(ids[5] not in ids[2:5],f'game 6 is none of the last 3 {ids}')
  T.check(ev(pg,'!!localStorage.getItem("sota-talk-heard-v1")'),'device key kept');b.close()
def slot_shot(p,cls,race,sid,name):
  b,c=ctx(p);pg=T.fresh(c,{'sota.dev.nostory':'1'});T.full_create(pg,'Tess',race,cls)
  ev(pg,f'(()=>{{const c=SOTA.rpg.live().party[0];c.lvl=50;c.skills=RPG.SKILLS.{cls}.map(s=>s.id);c.slotv=1;RPG.migrateSkills(c);const a=RPG.activeOf(c).filter(x=>x!=="{sid}");c.active=["{sid}"].concat(a).slice(0,5);}})()')
  ev(pg,'SOTA.rpg.openSkills(0)');pg.wait_for_timeout(400)
  g=ev(pg,f'''(()=>{{const s=document.querySelector('#skpanel [data-skslot="0"]'),i=s&&s.querySelector('.skic svg');return {{sk:s&&s.dataset.sk,svg:!!i,same:!!i&&(()=>{{const t=document.createElement('span');t.innerHTML=SOTA_SKILL_ICONS.svg("{sid}",RPG.skillRank(SOTA.rpg.live().party[0],"{sid}"));return t.querySelector('svg').outerHTML===i.outerHTML;}})(),id:i&&i.getAttribute('data-icon-id'),w:i&&i.getBoundingClientRect().width}}}})()''')
  T.check(g['sk']==sid and g['svg'] and g['same'] and g['w']==32,f'{sid} slot {g}')
  ev(pg,'document.getElementById("skpanel").scrollIntoView({block:"start"})');pg.wait_for_timeout(200);shot(pg,name);b.close()
def t_icons(p):
  T.check(True,'');slot_shot(p,'mage','elf','mend','skills-tab-mend-r9.png');slot_shot(p,'rogue','cat','flurry','skills-tab-blade-flurry-r13.png')
with sync_playwright() as p:
  ONLY=os.environ.get('T3338_ONLY','')
  for name,f in [('art rooms: first find + revisit once per rest',t_art),('portrait box: tall 1:2 test sheet, 2x, PNG fallback, mood fallback, legacy 124',t_portraits),
                 ('owner portraits K1 (existing art) and a 3:5 test sheet',t_owners),('tavern first/later, camp, after-food',t_tavern_camp_food),('fight start, low/down limits, win line, no boss line',t_fights),
                 ('fightLow from a real monster turn',t_fightlow_real),('6 new games on one device: no repeat until the bag is used up',t_repeat_games),('Skills tab: Mend r9 and Blade Flurry r13 slots',t_icons)]:
    if not ONLY or any(o in name for o in ONLY.split('|')):run(name,f,p)
  run('no page errors',lambda p:T.check(not T.ERRS,f'errors {T.ERRS[:5]}'),p)
print(f'T3338U-P4: {passed} passed, {failed} failed',flush=True);print('T3338U_P4_EXIT:'+('0' if failed==0 else '1'));sys.exit(0 if failed==0 else 1)
