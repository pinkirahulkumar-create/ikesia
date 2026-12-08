export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export interface AssayCapabilityItem {
  id: string;
  name: string;
  category: "physicochemical" | "bioassays" | "biosimilarity-stability" | "fermentation";
  categoryLabel: string;
  techniqueCode: "LC-MS" | "CELL" | "BIOPHYS" | "CHROM" | "BIOPROC";
  instruments: string;
  moleculeTypes: string;
  applicationStage: string;
  deliverables: string;
  summary: string;
}

export interface ServiceItem {
  id: string;
  anchor: string;
  badge: string;
  title: string;
  shortDesc: string;
  description: string;
  highlights: string[];
  ctaLabel: string;
}

export interface DetailedServiceSection {
  anchor: string;
  badge: string;
  title: string;
  description: string;
  bullets: string[];
}

export interface FaqItem {
  number: string;
  question: string;
  answer: string;
}

export type ServiceDivisionKey =
  | "analytical-core"
  | "functional-bioassays"
  | "biosimilarity-stability"
  | "regulatory-support"
  | "fermentation-downstream";

export interface ServiceCatalogEntry {
  slug: string;
  indexLabel: string;
  division: ServiceDivisionKey;
  divisionLabel: string;
  badge: string;
  tagCode: string;
  techniqueCode: AssayCapabilityItem["techniqueCode"];
  techniqueLabel: string;
  title: string;
  shortDesc: string;
  description: string;
  instruments: string;
  modalities: readonly string[];
  deliverables: readonly string[];
  scopeGroups: readonly {
    heading: string;
    points: readonly string[];
  }[];
  relatedAssayIds: readonly string[];
  imageKey: "characterization" | "bioassays" | "lab";
}

export const SITE_CONFIG = {
  name: "Ikesia Biologics",
  legalName: "Ikesia Biologics Pvt. Ltd.",
  tagline: "Expert in Biotherapeutic Development",
  heroHeadline: "State-of-the-art biologics development services",
  description:
    "Ikesia Biologics is an integrated research and development organization in Bangalore providing biologics characterization, fermentation upscaling, downstream bioprocessing, and biosimilar & novel antibody development services.",
  email: "info@ikesiabiologics.com",
  phone: "+91 96112 40313",
  whatsappUrl: "https://wa.me/919611240313",
  contactEndpoint: `${BASE_PATH}/api/contact.php`,
  appointmentPath: "/appointment",
  mapEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3890.1145208325806!2d77.65864797507412!3d12.835875587467129!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMTLCsDUwJzA5LjIiTiA3N8KwMzknNDAuNCJF!5e0!3m2!1sen!2sin!4v1778172598201!5m2!1sen!2sin",
  headOffice: {
    name: "Ikesia Biologics — Electronic City Lab & Office",
    address:
      "Ground Floor, Plot No. 110-O/1, West Lane Number 10, Opposite Hotel Radha Regent, Electronic City, Phase-1, Bengaluru, Karnataka 560100, India",
    mapLabel: "Electronic City, Phase-1, Bengaluru",
  },
  locations: [
    {
      city: "Electronic City, Phase-1, Bengaluru",
      role: "Analytical & Biologics Characterization Lab",
      detail:
        "Plot No. 110-O/1, West Lane Number 10 — mass spectrometry, chromatographic, biophysical, and cell-based bioassay facility.",
    },
    {
      city: "Bangalore Bio-Innovation Centre (BBC)",
      role: "Biotech Start-Up & R&D Lab Space",
      detail:
        "Located in India's premier biotech hub for collaborative biosimilar, peptide, and novel antibody R&D programs.",
    },
    {
      city: "Fermentation & Downstream Suite",
      role: "Upscaling & Protein Purification",
      detail:
        "Integrated microbial/bioprocess fermentation upscaling and downstream purification supporting early discovery through commercial supply.",
    },
  ],
  qualityStandards: [
    {
      code: "ICH & Regulatory",
      title: "Method Development & Qualification",
      desc: "Robust analytical method development, qualification, and technical support for regulatory query responses.",
    },
    {
      code: "Side-by-Side",
      title: "Biosimilarity & Comparability",
      desc: "Comprehensive analytical and functional comparability between innovator and biosimilar candidates.",
    },
    {
      code: "Multi-Attribute",
      title: "LC-MS/MS & Biophysical Depth",
      desc: "High-throughput MAM, glycan profiling, HOS (CD, FTIR, DSC, NMR), and SEC-MALS / AUC characterization.",
    },
  ],
  leaders: [
    {
      name: "Dr. Sawraj Singh",
      role: "Founder, Ikesia Biologics",
      credentials: "Ph.D. in Pharmaceutical Biotechnology — NIPER, Mohali",
      experience: "Ex-Dr. Reddy's Laboratories (DRL), Jubilant & Biocon (10+ Years)",
      imageKey: "sawraj" as const,
      bio: "Expert in fermentation and protein purification. Before founding Ikesia Biologics to advance biological molecules and CRO services, he co-founded Iosynth Labs Pvt. Ltd. in 2016 specializing in small molecules.",
    },
    {
      name: "Rekha",
      role: "Executive Director & Co-Founder, Ikesia Biologics Pvt. Ltd.",
      credentials: "Graduate — IIT Delhi (IITD) & IIT Bombay (IITB)",
      experience: "Ex-Dr. Reddy's Laboratories & Biocon Biologics (10+ Years)",
      imageKey: "rekha" as const,
      bio: "Subject matter expert in antibody-based biotherapeutics product development and analytical characterization of small molecules, peptides, and proteins. Leads delivery of services and the product division at Ikesia.",
    },
  ],
} as const;

