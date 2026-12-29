import React from "react";
import Pitstop from "./Pitstop.jsx";

const content = {
  fr: {
    skip: "Aller au contenu",
    navHome: [
      ["Accueil", "#home"],
      ["Revue", "/fr/revue/"],
      ["Expertise", "#expertise"],
      ["Applications", "#applications"],
      ["Approche", "#approach"],
      ["Pourquoi", "#why"],
      ["Contact", "#contact"]
    ],
    navPitstop: [
      ["Accueil", "/fr/"],
      ["Revue", "/fr/revue/"],
      ["Expertise", "/fr/#expertise"],
      ["Applications", "/fr/#applications"],
      ["Approche", "/fr/#approach"],
      ["Pourquoi", "/fr/#why"],
      ["Contact", "/fr/#contact"]
    ],
    pitstopTeaserKicker: "REVUE TECHNIQUE",
    pitstopTeaserTitle: "Revue technique",
    pitstopTeaserText: "Lectures d’ingénierie, guides d’atelier et outils d’établi pour préparer une pièce avant la demande de prix.",
    pitstopTeaserCta: "Ouvrir la revue",
    eyebrow: "SHERBROOKE · QUÉBEC",
    title: "L’usinage de précision pour vos défis techniques.",
    intro: "Électroérosion à fil, tournage CNC, perçage par électroérosion et extraction de tarauds brisés pour les prototypes, les pièces complexes et les petites séries.",
    contactButton: "Discuter de votre projet",
    exploreButton: "Découvrir notre expertise",
    heroAlt: "Capteur de pression et d'humidité conçu et fabriqué sur mesure",
    heroCaption: "CONCEPTION ET FABRICATION SUR MESURE",
    expertise: "Notre expertise",
    expertiseIntro: "Trois procédés complémentaires, appuyés par la rectification plane et un accompagnement technique, pour les besoins de fabrication spécialisés.",
    services: [
      {
        name: "Électroérosion à fil",
        kicker: "Capacité phare",
        description: "Découpe de profils internes et externes, de fentes étroites et de contours complexes dans les matériaux conducteurs, y compris les pièces déjà trempées.",
        machine: "Charmilles Robofil 240SL",
        image: "robofil-wire-edm",
        imageAlt: "Électroérosion à fil Charmilles Robofil 240SL en coupe immergée à l'atelier EDM-TECH, Sherbrooke"
      },
      {
        name: "Tournage CNC",
        kicker: "Outils motorisés",
        description: "Tournage de prototypes et de petites séries sur une Miyano BND-51C2 monobroche à outils motorisés. Ces outils permettent de combiner tournage, perçage et fraisage sur une même pièce cylindrique.",
        machine: "Miyano BND-51C2",
        detail: "Monobroche · outils motorisés",
        image: "miyano-turret",
        imageAlt: "Tourelle du tour CNC Miyano BND-51C2 avec outils motorisés à l'atelier EDM-TECH, Sherbrooke"
      },
      {
        name: "Perçage par électroérosion",
        kicker: "Trous de départ, tarauds brisés et passages",
        description: "La Castek SD16 perce les trous de départ pour l’électroérosion à fil et assure l’extraction de tarauds brisés dans les pièces, ainsi que les trous de petit diamètre dans les matériaux conducteurs et trempés, les passages de refroidissement et les pièces fluidiques expérimentales.",
        machine: "Castek SD16",
        detail: "Matériaux conducteurs et trempés",
        image: "castek-edm-drill",
        imageAlt: "Perceuse EDM Castek avec électrode en laiton perçant un trou de départ à l'atelier"
      }
    ],
    supporting: "Capacités d’appui",
    supportingIntro: "Préparation, finition et accompagnement technique autour des trois procédés principaux.",
    supportingItems: [
      {
        name: "Rectifieuse plane 6 × 12",
        description: "Surfaces de référence, contrôle d’épaisseur, pièces planes, préparation des pièces et finition."
      },
      {
        name: "Soutien à la conception pour la fabrication",
        description: "Rétroaction de conception pour la fabrication (DFM), optimisation de conception propre à l’électroérosion, aide au choix des matériaux, développement de prototypes, soutien à la conception d’assemblages, résolution pratique de problèmes mécaniques et réduction des coûts par modification de la géométrie."
      }
    ],
    applications: "Industries et applications",
    applicationsIntro: "Domaines d’application et types de pièces à discuter avec les équipes d’ingénierie et de R-D. Ces exemples décrivent des besoins possibles; ils n’indiquent pas de relations commerciales existantes.",
    examples: [
      ["Technologie quantique", "Supports, bagues, logements et pièces d’alignement pour les montages de laboratoire et les bancs d’essai."],
      ["Photonique et optique", "Barillets optiques, bagues, supports et composants de positionnement pour les assemblages optiques."],
      ["Robotique et mécatronique", "Profils de préhenseurs, pièces de guidage, entretoises et composants d’actionneurs."],
      ["Instrumentation scientifique", "Logements de capteurs, entretoises, pièces de montage et composants pour les montages d’essai."],
      ["Fabrication avancée et sous-traitance", "Profils complexes, petites séries et travaux d’électroérosion en sous-traitance pour les ateliers et les équipes de fabrication."]
    ],
    approach: "Approche technique",
    approachIntro: "Un parcours clair, de l’exigence fonctionnelle jusqu’à la production répétée.",
    steps: [
      ["01", "Comprendre l’exigence fonctionnelle"],
      ["02", "Examiner les plans et les contraintes de fabrication"],
      ["03", "Recommander des améliorations de matériau et de procédé"],
      ["04", "Fabriquer le prototype"],
      ["05", "Inspecter et documenter les résultats"],
      ["06", "Affiner et passer à la production répétée"]
    ],
    why: "Pourquoi EDM-TECH",
    whyIntro: "Un atelier de Sherbrooke où le soutien technique et la fabrication restent accessibles.",
    reasons: [
      ["Accès direct à l’expertise technique", "Vous discutez du projet avec les personnes qui examinent la géométrie et fabriquent les pièces."],
      ["Soutien technique et fabrication sous un même toit", "La revue de conception, le choix du procédé et l’usinage se font au même endroit."],
      ["Prototypes flexibles et petites séries", "Le développement de prototypes et les petites séries s’adaptent au rythme du projet."],
      ["Expérience spécialisée en électroérosion", "L’électroérosion à fil, le perçage par électroérosion et l’extraction de tarauds brisés sont au cœur de l’atelier."],
      ["Traitement confidentiel des projets", "Une entente de confidentialité (NDA) est disponible avant la divulgation des plans ou des détails du projet."],
      ["Fabrication canadienne", "Les travaux sont réalisés à Sherbrooke, au Québec."]
    ],
    brand: "USINAGE DE PRÉCISION",
    language: "Langue",
    contactTitle: "Vous avez une pièce que d’autres trouvent difficile à fabriquer?",
    contactText: "Examinons ensemble la géométrie, le matériau et les exigences fonctionnelles.",
    checklistTitle: "Renseignements utiles pour une demande",
    checklist: [
      "Nom et entreprise",
      "Description du projet",
      "Matériau",
      "Quantité",
      "Dimensions ou tolérances critiques",
      "Date de livraison souhaitée",
      "Langue préférée",
      "Besoin d’une NDA",
      "Plans, STEP, DXF ou PDF, s’ils sont disponibles"
    ],
    subject: "Demande de fabrication – EDM-TECH",
    emailButton: "Ouvrir mon application de courriel",
    copyButton: "Copier le courriel",
    copied: "Courriel copié",
    copyFailed: "Sélectionnez le courriel pour le copier.",
    footer: "Fabrication de précision · Sherbrooke, Québec",
    socialNav: "Réseaux sociaux",
    instagramLabel: "EDM-TECH sur Instagram (@edmtech.ca)",
    facebookLabel: "EDM-TECH sur Facebook"
  },
  en: {
    skip: "Skip to content",
    navHome: [
      ["Home", "#home"],
      ["Brief", "/en/brief/"],
      ["Capabilities", "#expertise"],
      ["Applications", "#applications"],
      ["Approach", "#approach"],
      ["Why", "#why"],
      ["Contact", "#contact"]
    ],
    navPitstop: [
      ["Home", "/en/"],
      ["Brief", "/en/brief/"],
      ["Capabilities", "/en/#expertise"],
      ["Applications", "/en/#applications"],
      ["Approach", "/en/#approach"],
      ["Why", "/en/#why"],
      ["Contact", "/en/#contact"]
    ],
    pitstopTeaserKicker: "MORNING PITSTOP",
    pitstopTeaserTitle: "Morning Pitstop",
    pitstopTeaserText: "Engineering reads, shop-floor guides and bench tools to prepare a part before the RFQ.",
    pitstopTeaserCta: "Open the brief",
    eyebrow: "SHERBROOKE · QUÉBEC",
    title: "Precision manufacturing for engineering challenges.",
    intro: "Wire EDM, CNC turning, EDM drilling and broken tap extraction for prototypes, complex components and small production runs.",
    contactButton: "Discuss your project",
    exploreButton: "Explore our capabilities",
    heroAlt: "Custom-designed and manufactured pressure and humidity sensor",
    heroCaption: "CUSTOM DESIGN & MANUFACTURING",
    expertise: "Our capabilities",
    expertiseIntro: "Three complementary processes, supported by surface grinding and design for manufacturing support, for specialized manufacturing requirements.",
    services: [
      {
        name: "Wire EDM",
        kicker: "Flagship capability",
        description: "Cut internal and external profiles, narrow slots and intricate contours in conductive materials, including parts that have already been hardened.",
        machine: "Charmilles Robofil 240SL",
        image: "robofil-wire-edm",
        imageAlt: "Charmilles Robofil 240SL wire EDM cutting submerged in the EDM-TECH shop, Sherbrooke"
      },
      {
        name: "CNC turning",
        kicker: "Live tooling",
        description: "Turn prototypes and small batches on a single-spindle Miyano BND-51C2 with live tooling. Live tooling combines turning, drilling and milling operations on the same cylindrical part.",
        machine: "Miyano BND-51C2",
        detail: "Single-spindle · live tooling",
        image: "miyano-turret",
        imageAlt: "Miyano BND-51C2 CNC lathe turret with live tooling in the EDM-TECH shop, Sherbrooke"
      },
      {
        name: "EDM drilling",
        kicker: "Starter holes, broken taps and passages",
        description: "The Castek SD16 drills wire EDM starter holes and removes broken taps from parts, along with small-diameter holes in conductive and hardened materials, cooling passages, and experimental fluid parts.",
        machine: "Castek SD16",
        detail: "Conductive and hardened materials",
        image: "castek-edm-drill",
        imageAlt: "Castek EDM drill with brass electrode drilling a start hole in the shop"
      }
    ],
    supporting: "Supporting capabilities",
    supportingIntro: "Preparation, finishing and technical support around the three primary processes.",
    supportingItems: [
      {
        name: "6 × 12 surface grinder",
        description: "Reference surfaces, thickness control, flat components, workpiece preparation and finishing."
      },
      {
        name: "Design for manufacturing support",
        description: "Design for manufacturing (DFM) feedback, design optimization specific to EDM, help with material selection, prototype development, assembly design support, practical mechanical problem solving and cost reduction through geometry changes."
      }
    ],
    applications: "Industries & applications",
    applicationsIntro: "Application areas and component types to discuss with engineering and R&D teams. These examples describe possible requirements; they do not imply existing commercial relationships.",
    examples: [
      ["Quantum technology", "Mounts, rings, housings and alignment components for laboratory setups and test benches."],
      ["Photonics & optics", "Optical barrels, rings, mounts and positioning components for optical assemblies."],
      ["Robotics & mechatronics", "Gripper profiles, guide components, spacers and actuator parts."],
      ["Scientific instrumentation", "Sensor housings, spacers, mounting hardware and components for test fixtures."],
      ["Advanced manufacturing / subcontract EDM", "Complex profiles, small batches and subcontract EDM work for shops and manufacturing teams."]
    ],
    approach: "Technical approach",
    approachIntro: "A clear path from the functional requirement through to repeat production.",
    steps: [
      ["01", "Understand the functional requirement"],
      ["02", "Review drawings and manufacturing constraints"],
      ["03", "Recommend material and process improvements"],
      ["04", "Manufacture the prototype"],
      ["05", "Inspect and document results"],
      ["06", "Refine and transition to repeat production"]
    ],
    why: "Why EDM-TECH",
    whyIntro: "A Sherbrooke shop where technical support and manufacturing stay accessible.",
    reasons: [
      ["Direct access to technical expertise", "You discuss the project with the people who review the geometry and manufacture the parts."],
      ["Technical support and manufacturing under one roof", "Design review, process selection and machining happen in the same shop."],
      ["Flexible prototype development and small-batch runs", "Prototype development and small-batch runs can follow the pace of the project."],
      ["Specialized EDM experience", "Wire EDM, EDM drilling and broken tap extraction are central to the shop’s work."],
      ["Confidential project handling", "An NDA is available before drawings or project details are disclosed."],
      ["Canadian manufacturing", "Work is carried out in Sherbrooke, Québec."]
    ],
    brand: "PRECISION MANUFACTURING",
    language: "Language",
    contactTitle: "Have a component others find difficult to manufacture?",
    contactText: "Let’s review the geometry, material and functional requirements together.",
    checklistTitle: "Useful information for an inquiry",
    checklist: [
      "Name and company",
      "Project description",
      "Material",
      "Quantity",
      "Critical dimensions or tolerances",
      "Desired delivery date",
      "Preferred language",
      "NDA requirement",
      "Drawings, STEP, DXF or PDF if available"
    ],
    subject: "Manufacturing inquiry – EDM-TECH",
    emailButton: "Open my email app",
    copyButton: "Copy email",
    copied: "Email copied",
    copyFailed: "Select the email address to copy it.",
    footer: "Precision manufacturing · Sherbrooke, Québec",
    socialNav: "Social media",
    instagramLabel: "EDM-TECH on Instagram (@edmtech.ca)",
    facebookLabel: "EDM-TECH on Facebook"
  }
};

