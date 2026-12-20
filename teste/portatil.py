"""Simula acesso sem recursos externos e testa a troca de cenas entre edições."""
from pathlib import Path
import json
from playwright.sync_api import sync_playwright

with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path='/usr/bin/chromium')
    p=b.new_page()
    p.set_default_timeout(4500)
    errors=[]
    p.on('pageerror', lambda e:errors.append(str(e)))
    p.route('**/*',lambda r:r.fulfill(path='dist/Almas-Impuras-VTT.html') if r.request.is_navigation_request() else r.abort())
    p.goto('https://teste.local/')
    p.wait_for_selector('#titulo:not(:empty)')
    p.wait_for_timeout(500)
    assert p.locator('.row').count()==5
    assert p.evaluate("""()=>{const c=document.querySelector('canvas');return c.getContext('2d').getImageData(c.width/2,c.height/2,1,1).data[1]>30}""")
    p.click('#add')
    p.fill('#name','Ave')
    p.click('[type=submit]')
    p.click('#scene')
    with p.expect_download() as download:
        p.click('#export')
    scene=json.loads(download.value.path().read_bytes())
    assert scene['bg']=='/arte/santuario.webp'
    assert scene['tokens'][-1]['name']=='Ave'
    assert not errors,errors
    b.close()
    print('OK · HTML portátil, sem rede, com imagem, novo token e exportação de cena')
