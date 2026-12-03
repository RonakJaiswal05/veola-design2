/**
 * Veola site data: the one place real values drop in.
 *
 * Rule: never invent a figure. Any value Indorama has not supplied is `null`,
 * and the UI renders `null` as a neutral "To be confirmed by Indorama" placeholder.
 * Sources: CLAUDE.md, content/site-content.md, Veola Website + Brand Guidelines.
 */

export type TBC = null;
export type Maybe<T> = T | TBC;

export type ImageRef = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export const site = {
  name: "Veola",
  titleSuffix: "Veola by Indorama",
  homeTitle: "Veola | Combed Compact Cotton Yarn by Indorama",
  homeDescription:
    "Veola is Indorama’s combed compact cotton yarn: contamination-controlled, traceable cotton for high-end knitted and woven fabrics. Spun in Indonesia, Uzbekistan and Turkey.",
  conceptLabel: "Concept B: draft for review",
  legalLine: "© 2026 Indorama. Veola is an Indorama product.",
  indoramaUrl: "https://www.indorama.com",
  /** Response time promised after an enquiry. Copy draft says "2 working days", Indorama to confirm. */
  responseTime: null as Maybe<string>,
  /** Turn on once Indorama confirms the sales inboxes and enquiries are emailed. */
  emailDelivery: false,
  primaryCta: "Send an enquiry",
  secondaryCta: "Explore the yarns",
};

/**
 * Real Indorama photography.
 * - Indonesia unit (PT Indo-Rama Synthetics, Purwakarta): the edited mill set and the drone set.
 * - Uzbekistan unit (Indorama Kokand Textile): stills from IKT’s own film, including its
 *   cotton-harvest footage, which this site uses for the Field chapter.
 * - Turkey unit: no photographs supplied yet.
 * Alt text describes what is in the picture, nothing more.
 */
const img = (src: string, width: number, height: number, alt: string): ImageRef => ({
  src: `/images/${src}`,
  width,
  height,
  alt,
});

export const photos = {
  /* field (stills from the Indorama Kokand Textile film) */
  fieldHarvest: img("hero-poster.jpg", 1920, 1080, "A cotton picker moving through a field of open cotton bolls"),
  fieldCotton: img("field-cotton.jpg", 1920, 880, "Open cotton bolls across a field at harvest time"),
  fieldAerial: img("field-aerial.jpg", 1920, 1080, "A cotton field seen from above, a picker working along the rows"),
  fieldBale: img("field-bale.jpg", 1920, 1080, "A round bale of harvested cotton rolling out of a cotton picker"),
  fieldBalesDusk: img("field-bales-dusk.jpg", 1920, 880, "Rows of wrapped round cotton bales stored in the open at dusk"),

  /* Uzbekistan unit, Kokand (stills from the Indorama Kokand Textile film) */
  uzAerial: img("uz-aerial.jpg", 1920, 1080, "The Indorama Kokand Textile mill seen from the air"),
  uzEntrance: img("uz-entrance.jpg", 1920, 1080, "The Indorama sign and flags at the entrance of the Kokand mill"),
  uzBaleOpener: img("uz-bale-opener.jpg", 1920, 1080, "Opened cotton bales laid out in front of a bale-opening machine"),
  uzSliver: img("uz-sliver.jpg", 1920, 1080, "Close-up of soft white cotton sliver"),
  uzSpinning: img("uz-spinning.jpg", 1920, 1080, "A long aisle between ring spinning frames, an operator walking along it"),
  uzBobbins: img("uz-bobbins.jpg", 1920, 1080, "Rows of bobbins hanging above the spinning frames"),
  uzCones: img("uz-cones.jpg", 1920, 1080, "Cones of finished cotton yarn"),
  uzLab: img("uz-lab.jpg", 1920, 1080, "A technician at a yarn testing instrument in a laboratory"),

  /* Indonesia unit, Purwakarta (edited mill set and drone set) */
  aerialPlant: img("aerial-plant.jpg", 2560, 1707, "The Indo-Rama Synthetics spun yarns plant seen from the air"),
  aerialSign: img("aerial-sign.jpg", 2000, 1333, "Sign reading PT Indo-Rama Synthetics, Spun Yarns Division, on a mill building"),
  aerialWide: img("aerial-wide.jpg", 2400, 1600, "Mill buildings among green fields, seen from the air"),
  gate: img("gate.jpg", 2000, 1335, "The Indorama entrance gate, with a reflecting pool in front"),
  headOffice: img("head-office.jpg", 2000, 1335, "An office building with the Indorama name, flags and a landscaped forecourt"),
  millAisle: img("mill-aisle.jpg", 2560, 1709, "A long aisle between ring spinning frames under bright factory lighting"),
  carding: img("carding.jpg", 2000, 1335, "A row of carding machines with sliver cans in front"),
  combing: img("combing.jpg", 2000, 1335, "A row of combing machines with laps of cotton on top"),
  drawframe: img("drawframe.jpg", 2000, 1335, "A drawframe feeding cotton sliver into orange cans"),
  sliverCans: img("sliver-cans.jpg", 2000, 1335, "Coils of cotton sliver in cans between rows of machines"),
  sliverClose: img("sliver-close.jpg", 2000, 1335, "Close-up of cotton sliver coiled in cans"),
  draftingArms: img("drafting-arms.jpg", 2000, 1335, "Drafting arms along a ring spinning frame"),
  ringFrames: img("ring-frames.jpg", 2400, 1602, "Ring spinning frames with full bobbins along the top"),
  ringFramesRow: img("ring-frames-row.jpg", 2400, 1602, "A ring spinning frame seen along its length"),
  ringFramesFront: img("ring-frames-front.jpg", 2000, 1335, "Full bobbins across the front of a ring spinning frame"),
  spindlesClose: img("spindles-close.jpg", 2000, 1335, "Close-up of yarn running down to the spindles of a ring frame"),
  winders: img("winders.jpg", 2000, 1335, "A row of automatic winding machines"),
  windingLine: img("winding-line.jpg", 2000, 1335, "Cones of yarn collected at the end of a winding line"),
  conesStack: img("cones-stack.jpg", 2400, 1602, "Cones of white cotton yarn standing close together"),
  conesRows: img("cones-rows.jpg", 1600, 2397, "Rows of cotton yarn cones seen from above"),
  labTester: img("lab-tester.jpg", 2000, 1335, "A yarn testing instrument and its computer in a laboratory"),
  labTensile: img("lab-tensile.jpg", 1400, 2097, "A yarn strength testing instrument in a laboratory"),
} satisfies Record<string, ImageRef>;

