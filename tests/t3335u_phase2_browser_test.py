"""t3335u PHASE 2 (VER 110) in the real game at Jeremy's measured size (360x780 CSS, devicePixelRatio 3, headless Chromium), real taps:
 old save: a real VER 109 L24 save loads by Continue; each member keeps all 6 skills, 5 active, and the party list says 3 skill picks ready.
 tab:     Backpack > Skills tab opens the panel: 5 slots, the 6th skill in the unused list, Use asks which to swap out, a slot tap swaps.
 pick:    Pick skill shows 3 cards (1 upgrade + 2 new); taking one learns it.
 full:    an L50 warrior with all 16 skills: 5 slots + 11 unused rows (44 px+), slots at least 52 px wide.
 fight:   the fight Skill/Spells menus list only the active 5 with rank MP.
 journal: the Inventory page's Skills button opens the same panel.
 Every screen is checked for anything sticking out past 360 px.
Usage: python tests/t3335u_phase2_browser_test.py [base_url]   (T3335_SHOTS=dir for screenshots)"""
import sys,os,json
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
BASE=sys.argv[1] if len(sys.argv)>1 else 'http://127.0.0.1:8825/'
sys.argv=[sys.argv[0],BASE]
import stage4_fix_tests as T
from playwright.sync_api import sync_playwright
HERE=os.path.dirname(os.path.abspath(__file__))
SHOTS=os.environ.get('T3335_SHOTS','');passed=failed=0;ev=T.ev
OVER='''(()=>{const W=innerWidth,out=[];for(const e of document.querySelectorAll("body *")){if(!e.offsetParent&&getComputedStyle(e).position!=="fixed")continue;const r=e.getBoundingClientRect();if(r.width<1||r.height<1)continue;if(r.right>W+0.5||r.left<-0.5){if(getComputedStyle(e).visibility==="hidden")continue;out.push((e.id||e.className||e.tagName)+":"+(e.textContent||"").trim().slice(0,30)+" ["+Math.round(r.left)+","+Math.round(r.right)+"]");}}return {W,dpr:devicePixelRatio,sw:document.documentElement.scrollWidth,out:out.slice(0,15)};})()'''
# buttons cut by a clipping box smaller than the screen (the journal page, panels); Eve t3335u: 'Open backpack' was cut at the page bottom
CLIP='(()=>{const H=innerHeight,out=[];for(const e of document.querySelectorAll("button,[role=button],input,a")){if(!e.offsetParent)continue;const r=e.getBoundingClientRect();if(r.width<1||r.height<1)continue;let p=e.parentElement;while(p&&p!==document.body){const cs=getComputedStyle(p);if(/(auto|scroll|hidden|clip)/.test(cs.overflowY+" "+cs.overflowX)){const q=p.getBoundingClientRect();if(q.height<0.9*H){const inter=!(r.bottom<=q.top||r.top>=q.bottom||r.right<=q.left||r.left>=q.right),inside=r.top>=q.top-0.5&&r.bottom<=q.bottom+0.5&&r.left>=q.left-0.5&&r.right<=q.right+0.5;if(inter&&!inside)out.push((e.textContent||e.className).trim().slice(0,30)+" cut by "+(p.className||p.id||p.tagName)+" ["+Math.round(r.top)+"-"+Math.round(r.bottom)+" in "+Math.round(q.top)+"-"+Math.round(q.bottom)+"]");}}p=p.parentElement;}}return out.slice(0,15);})()'
def run(name,f,p):
  global passed,failed
  try:f(p);passed+=1;print('PASS',name,flush=True)
  except Exception as e:failed+=1;print('FAIL',name,repr(e)[:700],flush=True)
def noover(pg,n):
  o=ev(pg,OVER);o['clip']=ev(pg,CLIP);print('OVERFLOW-CHECK',n,json.dumps(o),flush=True);T.check(o['W']==360 and o['dpr']==3,f'viewport {o}');T.check(o['sw']<=360 and not o['out'],f'{n}: overflow {o}');T.check(not o['clip'],f'{n}: clipped {o["clip"]}')
