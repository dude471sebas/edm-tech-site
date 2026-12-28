import assert from 'node:assert/strict';
import { readFile, stat } from 'node:fs/promises';
import test from 'node:test';

const palette = ['#141719', '#1C2023', '#F2F2EF', '#A8ADB2', '#C98A54', '#808A93', '#343A40'];
const machines = ['Charmilles Robofil 240SL', 'Miyano BND-51C2', 'Castek SD16'];
const banned = [
  /\bISO\b/i,
  /AS9100/i,
  /United Machining/i,
  /sinker/i,
  /enfon[cç]age/i,
  /\bmicrons?\b/i,
  /µm/,
  /0\.10\s*mm/i,
  /0,10\s*mm/i,
  /0\.15\s*mm/i,
  /sub-spindle/i,
  /sous-broche/i,
  /fonts\.googleapis/i,
  /googletagmanager/i,
  /google-analytics/i
];

const locales = {
  fr: {
    heading: 'L’usinage de précision pour vos défis techniques.',
    sections: [
      'Notre expertise',
      'Capacités d’appui',
      'Rectifieuse plane 6 × 12',
      'Services d’ingénierie',
      'Industries et applications',
      'Technologie quantique',
      'Photonique et optique',
      'Robotique et mécatronique',
      'Instrumentation scientifique',
      'Fabrication avancée et sous-traitance',
      'Approche d’ingénierie',
      'Comprendre l’exigence fonctionnelle',
      'Examiner les plans et les contraintes de fabrication',
      'Recommander des améliorations de matériau et de procédé',
      'Fabriquer le prototype',
      'Inspecter et documenter les résultats',
      'Affiner et passer à la production répétée',
      'Pourquoi EDM-TECH',
      'Accès direct à l’expertise technique',
      'Ingénierie et fabrication sous un même toit',
      'Prototypes flexibles et petites séries',
      'Expérience spécialisée en électroérosion',
      'Traitement confidentiel des projets',
      'Fabrication canadienne',
      'Vous avez une pièce que d’autres trouvent difficile à fabriquer?',
      'Examinons ensemble la géométrie, le matériau et les exigences fonctionnelles.',
      'Copier le courriel',
      'Nom et entreprise',
      'Description du projet',
      'Langue préférée',
      'Besoin d’une NDA'
    ],
    facts: ['0,25 mm', '0,010 po', 'monobroche', 'outils motorisés', 'trous de départ']
  },
  en: {
    heading: 'Precision manufacturing for engineering challenges.',
    sections: [
      'Our capabilities',
      'Supporting capabilities',
      '6 × 12 surface grinder',
      'Engineering services',
      'Industries &amp; applications',
      'Quantum technology',
      'Photonics &amp; optics',
      'Robotics &amp; mechatronics',
      'Scientific instrumentation',
      'Advanced manufacturing / subcontract EDM',
      'Engineering approach',
      'Understand the functional requirement',
      'Review drawings and manufacturing constraints',
      'Recommend material and process improvements',
      'Manufacture the prototype',
      'Inspect and document results',
      'Refine and transition to repeat production',
      'Why EDM-TECH',
      'Direct access to technical expertise',
      'Engineering and manufacturing under one roof',
      'Flexible prototype development and small-batch runs',
      'Specialized EDM experience',
      'Confidential project handling',
      'Canadian manufacturing',
      'Have a component others find difficult to manufacture?',
      'Let’s review the geometry, material and functional requirements together.',
      'Copy email',
      'Name and company',
      'Project description',
      'Preferred language',
      'NDA requirement'
    ],
    facts: ['0.25 mm', '0.010 in', 'single-spindle', 'live tooling', 'starter holes']
  }
};

for (const [locale, expected] of Object.entries(locales)) {
  test(locale + ' publishes localized Phase 1 content, routes, images and inquiry actions', async () => {
    const page = await readFile('dist/' + locale + '/index.html', 'utf8');
    assert.ok(page.includes('lang="' + locale + '-CA"'));
    assert.ok(page.includes('<h1>' + expected.heading + '</h1>'));
    for (const machine of machines) {
      assert.ok(page.includes(machine), machine);
    }
    for (const snippet of expected.sections) {
      assert.ok(page.includes(snippet), locale + ' missing: ' + snippet);
    }
    for (const fact of expected.facts) {
      assert.ok(page.includes(fact), locale + ' missing fact: ' + fact);
    }
    for (const color of palette) {
      assert.ok(page.includes(color), 'missing palette color ' + color);
    }
    for (const id of ['home', 'expertise', 'applications', 'approach', 'why', 'contact']) {
      assert.ok(page.includes('id="' + id + '"'), 'missing section ' + id);
      assert.ok(page.includes('href="#' + id + '"'), 'missing nav anchor ' + id);
    }
    assert.ok(page.includes('href="mailto:info@edm-tech.ca?subject='));
    assert.ok(page.includes('data-copy-email="info@edm-tech.ca"'));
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
    for (const pattern of banned) {
      assert.equal(pattern.test(page), false, locale + ' contains banned pattern ' + pattern);
    }
    assert.equal(page.includes('fonts.gstatic'), false);
    assert.match(page, /"Segoe UI"/);
    assert.match(page, /ui-monospace/);
    assert.equal(page.includes('&quot;Segoe UI&quot;'), false);
    assert.equal(page.includes('content: &quot;&quot;'), false);
  });
}

test('root, sitemap and robots remain crawlable', async () => {
  const root = await readFile('dist/index.html', 'utf8');
  const sitemap = await readFile('dist/sitemap.xml', 'utf8');
  const robots = await readFile('dist/robots.txt', 'utf8');
  assert.ok(root.includes('lang="fr-CA"'));
  assert.ok(root.includes('rel="canonical" href="https://www.edm-tech.ca/fr/"'));
  assert.ok(sitemap.includes('https://www.edm-tech.ca/fr/'));
  assert.ok(sitemap.includes('https://www.edm-tech.ca/en/'));
  assert.ok(robots.includes('Sitemap: https://www.edm-tech.ca/sitemap.xml'));
});
