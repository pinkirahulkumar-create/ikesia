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
          <div id="apply" className="max-w-3xl mx-auto scroll-mt-24">
            <CareerFormClient />
          </div>
        </div>
      </section>
    </div>
  );
}
