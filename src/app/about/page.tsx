import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRightIcon,
  CheckCircleIcon,
  FactoryIcon,
  FlaskIcon,
  LeafIcon,
  MapPinIcon,
  ShieldIcon,
} from "@/components/Icons";
import { CAPABILITIES, SITE_CONFIG } from "@/data/siteData";
import aboutLabImg from "../../../public/images/about-lab.png";
import drSawrajImg from "../../../public/images/dr-sawraj-singh.jpg";
import rekhaImg from "../../../public/images/rekha.jpg";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Ikesia Biologics Pvt. Ltd., our Electronic City, Bengaluru facilities, leadership, mission, and biotherapeutic R&D expertise.",
};

const LEADER_IMAGES = {
  sawraj: drSawrajImg,
  rekha: rekhaImg,
};

const MISSION_VISION_VALUES = [
  {
    icon: FlaskIcon,
    iconBg: "text-[#00A862]",
    hoverBorder: "hover:border-[#00A862]",
    title: "Our Mission",
    desc: "To deliver high-precision analytical, biophysical, and cellular characterization datasets that accelerate safe biotherapeutic and biosimilar development.",
  },
  {
    icon: LeafIcon,
    iconBg: "text-[#054E31]",
    hoverBorder: "hover:border-[#054E31]",
    title: "Our Vision",
    desc: "To stand as a globally trusted biopharmaceutical R&D partner from India, recognized for scientific integrity, analytical depth, and rapid turnaround.",
  },
  {
    icon: ShieldIcon,
    iconBg: "text-[#00874E]",
    hoverBorder: "hover:border-[#00874E]",
    title: "Core Values",
    desc: "Our work is guided by scientific rigor, ICH-aligned comparability standards, customer-centric timelines, transparent reporting, and collaboration.",
  },
] as const;

const CAPABILITY_ACCENTS = [
  "bg-[#ECFDF5]",
  "bg-teal-50",
  "bg-emerald-50",
  "bg-green-50",
] as const;

const WHO_WE_SERVE = [
  {
    icon: FlaskIcon,
    badgeBg: "bg-emerald-100 text-[#054E31]",
    label: "Biopharma sponsors developing",
    strong: "Biosimilars & Comparability Dossiers",
  },
  {
    icon: ShieldIcon,
    badgeBg: "bg-teal-100 text-teal-700",
    label: "Teams advancing novel",
    strong: "mAbs, Bispecifics, Peptides & ADCs",
  },
  {
    icon: FactoryIcon,
    badgeBg: "bg-green-100 text-[#00874E]",
    label: "Process groups scaling",
    strong: "Upstream Fermentation & Downstream Purification",
  },
  {
    icon: CheckCircleIcon,
    badgeBg: "bg-emerald-100 text-[#00A862]",
    label: "CMC & analytical leads executing",
    strong: "Method Qualification & Stability Studies",
  },
] as const;

