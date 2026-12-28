import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
import { spawn } from 'node:child_process';
import { chromium } from 'playwright';

const origin = 'http://127.0.0.1:4173';
const server = spawn(process.execPath, ['node_modules/vite/bin/vite.js', 'preview', '--host', '127.0.0.1', '--port', '4173', '--strictPort'], {stdio:'inherit'});
let browser;
try {
  for (let i=0; i<60; i++) {
    try { if ((await fetch(origin)).ok) break; } catch {}
    if (i===59) throw new Error('Preview server unavailable');
    await new Promise(resolve=>setTimeout(resolve,500));
  }
  await mkdir('browser-screenshots',{recursive:true});
  browser = await chromium.launch();
  for (const width of [320,390,768,1024,1440]) {
    for (const lang of ['fr','en']) {
      const context = await browser.newContext({
        viewport:{width,height:900},
        permissions:['clipboard-read','clipboard-write']
      });
      const page = await context.newPage();
      const errors=[];
      page.on('pageerror', error=>errors.push(error.message));
      const response=await page.goto(origin+'/'+lang+'/');
      assert.equal(response.status(),200);
      await page.locator('.hero-image').evaluate(img=>img.decode());
      await page.screenshot({path:'browser-screenshots/'+lang+'-'+width+'.png',fullPage:true});
      assert.equal(await page.locator('html').getAttribute('lang'),lang+'-CA');
      assert.equal(await page.locator('#expertise .flagship article').count(),3);
      assert.equal(await page.locator('#supporting article').count(),2);
      assert.equal(await page.locator('#applications article').count(),5);
      assert.equal(await page.locator('#approach .steps li').count(),6);
      assert.equal(await page.locator('#why article').count(),6);
      assert.equal(await page.locator('#contact .checklist li').count(),9);
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),lang+' '+width+' horizontal overflow');
      const fontFamily = await page.evaluate(()=>getComputedStyle(document.body).fontFamily);
      assert.doesNotMatch(fontFamily, /Times/i, lang+' '+width+' fell back to a serif font: '+fontFamily);
      const checklistHeight = await page.locator('#contact .checklist li').first().evaluate((item)=>item.getBoundingClientRect().height);
      assert.ok(checklistHeight < 56, lang+' '+width+' checklist item wrapped too tightly: '+checklistHeight);
      const colors = await page.evaluate(() => {
        const styles = getComputedStyle(document.documentElement);
        return {
          bg: styles.getPropertyValue('--bg').trim(),
          bg2: styles.getPropertyValue('--bg-2').trim(),
          text: styles.getPropertyValue('--text').trim(),
          text2: styles.getPropertyValue('--text-2').trim(),
          copper: styles.getPropertyValue('--copper').trim(),
          titanium: styles.getPropertyValue('--titanium').trim(),
          divider: styles.getPropertyValue('--divider').trim()
        };
      });
      assert.deepEqual(colors, {
        bg: '#141719',
        bg2: '#1C2023',
        text: '#F2F2EF',
        text2: '#A8ADB2',
        copper: '#C98A54',
        titanium: '#808A93',
        divider: '#343A40'
      });
      if (width >= 1024) {
        const tops = await page.locator('.nav a').evaluateAll((links) => links.map((link) => link.getBoundingClientRect().top));
        assert.ok(tops.every((top) => Math.abs(top - tops[0]) < 2), lang+' '+width+' desktop nav wrapped');
      }
      const contact=page.locator('#contact a.button');
      assert.match(await contact.getAttribute('href'),/^mailto:info@edm-tech\.ca\?subject=/);
      const copy = page.locator('#contact .copy-email');
      assert.equal(await copy.isVisible(), true);
      assert.equal(await copy.textContent(), lang==='fr' ? 'Copier le courriel' : 'Copy email');
      await copy.click();
      await page.waitForFunction((expected) => document.getElementById('copy-status')?.textContent === expected, lang==='fr' ? 'Courriel copié' : 'Email copied');
      await page.locator('.hero .primary').click();
      await page.waitForFunction(()=>location.hash==='#contact');
      await page.locator('.nav a[href="#approach"]').click();
      await page.waitForFunction(()=>location.hash==='#approach');
      await page.locator('.nav a[href="#why"]').click();
      await page.waitForFunction(()=>location.hash==='#why');
      const other=lang==='fr'?'en':'fr';
      await page.locator('.language a[href="/'+other+'/"]').click();
      await page.waitForURL('**/'+other+'/');
      assert.equal(await page.locator('html').getAttribute('lang'),other+'-CA');
      assert.deepEqual(errors,[]);
      await context.close();
      console.log('PASS',lang,width);
    }
  }
} finally {
  await browser?.close();
  server.kill();
}