export const PORTFOLIO_CATEGORIES = [
  {
    slug: "physicochemical",
    badge: "Analytical Core",
    title: "Biologics Characterization",
    subtitle: "Physicochemical, structural & PTM profiling",
    description:
      "End-to-end characterization of large and small molecules—covering primary sequence, intact/subunit mass, LC-MS/MS PTMs (MAM), glycan profiling, higher-order structure, charge variants, and aggregation.",
  },
  {
    slug: "bioassays",
    badge: "Functional Assays",
    title: "Functional Bioassays",
    subtitle: "Cell-based, binding & immuno-oncology assays",
    description:
      "Tailored biochemical and cellular assays using human cell lines and primary cells for lead clone selection, lot release, potency, ADCC/CDC cytotoxicity, receptor signalling, and biosimilarity.",
  },
  {
    slug: "fermentation",
    badge: "Bioprocessing",
    title: "Fermentation & Downstream",
    subtitle: "Fermentation upscaling & protein purification",
    description:
      "Extensive experience in upstream fermentation upscaling and downstream purification workflows bridging early-stage discovery, biosimilars, and commercial supply.",
  },
] as const;

export const CAPABILITIES = [
  {
    title: "Physicochemical Characterization",
    href: "/services/physicochemical-characterization",
    description:
      "Peptide mapping (HPLC/UPLC & LC-MS), N/C-terminal sequencing, intact & subunit mass, MAM PTMs, CD, FTIR, DSC, NMR, cIEF, iCE, SEC-MALS, and AUC.",
  },
  {
    title: "Functional Characterization & Bioassays",
    href: "/services/functional-bioassays",
    description:
      "Target binding, affinity kinetics, immuno-oncology T-cell/checkpoint assays, ADCC/CDC cytotoxicity, apoptosis, and cAMP/receptor signalling assays.",
  },
  {
    title: "Fermentation Upscaling & Downstream",
    href: "/services/fermentation",
    description:
      "Scalable microbial and bioprocess fermentation upscaling paired with downstream purification for novel antibodies, biosimilars, and peptides.",
  },
  {
    title: "Biosimilarity & Regulatory Support",
    href: "/services/biosimilarity",
    description:
      "Reference standard qualification, forced degradation stability studies, impurity characterization, and technical support for regulatory query responses.",
  },
] as const;

export const SERVICES: ServiceItem[] = [
  {
    id: "characterization",
    anchor: "characterization",
    badge: "Analytical Excellence",
    title: "Physicochemical & Structural Characterization",
    shortDesc: "Identity, PTMs, HOS, charge purity & aggregation",
    description:
      "Comprehensive characterization across mAbs, bispecific mAbs, peptides, hormones, insulins, ADCs, fusion proteins, and glycoproteins using high-resolution mass spectrometry, chromatography, electrophoresis, and biophysics.",
    highlights: [
      "LC-MS/MS Peptide Mapping & MAM PTM Quantification",
      "Higher Order Structure: CD, FTIR, DSC, NMR & Disulphide Mapping",
      "Charge & Aggregation: cIEF, iCE, CE-SDS, SEC-MALS, AUC & DLS",
    ],
    ctaLabel: "Explore characterization capabilities",
  },
  {
    id: "functional",
    anchor: "functional",
    badge: "Cell & Biochemical",
    title: "Functional Characterization & Bioassays",
    shortDesc: "Binding, immuno-oncology, ADCC/CDC & signalling assays",
    description:
      "Custom cell-based and biochemical bioassays designed for lead clone identification, process development, lot release, stability testing, and biosimilarity comparability using human cell lines and primary cells.",
    highlights: [
      "Target Binding, Dual Cell Binding & Affinity Kinetics",
      "Immuno-Oncology: T-Cell Activation, Checkpoint & Cytokine Release",
      "ADCC, CDC, Phagocytosis, Apoptosis & cAMP Signalling Assays",
    ],
    ctaLabel: "Explore bioassay capabilities",
  },
  {
    id: "biosimilarity",
    anchor: "biosimilarity",
    badge: "Process & Regulatory",
    title: "Biosimilarity, Stability & Fermentation",
    shortDesc: "Comparability, reference standards, upscaling & regulatory support",
    description:
      "Side-by-side innovator vs. biosimilar analytical and functional assessments, reference standard qualification, forced degradation stability, impurity profiling, fermentation upscaling, and regulatory query responses.",
    highlights: [
      "Reference Standard & Biosimilarity Assessment",
      "Real-Time, Accelerated, Photostability & Forced Degradation",
      "Fermentation Upscaling, Downstream & Regulatory Query Support",
    ],
    ctaLabel: "Explore biosimilarity & bioprocess services",
  },
];

