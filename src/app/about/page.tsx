import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRightIcon,
  FlaskIcon,
  LeafIcon,
  ShieldIcon,
} from "@/components/Icons";
import { SITE_CONFIG } from "@/data/siteData";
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

          <h1 className="text-2xl sm:text-3xl font-bold text-white mb-4 tracking-tight">
            About <span className="text-[#1CD276]">Ikesia Biologics</span>
          </h1>

          <p className="text-base sm:text-lg text-emerald-50/90 max-w-2xl mx-auto font-normal leading-relaxed">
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
          At Ikesia, our aim is to provide world class services with cutting edge technologies and
          brilliant analytical skillset. Ikesia Biologics is situated at Biotech hub of India,
          Bangalore. We provide services in characterization of large and small molecules. Ikesia
          Biologics is developing in-house biosimilar and novel antibodies. We have extensive
          experience in biologics characterization, fermentation upscaling and downstream.
        </p>

        <div className="max-w-3xl mx-auto pt-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-2.5 shadow-xs">
            <Image
              src={aboutLabImg}
              alt="Ikesia Biologics Electronic City Bengaluru analytical laboratory"
              priority
              className="w-full h-64 sm:h-80 rounded-xl object-cover"
            />
          </div>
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

      {/* 5. OUR TEAM & LEADERSHIP */}
      <section
        id="leadership"
        className="bg-white border-b border-slate-200 py-12 sm:py-14 mb-8 scroll-mt-24"
      >
        <div className="container-boxed">
          <div className="text-center mb-10">
            <h2 className="text-3xl sm:text-4xl font-bold text-[#111916] mb-3">
              Our Team &amp; Leadership
            </h2>
            <p className="text-base sm:text-lg text-[#5A6560] font-normal max-w-2xl mx-auto leading-relaxed">
              Decades of biopharma industry leadership across NIPER Mohali, IIT Delhi, IIT Bombay,
              Dr. Reddy&apos;s Laboratories, Jubilant, and Biocon Biologics.
            </p>
            <div className="w-24 h-1 bg-[#00A862] mx-auto rounded-full mt-5" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 max-w-5xl mx-auto">
            {SITE_CONFIG.leaders.map((leader) => (
              <div
                key={leader.name}
                className="bg-[#F6F8F7] border border-slate-200 hover:border-[#00A862] p-6 sm:p-7 rounded-2xl shadow-xs flex flex-col sm:flex-row items-center sm:items-start gap-6 text-center sm:text-left transition-all"
              >
                <div className="w-32 h-40 rounded-xl overflow-hidden border border-slate-200 shadow-xs bg-[#F6F8F7] shrink-0">
                  <Image
                    src={LEADER_IMAGES[leader.imageKey]}
                    alt={leader.name}
                    className="w-full h-full object-cover object-top"
                  />
                </div>

                <div className="space-y-2">
                  <div>
                    <h3 className="text-xl font-bold text-[#111916]">{leader.name}</h3>
                    <p className="text-[#00A862] font-semibold tracking-wider uppercase text-xs mt-0.5">
                      {leader.role}
                    </p>
                  </div>
                  <p className="text-xs text-[#111916] font-medium">{leader.credentials}</p>
                  <p className="text-xs text-[#5A6560]">{leader.experience}</p>
                  <p className="text-sm text-[#5A6560] leading-relaxed italic border-t border-slate-100 pt-3">
                    &ldquo;{leader.bio}&rdquo;
                  </p>
                </div>
              </div>
            ))}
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
