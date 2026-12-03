
import React from "react";

const content = {
  fr: {
    nav: ["Accueil", "Expertise", "Applications", "Contact"],
    eyebrow: "SHERBROOKE · QUÉBEC",
    title: "L’usinage de précision pour vos défis techniques.",
    intro: "Électroérosion à fil, tournage CNC et perçage par électroérosion pour les prototypes, les pièces complexes et les petites séries.",
    contactButton: "Discuter de votre projet",
    exploreButton: "Découvrir notre expertise",
    expertise: "Notre expertise",
    expertiseIntro: "Trois procédés complémentaires pour répondre à vos besoins de fabrication spécialisés.",
    services: [
      {
        name: "Électroérosion à fil",
        description: "Découpe de profils internes et externes dans les matériaux conducteurs. Ce procédé convient aux fentes étroites et aux contours dans des pièces déjà trempées.",
        machine: "Charmilles Robofil 240SL"
      },
      {
        name: "Tournage CNC",
        description: "Tournage de prototypes et de petites séries. Les outils motorisés permettent de combiner des opérations de tournage, de perçage et de fraisage sur une pièce cylindrique.",
        machine: "Miyano BND-51C2"
      },
      {
        name: "Perçage par électroérosion",
        description: "Perçage de petits trous dans les matériaux conducteurs, y compris les aciers trempés. Les trous de départ permettent de passer le fil pour découper un profil fermé.",
        machine: "Castek SD16"
      }
    ],
    applications: "Applications",
    applicationsIntro: "Exemples de pièces à discuter avec vos équipes de conception et de R-D.",
    brand: "USINAGE DE PRÉCISION",
    language: "Langue",
    examples: [
      ["Photonique et quantique", "Barillets optiques, bagues et supports d’alignement pour les bancs d’essai."],
      ["Robotique et mécatronique", "Profils de préhenseurs, pièces de guidage et composants d’actionneurs."],
      ["Instrumentation de précision", "Logements de capteurs, entretoises et pièces pour les montages d’essai."]
    ],
    inquiry: "Indiquez le matériau, la quantité, les dimensions ou tolérances critiques et la date souhaitée. Joignez un plan ou un modèle 3D si vous en avez un.",
    subject: "Demande de fabrication – EDM-TECH",
    contactTitle: "Parlons de votre projet.",
    contactText: "Vous avez une pièce difficile à fabriquer ou souhaitez discuter d’une approche d’usinage? Contactez EDM-TECH pour une première évaluation.",
    emailButton: "Ouvrir mon application de courriel",
    footer: "Fabrication de précision · Sherbrooke, Québec"
  },
  en: {
    nav: ["Home", "Capabilities", "Applications", "Contact"],
    eyebrow: "SHERBROOKE · QUÉBEC",
    title: "Precision manufacturing for engineering challenges.",
    intro: "Wire EDM, CNC turning and EDM drilling for prototypes, complex components and small production runs.",
    contactButton: "Discuss your project",
    exploreButton: "Explore our capabilities",
    expertise: "Our capabilities",
    expertiseIntro: "Three complementary processes for specialized manufacturing requirements.",
    services: [
      {
        name: "Wire EDM",
        description: "Cut internal and external profiles in conductive materials. Wire EDM is suited to narrow slots and intricate contours in parts that have already been hardened.",
        machine: "Charmilles Robofil 240SL"
      },
      {
        name: "CNC turning",
        description: "Turn cylindrical prototypes and small batches. Live tooling allows turning, drilling and milling operations on the same part.",
        machine: "Miyano BND-51C2"
      },
      {
        name: "EDM drilling",
        description: "Drill small holes in conductive materials, including hardened steels. Starter holes allow the wire to pass through the part to cut an enclosed profile.",
        machine: "Castek SD16"
      }
    ],
    applications: "Applications",
    applicationsIntro: "Examples of components we can discuss with engineering and R&D teams.",
    brand: "PRECISION MANUFACTURING",
    language: "Language",
    examples: [
      ["Photonics and quantum technology", "Optical barrels, rings and alignment mounts for test setups."],
      ["Robotics and mechatronics", "Gripper profiles, guide components and actuator parts."],
      ["Precision instrumentation", "Sensor housings, spacers and components for test fixtures."]
    ],
    inquiry: "Include the material, quantity, critical dimensions or tolerances, and your requested delivery date. Attach a drawing or 3D model if available.",
    subject: "Manufacturing inquiry – EDM-TECH",
    contactTitle: "Let's discuss your project.",
    contactText: "Have a difficult-to-machine component or want to explore a manufacturing approach? Contact EDM-TECH for an initial discussion.",
    emailButton: "Open my email app",
    footer: "Precision manufacturing · Sherbrooke, Québec"
  }
};

