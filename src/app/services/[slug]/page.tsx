import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRightIcon,
  CheckCircleIcon,
  FlaskIcon,
} from "@/components/Icons";
import InstrumentCarouselClient, {
  type InstrumentSlide,
} from "@/components/InstrumentCarouselClient";
import {
  getServiceBySlug,
  SERVICE_CATALOG,
  SITE_CONFIG,
} from "@/data/siteData";
import bioassaysImg from "../../../../public/images/bioassays.jpg";
import characterizationImg from "../../../../public/images/characterization.png";
import agilent1290UhplcImg from "../../../../public/images/instruments/agilent-1290-uhplc.jpg";
import agilentInfinityLabHplcImg from "../../../../public/images/instruments/agilent-infinitylab-hplc.jpg";
import agilentLcmsQtofImg from "../../../../public/images/instruments/agilent-lcms-qtof.jpg";
import cytivaAktaStartImg from "../../../../public/images/instruments/cytiva-akta-start.jpg";
import cytivaBiacore1kImg from "../../../../public/images/instruments/cytiva-biacore-1k.jpg";
import haierBiomedicalImg from "../../../../public/images/instruments/haier-biomedical.png";
import ikaHabitatBioreactorImg from "../../../../public/images/instruments/ika-habitat-bioreactor.jpg";
import ikaHabitatControlImg from "../../../../public/images/instruments/ika-habitat-control.jpg";
import jascoFp8350Img from "../../../../public/images/instruments/jasco-fp8350.jpg";
import jascoFtir4xImg from "../../../../public/images/instruments/jasco-ftir-4x.jpg";
import lcmsAnalyticalBenchImg from "../../../../public/images/instruments/lcms-analytical-bench.jpg";
import optimaAucConsoleImg from "../../../../public/images/instruments/optima-auc-console.jpg";
import optimaAucFrontImg from "../../../../public/images/instruments/optima-auc-front.jpg";
import optimaAucImg from "../../../../public/images/instruments/optima-auc.jpg";
import regulatoryComplianceIchImg from "../../../../public/images/instruments/regulatory-compliance-ich.jpg";
import regulatoryDossierReviewImg from "../../../../public/images/instruments/regulatory-dossier-review.jpg";
import spectramaxId5Img from "../../../../public/images/instruments/spectramax-id5.jpg";
import stabilityChambersSuiteImg from "../../../../public/images/instruments/stability-chambers-suite.jpg";
import watersArcWyattMalsImg from "../../../../public/images/instruments/waters-arc-wyatt-mals.jpg";

const HERO_INSTRUMENT_SLIDES: readonly InstrumentSlide[] = [
  {
    src: optimaAucImg,
    name: "Beckman Coulter Optima AUC",
    tag: "Analytical Ultracentrifugation",
    objectPos: "object-center",
  },
  {
    src: agilentLcmsQtofImg,
    name: "Agilent LC-MS/MS Q-TOF",
    tag: "LC-MS / Mass Spectrometry",
    objectPos: "object-center",
  },
];

const DISTRIBUTED_INSTRUMENTS: readonly InstrumentSlide[] = [
  {
    src: jascoFtir4xImg,
    name: "JASCO FT/IR-4X",
    tag: "FTIR Spectroscopy",
    objectPos: "object-[center_65%]",
  },
  {
    src: jascoFp8350Img,
    name: "JASCO FP-8350",
    tag: "Fluorescence Spectroscopy",
    objectPos: "object-[center_70%]",
  },
  {
    src: lcmsAnalyticalBenchImg,
    name: "LC-MS/MS Analytical Bench",
    tag: "MAM & Peptide Mapping",
    objectPos: "object-center",
  },
  {
    src: optimaAucConsoleImg,
    name: "Beckman Coulter Optima AUC",
    tag: "Ultracentrifugation Unit",
    objectPos: "object-[center_65%]",
  },
  {
    src: optimaAucFrontImg,
    name: "Optima AUC Analytical Suite",
    tag: "Facility Equipment",
    objectPos: "object-[center_65%]",
  },
];