/** Muted hero loop (field to mill, cut from the Indorama Kokand Textile film), with a portrait cut for phones. */
export const heroVideo: Maybe<string> = "/media/hero.mp4";
export const heroVideoPortrait: Maybe<string> = "/media/hero-portrait.mp4";
/** The hero still: the loop’s first frame, shown before the loop starts and to visitors who ask for reduced motion. */
export const heroPoster = photos.fieldHarvest;

export const nav = [
  {
    label: "Yarns",
    href: "/yarns",
    children: [
      { label: "All yarns", href: "/yarns" },
      { label: "Knitting yarns", href: "/yarns?use=knitting" },
      { label: "Weaving yarns", href: "/yarns?use=weaving" },
    ],
  },
  { label: "Why Veola", href: "/why-veola" },
  {
    label: "Manufacturing",
    href: "/manufacturing",
    children: [
      { label: "All units", href: "/manufacturing" },
      { label: "Turkey: Çorlu", href: "/manufacturing/turkey" },
      { label: "Uzbekistan: Kokand", href: "/manufacturing/uzbekistan" },
      { label: "Indonesia: Purwakarta", href: "/manufacturing/indonesia" },
    ],
  },
  { label: "Quality & Traceability", href: "/quality-traceability" },
  { label: "Sustainability", href: "/sustainability" },
  { label: "About", href: "/about" },
] as const;

export const processStages = [
  {
    n: 1,
    name: "Bale",
    text: "Cotton of documented origin",
    controls: "Raw cotton origin is documented for the lot.",
  },
  {
    n: 2,
    name: "Blowroom",
    text: "Optical and ultrasonic contamination removal",
    controls:
      "Coloured contamination is detected optically and colourless contamination ultrasonically, before carding.",
  },
  {
    n: 3,
    name: "Carding",
    text: "Fibres opened and parallelised",
    controls: "Tufts are opened into single fibres and laid parallel.",
  },
  {
    n: 4,
    name: "Combing",
    text: "Short fibres removed",
    controls: "Short fibres are combed out, leaving the longer fibres.",
  },
  {
    n: 5,
    name: "Compact spinning",
    text: "Fibres bound tight; less hairiness",
    controls: "Fibres are condensed before twist, so they are bound into the core.",
  },
  {
    n: 6,
    name: "Winding",
    text: "Cleared, conditioned, on cone",
    controls: "Yarn is cleared, conditioned and wound on cone.",
  },
] as const;

