import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRightIcon,
  CheckCircleIcon,
  FlaskIcon,
  PhoneIcon,
  ShieldIcon,
} from "@/components/Icons";
import InstrumentCarouselClient, {
  type InstrumentSlide,
} from "@/components/InstrumentCarouselClient";
import {
  ASSAY_CAPABILITIES,
  getServiceBySlug,
  SERVICE_CATALOG,
  SITE_CONFIG,
} from "@/data/siteData";
import aboutLabImg from "../../../../public/images/about-lab.png";
import bioassaysImg from "../../../../public/images/bioassays.jpg";
import characterizationImg from "../../../../public/images/characterization.png";
import agilent1290UhplcImg from "../../../../public/images/instruments/agilent-1290-uhplc.jpg";
import agilentInfinityLabHplcImg from "../../../../public/images/instruments/agilent-infinitylab-hplc.jpg";
import cytivaAktaStartImg from "../../../../public/images/instruments/cytiva-akta-start.jpg";
import cytivaBiacore1kImg from "../../../../public/images/instruments/cytiva-biacore-1k.jpg";
import haierBiomedicalImg from "../../../../public/images/instruments/haier-biomedical.png";
import ikaHabitatBioreactorImg from "../../../../public/images/instruments/ika-habitat-bioreactor.jpg";
import ikaHabitatControlImg from "../../../../public/images/instruments/ika-habitat-control.jpg";
import jascoFp8350Img from "../../../../public/images/instruments/jasco-fp8350.jpg";
import jascoFtir4xImg from "../../../../public/images/instruments/jasco-ftir-4x.jpg";
import jascoJ815CdImg from "../../../../public/images/instruments/jasco-j815-cd.jpg";
import optimaAucConsoleImg from "../../../../public/images/instruments/optima-auc-console.jpg";
import optimaAucFrontImg from "../../../../public/images/instruments/optima-auc-front.jpg";
import optimaAucImg from "../../../../public/images/instruments/optima-auc.jpg";
import regulatoryComplianceIchImg from "../../../../public/images/instruments/regulatory-compliance-ich.jpg";
import regulatoryDossierReviewImg from "../../../../public/images/instruments/regulatory-dossier-review.jpg";
import spectramaxId5Img from "../../../../public/images/instruments/spectramax-id5.jpg";
import stabilityChambersSuiteImg from "../../../../public/images/instruments/stability-chambers-suite.jpg";
import watersArcWyattMalsImg from "../../../../public/images/instruments/waters-arc-wyatt-mals.jpg";
import zetasizerAdvanceImg from "../../../../public/images/instruments/zetasizer-advance.jpg";
import zetasizerTopImg from "../../../../public/images/instruments/zetasizer-top.jpg";

const SERVICE_IMAGES = {
  characterization: characterizationImg,
  bioassays: bioassaysImg,
  lab: aboutLabImg,
};

