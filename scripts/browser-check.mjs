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
      const page = await browser.newPage({viewport:{width,height:900}});
      const errors=[];
      page.on('pageerror', error=>errors.push(error.message));
      const response=await page.goto(origin+'/'+lang+'/');
      assert.equal(response.status(),200);
      await page.locator('.hero-image').evaluate(img=>img.decode());
      await page.screenshot({path:'browser-screenshots/'+lang+'-'+width+'.png',fullPage:true});
      assert.equal(await page.locator('html').getAttribute('lang'),lang+'-CA');
      assert.equal(await page.locator('#expertise article').count(),3);
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),lang+' '+width+' horizontal overflow');
      const contact=page.locator('#contact a.button');
      assert.match(await contact.getAttribute('href'),/^mailto:info@edm-tech\.ca\?subject=/);
      await page.locator('.hero .primary').click();
      await page.waitForFunction(()=>location.hash==='#contact');
      const other=lang==='fr'?'en':'fr';
      await page.locator('.language a[href="/'+other+'/"]').click();
      await page.waitForURL('**/'+other+'/');
      assert.equal(await page.locator('html').getAttribute('lang'),other+'-CA');
      assert.deepEqual(errors,[]);
      await page.close();
      console.log('PASS',lang,width);
    }
  }
} finally {
  await browser?.close();
  server.kill();
}