/** One photograph per production stage (home Mill chapter). */
export const stagePhotos: Record<number, ImageRef> = {
  1: photos.uzBaleOpener,
  2: photos.uzBaleOpener,
  3: photos.carding,
  4: photos.combing,
  5: photos.draftingArms,
  6: photos.winders,
};

export const fabrics = {
  knitting: {
    label: "Knitting yarns, waxed",
    items: ["Single jersey", "Rib", "Interlock"],
    href: "/yarns?use=knitting",
    linkLabel: "See knitting yarns",
  },
  weaving: {
    label: "Weaving yarns, unwaxed",
    items: ["Poplin", "Chambray", "Oxford"],
    href: "/yarns?use=weaving",
    linkLabel: "See weaving yarns",
  },
} as const;

/** Concept B: the home page is told as one fibre's journey. */
export const chapters = [
  { n: 1, id: "field", name: "Field" },
  { n: 2, id: "mill", name: "Mill" },
  { n: 3, id: "yarn", name: "Yarn" },
  { n: 4, id: "fabric", name: "Fabric" },
] as const;

export type SwatchKind = "single-jersey" | "rib" | "interlock" | "poplin" | "chambray" | "oxford";

/** Fabrics buyers make with Veola, drawn as CSS swatches (Concept B). */
export const swatches: { kind: SwatchKind; name: string; endUse: "knitting" | "weaving"; yarn: string }[] = [
  { kind: "single-jersey", name: "Single jersey", endUse: "knitting", yarn: "combed-compact-knitting" },
  { kind: "rib", name: "Rib", endUse: "knitting", yarn: "combed-compact-knitting" },
  { kind: "interlock", name: "Interlock", endUse: "knitting", yarn: "combed-compact-knitting" },
  { kind: "poplin", name: "Poplin", endUse: "weaving", yarn: "combed-compact-weaving" },
  { kind: "chambray", name: "Chambray", endUse: "weaving", yarn: "combed-compact-weaving" },
  { kind: "oxford", name: "Oxford", endUse: "weaving", yarn: "combed-compact-weaving" },
];

export type UnitSlug = "turkey" | "uzbekistan" | "indonesia";

export type Unit = {
  slug: UnitSlug;
  country: string;
  city: string;
  cityShort: string;
  entity: string;
  /** degrees east, used only to place units west to east */
  longitude: number;
  /** null until Indorama supplies photographs of this unit. */
  photo: Maybe<ImageRef>;
  gallery: ImageRef[];
  /** Where the unit’s photographs come from. */
  photoSource: Maybe<string>;
  facts: {
    established: Maybe<string>;
    spindles: Maybe<string>;
    capacity: Maybe<string>;
    products: Maybe<string>;
  };
  /** Dated facts already published by Indorama. */
  milestones: { year: string; text: string }[];
  /** Process steps confirmed at this unit. null = not yet confirmed. */
  processes: Maybe<string[]>;
  /** Approved 2–3 paragraph unit description. */
  description: Maybe<string[]>;
  /** Draft content from the old veola.co, shown only as "to be reconfirmed". */
  draftFromOldSite?: { heading: string; items: string[] };
  certificates: Maybe<{ name: string; validUntil: string; href: string }[]>;
  address: { lines: string[]; full: Maybe<string> };
  salesContact: Maybe<{ name: string; email: string; phone?: string }>;
  mapQuery: string;
};

