"""Rodar com o app compilado servido em localhost:3000, Chromium e Playwright."""
import json
from playwright.sync_api import sync_playwright
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/chromium')
 errors=[]
 def start(url='http://localhost:3000/',mobile=False):
  p=b.new_page(viewport={'width':390,'height':844} if mobile else {'width':1366,'height':768},has_touch=True)
  p.set_default_timeout(4500)
  p.on('pageerror',lambda err: errors.append(str(err)))
  p.goto(url)
  p.wait_for_selector('#titulo:not(:empty)')
  p.wait_for_timeout(300)
  return p
 def click(p,key):p.locator('[data-action='+key+']').click()
 def drag(p,x,y,dx,dy):
  p.mouse.move(x,y)
  p.mouse.down()
  p.mouse.move(x+dx,y+dy,steps=5)
  p.mouse.up()
  p.wait_for_timeout(240)
 def scene(p):
  return p.evaluate("""()=>new Promise(ok=>{
   const db=indexedDB.open('almas-impuras-vtt',1)
   db.onsuccess=()=>{const r=db.result.transaction('cenas').objectStore('cenas').get('local');r.onsuccess=()=>ok(r.result)}
  })""")
 p=start()
 click(p,'next')
 p.wait_for_timeout(100)
 assert scene(p)['turn']=='t1'
 click(p,'undo')
 drag(p,553,516,65,-65)
 assert scene(p)['tokens'][0]['x']==9.5
 click(p,'undo')
 click(p,'tilt')
 p.wait_for_timeout(450)
 assert p.locator('[data-action=tilt]').get_attribute('aria-pressed')=='true'
 click(p,'flat')
 p.wait_for_timeout(390)
 click(p,'add')
 p.fill('#name','Fera da floresta')
 p.click('[type=submit]')
 p.wait_for_timeout(200)
 assert scene(p)['tokens'][-1]['name']=='Fera da floresta'
 click(p,'add')
 p.click('#import')
 p.set_input_files('#json',{'name':'ficha.json','mimeType':'application/json','buffer':json.dumps({'t':'ficha-almas-impuras','ficha':{'f':{'nome':'Ana','pv':'9','pvm':'15','pm':'3','pmm':'8'},'notas':'privadas'}}).encode()})
 assert p.input_value('#name')=='Ana'
 assert p.input_value('#max')=='15'
 p.click('[type=submit]')
 p.wait_for_timeout(300)
 assert 'privadas' not in str(scene(p))
 p.reload()
 p.wait_for_selector('#titulo:not(:empty)')
 assert len(scene(p)['tokens'])==7
 print('OK · movimento, iniciativa, modos, importar ficha, criação e persistência')
 click(p,'room')
 p.click('[type=submit]')
 p.select_option('#grant','t0')
 p.click('[type=submit]')
 player_link=p.input_value('#url')
 g=start(player_link)
 p.select_option('#grant','')
 p.click('[type=submit]')
 spectator=start(p.input_value('#url'))
 drag(spectator,553,516,65,-65)
 assert scene(p)['tokens'][0]['x']==8.5
 p.click('#close')
 assert g.locator('#add').is_disabled()
 assert g.locator('[data-action=next]').is_disabled()
 drag(g,813,516,65,65)
 assert scene(p)['tokens'][3]['x']==12.5
 drag(g,553,516,65,-65)
 assert scene(p)['tokens'][0]['x']==9.5
 click(p,'next')
 g.wait_for_selector('[data-id=t1].current')
 g.mouse.click(618,451)
 assert 'Você controla' in g.inner_text('#modal')
 g.click('#close')
 click(p,'room')
 p.click('#end')
 g.wait_for_selector('text=Sala encerrada ou convite indisponível.')
 spectator.wait_for_selector('text=Sala encerrada ou convite indisponível.')
 expired=start(player_link)
 expired.wait_for_selector('text=Sala encerrada ou convite indisponível.')
 print('OK · mestre, jogador, observador, convite expirado, permissão de movimento, turnos e fim da sala')
 m=start(mobile=True)
 assert m.locator('.fold').count()==1
 m.touchscreen.tap(91,530)
 assert m.input_value('#name')=='Kael'
 m.tap('#close')
 m.tap('[data-action=rule]')
 assert '1,5 m' in m.inner_text('#hint')
 m.tap('[data-action=move]')
 dev=m.context.new_cdp_session(m)
 def touch(kind,points):
  dev.send("Input.dispatchTouchEvent",{"type":kind,"touchPoints":[{"x":x,"y":y,"id":i} for i,(x,y) in enumerate(points)]})
 touch("touchStart",[(91,530)])
 touch("touchStart",[(91,530),(200,440)])
 touch("touchMove",[(70,570),(270,390)])
 touch("touchEnd",[])
 assert m.locator('[data-action=reset]').inner_text()!='100%'
 m.tap('[data-action=reset]')
 m.tap('[data-action=fold]')
 m.tap('[data-action=next]')
 m.wait_for_timeout(180)
 assert scene(m)['tokens'][0]['x']==8.5
 m.tap('[data-action=map]')
 m.set_input_files('#mapFile','public/arte/herois.webp')
 m.fill('#title','Teste')
 m.check('#clear');m.tap('[type=submit]')
 m.wait_for_selector('#titulo:text("Teste")')
 assert not scene(m)['tokens']
 assert scene(m)['bg'].startswith('data:image/')
 print('OK · toque, edição, régua e troca do mapa')
 assert not errors,errors
 b.close()
