from pathlib import Path
from playwright.sync_api import sync_playwright
with sync_playwright() as api:
    browser = api.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
    page = browser.new_page(reduced_motion='reduce')
    errors = []
    page.on('response',lambda r: errors.append(r.url) if r.status>=400 else None)
    page.on('request',lambda r: errors.append(r.url) if not r.url.startswith('http://127.0.0.1:4173/') else None)
    for width in [1280,768,390,320]:
        page.set_viewport_size({'width':width,'height':850})
        for path in sorted(Path('dist').rglob('*.html')):
            url='http://127.0.0.1:4173/'+str(path.relative_to('dist'))
            page.goto(url)
            page.evaluate("document.fonts.ready")
            assert page.locator('h1').count() == 1
            assert page.locator('h1').is_visible()
            relative = path.relative_to('dist').as_posix().replace('index.html', '')
            origin = 'https://huggingbeetle.com/'
            assert page.locator('link[rel=canonical]').get_attribute('href') == origin + relative
            for locale, prefix in [('ko', 'ko/'), ('en', ''), ('x-default', '')]:
                alternate = page.locator(f'link[hreflang="{locale}"]')
                assert alternate.get_attribute('href') == origin + prefix + relative.removeprefix('ko/')
            assert page.locator('meta[name=description]').get_attribute('content').strip()
            assert page.locator('img:not([alt])').count() == 0
            page.keyboard.press('Tab')
            assert page.locator('.skip').evaluate('el => el === document.activeElement')
            page.keyboard.press('Enter')
            page.wait_for_function("document.activeElement.id === 'main'", timeout=3000)
            page.evaluate('window.scrollTo(0, 0)')
            assert page.evaluate('document.documentElement.scrollWidth<=innerWidth'),(width,path)
            assert page.evaluate('[...document.images].every(i=>i.naturalWidth>0)')
            if width in [1280,390] and path.name=='index.html':
                page.screenshot(path=f'preview/{path.parent.name}-{width}.png',full_page=True)
            if path.name in ('contact.html', 'privacy.html'):
                email = 'support@huggingbeetle.com'
                contact = page.get_by_role('link', name=email, exact=True)
                assert contact.get_attribute('href') == 'mailto:' + email
                contact.click(trial=True)
                assert 'TODO' not in page.locator('main').inner_text()
            if path.name == 'privacy.html':
                ko = path.parent.name == 'ko'
                policy = page.locator('.policy').inner_text()
                terms = (['시행 전', '사업자등록 후 확정 예정', '공개 시 확정 예정', '문의 처리 완료 후 최대 1년']
                         if ko else ['Not in effect', 'Pending business registration', 'To be set at publication',
                                     'up to one year after we resolve it'])
                terms += (['외부 브라우저', '대상 연령과 아동', '테마와 자동 잠금 설정'] if ko
                          else ['external browser', 'children’s privacy', 'theme and auto-lock'])
                for phrase in terms + ['Android WebView', 'AES-256-GCM', 'Google Drive', 'ImprovMX', 'Gmail']:
                    assert phrase in policy, (path, phrase)
                assert page.locator('meta[name="robots"]').get_attribute('content') == 'noindex'
            if path.name == 'apps.html':
                page.locator('article a').click()
                assert page.url == url.replace('apps.html', 'privacy.html')
                page.go_back()
            if width==1280:
                for link in page.locator('a,link[rel=icon]').evaluate_all('els=>els.map(e=>e.href)'):
                    if link.startswith('mailto:'):
                        assert path.name in ('contact.html', 'privacy.html') and link == 'mailto:' + email
                    else:
                        assert page.request.get(link).ok,link
            page.locator('.langs a:not([aria-current])').click()
            assert page.url.endswith('/'+path.name)
            assert page.locator('html').get_attribute('lang')==('en' if path.parent.name=='ko' else 'ko')
        print(width,'passed')
    assert not errors,errors
    page.goto("http://127.0.0.1:4173/")
    page.locator(".button").click()
    assert page.url.endswith("/apps.html")
    page.locator("article a").click()
    assert page.url.endswith("/privacy.html")
    page.set_content('<body style="margin:0">'+''.join(f'<img width="24" height="24" src="/assets/{name}.svg">' for name in ['logo','logo-transparent','favicon']))
    page.screenshot(path='preview/icons.png',clip=dict(x=0,y=0,width=72,height=24))
    browser.close()