export const units: Unit[] = [
  {
    slug: "turkey",
    country: "Turkey",
    city: "Çorlu, Tekirdağ",
    cityShort: "Çorlu",
    entity: "Indorama İplik",
    longitude: 27.8,
    photo: null,
    gallery: [],
    photoSource: null,
    facts: { established: null, spindles: null, capacity: null, products: null },
    milestones: [],
    processes: null,
    description: null,
    certificates: null,
    address: { lines: ["Indorama İplik", "Çorlu, Tekirdağ, Turkey"], full: null },
    salesContact: null,
    mapQuery: "Çorlu, Tekirdağ, Turkey",
  },
  {
    slug: "uzbekistan",
    country: "Uzbekistan",
    city: "Kokand, Fergana Valley",
    cityShort: "Kokand",
    entity: "Indorama Kokand Textile",
    longitude: 70.9,
    photo: photos.uzAerial,
    gallery: [
      photos.uzSpinning,
      photos.uzBaleOpener,
      photos.uzCones,
      photos.uzEntrance,
      photos.uzSliver,
      photos.uzBobbins,
      photos.uzLab,
    ],
    photoSource: "Stills from Indorama Kokand Textile’s film.",
    facts: { established: null, spindles: null, capacity: null, products: "Cotton yarn" },
    milestones: [],
    processes: null,
    description: null,
    certificates: null,
    address: {
      lines: ["Indorama Kokand Textile", "Kokand, Fergana Valley, Uzbekistan"],
      full: null,
    },
    salesContact: null,
    mapQuery: "Kokand, Uzbekistan",
  },
  {
    slug: "indonesia",
    country: "Indonesia",
    city: "Purwakarta, West Java",
    cityShort: "Purwakarta",
    entity: "PT Indo-Rama Synthetics Tbk",
    longitude: 107.4,
    photo: photos.aerialPlant,
    gallery: [
      photos.millAisle,
      photos.drawframe,
      photos.conesStack,
      photos.aerialSign,
      photos.carding,
      photos.combing,
      photos.draftingArms,
      photos.ringFrames,
      photos.winders,
      photos.labTester,
      photos.gate,
    ],
    photoSource: "Photographs from the Indonesia unit.",
    facts: {
      established: null,
      spindles: null,
      capacity: null,
      products: "Veola combed compact cotton yarn",
    },
    milestones: [
      { year: "2008", text: "First Veola compact cotton plant" },
      { year: "2016", text: "Second Veola plant" },
    ],
    processes: [
      "Blowroom and carding",
      "Combing",
      "Compact ring spinning",
      "Winding",
      "Conditioning",
    ],
    description: null,
    draftFromOldSite: {
      heading: "Machinery listed on the previous veola.co",
      items: [
        "Trützschler blowroom and carding",
        "Rieter combers and drawframes",
        "Loptex contamination clearers, optical and ultrasonic detection",
        "Toyoda speed frames",
        "Rieter K44 compact ring frames",
        "Murata winders",
        "Conditioning plant",
        "Cotton from America and Australia",
      ],
    },
    certificates: null,
    address: {
      lines: ["PT Indo-Rama Synthetics Tbk", "Purwakarta, West Java, Indonesia"],
      full: null,
    },
    salesContact: null,
    mapQuery: "Purwakarta, West Java, Indonesia",
  },
];

export const unitBySlug = (slug: string) => units.find((u) => u.slug === slug);

export type EndUse = "knitting" | "weaving";

export type Yarn = {
  slug: string;
  name: string;
  shortName: string;
  endUse: EndUse;
  finish: "Waxed" | "Unwaxed";
  line: string;
  benefitHeading: string;
  benefit: string;
  fabrics: readonly string[];
  /** Units confirmed to spin this yarn. Others are to be confirmed. */
  units: UnitSlug[];
  spec: {
    fibre: string;
    endUse: string;
    countRange: Maybe<string>;
    plyTwist: Maybe<string>;
    cottonOrigin: Maybe<string>;
    quality: Maybe<string>;
    packing: Maybe<string>;
  };
  downloads: {
    title: string;
    kind: "Spec sheet" | "Certificate";
    href: Maybe<string>;
    date: Maybe<string>;
    size: Maybe<string>;
  }[];
  photo: ImageRef;
  metaDescription: string;
};