export const DETAILED_SERVICES: DetailedServiceSection[] = [
  {
    anchor: "method-qualification",
    badge: "Analytical Lifecycle",
    title: "Method Development & Qualification",
    description:
      "Custom chromatographic, mass spectrometric, biophysical, and cellular assay development and phase-appropriate qualification aligned to your therapeutic molecule.",
    bullets: [
      "HPLC/UPLC, LC-MS, CE-SDS, cIEF & SEC-MALS method setup",
      "Potency and binding bioassay optimization for lot release",
      "Qualification protocols supporting clinical & commercial transfer",
    ],
  },
  {
    anchor: "stability",
    badge: "Developability",
    title: "Stability Testing & Forced Degradation",
    description:
      "Technical support for product developability assessment including real-time, accelerated, and stress stability, photostability, and comparative forced degradation studies to map molecular degradation pathways.",
    bullets: [
      "Real-time, accelerated & thermal/chemical stress stability",
      "Photostability & comparative forced degradation pathways",
      "Stability-indicating purity, potency & PTM tracking",
    ],
  },
  {
    anchor: "impurities",
    badge: "Product Variants",
    title: "Impurity Characterization",
    description:
      "In-depth technical support for size variant and charge variant characterization employing orthogonal chromatographic, mass spectrometry, and biophysical techniques.",
    bullets: [
      "Size variants: aggregates, fragments & clipped species (SEC, AUC, CE-SDS)",
      "Charge variants: acidic & basic peaks (iCE, cIEF, IEX + LC-MS)",
      "Structural elucidation of process & product-related impurities",
    ],
  },
  {
    anchor: "reference-standard",
    badge: "Comparability Baseline",
    title: "Reference Standard Characterization & Qualification",
    description:
      "Comprehensive characterization and qualification of both innovator and biosimilar reference standards for purity, potency, identity, and stability.",
    bullets: [
      "Primary structure, MAM peptide mapping, glycoforms & extinction coefficient",
      "Biophysical HOS: DSC, FTIR, CD, AUC, DLS, SEC-MALS & fluorescence",
      "cIEF charge profile plus pH, colour, clarity, osmolality & particulates",
    ],
  },
  {
    anchor: "regulatory",
    badge: "Agency Readiness",
    title: "Technical Support for Regulatory Query Response",
    description:
      "Targeted analytical comparability, PTM/impurity elucidation, and bioassay data packages supporting regulatory submissions and authority query responses.",
    bullets: [
      "Side-by-side biosimilarity & comparability data dossiers",
      "Orthogonal confirmation addressing agency CMC & analytical queries",
      "Fast-turnaround characterization reports from experienced biopharma leads",
    ],
  },
  {
    anchor: "fermentation",
    badge: "Upstream & Downstream",
    title: "Fermentation Upscaling & Downstream Purification",
    description:
      "Hands-on bioprocess expertise in fermentation upscaling and downstream protein purification bridging early discovery through commercial supply.",
    bullets: [
      "Process upscaling for recombinant proteins, peptides & biosimilars",
      "Downstream capture, polishing & purification optimization",
      "In-process analytical monitoring and yield/purity verification",
    ],
  },
];

export const MOLECULE_CLASSES = [
  "mAb",
  "Bispecific mAbs",
  "Peptides",
  "Hormones",
  "Insulins",
  "ADC",
  "Fusion Protein",
  "Glycoprotein",
] as const;

export const WHY_IKESIA = [
  {
    title: "High Quality Services",
    description:
      "Cutting-edge mass spectrometry, biophysical, and cellular instrumentation delivering reliable, reproducible analytical data.",
  },
  {
    title: "Fast Working Process",
    description:
      "Agile, high-throughput analytical and bioprocess execution built to accelerate biotherapeutic development timelines.",
  },
  {
    title: "Regulatory Support",
    description:
      "Method qualification, reference standard dossiers, forced degradation, and direct technical support for regulatory query responses.",
  },
  {
    title: "Scientific Excellence",
    description:
      "Deep domain mastery across biosimilars, novel antibodies, peptides, insulins, ADCs, fusion proteins, and small/large molecules.",
  },
  {
    title: "Led By Passionate Experts",
    description:
      "Founded and led by NIPER, IITD & IITB alumni with decades of leadership across Dr. Reddy's, Jubilant, and Biocon Biologics.",
  },
] as const;

