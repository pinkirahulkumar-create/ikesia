import Image from "next/image";
import Link from "next/link";
import BiologicsHubAnimation from "@/components/BiologicsHubAnimation";
import FaqAccordion from "@/components/FaqAccordion";
import InstrumentCarouselClient from "@/components/InstrumentCarouselClient";
import {
  ArrowRightIcon,
  FactoryIcon,
  FlaskIcon,
  LeafIcon,
  MailIcon,
  PhoneIcon,
  ShieldIcon,
} from "@/components/Icons";
import {
  CAPABILITIES,
  FAQS,
  MOLECULE_CLASSES,
  PORTFOLIO_CATEGORIES,
  SERVICES,
  SITE_CONFIG,
  WHY_IKESIA,
} from "@/data/siteData";
import aboutLabImg from "../../public/images/about-lab.png";
import characterizationImg from "../../public/images/characterization.png";
import ikesiaFacilityImg from "../../public/images/ikesia-facility-entrance.jpg";

const CAPABILITY_ICONS = [FlaskIcon, LeafIcon, FactoryIcon, ShieldIcon];

export default function HomePage() {
  return (
    <>
      {/* 1. HERO SECTION (Rich Jewel Emerald Gradient + Crisp Grid + 3 Quick Pillar Cards) */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#054E31] via-[#065938] to-[#086B43] text-white py-6 sm:py-9 lg:py-11">
        <InstrumentCarouselClient
          overlayClass="bg-gradient-to-r from-[#043622]/60 via-[#054E31]/25 to-transparent"
          slides={[
            {
              src: ikesiaFacilityImg,
              name: "Ikesia Biologics Pvt. Ltd.",
              tag: "Electronic City Phase-1 • Bengaluru",
              objectPos: "object-center",
            },
          ]}
        />
        <div className="pointer-events-none absolute -top-28 -left-24 w-96 h-96 rounded-full bg-[#1CD276]/15 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 right-0 w-[28rem] h-[28rem] rounded-full bg-[#00A862]/20 blur-3xl" />

        <div className="container-boxed relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-12 items-center">
          <div className="lg:col-span-7 space-y-4 sm:space-y-6">
            <span className="inline-flex items-center gap-2 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full bg-white/10 border border-white/20 text-[11px] sm:text-xs font-medium tracking-wide text-[#1CD276]">
              Bengaluru • Electronic City Phase-1
            </span>

            <h1 className="text-[28px] sm:text-5xl lg:text-[54px] font-bold leading-[1.15] sm:leading-[1.1] tracking-tight">
              State-of-the-art{" "}
              <span className="text-[#1CD276]">biologics</span>{" "}
              development services.
            </h1>

            <p className="text-sm sm:text-lg text-emerald-50/90 leading-relaxed max-w-2xl font-light">
              Ikesia Biologics delivers analytical characterization, cell-based bioassays,
              fermentation upscaling, and downstream purification from India&apos;s biotech hub—
              advancing biosimilars, novel antibodies, peptides, and complex molecules.
            </p>

            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3.5 pt-1">
              <Link
                href="/services"
                className="inline-flex items-center gap-2 px-4 py-2.5 sm:px-6 sm:py-3 rounded-xl bg-[#00A862] hover:bg-[#00874E] text-white font-semibold text-sm transition-colors shadow-sm"
              >
                Explore Services
                <ArrowRightIcon className="w-4 h-4" />
              </Link>
              <Link
                href="/products"
                className="inline-flex items-center gap-2 px-4 py-2.5 sm:px-6 sm:py-3 rounded-xl border border-white/30 hover:bg-white/10 text-white font-semibold text-sm transition-colors"
              >
                Assay Capabilities
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-3 sm:space-y-3.5">
            {PORTFOLIO_CATEGORIES.map((cat, idx) => (
              <Link
                key={cat.slug}
                href={`/products?category=${cat.slug}`}
                className="group block rounded-2xl bg-white/10 hover:bg-white/15 border border-white/20 hover:border-[#1CD276]/70 p-4 sm:p-5 transition-all backdrop-blur-sm"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-1.5">
                    <span className="text-xs font-semibold text-[#1CD276]">
                      0{idx + 1} • {cat.badge}
                    </span>
                    <h2 className="text-lg font-semibold text-white group-hover:text-[#1CD276] transition-colors">
                      {cat.title}
                    </h2>
                    <p className="text-xs text-emerald-50/85 leading-relaxed font-light">
                      {cat.subtitle}
                    </p>
                  </div>
                  <div className="w-9 h-9 rounded-xl bg-white/10 group-hover:bg-[#00A862] text-[#1CD276] group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
                    <ArrowRightIcon className="w-4 h-4" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 2. ABOUT & 4 CORE CAPABILITIES + LAB VISUALS */}
      <section className="py-12 sm:py-16 lg:py-20 bg-white">
        <div className="container-boxed space-y-8 sm:space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center">
            <div className="lg:col-span-6 space-y-4">
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#ECFDF5] border border-emerald-200/70 text-xs font-semibold text-[#00A862]">
                Core Specialties
              </span>
              <h2 className="text-2xl sm:text-4xl font-semibold text-[#111916] leading-tight">
                Analytical rigor from{" "}
                <span className="text-[#00A862]">early clone screening</span> to dossier release.
              </h2>
              <p className="text-sm sm:text-base text-[#5A6560] leading-relaxed">
                Operating out of Electronic City Phase-1, Bengaluru, our team supports large and
                small molecule characterization alongside in-house biosimilar and novel antibody
                pipelines.
              </p>
              <div className="pt-1">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#00A862] hover:text-[#00874E]"
                >
                  Read our story &amp; lab profile
                  <ArrowRightIcon className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-2xl border border-slate-200 bg-[#F6F8F7] p-2">
                <Image
                  src={aboutLabImg}
                  alt="Ikesia Biologics analytical research and biotherapeutic laboratory"
                  priority
                  className="w-full h-52 object-cover rounded-xl"
                />
              </div>
              <div className="rounded-2xl border border-slate-200 bg-[#F6F8F7] p-2">
                <Image
                  src={characterizationImg}
                  alt="Biologics characterization, fermentation upscaling, and downstream workflows"
                  className="w-full h-52 object-cover rounded-xl"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {CAPABILITIES.map((cap, idx) => {
              const Icon = CAPABILITY_ICONS[idx % CAPABILITY_ICONS.length];
              return (
                <Link
                  key={cap.title}
                  href={cap.href}
                  className="group rounded-2xl bg-white border border-slate-200/90 hover:border-[#00A862] hover:shadow-md p-5 sm:p-6 flex flex-col justify-between space-y-4 transition-all shadow-xs"
                >
                  <div className="space-y-3 sm:space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="w-10 h-10 rounded-xl bg-[#ECFDF5] border border-emerald-200/60 flex items-center justify-center text-[#00A862]">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-xs font-semibold text-[#5A6560]">0{idx + 1}</span>
                    </div>
                    <h3 className="text-lg font-semibold text-[#111916] group-hover:text-[#00A862] transition-colors">
                      {cap.title}
                    </h3>
                    <p className="text-sm text-[#5A6560] leading-relaxed">{cap.description}</p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#00A862]">
                    Explore Service
                    <ArrowRightIcon className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </Link>
              );
            })}
          </div>

          <div className="flex justify-center">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#00A862] hover:bg-[#00874E] text-white text-sm font-semibold transition-colors shadow-xs"
            >
              View All Services
              <ArrowRightIcon className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 3. BIOTHERAPEUTIC PORTFOLIO PLATFORMS (3 CARDS) */}
      <section className="py-12 sm:py-16 lg:py-20 bg-[#F6F8F7] border-y border-slate-200/80">
        <div className="container-boxed space-y-7 sm:space-y-10">
          <div className="max-w-2xl space-y-2.5">
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-white border border-slate-200 text-xs font-semibold text-[#00A862]">
              Integrated Platforms
            </span>
            <h2 className="text-2xl sm:text-4xl font-semibold text-[#111916]">
              Biotherapeutic Portfolio &amp;{" "}
              <span className="text-[#00A862]">Characterization</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
            {PORTFOLIO_CATEGORIES.map((cat) => (
              <div
                key={cat.slug}
                className="rounded-2xl bg-white border border-slate-200/90 hover:border-[#00A862] p-5 sm:p-7 flex flex-col justify-between space-y-5 sm:space-y-6 transition-all shadow-xs hover:shadow-md"
              >
                <div className="space-y-3">
                  <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#ECFDF5] border border-emerald-200/60 text-xs font-semibold text-[#054E31]">
                    {cat.badge}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-semibold text-[#111916]">{cat.title}</h3>
                  <p className="text-xs font-medium text-[#00A862]">{cat.subtitle}</p>
                  <p className="text-sm text-[#5A6560] leading-relaxed">{cat.description}</p>
                </div>

                <Link
                  href={`/products?category=${cat.slug}`}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#00A862] hover:text-[#00874E]"
                >
                  View Assays &amp; Methods
                  <ArrowRightIcon className="w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. SPECIALIZED SERVICE DIVISIONS (3 CARDS) */}
      <section className="py-12 sm:py-16 lg:py-20 bg-white">
        <div className="container-boxed space-y-8 sm:space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6">
            <div className="max-w-2xl space-y-3">
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#ECFDF5] border border-emerald-200/70 text-xs font-semibold text-[#00A862]">
                Service Divisions
              </span>
              <h2 className="text-2xl sm:text-4xl font-semibold text-[#111916]">
                Integrated analytical &amp; bioprocess execution.
              </h2>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-slate-200 hover:border-[#00A862] text-sm font-semibold text-[#111916] shrink-0 transition-colors"
            >
              All 9 Services Explorer
              <ArrowRightIcon className="w-4 h-4 text-[#00A862]" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
            {SERVICES.map((service, idx) => (
              <div
                key={service.id}
                className="rounded-2xl bg-white border border-slate-200/90 hover:border-[#00A862] p-5 sm:p-7 flex flex-col justify-between space-y-5 sm:space-y-6 shadow-xs transition-all"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                    <span className="px-2.5 py-1 rounded-lg bg-[#ECFDF5] text-xs font-semibold text-[#054E31]">
                      DIV 0{idx + 1}
                    </span>
                    <span className="text-xs font-medium text-[#5A6560]">{service.badge}</span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-semibold text-[#111916]">{service.title}</h3>
                  <p className="text-sm text-[#5A6560] leading-relaxed">{service.description}</p>
                  <ul className="space-y-2 pt-2">
                    {service.highlights.map((pt) => (
                      <li key={pt} className="flex items-start gap-2.5 text-sm text-[#111916]">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#00A862] mt-2 shrink-0" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="pt-4 border-t border-slate-100">
                  <Link
                    href={`/services/${
                      service.anchor === "characterization"
                        ? "physicochemical-characterization"
                        : service.anchor === "functional"
                          ? "functional-bioassays"
                          : service.anchor
                    }`}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#00A862] hover:text-[#00874E]"
                  >
                    {service.ctaLabel}
                    <ArrowRightIcon className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. RICH JEWEL EMERALD LAB FOOTPRINT + MOLECULE CLASSES + QUALITY STANDARDS */}
      <section className="py-12 sm:py-16 lg:py-20 bg-gradient-to-br from-[#054E31] via-[#065938] to-[#086B43] text-white">
        <div className="container-boxed space-y-9 sm:space-y-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center">
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-white/20 bg-white/10 p-2">
                <Image
                  src={characterizationImg}
                  alt="Biologics characterization, fermentation upscaling, and downstream workflows"
                  className="w-full h-auto rounded-xl object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-5 sm:space-y-6">
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-white/10 border border-white/20 text-xs font-semibold text-[#1CD276]">
                We Are Characterization Experts
              </span>
              <h2 className="text-2xl sm:text-4xl font-semibold leading-tight">
                High-throughput technologies supporting global{" "}
                <span className="text-[#1CD276]">biotherapeutic</span> development.
              </h2>
              <p className="text-sm sm:text-base text-emerald-50/85 leading-relaxed font-light">
                Our characterization workflows span primary identity, LC-MS/MS multi-attribute
                monitoring, higher-order biophysics, functional cellular potency, and process
                upscaling.
              </p>

              <div className="space-y-3 pt-1">
                <p className="text-xs font-medium uppercase tracking-wider text-emerald-100/80">
                  Supported Therapeutic Modalities
                </p>
                <div className="flex flex-wrap gap-2">
                  {MOLECULE_CLASSES.map((mol) => (
                    <Link
                      key={mol}
                      href={`/services?modality=${encodeURIComponent(mol)}`}
                      className="px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-[#00A862] border border-white/20 text-xs font-medium text-white transition-colors"
                    >
                      {mol}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
            {SITE_CONFIG.qualityStandards.map((std) => (
              <div
                key={std.code}
                className="rounded-2xl bg-[#043A24]/70 border border-white/15 p-5 sm:p-6 space-y-2"
              >
                <div className="flex items-center gap-2">
                  <ShieldIcon className="w-4 h-4 text-[#1CD276] shrink-0" />
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#1CD276]">
                    {std.code}
                  </span>
                </div>
                <h3 className="text-base font-semibold text-white">{std.title}</h3>
                <p className="text-xs text-emerald-50/85 leading-relaxed font-light">{std.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INTERACTIVE 3-MODE SCIENTIFIC WORKBENCH */}
      <BiologicsHubAnimation />

      {/* 6. WHY IKESIA BIOLOGICS (5 CARDS) */}
      <section className="py-12 sm:py-16 lg:py-20 bg-[#F6F8F7] border-t border-slate-200/80">
        <div className="container-boxed space-y-7 sm:space-y-10">
          <div className="max-w-2xl space-y-3">
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-white border border-slate-200 text-xs font-semibold text-[#00A862]">
              Institutional Advantage
            </span>
            <h2 className="text-2xl sm:text-4xl font-semibold text-[#111916] leading-tight">
              Why global teams partner with{" "}
              <span className="text-[#00A862]">Ikesia Biologics</span>
            </h2>
            <p className="text-sm sm:text-base text-[#5A6560] leading-relaxed">
              Built by biopharma practitioners to combine deep analytical instrumentation with fast
              turnaround and direct regulatory accountability.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {WHY_IKESIA.map((item, idx) => (
              <div
                key={item.title}
                className="rounded-2xl bg-white border border-slate-200/90 p-5 sm:p-7 space-y-2.5 sm:space-y-3 shadow-xs"
              >
                <span className="inline-flex items-center px-3 py-1 rounded-lg bg-[#ECFDF5] border border-emerald-200/70 text-xs font-semibold text-[#054E31]">
                  0{idx + 1}
                </span>
                <h3 className="text-lg font-semibold text-[#111916]">{item.title}</h3>
                <p className="text-sm text-[#5A6560] leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. VIBRANT EMERALD CTA BANNER */}
      <section className="py-12 sm:py-16 bg-gradient-to-r from-[#00A862] to-[#00874E] text-white">
        <div className="container-boxed flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 sm:gap-8">
          <div className="space-y-3 max-w-2xl">
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-white/15 text-xs font-semibold text-white">
              Initiate a Study
            </span>
            <h2 className="text-2xl sm:text-4xl font-semibold">
              Accelerate your biotherapeutic characterization.
            </h2>
            <p className="text-sm sm:text-base text-emerald-50 font-light">
              Speak directly with our Bengaluru analytical, bioassay, fermentation, and regulatory
              leads.
            </p>
            <div className="flex flex-wrap gap-3.5 sm:gap-6 pt-1 text-xs text-white/95">
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="inline-flex items-center gap-1.5 hover:underline"
              >
                <MailIcon className="w-4 h-4 text-white" />
                {SITE_CONFIG.email}
              </a>
              <a
                href={`tel:${SITE_CONFIG.phone.replace(/\s+/g, "")}`}
                className="inline-flex items-center gap-1.5 hover:underline"
              >
                <PhoneIcon className="w-4 h-4 text-white" />
                {SITE_CONFIG.phone}
              </a>
            </div>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              href="/contact"
              className="px-5 py-2.5 sm:px-6 sm:py-3 rounded-xl bg-white hover:bg-emerald-50 text-[#054E31] font-semibold text-sm transition-colors shadow-sm"
            >
              Contact Us
            </Link>
            <Link
              href={SITE_CONFIG.appointmentPath}
              className="px-5 py-2.5 sm:px-6 sm:py-3 rounded-xl bg-[#054E31] hover:bg-[#043A24] text-white font-semibold text-sm transition-colors shadow-sm"
            >
              Book Appointment
            </Link>
          </div>
        </div>
      </section>

      {/* 9. FAQS */}
      <section className="py-12 sm:py-16 lg:py-20 bg-white">
        <div className="container-boxed space-y-6 sm:space-y-8 max-w-4xl">
          <div className="space-y-2.5">
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#ECFDF5] border border-emerald-200/70 text-xs font-semibold text-[#00A862]">
              Technical Reference
            </span>
            <h2 className="text-2xl sm:text-3xl font-semibold text-[#111916]">Frequently Asked Questions</h2>
          </div>
          <FaqAccordion items={FAQS} />
        </div>
      </section>
    </>
  );
}
