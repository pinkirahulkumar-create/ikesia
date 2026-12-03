import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon, ShieldIcon } from "@/components/Icons";
import { SITE_CONFIG } from "@/data/siteData";
import aboutLabImg from "../../../public/images/about-lab.png";
import drSawrajImg from "../../../public/images/dr-sawraj-singh.jpg";
import rekhaImg from "../../../public/images/rekha.jpg";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Ikesia Biologics Pvt. Ltd., our Bangalore Bio-Innovation Centre & Electronic City facilities, leadership, and biotherapeutic R&D expertise.",
};

const LEADER_IMAGES = {
  sawraj: drSawrajImg,
  rekha: rekhaImg,
};

export default function AboutPage() {
  return (
    <div>
      <section className="relative overflow-hidden bg-gradient-to-br from-[#054E31] via-[#065938] to-[#086B43] text-white py-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.06)_1px,transparent_1px)] bg-[size:56px_100%]"
        />
        <div className="container-boxed relative z-10 space-y-4 max-w-3xl">
          <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-white/10 border border-white/20 text-xs font-semibold text-[#1CD276]">
            About Ikesia Biologics
          </span>
          <h1 className="text-4xl sm:text-5xl font-bold leading-tight">
            State-of-the-art <span className="text-[#1CD276]">biologics</span> development services
            from Bengaluru.
          </h1>
          <p className="text-base text-emerald-50/90 leading-relaxed font-light">
            {SITE_CONFIG.description}
          </p>
        </div>
      </section>

      <section id="facilities" className="py-16 bg-white scroll-mt-24">
        <div className="container-boxed space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-4">
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#ECFDF5] border border-emerald-200/70 text-xs font-semibold text-[#00A862]">
                Integrated R&amp;D Organization
              </span>
              <h2 className="text-3xl font-semibold text-[#111916]">
                Expediting novel and biosimilar therapeutics from discovery to supply
              </h2>
              <p className="text-sm sm:text-base text-[#5A6560] leading-relaxed">
                Ikesia Biologics is an integrated research and development organization providing a
                wide range of scientific services—from early drug discovery and development through
                commercial supply. We offer multidisciplinary expertise across biologics
                characterization, fermentation upscaling, and downstream purification.
              </p>
              <p className="text-sm sm:text-base text-[#5A6560] leading-relaxed">
                Situated in India&apos;s biotech hub of Bangalore with laboratory space at the
                Bangalore Bio-Innovation Centre (BBC) and Electronic City Phase-1, we also develop
                in-house biosimilars and novel antibodies alongside client CRO programs.
              </p>
              <div className="pt-2">
                <a
                  href={SITE_CONFIG.instrumentsPdfPath}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#ECFDF5] border border-emerald-200 text-sm font-semibold text-[#00A862] hover:border-[#00A862] transition-colors"
                >
                  Open BBC Instruments Brochure (PDF)
                  <ArrowRightIcon className="w-4 h-4" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="bg-[#F6F8F7] border border-slate-200 rounded-2xl p-2.5">
                <Image
                  src={aboutLabImg}
                  alt="Ikesia Biologics laboratory facilities"
                  className="w-full h-auto rounded-xl object-cover"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {SITE_CONFIG.locations.map((loc, idx) => (
              <div
                key={loc.city}
                className="rounded-2xl bg-[#F6F8F7] border border-slate-200/80 p-6 space-y-2"
              >
                <p className="text-xs font-semibold text-[#00A862]">
                  0{idx + 1} • {loc.role}
                </p>
                <h3 className="text-lg font-semibold text-[#111916]">{loc.city}</h3>
                <p className="text-xs sm:text-sm text-[#5A6560] leading-relaxed">{loc.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        id="leadership"
        className="py-16 bg-[#F6F8F7] border-y border-slate-200/80 scroll-mt-24"
      >
        <div className="container-boxed space-y-8">
          <div className="max-w-2xl space-y-2.5">
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-white border border-slate-200 text-xs font-semibold text-[#00A862]">
              Leadership — Led By Passionate Experts
            </span>
            <h2 className="text-3xl font-semibold text-[#111916]">
              Decades of leadership across pharma &amp; biopharma
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SITE_CONFIG.leaders.map((leader) => (
              <div
                key={leader.name}
                className="rounded-2xl bg-white border border-slate-200/90 p-7 space-y-4 shadow-xs"
              >
                <div className="flex items-start gap-5">
                  <div className="w-24 h-28 shrink-0 overflow-hidden rounded-2xl border border-slate-200 bg-[#F6F8F7]">
                    <Image
                      src={LEADER_IMAGES[leader.imageKey]}
                      alt={leader.name}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[#00A862]">{leader.role}</p>
                    <h3 className="text-2xl font-semibold text-[#111916] mt-1">{leader.name}</h3>
                    <p className="text-xs font-medium text-[#475550] mt-1">{leader.credentials}</p>
                    <p className="text-xs text-[#5A6560] mt-0.5">{leader.experience}</p>
                  </div>
                </div>
                <p className="text-sm text-[#5A6560] leading-relaxed pt-3 border-t border-slate-100">
                  {leader.bio}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="regulatory" className="py-16 bg-white scroll-mt-24">
        <div className="container-boxed grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-4">
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#ECFDF5] border border-emerald-200/70 text-xs font-semibold text-[#00A862]">
              Scientific Excellence &amp; Regulatory Support
            </span>
            <h2 className="text-3xl font-semibold text-[#111916]">
              Cutting-edge analytical datasets built for regulatory confidence
            </h2>
            <p className="text-sm sm:text-base text-[#5A6560] leading-relaxed">
              Our analytical and bioassay workflows support method development and qualification,
              reference standard qualification, stability and forced degradation pathways,
              biosimilarity comparability, and direct technical responses to regulatory agency
              queries.
            </p>
          </div>
          <div className="lg:col-span-5 space-y-3">
            {SITE_CONFIG.qualityStandards.map((item) => (
              <div
                key={item.code}
                className="flex items-start gap-3 p-4 rounded-2xl bg-[#F6F8F7] border border-slate-200/80"
              >
                <ShieldIcon className="w-5 h-5 text-[#00A862] shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-[#111916]">
                    {item.code} — {item.title}
                  </p>
                  <p className="text-xs text-[#5A6560]">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="container-boxed pt-12 flex flex-wrap gap-3.5">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#00A862] hover:bg-[#00874E] text-white text-sm font-semibold transition-colors shadow-xs"
          >
            Partner with our team
            <ArrowRightIcon className="w-4 h-4" />
          </Link>
          <Link
            href={SITE_CONFIG.appointmentPath}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-slate-200 text-[#111916] hover:border-[#00A862] text-sm font-semibold transition-colors"
          >
            Book Appointment
          </Link>
        </div>
      </section>
    </div>
  );
}
