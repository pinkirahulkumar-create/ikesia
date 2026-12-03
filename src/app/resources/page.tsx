import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRightIcon, FactoryIcon, FlaskIcon, ShieldIcon } from "@/components/Icons";
import { SITE_CONFIG } from "@/data/siteData";

export const metadata: Metadata = {
  title: "Resources — Insights, BBC Instruments & Careers",
  description:
    "Explore Ikesia Biologics technical capabilities, Bangalore Bio-Innovation Centre (BBC) instruments brochure, regulatory qualification support, and careers.",
};

const TECHNICAL_NOTES = [
  {
    tag: "Physicochemical & MAM",
    title: "Multi-Attribute Monitoring (LC-MS/MS MAM) for Biosimilar Comparability",
    summary:
      "Site-specific quantification of oxidation, deamidation, glycation, pyro-glutamate, lysine variants, and glycoforms alongside peptide mapping.",
  },
  {
    tag: "Functional Bioassays",
    title: "Cell-Based ADCC, CDC & Immuno-Oncology Potency Assays",
    summary:
      "Custom binding kinetics, T-cell activation, immune checkpoint, cytokine release, and receptor signalling assays using human cell lines and primary cells.",
  },
  {
    tag: "Developability & Stability",
    title: "Reference Standard Qualification & Forced Degradation Pathways",
    summary:
      "Orthogonal biophysical assessment (CD, FTIR, DSC, AUC, SEC-MALS, DLS, cIEF) combined with real-time, accelerated, and stress stability testing.",
  },
];

export default function ResourcesPage() {
  return (
    <div>
      <section className="relative overflow-hidden bg-gradient-to-br from-[#054E31] via-[#065938] to-[#086B43] text-white py-14">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.06)_1px,transparent_1px)] bg-[size:56px_100%]"
        />
        <div className="container-boxed relative z-10 space-y-3 max-w-3xl">
          <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-white/10 border border-white/20 text-xs font-semibold text-[#1CD276]">
            Scientific Resources
          </span>
          <h1 className="text-4xl sm:text-5xl font-bold">
            Technical Platforms, <span className="text-[#1CD276]">BBC Instruments</span> &amp;
            Careers
          </h1>
          <p className="text-base text-emerald-50/90 font-light">
            Analytical depth, facility instrument brochures, regulatory qualification workflows, and
            scientific career opportunities in Bangalore&apos;s biotech ecosystem.
          </p>
        </div>
      </section>

      <section
        id="instruments"
        className="py-14 bg-[#F6F8F7] border-b border-slate-200/80 scroll-mt-24"
      >
        <div className="container-boxed rounded-2xl bg-white border border-slate-200 p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-xs">
          <div className="space-y-2 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#00A862]">
              <FactoryIcon className="w-4 h-4" />
              Laboratory Instrumentation
            </span>
            <h2 className="text-2xl sm:text-3xl font-semibold text-[#111916]">
              Bangalore Bio-Innovation Centre (BBC) Instruments Brochure
            </h2>
            <p className="text-sm text-[#5A6560] leading-relaxed">
              Access the complete instrumentation directory available across our Bangalore
              Bio-Innovation Centre (BBC) lab space and analytical suites.
            </p>
          </div>
          <a
            href={SITE_CONFIG.instrumentsPdfPath}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#00A862] hover:bg-[#00874E] text-white text-sm font-semibold shrink-0 transition-colors shadow-xs"
          >
            View / Download PDF (5.8 MB)
            <ArrowRightIcon className="w-4 h-4" />
          </a>
        </div>
      </section>

      <section id="blogs" className="py-16 bg-white scroll-mt-24">
        <div className="container-boxed space-y-8">
          <div className="space-y-2.5">
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#ECFDF5] border border-emerald-200/70 text-xs font-semibold text-[#00A862]">
              Analytical Notes
            </span>
            <h2 className="text-3xl font-semibold text-[#111916]">Key Characterization Areas</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TECHNICAL_NOTES.map((post) => (
              <article
                key={post.title}
                className="rounded-2xl bg-white border border-slate-200 hover:border-[#00A862] p-6 flex flex-col justify-between space-y-4 transition-all shadow-xs"
              >
                <div className="space-y-3">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#ECFDF5] border border-emerald-200/60 text-xs font-semibold text-[#054E31]">
                    <FlaskIcon className="w-3.5 h-3.5 text-[#00A862]" />
                    {post.tag}
                  </span>
                  <h3 className="text-lg font-semibold text-[#111916]">{post.title}</h3>
                  <p className="text-sm text-[#5A6560] leading-relaxed">{post.summary}</p>
                </div>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#00A862] hover:text-[#00874E]"
                >
                  Request technical consultation
                  <ArrowRightIcon className="w-4 h-4" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="policies"
        className="py-16 bg-[#F6F8F7] border-y border-slate-200/80 scroll-mt-24"
      >
        <div className="container-boxed space-y-6">
          <div className="space-y-2.5">
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-white border border-slate-200 text-xs font-semibold text-[#00A862]">
              Regulatory Readiness
            </span>
            <h2 className="text-3xl font-semibold text-[#111916]">
              Qualification &amp; Technical Support Pillars
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: "Method Development & Qualification",
                desc: "Tailored chromatographic, mass spectrometric, biophysical, and cell-based bioassay qualification.",
              },
              {
                title: "Reference Standard Qualification",
                desc: "Comprehensive characterization of innovator and biosimilar reference standards for purity, potency, identity, and stability.",
              },
              {
                title: "Regulatory Query Response Support",
                desc: "Targeted analytical, impurity, and biosimilarity comparability data packages supporting regulatory agency query responses.",
              },
            ].map((p) => (
              <div
                key={p.title}
                className="rounded-2xl bg-white border border-slate-200 p-6 space-y-2.5 shadow-xs"
              >
                <ShieldIcon className="w-5 h-5 text-[#00A862]" />
                <h3 className="text-base font-semibold text-[#111916]">{p.title}</h3>
                <p className="text-sm text-[#5A6560] leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="careers" className="py-16 bg-white scroll-mt-24">
        <div className="container-boxed rounded-3xl bg-gradient-to-r from-[#054E31] to-[#086B43] text-white p-8 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#1CD276]">
              Careers at Ikesia Biologics
            </span>
            <h2 className="text-2xl sm:text-3xl font-semibold">
              Collaborate with experts in analytical biotherapeutics &amp; fermentation
            </h2>
            <p className="text-sm text-emerald-50/85 font-light">
              Located at Electronic City Phase-1 &amp; Bangalore Bio-Innovation Centre. Reach out to{" "}
              {SITE_CONFIG.email} for scientific roles in LC-MS, bioassays, and bioprocessing.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#00A862] hover:bg-[#00874E] text-white text-sm font-semibold shrink-0 transition-colors shadow-xs"
          >
            Connect with Team
            <ArrowRightIcon className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
