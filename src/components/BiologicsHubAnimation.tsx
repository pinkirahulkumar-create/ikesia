"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRightIcon, FactoryIcon, FlaskIcon, ShieldIcon } from "./Icons";

type StudioMode = "antibody" | "spectrum" | "pipeline";

interface AntibodyHotspot {
  id: string;
  region: string;
  title: string;
  cx: number;
  cy: number;
  techniques: string;
  summary: string;
  href: string;
}

const ANTIBODY_HOTSPOTS: AntibodyHotspot[] = [
  {
    id: "fab",
    region: "Fab Variable Domain",
    title: "Target Binding & Immuno-Oncology Bioassays",
    cx: 121,
    cy: 99,
    techniques: "Affinity Kinetics • Dual Cell Binding • T-Cell Activation • Checkpoint",
    summary:
      "Evaluates antigen recognition, specificity, and receptor modulation using human cell lines and primary immune cells.",
    href: "/services/functional-bioassays",
  },
  {
    id: "hinge",
    region: "Disulphide Hinge & 3D Fold",
    title: "Higher Order Structure & Disulphide Mapping",
    cx: 230,
    cy: 203,
    techniques: "Circular Dichroism • FTIR • DSC • NMR • AUC • SEC-MALS",
    summary:
      "Confirms intact disulphide linkages, secondary/tertiary folding, thermal stability, and sub-visible aggregation state.",
    href: "/services/physicochemical-characterization",
  },
  {
    id: "fc-glycan",
    region: "Fc CH2 Glycan Branches",
    title: "PTM Multi-Attribute Monitoring & ADCC / CDC",
    cx: 230,
    cy: 248,
    techniques: "LC-MS/MS MAM • Glycan UPLC-FLD • ADCC • CDC • Phagocytosis",
    summary:
      "Site-specific glycoform quantification, oxidation/deamidation profiling, and effector-cell cytotoxicity potency assays.",
    href: "/services/physicochemical-characterization",
  },
  {
    id: "core-process",
    region: "Full Biotherapeutic Lifecycle",
    title: "Fermentation Upscaling, Stability & Biosimilarity",
    cx: 247,
    cy: 292,
    techniques: "Upscaling • Downstream • Forced Degradation • Reference Standards",
    summary:
      "End-to-end bioprocessing, innovator-vs-biosimilar comparability, and regulatory query response support.",
    href: "/services/biosimilarity",
  },
];

interface SpectrumDataset {
  id: string;
  label: string;
  xLabel: string;
  yLabel: string;
  innovatorPath: string;
  biosimilarPath: string;
  metricTitle: string;
  metricValue: string;
  summary: string;
  href: string;
}