export const ASSAY_CAPABILITIES: AssayCapabilityItem[] = [
  {
    id: "identity-ptm-lcms",
    name: "Identity & Post-Translational Modifications (MAM)",
    category: "physicochemical",
    categoryLabel: "Biologics Characterization",
    techniqueCode: "LC-MS",
    instruments: "HPLC/UPLC, LC-MS, LC-MS/MS Multi-Attribute Monitoring (MAM)",
    moleculeTypes: "mAb, Bispecific mAbs, Peptides, Insulins, ADC, Fusion Protein, Glycoprotein",
    applicationStage:
      "Primary sequence, intact/subunit mass, oxidation, deamidation, glycation, pyro-Glu, lysine & sequence variants",
    deliverables: "N & C terminal sequencing, reduced peptide mapping, glycoform profiles",
    summary:
      "High-resolution LC-MS/MS identity verification and site-specific PTM quantification for innovator and biosimilar molecules.",
  },
  {
    id: "hos-biophysical",
    name: "Secondary & Higher Order Structure (HOS) Profiling",
    category: "physicochemical",
    categoryLabel: "Biologics Characterization",
    techniqueCode: "BIOPHYS",
    instruments: "Circular Dichroism (CD), FTIR, DSC, Fluorescence Spectroscopy, NMR, UPLC-FLD",
    moleculeTypes: "mAb, Bispecific mAbs, Hormones, Fusion Protein, Glycoprotein",
    applicationStage:
      "Secondary structure, disulphide bond mapping, thermal unfolding & glycan structural confirmation",
    deliverables: "HOS comparability matrix & glycan identification/quantification report",
    summary:
      "Orthogonal spectroscopic and calorimetric assessment confirming conformational folding and disulphide integrity.",
  },
  {
    id: "charge-purity-aggregation",
    name: "Charge Variants, Purity & Aggregation Analysis",
    category: "physicochemical",
    categoryLabel: "Biologics Characterization",
    techniqueCode: "CHROM",
    instruments: "cIEF, iCE, CE-SDS, SEC, IEX, HIC, AUC, SEC-HPLC UV-MALS, DLS",
    moleculeTypes: "mAb, ADC, Insulins, Peptides, Glycoprotein",
    applicationStage:
      "Isoelectric point, charge heterogeneity, size variants & sub-visible/soluble aggregates",
    deliverables: "Quantitative purity, charge & molar-mass distribution datasets",
    summary:
      "Comprehensive electrophoretic, chromatographic, and hydrodynamic particle sizing including AUC and SEC-MALS.",
  },
  {
    id: "binding-immuno-oncology",
    name: "Binding Kinetics & Immuno-Oncology Bioassays",
    category: "bioassays",
    categoryLabel: "Functional Bioassays",
    techniqueCode: "CELL",
    instruments: "Human Cell Lines & Primary Cells, Affinity Binding & Cellular Immunoassay Platforms",
    moleculeTypes: "mAb, Bispecific mAbs, Fusion Protein, ADC",
    applicationStage:
      "Target & dual-cell binding, antigen quantification, T-cell activation/proliferation, immune checkpoint, MLR & cytokine release",
    deliverables: "EC50 / affinity binding curves & immune modulation bioassay reports",
    summary:
      "Tailored target engagement and immuno-oncology potency assays supporting clone screening and mechanism-of-action studies.",
  },
  {
    id: "cytotoxicity-signalling",
    name: "Cell Viability, ADCC/CDC & Signalling Bioassays",
    category: "bioassays",
    categoryLabel: "Functional Bioassays",
    techniqueCode: "CELL",
    instruments: "Effector Cell ADCC/CDC, Apoptosis, Phagocytosis, Cell Cycle & Receptor/cAMP Panels",
    moleculeTypes: "mAb, Bispecific mAbs, Peptides, Hormones, Insulins, ADC",
    applicationStage:
      "Lead clone identification, process development, lot release & potency comparability",
    deliverables: "Validated cytotoxicity (ADCC/CDC) & receptor phosphorylation/cAMP potency data",
    summary:
      "Cell-based viability, effector-function cytotoxicity, and intracellular signalling assays tailored to therapeutic MOA.",
  },
  {
    id: "biosimilarity-rsc",
    name: "Biosimilarity & Reference Standard Qualification",
    category: "biosimilarity-stability",
    categoryLabel: "Biosimilarity & Stability",
    techniqueCode: "LC-MS",
    instruments: "MS, MAM, CD, FTIR, DSC, AUC, DLS, SEC-MALS, cIEF, Osmolality & Particulate",
    moleculeTypes: "Innovator & Biosimilar mAbs, Insulins, Hormones, Fusion Proteins",
    applicationStage:
      "Side-by-side innovator vs. biosimilar analytical and functional comparability & extinction coefficient determination",
    deliverables: "Reference standard qualification & comprehensive biosimilarity package",
    summary:
      "Full-spectrum head-to-head analytical and functional comparability supporting biosimilar development and regulatory filings.",
  },
  {
    id: "stability-impurity-reg",
    name: "Stability, Impurity Characterization & Regulatory Support",
    category: "biosimilarity-stability",
    categoryLabel: "Biosimilarity & Stability",
    techniqueCode: "CHROM",
    instruments: "Real-Time, Accelerated, Stress, Photostability Chambers + LC-MS & Chromatography",
    moleculeTypes: "mAb, Peptides, Hormones, Insulins, ADC, Small & Large Molecules",
    applicationStage:
      "Forced degradation pathways, size/charge impurity characterization, method qualification & regulatory query responses",
    deliverables: "Developability assessment, degradation pathway map & regulatory response dossiers",
    summary:
      "Comparative forced degradation, impurity identification, and technical support for regulatory agency queries.",
  },
  {
    id: "fermentation-downstream",
    name: "Fermentation Upscaling & Downstream Purification",
    category: "fermentation",
    categoryLabel: "Fermentation & Downstream",
    techniqueCode: "BIOPROC",
    instruments: "Bioreactor Upscaling & Protein Purification Downstream Suites",
    moleculeTypes: "Biosimilars, Novel Antibodies, Recombinant Proteins & Peptides",
    applicationStage:
      "Early drug discovery, fermentation process upscaling, downstream purification & commercial supply readiness",
    deliverables: "Scalable upstream fermentation parameters & purified protein process batches",
    summary:
      "Integrated microbial and biotherapeutic fermentation upscaling paired with downstream purification expertise.",
  },
];

