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
    assert.ok(page.includes(locale === 'fr' ? 'href="/fr/revue/"' : 'href="/en/brief/"'));
    assert.ok(page.includes(locale === 'fr' ? 'Ouvrir la revue' : 'Open the brief'));
    assert.ok(page.includes(locale === 'fr' ? 'Revue technique' : 'Morning Pitstop'));
    if (locale === 'fr') {
      assert.equal(page.includes('Veille'), false);
      assert.equal(page.includes('/fr/veille'), false);
    }
    assert.ok(page.includes('id="pitstop-teaser"'));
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
  assert.ok(sitemap.includes('https://www.edm-tech.ca/fr/revue/'));
  assert.ok(sitemap.includes('https://www.edm-tech.ca/en/brief/'));
  assert.ok(sitemap.includes('https://www.edm-tech.ca/fr/revue/archive/'));
  assert.ok(sitemap.includes('https://www.edm-tech.ca/en/brief/archive/'));
  assert.equal(sitemap.includes('/fr/veille'), false);
  assert.ok(robots.includes('Sitemap: https://www.edm-tech.ca/sitemap.xml'));
});

test('legacy French veille routes permanently redirect to revue', async () => {
  const config = JSON.parse(await readFile('vercel.json', 'utf8'));
  const sources = ['/fr/veille', '/fr/veille/'];
  for (const source of sources) {
    const redirect = config.redirects.find((entry) => entry.source === source);
    assert.ok(redirect, 'missing redirect for ' + source);
    assert.equal(redirect.destination, '/fr/revue/');
    assert.equal(redirect.permanent, true);
  }
  await assert.rejects(() => stat('dist/fr/veille/index.html'));
});

const pitstopLocales = {
  fr: {
    path: 'fr/revue',
    canonical: 'https://www.edm-tech.ca/fr/revue/',
    alternate: 'https://www.edm-tech.ca/en/brief/',
    title: 'Revue technique | EDM-TECH Sherbrooke',
    nav: 'Revue',
    filters: ['Tous', 'Électroérosion à fil', 'Flexures et robotique', 'Photonique', 'Quantique'],
    guides: [
      'Rayon intérieur minimal et saignée en électroérosion à fil (fil standard 0,25 mm)',
      'Acier inoxydable 17-4 PH ou 15-5 PH pour les mécanismes de précision',
      'Préparer un dessin prêt pour la fabrication et une demande de prix rapide'
    ],
    tools: [
      'Rayon de coin et saignée en électroérosion à fil',
      'Conversion métrique / impérial et masse de barre',
      'Estimations seulement. Ces outils ne promettent aucune tolérance réalisable, aucun prix et aucune acceptation de fabrication.',
      '0,25 mm / 0,010 po (standard)',
      'référence seulement'
    ],
    takeaway: 'À retenir en atelier'
  },
  en: {
    path: 'en/brief',
    canonical: 'https://www.edm-tech.ca/en/brief/',
    alternate: 'https://www.edm-tech.ca/fr/revue/',
    title: 'Morning Pitstop | EDM-TECH Sherbrooke',
    nav: 'Brief',
    filters: ['All', 'Wire EDM', 'Flexures &amp; Robotics', 'Photonics', 'Quantum'],
    guides: [
      'Wire EDM minimum internal radius and overcut (0.25 mm standard wire)',
      '17-4 PH vs. 15-5 PH stainless steel for precision mechanisms',
      'Preparing a manufacturing-ready drawing for a fast RFQ'
    ],
    tools: [
      'Wire EDM corner radius and kerf',
      'Metric / imperial conversion and stock weight',
      'Estimates only. These tools never promise achievable tolerances, pricing, or manufacturing acceptance.',
      '0.25 mm / 0.010 in (standard)',
      'reference only'
    ],
    takeaway: 'Shop-floor takeaway'
  }
};

function htmlText(value) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#x27;');
}

function pitstopItemEdition(item, pitstop) {
  return {
    editionNumber: item.editionNumber ?? pitstop.editionNumber,
    editionDate: item.editionDate ?? pitstop.editionDate
  };
}