const socialLinks = {
  instagram: "https://www.instagram.com/edmtech.ca/",
  facebook: "https://www.facebook.com/profile.php?id=61598213339347"
};

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false">
      <path
        fill="currentColor"
        d="M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4zm0 2a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H7zm5 3.2A3.8 3.8 0 1 1 8.2 12 3.8 3.8 0 0 1 12 8.2zm0 2A1.8 1.8 0 1 0 13.8 12 1.8 1.8 0 0 0 12 10.2zM17.2 6.6a1 1 0 1 1-1 1 1 1 0 0 1 1-1z"
      />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false">
      <path
        fill="currentColor"
        d="M14 9h3V6h-3c-2.2 0-4 1.8-4 4v2H8v3h2v7h3v-7h2.6l.4-3H13v-2c0-.6.4-1 1-1z"
      />
    </svg>
  );
}

const styles = `
  :root {
    --bg: #141719;
    --bg-2: #1C2023;
    --text: #F2F2EF;
    --text-2: #A8ADB2;
    --copper: #C98A54;
    --titanium: #808A93;
    --divider: #343A40;
    --font-sans: "Segoe UI", "Helvetica Neue", Helvetica, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, Roboto, Arial, sans-serif;
    --font-mono: ui-monospace, "Cascadia Code", "Segoe UI Mono", "SFMono-Regular", Menlo, Consolas, "Liberation Mono", monospace;
    font-family: var(--font-sans);
    background: var(--bg);
    color: var(--text);
    color-scheme: dark;
  }
  * { box-sizing: border-box; }
  html { scroll-behavior: smooth; }
  body { margin: 0; background: var(--bg); color: var(--text); }
  a { color: inherit; text-decoration: none; }
  button { font: inherit; }
  img { max-width: 100%; }
  .skip {
    position: absolute;
    left: 12px;
    top: -40px;
    z-index: 20;
    background: var(--copper);
    color: var(--bg);
    padding: 8px 12px;
    font-weight: 700;
  }
  .skip:focus { top: 12px; }
  .site { min-height: 100vh; background: var(--bg); }
  .container { width: min(1140px, 92%); margin: auto; }
  .header {
    position: sticky;
    top: 0;
    z-index: 10;
    background: #141719;
    border-bottom: 1px solid var(--divider);
  }
  .header-inner {
    min-height: 78px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 18px;
  }
  .brand { display: flex; flex-direction: column; min-width: 0; }
  .brand strong {
    font-size: 22px;
    letter-spacing: 0.16em;
    font-weight: 700;
  }
  .brand small {
    font-family: var(--font-mono);
    font-size: 10px;
    letter-spacing: 0.16em;
    color: var(--copper);
    margin-top: 4px;
  }
  .nav { display: flex; align-items: center; gap: 14px; flex-wrap: nowrap; }
  .nav a {
    font-size: 13px;
    color: var(--text-2);
    white-space: nowrap;
    letter-spacing: 0.01em;
  }
  .nav a[aria-current="page"] { color: var(--copper); }
  .nav a:hover { color: var(--copper); }
  .language { display: flex; border: 1px solid var(--divider); overflow: hidden; flex-shrink: 0; }
  .language a { padding: 10px 12px; color: var(--text); font-family: var(--font-mono); font-size: 12px; }
  .language a.active { background: var(--copper); color: var(--bg); font-weight: 700; }
  :focus-visible { outline: 2px solid var(--copper); outline-offset: 3px; }
  section { scroll-margin-top: 92px; }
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
    border: 1px solid var(--divider);
    box-shadow: 0 24px 60px #0007;
  }
  .hero-caption {
    margin-top: 12px;
    color: var(--copper);
    font-family: var(--font-mono);
    font-size: 11px;
    letter-spacing: 0.12em;
  }
  @media (max-width: 800px) {
    .hero-layout {
      grid-template-columns: 1fr;
      gap: 32px;
    }
  }
  .hero {
    padding: 108px 0 112px;
    background:
      linear-gradient(180deg, #1C2023 0%, #141719 100%);
    border-bottom: 1px solid var(--divider);
  }
  .eyebrow {
    color: var(--copper);
    letter-spacing: 0.22em;
    font-size: 12px;
    font-weight: 700;
    font-family: var(--font-mono);
  }
  h1 {
    max-width: 850px;
    font-size: clamp(34px, 4.4vw, 58px);
    line-height: 1.12;
    letter-spacing: -0.03em;
    margin: 22px 0;
    font-weight: 650;
  }
  .intro { max-width: 680px; font-size: 18px; line-height: 1.7; color: var(--text-2); }
  .buttons { display: flex; gap: 14px; flex-wrap: wrap; margin-top: 32px; }
  .button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 14px 20px;
    border: 1px solid var(--copper);
    font-size: 14px;
    font-weight: 700;
    background: transparent;
    color: var(--text);
    cursor: pointer;
  }
  .primary { background: var(--copper); color: var(--bg); }
  .secondary { background: transparent; color: var(--text); }
  section { padding: 84px 0; border-bottom: 1px solid var(--divider); }
  h2 { font-size: clamp(28px, 3.6vw, 40px); margin: 0 0 16px; letter-spacing: -0.02em; font-weight: 650; }
  h3 { margin: 0 0 10px; font-size: 21px; font-weight: 650; }
  .lead { color: var(--text-2); line-height: 1.7; max-width: 760px; }
  .section-kicker {
    font-family: var(--font-mono);
    color: var(--titanium);
    font-size: 11px;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    margin: 0 0 12px;
  }
  .cards { display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px; margin-top: 36px; }
  .cards.five { grid-template-columns: repeat(6, 1fr); }
  .cards.five .card:nth-child(-n+3) { grid-column: span 2; }
  .cards.five .card:nth-child(n+4) { grid-column: span 3; }
  .card {
    padding: 26px;
    background: var(--bg-2);
    border: 1px solid var(--divider);
    min-width: 0;
  }
  .accent { width: 36px; height: 2px; background: var(--copper); margin-bottom: 22px; }
  .card p { font-size: 15px; color: var(--text-2); line-height: 1.7; margin: 12px 0 0; }
  .machine, .detail {
    display: block;
    font-family: var(--font-mono);
    font-size: 12px;
    letter-spacing: 0.04em;
  }
  .machine { color: var(--copper); margin-top: 8px; }
  .detail { color: var(--titanium); margin-top: 6px; }
  .machine-photo {
    width: 100%;
    height: auto;
    display: block;
    margin-top: 16px;
    border: 1px solid var(--divider);
    background: var(--bg);
  }
  .kicker {
    font-family: var(--font-mono);
    font-size: 11px;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: var(--titanium);
  }
  .muted { background: var(--bg-2); }
  .muted .card { background: var(--bg); }
  .support {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 18px;
    margin-top: 28px;
  }
  .support-intro { grid-column: 1 / -1; }
  .support article { padding: 24px; border: 1px solid var(--divider); background: #141719; min-width: 0; }
  .support h3 { font-size: 18px; }
  .support p { color: var(--text-2); line-height: 1.7; margin: 10px 0 0; }
  .steps {
    list-style: none;
    padding: 0;
    margin: 36px 0 0;
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 0;
    border-top: 1px solid var(--divider);
  }
  .steps li {
    display: grid;
    grid-template-columns: 52px 1fr;
    gap: 14px;
    padding: 22px 18px 22px 0;
    border-bottom: 1px solid var(--divider);
    min-width: 0;
  }
  .steps .num {
    font-family: var(--font-mono);
    color: var(--copper);
    font-size: 13px;
    letter-spacing: 0.08em;
    padding-top: 3px;
  }
  .steps strong { display: block; font-size: 17px; font-weight: 650; }
  .why-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 18px;
    margin-top: 36px;
  }
  .why-grid article {
    padding: 24px;
    border-top: 2px solid var(--copper);
    background: var(--bg-2);
    min-width: 0;
  }
  .why-grid h3 { font-size: 18px; }
  .why-grid p { color: var(--text-2); line-height: 1.7; margin: 10px 0 0; }
  .contact { background: linear-gradient(180deg, #1C2023, #141719); }
  .checklist {
    margin: 28px 0 0;
    padding: 0;
    list-style: none;
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 0 28px;
    max-width: 820px;
  }
  .checklist li {
    display: grid;
    grid-template-columns: 14px 1fr;
    gap: 10px;
    padding: 10px 0;
    border-bottom: 1px solid var(--divider);
    color: var(--text-2);
  }
  .checklist li::before {
    content: "";
    width: 7px;
    height: 7px;
    margin-top: 8px;
    background: var(--copper);
  }
  .contact-actions { display: flex; flex-wrap: wrap; gap: 12px; align-items: center; margin-top: 24px; }
  .email-line { margin: 22px 0 0; font-family: var(--font-mono); }
  .email-line a { color: var(--copper); text-decoration: underline; text-underline-offset: 3px; }
  .copy-email { display: none; }
  html.js .copy-email { display: inline-flex; }
  .copy-status {
    min-height: 1.4em;
    margin: 12px 0 0;
    color: var(--copper);
    font-size: 14px;
  }
  footer { padding: 28px 0; color: var(--text-2); font-size: 13px; }
  .footer-inner { display: flex; justify-content: space-between; align-items: center; gap: 20px; flex-wrap: wrap; }
  .footer-social { display: flex; align-items: center; gap: 10px; }
  .footer-social a {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 36px;
    height: 36px;
    border: 1px solid var(--divider);
    background: var(--bg-2);
    color: var(--text-2);
  }
  .footer-social a:hover { color: var(--copper); border-color: var(--copper); }
  .footer-social svg { display: block; fill: currentColor; }
  .marker {
    height: 1px;
    background: var(--divider);
    margin: 0;
    border: 0;
  }
  @media (max-width: 1024px) {
    .why-grid { grid-template-columns: 1fr 1fr; }
    .cards.five { grid-template-columns: 1fr 1fr; }
    .cards.five .card:nth-child(-n+3),
    .cards.five .card:nth-child(n+4) { grid-column: auto; }
  }
  .pitstop-teaser {
    padding: 28px 0;
    background: var(--bg-2);
    border-bottom: 1px solid var(--divider);
  }
  .pitstop-teaser-inner {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 24px;
  }
  .pitstop-teaser h2 { font-size: 24px; margin: 0 0 8px; }
  .pitstop-teaser p { margin: 0; color: var(--text-2); line-height: 1.6; max-width: 640px; }
  .edition-line {
    margin: 18px 0 0;
    font-family: var(--font-mono);
    color: var(--titanium);
    font-size: 13px;
    letter-spacing: 0.04em;
  }
  .pitstop-filter { margin-top: 28px; }
  .filter-label {
    font-family: var(--font-mono);
    font-size: 11px;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: var(--titanium);
    margin: 0 0 12px;
  }
  .pitstop-filter input {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip: rect(0 0 0 0);
  }
  .pitstop-filter label {
    display: inline-flex;
    align-items: center;
    margin: 0 8px 10px 0;
    padding: 8px 12px;
    border: 1px solid var(--divider);
    color: var(--text-2);
    font-size: 13px;
    cursor: pointer;
  }
  .pitstop-filter input:focus-visible + label {
    outline: 2px solid var(--copper);
    outline-offset: 3px;
  }
  .pitstop-filter input:checked + label {
    background: var(--copper);
    border-color: var(--copper);
    color: var(--bg);
    font-weight: 700;
  }
  .pitstop-feed {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 18px;
    margin-top: 18px;
  }
  .pitstop-item h3 { font-size: 18px; line-height: 1.35; }
  .item-meta {
    display: flex;
    flex-wrap: wrap;
    gap: 8px 16px;
    margin: 10px 0 0;
    font-family: var(--font-mono);
    font-size: 12px;
    color: var(--titanium);
  }
  .takeaway-label {
    margin: 16px 0 0;
    font-family: var(--font-mono);
    font-size: 11px;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: var(--copper);
  }
  .source-link {
    display: inline-block;
    margin-top: 16px;
    color: var(--copper);
    text-decoration: underline;
    text-underline-offset: 3px;
    font-weight: 700;
  }
  #cat-wire:checked ~ .pitstop-feed .pitstop-item:not([data-category="wire"]),
  #cat-flexures:checked ~ .pitstop-feed .pitstop-item:not([data-category="flexures"]),
  #cat-photonics:checked ~ .pitstop-feed .pitstop-item:not([data-category="photonics"]),
  #cat-quantum:checked ~ .pitstop-feed .pitstop-item:not([data-category="quantum"]),
  .pitstop-filter:has(#cat-wire:checked) .archive-edition .pitstop-item:not([data-category="wire"]),
  .pitstop-filter:has(#cat-flexures:checked) .archive-edition .pitstop-item:not([data-category="flexures"]),
  .pitstop-filter:has(#cat-photonics:checked) .archive-edition .pitstop-item:not([data-category="photonics"]),
  .pitstop-filter:has(#cat-quantum:checked) .archive-edition .pitstop-item:not([data-category="quantum"]) {
    display: none;
  }
  .archive-nav { margin: 16px 0 0; }
  .archive-edition { margin-top: 28px; }
  .archive-edition h2 { font-size: 22px; margin: 0 0 8px; }
  .pitstop-filter:has(#cat-wire:checked) .archive-edition:not(:has(.pitstop-item[data-category="wire"])),
  .pitstop-filter:has(#cat-flexures:checked) .archive-edition:not(:has(.pitstop-item[data-category="flexures"])),
  .pitstop-filter:has(#cat-photonics:checked) .archive-edition:not(:has(.pitstop-item[data-category="photonics"])),
  .pitstop-filter:has(#cat-quantum:checked) .archive-edition:not(:has(.pitstop-item[data-category="quantum"])) {
    display: none;
  }
  .guide-list { display: grid; gap: 18px; margin-top: 28px; }
  .guide {
    padding: 26px;
    background: var(--bg);
    border: 1px solid var(--divider);
  }
  .guide p { color: var(--text-2); line-height: 1.7; }
  .tool-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 18px;
    margin-top: 28px;
  }
  .tool-card label, .tool-card h4 {
    display: block;
    margin-top: 16px;
    font-size: 14px;
    color: var(--text);
  }
  .tool-card h4 { margin-bottom: 0; }
  .tool-card select, .tool-card input {
    display: block;
    width: 100%;
    margin-top: 8px;
    padding: 10px 12px;
    border: 1px solid var(--divider);
    background: var(--bg);
    color: var(--text);
    font: inherit;
  }
  .converter-row, .dim-row {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 12px;
  }
  .dim-row { grid-template-columns: repeat(3, 1fr); }
  .tool-results {
    display: grid;
    gap: 10px;
    margin: 18px 0 0;
  }
  .tool-results div {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    gap: 12px;
    padding-bottom: 8px;
    border-bottom: 1px solid var(--divider);
  }
  .tool-results dt { color: var(--text-2); min-width: 0; }
  .tool-results dd {
    margin: 0;
    font-family: var(--font-mono);
    color: var(--copper);
    text-align: right;
    white-space: nowrap;
  }
  .muted-note, .disclaimer {
    font-size: 13px;
    line-height: 1.6;
    color: var(--text-2);
  }
  .disclaimer {
    margin-top: 16px;
    padding-top: 12px;
    border-top: 1px solid var(--divider);
    color: var(--titanium);
  }
  @media (max-width: 900px) {
    .header-inner { flex-wrap: wrap; padding: 16px 0; }
    .nav { order: 3; width: 100%; flex-wrap: wrap; gap: 8px 16px; }
    .nav a { padding: 8px 0; white-space: normal; }
    section { padding: 58px 0; scroll-margin-top: 168px; }
    .hero { padding: 72px 0; }
    .cards, .cards.five, .support, .steps, .why-grid, .checklist,
    .pitstop-feed, .tool-grid, .converter-row, .dim-row { grid-template-columns: 1fr; }
    .cards.five .card:nth-child(-n+3),
    .cards.five .card:nth-child(n+4) { grid-column: auto; }
    .pitstop-teaser-inner { flex-direction: column; align-items: flex-start; }
    .footer-inner { flex-direction: column; }
  }
`;