export const FAQS: FaqItem[] = [
  {
    number: "01",
    question: "What does Ikesia Biologics specialize in?",
    answer:
      "Ikesia Biologics is an integrated R&D organization in Bengaluru providing biologics characterization, functional bioassays, fermentation upscaling, downstream purification, and biosimilarity assessment—alongside developing in-house biosimilars and novel antibodies.",
  },
  {
    number: "02",
    question: "Which molecule types do your analytical services cover?",
    answer:
      "We characterize both large and small molecules, including mAbs, bispecific mAbs, peptides, hormones, insulins, antibody-drug conjugates (ADCs), fusion proteins, and glycoproteins.",
  },
  {
    number: "03",
    question: "What physicochemical and biophysical technologies are available?",
    answer:
      "Our capabilities include HPLC/UPLC and LC-MS/MS peptide mapping (MAM), N & C-terminal sequencing, intact/subunit mass, glycan profiling (UPLC-FLD, LC-MS/MS), CD, FTIR, DSC, fluorescence spectroscopy, NMR, cIEF, iCE, CE-SDS, SEC/IEX/HIC, AUC, SEC-MALS, and DLS.",
  },
  {
    number: "04",
    question: "Do you offer cell-based bioassays and biosimilarity studies?",
    answer:
      "Yes. Our bioassay group conducts target binding, immuno-oncology (T-cell activation, checkpoint, cytokine release), ADCC/CDC cytotoxicity, apoptosis, and receptor/cAMP signalling assays using human cell lines and primary cells, supporting full innovator-vs-biosimilar comparability.",
  },
  {
    number: "05",
    question: "Where are your laboratories located and how can we schedule a meeting?",
    answer:
      "Our Electronic City Phase-1 laboratory is located at Ground Floor, Plot No. 110-O/1, West Lane Number 10, Opposite Hotel Radha Regent, Bengaluru 560100, and we also maintain lab space at the Bangalore Bio-Innovation Centre (BBC). You can call +91 96112 40313, email info@ikesiabiologics.com, or book an online appointment directly.",
  },
];

export const SERVICE_DIVISIONS: readonly {
  key: ServiceDivisionKey;
  label: string;
}[] = [
  { key: "analytical-core", label: "Analytical Core" },
  { key: "functional-bioassays", label: "Functional & Bioassays" },
  { key: "biosimilarity-stability", label: "Biosimilarity & Stability" },
  { key: "regulatory-support", label: "Regulatory & CMC" },
  { key: "fermentation-downstream", label: "Fermentation & Downstream" },
];

