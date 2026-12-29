import React from "react";
import pitstop from "./data/pitstop.json";
import {
  archivePitstopItems,
  frontPitstopItems,
  groupPitstopItemsByEdition
} from "./pitstopFeed.js";

const MM_PER_IN = 25.4;

const copy = {
  fr: {
    kicker: "REVUE TECHNIQUE  /  ÉDITION",
    title: "Revue technique",
    intro: "Lectures d’ingénierie, guides d’atelier et outils d’établi pour les équipes de conception, de R-D et d’approvisionnement. Chaque fiche renvoie à la source; EDM-TECH n’en reproduit pas le texte.",
    edition: "Édition",
    feedTitle: "Fil du matin",
    feedHeading: "Lectures retenues",
    feedIntro: "Les lectures les plus récentes. Le filtre fonctionne sans quitter la page.",
    archiveLink: "Archives",
    archiveTitle: "Archives",
    archiveIntro: "Lectures plus anciennes, groupées par édition. Le filtre fonctionne sans quitter la page.",
    archiveEmpty: "Aucun article archivé pour le moment.",
    backToBrief: "Retour à la revue",
    filterLabel: "Filtrer par catégorie",
    openSource: "Lire l’article source",
    takeawayLabel: "À retenir en atelier",
    guidesKicker: "Guides techniques",
    guidesTitle: "Notes d’atelier EDM-TECH",
    guidesIntro: "Trois guides permanents pour préparer une géométrie, un matériau et un dossier de demande de prix.",
    toolsKicker: "Outils d’établi",
    toolsTitle: "Références rapides, sans engagement",
    toolsIntro: "Deux calculateurs locaux pour convertir des unités, estimer une saignée ou peser une barre. Les résultats sont des estimations.",
    kerfTitle: "Rayon de coin et saignée en électroérosion à fil",
    kerfIntro: "Estimez la largeur de saignée et le rayon intérieur pratique à partir du diamètre du fil et de l’écart d’étincelle par côté.",
    wireLabel: "Diamètre du fil",
    gapLabel: "Écart d’étincelle par côté",
    kerfResult: "Largeur de saignée estimée",
    radiusResult: "Rayon intérieur pratique minimal",
    referenceNote: "Les fils de 0,20 mm et 0,15 mm sont des références d’industrie. EDM-TECH utilise uniquement le fil standard de 0,25 mm (0,010 po).",
    formulaNote: "Saignée = diamètre du fil + 2 × écart. Rayon intérieur ≈ rayon du fil + écart d’un côté.",
    stockTitle: "Conversion métrique / impérial et masse de barre",
    stockIntro: "Convertissez des millimètres et des pouces, puis estimez la masse d’une barre rectangulaire ou ronde.",
    mmLabel: "Millimètres",
    inLabel: "Pouces",
    alloyLabel: "Alliage",
    rectTitle: "Barre rectangulaire",
    roundTitle: "Barre ronde",
    lengthLabel: "Longueur (mm)",
    widthLabel: "Largeur (mm)",
    thicknessLabel: "Épaisseur (mm)",
    diameterLabel: "Diamètre (mm)",
    massG: "Masse (g)",
    massKg: "Masse (kg)",
    massLb: "Masse (lb)",
    disclaimer: "Estimations seulement. Ces outils ne promettent aucune tolérance réalisable, aucun prix et aucune acceptation de fabrication.",
    contactCta: "Discuter d’une pièce",
    homeCta: "Retour à l’accueil"
  },
  en: {
    kicker: "MORNING PITSTOP  /  EDITION",
    title: "Morning Pitstop",
    intro: "Engineering reads, shop-floor guides and bench tools for design, R&D and procurement teams. Each card links to the source; EDM-TECH does not republish the article text.",
    edition: "Edition",
    feedTitle: "Morning feed",
    feedHeading: "Selected reads",
    feedIntro: "The most recent reads. The category filter works on this page.",
    archiveLink: "Archive",
    archiveTitle: "Archive",
    archiveIntro: "Older reads, grouped by edition. The category filter works on this page.",
    archiveEmpty: "No archived articles yet.",
    backToBrief: "Back to the brief",
    filterLabel: "Filter by category",
    openSource: "Read the source article",
    takeawayLabel: "Shop-floor takeaway",
    guidesKicker: "Technical guides",
    guidesTitle: "EDM-TECH shop notes",
    guidesIntro: "Three evergreen guides for preparing geometry, material and an RFQ package.",
    toolsKicker: "Bench tools",
    toolsTitle: "Quick references, non-binding",
    toolsIntro: "Two local calculators to convert units, estimate kerf or weigh a bar. Results are estimates.",
    kerfTitle: "Wire EDM corner radius and kerf",
    kerfIntro: "Estimate kerf width and practical internal corner radius from wire diameter and spark gap per side.",
    wireLabel: "Wire diameter",
    gapLabel: "Spark gap per side",
    kerfResult: "Estimated kerf width",
    radiusResult: "Minimum practical internal radius",
    referenceNote: "0.20 mm and 0.15 mm wires are industry references. EDM-TECH uses standard 0.25 mm (0.010 in) wire only.",
    formulaNote: "Kerf = wire diameter + 2 × gap. Internal radius ≈ wire radius + gap on one side.",
    stockTitle: "Metric / imperial conversion and stock weight",
    stockIntro: "Convert millimetres and inches, then estimate rectangular-bar or round-bar mass.",
    mmLabel: "Millimetres",
    inLabel: "Inches",
    alloyLabel: "Alloy",
    rectTitle: "Rectangular bar",
    roundTitle: "Round bar",
    lengthLabel: "Length (mm)",
    widthLabel: "Width (mm)",
    thicknessLabel: "Thickness (mm)",
    diameterLabel: "Diameter (mm)",
    massG: "Mass (g)",
    massKg: "Mass (kg)",
    massLb: "Mass (lb)",
    disclaimer: "Estimates only. These tools never promise achievable tolerances, pricing, or manufacturing acceptance.",
    contactCta: "Discuss a component",
    homeCta: "Back to home"
  }
};

