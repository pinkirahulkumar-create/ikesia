"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { ASSAY_CAPABILITIES, PORTFOLIO_CATEGORIES } from "@/data/siteData";
import { ArrowRightIcon, FlaskIcon } from "./Icons";

export default function ProductCatalogClient() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category") ?? "all";

  return <ProductCatalogInner key={initialCategory} initialCategory={initialCategory} />;
}

function ProductCatalogInner({ initialCategory }: { initialCategory: string }) {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedTechnique, setSelectedTechnique] = useState("all");

  const filteredAssays = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ASSAY_CAPABILITIES.filter((item) => {
      const matchesCat =
        selectedCategory === "all" || item.category === selectedCategory;
      const matchesTech =
        selectedTechnique === "all" || item.techniqueCode === selectedTechnique;
      const matchesSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.instruments.toLowerCase().includes(q) ||
        item.moleculeTypes.toLowerCase().includes(q) ||
        item.applicationStage.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q);
      return matchesCat && matchesTech && matchesSearch;
    });
  }, [query, selectedCategory, selectedTechnique]);

  function resetFilters() {
    setQuery("");
    setSelectedCategory("all");
    setSelectedTechnique("all");
  }

  return (
    <div className="bg-white">
      <div className="container-catalog py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <aside className="lg:col-span-3 bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 sticky top-28">
            <h3 className="text-xl font-semibold text-[#111916] pb-3 mb-5 border-b-2 border-[#00A862]">
              Filter Assays &amp; Modules
            </h3>

            <div className="space-y-5">
              <div>
                <label
                  htmlFor="assay-search"
                  className="block text-sm font-semibold text-[#111916] mb-2"
                >
                  Search Molecule / Assay / Technique
                </label>
                <input
                  id="assay-search"
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="e.g. mAb, LC-MS, ADCC, cIEF..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F6F8F7] border border-slate-200 text-sm text-[#111916] focus:outline-none focus:border-[#00A862]"
                />
              </div>

              <div>
                <label
                  htmlFor="category-select"
                  className="block text-sm font-semibold text-[#111916] mb-2"
                >
                  Service Domain
                </label>
                <select
                  id="category-select"
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-[#111916] bg-white focus:outline-none focus:border-[#00A862]"
                >
                  <option value="all">All Service Domains</option>
                  {PORTFOLIO_CATEGORIES.map((cat) => (
                    <option key={cat.slug} value={cat.slug}>
                      {cat.title}
                    </option>
                  ))}
                  <option value="biosimilarity-stability">Biosimilarity &amp; Stability</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="technique-select"
                  className="block text-sm font-semibold text-[#111916] mb-2"
                >
                  Platform / Technique
                </label>
                <select
                  id="technique-select"
                  value={selectedTechnique}
                  onChange={(e) => setSelectedTechnique(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-[#111916] bg-white focus:outline-none focus:border-[#00A862]"
                >
                  <option value="all">All Platforms</option>
                  <option value="LC-MS">LC-MS — Mass Spec &amp; MAM</option>
                  <option value="BIOPHYS">BIOPHYS — CD, FTIR, DSC, NMR</option>
                  <option value="CHROM">CHROM — cIEF, SEC-MALS, AUC, HPLC</option>
                  <option value="CELL">CELL — Cell-Based &amp; Binding Bioassays</option>
                  <option value="BIOPROC">BIOPROC — Fermentation &amp; Downstream</option>
                </select>
              </div>

              <button
                type="button"
                onClick={resetFilters}
                className="w-full py-2.5 px-4 rounded-xl bg-[#00A862] hover:bg-[#00874E] text-white font-semibold text-sm transition-colors cursor-pointer"
              >
                Reset All Filters
              </button>
            </div>
          </aside>

          <div className="lg:col-span-9 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3 bg-[#F6F8F7] px-5 py-3.5 rounded-xl border border-slate-200/80">
              <p className="text-sm text-[#111916]">
                Showing{" "}
                <span className="font-semibold text-[#00A862]">{filteredAssays.length}</span>{" "}
                characterization &amp; development modules
              </p>
              <span className="text-xs text-[#5A6560]">
                Covering mAb, Bispecific mAbs, Peptides, Hormones, Insulins, ADC &amp; Glycoproteins
              </span>
            </div>

            {filteredAssays.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-slate-200 p-10 text-center space-y-3 bg-[#F6F8F7]">
                <p className="text-lg font-semibold text-[#111916]">
                  No matching assay capabilities found
                </p>
                <p className="text-sm text-[#5A6560]">
                  Clear filters or contact our scientific team for custom analytical method
                  development.
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="inline-flex items-center px-5 py-2.5 rounded-xl bg-[#00A862] hover:bg-[#00874E] text-white text-sm font-semibold cursor-pointer"
                >
                  Show All Capabilities
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredAssays.map((assay) => (
                  <article
                    key={assay.id}
                    className="bg-white rounded-2xl border border-slate-200/90 p-6 flex flex-col justify-between shadow-xs hover:shadow-md hover:border-[#00A862] transition-all"
                  >
                    <div className="space-y-4">
                      <div className="flex items-start justify-between gap-3">
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full bg-[#ECFDF5] text-[#054E31] border border-emerald-200/60">
                          <FlaskIcon className="w-3.5 h-3.5 text-[#00A862]" />
                          {assay.categoryLabel}
                        </span>
                        <span className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-[#F6F8F7] text-[#111916] border border-slate-200/70">
                          {assay.techniqueCode}
                        </span>
                      </div>

                      <div>
                        <h2 className="text-xl font-semibold text-[#111916]">{assay.name}</h2>
                        <p className="text-xs font-medium text-[#00A862] mt-1">
                          {assay.instruments}
                        </p>
                      </div>

                      <p className="text-sm text-[#5A6560] leading-relaxed">{assay.summary}</p>

                      <dl className="grid grid-cols-1 gap-2 pt-3 border-t border-slate-100 text-xs">
                        <div className="flex justify-between gap-3">
                          <dt className="text-[#5A6560] font-medium shrink-0">Molecules:</dt>
                          <dd className="text-[#111916] font-medium text-right">
                            {assay.moleculeTypes}
                          </dd>
                        </div>
                        <div className="flex justify-between gap-3">
                          <dt className="text-[#5A6560] font-medium shrink-0">Scope:</dt>
                          <dd className="text-[#111916] text-right">{assay.applicationStage}</dd>
                        </div>
                        <div className="flex justify-between gap-3">
                          <dt className="text-[#5A6560] font-medium shrink-0">Deliverables:</dt>
                          <dd className="text-[#111916] text-right">{assay.deliverables}</dd>
                        </div>
                      </dl>
                    </div>

                    <div className="pt-5 mt-5 border-t border-slate-100 flex items-center justify-between gap-3">
                      <span className="text-xs text-[#5A6560]">Electronic City Phase-1 Lab</span>
                      <Link
                        href={`/contact?product=${encodeURIComponent(assay.name)}`}
                        className="inline-flex items-center gap-1.5 shrink-0 text-sm font-semibold text-[#00A862] hover:text-[#00874E]"
                      >
                        Request Study
                        <ArrowRightIcon className="w-4 h-4" />
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
