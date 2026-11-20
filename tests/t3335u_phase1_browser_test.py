"""t3335u PHASE 1 (VER 110) in the real game (412x891 phone, headless Chromium), through real taps:
 journal: the Inventory page has Open backpack and no Open equipment.
 tavern:  arriving saves nothing; the shop Done goes straight back to the tavern; the Zone tab picker has 4 slots plus
          'Leave without saving' (no slot written, no tent); a slot pick still saves with no tent.
 here:    from every near cell of Taverns 1-4 the here tab gives the expected party (Mira at T1, Sorrel at T2, nobody at T3,
          Brunn at T4) and opens the tavern, the same as a bump.
 craft:   at a camp, ingredients tapped into the Craft boxes in a scrambled order make the dish (stew).
 mend:    in a fight, Spells > Mend > a hurt ally heals that ally; Mend on self heals the caster; the log names who and the real gain.
 old:     real VER 109 saves (L12 and L24) load by Continue; party, levels, skills and HP stay.
Usage: python tests/t3335u_phase1_browser_test.py [base_url]   (T3335_SHOTS=dir for screenshots)"""
import sys,os,json,re
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
BASE=sys.argv[1] if len(sys.argv)>1 else 'http://127.0.0.1:8825/'
sys.argv=[sys.argv[0],BASE]
import stage4_fix_tests as T
from playwright.sync_api import sync_playwright
HERE=os.path.dirname(os.path.abspath(__file__))
SHOTS=os.environ.get('T3335_SHOTS','');passed=failed=0
def run(name,f,p):
  global passed,failed
  try:f(p);passed+=1;print('PASS',name,flush=True)
  except Exception as e:failed+=1;print('FAIL',name,repr(e)[:700],flush=True)
def shot(pg,n):
  if SHOTS:os.makedirs(SHOTS,exist_ok=True);pg.screenshot(path=os.path.join(SHOTS,n))
def ctx(p):
  b=p.chromium.launch();c=b.new_context(viewport={'width':412,'height':891},device_scale_factor=1,has_touch=True,is_mobile=True,service_workers='block');return b,c
def setup(p,cls='warrior',pre=None):
  b,c=ctx(p);pr={'sota.dev.nostory':'1'};pr.update(pre or {})
  pg=T.fresh(c,pr);T.full_create(pg,'Tess','elf' if cls=='mage' else 'human',cls)
  T.ev(pg,'(()=>{const L=SOTA.rpg.live();L.campTut="done";})()')
  T.ev(pg,'(()=>{const o=RPG.rng;RPG.rng=s=>{const r=o(s);return ()=>{r();return 0.999;};};})()')
  return b,pg
ev=T.ev
def ui(pg):return ev(pg,'SOTA.rpg.ui()')
def tp(pg,x,y,f):ev(pg,f'SOTA.teleport({x},{y},{f})');pg.wait_for_timeout(150)
def slots(pg):return ev(pg,'[0,1,2,3].map(i=>localStorage.getItem("sota.party.slot"+i))')
def tents(pg):return ev(pg,'SOTA.rpg.live().party.reduce((t,c)=>t+c.bag.filter(x=>x==="tent").length,0)')
def names(pg):return ev(pg,'SOTA.rpg.live().party.map(c=>c.name)')
def tap(pg,sel):T.ttap(pg,sel);pg.wait_for_timeout(120)
# near cells of each tavern (both cells in front of a seam archway; the maze tavern cells), facing the tavern
NEAR={0:[(14,49,0),(14,48,2)],1:[(18,24,1),(19,24,3)],2:[(51,15,0),(51,14,2)],3:[(46,48,1),(47,48,3)]}
EXPECT={0:['Tess','Mira'],1:['Tess','Mira','Sorrel'],2:['Tess','Mira','Sorrel'],3:['Tess','Mira','Sorrel','Brunn']}
PRE={0:0,1:1,2:2,3:2}  # companions already in the party before arriving

def t_journal_inventory(p):
  b,pg=setup(p);ev(pg,'SOTA.intro.openJournal("inventory")');pg.wait_for_timeout(400)
  txt=ev(pg,'[...document.querySelectorAll("button,a,div")].filter(e=>e.offsetParent&&e.children.length===0).map(e=>e.textContent.trim())')
  T.check('Open backpack' in txt,f'no Open backpack: {txt[:40]}');T.check('Open equipment' not in txt,'Open equipment still shown')
  shot(pg,'journal-inventory-no-open-equipment.png');b.close()