function sortedPitstopItems(pitstop) {
  return pitstop.items
    .map((item, index) => ({ item, index, ...pitstopItemEdition(item, pitstop) }))
    .sort((left, right) => {
      if (left.editionDate !== right.editionDate) {
        return left.editionDate < right.editionDate ? 1 : -1;
      }
      return left.index - right.index;
    })
    .map((entry) => entry.item);
}

function assertPitstopItem(page, item, locale) {
  assert.ok(page.includes(htmlText(item.title)), locale + ' missing title ' + item.title);
  assert.ok(page.includes('href="' + item.url + '"'), locale + ' missing source ' + item.url);
  assert.ok(page.includes(htmlText(item.source)), locale + ' missing source name ' + item.source);
  assert.ok(page.includes(htmlText(item.dateLabel[locale])), locale + ' missing date ' + item.dateLabel[locale]);
  assert.ok(page.includes(htmlText(item.categoryLabel[locale])), locale + ' missing category ' + item.categoryLabel[locale]);
  assert.ok(page.includes(htmlText(item.takeaway[locale])), locale + ' missing takeaway for ' + item.id);
}

const pitstopBanned = [
  /\bISO\b/i,
  /AS9100/i,
  /United Machining/i,
  /sinker/i,
  /enfon[cç]age/i,
  /fonts\.googleapis/i,
  /googletagmanager/i,
  /google-analytics/i
];

for (const [locale, expected] of Object.entries(pitstopLocales)) {
  test(locale + ' publishes the bilingual Morning Pitstop page', async () => {
    const page = await readFile('dist/' + expected.path + '/index.html', 'utf8');
    assert.ok(page.includes('lang="' + locale + '-CA"'));
    assert.ok(page.includes('<title>' + expected.title + '</title>'));
    assert.ok(page.includes('rel="canonical" href="' + expected.canonical + '"'));
    assert.ok(page.includes('hreflang="fr-CA" href="https://www.edm-tech.ca/fr/revue/"'));
    assert.ok(page.includes('hreflang="en-CA" href="https://www.edm-tech.ca/en/brief/"'));
    assert.ok(page.includes('href="' + (locale === 'fr' ? '/en/brief/' : '/fr/revue/') + '"'));
    assert.ok(page.includes('>' + expected.nav + '<'));
    if (locale === 'fr') {
      assert.ok(page.includes('<h1>Revue technique</h1>'));
      assert.ok(page.includes('REVUE TECHNIQUE'));
      assert.equal(page.includes('Veille'), false);
      assert.equal(page.includes('/fr/veille'), false);
    }
    assert.ok(page.includes('editionDate') === false);
    const pitstop = JSON.parse(await readFile('src/data/pitstop.json', 'utf8'));
    assert.match(pitstop.editionDate, /^\d{4}-\d{2}-\d{2}$/);
    assert.ok(page.includes(pitstop.editionDate));
    assert.ok(page.includes((locale === 'fr' ? 'Édition #' : 'Edition #') + pitstop.editionNumber));
    for (const filter of expected.filters) {
      assert.ok(page.includes(filter), locale + ' missing filter ' + filter);
    }
    const sortedItems = sortedPitstopItems(pitstop);
    const frontItems = sortedItems.slice(0, 10);
    const archiveItems = sortedItems.slice(10);
    assert.ok(pitstop.items.length >= 1);
    assert.equal(frontItems.length, Math.min(10, pitstop.items.length));
    assert.equal(archiveItems.length, Math.max(0, pitstop.items.length - 10));
    assert.ok(page.includes('href="' + (locale === 'fr' ? '/fr/revue/archive/' : '/en/brief/archive/') + '"'));
    assert.ok(page.includes('>' + (locale === 'fr' ? 'Archives' : 'Archive') + '<'));
    for (const item of frontItems) {
      assertPitstopItem(page, item, locale);
    }
    for (const item of archiveItems) {
      assert.equal(page.includes(htmlText(item.title)), false, locale + ' main page still shows archived title ' + item.title);
    }
    assert.equal((page.match(/target="_blank"/g) || []).length, frontItems.length);
    assert.equal((page.match(/rel="noopener noreferrer"/g) || []).length, frontItems.length);
    assert.equal((page.match(/class="card pitstop-item"/g) || []).length, frontItems.length);
    assert.ok(page.includes(expected.takeaway));
    for (const guide of expected.guides) {
      assert.ok(page.includes(guide), locale + ' missing guide ' + guide);
    }
    for (const snippet of expected.tools) {
      assert.ok(page.includes(snippet), locale + ' missing tool copy ' + snippet);
    }
    assert.ok(page.includes('id="kerf-tool"'));
    assert.ok(page.includes('id="stock-tool"'));
    assert.ok(page.includes('7,78') || page.includes('7.78'));
    for (const color of palette) {
      assert.ok(page.includes(color), 'missing palette color ' + color);
    }
    for (const pattern of pitstopBanned) {
      assert.equal(pattern.test(page), false, locale + ' pitstop contains banned pattern ' + pattern);
    }
    assert.equal(page.includes('fonts.gstatic'), false);
    assert.match(page, /"Segoe UI"/);
  });
}

