import type { Metadata } from "next";
import CareerFormClient from "@/components/CareerFormClient";
import { FactoryIcon, FlaskIcon, MailIcon, MapPinIcon, ShieldIcon } from "@/components/Icons";
import { SITE_CONFIG } from "@/data/siteData";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Explore scientific and bioprocessing career opportunities at Ikesia Biologics in Bengaluru across LC-MS characterization, bioassays, and fermentation.",
};

const CAREER_TRACKS = [
  {
    icon: FlaskIcon,
    track: "Analytical & Characterization",
    title: "LC-MS/MS, MAM & Biophysical Scientists",
    desc: "Work across HPLC/UPLC, peptide mapping, glycan profiling, CD, FTIR, DSC, NMR, AUC, SEC-MALS, and charge variant analysis.",
  },
  {
    icon: ShieldIcon,
    track: "Functional & Potency Biology",
    title: "Cell-Based Bioassay & Immunology Associates",
    desc: "Develop and execute target binding kinetics, ADCC, CDC, phagocytosis, T-cell activation, and immuno-oncology potency assays.",
  },
  {
    icon: FactoryIcon,
    track: "Upstream & Downstream",
    title: "Fermentation & Protein Purification Engineers",
    desc: "Support bioreactor upscaling, protein capture/polishing purification, stability testing, and biosimilar comparability studies.",
  },
];

export default function CareersPage() {
  return (
    <div>
      <section className="relative overflow-hidden bg-gradient-to-br from-[#054E31] via-[#065938] to-[#086B43] text-white py-14 sm:py-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.06)_1px,transparent_1px)] bg-[size:56px_100%]"
        />
        <div className="container-boxed relative z-10 space-y-3 max-w-3xl">
          <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-white/10 border border-white/20 text-xs font-semibold text-[#1CD276]">
            Careers at Ikesia Biologics
          </span>
          <h1 className="text-3xl sm:text-5xl font-bold leading-tight">
            Build your scientific career in{" "}
            <span className="text-[#1CD276]">biotherapeutics</span> R&amp;D
          </h1>
          <p className="text-sm sm:text-base text-emerald-50/90 leading-relaxed font-light">
            Located at Electronic City Phase-1 &amp; Bangalore Bio-Innovation Centre (BBC), our team
            advances analytical characterization, bioassays, fermentation upscaling, and biosimilar
            comparability from Bengaluru.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-white">
        <div className="container-boxed space-y-10">
          <div className="max-w-2xl space-y-2.5">
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#ECFDF5] border border-emerald-200/70 text-xs font-semibold text-[#00A862]">
              Scientific Teams
            </span>
            <h2 className="text-2xl sm:text-3xl font-semibold text-[#111916]">
              Collaborate with specialists across analytical &amp; bioprocess divisions
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
            {CAREER_TRACKS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl bg-white border border-slate-200/90 hover:border-[#00A862] p-6 space-y-3 shadow-xs transition-all"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#ECFDF5] border border-emerald-200/60 flex items-center justify-center text-[#00A862]">
                    <Icon className="w-5 h-5" />
                  </div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#00A862]">
                    {item.track}
                  </p>
                  <h3 className="text-lg font-semibold text-[#111916]">{item.title}</h3>
                  <p className="text-sm text-[#5A6560] leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>

          <div id="apply" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start scroll-mt-24">
            <div className="lg:col-span-4 rounded-3xl bg-gradient-to-br from-[#054E31] to-[#086B43] text-white p-6 sm:p-8 space-y-5">
              <div className="space-y-2">
                <span className="text-xs font-semibold uppercase tracking-widest text-[#1CD276]">
                  Apply Now
                </span>
                <h2 className="text-2xl font-semibold">
                  Send your details &amp; resume directly
                </h2>
                <p className="text-sm text-emerald-50/85 leading-relaxed font-light">
                  Submit your CV and scientific specialization here. All applications go directly
                  to our leadership &amp; hiring inbox.
                </p>
              </div>

              <div className="space-y-3 pt-2 border-t border-white/15 text-xs text-emerald-50/90">
                <p className="flex items-start gap-2.5">
                  <MapPinIcon className="w-4 h-4 text-[#1CD276] shrink-0 mt-0.5" />
                  <span>{SITE_CONFIG.headOffice.address}</span>
                </p>
                <p className="flex items-center gap-2.5">
                  <MailIcon className="w-4 h-4 text-[#1CD276] shrink-0" />
                  <a href={`mailto:${SITE_CONFIG.email}`} className="hover:text-[#1CD276]">
                    {SITE_CONFIG.email}
                  </a>
                </p>
              </div>

              <div className="rounded-2xl bg-white/10 border border-white/15 p-4 text-xs text-emerald-50/90 space-y-1">
                <p className="font-semibold text-[#1CD276]">Accepted Resume Formats</p>
                <p>PDF, DOC, or DOCX (Max 5 MB)</p>
              </div>
            </div>

            <div className="lg:col-span-8">
              <CareerFormClient />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
