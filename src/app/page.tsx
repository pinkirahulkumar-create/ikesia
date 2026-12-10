import Link from "next/link";
import {
  ArrowRightIcon,
  FactoryIcon,
  FlaskIcon,
  LeafIcon,
  MailIcon,
  PhoneIcon,
  ShieldIcon,
} from "@/components/Icons";
import { CAPABILITIES, PORTFOLIO_CATEGORIES, SITE_CONFIG } from "@/data/siteData";

const CAPABILITY_ICONS = [FlaskIcon, LeafIcon, FactoryIcon, ShieldIcon];

export default function HomePage() {
  return (
    <>
      {/* 1. HERO SECTION (Rich Jewel Emerald Gradient + Crisp Grid + 3 Quick Pillar Cards) */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#054E31] via-[#065938] to-[#086B43] text-white py-6 sm:py-9 lg:py-11">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.06)_1px,transparent_1px)] bg-[size:56px_100%]"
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

      {/* 2. 4 CORE CAPABILITIES + VIEW ALL SERVICES */}
      <section className="py-12 sm:py-14 bg-white">
        <div className="container-boxed space-y-8">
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

      {/* VIBRANT EMERALD CTA BANNER */}
      <section className="py-10 sm:py-12 bg-[#F6F8F7] border-t border-slate-200/80">
        <div className="container-boxed">
          <div className="rounded-3xl bg-gradient-to-r from-[#00A862] to-[#00874E] text-white p-7 sm:p-10 shadow-lg flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 sm:gap-8">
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
        </div>
      </section>
    </>
  );
}