def shot(pg,n):
  # t3335u phase 3 (Eve): screenshots only after the toast (save / join / skills note) is gone
  for _ in range(60):
    if ev(pg,'!document.querySelector("#s4toast.on")'):break
    pg.wait_for_timeout(200)
  T.check(ev(pg,'!document.querySelector("#s4toast.on")'),f'{n}: toast still showing');pg.wait_for_timeout(250)
  noover(pg,n)
  if SHOTS:os.makedirs(SHOTS,exist_ok=True);pg.screenshot(path=os.path.join(SHOTS,n))
def ctx(p):
  b=p.chromium.launch();c=b.new_context(viewport={'width':360,'height':780},device_scale_factor=3,has_touch=True,is_mobile=True,service_workers='block');return b,c
def ui(pg):return ev(pg,'SOTA.rpg.ui()')
def tap(pg,sel):T.ttap(pg,sel);pg.wait_for_timeout(150)
def old_save(p):
  o=json.load(open(os.path.join(HERE,'fixtures','t3335u','browser-v109-L24.json')));raw=json.dumps(o)
  b,c=ctx(p);pg=T.fresh(c,{'sota.dev.nostory':'1','sota.party.slot0':raw,'sota.party':raw,'sota.party.active':'0'});return b,pg,o

def t_old_save_party(p):
  b,pg,o=old_save(p)
  L=ev(pg,'SOTA.rpg.live().party.map(c=>({s:c.skills,a:RPG.activeOf(c),p:RPG.picksPending(c)}))')
  want={'mage':['mend','rift','storm','nova','bolt'],'rogue':['smoke','assassin','flurry','shadow','stab']}  # t3335u phase 3: strongest 5; phase 4: all-target x2.0, rogue keeps a hide skill
  for k,c in enumerate(L):T.check(c['s']==o['party'][k]['skills'],f'skills changed {c}');T.check(c['a']==want[o['party'][k]['cls']],f'active {c}');T.check(c['p']==3,f'picks {c}')
  T.check('Skills tab' in ev(pg,'document.getElementById("s4toast").textContent||""'),'no one-time Skills note on load')
  ev(pg,'SOTA.rpg.partyScreen()');pg.wait_for_timeout(300)
  n=ev(pg,'[...document.querySelectorAll("#s4 .glowt")].filter(e=>/3 skill picks ready/.test(e.textContent)).length');T.check(n==3,f'party list picks shown {n}')
  shot(pg,'party-list-picks.png');b.close()

def t_skills_tab(p):
  b,pg,o=old_save(p);ev(pg,'SOTA.rpg.bagScreen(0)');pg.wait_for_timeout(300)
  tap(pg,'[data-sktab]');T.check(ev(pg,'!!document.getElementById("skpanel")'),'panel did not open')
  T.check(ev(pg,'document.querySelectorAll("#skpanel [data-skslot]").length')==5,'not 5 slots')
  w=ev(pg,'[...document.querySelectorAll("#skpanel [data-skslot]")].map(e=>Math.round(e.getBoundingClientRect().width))');T.check(min(w)>=52,f'slot widths {w}')
  h=ev(pg,'[...document.querySelectorAll("#skpanel [data-skslot],#skpanel .skuse,[data-sktab]")].map(e=>Math.round(e.getBoundingClientRect().height))');T.check(min(h)>=44,f'tap heights {h}')
  fs=ev(pg,'[...document.querySelectorAll("#skpanel .skn:not([data-fit]),#skpanel .skm")].map(e=>parseFloat(getComputedStyle(e).fontSize))');T.check(min(fs)>=12 and max(fs)<=13,f'label sizes {fs}')
  T.check(ev(pg,'!!document.querySelector("#skpanel [data-skrow=frost]")'),'frost (the weakest since phase 4) not in the unused list')
  # t3335u phase 3: Graphics icons (whole CSS px, pixelated, real svg art, no letters) and the painted tab
  ic=ev(pg,'[...document.querySelectorAll("#skpanel .skic")].map(e=>{const r=e.getBoundingClientRect(),cs=getComputedStyle(e);return {w:r.width,h:r.height,ir:cs.imageRendering,svg:!!e.querySelector("svg.sic-svg"),t:e.textContent,sm:e.classList.contains("sm")}})')
  T.check(ic and all(x['svg'] and x['t']=='' and x['ir']=='pixelated' for x in ic),f'icons not art/pixelated {ic[:3]}')
  T.check(all((x['w'],x['h'])==((16,16) if x['sm'] else (32,32)) for x in ic),f'icon sizes not whole 32/16 px {[(x["w"],x["h"]) for x in ic]}')
  tb=ev(pg,'(()=>{const t=document.querySelector("[data-sktab]"),r=t.getBoundingClientRect();return {w:r.width,h:r.height,bg:getComputedStyle(t).backgroundImage}})()')
  T.check(tb['w']==112 and tb['h']==44 and 'tab-skills' in tb['bg'],f'tab art {tb}')
  T.check('paper-tile' in ev(pg,'getComputedStyle(document.getElementById("skpanel")).backgroundImage'),'panel paper art missing')
  sw=ev(pg,'[...document.querySelectorAll("#skpanel [data-skslot]")].map(e=>e.getBoundingClientRect().width)');T.check(all(abs(w-60)<0.01 for w in sw),f'slots not 60 px at 360: {sw}')
  ev(pg,'document.getElementById("skpanel").scrollIntoView({block:"start"})');pg.wait_for_timeout(200);shot(pg,'skills-tab.png')
  tap(pg,'[data-skuse=frost]');T.check(ev(pg,'!!document.querySelector("[data-skswapnote=frost]")'),'no swap prompt');noover(pg,'skills-tab-swap')
  tap(pg,'[data-skslot="4"]');a=ev(pg,'RPG.activeOf(SOTA.rpg.live().party[0])');T.check(a==['mend','rift','storm','nova','frost'],f'swap result {a}')
  T.check(ev(pg,'!!document.querySelector("#skpanel [data-skrow=bolt]")'),'bolt not moved to the unused list');b.close()