const styles = `
  :root {
    font-family: Arial, Helvetica, sans-serif;
    background: #15191c;
    color: #f4f2ef;
  }
  * { box-sizing: border-box; }
  html { scroll-behavior: smooth; }
  body { margin: 0; }
  a { color: inherit; text-decoration: none; }
  button { font: inherit; }
  .site { min-height: 100vh; background: #15191c; }
  .container { width: min(1140px, 92%); margin: auto; }
  .header {
    position: sticky;
    top: 0;
    z-index: 10;
    background: #15191cf5;
    border-bottom: 1px solid #343a3e;
  }
  .header-inner {
    min-height: 82px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 22px;
  }
  .brand { display: flex; flex-direction: column; }
  .brand strong { font-size: 25px; letter-spacing: 2px; }
  .brand small {
    font-size: 9px;
    letter-spacing: 2px;
    color: #d49b70;
    margin-top: 4px;
  }
  .nav { display: flex; align-items: center; gap: 23px; }
  .nav a { font-size: 13px; color: #c9cdd0; }
  .nav a:hover { color: #d49b70; }
  .language { display: flex; border: 1px solid #60544b; border-radius: 5px; overflow: hidden; }
  .language a { padding: 12px; color: #e5e0dc; }
  .language a.active { background: #c58a5e; color: #15191c; font-weight: bold; }
  :focus-visible { outline: 2px solid #f0bb92; outline-offset: 3px; }
  section { scroll-margin-top: 90px; }
  @media (prefers-reduced-motion: reduce) {
    html { scroll-behavior: auto; }
  }

.hero-layout {
  display: grid;
  grid-template-columns: 1.1fr 0.9fr;
  align-items: center;
  gap: 48px;
}
.hero-image {
  width: 100%;
  display: block;
  aspect-ratio: 4 / 3;
  object-fit: cover;
  object-position: center 45%;
  border-radius: 8px;
  border: 1px solid #49423b;
  box-shadow: 0 25px 65px #0008;
}
.hero-caption {
  margin-top: 12px;
  color: #c58a5e;
  font-size: 12px;
  letter-spacing: 0.5px;
}
@media (max-width: 800px) {
  .hero-layout {
    grid-template-columns: 1fr;
    gap: 35px;
  }
}
.hero {
    padding: 115px 0 125px;
    background: radial-gradient(ellipse at 80% 40%, #39312b, #202528 48%, #15191c 85%);
  }
  .eyebrow { color: #d49b70; letter-spacing: 3px; font-size: 12px; font-weight: bold; }
  h1 {
  max-width: 850px;
  font-size: clamp(36px, 4.5vw, 62px);
  line-height: 1.12;
  letter-spacing: -1.5px;
  margin: 24px 0;
}
  .intro { max-width: 680px; font-size: 19px; line-height: 1.7; color: #c2c7c9; }
  .buttons { display: flex; gap: 14px; flex-wrap: wrap; margin-top: 34px; }
  .button {
    display: inline-block;
    padding: 15px 22px;
    border: 1px solid #c58a5e;
    border-radius: 4px;
    font-size: 14px;
    font-weight: bold;
  }
  .primary { background: #c58a5e; color: #15191c; }
  .secondary { background: transparent; color: #eee9e4; }
  section { padding: 90px 0; border-bottom: 1px solid #343a3e; }
  h2 { font-size: clamp(30px, 4vw, 43px); margin: 0 0 18px; }
  .lead { color: #b6bdc0; line-height: 1.7; max-width: 730px; }
  .cards { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; margin-top: 38px; }
  .card { padding: 30px; background: #22282c; border: 1px solid #3b4347; border-radius: 6px; }

  .accent { width: 40px; height: 3px; background: #c58a5e; margin-bottom: 28px; }
  .card h3 { font-size: 22px; }
  .card p { font-size: 16px; color: #b6bdc0; line-height: 1.7; }
  .machine { font-size: 14px; color: #d49b70; }
  .muted { background: #1c2124; }
  .contact { background: linear-gradient(120deg, #302922, #191e21); }
  .contact .button { margin-top: 20px; }
  footer { padding: 30px 0; color: #a6afb2; font-size: 13px; }
  .footer-inner { display: flex; justify-content: space-between; gap: 20px; }
  @media (max-width: 800px) {
    .header-inner { flex-wrap: wrap; padding: 18px 0; }
    .nav { order: 3; width: 100%; flex-wrap: wrap; gap: 8px 16px; }
    .nav a { padding: 8px 0; }
    section { padding: 60px 0; scroll-margin-top: 150px; }
    .hero { padding: 75px 0; }
    .cards { grid-template-columns: 1fr; }
    .card p { min-height: auto; }
    .footer-inner { flex-direction: column; }
  }
`;