const archiveLocales = {
  fr: {
    path: 'fr/revue/archive',
    canonical: 'https://www.edm-tech.ca/fr/revue/archive/',
    title: 'Archives | Revue technique | EDM-TECH Sherbrooke',
    heading: 'Archives',
    empty: 'Aucun article archivé pour le moment.',
    backHref: '/fr/revue/',
    otherHref: '/en/brief/archive/',
    archiveLink: 'Archives'
  },
  en: {
    path: 'en/brief/archive',
    canonical: 'https://www.edm-tech.ca/en/brief/archive/',
    title: 'Archive | Morning Pitstop | EDM-TECH Sherbrooke',
    heading: 'Archive',
    empty: 'No archived articles yet.',
    backHref: '/en/brief/',
    otherHref: '/fr/revue/archive/',
    archiveLink: 'Archive'
  }
};

for (const [locale, expected] of Object.entries(archiveLocales)) {
  test(locale + ' publishes the bilingual Morning Pitstop archive', async () => {
    const page = await readFile('dist/' + expected.path + '/index.html', 'utf8');
    const pitstop = JSON.parse(await readFile('src/data/pitstop.json', 'utf8'));
    const sortedItems = sortedPitstopItems(pitstop);
    const archiveItems = sortedItems.slice(10);
    assert.ok(page.includes('lang="' + locale + '-CA"'));
    assert.ok(page.includes('<title>' + expected.title + '</title>'));
    assert.ok(page.includes('rel="canonical" href="' + expected.canonical + '"'));
    assert.ok(page.includes('hreflang="fr-CA" href="https://www.edm-tech.ca/fr/revue/archive/"'));
    assert.ok(page.includes('hreflang="en-CA" href="https://www.edm-tech.ca/en/brief/archive/"'));
    assert.ok(page.includes('href="' + expected.otherHref + '"'));
    assert.ok(page.includes('href="' + expected.backHref + '"'));
    assert.ok(page.includes('<h1>' + expected.heading + '</h1>'));
    if (locale === 'fr') {
      assert.equal(page.includes('Veille'), false);
      assert.equal(page.includes('/fr/veille'), false);
    }
    assert.equal(archiveItems.length, Math.max(0, pitstop.items.length - 10));
    assert.equal((page.match(/class="card pitstop-item"/g) || []).length, archiveItems.length);
    assert.equal((page.match(/target="_blank"/g) || []).length, archiveItems.length);
    if (archiveItems.length === 0) {
      assert.ok(page.includes(expected.empty));
      assert.equal(page.includes('id="archive-empty"'), true);
    } else {
      assert.equal(page.includes(expected.empty), false);
      for (const filter of pitstopLocales[locale].filters) {
        assert.ok(page.includes(filter), locale + ' archive missing filter ' + filter);
      }
      for (const item of archiveItems) {
        assertPitstopItem(page, item, locale);
        const edition = pitstopItemEdition(item, pitstop);
        assert.ok(page.includes((locale === 'fr' ? 'Édition #' : 'Edition #') + edition.editionNumber + ' · ' + edition.editionDate));
      }
    }
    for (const color of palette) {
      assert.ok(page.includes(color), 'missing palette color ' + color);
    }
    for (const pattern of pitstopBanned) {
      assert.equal(pattern.test(page), false, locale + ' archive contains banned pattern ' + pattern);
    }
    assert.equal(page.includes('fonts.gstatic'), false);
    assert.match(page, /"Segoe UI"/);
  });
}