def t_pick(p):
  b,pg,o=old_save(p);ev(pg,'SOTA.rpg.bagScreen(1)');pg.wait_for_timeout(300);tap(pg,'[data-learn="1"]');T.check(ui(pg)=='skill',f'pick screen not open {ui(pg)}')
  k=ev(pg,'[...document.querySelectorAll("[data-pick-kind]")].map(b=>b.dataset.pickKind+":"+b.dataset.pickId)');T.check(len(k)==3 and k[0].startswith('up:') and all(x.startswith('new:') for x in k[1:]),f'cards {k}')
  hs=ev(pg,'[...document.querySelectorAll("[data-pick-kind]")].map(e=>Math.round(e.getBoundingClientRect().height))');T.check(min(hs)>=44,f'card heights {hs}')
  shot(pg,'pick-screen.png');nid=k[1].split(':')[1];tap(pg,f'[data-pick-id={nid}]')
  T.check(nid in ev(pg,'SOTA.rpg.live().party[1].skills'),'card did not teach the skill');T.check(ev(pg,'RPG.picksPending(SOTA.rpg.live().party[1])')==2,'pick not spent');b.close()

def t_full(p):
  b,c=ctx(p);pg=T.fresh(c,{'sota.dev.nostory':'1'});T.full_create(pg,'Brannocsson','human','warrior')
  ev(pg,'(()=>{const c=SOTA.rpg.live().party[0];c.lvl=50;c.skills=RPG.SKILLS.warrior.map(s=>s.id);RPG.migrateSkills(c);c.ranks.cleave=3;c.ranks.titan=2;c.active=["cleave","titan","steelstorm","warlord","worldbreaker"];c.mp=RPG.maxMp(c);})()')
  ev(pg,'SOTA.rpg.openSkills(0)');pg.wait_for_timeout(300);T.check(ev(pg,'document.querySelectorAll("#skpanel [data-skrow]").length')==11,'not 11 unused rows')
  hs=ev(pg,'[...document.querySelectorAll("#skpanel [data-skrow]")].map(e=>Math.round(e.getBoundingClientRect().height))');T.check(min(hs)>=44,f'row heights {hs}')
  ev(pg,'document.getElementById("skpanel").scrollIntoView({block:"start"})');pg.wait_for_timeout(200);shot(pg,'skills-tab-full-L50.png')
  m=ev(pg,'[document.querySelector("[data-skslot=\\"0\\"] .skrk-r").textContent,document.querySelector("[data-skslot=\\"0\\"] .skrk-mp").textContent]');T.check(m==['R3','6\u00a0MP'],f'rank block {m}')
  ln=ev(pg,'[...document.querySelectorAll("#skpanel .skrk")].map(e=>Math.round(e.getBoundingClientRect().height/parseFloat(getComputedStyle(e).lineHeight)))');T.check(all(x==2 for x in ln),f'rank block not 2 lines {ln}')
  # fight menu: only the active 5, rank MP
  ev(pg,'(()=>{const m=RPG.encounter(1,1,.2,"normal",1)[0];m.atk=0.0001;m.hp=m.maxhp=99999;SOTA.rpg.startFight([m]);})()');pg.wait_for_timeout(500)
  tap(pg,'#fparty button.s4nl:not([disabled])');tap(pg,'[data-cmd4=skill]')
  sk=ev(pg,'[...document.querySelectorAll("#s4br [data-sk]")].map(b=>b.textContent.trim())');T.check(len(sk)==5,f'fight skills {sk}')
  T.check(sk[0].startswith('Cleave R3 6MP') and any(x.startswith('Titan Strike R2 17MP') for x in sk) and not any('Rally' in x for x in sk),f'fight menu {sk}')
  fi=ev(pg,'[...document.querySelectorAll("#s4br [data-sk] .skic")].map(e=>[e.getBoundingClientRect().width,e.getBoundingClientRect().height,!!e.querySelector("svg")])');T.check(len(fi)==5 and all(x==[16,16,True] for x in fi),f'fight menu icons {fi}')
  shot(pg,'fight-menu.png');b.close()

