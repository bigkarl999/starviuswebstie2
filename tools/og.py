from playwright.sync_api import sync_playwright
import pathlib
p = pathlib.Path(__file__).parent
with sync_playwright() as pw:
    b = pw.chromium.launch(executable_path='/usr/bin/google-chrome')
    pg = b.new_page(viewport={'width': 1200, 'height': 630})
    pg.goto((p / 'og.html').resolve().as_uri()); pg.wait_for_timeout(400)
    pg.screenshot(path=str(p.parent / 'static/img/og-default.png'))
    b.close()