def t_tavern_flow(p):
  for t in range(4):
    for cell in NEAR[t][:1]:
      b,pg=setup(p);t0=tents(pg);s0=slots(pg)
      tp(pg,*cell);T.check(ev(pg,'SOTA.rpg.s5.updHere(),document.getElementById("s5here").textContent')==f'‹ Tavern {t+1}','no here tab')
      tap(pg,'#s5here');pg.wait_for_timeout(300)
      if ui(pg)!='tavern':tap(pg,'#s5here');pg.wait_for_timeout(300)  # after a join scene the tab opens the tavern (same as a bump)
      T.check(ui(pg)=='tavern',f'T{t+1}: tavern did not open: {ui(pg)}');T.check(slots(pg)==s0,f'T{t+1}: arrival wrote a save')
      tap(pg,'[data-hub="1"]');T.check(ui(pg)=='buy','shop did not open')
      done=ev(pg,'(()=>{const b=[...document.querySelectorAll("#s4 button")].find(b=>/^(Done|‹ Back)$/.test(b.textContent.trim()));if(!b)return null;b.dataset.t3335done="1";return b.textContent})()')
      T.check(done,'no shop Done');tap(pg,'[data-t3335done]');T.check(ui(pg)=='tavern',f'T{t+1}: shop exit went to {ui(pg)}');T.check(slots(pg)==s0,'shop exit saved')
      tap(pg,'[data-hub="2"]');T.check(ui(pg)=='save-picker',f'T{t+1}: no picker {ui(pg)}')
      T.check(ev(pg,'document.querySelectorAll("[data-save-slot]").length')==4,'not 4 slots');T.check(ev(pg,'(document.querySelector("[data-nosave]")||{}).textContent')=='Leave without saving','no Leave without saving')
      if t==0:shot(pg,'leave-tavern-picker.png')
      if t%2==0:
        tap(pg,'[data-nosave]');T.check(ui(pg) is None,f'T{t+1}: still in {ui(pg)}');T.check(slots(pg)==s0,f'T{t+1}: Leave without saving wrote a save');T.check(tents(pg)==t0,'tent used')
      else:
        tap(pg,'[data-save-slot="1"]');T.check(ui(pg) is None,f'T{t+1}: still in {ui(pg)}');T.check(slots(pg)[1],'slot 2 not written');T.check(tents(pg)==t0,'tent used by a tavern save')
      b.close()

def t_here_tab_party(p):
  for t in range(4):
    for cell in NEAR[t]:
      b,pg=setup(p);ev(pg,f'(n=>{{const L=SOTA.rpg.live();for(const d of RPG.COMPANIONS.slice(0,n))L.party.push(RPG.makeCompanion(d,1));}})({PRE[t]})')
      tp(pg,*cell);ev(pg,'SOTA.rpg.s5.updHere()');T.check(ev(pg,'getComputedStyle(document.getElementById("s5here")).display')=='block',f'T{t+1} {cell}: no here tab')
      tap(pg,'#s5here');pg.wait_for_timeout(400)
      for i in range(20):
        if not ev(pg,'!!(SOTA.storyOpen&&SOTA.storyOpen())'):break
        pg.wait_for_timeout(200);ev(pg,'SOTA.rpg.s6&&SOTA.rpg.s6.skip&&SOTA.rpg.s6.skip()')
      T.check(names(pg)==EXPECT[t],f'T{t+1} {cell}: party {names(pg)} want {EXPECT[t]}')
      if ui(pg)!='tavern':tap(pg,'#s5here');pg.wait_for_timeout(300)
      T.check(ui(pg)=='tavern',f'T{t+1} {cell}: tavern not open ({ui(pg)})');T.check(names(pg)==EXPECT[t],'second tap changed the party')
      b.close()

def t_craft_dish(p):
  b,pg=setup(p);ev(pg,'(()=>{const L=SOTA.rpg.live();L.party[0].bag.push("i_water","i_salt","i_roots");})()')
  cx,cy=ev(pg,'SOTA.rpg.live()&&window.MAZE.camps[0]');tp(pg,cx,cy,0);ev(pg,'SOTA.rpg.s5.campScreen(0)');pg.wait_for_timeout(200)
  tap(pg,'[data-craftopen]');T.check(ev(pg,'!!document.getElementById("s5craftpop")'),'Craft did not open')
  for id in ['i_salt','i_water','i_roots']:
    ev(pg,'(()=>{const b=[...document.querySelectorAll("#s5craftpop [data-cbox]")].find(b=>!b.dataset.item);b.dataset.t3335box="1";})()');tap(pg,'[data-t3335box]');ev(pg,'document.querySelectorAll("[data-t3335box]").forEach(b=>delete b.dataset.t3335box)')
    tap(pg,f'[data-cpick={id}]')
  tap(pg,'#s5craft');T.check(ev(pg,'SOTA.rpg.live().party.some(c=>c.bag.includes("d_stew"))'),'no stew made')
  T.check(ev(pg,'SOTA.rpg.live().recipes.stew')=='earned','stew not in the cookbook');msg=ev(pg,'document.querySelector("#s5craftpop .s5cres").textContent')
  T.check(re.search('You made .*Stew',msg,re.I),f'craft result {msg}');shot(pg,'craft-dish-stew.png');b.close()