const SPECTRUM_DATASETS: SpectrumDataset[] = [
  {
    id: "mam",
    label: "Primary & MAM (LC-MS/MS)",
    xLabel: "Retention Time (min)",
    yLabel: "Relative Intensity",
    innovatorPath:
      "M 34 220 L 68 220 Q 78 220 85 145 Q 92 68 99 145 Q 106 220 118 220 L 148 220 Q 158 220 167 115 Q 176 35 185 115 Q 194 220 205 220 L 240 220 Q 250 220 258 160 Q 266 98 274 160 Q 282 220 294 220 L 328 220 Q 338 220 347 132 Q 356 62 365 132 Q 374 220 390 220 L 430 220",
    biosimilarPath:
      "M 34 222 L 68 222 Q 78 222 85 148 Q 92 72 99 148 Q 106 222 118 222 L 148 222 Q 158 222 167 119 Q 176 40 185 119 Q 194 222 205 222 L 240 222 Q 250 222 258 163 Q 266 102 274 163 Q 282 222 294 222 L 328 222 Q 338 222 347 136 Q 356 66 365 136 Q 374 222 390 222 L 430 222",
    metricTitle: "Peptide Sequence & PTM Overlap",
    metricValue: "Sequence + MAM PTMs",
    summary:
      "LC-MS/MS peptide mapping verifies N/C-terminal integrity, oxidation, deamidation, glycation, and sequence variants.",
    href: "/services/physicochemical-characterization",
  },
  {
    id: "cief",
    label: "Charge Variants (cIEF / iCE)",
    xLabel: "Isoelectric Point (pI)",
    yLabel: "UV Absorbance",
    innovatorPath:
      "M 34 220 L 105 220 Q 120 220 132 178 Q 144 138 156 178 Q 168 220 182 220 Q 198 220 215 110 Q 230 32 245 110 Q 262 220 278 220 Q 292 220 304 170 Q 316 125 328 170 Q 340 220 360 220 L 430 220",
    biosimilarPath:
      "M 34 222 L 105 222 Q 120 222 132 181 Q 144 142 156 181 Q 168 222 182 222 Q 198 222 215 114 Q 230 37 245 114 Q 262 222 278 222 Q 292 222 304 174 Q 316 129 328 174 Q 340 222 360 222 L 430 222",
    metricTitle: "Acidic / Main / Basic Variants",
    metricValue: "cIEF • iCE • IEX",
    summary:
      "Side-by-side charge heterogeneity profiling quantifying acidic, main, and basic isoform distribution.",
    href: "/services/impurities",
  },
  {
    id: "hos",
    label: "Higher Order Structure (CD / DSC)",
    xLabel: "Temperature / Wavelength",
    yLabel: "Thermal / Spectral Signal",
    innovatorPath:
      "M 34 218 C 92 218, 125 210, 165 182 C 190 162, 208 82, 226 42 C 244 82, 265 155, 295 162 C 320 168, 336 96, 355 76 C 374 96, 392 198, 430 216",
    biosimilarPath:
      "M 34 220 C 92 220, 125 212, 165 185 C 190 165, 208 87, 226 47 C 244 87, 265 158, 295 165 C 320 171, 336 101, 355 81 C 374 101, 392 200, 430 218",
    metricTitle: "Conformational Stability (Tm)",
    metricValue: "CD • FTIR • DSC • NMR",
    summary:
      "Orthogonal biophysical comparability confirming matching secondary and tertiary structure profiles.",
    href: "/services/reference-standard",
  },
  {
    id: "potency",
    label: "Cell Potency (ADCC / Binding)",
    xLabel: "Log Concentration (ng/mL)",
    yLabel: "% Biological Activity",
    innovatorPath:
      "M 34 210 C 110 210, 160 206, 195 170 C 225 138, 245 72, 285 52 C 325 36, 370 36, 430 36",
    biosimilarPath:
      "M 34 212 C 110 212, 160 208, 195 173 C 225 141, 245 77, 285 56 C 325 40, 370 40, 430 40",
    metricTitle: "Relative Potency & EC50",
    metricValue: "4PL Dose-Response",
    summary:
      "Cell-based potency, target binding kinetics, and mechanism-of-action assays validating functional equivalence.",
    href: "/services/functional-bioassays",
  },
];

interface PipelineStage {
  step: string;
  title: string;
  subtitle: string;
  instruments: string[];
  deliverable: string;
  href: string;
}

const PIPELINE_STAGES: PipelineStage[] = [
  {
    step: "01",
    title: "Fermentation & Downstream",
    subtitle: "Upstream upscaling & protein purification",
    instruments: [
      "Bioreactor process upscaling",
      "Protein capture & polishing purification",
      "Biosimilars, novel antibodies & peptides",
    ],
    deliverable: "Scalable upstream & purified downstream material",
    href: "/services/fermentation",
  },
  {
    step: "02",
    title: "Physicochemical & HOS",
    subtitle: "Identity, PTMs, structure & purity",
    instruments: [
      "HPLC/UPLC & LC-MS/MS MAM peptide mapping",
      "CD, FTIR, DSC, Fluorescence & NMR",
      "cIEF, iCE, CE-SDS, SEC-MALS, AUC & DLS",
    ],
    deliverable: "Comprehensive structural & impurity dataset",
    href: "/services/physicochemical-characterization",
  },
  {
    step: "03",
    title: "Functional Bioassays",
    subtitle: "Binding, cytotoxicity & signalling",
    instruments: [
      "Target binding & affinity kinetics",
      "Immuno-oncology T-cell & checkpoint assays",
      "ADCC, CDC, phagocytosis & cAMP assays",
    ],
    deliverable: "Validated cell-based potency & MOA reports",
    href: "/services/functional-bioassays",
  },
  {
    step: "04",
    title: "Biosimilarity & Regulatory",
    subtitle: "Comparability & agency query support",
    instruments: [
      "Innovator vs. biosimilar side-by-side studies",
      "Reference standard qualification (RSC)",
      "Forced degradation & regulatory query responses",
    ],
    deliverable: "Submission-ready CMC & comparability dossiers",
    href: "/services/regulatory",
  },
];