export default function App({ lang }) {
  const t = content[lang];
  const email = "info@edm-tech.ca";

  return (
    <div className="site">
      <style>{styles}</style>

      <header className="header">
        <div className="container header-inner">
          <a className="brand" href="#home">
            <strong>EDM-TECH</strong>
            <small>{t.brand}</small>
          </a>

          <nav className="nav">
            {t.nav.map((item, index) => (
              <a
                key={index}
                href={["#home", "#expertise", "#applications", "#contact"][index]}
              >
                {item}
              </a>
            ))}
          </nav>

          <nav className="language" aria-label={t.language}>
            {["fr", "en"].map((locale) => (
              <a
                key={locale}
                className={lang === locale ? "active" : undefined}
                href={`/${locale}/`}
                hrefLang={`${locale}-CA`}
                lang={`${locale}-CA`}
                aria-current={lang === locale ? "page" : undefined}
              >
                {locale.toUpperCase()}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="container hero-layout">
            <div>
              <div className="eyebrow">{t.eyebrow}</div>
              <h1>{t.title}</h1>
              <p className="intro">{t.intro}</p>

              <div className="buttons">
                <a className="button primary" href="#contact">
                  {t.contactButton}
                </a>
                <a className="button secondary" href="#expertise">
                  {t.exploreButton}
                </a>
              </div>
            </div>

            <div>
              <img
                className="hero-image"
                fetchpriority="high"
                src="/images/custom-sensor-1200.webp"
                srcSet="/images/custom-sensor-640.webp 640w, /images/custom-sensor-1200.webp 1200w"
                sizes="(max-width: 800px) 92vw, (max-width: 1239px) 40vw, 492px"
                alt={
                  lang === "fr"
                    ? "Capteur de pression et d'humidité conçu et fabriqué sur mesure"
                    : "Custom-engineered pressure and humidity sensor"
                }
              />
              <div className="hero-caption">
                {lang === "fr"
                  ? "CONCEPTION ET FABRICATION SUR MESURE"
                  : "CUSTOM ENGINEERING & MANUFACTURING"}
              </div>
            </div>
          </div>
        </section>

        <section id="expertise">
          <div className="container">
            <h2>{t.expertise}</h2>
            <p className="lead">{t.expertiseIntro}</p>
            <div className="cards">
              {t.services.map((service) => (
                <article className="card" key={service.machine}>
                  <div className="accent" />
                  <h3>{service.name}</h3>
                  <span className="machine">{service.machine}</span>
                  <p>{service.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="muted" id="applications">
          <div className="container" id="showcase">
            <h2>{t.applications}</h2>
            <p className="lead">{t.applicationsIntro}</p>
            <div className="cards">
              {t.examples.map(([title, description]) => (
                <article className="card" key={title}>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="contact" id="contact">
          <div className="container">
            <h2>{t.contactTitle}</h2>
            <p className="lead">{t.contactText}</p>
            <p className="lead">{t.inquiry}</p>
            <p><a href={`mailto:${email}`}>{email}</a></p>
            <a className="button primary" href={`mailto:${email}?subject=${encodeURIComponent(t.subject)}`}>
              {t.emailButton}
            </a>
          </div>
        </section>
      </main>

      <footer>
        <div className="container footer-inner">
          <span>© {new Date().getFullYear()} EDM-TECH</span>
          <span>{t.footer}</span>
          <a href="mailto:info@edm-tech.ca">info@edm-tech.ca</a>
        </div>
      </footer>
    </div>
  );
}