export const yarns: Yarn[] = [
  {
    slug: "combed-compact-knitting",
    name: "Veola Combed Compact, for knitting",
    shortName: "Veola Combed Compact, knitting",
    endUse: "knitting",
    finish: "Waxed",
    line: "100% cotton, combed and compact ring-spun, waxed for circular knitting.",
    benefitHeading: "In knitting",
    benefit:
      "Fewer loose fibres mean less fly and fewer end breaks on the machine, and a cleaner, smoother fabric surface.",
    fabrics: fabrics.knitting.items,
    units: ["indonesia"],
    spec: {
      fibre: "100% cotton, combed, compact ring-spun",
      endUse: "Knitting (waxed)",
      countRange: null,
      plyTwist: null,
      cottonOrigin: null,
      quality: null,
      packing: null,
    },
    downloads: [
      { title: "Spec sheet", kind: "Spec sheet", href: null, date: null, size: null },
      { title: "Certificate", kind: "Certificate", href: null, date: null, size: null },
    ],
    photo: photos.windingLine,
    metaDescription:
      "Veola Combed Compact for knitting: 100% cotton, combed and compact ring-spun, waxed for circular knitting. Request a quote or sample.",
  },
  {
    slug: "combed-compact-weaving",
    name: "Veola Combed Compact, for weaving",
    shortName: "Veola Combed Compact, weaving",
    endUse: "weaving",
    finish: "Unwaxed",
    line: "100% cotton, combed and compact ring-spun, unwaxed for weaving.",
    benefitHeading: "In weaving",
    benefit:
      "Stronger, smoother yarn means fewer warp and weft breaks and a cleaner fabric for poplin, chambray and oxford.",
    fabrics: fabrics.weaving.items,
    units: ["indonesia"],
    spec: {
      fibre: "100% cotton, combed, compact ring-spun",
      endUse: "Weaving (unwaxed)",
      countRange: null,
      plyTwist: null,
      cottonOrigin: null,
      quality: null,
      packing: null,
    },
    downloads: [
      { title: "Spec sheet", kind: "Spec sheet", href: null, date: null, size: null },
      { title: "Certificate", kind: "Certificate", href: null, date: null, size: null },
    ],
    photo: photos.spindlesClose,
    metaDescription:
      "Veola Combed Compact for weaving: 100% cotton, combed and compact ring-spun, unwaxed for poplin, chambray and oxford. Request a quote or sample.",
  },
];

export const yarnBySlug = (slug: string) => yarns.find((y) => y.slug === slug);

export const benefits = [
  { heading: "In knitting", text: "Less fly and fewer end breaks; cleaner fabric surface." },
  { heading: "In weaving", text: "Fewer breaks on the loom; smoother, more even fabric." },
  { heading: "In wet processing", text: "A smoother surface takes dye and print more evenly." },
] as const;

/** Testing parameters named in the brief; values come from Indorama’s spec sheets. */
export const qualityParameters = [
  { name: "Count strength product", short: "CSP", value: null as Maybe<string> },
  { name: "Unevenness", short: "U%", value: null as Maybe<string> },
  { name: "Imperfections", short: "IPI", value: null as Maybe<string> },
  { name: "Hairiness", short: "Hairiness", value: null as Maybe<string> },
] as const;

/** Home certificate strip: marks to be supplied. */
export const certificateMarks: Maybe<{ name: string; href: string; validUntil: string }[]> = null;

export type Resource = {
  id: string;
  title: Maybe<string>;
  fallbackTitle: string;
  type: "Spec sheet" | "Certificate" | "Brochure";
  yarn: Maybe<string>;
  unit: UnitSlug | "all";
  issued: Maybe<string>;
  validUntil: Maybe<string>;
  size: Maybe<string>;
  href: Maybe<string>;
};

export const resources: Resource[] = [
  {
    id: "spec-knitting",
    title: "Veola Combed Compact, for knitting",
    fallbackTitle: "Spec sheet",
    type: "Spec sheet",
    yarn: "combed-compact-knitting",
    unit: "indonesia",
    issued: null,
    validUntil: null,
    size: null,
    href: null,
  },
  {
    id: "spec-weaving",
    title: "Veola Combed Compact, for weaving",
    fallbackTitle: "Spec sheet",
    type: "Spec sheet",
    yarn: "combed-compact-weaving",
    unit: "indonesia",
    issued: null,
    validUntil: null,
    size: null,
    href: null,
  },
  {
    id: "cert-indonesia",
    title: null,
    fallbackTitle: "Certificate held at the Indonesia unit",
    type: "Certificate",
    yarn: null,
    unit: "indonesia",
    issued: null,
    validUntil: null,
    size: null,
    href: null,
  },
  {
    id: "cert-uzbekistan",
    title: null,
    fallbackTitle: "Certificate held at the Uzbekistan unit",
    type: "Certificate",
    yarn: null,
    unit: "uzbekistan",
    issued: null,
    validUntil: null,
    size: null,
    href: null,
  },
  {
    id: "cert-turkey",
    title: null,
    fallbackTitle: "Certificate held at the Turkey unit",
    type: "Certificate",
    yarn: null,
    unit: "turkey",
    issued: null,
    validUntil: null,
    size: null,
    href: null,
  },
  {
    id: "brochure",
    title: null,
    fallbackTitle: "Veola brochure",
    type: "Brochure",
    yarn: null,
    unit: "all",
    issued: null,
    validUntil: null,
    size: null,
    href: null,
  },
];