function formatNumber(value, lang, digits) {
  return value.toLocaleString(lang === "fr" ? "fr-CA" : "en-CA", {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits
  });
}

function kerfValues(diameterMm, gapMm) {
  return {
    kerfMm: diameterMm + 2 * gapMm,
    radiusMm: diameterMm / 2 + gapMm
  };
}

function rectMassG(lengthMm, widthMm, thicknessMm, density) {
  return (lengthMm * widthMm * thicknessMm * density) / 1000;
}

function roundMassG(lengthMm, diameterMm, density) {
  const radius = diameterMm / 2;
  return (Math.PI * radius * radius * lengthMm * density) / 1000;
}

function MassOutputs({ grams, lang, t, prefix }) {
  return (
    <dl className="tool-results">
      <div>
        <dt>{t.massG}</dt>
        <dd id={prefix + "-g"}>{formatNumber(grams, lang, 1)}</dd>
      </div>
      <div>
        <dt>{t.massKg}</dt>
        <dd id={prefix + "-kg"}>{formatNumber(grams / 1000, lang, 3)}</dd>
      </div>
      <div>
        <dt>{t.massLb}</dt>
        <dd id={prefix + "-lb"}>{formatNumber(grams / 453.59237, lang, 3)}</dd>
      </div>
    </dl>
  );
}

function PitstopCard({ item, lang, t }) {
  return (
    <article
      className="card pitstop-item"
      data-category={item.category}
    >
      <div className="accent" />
      <div className="kicker">{item.categoryLabel[lang]}</div>
      <h3>{item.title}</h3>
      <p className="item-meta">
        <span>{item.source}</span>
        <span>{item.dateLabel[lang]}</span>
      </p>
      <p className="takeaway-label">{t.takeawayLabel}</p>
      <p>{item.takeaway[lang]}</p>
      <a
        className="source-link"
        href={item.url}
        target="_blank"
        rel="noopener noreferrer"
      >
        {t.openSource}
      </a>
    </article>
  );
}

function PitstopFilters({ lang, t, children }) {
  return (
    <div className="pitstop-filter">
      <p className="filter-label" id="filter-label">{t.filterLabel}</p>
      {pitstop.categories.map((category, index) => (
        <React.Fragment key={category.id}>
          <input
            type="radio"
            name="pitstop-category"
            id={"cat-" + category.id}
            defaultChecked={index === 0}
          />
          <label htmlFor={"cat-" + category.id}>{category.labels[lang]}</label>
        </React.Fragment>
      ))}
      {children}
    </div>
  );
}

