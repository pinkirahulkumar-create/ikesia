import type { Metadata } from "next";
import Image from "next/image";
import CareerFormClient from "@/components/CareerFormClient";
import { MailIcon, MapPinIcon } from "@/components/Icons";
import { SITE_CONFIG } from "@/data/siteData";
import careersBannerImg from "../../../public/images/careers-banner.jpg";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Explore scientific and bioprocessing career opportunities at Ikesia Biologics in Bengaluru across LC-MS characterization, bioassays, and fermentation.",
};

export default function CareersPage() {
  return (
    <div>
      <section className="relative overflow-hidden bg-[#043622] text-white py-8 sm:py-11">
        <Image
          src={careersBannerImg}
          alt="Ikesia Biologics scientists collaborating in Bengaluru analytical laboratory"
          priority
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#043622]/88 via-[#054E31]/68 to-[#086B43]/25"
        />
        <div className="container-boxed relative z-10 space-y-3 max-w-3xl">
          <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-white/10 border border-white/20 text-xs font-semibold text-[#1CD276] backdrop-blur-xs">
            Careers at Ikesia Biologics
          </span>
          <h1 className="text-2xl sm:text-3xl font-bold leading-tight drop-shadow-xs">
            Build your scientific career in{" "}
            <span className="text-[#1CD276]">biotherapeutics</span> R&amp;D
          </h1>
          <p className="text-base sm:text-lg text-emerald-50/95 leading-relaxed font-normal drop-shadow-xs">
            Located at Electronic City Phase-1, Bengaluru, our team advances analytical
            characterization, bioassays, fermentation upscaling, and biosimilar comparability.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-white">
        <div className="container-boxed">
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
