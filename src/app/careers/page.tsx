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
      <section className="bg-white border-b border-slate-200/80">
        <div className="w-full overflow-hidden">
          <Image
            src={careersBannerImg}
            alt="Careers at Ikesia Biologics — Be Part of Something Innovative"
            priority
            className="w-full h-auto object-cover"
          />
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
