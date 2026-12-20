from playwright.sync_api import sync_playwright
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/chromium')
 p=b.new_page(has_touch=True)
 p.on("pageerror",lambda e:print(e))
 p.goto('http://localhost:3000/')
 for size,name in [((1366,768),'pc'),((390,844),'movel')]:
  p.set_viewport_size(dict(zip(('width','height'),size)))
  p.wait_for_timeout(800)
  p.screenshot(path='../'+name+'.png')
  p.locator('[data-action=tilt]').click()
  p.wait_for_timeout(450)
  p.screenshot(path='../'+name+'25.png')
  p.locator('[data-action=flat]').click()
  p.wait_for_timeout(350)
 b.close()