const HERO_INSTRUMENT_SLIDES: readonly InstrumentSlide[] = [
  {
    src: optimaAucImg,
    name: "Beckman Coulter Optima AUC",
    tag: "Analytical Ultracentrifugation",
    objectPos: "object-center",
  },
  {
    src: zetasizerAdvanceImg,
    name: "Malvern Zetasizer Advance",
    tag: "DLS / Light Scattering",
    objectPos: "object-[center_65%]",
  },
  {
    src: jascoJ815CdImg,
    name: "JASCO J-815 CD Spectrometer",
    tag: "Circular Dichroism",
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
    src: zetasizerTopImg,
    name: "Malvern Zetasizer Advance Pro",
    tag: "Dynamic Light Scattering",
    objectPos: "object-[center_55%]",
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
  const relatedAssays = ASSAY_CAPABILITIES.filter((assay) =>
    service.relatedAssayIds.includes(assay.id)
  );
  const siblingServices = SERVICE_CATALOG.filter((item) => item.slug !== service.slug).slice(
    0,
    3
  );

  return (
    <div>
      {/* RICH JEWEL EMERALD HERO HEADER */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#054E31] via-[#065938] to-[#086B43] text-white py-8 sm:py-10">
        {heroSlides ? (
          <InstrumentCarouselClient slides={heroSlides} intervalMs={3500} />
        ) : (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.06)_1px,transparent_1px)] bg-[size:56px_100%]"
          />
        )}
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

            <h1 className="text-3xl sm:text-5xl font-bold leading-tight text-white drop-shadow-xs">
              {service.title}
            </h1>

            <p className="text-base sm:text-lg text-emerald-50/95 leading-relaxed font-light drop-shadow-xs">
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

      {/* MAIN TECHNICAL SCOPE + SIDEBAR */}
      <section className="py-16 bg-white">
        <div className="container-boxed grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Detailed Scope & Related Assays */}
          <div className="lg:col-span-8 space-y-8">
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
                const isFirstVisual = isPhysicochemical && idx === 0;
                const isHosDuo = isPhysicochemical && idx === 2;
                const methodGroupVisual = isMethodQualification
                  ? idx === 0
                    ? HERO_METHOD_SLIDES[0]
                    : idx === 1
                      ? HERO_METHOD_SLIDES[2]
                      : null
                  : null;
                const hasSideVisual = isFirstVisual || methodGroupVisual !== null;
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
                          <InstrumentFigure inst={DISTRIBUTED_INSTRUMENTS[0]} />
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
                      </div>
                    </div>

                    {isHosDuo && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                        <InstrumentFigure inst={DISTRIBUTED_INSTRUMENTS[1]} />
                        <InstrumentFigure inst={DISTRIBUTED_INSTRUMENTS[2]} />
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
                  <p className="text-sm sm:text-base font-medium text-[#111916] leading-relaxed">
                    {service.instruments}
                  </p>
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

            {relatedAssays.length > 0 && (
              <div className="space-y-4 pt-2">
                <h3 className="text-xl font-semibold text-[#111916]">
                  Linked Assay &amp; Capability Modules
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {relatedAssays.map((assay) => (
                    <div
                      key={assay.id}
                      className="rounded-2xl border border-slate-200 bg-[#F6F8F7] p-5 space-y-2.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-[#00A862]">
                          {assay.categoryLabel}
                        </span>
                        <span className="px-2 py-0.5 rounded-md bg-white border border-slate-200 text-[11px] font-semibold text-[#111916]">
                          {assay.techniqueCode}
                        </span>
                      </div>
                      <h4 className="text-base font-semibold text-[#111916]">{assay.name}</h4>
                      <p className="text-xs text-[#5A6560] leading-relaxed">{assay.summary}</p>
                      <Link
                        href={`/products?category=${assay.category}`}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#00A862] hover:text-[#00874E] pt-1"
                      >
                        Inspect in Assay Matrix
                        <ArrowRightIcon className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Sticky Sidebar */}
          <aside className="lg:col-span-4 space-y-5 lg:sticky lg:top-28">
            {isPhysicochemical ? (
              <InstrumentFigure inst={DISTRIBUTED_INSTRUMENTS[4]} />
            ) : isMethodQualification ? (
              <InstrumentFigure inst={HERO_METHOD_SLIDES[3]} />
            ) : isStability ? (
              <InstrumentFigure inst={HERO_STABILITY_SLIDES[0]} />
            ) : isBiosimilarity ? (
              <InstrumentFigure inst={HERO_BIOSIMILARITY_SLIDES[0]} />
            ) : isRegulatory ? (
              <InstrumentFigure inst={HERO_REGULATORY_SLIDES[0]} />
            ) : isFermentation ? (
              <InstrumentFigure inst={HERO_FERMENTATION_SLIDES[0]} />
            ) : (
              <div className="rounded-2xl border border-slate-200 bg-[#F6F8F7] p-2">
                <Image
                  src={SERVICE_IMAGES[service.imageKey]}
                  alt={service.title}
                  className="w-full h-52 object-cover rounded-xl"
                />
              </div>
            )}

            <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4 shadow-xs">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#00A862]">
                <ShieldIcon className="w-4 h-4" />
                Study Deliverables
              </div>
              <ul className="space-y-2.5 text-sm text-[#5A6560]">
                {service.deliverables.map((del) => (
                  <li key={del} className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#00A862] mt-2 shrink-0" />
                    <span>{del}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-3 shadow-xs">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#111916]">
                Supported Modalities
              </p>
              <div className="flex flex-wrap gap-2">
                {service.modalities.map((mol) => (
                  <Link
                    key={mol}
                    href={`/services?modality=${encodeURIComponent(mol)}`}
                    className="px-3 py-1 rounded-full bg-[#F6F8F7] border border-slate-200 hover:border-[#00A862] text-xs font-medium text-[#111916] hover:text-[#00A862] transition-colors"
                  >
                    {mol}
                  </Link>
                ))}
              </div>
            </div>

            <div className="rounded-2xl bg-gradient-to-br from-[#054E31] to-[#086B43] text-white p-6 space-y-4">
              <h3 className="text-lg font-semibold">Discuss This Service</h3>
              <p className="text-xs text-emerald-50/85 leading-relaxed font-light">
                Speak directly with our Electronic City Phase-1 leads ({SITE_CONFIG.phone}) for
                study timelines and regulatory scope.
              </p>
              <div className="space-y-2.5">
                <Link
                  href={`/contact?service=${encodeURIComponent(service.title)}`}
                  className="inline-flex items-center justify-center gap-2 w-full py-2.5 px-5 rounded-xl bg-[#00A862] hover:bg-[#00874E] text-white text-sm font-semibold transition-colors"
                >
                  Request Study Proposal
                  <ArrowRightIcon className="w-4 h-4" />
                </Link>
                <a
                  href={SITE_CONFIG.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 w-full py-2.5 px-5 rounded-xl border border-white/25 hover:bg-white/10 text-white text-sm font-semibold transition-colors"
                >
                  <PhoneIcon className="w-4 h-4 text-[#1CD276]" />
                  WhatsApp Scientific Team
                </a>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* SIBLING SERVICES STRIP */}
      <section className="py-14 bg-[#F6F8F7] border-t border-slate-200/80">
        <div className="container-boxed space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-[#00A862]">
                Continue Exploring
              </span>
              <h2 className="text-2xl sm:text-3xl font-semibold text-[#111916]">
                Other Development Services
              </h2>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white border border-slate-200 hover:border-[#00A862] text-sm font-semibold text-[#111916] transition-colors"
            >
              Browse All 9 Services
              <ArrowRightIcon className="w-4 h-4 text-[#00A862]" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {siblingServices.map((other) => (
              <Link
                key={other.slug}
                href={`/services/${other.slug}`}
                className="group rounded-2xl bg-white border border-slate-200/90 hover:border-[#00A862] p-6 flex flex-col justify-between space-y-4 transition-all shadow-xs"
              >
                <div className="space-y-2">
                  <span className="text-xs font-semibold text-[#00A862]">
                    {other.divisionLabel}
                  </span>
                  <h3 className="text-lg font-semibold text-[#111916] group-hover:text-[#00A862] transition-colors">
                    {other.title}
                  </h3>
                  <p className="text-xs text-[#5A6560] leading-relaxed">{other.shortDesc}</p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#00A862]">
                  Open Service Page
                  <ArrowRightIcon className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