const HERO_BIOASSAY_SLIDES: readonly InstrumentSlide[] = [
  {
    src: characterizationImg,
    name: "Biologics Analytical & Assay Lab",
    tag: "Binding & Potency",
    objectPos: "object-center",
  },
  {
    src: haierBiomedicalImg,
    name: "Haier Biomedical CO2 Incubator",
    tag: "Cell Culture Suite",
    fit: "contain",
    bgClass: "bg-[#03140D]",
    objectPos: "object-center",
  },
  {
    src: bioassaysImg,
    name: "Immunogenicity & Cellular Potency",
    tag: "ADCC • CDC • Cell Assays",
    objectPos: "object-center",
  },
];

const HERO_METHOD_SLIDES: readonly InstrumentSlide[] = [
  {
    src: agilent1290UhplcImg,
    name: "Agilent 1290 Infinity II UHPLC",
    tag: "UHPLC / HPLC System",
    objectPos: "object-center",
  },
  {
    src: agilentInfinityLabHplcImg,
    name: "Agilent InfinityLab LC Suite",
    tag: "Dual LC / Assist Hub",
    objectPos: "object-center",
  },
  {
    src: spectramaxId5Img,
    name: "Molecular Devices SpectraMax iD5",
    tag: "Multi-Mode Plate Reader",
    objectPos: "object-center",
  },
  {
    src: jascoFtir4xImg,
    name: "JASCO FT/IR-4X",
    tag: "FTIR Spectroscopy",
    objectPos: "object-[center_65%]",
  },
];

const HERO_STABILITY_SLIDES: readonly InstrumentSlide[] = [
  {
    src: stabilityChambersSuiteImg,
    name: "Haier Biomedical ULT Freezers & Stability Chambers",
    tag: "ICH Stability & Cryo Suite",
    objectPos: "object-center",
  },
];

const HERO_BIOSIMILARITY_SLIDES: readonly InstrumentSlide[] = [
  {
    src: cytivaBiacore1kImg,
    name: "Cytiva Biacore 1K",
    tag: "SPR Binding Kinetics",
    objectPos: "object-center",
  },
  {
    src: watersArcWyattMalsImg,
    name: "Waters Arc HPLC + Wyatt MALS/dRI",
    tag: "SEC-MALS & Chromatography",
    objectPos: "object-center",
  },
];

const HERO_REGULATORY_SLIDES: readonly InstrumentSlide[] = [
  {
    src: regulatoryDossierReviewImg,
    name: "Regulatory Dossier & CTD Review",
    tag: "ICH & Submission Support",
    objectPos: "object-center",
  },
  {
    src: regulatoryComplianceIchImg,
    name: "Regulatory Affairs & Compliance",
    tag: "Quality Documentation & ICH",
    objectPos: "object-center",
  },
];

const HERO_FERMENTATION_SLIDES: readonly InstrumentSlide[] = [
  {
    src: ikaHabitatBioreactorImg,
    name: "IKA HABITAT Bioreactor & HRC 2 Control",
    tag: "Upstream Fermentation Bioreactor",
    objectPos: "object-center",
  },
  {
    src: ikaHabitatControlImg,
    name: "IKA HABITAT Research Control System",
    tag: "Fed-Batch & Process Control",
    objectPos: "object-center",
  },
  {
    src: cytivaAktaStartImg,
    name: "Cytiva ÄKTA start + Frac30",
    tag: "Downstream Protein Purification",
    objectPos: "object-center",
  },
];

function InstrumentFigure({ inst }: { inst: InstrumentSlide }) {
  return (
    <div className="rounded-xl border border-slate-200/90 bg-white overflow-hidden shadow-xs">
      <div className={`aspect-[4/3] overflow-hidden ${inst.bgClass ?? "bg-[#F6F8F7]"}`}>
        <Image
          src={inst.src}
          alt={inst.name}
          className={`w-full h-full ${inst.fit === "contain" ? "object-contain" : "object-cover"} ${
            inst.objectPos ?? "object-center"
          }`}
        />
      </div>
      <div className="px-3 py-2 flex items-center justify-between gap-2 border-t border-slate-100">
        <span className="text-xs font-semibold text-[#111916] truncate">{inst.name}</span>
        <span className="text-[10px] font-semibold uppercase tracking-wider text-[#00A862] shrink-0">
          {inst.tag}
        </span>
      </div>
    </div>
  );
}

