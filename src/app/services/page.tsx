import type { Metadata } from "next";
import { Suspense } from "react";
import ServicesExplorerClient from "@/components/ServicesExplorerClient";

export const metadata: Metadata = {
  title: "Services — Characterization, Bioassays, Biosimilarity & Bioprocess",
  description:
    "Browse and filter all 9 Ikesia Biologics development services: physicochemical characterization, immunogenicity characterization & bioassays, method development & qualification, stability testing & forced degradation, impurity characterization, reference standard qualification, biosimilarity assessment, regulatory support, and fermentation & downstream.",
};

export default function ServicesPage() {
  return (
    <Suspense
      fallback={
        <div>
          <section className="bg-gradient-to-br from-[#054E31] via-[#065938] to-[#086B43] text-white py-14">
            <div className="container-boxed space-y-3">
              <p className="text-xs text-emerald-100/80">Home &gt; Services</p>
              <h1 className="text-4xl sm:text-5xl font-bold text-[#1CD276]">Services</h1>
              <p className="text-sm text-emerald-50/85 font-light">
                Loading Ikesia Biologics service catalog...
              </p>
            </div>
          </section>
          <div className="container-catalog py-16 text-center text-sm text-[#5A6560]">
            Loading services...
          </div>
        </div>
      }
    >
      <ServicesExplorerClient />
    </Suspense>
  );
}
