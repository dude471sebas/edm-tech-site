import assert from 'node:assert/strict';
import { readFile, stat } from 'node:fs/promises';
import test from 'node:test';

for (const [locale, heading] of [
  ['fr', 'L’usinage de précision pour vos défis techniques.'],
  ['en', 'Precision manufacturing for engineering challenges.']
]) {
  test(locale + ' publishes localized content, routes, images and inquiry link', async () => {
    const page = await readFile('dist/' + locale + '/index.html', 'utf8');
    assert.ok(page.includes('lang="' + locale + '-CA"'));
    assert.ok(page.includes('<h1>' + heading + '</h1>'));
    for (const machine of ['Charmilles Robofil 240SL', 'Miyano BND-51C2', 'Castek SD16']) {
      assert.ok(page.includes(machine));
    }
    assert.ok(page.includes('href="mailto:info@edm-tech.ca?subject='));
    assert.ok(page.includes('rel="canonical" href="https://www.edm-tech.ca/' + locale + '/"'));
    for (const alternate of ['fr', 'en']) {
      assert.ok(page.includes('hreflang="' + alternate + '-CA"'));
      assert.ok(page.includes('href="/' + alternate + '/"'));
    }
    for (const width of [640, 1200]) {
      const image = '/images/custom-sensor-' + width + '.webp';
      assert.ok(page.includes(image));
      assert.ok((await stat('dist' + image)).size > 0);
    }
  });
}
