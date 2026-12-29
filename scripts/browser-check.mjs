import assert from 'node:assert/strict';
import { mkdir, readFile } from 'node:fs/promises';
import { spawn } from 'node:child_process';
import { chromium } from 'playwright';

const origin = 'http://127.0.0.1:4173';
const pitstop = JSON.parse(await readFile('src/data/pitstop.json', 'utf8'));
assert.ok(pitstop.items.length >= 1);

function pitstopItemEdition(item) {
  return {
    editionNumber: item.editionNumber ?? pitstop.editionNumber,
    editionDate: item.editionDate ?? pitstop.editionDate
  };
}

function sortedPitstopItems() {
  return pitstop.items
    .map((item, index) => ({ item, index, ...pitstopItemEdition(item) }))
    .sort((left, right) => {
      if (left.editionDate !== right.editionDate) {
        return left.editionDate < right.editionDate ? 1 : -1;
      }
      return left.index - right.index;
    })
    .map((entry) => entry.item);
}

function countByCategory(items) {
  return Object.fromEntries(
    pitstop.categories
      .filter((category) => category.id !== 'all')
      .map((category) => [category.id, items.filter((item) => item.category === category.id).length])
  );
}

const sortedItems = sortedPitstopItems();
const frontItems = sortedItems.slice(0, 10);
const archiveItems = sortedItems.slice(10);
assert.equal(frontItems.length, Math.min(10, pitstop.items.length));
assert.equal(archiveItems.length, Math.max(0, pitstop.items.length - 10));
const frontCountByCategory = countByCategory(frontItems);
const archiveCountByCategory = countByCategory(archiveItems);
const server = spawn(process.execPath, ['node_modules/vite/bin/vite.js', 'preview', '--host', '127.0.0.1', '--port', '4173', '--strictPort'], {stdio:'inherit'});
let browser;

async function assertPalette(page, lang, width) {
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
  }, lang + ' ' + width + ' palette');
}

async function assertNoOverflow(page, lang, width) {
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), lang + ' ' + width + ' horizontal overflow');
}

async function assertDesktopNav(page, lang, width) {
  if (width < 1024) return;
  const tops = await page.locator('.nav a').evaluateAll((links) => links.map((link) => link.getBoundingClientRect().top));
  assert.ok(tops.every((top) => Math.abs(top - tops[0]) < 2), lang + ' ' + width + ' desktop nav wrapped');
}

async function assertFooterSocial(page, lang) {
  const instagram = page.locator('footer a[href="https://www.instagram.com/edmtech.ca/"]');
  const facebook = page.locator('footer a[href="https://www.facebook.com/profile.php?id=61598213339347"]');
  assert.equal(await instagram.count(), 1);
  assert.equal(await facebook.count(), 1);
  assert.equal(await instagram.getAttribute('target'), '_blank');
  assert.equal(await facebook.getAttribute('target'), '_blank');
  assert.equal(await instagram.getAttribute('rel'), 'noopener');
  assert.equal(await facebook.getAttribute('rel'), 'noopener');
  assert.equal(await instagram.getAttribute('aria-label'), lang === 'fr' ? 'EDM-TECH sur Instagram (@edmtech.ca)' : 'EDM-TECH on Instagram (@edmtech.ca)');
  assert.equal(await facebook.getAttribute('aria-label'), lang === 'fr' ? 'EDM-TECH sur Facebook' : 'EDM-TECH on Facebook');
  assert.equal(await instagram.locator('svg').count(), 1);
  assert.equal(await facebook.locator('svg').count(), 1);
}