export const regionalContacts = [
  { region: "Asia-Pacific", contact: null as Maybe<string> },
  { region: "Europe, Turkey and CIS", contact: null as Maybe<string> },
  { region: "Americas, Middle East and Africa", contact: null as Maybe<string> },
];

export const sustainabilityBlocks = [
  { heading: "Process and energy", evidence: null as Maybe<string> },
  { heading: "People and safety", evidence: null as Maybe<string> },
  { heading: "Certified programmes", evidence: null as Maybe<string> },
];

export const newsItems: Maybe<{ date: string; title: string; href: string }[]> = null;

export const enquiryTypes = ["Quote", "Sample", "Technical", "Other"] as const;

/**
 * Old veola.co URL → new route. Kept for the real launch on veola.co only.
 * DISABLED for the concept deployments (see next.config.ts).
 */
export const LEGACY_REDIRECTS_ENABLED = false;
export const legacyRedirects = [
  { source: "/en", destination: "/about" },
  { source: "/en/about.html", destination: "/about" },
  { source: "/en/evolution.html", destination: "/about" },
  { source: "/en/variation.html", destination: "/yarns" },
  { source: "/en/facilities.html", destination: "/manufacturing" },
  { source: "/en/prima.html", destination: "/manufacturing/indonesia" },
  { source: "/en/deliver.html", destination: "/why-veola" },
  { source: "/en/initiatives.html", destination: "/sustainability" },
  { source: "/en/contact.html", destination: "/enquire" },
  { source: "/en/map.html", destination: "/enquire" },
  { source: "/en/tnc.html", destination: "/terms" },
];

export const countries = [
  "Afghanistan", "Albania", "Algeria", "Andorra", "Angola", "Argentina", "Armenia", "Australia",
  "Austria", "Azerbaijan", "Bahrain", "Bangladesh", "Belarus", "Belgium", "Benin", "Bhutan",
  "Bolivia", "Bosnia and Herzegovina", "Botswana", "Brazil", "Brunei", "Bulgaria", "Burkina Faso",
  "Cambodia", "Cameroon", "Canada", "Chile", "China", "Colombia", "Costa Rica", "Côte d’Ivoire",
  "Croatia", "Cyprus", "Czechia", "Denmark", "Dominican Republic", "Ecuador", "Egypt",
  "El Salvador", "Estonia", "Ethiopia", "Finland", "France", "Georgia", "Germany", "Ghana",
  "Greece", "Guatemala", "Honduras", "Hong Kong", "Hungary", "Iceland", "India", "Indonesia",
  "Iran", "Iraq", "Ireland", "Israel", "Italy", "Japan", "Jordan", "Kazakhstan", "Kenya",
  "Kuwait", "Kyrgyzstan", "Laos", "Latvia", "Lebanon", "Lesotho", "Lithuania", "Luxembourg",
  "Madagascar", "Malaysia", "Mali", "Malta", "Mauritius", "Mexico", "Moldova", "Mongolia",
  "Montenegro", "Morocco", "Mozambique", "Myanmar", "Nepal", "Netherlands", "New Zealand",
  "Nicaragua", "Nigeria", "North Macedonia", "Norway", "Oman", "Pakistan", "Panama", "Paraguay",
  "Peru", "Philippines", "Poland", "Portugal", "Qatar", "Romania", "Russia", "Rwanda",
  "Saudi Arabia", "Senegal", "Serbia", "Singapore", "Slovakia", "Slovenia", "South Africa",
  "South Korea", "Spain", "Sri Lanka", "Sudan", "Sweden", "Switzerland", "Syria", "Taiwan",
  "Tajikistan", "Tanzania", "Thailand", "Tunisia", "Turkey", "Turkmenistan", "Uganda",
  "Ukraine", "United Arab Emirates", "United Kingdom", "United States", "Uruguay",
  "Uzbekistan", "Venezuela", "Vietnam", "Zambia", "Zimbabwe", "Other",
];

export const pageTitle = (topic: string) => `${topic} | ${site.titleSuffix}`;