const PIPELINE_DOT_CENTERS = [96, 298, 502, 704] as const;

export default function BiologicsHubAnimation() {
  const [mode, setMode] = useState<StudioMode>("antibody");
  const [antibodyIdx, setAntibodyIdx] = useState(0);
  const [spectrumIdx, setSpectrumIdx] = useState(0);
  const [pipelineIdx, setPipelineIdx] = useState(0);
  const [hoverLocked, setHoverLocked] = useState(false);

  useEffect(() => {
    if (hoverLocked) return;
    const timer = setInterval(() => {
      if (mode === "antibody") setAntibodyIdx((p) => (p + 1) % ANTIBODY_HOTSPOTS.length);
      if (mode === "spectrum") setSpectrumIdx((p) => (p + 1) % SPECTRUM_DATASETS.length);
      if (mode === "pipeline") setPipelineIdx((p) => (p + 1) % PIPELINE_STAGES.length);
    }, 2600);
    return () => clearInterval(timer);
  }, [mode, hoverLocked]);

  const activeHotspot = ANTIBODY_HOTSPOTS[antibodyIdx];
  const activeSpectrum = SPECTRUM_DATASETS[spectrumIdx];
  const activeStage = PIPELINE_STAGES[pipelineIdx];

  return (
    <section className="py-16 sm:py-20 bg-white">
      <div className="container-boxed space-y-8">
        <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-5">
          <div className="space-y-2 max-w-xl">
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#ECFDF5] border border-emerald-200/70 text-xs font-semibold text-[#00A862]">
              Ikesia Interactive Scientific Workbench
            </span>
            <h2 className="text-3xl sm:text-4xl font-semibold text-[#111916]">
              Biotherapeutic Structure,{" "}
              <span className="text-[#00A862]">Comparability</span> &amp; Pipeline
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Interactive scientific views"
            className="grid grid-cols-1 sm:inline-flex gap-1.5 w-full xl:w-auto bg-[#F6F8F7] p-1.5 rounded-2xl border border-slate-200"
          >
            {[
              { id: "antibody" as const, label: "01 Antibody Explorer" },
              { id: "spectrum" as const, label: "02 Biosimilarity Spectrum" },
              { id: "pipeline" as const, label: "03 Lab-to-Regulatory" },
            ].map((tab) => {
              const selected = mode === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => {
                    setHoverLocked(false);
                    setMode(tab.id);
                  }}
                  className={`px-4 py-2.5 min-h-[44px] rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 transition-all cursor-pointer touch-manipulation ${
                    selected
                      ? "bg-[#00A862] text-white shadow-xs"
                      : "text-[#111916] hover:bg-white"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Clean Neutral Workbench Container */}
        <div className="rounded-3xl bg-[#F6F8F7] border border-slate-200/90 p-5 sm:p-8 lg:p-10 shadow-xs lg:min-h-[612px] flex flex-col">
          {/* MODE 1: MONOCLONAL ANTIBODY EXPLORER */}
          {mode === "antibody" && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch flex-1">
              <div className="lg:col-span-6 bg-white rounded-2xl border border-slate-200/80 p-5 flex items-center justify-center">
                <svg
                  viewBox="0 0 460 350"
                  className="w-full max-w-[440px] h-auto block select-none touch-manipulation"
                  role="img"
                  aria-label="Interactive Monoclonal Antibody mAb structure with analytical hotspots"
                >
                  <defs>
                    <linearGradient id="mabHeavy" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#054E31" />
                      <stop offset="100%" stopColor="#00874E" />
                    </linearGradient>
                    <linearGradient id="mabLight" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#00A862" />
                      <stop offset="100%" stopColor="#1CD276" />
                    </linearGradient>
                  </defs>

                  <circle cx="230" cy="188" r="144" fill="#F6F8F7" opacity="0.9" />
                  <circle
                    cx="230"
                    cy="188"
                    r="144"
                    fill="none"
                    stroke="#CBD5E1"
                    strokeDasharray="4 6"
                  />

                  <rect x="202" y="182" width="22" height="122" rx="11" fill="url(#mabHeavy)" />
                  <rect x="236" y="182" width="22" height="122" rx="11" fill="url(#mabHeavy)" />

                  <line
                    x1="222"
                    y1="196"
                    x2="238"
                    y2="196"
                    stroke="#D97706"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />
                  <line
                    x1="222"
                    y1="210"
                    x2="238"
                    y2="210"
                    stroke="#D97706"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />

                  <path
                    d="M 213 182 L 136 96"
                    stroke="url(#mabHeavy)"
                    strokeWidth="22"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 164 166 L 106 102"
                    stroke="url(#mabLight)"
                    strokeWidth="17"
                    strokeLinecap="round"
                  />
                  <line
                    x1="158"
                    y1="142"
                    x2="174"
                    y2="128"
                    stroke="#D97706"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />

                  <path
                    d="M 247 182 L 324 96"
                    stroke="url(#mabHeavy)"
                    strokeWidth="22"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 296 166 L 354 102"
                    stroke="url(#mabLight)"
                    strokeWidth="17"
                    strokeLinecap="round"
                  />
                  <line
                    x1="302"
                    y1="142"
                    x2="286"
                    y2="128"
                    stroke="#D97706"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />

                  <g opacity="0.92" pointerEvents="none">
                    <circle cx="215" cy="240" r="3.6" fill="#D97706" />
                    <circle cx="219" cy="252" r="3.2" fill="#00A862" />
                    <circle cx="245" cy="240" r="3.6" fill="#D97706" />
                    <circle cx="241" cy="252" r="3.2" fill="#00A862" />
                  </g>

                  <text
                    x="121"
                    y="54"
                    textAnchor="middle"
                    fill="#111916"
                    fontSize="11"
                    fontWeight="600"
                    fontFamily="var(--font-poppins), sans-serif"
                    pointerEvents="none"
                  >
                    FAB DOMAIN
                  </text>
                  <text
                    x="339"
                    y="54"
                    textAnchor="middle"
                    fill="#111916"
                    fontSize="11"
                    fontWeight="600"
                    fontFamily="var(--font-poppins), sans-serif"
                    pointerEvents="none"
                  >
                    ANTIGEN BINDING
                  </text>
                  <text
                    x="230"
                    y="334"
                    textAnchor="middle"
                    fill="#5A6560"
                    fontSize="10.5"
                    fontFamily="var(--font-poppins), sans-serif"
                    pointerEvents="none"
                  >
                    Fc Region • N-Glycosylation • S-S Hinge
                  </text>

                  {ANTIBODY_HOTSPOTS.map((spot, idx) => {
                    const isActive = idx === antibodyIdx;
                    return (
                      <g
                        key={spot.id}
                        role="button"
                        tabIndex={0}
                        aria-label={spot.region}
                        className="cursor-pointer touch-manipulation"
                        onClick={() => setAntibodyIdx(idx)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            setAntibodyIdx(idx);
                          }
                        }}
                        onPointerEnter={(e) => {
                          if (e.pointerType === "mouse") {
                            setHoverLocked(true);
                            setAntibodyIdx(idx);
                          }
                        }}
                        onPointerLeave={(e) => {
                          if (e.pointerType === "mouse") setHoverLocked(false);
                        }}
                      >
                        <circle cx={spot.cx} cy={spot.cy} r="24" fill="transparent" />
                        {isActive && (
                          <circle
                            cx={spot.cx}
                            cy={spot.cy}
                            r="12"
                            fill="none"
                            stroke="#D97706"
                            strokeWidth="2.2"
                            pointerEvents="none"
                            className="animate-beacon-pulse"
                          />
                        )}
                        <circle
                          cx={spot.cx}
                          cy={spot.cy}
                          r={isActive ? 10.5 : 8.5}
                          fill={isActive ? "#D97706" : "#FFFFFF"}
                          stroke={isActive ? "#FFFFFF" : "#00A862"}
                          strokeWidth="2.4"
                          pointerEvents="none"
                        />
                        <text
                          x={spot.cx}
                          y={spot.cy + 3.5}
                          textAnchor="middle"
                          fontSize="9"
                          fontWeight="700"
                          fill={isActive ? "#FFFFFF" : "#00A862"}
                          pointerEvents="none"
                        >
                          {idx + 1}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>

              <div className="lg:col-span-6 flex flex-col justify-between gap-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {ANTIBODY_HOTSPOTS.map((spot, idx) => {
                    const isActive = idx === antibodyIdx;
                    return (
                      <button
                        key={spot.id}
                        type="button"
                        onPointerEnter={(e) => {
                          if (e.pointerType === "mouse") {
                            setHoverLocked(true);
                            setAntibodyIdx(idx);
                          }
                        }}
                        onPointerLeave={(e) => {
                          if (e.pointerType === "mouse") setHoverLocked(false);
                        }}
                        onClick={() => setAntibodyIdx(idx)}
                        className={`p-4 rounded-2xl border text-left transition-all cursor-pointer touch-manipulation flex flex-col justify-between ${
                          isActive
                            ? "bg-white border-[#00A862] shadow-sm"
                            : "bg-white/80 border-slate-200/80 hover:bg-white"
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <span
                            className={`w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center shrink-0 ${
                              isActive
                                ? "bg-[#00A862] text-white"
                                : "bg-[#ECFDF5] text-[#054E31]"
                            }`}
                          >
                            {idx + 1}
                          </span>
                          <span className="text-[11px] font-semibold uppercase tracking-wider text-[#00A862] leading-tight">
                            {spot.region}
                          </span>
                        </div>
                        <p className="text-sm font-semibold text-[#111916] mt-2.5">{spot.title}</p>
                      </button>
                    );
                  })}
                </div>

                <div className="bg-white rounded-2xl border border-slate-200/80 p-6 flex-1 min-h-[296px] sm:min-h-[264px] flex flex-col justify-between space-y-4">
                  <div className="space-y-2 min-h-[184px] sm:min-h-[152px]">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#054E31] min-h-[2rem]">
                      {activeHotspot.techniques}
                    </p>
                    <h3 className="text-xl font-semibold text-[#111916] min-h-[3.5rem]">{activeHotspot.title}</h3>
                    <p className="text-sm text-[#5A6560] leading-relaxed min-h-[5.5rem] sm:min-h-[4.25rem]">
                      {activeHotspot.summary}
                    </p>
                  </div>
                  <div>
                    <Link
                      href={activeHotspot.href}
                      className="relative z-10 inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] rounded-xl bg-[#00A862] hover:bg-[#00874E] text-white text-xs sm:text-sm font-semibold transition-colors touch-manipulation"
                    >
                      Explore Analytical Scope
                      <ArrowRightIcon className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* MODE 2: BIOSIMILARITY SPECTRUM OVERLAY */}
          {mode === "spectrum" && (
            <div className="space-y-6 flex-1 flex flex-col justify-between">
              <div className="flex flex-wrap gap-2">
                {SPECTRUM_DATASETS.map((ds, idx) => {
                  const isActive = idx === spectrumIdx;
                  return (
                    <button
                      key={ds.id}
                      type="button"
                      onPointerEnter={(e) => {
                        if (e.pointerType === "mouse") {
                          setHoverLocked(true);
                          setSpectrumIdx(idx);
                        }
                      }}
                      onPointerLeave={(e) => {
                        if (e.pointerType === "mouse") setHoverLocked(false);
                      }}
                      onClick={() => setSpectrumIdx(idx)}
                      className={`px-4 py-2 min-h-[44px] rounded-full text-xs font-semibold border transition-all cursor-pointer touch-manipulation ${
                        isActive
                          ? "bg-[#ECFDF5] border-[#00A862] text-[#054E31]"
                          : "bg-white border-slate-200 text-[#5A6560] hover:text-[#111916]"
                      }`}
                    >
                      {ds.label}
                    </button>
                  );
                })}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch flex-1">
                <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200/80 p-5 flex flex-col justify-between">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-3 text-xs">
                    <span className="font-semibold text-[#111916]">{activeSpectrum.label}</span>
                    <div className="flex items-center gap-4">
                      <span className="inline-flex items-center gap-1.5 text-[#111916]">
                        <span className="w-3 h-0.5 bg-[#00A862] inline-block" />
                        Innovator Reference
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-[#111916]">
                        <span className="w-3 h-0.5 border-t-2 border-dashed border-[#D97706] inline-block" />
                        Biosimilar Candidate
                      </span>
                    </div>
                  </div>

                  <svg
                    viewBox="0 0 460 250"
                    className="w-full h-auto block"
                    role="img"
                    aria-label="Innovator vs Biosimilar analytical spectrum comparability chart"
                  >
                    {[60, 115, 170, 220].map((y) => (
                      <line
                        key={y}
                        x1="34"
                        y1={y}
                        x2="435"
                        y2={y}
                        stroke="#E2E8F0"
                        strokeWidth="1"
                      />
                    ))}
                    <line x1="34" y1="25" x2="34" y2="225" stroke="#94A3B8" strokeWidth="1.3" />
                    <line x1="34" y1="225" x2="435" y2="225" stroke="#94A3B8" strokeWidth="1.3" />

                    <path
                      d={activeSpectrum.innovatorPath}
                      fill="none"
                      stroke="#00A862"
                      strokeWidth="2.8"
                      strokeLinecap="round"
                      className="transition-all duration-700"
                    />
                    <path
                      d={activeSpectrum.biosimilarPath}
                      fill="none"
                      stroke="#D97706"
                      strokeWidth="2.4"
                      strokeDasharray="6 4"
                      strokeLinecap="round"
                      className="transition-all duration-700 animate-dash-flow"
                    />

                    <text
                      x="234"
                      y="244"
                      textAnchor="middle"
                      fill="#5A6560"
                      fontSize="10"
                      fontFamily="var(--font-poppins), sans-serif"
                    >
                      {activeSpectrum.xLabel}
                    </text>
                    <text
                      x="15"
                      y="125"
                      textAnchor="middle"
                      fill="#5A6560"
                      fontSize="10"
                      fontFamily="var(--font-poppins), sans-serif"
                      transform="rotate(-90 15 125)"
                    >
                      {activeSpectrum.yLabel}
                    </text>
                  </svg>
                </div>

                <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200/80 p-6 min-h-[290px] lg:min-h-full flex flex-col justify-between space-y-4">
                  <div className="space-y-3 min-h-[164px]">
                    <span className="inline-block text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full bg-[#ECFDF5] text-[#054E31]">
                      {activeSpectrum.metricValue}
                    </span>
                    <h3 className="text-xl font-semibold text-[#111916]">
                      {activeSpectrum.metricTitle}
                    </h3>
                    <p className="text-sm text-[#5A6560] leading-relaxed">
                      {activeSpectrum.summary}
                    </p>
                  </div>
                  <div className="pt-4 border-t border-slate-100">
                    <Link
                      href={activeSpectrum.href}
                      className="relative z-10 inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] rounded-xl bg-[#00A862] hover:bg-[#00874E] text-white text-xs sm:text-sm font-semibold transition-colors touch-manipulation"
                    >
                      View Biosimilarity &amp; RSC Services
                      <ArrowRightIcon className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* MODE 3: LAB-TO-REGULATORY 4-STAGE PIPELINE */}
          {mode === "pipeline" && (
            <div className="space-y-5 flex-1 flex flex-col justify-between">
              <div className="hidden lg:block pt-1">
                <svg viewBox="0 0 800 32" className="w-full h-7 block">
                  <line
                    x1={PIPELINE_DOT_CENTERS[0]}
                    y1="16"
                    x2={PIPELINE_DOT_CENTERS[3]}
                    y2="16"
                    stroke="#CBD5E1"
                    strokeWidth="2.5"
                    strokeDasharray="6 6"
                    className="animate-dash-flow"
                  />
                  <circle r="5.5" cy="16" fill="#00A862">
                    <animateMotion
                      dur="4s"
                      repeatCount="indefinite"
                      path={`M ${PIPELINE_DOT_CENTERS[0]} 16 L ${PIPELINE_DOT_CENTERS[3]} 16`}
                    />
                  </circle>
                  {PIPELINE_DOT_CENTERS.map((cx, i) => (
                    <circle
                      key={cx}
                      cx={cx}
                      cy="16"
                      r={i === pipelineIdx ? 8 : 5.5}
                      fill={i === pipelineIdx ? "#D97706" : "#00A862"}
                      stroke="#FFFFFF"
                      strokeWidth="2"
                    />
                  ))}
                </svg>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch">
                {PIPELINE_STAGES.map((stage, idx) => {
                  const isActive = idx === pipelineIdx;
                  const StageIcon =
                    idx === 0 ? FactoryIcon : idx === 3 ? ShieldIcon : FlaskIcon;
                  return (
                    <button
                      key={stage.step}
                      type="button"
                      onPointerEnter={(e) => {
                        if (e.pointerType === "mouse") {
                          setHoverLocked(true);
                          setPipelineIdx(idx);
                        }
                      }}
                      onPointerLeave={(e) => {
                        if (e.pointerType === "mouse") setHoverLocked(false);
                      }}
                      onClick={() => setPipelineIdx(idx)}
                      className={`rounded-2xl border p-5 text-left transition-all cursor-pointer touch-manipulation flex flex-col justify-between space-y-3 h-full ${
                        isActive
                          ? "bg-white border-[#00A862] shadow-sm"
                          : "bg-white/80 border-slate-200/80 hover:bg-white"
                      }`}
                    >
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span
                            className={`text-xs font-bold px-2.5 py-1 rounded-md ${
                              isActive
                                ? "bg-[#00A862] text-white"
                                : "bg-[#ECFDF5] text-[#054E31]"
                            }`}
                          >
                            Stage {stage.step}
                          </span>
                          <StageIcon
                            className={`w-5 h-5 ${
                              isActive ? "text-[#00A862]" : "text-[#5A6560]"
                            }`}
                          />
                        </div>
                        <h3 className="text-base font-semibold text-[#111916]">{stage.title}</h3>
                        <p className="text-xs text-[#5A6560]">{stage.subtitle}</p>
                      </div>
                      <ul className="space-y-1.5 pt-2 border-t border-slate-100 text-xs text-[#111916]">
                        {stage.instruments.map((inst) => (
                          <li key={inst} className="flex items-start gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#00A862] mt-1.5 shrink-0" />
                            <span>{inst}</span>
                          </li>
                        ))}
                      </ul>
                    </button>
                  );
                })}
              </div>

              <div className="bg-white rounded-2xl border border-slate-200/80 px-6 py-4 min-h-[108px] sm:min-h-[82px] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#054E31]">
                    Stage {activeStage.step} Deliverable
                  </span>
                  <p className="text-sm font-semibold text-[#111916] mt-0.5">
                    {activeStage.deliverable}
                  </p>
                </div>
                <Link
                  href={activeStage.href}
                  className="relative z-10 inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[44px] rounded-xl bg-[#00A862] hover:bg-[#00874E] text-white text-xs sm:text-sm font-semibold shrink-0 transition-colors touch-manipulation"
                >
                  Explore Stage {activeStage.step}
                  <ArrowRightIcon className="w-4 h-4" />
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