try {
  for (let i = 0; i < 60; i++) {
    try { if ((await fetch(origin)).ok) break; } catch {}
    if (i === 59) throw new Error('Preview server unavailable');
    await new Promise((resolve) => setTimeout(resolve, 500));
  }
  await mkdir('browser-screenshots', { recursive: true });
  browser = await chromium.launch();

  for (const width of [320, 390, 768, 1024, 1440]) {
    for (const lang of ['fr', 'en']) {
      const context = await browser.newContext({
        viewport: { width, height: 900 },
        permissions: ['clipboard-read', 'clipboard-write']
      });
      const page = await context.newPage();
      const errors = [];
      page.on('pageerror', (error) => errors.push(error.message));
      const response = await page.goto(origin + '/' + lang + '/');
      assert.equal(response.status(), 200);
      await page.locator('.hero-image').evaluate((img) => img.decode());
      const machinePhotos = page.locator('.machine-photo');
      assert.equal(await machinePhotos.count(), 3);
      for (let i = 0; i < 3; i++) {
        await machinePhotos.nth(i).evaluate((img) => img.decode());
      }
      await page.screenshot({ path: 'browser-screenshots/' + lang + '-' + width + '.png', fullPage: true });
      assert.equal(await page.locator('html').getAttribute('lang'), lang + '-CA');
      assert.equal(await page.locator('#expertise .flagship article').count(), 3);
      assert.deepEqual(await machinePhotos.evaluateAll((images) => images.map((img) => img.getAttribute('alt'))), lang === 'fr'
        ? [
            "Électroérosion à fil Charmilles Robofil 240SL en coupe immergée à l'atelier EDM-TECH, Sherbrooke",
            "Tourelle du tour CNC Miyano BND-51C2 avec outils motorisés à l'atelier EDM-TECH, Sherbrooke",
            "Perceuse EDM Castek avec électrode en laiton perçant un trou de départ à l'atelier"
          ]
        : [
            'Charmilles Robofil 240SL wire EDM cutting submerged in the EDM-TECH shop, Sherbrooke',
            'Miyano BND-51C2 CNC lathe turret with live tooling in the EDM-TECH shop, Sherbrooke',
            'Castek EDM drill with brass electrode drilling a start hole in the shop'
          ]);
      assert.equal(await page.locator('#supporting article').count(), 2);
      assert.equal(await page.locator('#applications article').count(), 5);
      assert.equal(await page.locator('#approach .steps li').count(), 6);
      assert.equal(await page.locator('#why article').count(), 6);
      assert.equal(await page.locator('#contact .checklist li').count(), 9);
      assert.equal(await page.locator('#pitstop-teaser').count(), 1);
      await assertFooterSocial(page, lang);
      await assertNoOverflow(page, lang, width);
      const fontFamily = await page.evaluate(() => getComputedStyle(document.body).fontFamily);
      assert.doesNotMatch(fontFamily, /Times/i, lang + ' ' + width + ' fell back to a serif font: ' + fontFamily);
      const checklistHeight = await page.locator('#contact .checklist li').first().evaluate((item) => item.getBoundingClientRect().height);
      assert.ok(checklistHeight < 56, lang + ' ' + width + ' checklist item wrapped too tightly: ' + checklistHeight);
      await assertPalette(page, lang, width);
      await assertDesktopNav(page, lang, width);
      const contact = page.locator('#contact a.button');
      assert.match(await contact.getAttribute('href'), /^mailto:info@edm-tech\.ca\?subject=/);
      const copy = page.locator('#contact .copy-email');
      assert.equal(await copy.isVisible(), true);
      assert.equal(await copy.textContent(), lang === 'fr' ? 'Copier le courriel' : 'Copy email');
      await copy.click();
      await page.waitForFunction((expected) => document.getElementById('copy-status')?.textContent === expected, lang === 'fr' ? 'Courriel copié' : 'Email copied');
      await page.locator('.hero .primary').click();
      await page.waitForFunction(() => location.hash === '#contact');
      await page.locator('.nav a[href="#approach"]').click();
      await page.waitForFunction(() => location.hash === '#approach');
      await page.locator('.nav a[href="#why"]').click();
      await page.waitForFunction(() => location.hash === '#why');
      const pitstopHref = lang === 'fr' ? '/fr/revue/' : '/en/brief/';
      await page.locator('#pitstop-teaser a.button').click();
      await page.waitForURL('**' + pitstopHref);
      assert.equal(await page.locator('.pitstop-item').count(), frontItems.length);
      await page.goto(origin + '/' + lang + '/');
      const other = lang === 'fr' ? 'en' : 'fr';
      await page.locator('.language a[href="/' + other + '/"]').click();
      await page.waitForURL('**/' + other + '/');
      assert.equal(await page.locator('html').getAttribute('lang'), other + '-CA');
      assert.deepEqual(errors, []);
      await context.close();
      console.log('PASS home', lang, width);
    }
  }

  for (const width of [320, 390, 768, 1024, 1440]) {
    for (const lang of ['fr', 'en']) {
      const path = lang === 'fr' ? '/fr/revue/' : '/en/brief/';
      const context = await browser.newContext({ viewport: { width, height: 900 } });
      const page = await context.newPage();
      const errors = [];
      page.on('pageerror', (error) => errors.push(error.message));
      const response = await page.goto(origin + path);
      assert.equal(response.status(), 200);
      await page.screenshot({ path: 'browser-screenshots/pitstop-' + lang + '-' + width + '.png', fullPage: true });
      assert.equal(await page.locator('html').getAttribute('lang'), lang + '-CA');
      assert.equal(await page.locator('.pitstop-item').count(), frontItems.length);
      assert.equal(await page.locator('a[href="' + path + 'archive/"]').count(), 1);
      assert.equal(await page.locator('.guide').count(), 3);
      assert.equal(await page.locator('#kerf-tool').count(), 1);
      assert.equal(await page.locator('#stock-tool').count(), 1);
      assert.equal(await page.locator('.disclaimer').count(), 2);
      await assertFooterSocial(page, lang);
      await assertNoOverflow(page, 'pitstop-' + lang, width);
      await assertPalette(page, lang, width);
      await assertDesktopNav(page, 'pitstop-' + lang, width);

      for (const category of pitstop.categories.filter((entry) => entry.id !== 'all')) {
        await page.locator('.pitstop-filter label', { hasText: category.labels[lang] }).click();
        const visibleItems = page.locator('.pitstop-item:visible');
        assert.equal(await visibleItems.count(), frontCountByCategory[category.id]);
        for (let i = 0; i < frontCountByCategory[category.id]; i++) {
          assert.equal(await visibleItems.nth(i).getAttribute('data-category'), category.id);
        }
      }
      const allLabel = pitstop.categories.find((category) => category.id === 'all').labels[lang];
      await page.locator('.pitstop-filter label', { hasText: allLabel }).click();
      assert.equal(await page.locator('.pitstop-item:visible').count(), frontItems.length);

      const defaultKerf = await page.locator('#kerf-mm').textContent();
      await page.locator('#spark-gap').selectOption('0.035');
      const updatedKerf = await page.locator('#kerf-mm').textContent();
      assert.notEqual(updatedKerf, defaultKerf);
      await page.locator('#wire-diameter').selectOption('0.15');
      assert.match(await page.locator('#radius-mm').textContent(), lang === 'fr' ? /0,110/ : /0\.110/);

      await page.locator('#convert-mm').fill('50.8');
      await page.locator('#convert-mm').dispatchEvent('input');
      assert.equal(Number(await page.locator('#convert-in').inputValue()), 2);
      const defaultMass = await page.locator('#rect-g').textContent();
      await page.locator('#rect-length').fill('200');
      await page.locator('#rect-length').dispatchEvent('input');
      assert.notEqual(await page.locator('#rect-g').textContent(), defaultMass);

      const otherPath = lang === 'fr' ? '/en/brief/' : '/fr/revue/';
      await page.locator('.language a[href="' + otherPath + '"]').click();
      await page.waitForURL('**' + otherPath);
      assert.equal(await page.locator('html').getAttribute('lang'), (lang === 'fr' ? 'en' : 'fr') + '-CA');
      assert.deepEqual(errors, []);
      await context.close();
      console.log('PASS pitstop', lang, width);
    }
  }

  for (const width of [320, 390, 768, 1024, 1440]) {
    for (const lang of ['fr', 'en']) {
      const path = lang === 'fr' ? '/fr/revue/' : '/en/brief/';
      const archivePath = path + 'archive/';
      const context = await browser.newContext({ viewport: { width, height: 900 } });
      const page = await context.newPage();
      const errors = [];
      page.on('pageerror', (error) => errors.push(error.message));
      const response = await page.goto(origin + archivePath);
      assert.equal(response.status(), 200);
      await page.screenshot({ path: 'browser-screenshots/archive-' + lang + '-' + width + '.png', fullPage: true });
      assert.equal(await page.locator('html').getAttribute('lang'), lang + '-CA');
      assert.equal(await page.locator('h1').textContent(), lang === 'fr' ? 'Archives' : 'Archive');
      assert.equal(await page.locator('.pitstop-item').count(), archiveItems.length);
      assert.equal(await page.locator('a[href="' + path + '"]').count() >= 1, true);
      await assertFooterSocial(page, lang);
      await assertNoOverflow(page, 'archive-' + lang, width);
      await assertPalette(page, lang, width);
      await assertDesktopNav(page, 'archive-' + lang, width);
      if (archiveItems.length === 0) {
        assert.equal(await page.locator('#archive-empty').count(), 1);
        assert.equal(await page.locator('.pitstop-filter').count(), 0);
      } else {
        assert.equal(await page.locator('#archive-empty').count(), 0);
        for (const category of pitstop.categories.filter((entry) => entry.id !== 'all')) {
          await page.locator('.pitstop-filter label', { hasText: category.labels[lang] }).click();
          const visibleItems = page.locator('.pitstop-item:visible');
          assert.equal(await visibleItems.count(), archiveCountByCategory[category.id]);
          for (let i = 0; i < archiveCountByCategory[category.id]; i++) {
            assert.equal(await visibleItems.nth(i).getAttribute('data-category'), category.id);
          }
        }
        const allLabel = pitstop.categories.find((category) => category.id === 'all').labels[lang];
        await page.locator('.pitstop-filter label', { hasText: allLabel }).click();
        assert.equal(await page.locator('.pitstop-item:visible').count(), archiveItems.length);
      }
      const otherPath = lang === 'fr' ? '/en/brief/archive/' : '/fr/revue/archive/';
      await page.locator('.language a[href="' + otherPath + '"]').click();
      await page.waitForURL('**' + otherPath);
      assert.equal(await page.locator('html').getAttribute('lang'), (lang === 'fr' ? 'en' : 'fr') + '-CA');
      assert.deepEqual(errors, []);
      await context.close();
      console.log('PASS archive', lang, width);
    }
  }

  const noJs = await browser.newContext({ viewport: { width: 390, height: 900 }, javaScriptEnabled: false });
  const noJsPage = await noJs.newPage();
  const noJsResponse = await noJsPage.goto(origin + '/fr/revue/');
  assert.equal(noJsResponse.status(), 200);
  assert.equal(await noJsPage.locator('h1').textContent(), 'Revue technique');
  assert.equal(await noJsPage.locator('.pitstop-item').count(), frontItems.length);
  assert.equal(await noJsPage.locator('.guide').count(), 3);
  await noJsPage.locator('.pitstop-filter label[for="cat-quantum"]').click();
  assert.equal(await noJsPage.locator('.pitstop-item:visible').count(), frontCountByCategory.quantum);
  await noJs.close();
  console.log('PASS pitstop no-js filter');

  for (const legacyPath of ['/fr/veille', '/fr/veille/']) {
    const redirectResponse = await fetch(origin + legacyPath, { redirect: 'manual' });
    assert.equal(redirectResponse.status, 308, legacyPath + ' status');
    assert.equal(new URL(redirectResponse.headers.get('location'), origin).pathname, '/fr/revue/');
  }
  const redirected = await browser.newContext({ viewport: { width: 390, height: 900 } });
  const redirectedPage = await redirected.newPage();
  const redirectedResponse = await redirectedPage.goto(origin + '/fr/veille/');
  assert.equal(redirectedResponse.status(), 200);
  assert.equal(new URL(redirectedPage.url()).pathname, '/fr/revue/');
  assert.equal(await redirectedPage.locator('h1').textContent(), 'Revue technique');
  await redirected.close();
  console.log('PASS legacy /fr/veille redirect');
} finally {
  await browser?.close();
  server.kill();
}
