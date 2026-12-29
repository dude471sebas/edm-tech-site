import { mkdir, readFile, writeFile } from 'node:fs/promises';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { createServer } from 'vite';

const origin = 'https://www.edm-tech.ca';
const pages = {
  home: {
    fr: {
      title: 'EDM-TECH | Électroérosion et tournage CNC à Sherbrooke',
      description: 'Atelier à Sherbrooke spécialisé en électroérosion à fil, tournage CNC et perçage par électroérosion pour les prototypes et les petites séries.',
      canonical: '/fr/',
      fr: '/fr/',
      en: '/en/'
    },
    en: {
      title: 'EDM-TECH | EDM and CNC Turning in Sherbrooke',
      description: 'Sherbrooke machine shop providing wire EDM, CNC turning and EDM drilling for prototypes and small production runs.',
      canonical: '/en/',
      fr: '/fr/',
      en: '/en/'
    }
  },
  pitstop: {
    fr: {
      title: 'Revue technique | EDM-TECH Sherbrooke',
      description: 'Revue technique EDM-TECH: lectures d’ingénierie, guides d’électroérosion à fil et outils d’établi pour la conception, la R-D et l’approvisionnement.',
      canonical: '/fr/revue/',
      fr: '/fr/revue/',
      en: '/en/brief/'
    },
    en: {
      title: 'Morning Pitstop | EDM-TECH Sherbrooke',
      description: 'EDM-TECH Morning Pitstop: engineering reads, wire EDM shop guides and bench tools for design, R&D and procurement teams.',
      canonical: '/en/brief/',
      fr: '/fr/revue/',
      en: '/en/brief/'
    }
  },
  archive: {
    fr: {
      title: 'Archives | Revue technique | EDM-TECH Sherbrooke',
      description: 'Archives de la revue technique EDM-TECH: lectures d’ingénierie plus anciennes, groupées par édition.',
      canonical: '/fr/revue/archive/',
      fr: '/fr/revue/archive/',
      en: '/en/brief/archive/'
    },
    en: {
      title: 'Archive | Morning Pitstop | EDM-TECH Sherbrooke',
      description: 'EDM-TECH Morning Pitstop archive: older engineering reads, grouped by edition.',
      canonical: '/en/brief/archive/',
      fr: '/fr/revue/archive/',
      en: '/en/brief/archive/'
    }
  }
};

const routes = [
  { path: '', lang: 'fr', page: 'home' },
  { path: 'fr', lang: 'fr', page: 'home' },
  { path: 'en', lang: 'en', page: 'home' },
  { path: 'fr/revue', lang: 'fr', page: 'pitstop' },
  { path: 'en/brief', lang: 'en', page: 'pitstop' },
  { path: 'fr/revue/archive', lang: 'fr', page: 'archive' },
  { path: 'en/brief/archive', lang: 'en', page: 'archive' }
];

const vite = await createServer({
  server: { middlewareMode: true, watch: null },
  appType: 'custom'
});

try {
  const { default: App } = await vite.ssrLoadModule('/src/App.jsx');
  const template = (await readFile('dist/index.html', 'utf8'))
    .replace(/<script type="module"[^>]*><\/script>/, '');

  for (const route of routes) {
    const { title, description, canonical, fr, en } = pages[route.page][route.lang];
    const head = [
      '<title>' + title + '</title>',
      '<meta name="description" content="' + description + '">',
      '<link rel="canonical" href="' + origin + canonical + '">',
      '<link rel="alternate" hreflang="fr-CA" href="' + origin + fr + '">',
      '<link rel="alternate" hreflang="en-CA" href="' + origin + en + '">',
      '<link rel="alternate" hreflang="x-default" href="' + origin + fr + '">'
    ].join('\n    ');
    const output = template
      .replace('lang="fr-CA"', 'lang="' + route.lang + '-CA"')
      .replace('<title>EDM-TECH</title>', head)
      .replace('<div id="root"></div>', () => renderToStaticMarkup(React.createElement(App, { lang: route.lang, page: route.page })));
    await mkdir('dist/' + route.path, { recursive: true });
    await writeFile('dist/' + route.path + (route.path ? '/' : '') + 'index.html', output);
  }
} finally {
  await vite.close();
}