export default function Pitstop({ lang, page = "pitstop" }) {
  const t = copy[lang];
  const tools = pitstop.tools;
  const defaultWire = tools.wireOptions.find((option) => option.id === tools.defaultWireId);
  const defaultKerf = kerfValues(defaultWire.diameterMm, tools.defaultSparkGapMm);
  const defaultAlloy = tools.alloys[0];
  const defaultRectG = rectMassG(100, 25, 10, defaultAlloy.densityGPerCm3);
  const defaultRoundG = roundMassG(100, 25, defaultAlloy.densityGPerCm3);
  const home = "/" + lang + "/";
  const contact = home + "#contact";
  const briefHref = lang === "fr" ? "/fr/revue/" : "/en/brief/";
  const archiveHref = briefHref + "archive/";
  const frontItems = frontPitstopItems(pitstop);
  const archiveItems = archivePitstopItems(pitstop);
  const archiveGroups = groupPitstopItemsByEdition(archiveItems, pitstop);

  if (page === "archive") {
    return (
      <main id="main" className="pitstop">
        <section className="hero pitstop-hero" id="pitstop-home">
          <div className="container">
            <div className="eyebrow">{t.kicker} {pitstop.editionNumber}</div>
            <h1>{t.archiveTitle}</h1>
            <p className="intro">{t.archiveIntro}</p>
            <p className="edition-line">
              <a className="source-link" href={briefHref}>{t.backToBrief}</a>
            </p>
          </div>
        </section>

        <section id="archive">
          <div className="container">
            {archiveItems.length === 0 ? (
              <p className="lead" id="archive-empty">{t.archiveEmpty}</p>
            ) : (
              <PitstopFilters lang={lang} t={t}>
                {archiveGroups.map((group) => (
                  <section
                    className="archive-edition"
                    key={group.editionNumber + "-" + group.editionDate}
                    data-edition={group.editionNumber}
                  >
                    <h2>{t.edition} #{group.editionNumber} · {group.editionDate}</h2>
                    <div className="pitstop-feed" aria-labelledby="filter-label">
                      {group.items.map((item) => (
                        <PitstopCard key={item.id} item={item} lang={lang} t={t} />
                      ))}
                    </div>
                  </section>
                ))}
              </PitstopFilters>
            )}
          </div>
        </section>
      </main>
    );
  }

  return (
    <main id="main" className="pitstop">
      <section className="hero pitstop-hero" id="pitstop-home">
        <div className="container">
          <div className="eyebrow">{t.kicker} {pitstop.editionNumber}</div>
          <h1>{t.title}</h1>
          <p className="intro">{t.intro}</p>
          <p className="edition-line">
            {t.edition} #{pitstop.editionNumber} · {pitstop.editionDate}
          </p>
        </div>
      </section>

      <section id="feed">
        <div className="container">
          <p className="section-kicker">{t.feedTitle}</p>
          <h2>{t.feedHeading}</h2>
          <p className="lead">{t.feedIntro}</p>
          <p className="archive-nav">
            <a className="source-link" href={archiveHref}>{t.archiveLink}</a>
          </p>

          <PitstopFilters lang={lang} t={t}>
            <div className="pitstop-feed" aria-labelledby="filter-label">
              {frontItems.map((item) => (
                <PitstopCard key={item.id} item={item} lang={lang} t={t} />
              ))}
            </div>
          </PitstopFilters>
        </div>
      </section>

      <section className="muted" id="guides">
        <div className="container">
          <p className="section-kicker">{t.guidesKicker}</p>
          <h2>{t.guidesTitle}</h2>
          <p className="lead">{t.guidesIntro}</p>
          <div className="guide-list">
            {pitstop.guides.map((guide, index) => (
              <article className="guide" key={guide.id} id={guide.id}>
                <p className="section-kicker">0{index + 1}</p>
                <h3>{guide.title[lang]}</h3>
                {guide.body[lang].map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="tools">
        <div className="container">
          <p className="section-kicker">{t.toolsKicker}</p>
          <h2>{t.toolsTitle}</h2>
          <p className="lead">{t.toolsIntro}</p>

          <div className="tool-grid">
            <article className="card tool-card" id="kerf-tool" data-kerf-tool="">
              <div className="accent" />
              <h3>{t.kerfTitle}</h3>
              <p>{t.kerfIntro}</p>
              <label>
                {t.wireLabel}
                <select id="wire-diameter" defaultValue={tools.defaultWireId}>
                  {tools.wireOptions.map((option) => (
                    <option key={option.id} value={option.id} data-diameter={option.diameterMm}>
                      {option.labels[lang]}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                {t.gapLabel}
                <select id="spark-gap" defaultValue={String(tools.defaultSparkGapMm)}>
                  {tools.sparkGapsMm.map((gap) => (
                    <option key={gap} value={gap}>
                      {formatNumber(gap, lang, 3)} mm
                    </option>
                  ))}
                </select>
              </label>
              <p className="muted-note">{t.referenceNote}</p>
              <p className="muted-note">{t.formulaNote}</p>
              <dl className="tool-results">
                <div>
                  <dt>{t.kerfResult}</dt>
                  <dd>
                    <span id="kerf-mm">{formatNumber(defaultKerf.kerfMm, lang, 3)}</span> mm
                    {" · "}
                    <span id="kerf-in">{formatNumber(defaultKerf.kerfMm / MM_PER_IN, lang, 4)}</span> in
                  </dd>
                </div>
                <div>
                  <dt>{t.radiusResult}</dt>
                  <dd>
                    <span id="radius-mm">{formatNumber(defaultKerf.radiusMm, lang, 3)}</span> mm
                    {" · "}
                    <span id="radius-in">{formatNumber(defaultKerf.radiusMm / MM_PER_IN, lang, 4)}</span> in
                  </dd>
                </div>
              </dl>
              <p className="disclaimer">{t.disclaimer}</p>
            </article>

            <article className="card tool-card" id="stock-tool" data-stock-tool="">
              <div className="accent" />
              <h3>{t.stockTitle}</h3>
              <p>{t.stockIntro}</p>
              <div className="converter-row">
                <label>
                  {t.mmLabel}
                  <input id="convert-mm" type="number" inputMode="decimal" defaultValue="25.4" step="any" />
                </label>
                <label>
                  {t.inLabel}
                  <input id="convert-in" type="number" inputMode="decimal" defaultValue="1" step="any" />
                </label>
              </div>
              <label>
                {t.alloyLabel}
                <select id="stock-alloy" defaultValue={defaultAlloy.id}>
                  {tools.alloys.map((alloy) => (
                    <option key={alloy.id} value={alloy.id} data-density={alloy.densityGPerCm3}>
                      {alloy.labels[lang]}
                    </option>
                  ))}
                </select>
              </label>
              <h4>{t.rectTitle}</h4>
              <div className="dim-row">
                <label>
                  {t.lengthLabel}
                  <input id="rect-length" type="number" inputMode="decimal" defaultValue="100" step="any" />
                </label>
                <label>
                  {t.widthLabel}
                  <input id="rect-width" type="number" inputMode="decimal" defaultValue="25" step="any" />
                </label>
                <label>
                  {t.thicknessLabel}
                  <input id="rect-thickness" type="number" inputMode="decimal" defaultValue="10" step="any" />
                </label>
              </div>
              <MassOutputs grams={defaultRectG} lang={lang} t={t} prefix="rect" />
              <h4>{t.roundTitle}</h4>
              <div className="dim-row">
                <label>
                  {t.lengthLabel}
                  <input id="round-length" type="number" inputMode="decimal" defaultValue="100" step="any" />
                </label>
                <label>
                  {t.diameterLabel}
                  <input id="round-diameter" type="number" inputMode="decimal" defaultValue="25" step="any" />
                </label>
              </div>
              <MassOutputs grams={defaultRoundG} lang={lang} t={t} prefix="round" />
              <p className="disclaimer">{t.disclaimer}</p>
            </article>
          </div>

          <div className="buttons">
            <a className="button primary" href={contact}>{t.contactCta}</a>
            <a className="button secondary" href={home}>{t.homeCta}</a>
          </div>
        </div>
      </section>
    </main>
  );
}