export function generateStaticParams() {
  return SERVICE_CATALOG.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) {
    return {
      title: "Service Not Found",
    };
  }
  return {
    title: `${service.title} — Ikesia Biologics`,
    description: service.description,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const isPhysicochemical = service.slug === "physicochemical-characterization";
  const isBioassays = service.slug === "functional-bioassays";
  const isMethodQualification = service.slug === "method-qualification";
  const isStability = service.slug === "stability";
  const isBiosimilarity = service.slug === "biosimilarity";
  const isRegulatory = service.slug === "regulatory";
  const isFermentation = service.slug === "fermentation";
  const heroSlides = isPhysicochemical
    ? HERO_INSTRUMENT_SLIDES
    : isBioassays
      ? HERO_BIOASSAY_SLIDES
      : isMethodQualification
        ? HERO_METHOD_SLIDES
        : isStability
          ? HERO_STABILITY_SLIDES
          : isBiosimilarity
            ? HERO_BIOSIMILARITY_SLIDES
            : isRegulatory
              ? HERO_REGULATORY_SLIDES
              : isFermentation
                ? HERO_FERMENTATION_SLIDES
                : null;

  return (
    <div>
      {/* RICH JEWEL EMERALD HERO HEADER */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#054E31] via-[#065938] to-[#086B43] text-white py-8 sm:py-10">
        {heroSlides && <InstrumentCarouselClient slides={heroSlides} intervalMs={3500} />}
        <div className="container-boxed relative z-10">
          <div className="max-w-3xl space-y-4">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="px-3 py-1 rounded-full bg-white/10 border border-white/20 text-xs font-semibold text-[#1CD276]">
                {service.divisionLabel}
              </span>
              <span className="px-3 py-1 rounded-full bg-white/10 border border-white/20 text-xs font-medium text-white">
                {service.techniqueCode} • {service.tagCode}
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-bold leading-tight text-white drop-shadow-xs">
              {service.title}
            </h1>

            <p className="text-base sm:text-lg text-emerald-50/95 leading-relaxed font-normal drop-shadow-xs">
              {service.description}
            </p>

            <div className="flex flex-wrap gap-3.5 pt-2">
              <Link
                href={`/contact?service=${encodeURIComponent(service.title)}`}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#00A862] hover:bg-[#00874E] text-white font-semibold text-sm transition-colors shadow-sm"
              >
                Request Study Proposal
                <ArrowRightIcon className="w-4 h-4" />
              </Link>
              <Link
                href={SITE_CONFIG.appointmentPath}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-white/30 hover:bg-white/10 text-white font-semibold text-sm transition-colors"
              >
                Schedule Scientific Call
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* MAIN TECHNICAL SCOPE */}
      <section className="py-16 bg-white">
        <div className="container-boxed">
          <div className="max-w-5xl space-y-8">
            <div className="space-y-2">
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#ECFDF5] border border-emerald-200/70 text-xs font-semibold text-[#00A862]">
                Detailed Technical Scope
              </span>
              <h2 className="text-2xl sm:text-3xl font-semibold text-[#111916]">
                Methods, <span className="text-[#00A862]">Workflows</span> &amp; Analytical
                Parameters
              </h2>
            </div>

            <div className="space-y-5">
              {service.scopeGroups.map((group, idx) => {
                if (isPhysicochemical && idx === 1) return null;
                const isFirstVisual = isPhysicochemical && idx === 0;
                const isBioassayVisual = isBioassays && idx === 0;
                const isHosDuo = isPhysicochemical && idx === 2;
                const methodGroupVisual = isMethodQualification
                  ? idx === 0
                    ? HERO_METHOD_SLIDES[0]
                    : idx === 1
                      ? HERO_METHOD_SLIDES[2]
                      : null
                  : null;
                const hasSideVisual =
                  isFirstVisual || isBioassayVisual || methodGroupVisual !== null;
                return (
                  <div
                    key={group.heading}
                    className="rounded-2xl bg-[#F6F8F7] border border-slate-200/80 p-6 sm:p-7 space-y-5"
                  >
                    <div
                      className={
                        hasSideVisual
                          ? "grid grid-cols-1 md:grid-cols-12 gap-6 items-center"
                          : undefined
                      }
                    >
                      {isFirstVisual && (
                        <div className="md:col-span-5">
                          <InstrumentFigure inst={DISTRIBUTED_INSTRUMENTS[2]} />
                        </div>
                      )}
                      {isBioassayVisual && (
                        <div className="md:col-span-5">
                          <InstrumentFigure inst={HERO_BIOASSAY_SLIDES[2]} />
                        </div>
                      )}
                      {methodGroupVisual && (
                        <div className="md:col-span-5">
                          <InstrumentFigure inst={methodGroupVisual} />
                        </div>
                      )}
                      <div className={hasSideVisual ? "md:col-span-7 space-y-4" : "space-y-4"}>
                        <h3 className="text-lg font-semibold text-[#111916]">{group.heading}</h3>
                        <ul className="space-y-3">
                          {group.points.map((point) => (
                            <li
                              key={point}
                              className="flex items-start gap-3 text-sm text-[#111916] leading-relaxed"
                            >
                              <CheckCircleIcon className="w-5 h-5 text-[#00A862] shrink-0 mt-0.5" />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                        {isFirstVisual && service.scopeGroups[1] && (
                          <div className="pt-4 border-t border-slate-200/80 space-y-4">
                            <h3 className="text-lg font-semibold text-[#111916]">
                              {service.scopeGroups[1].heading}
                            </h3>
                            <ul className="space-y-3">
                              {service.scopeGroups[1].points.map((point) => (
                                <li
                                  key={point}
                                  className="flex items-start gap-3 text-sm text-[#111916] leading-relaxed"
                                >
                                  <CheckCircleIcon className="w-5 h-5 text-[#00A862] shrink-0 mt-0.5" />
                                  <span>{point}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    </div>

                    {isHosDuo && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                        <InstrumentFigure inst={DISTRIBUTED_INSTRUMENTS[1]} />
                        <InstrumentFigure inst={DISTRIBUTED_INSTRUMENTS[0]} />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
              <div
                className={
                  isPhysicochemical ||
                  isMethodQualification ||
                  isBiosimilarity ||
                  isRegulatory ||
                  isFermentation
                    ? "grid grid-cols-1 md:grid-cols-12 gap-5 items-center"
                    : "space-y-3"
                }
              >
                <div
                  className={
                    isPhysicochemical ||
                    isMethodQualification ||
                    isBiosimilarity ||
                    isRegulatory ||
                    isFermentation
                      ? "md:col-span-7 space-y-3"
                      : "space-y-3"
                  }
                >
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#00A862]">
                    <FlaskIcon className="w-4 h-4" />
                    Instrumentation &amp; Platforms
                  </div>
                  {isPhysicochemical ? (
                    <h3 className="text-xl sm:text-2xl font-semibold text-[#111916]">
                      AUC-based Structural Elucidation
                    </h3>
                  ) : (
                    <p className="text-sm sm:text-base font-medium text-[#111916] leading-relaxed">
                      {service.instruments}
                    </p>
                  )}
                </div>
                {isPhysicochemical && (
                  <div className="md:col-span-5">
                    <InstrumentFigure inst={DISTRIBUTED_INSTRUMENTS[3]} />
                  </div>
                )}
                {isMethodQualification && (
                  <div className="md:col-span-5">
                    <InstrumentFigure inst={HERO_METHOD_SLIDES[1]} />
                  </div>
                )}
                {isBiosimilarity && (
                  <div className="md:col-span-5">
                    <InstrumentFigure inst={HERO_BIOSIMILARITY_SLIDES[1]} />
                  </div>
                )}
                {isRegulatory && (
                  <div className="md:col-span-5">
                    <InstrumentFigure inst={HERO_REGULATORY_SLIDES[1]} />
                  </div>
                )}
                {isFermentation && (
                  <div className="md:col-span-5">
                    <InstrumentFigure inst={HERO_FERMENTATION_SLIDES[2]} />
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
