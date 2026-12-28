import { mkdir, readFile, writeFile } from 'node:fs/promises';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { createServer } from 'vite';

const origin = 'https://www.edm-tech.ca';
const pages = {
  fr: {
    title: 'EDM-TECH | Électroérosion et tournage CNC à Sherbrooke',
    description: 'Atelier à Sherbrooke spécialisé en électroérosion à fil, tournage CNC et perçage par électroérosion pour les prototypes et les petites séries.'
  },
  en: {
    title: 'EDM-TECH | EDM and CNC Turning in Sherbrooke',
    description: 'Sherbrooke machine shop providing wire EDM, CNC turning and EDM drilling for prototypes and small production runs.'
  }
};

const vite = await createServer({
  server: { middlewareMode: true, watch: null },
  appType: 'custom'
});

try {
  const { default: App } = await vite.ssrLoadModule('/src/App.jsx');
  const template = (await readFile('dist/index.html', 'utf8'))
    .replace(/<script type="module"[^>]*><\/script>/, '');

  for (const path of ['', 'fr', 'en']) {
    const lang = path || 'fr';
    const { title, description } = pages[lang];
    const head = [
      '<title>' + title + '</title>',
      '<meta name="description" content="' + description + '">',
      '<link rel="canonical" href="' + origin + '/' + lang + '/">',
      '<link rel="alternate" hreflang="fr-CA" href="' + origin + '/fr/">',
      '<link rel="alternate" hreflang="en-CA" href="' + origin + '/en/">',
      '<link rel="alternate" hreflang="x-default" href="' + origin + '/fr/">'
    ].join('\n    ');
    const output = template
      .replace('lang="fr-CA"', 'lang="' + lang + '-CA"')
      .replace('<title>EDM-TECH</title>', head)
      .replace('<div id="root"></div>', () => renderToStaticMarkup(React.createElement(App, { lang })));
    await mkdir('dist/' + path, { recursive: true });
    await writeFile('dist/' + path + (path ? '/' : '') + 'index.html', output);
  }
} finally {
  await vite.close();
}