export const SERVICE_CATALOG: ServiceCatalogEntry[] = [
  {
    slug: "physicochemical-characterization",
    indexLabel: "01",
    division: "analytical-core",
    divisionLabel: "Analytical Core",
    badge: "Analytical Excellence",
    tagCode: "MAM / HOS",
    techniqueCode: "LC-MS",
    techniqueLabel: "LC-MS/MS, HOS Biophysics & Chromatography",
    title: "Physicochemical Characterization",
    shortDesc: "Identity, PTMs via LC-MS/MS MAM, HOS, charge variants & aggregation",
    description:
      "Comprehensive characterization across mAbs, bispecific mAbs, peptides, hormones, insulins, ADCs, fusion proteins, and glycoproteins using high-resolution mass spectrometry, chromatography, electrophoresis, and biophysics.",
    instruments:
      "HPLC/UPLC, LC-MS, LC-MS/MS MAM, CD, FTIR, DSC, Fluorescence, NMR, UPLC-FLD, cIEF, iCE, CE-SDS, SEC, IEX, HIC, AUC, SEC-HPLC UV-MALS, DLS",
    modalities: [
      "mAb",
      "Bispecific mAbs",
      "Peptides",
      "Hormones",
      "Insulins",
      "ADC",
      "Fusion Protein",
      "Glycoprotein",
    ],
    deliverables: [
      "Primary structure, intact & subunit mass, and reduced peptide mapping report",
      "Site-specific LC-MS/MS Multi-Attribute Monitoring (MAM) PTM quantification",
      "Orthogonal Higher Order Structure (CD, FTIR, DSC, NMR) & glycan comparability matrix",
      "Quantitative purity, charge heterogeneity (cIEF/iCE) & molar-mass SEC-MALS / AUC datasets",
    ],
    scopeGroups: [
      {
        heading: "Identity & Primary Structure",
        points: [
          "Peptide mapping (HPLC/UPLC & LC-MS) and reduced peptide mapping",
          "N & C terminal sequencing and intact / subunit mass determination",
          "Disulphide bond mapping across large and small therapeutic molecules",
        ],
      },
      {
        heading: "PTMs via LC-MS/MS MAM",
        points: [
          "Oxidation, deamidation, glycation, and leader peptide quantification",
          "Pyro-glutamate, C-terminal lysine variants, and glycoform profiling",
          "N & C terminal integrity and sequence variant confirmation",
        ],
      },
      {
        heading: "Higher Order Structure, Charge & Aggregation",
        points: [
          "Circular Dichroism (CD), FTIR, DSC, Fluorescence Spectroscopy, and NMR",
          "Glycan profiling via UPLC-FLD & LC-MS/MS",
          "cIEF, iCE, CE-SDS, SEC, IEX, HIC, AUC, SEC-HPLC UV-MALS, and DLS",
        ],
      },
    ],
    relatedAssayIds: ["identity-ptm-lcms", "hos-biophysical", "charge-purity-aggregation"],
    imageKey: "characterization",
  },
  {
    slug: "functional-bioassays",
    indexLabel: "02",
    division: "functional-bioassays",
    divisionLabel: "Functional & Bioassays",
    badge: "Cell & Biochemical",
    tagCode: "ADCC / IO",
    techniqueCode: "CELL",
    techniqueLabel: "Human Cell Lines & Primary Cell Assays",
    title: "Functional Characterization & Bioassays",
    shortDesc: "Target binding, immuno-oncology, ADCC/CDC cytotoxicity & signalling",
    description:
      "Custom cell-based and biochemical bioassays designed for lead clone identification, process development, lot release, stability testing, and biosimilarity comparability using human cell lines and primary cells.",
    instruments:
      "Target & Dual-Cell Binding, Affinity Kinetics, Effector Cell ADCC/CDC, Immuno-Oncology T-Cell/Checkpoint & cAMP Signalling Platforms",
    modalities: ["mAb", "Bispecific mAbs", "Peptides", "Hormones", "Insulins", "ADC", "Fusion Protein"],
    deliverables: [
      "EC50 / affinity binding kinetics & antigen quantification datasets",
      "Immuno-oncology T-cell activation, MLR, checkpoint & cytokine release curves",
      "Validated ADCC, CDC, phagocytosis, apoptosis & viability cytotoxicity reports",
      "Receptor modulation, phosphorylation & cAMP signalling release profiles",
    ],
    scopeGroups: [
      {
        heading: "Binding & Affinity Kinetics",
        points: [
          "Target binding and dual-cell engagement assays",
          "Antigen quantification and affinity binding kinetics",
          "Lead clone identification and mechanism-of-action comparability",
        ],
      },
      {
        heading: "Immuno-Oncology & Effector Functions",
        points: [
          "T-cell activation, T-cell proliferation, and immune checkpoint assays",
          "Mixed lymphocyte reactions (MLR) and cytokine release assays",
          "ADCC with effector cells, CDC, phagocytosis, apoptosis & cell cycle analysis",
        ],
      },
      {
        heading: "Receptor & Cellular Signalling",
        points: [
          "Cell viability and proliferation assays using human cell lines & primary cells",
          "Receptor modulation and receptor phosphorylation panels",
          "Intracellular cAMP release bioassays for hormones, peptides & GPCR targets",
        ],
      },
    ],
    relatedAssayIds: ["binding-immuno-oncology", "cytotoxicity-signalling"],
    imageKey: "bioassays",
  },
  {
    slug: "method-qualification",
    indexLabel: "03",
    division: "analytical-core",
    divisionLabel: "Analytical Core",
    badge: "Analytical Lifecycle",
    tagCode: "ICH / Transfer",
    techniqueCode: "CHROM",
    techniqueLabel: "Chromatography, MS & Bioassay Setup",
    title: "Method Development & Qualification",
    shortDesc: "Custom HPLC/UPLC, LC-MS, CE-SDS, cIEF & bioassay qualification",
    description:
      "Custom chromatographic, mass spectrometric, biophysical, and cellular assay development and phase-appropriate qualification aligned to your therapeutic molecule and clinical progression.",
    instruments:
      "HPLC/UPLC, LC-MS/MS, CE-SDS, cIEF, iCE, SEC-MALS, AUC & Cellular Binding/Potency Systems",
    modalities: [
      "mAb",
      "Bispecific mAbs",
      "Peptides",
      "Hormones",
      "Insulins",
      "ADC",
      "Fusion Protein",
      "Glycoprotein",
    ],
    deliverables: [
      "Phase-appropriate method development & qualification study reports",
      "Linearity, specificity, repeatability, and intermediate precision parameters",
      "Ready-to-transfer SOPs and qualification protocols for lot release & QC",
    ],
    scopeGroups: [
      {
        heading: "Physicochemical Method Setup",
        points: [
          "HPLC/UPLC, LC-MS peptide mapping, CE-SDS, cIEF, and SEC-MALS method development",
          "Orthogonal impurity and charge variant separation optimization",
        ],
      },
      {
        heading: "Bioassay & Clinical Transfer Readiness",
        points: [
          "Potency and binding bioassay optimization for process development and lot release",
          "Qualification protocols supporting clinical & commercial method transfer",
        ],
      },
    ],
    relatedAssayIds: ["identity-ptm-lcms", "charge-purity-aggregation", "binding-immuno-oncology"],
    imageKey: "lab",
  },
  {
    slug: "stability",
    indexLabel: "04",
    division: "biosimilarity-stability",
    divisionLabel: "Biosimilarity & Stability",
    badge: "Developability",
    tagCode: "Forced Deg",
    techniqueCode: "CHROM",
    techniqueLabel: "Stability Chambers + Orthogonal MS",
    title: "Stability Testing & Forced Degradation",
    shortDesc: "Real-time, accelerated, photostability & comparative degradation pathways",
    description:
      "Technical support for product developability assessment including real-time, accelerated, and stress stability, photostability, and comparative forced degradation studies to map molecular degradation pathways.",
    instruments:
      "Real-Time, Accelerated, Stress & Photostability Chambers + LC-MS/MS MAM, SEC, cIEF, CE-SDS & Bioassays",
    modalities: [
      "mAb",
      "Bispecific mAbs",
      "Peptides",
      "Hormones",
      "Insulins",
      "ADC",
      "Fusion Protein",
      "Glycoprotein",
    ],
    deliverables: [
      "Real-time, accelerated & thermal/chemical stress stability datasets",
      "Comparative forced degradation pathway mapping (innovator vs. biosimilar)",
      "Stability-indicating purity, potency & PTM tracking tables",
    ],
    scopeGroups: [
      {
        heading: "Controlled & Stress Stability Programs",
        points: [
          "Real-time, accelerated, thermal, pH, oxidative, and mechanical stress testing",
          "Photostability studies and developability assessment across formulation candidates",
        ],
      },
      {
        heading: "Comparative Forced Degradation",
        points: [
          "Side-by-side forced degradation pathway mapping between innovator and candidate",
          "Stability-indicating PTM, size variant, charge variant & potency monitoring",
        ],
      },
    ],
    relatedAssayIds: ["stability-impurity-reg", "charge-purity-aggregation"],
    imageKey: "lab",
  },
  {
    slug: "impurities",
    indexLabel: "05",
    division: "analytical-core",
    divisionLabel: "Analytical Core",
    badge: "Product Variants",
    tagCode: "Size & Charge",
    techniqueCode: "BIOPHYS",
    techniqueLabel: "Orthogonal Size & Charge Elucidation",
    title: "Impurity Characterization",
    shortDesc: "Size & charge variant structural elucidation via SEC, AUC, cIEF & LC-MS",
    description:
      "In-depth technical support for size variant and charge variant characterization employing orthogonal chromatographic, mass spectrometry, and biophysical techniques.",
    instruments: "SEC, AUC, SEC-MALS, DLS, CE-SDS, iCE, cIEF, IEX, HIC & LC-MS/MS",
    modalities: [
      "mAb",
      "Bispecific mAbs",
      "Peptides",
      "Insulins",
      "ADC",
      "Fusion Protein",
      "Glycoprotein",
    ],
    deliverables: [
      "Size variant characterization (aggregates, dimers, oligomers, fragments & clips)",
      "Charge variant peak isolation & LC-MS structural identification (acidic/basic species)",
      "Process & product-related impurity characterization reports",
    ],
    scopeGroups: [
      {
        heading: "Size Variant & Aggregate Analysis",
        points: [
          "High molecular weight aggregates and low molecular weight fragments via SEC, AUC, CE-SDS & SEC-MALS",
          "Hydrodynamic radius & sub-visible particle size distributions via DLS",
        ],
      },
      {
        heading: "Charge Heterogeneity & Peak ID",
        points: [
          "Acidic and basic charge variant profiling via iCE, cIEF, IEX, and HIC",
          "Structural elucidation of isolated charge/size variants using LC-MS/MS",
        ],
      },
    ],
    relatedAssayIds: ["stability-impurity-reg", "charge-purity-aggregation"],
    imageKey: "characterization",
  },
  {
    slug: "reference-standard",
    indexLabel: "06",
    division: "biosimilarity-stability",
    divisionLabel: "Biosimilarity & Stability",
    badge: "Comparability Baseline",
    tagCode: "RSC / HOS",
    techniqueCode: "LC-MS",
    techniqueLabel: "Innovator & Biosimilar Qualification",
    title: "Reference Standard Characterization & Qualification",
    shortDesc: "Purity, potency, extinction coefficient, HOS & compendial baselines",
    description:
      "Comprehensive characterization and qualification of both innovator and biosimilar reference standards for purity, potency, identity, biophysical higher-order structure, and stability.",
    instruments:
      "LC-MS/MS MAM, DSC, FTIR, CD, AUC, DLS, SEC-MALS, Fluorescence, cIEF, Osmolality & Particulate",
    modalities: [
      "mAb",
      "Bispecific mAbs",
      "Hormones",
      "Insulins",
      "Fusion Protein",
      "Glycoprotein",
    ],
    deliverables: [
      "Primary structure, MAM peptide mapping, glycoforms & extinction coefficient dossier",
      "Biophysical HOS dataset (DSC, FTIR, CD, AUC, DLS, SEC-MALS & fluorescence)",
      "cIEF charge profile plus pH, colour, clarity, osmolality & particulate qualification",
    ],
    scopeGroups: [
      {
        heading: "Identity, Extinction Coefficient & PTMs",
        points: [
          "Primary sequence, intact/subunit mass, peptide mapping & LC-MS/MS MAM",
          "Experimental extinction coefficient determination and glycan structural confirmation",
        ],
      },
      {
        heading: "Biophysical HOS & Compendial Checks",
        points: [
          "Orthogonal DSC, FTIR, CD, NMR, AUC, DLS, SEC-MALS, and fluorescence spectroscopy",
          "cIEF charge heterogeneity, cellular potency, pH, colour, clarity, osmolality & particulate matter",
        ],
      },
    ],
    relatedAssayIds: ["biosimilarity-rsc", "hos-biophysical"],
    imageKey: "characterization",
  },
  {
    slug: "biosimilarity",
    indexLabel: "07",
    division: "biosimilarity-stability",
    divisionLabel: "Biosimilarity & Stability",
    badge: "Comparability Matrix",
    tagCode: "Head-to-Head",
    techniqueCode: "LC-MS",
    techniqueLabel: "Side-by-Side Innovator vs. Biosimilar",
    title: "Biosimilarity Assessment",
    shortDesc: "Multi-lot analytical, biophysical & functional innovator comparability",
    description:
      "Side-by-side innovator vs. biosimilar analytical, biophysical, forced degradation, and cellular functional comparability assessments built to establish biosimilarity confidence.",
    instruments:
      "Multi-Attribute LC-MS/MS, CD/FTIR/DSC/NMR, SEC-MALS/AUC & Cell-Based ADCC/CDC/Binding Bioassays",
    modalities: [
      "mAb",
      "Bispecific mAbs",
      "Hormones",
      "Insulins",
      "ADC",
      "Fusion Protein",
      "Glycoprotein",
    ],
    deliverables: [
      "Side-by-side physicochemical & higher-order structural comparability matrix",
      "Functional bioassay equivalence (binding kinetics, ADCC/CDC, cytokine & signalling)",
      "Comparative forced degradation pathway and impurity comparability reports",
    ],
    scopeGroups: [
      {
        heading: "Physicochemical & Structural Parity",
        points: [
          "Head-to-head sequence, PTM MAM, glycoform, and disulphide comparisons across lots",
          "Orthogonal HOS comparability via CD, FTIR, DSC, NMR, AUC, and SEC-MALS",
        ],
      },
      {
        heading: "Functional & Forced Degradation Comparability",
        points: [
          "Comparative target binding, effector ADCC/CDC, and cellular potency bioassays",
          "Side-by-side accelerated and stress stability degradation pathway alignment",
        ],
      },
    ],
    relatedAssayIds: ["biosimilarity-rsc", "cytotoxicity-signalling", "hos-biophysical"],
    imageKey: "bioassays",
  },
  {
    slug: "regulatory",
    indexLabel: "08",
    division: "regulatory-support",
    divisionLabel: "Regulatory & CMC",
    badge: "Agency Readiness",
    tagCode: "Agency Query",
    techniqueCode: "BIOPHYS",
    techniqueLabel: "Orthogonal CMC Query Packages",
    title: "Technical Support for Regulatory Query Response",
    shortDesc: "Targeted comparability, impurity & bioassay dossiers for agency queries",
    description:
      "Targeted analytical comparability, PTM/impurity elucidation, and bioassay data packages supporting regulatory submissions and technical responses to regulatory authority queries.",
    instruments:
      "Orthogonal Chromatography, LC-MS/MS MAM, Biophysical HOS & Cellular Potency Comparability Suites",
    modalities: [
      "mAb",
      "Bispecific mAbs",
      "Peptides",
      "Hormones",
      "Insulins",
      "ADC",
      "Fusion Protein",
      "Glycoprotein",
    ],
    deliverables: [
      "Side-by-side biosimilarity & comparability data packages tailored to agency queries",
      "Orthogonal confirmation datasets addressing CMC quality & analytical deficiencies",
      "Fast-turnaround technical reports authored with senior biopharma leadership",
    ],
    scopeGroups: [
      {
        heading: "CMC Deficiency & Deficiency Response Studies",
        points: [
          "Rapid orthogonal characterization studies designed around specific agency questions",
          "Side-by-side innovator vs. candidate re-evaluation of PTMs, variants, and functional activity",
        ],
      },
      {
        heading: "Regulatory Submission Technical Narratives",
        points: [
          "Structured analytical comparability summaries supporting biosimilar and novel dossiers",
          "Direct scientific consultation with NIPER, IITD, IITB & ex-biopharma leadership",
        ],
      },
    ],
    relatedAssayIds: ["stability-impurity-reg", "biosimilarity-rsc"],
    imageKey: "lab",
  },
  {
    slug: "fermentation",
    indexLabel: "09",
    division: "fermentation-downstream",
    divisionLabel: "Fermentation & Downstream",
    badge: "Upstream & Downstream",
    tagCode: "Bioprocess",
    techniqueCode: "BIOPROC",
    techniqueLabel: "Upstream Bioreactor & Protein Purification",
    title: "Fermentation Upscaling & Downstream Purification",
    shortDesc: "Upstream fermentation upscaling & downstream protein purification",
    description:
      "Hands-on bioprocess expertise in fermentation upscaling and downstream protein purification bridging early discovery, biosimilars, novel antibodies, and commercial supply.",
    instruments:
      "Bioreactor Fermentation Upscaling & Downstream Chromatography / Protein Purification Suites",
    modalities: [
      "mAb",
      "Bispecific mAbs",
      "Peptides",
      "Hormones",
      "Insulins",
      "Fusion Protein",
      "Glycoprotein",
    ],
    deliverables: [
      "Scalable upstream fermentation parameters for recombinant proteins, peptides & biosimilars",
      "Downstream capture, polishing & purification workflows",
      "In-process analytical monitoring and yield/purity verification datasets",
    ],
    scopeGroups: [
      {
        heading: "Upstream Fermentation Upscaling",
        points: [
          "Microbial and recombinant fermentation optimization and process upscaling",
          "Bridging early discovery constructs toward consistent process reproducibility",
        ],
      },
      {
        heading: "Downstream Purification & In-Process Analytics",
        points: [
          "Capture, intermediate, and polishing chromatography optimization for purified proteins",
          "Integrated in-process analytical checks for yield, purity, and aggregate control",
        ],
      },
    ],
    relatedAssayIds: ["fermentation-downstream", "charge-purity-aggregation"],
    imageKey: "characterization",
  },
];

export function getServiceBySlug(slug: string): ServiceCatalogEntry | undefined {
  return SERVICE_CATALOG.find((item) => item.slug === slug);
}