export default function AboutPage() {
  return (
    <div className="bg-[#F6F8F7] pb-14">
      {/* 1. CENTERED HERO BANNER WITH BLURRED ORBS */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#043622] via-[#054E31] to-[#086B43] text-white py-7 sm:py-9 mb-12">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[100%] rounded-full bg-gradient-to-br from-[#1CD276]/20 to-[#00A862]/20 blur-[100px]" />
          <div className="absolute bottom-0 right-0 w-[40%] h-[80%] rounded-full bg-gradient-to-tl from-[#1CD276]/15 to-teal-500/15 blur-[120px]" />
        </div>

        <div className="container-boxed relative z-10 text-center">
          <span className="inline-flex items-center gap-2 py-1.5 px-4 rounded-full bg-[#1CD276]/10 text-[#1CD276] font-semibold text-xs sm:text-sm mb-4 border border-[#1CD276]/25 tracking-wider uppercase">
            <FlaskIcon className="w-3.5 h-3.5" />
            Our Company
          </span>

          <h1 className="text-3xl sm:text-5xl font-bold text-white mb-4 tracking-tight">
            About <span className="text-[#1CD276]">Ikesia Biologics</span>
          </h1>

          <p className="text-base sm:text-lg text-emerald-50/90 max-w-2xl mx-auto font-light leading-relaxed">
            Advancing Biotherapeutic Characterization, Immunogenicity Bioassays &amp; Bioprocessing
            Excellence from Electronic City, Bengaluru.
          </p>
        </div>
      </section>

      {/* 2. CENTERED OUR STORY */}
      <section className="max-w-[1000px] mx-auto px-4 sm:px-6 lg:px-8 mb-12 text-center space-y-6">
        <div>
          <h2 className="text-3xl font-bold text-[#111916] inline-block pb-3 border-b-4 border-[#00A862]">
            Our Story
          </h2>
        </div>

        <p className="text-base sm:text-lg text-[#5A6560] leading-relaxed font-normal">
          {SITE_CONFIG.description} Operating from Electronic City, Phase-1 in Bengaluru, our
          practitioners combine mass spectrometry, biophysical higher-order structure, cell-based
          potency assays, and bioprocess upscaling alongside our in-house biosimilar and novel
          antibody programs—supporting partners from early clone selection through commercial
          dossier supply.
        </p>

        <div className="max-w-3xl mx-auto pt-2 space-y-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-2.5 shadow-xs">
            <Image
              src={aboutLabImg}
              alt="Ikesia Biologics Electronic City Bengaluru analytical laboratory"
              priority
              className="w-full h-64 sm:h-80 rounded-xl object-cover"
            />
          </div>
          <p className="inline-flex items-center justify-center gap-2 text-xs sm:text-sm font-medium text-[#111916]">
            <MapPinIcon className="w-4 h-4 text-[#00A862] shrink-0" />
            <span>{SITE_CONFIG.headOffice.address}</span>
          </p>
        </div>
      </section>

      {/* 3. MISSION, VISION & CORE VALUES (3 CENTERED LARGE-ICON CARDS) */}
      <section className="bg-white border-y border-slate-200 py-12 sm:py-14 mb-12">
        <div className="container-boxed">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-[#111916] mb-4">
              Mission, Vision &amp; Core Values
            </h2>
            <div className="w-24 h-1 bg-[#00A862] mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {MISSION_VISION_VALUES.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className={`bg-[#F6F8F7] p-8 sm:p-10 rounded-2xl border border-slate-200 ${item.hoverBorder} hover:shadow-xl transition-all duration-300 group text-center`}
                >
                  <div
                    className={`w-20 h-20 bg-white rounded-2xl shadow-sm flex items-center justify-center mx-auto mb-6 ${item.iconBg} group-hover:scale-110 transition-transform`}
                  >
                    <Icon className="w-9 h-9" />
                  </div>
                  <h3 className="text-xl font-bold text-[#111916] mb-3">{item.title}</h3>
                  <p className="text-sm sm:text-base text-[#5A6560] leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. WHAT WE DO — SERVICES & CAPABILITIES (QUARTER-CIRCLE CORNER BLOOM CARDS) */}
      <section className="container-boxed mb-14">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-[#111916] mb-4">
            What We Do &ndash; Core Capabilities
          </h2>
          <div className="w-24 h-1 bg-[#00A862] mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {CAPABILITIES.map((cap, idx) => (
            <Link
              key={cap.title}
              href={cap.href}
              className="bg-white p-7 sm:p-8 rounded-2xl shadow-sm border border-slate-200 hover:shadow-md hover:border-[#00A862] transition-all relative overflow-hidden group flex flex-col justify-between space-y-5"
            >
              <div
                aria-hidden="true"
                className={`absolute top-0 right-0 w-24 h-24 ${CAPABILITY_ACCENTS[idx % CAPABILITY_ACCENTS.length]} rounded-bl-full -mr-4 -mt-4 transition-transform group-hover:scale-110`}
              />
              <div className="relative z-10 space-y-2.5">
                <span className="text-xs font-semibold text-[#00A862]">0{idx + 1}</span>
                <h3 className="text-lg font-bold text-[#111916] group-hover:text-[#00A862] transition-colors">
                  {cap.title}
                </h3>
                <p className="text-sm text-[#5A6560] leading-relaxed">{cap.description}</p>
              </div>
              <span className="relative z-10 inline-flex items-center gap-1.5 text-xs font-semibold text-[#00A862]">
                Explore Service
                <ArrowRightIcon className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </span>
            </Link>
          ))}
        </div>

        <div className="text-center pt-8">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#00A862] hover:bg-[#00874E] text-white text-sm font-semibold transition-colors shadow-xs"
          >
            View All 9 Development Services
            <ArrowRightIcon className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* 5. DARK DOT-GRID OUR TEAM & LEADERSHIP */}
      <section
        id="leadership"
        className="bg-gradient-to-br from-[#043622] via-[#054E31] to-[#043622] text-white py-14 sm:py-16 mb-12 relative overflow-hidden scroll-mt-24"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-15 bg-[radial-gradient(#1CD276_1px,transparent_1px)] [background-size:18px_18px]"
        />
        <div className="container-boxed relative z-10">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold mb-3">Our Team &amp; Leadership</h2>
            <p className="text-emerald-100/85 font-light max-w-2xl mx-auto">
              Decades of biopharma industry leadership across NIPER Mohali, IIT Delhi, IIT Bombay,
              Dr. Reddy&apos;s Laboratories, Jubilant, and Biocon Biologics.
            </p>
            <div className="w-24 h-1 bg-[#1CD276] mx-auto rounded-full mt-5" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 max-w-5xl mx-auto">
            {SITE_CONFIG.leaders.map((leader) => (
              <div
                key={leader.name}
                className="bg-white/10 backdrop-blur-sm border border-white/15 p-8 rounded-3xl text-center shadow-2xl flex flex-col items-center"
              >
                <div className="relative inline-block mb-5">
                  <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-white/25 shadow-xl bg-[#054E31]">
                    <Image
                      src={LEADER_IMAGES[leader.imageKey]}
                      alt={leader.name}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div className="absolute -bottom-1 -right-1 bg-[#00A862] w-9 h-9 rounded-full flex items-center justify-center shadow-lg border-2 border-[#054E31]">
                    <ShieldIcon className="w-4 h-4 text-white" />
                  </div>
                </div>

                <h3 className="text-2xl font-bold mb-1">{leader.name}</h3>
                <p className="text-[#1CD276] font-semibold mb-2 tracking-wider uppercase text-xs">
                  {leader.role}
                </p>
                <p className="text-xs text-emerald-100/85 font-medium">{leader.credentials}</p>
                <p className="text-xs text-emerald-100/75 mb-4">{leader.experience}</p>
                <p className="text-emerald-50/90 leading-relaxed text-sm italic border-t border-white/15 pt-4">
                  &ldquo;{leader.bio}&rdquo;
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. WHO WE SERVE (ROUNDED CONTAINER CARD + CHIPS + CALLOUT) */}
      <section className="max-w-[1000px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white p-6 sm:p-10 rounded-3xl shadow-sm border border-slate-200">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-[#111916] mb-3 inline-block pb-3 border-b-4 border-[#00A862]">
              Who We Serve
            </h2>
            <p className="text-[#5A6560] font-normal max-w-2xl mx-auto mt-3 text-sm sm:text-base">
              Ikesia Biologics partners directly with biopharmaceutical sponsors, R&amp;D
              institutions, and biotech innovators requiring high-resolution analytical and
              bioprocessing data packages.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            {WHO_WE_SERVE.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.strong}
                  className="flex items-center gap-4 bg-[#F6F8F7] p-5 rounded-xl border border-slate-100"
                >
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${item.badgeBg}`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="text-sm text-[#475550]">
                    {item.label} <strong className="text-[#111916]">{item.strong}</strong>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="bg-[#ECFDF5] border border-emerald-200 rounded-xl p-5 flex items-start gap-4">
            <ShieldIcon className="w-5 h-5 text-[#00A862] shrink-0 mt-0.5" />
            <p className="text-[#054E31] text-sm font-medium leading-relaxed">
              All analytical, bioassay, and biosimilar comparability studies are executed from our
              Electronic City Phase-1 laboratory in Bengaluru with strict quality governance and
              submission-ready reporting.
            </p>
          </div>
        </div>
      </section>

      {/* 7. CLOSING DARK INSTITUTIONAL PARTNER CARD */}
      <section className="max-w-[1000px] mx-auto px-4 sm:px-6 lg:px-8 mt-10 text-center">
        <div className="bg-gradient-to-r from-[#043622] via-[#054E31] to-[#086B43] p-8 md:p-10 rounded-3xl text-white shadow-xl border border-emerald-900 relative overflow-hidden">
          <div
            aria-hidden="true"
            className="absolute top-0 right-0 w-64 h-64 bg-[#1CD276]/10 rounded-full blur-3xl pointer-events-none"
          />
          <span className="inline-block py-1 px-3 rounded-full bg-[#1CD276]/15 text-[#1CD276] font-semibold text-xs mb-3 border border-[#1CD276]/30 uppercase tracking-wider">
            Electronic City • Bengaluru
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold mb-3">
            Partner With Ikesia Biologics
          </h2>
          <p className="text-emerald-50/85 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto font-light mb-6">
            Connect directly with our analytical characterization, bioassay, and bioprocess leads
            for study proposals, reference standard qualification, or consultation scheduling.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3.5 relative z-10">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#00A862] hover:bg-[#00874E] text-white text-sm font-semibold transition-colors shadow-xs"
            >
              Partner with our team
              <ArrowRightIcon className="w-4 h-4" />
            </Link>
            <Link
              href={SITE_CONFIG.appointmentPath}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-white/30 hover:bg-white/10 text-white text-sm font-semibold transition-colors"
            >
              Book Appointment
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