# t3335u phase 3 (Eve): every one of the 64 names in a slot wraps only at spaces (no word split over lines, nothing cut), shrunk if needed
NAMECHK='''(()=>{const out=[];for(const n of document.querySelectorAll("#skpanel .skslot .skname")){const t=n.textContent,tn=n.firstChild,nr=n.getBoundingClientRect();
 if(n.scrollWidth>n.clientWidth+0.5||n.scrollHeight>n.clientHeight+0.5)out.push({t,bad:"cut",sw:n.scrollWidth,cw:n.clientWidth,sh:n.scrollHeight,ch:n.clientHeight});
 let i=0;for(const w of t.split(/[ \u00ad]/)){const rs=[];for(let k=i;k<i+w.length;k++){const r=document.createRange();r.setStart(tn,k);r.setEnd(tn,k+1);const q=[...r.getClientRects()];if(q.length)rs.push(q[q.length-1]);}/* per character, last box: after a soft-hyphen break the next char also reports the hyphen box on the line above (Graphics' LINES_JS rule) */const tops=new Set(rs.map(x=>Math.round(x.top)));
  if(tops.size>1)out.push({t,bad:"split inside a syllable piece: "+w});rs.forEach(x=>{if(x.right>nr.right+0.5||x.left<nr.left-0.5)out.push({t,bad:"piece sticks out: "+w});});i+=w.length+1;}
 out.push({t:t.replace(/\u00ad/g,""),ok:1,fs:parseFloat(getComputedStyle(n).fontSize),lines:Math.round(n.scrollHeight/(parseFloat(getComputedStyle(n).lineHeight)||14))});}return out;})()'''
def t_all_names(p):
  for font in ['game','noto']:all_names(p,font)