def mend_setup(p,hp):
  b,pg=setup(p);ev(pg,'''(hp=>{const L=SOTA.rpg.live();L.party.push(RPG.makeCompanion(RPG.COMPANIONS.find(d=>d.skill==="mend"),3));
   L.party.forEach((c,i)=>{c.hp=hp[i]==null?RPG.maxHp(c,RPG.DIFF[L.diff].hp):hp[i];});const m=RPG.encounter(1,1,.2,"normal",1)[0];m.atk=0.0001;SOTA.rpg.startFight([m]);})''',hp)
  pg.wait_for_timeout(500);return b,pg
def fl(pg):return ev(pg,'document.getElementById("flog").textContent')
def t_mend_ally(p):
  b,pg=mend_setup(p,[9,None]);tap(pg,'#fparty button.s4nl:not([disabled])');tap(pg,'[data-cmd4=defend]');pg.wait_for_timeout(300)
  mp0=ev(pg,'SOTA.rpg.live().party[1].mp');tap(pg,'#fparty button.s4nl:not([disabled])');tap(pg,'[data-cmd4=spells]');tap(pg,'[data-sk=mend]')
  T.check(ev(pg,'document.querySelectorAll("#s4br [data-ally]").length')==2,'no ally picker');shot(pg,'mend-ally-picker.png');tap(pg,'[data-ally="0"]')
  hp=ev(pg,'SOTA.rpg.live().party[0].hp');T.check(hp>9,f'Mend did not heal the ally (hp {hp}) log {fl(pg)}');T.check(ev(pg,'SOTA.rpg.live().party[1].mp')==mp0-4,'MP not paid')
  log=' | '.join(ev(pg,'SOTA.rpg.fight().log.slice(-3)'));T.check(re.search(r'casts Mend on Tess: \+\d+ HP',log),f'log {log}');b.close()
def t_mend_self(p):
  b,pg=mend_setup(p,[None,15]);tap(pg,'#fparty button.s4nl:not([disabled])');tap(pg,'[data-cmd4=defend]');pg.wait_for_timeout(300)
  tap(pg,'#fparty button.s4nl:not([disabled])');tap(pg,'[data-cmd4=spells]');tap(pg,'[data-sk=mend]');tap(pg,'[data-ally="1"]')
  hp=ev(pg,'SOTA.rpg.live().party[1].hp');T.check(hp>15,f'self Mend did nothing: {hp}');log=' | '.join(ev(pg,'SOTA.rpg.fight().log.slice(-3)'))
  T.check('casts Mend on self' in log,f'log {log}');b.close()

def t_old_saves(p):
  for name in ['L12','L24']:
    o=json.load(open(os.path.join(HERE,'fixtures','t3335u','browser-v109-'+name+'.json')))
    b,c=ctx(p);raw=json.dumps(o);pg=T.fresh(c,{'sota.dev.nostory':'1','sota.party.slot0':raw,'sota.party':raw,'sota.party.active':'0'})
    L=ev(pg,'(()=>{const L=SOTA.rpg.live();return L&&{p:L.party.map(c=>[c.name,c.lvl,c.cls,c.hp,c.skills.join()]),gold:L.gold,fm:Object.keys(L.failedMixes||{}),om:Object.keys(L.oddMixes||{}),pos:SOTA.state()}})()')
    T.check(L,f'{name}: save did not load');want=[[x['name'],x['lvl'],x['cls'],x['hp'],','.join(x['skills'])] for x in o['party']]
    T.check(L['p']==want,f'{name}: party {L["p"]} want {want}');T.check(L['gold']==o['gold'],'gold')
    T.check((L['pos']['x'],L['pos']['y'])==(o['at']['x'],o['at']['y']),f'{name}: position {L["pos"]}')
    ev(pg,'SOTA.rpg.s5.updHere()');tap(pg,'#s5here');pg.wait_for_timeout(300);T.check(ui(pg)=='tavern',f'{name}: tavern not open ({ui(pg)})')
    T.check('i_herbs+i_water' not in ev(pg,'Object.keys(SOTA.rpg.live().failedMixes||{})'),f'{name}: broth still a failed mix');b.close()

with sync_playwright() as p:
  for n,f in [('journal inventory has no Open equipment',t_journal_inventory),('tavern: no arrival save, shop exit, leave picker',t_tavern_flow),
              ('here tab party at T1-T4 near cells',t_here_tab_party),('Craft makes a dish',t_craft_dish),('Mend a hurt ally',t_mend_ally),('Mend self',t_mend_self),
              ('old VER 109 saves L12/L24 load',t_old_saves)]:run(n,f,p)
  run('no page errors',lambda p:T.check(not T.ERRS,f'errors {T.ERRS[:5]}'),p)
print(f'T3335U: {passed} passed, {failed} failed');print('T3335U_EXIT:'+('0' if failed==0 else '1'));sys.exit(0 if failed==0 else 1)
