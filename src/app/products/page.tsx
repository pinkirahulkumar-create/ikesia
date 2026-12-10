import type { Metadata } from "next";
import { Suspense } from "react";
import ProductCatalogClient from "@/components/ProductCatalogClient";

export const metadata: Metadata = {
  title: "Assays & Characterization Capabilities",
  description:
    "Filter Ikesia Biologics analytical characterization, cell-based bioassays, biosimilarity, stability, and fermentation capabilities.",
};

export default function ProductsPage() {
  return (
    <div>
      <section className="relative overflow-hidden bg-gradient-to-br from-[#054E31] via-[#065938] to-[#086B43] text-white py-7 sm:py-9">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.06)_1px,transparent_1px)] bg-[size:56px_100%]"
        />
        <div className="container-boxed relative z-10 space-y-3 max-w-3xl">
          <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-white/10 border border-white/20 text-xs font-semibold text-[#1CD276]">
            Assay &amp; Capability Matrix
          </span>
          <h1 className="text-2xl sm:text-3xl font-bold">
            Biologics <span className="text-[#1CD276]">Characterization</span> &amp; Bioassay
            Platforms
          </h1>
          <p className="text-base sm:text-lg text-emerald-50/90 leading-relaxed font-normal">
            Explore our analytical, biophysical, cellular, and bioprocessing capabilities covering
            mAbs, bispecific mAbs, peptides, hormones, insulins, ADCs, fusion proteins, and
            glycoproteins.
          </p>
        </div>
      </section>

      <Suspense
        fallback={
          <div className="container-catalog py-16 text-center text-sm text-[#5A6560]">
            Loading analytical capabilities...
          </div>
        }
      >
        <ProductCatalogClient />
      </Suspense>
    </div>
  );
}