def all_names(p,font):
  # game: the sheet's own stack (Georgia, serif; Gelasio on this box). noto: forced Noto Serif, Android's serif fallback (Graphics' mock font)
  b,c=ctx(p);pg=T.fresh(c,{'sota.dev.nostory':'1'});T.full_create(pg,'Brannocsson','human','warrior');seen={};bad=[]
  if font=='noto':ev(pg,'(()=>{const s=document.createElement("style");s.textContent=":root{--sk-font:\\"Noto Serif\\",serif}";document.head.appendChild(s);})()')
  for cls in ['warrior','rogue','archer','mage']:
    ids=ev(pg,f'RPG.SKILLS.{cls}.map(s=>s.id)')
    for g in range(0,16,5):
      grp=ids[g:g+5] if len(ids[g:g+5])==5 else ids[-5:]
      ev(pg,'([cls,grp])=>{const L=SOTA.rpg.live(),c=L.party[0];c.cls=cls;c.lvl=50;c.skills=RPG.SKILLS[cls].map(s=>s.id);c.slotv=1;RPG.migrateSkills(c);c.active=grp.slice();c.mp=RPG.maxMp(c);}',[cls,grp])
      ev(pg,'SOTA.rpg.openSkills(0)');pg.wait_for_timeout(250)
      for r in ev(pg,NAMECHK):
        if r.get('ok'):seen[r['t']]=r
        else:bad.append(r)
      ev(pg,'document.getElementById("skpanel").scrollIntoView({block:"start"})');shot(pg,f'names-{font}-{cls}-{g//5+1}.png')
      if cls=='warrior' and g==15 and font=='game':shot(pg,'skills-tab-long-names.png')
  small=sorted([(v['fs'],k) for k,v in seen.items() if v['fs']<12])
  print('NAMES-CHECK',font,json.dumps({'names':len(seen),'bad':bad[:10],'shrunk':small,'minfs':min(v['fs'] for v in seen.values())}),flush=True)
  T.check(len(seen)==64,f'only {len(seen)} names checked');T.check(not bad,f'names broken: {bad[:6]}');b.close()

def t_journal_button(p):
  b,pg,o=old_save(p);ev(pg,'(()=>{const L=SOTA.rpg.live();L.party.forEach(c=>{for(let k=0;k<6;k++)c.bag.push("potion","ether","p_hide","p_silk");});})()')
  ev(pg,'SOTA.intro.openJournal("inventory")');pg.wait_for_timeout(400)
  bt=ev(pg,'[...document.querySelectorAll(".ijpage button")].map(b=>b.textContent.trim())');T.check(bt[:2]==['Open backpack','Skills'] and 'Move items between bags' in bt,f'inventory buttons {bt}')
  shot(pg,'journal-inventory-long-bag.png')
  tap(pg,'[data-skillsopen]');pg.wait_for_timeout(300);T.check(ui(pg)=='equip' and ev(pg,'!!document.getElementById("skpanel")'),f'journal Skills did not open the panel ({ui(pg)})');b.close()

def t_repair_on_load(p):
  o=json.load(open(os.path.join(HERE,'fixtures','t3335u','browser-v109-L12.json')));o['party']=o['party'][:1];o['lastTav']={'t':0,'x':14,'y':49,'f':0};raw=json.dumps(o)
  b,c=ctx(p);pg=T.fresh(c,{'sota.dev.nostory':'1','sota.party.slot0':raw,'sota.party':raw,'sota.party.active':'0'});pg.wait_for_timeout(300)
  n=ev(pg,'SOTA.rpg.live().party.map(c=>c.name)');T.check(n==['Tess','Mira'],f'party after load {n}');T.check(ev(pg,'RPG.activeOf(SOTA.rpg.live().party[1])')==['stab'],'Mira active')
  pg.reload();pg.wait_for_function('window.SOTA&&SOTA.rpg');pg.wait_for_timeout(500);n=ev(pg,'SOTA.rpg.live().party.map(c=>c.name)');T.check(n==['Tess','Mira'],f'party after reload (no duplicate) {n}');b.close()

with sync_playwright() as p:
  for n,f in [('old L24 save: skills kept, 5 active, 3 picks on the party list',t_old_save_party),('Skills tab: 5 slots, sizes, swap',t_skills_tab),
              ('pick screen: 3 cards, take one',t_pick),('L50 full list + fight menu = active 5',t_full),('all 64 skill names wrap at spaces only (360x780@3)',t_all_names),('journal Skills button + long bag: buttons not cut',t_journal_button),('old save past T1 without Mira: Mira added once on load',t_repair_on_load)]:run(n,f,p)
  run('no page errors',lambda p:T.check(not T.ERRS,f'errors {T.ERRS[:5]}'),p)
print(f'T3335U-P2: {passed} passed, {failed} failed');print('T3335U_P2_EXIT:'+('0' if failed==0 else '1'));sys.exit(0 if failed==0 else 1)