function localePath(locale, page) {
  if (page === "archive") return locale === "fr" ? "/fr/revue/archive/" : "/en/brief/archive/";
  if (page === "pitstop") return locale === "fr" ? "/fr/revue/" : "/en/brief/";
  return "/" + locale + "/";
}

export default function App({ lang, page = "home" }) {
  const t = content[lang];
  const email = "info@edm-tech.ca";
  const onPitstop = page === "pitstop" || page === "archive";
  const nav = onPitstop ? t.navPitstop : t.navHome;
  const homeHref = onPitstop ? "/" + lang + "/" : "#home";
  const pitstopHref = lang === "fr" ? "/fr/revue/" : "/en/brief/";

  return (
    <div className="site">
      <style dangerouslySetInnerHTML={{ __html: styles }} />
      <a className="skip" href="#main">{t.skip}</a>

      <header className="header">
        <div className="container header-inner">
          <a className="brand" href={homeHref}>
            <strong>EDM-TECH</strong>
            <small>{t.brand}</small>
          </a>

          <nav className="nav" aria-label={lang === "fr" ? "Principale" : "Primary"}>
            {nav.map(([label, href]) => (
              <a
                key={href}
                href={href}
                aria-current={onPitstop && href === pitstopHref ? "page" : undefined}
              >
                {label}
              </a>
            ))}
          </nav>

          <nav className="language" aria-label={t.language}>
            {["fr", "en"].map((locale) => (
              <a
                key={locale}
                className={lang === locale ? "active" : undefined}
                href={localePath(locale, page)}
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

      {onPitstop ? <Pitstop lang={lang} page={page} /> : (
      <main id="main">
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
                alt={t.heroAlt}
              />
              <div className="hero-caption">{t.heroCaption}</div>
            </div>
          </div>
        </section>

        <aside className="pitstop-teaser" id="pitstop-teaser">
          <div className="container pitstop-teaser-inner">
            <div>
              <p className="section-kicker">{t.pitstopTeaserKicker}</p>
              <h2>{t.pitstopTeaserTitle}</h2>
              <p>{t.pitstopTeaserText}</p>
            </div>
            <a className="button primary" href={pitstopHref}>{t.pitstopTeaserCta}</a>
          </div>
        </aside>

        <section id="expertise">
          <div className="container">
            <p className="section-kicker">{lang === "fr" ? "01  /  Capacités" : "01  /  Capabilities"}</p>
            <h2>{t.expertise}</h2>
            <p className="lead">{t.expertiseIntro}</p>
            <div className="cards flagship">
              {t.services.map((service) => (
                <article className="card" key={service.machine}>
                  <div className="accent" />
                  <div className="kicker">{service.kicker}</div>
                  <h3>{service.name}</h3>
                  <span className="machine">{service.machine}</span>
                  {service.detail ? <span className="detail">{service.detail}</span> : null}
                  {service.image ? (
                    <picture>
                      <source
                        type="image/webp"
                        srcSet={"/images/" + service.image + "-600.webp 600w, /images/" + service.image + "-1200.webp 1200w"}
                        sizes="(max-width: 900px) 92vw, 30vw"
                      />
                      <img
                        className="machine-photo"
                        src={"/images/" + service.image + "-1200.jpg"}
                        srcSet={"/images/" + service.image + "-600.jpg 600w, /images/" + service.image + "-1200.jpg 1200w"}
                        sizes="(max-width: 900px) 92vw, 30vw"
                        width="1200"
                        height="900"
                        loading="lazy"
                        alt={service.imageAlt}
                      />
                    </picture>
                  ) : null}
                  <p>{service.description}</p>
                </article>
              ))}
            </div>
            <div className="support" id="supporting">
              <div className="support-intro">
                <h3>{t.supporting}</h3>
                <p className="lead">{t.supportingIntro}</p>
              </div>
              {t.supportingItems.map((item) => (
                <article key={item.name}>
                  <h3>{item.name}</h3>
                  <p>{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="muted" id="applications">
          <div className="container" id="showcase">
            <p className="section-kicker">{lang === "fr" ? "02  /  Applications" : "02  /  Applications"}</p>
            <h2>{t.applications}</h2>
            <p className="lead">{t.applicationsIntro}</p>
            <div className="cards five">
              {t.examples.map(([title, description]) => (
                <article className="card" key={title}>
                  <div className="accent" />
                  <h3>{title}</h3>
                  <p>{description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="approach">
          <div className="container">
            <p className="section-kicker">{lang === "fr" ? "03  /  Approche" : "03  /  Approach"}</p>
            <h2>{t.approach}</h2>
            <p className="lead">{t.approachIntro}</p>
            <ol className="steps">
              {t.steps.map(([num, label]) => (
                <li key={num}>
                  <span className="num">{num}</span>
                  <strong>{label}</strong>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="muted" id="why">
          <div className="container">
            <p className="section-kicker">{lang === "fr" ? "04  /  Pourquoi" : "04  /  Why"}</p>
            <h2>{t.why}</h2>
            <p className="lead">{t.whyIntro}</p>
            <div className="why-grid">
              {t.reasons.map(([title, description]) => (
                <article key={title}>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="contact" id="contact">
          <div className="container">
            <p className="section-kicker">{lang === "fr" ? "05  /  Contact" : "05  /  Contact"}</p>
            <h2>{t.contactTitle}</h2>
            <p className="lead">{t.contactText}</p>
            <h3>{t.checklistTitle}</h3>
            <ul className="checklist">
              {t.checklist.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className="email-line">
              <a href={`mailto:${email}`}>{email}</a>
            </p>
            <div className="contact-actions">
              <a className="button primary" href={`mailto:${email}?subject=${encodeURIComponent(t.subject)}`}>
                {t.emailButton}
              </a>
              <button
                className="button secondary copy-email"
                type="button"
                data-copy-email={email}
                data-copied={t.copied}
                data-copy-failed={t.copyFailed}
              >
                {t.copyButton}
              </button>
            </div>
            <p className="copy-status" id="copy-status" role="status" aria-live="polite"></p>
          </div>
        </section>
      </main>
      )}

      <footer>
        <div className="container footer-inner">
          <span>© {new Date().getFullYear()} EDM-TECH</span>
          <span>{t.footer}</span>
          <nav className="footer-social" aria-label={t.socialNav}>
            <a
              href={socialLinks.instagram}
              target="_blank"
              rel="noopener"
              aria-label={t.instagramLabel}
            >
              <InstagramIcon />
            </a>
            <a
              href={socialLinks.facebook}
              target="_blank"
              rel="noopener"
              aria-label={t.facebookLabel}
            >
              <FacebookIcon />
            </a>
          </nav>
          <a href="mailto:info@edm-tech.ca">info@edm-tech.ca</a>
        </div>
      </footer>
    </div>
  );
}
