"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import {
  MOLECULE_CLASSES,
  SERVICE_CATALOG,
  SERVICE_DIVISIONS,
  type AssayCapabilityItem,
} from "@/data/siteData";
import { ArrowRightIcon, ChevronDownIcon } from "./Icons";

const TECHNIQUE_OPTIONS: readonly {
  code: AssayCapabilityItem["techniqueCode"];
  label: string;
}[] = [
  { code: "LC-MS", label: "LC-MS — Mass Spec & MAM" },
  { code: "CELL", label: "CELL — Cell & Binding Bioassays" },
  { code: "CHROM", label: "CHROM — cIEF, SEC-MALS, AUC" },
  { code: "BIOPHYS", label: "BIOPHYS — CD, FTIR, DSC, NMR" },
  { code: "BIOPROC", label: "BIOPROC — Fermentation & Downstream" },
];

export default function ServicesExplorerClient() {
  const searchParams = useSearchParams();
  const initialDivision = searchParams.get("division") ?? "";
  const initialModality = searchParams.get("modality") ?? "";
  const initialQuery = searchParams.get("q") ?? "";

  return (
    <ServicesExplorerInner
      key={`${initialDivision}|${initialModality}|${initialQuery}`}
      initialDivision={initialDivision}
      initialModality={initialModality}
      initialQuery={initialQuery}
    />
  );
}

function ServicesExplorerInner({
  initialDivision,
  initialModality,
  initialQuery,
}: {
  initialDivision: string;
  initialModality: string;
  initialQuery: string;
}) {
  const [query, setQuery] = useState(initialQuery);
  const [filterSearch, setFilterSearch] = useState("");
  const [selectedDivisions, setSelectedDivisions] = useState<string[]>(() =>
    initialDivision && SERVICE_DIVISIONS.some((d) => d.key === initialDivision)
      ? [initialDivision]
      : []
  );
  const [selectedTechniques, setSelectedTechniques] = useState<string[]>([]);
  const [selectedModality, setSelectedModality] = useState<string>(() =>
    initialModality && (MOLECULE_CLASSES as readonly string[]).includes(initialModality)
      ? initialModality
      : "all"
  );
  const [sortOrder, setSortOrder] = useState<"featured" | "az" | "za">("featured");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [divisionOpen, setDivisionOpen] = useState(true);
  const [techniqueOpen, setTechniqueOpen] = useState(true);

  const divisionCounts = useMemo(() => {
    const map: Record<string, number> = {};
    for (const item of SERVICE_CATALOG) {
      map[item.division] = (map[item.division] ?? 0) + 1;
    }
    return map;
  }, []);

  const techniqueCounts = useMemo(() => {
    const map: Record<string, number> = {};
    for (const item of SERVICE_CATALOG) {
      map[item.techniqueCode] = (map[item.techniqueCode] ?? 0) + 1;
    }
    return map;
  }, []);

  const visibleDivisions = useMemo(() => {
    const q = filterSearch.trim().toLowerCase();
    if (!q) return SERVICE_DIVISIONS;
    return SERVICE_DIVISIONS.filter((d) => d.label.toLowerCase().includes(q));
  }, [filterSearch]);

  const filteredServices = useMemo(() => {
    const q = query.trim().toLowerCase();

    const matches = SERVICE_CATALOG.filter((item) => {
      const matchDiv =
        selectedDivisions.length === 0 || selectedDivisions.includes(item.division);
      const matchTech =
        selectedTechniques.length === 0 || selectedTechniques.includes(item.techniqueCode);
      const matchModality =
        selectedModality === "all" || item.modalities.includes(selectedModality);
      const matchSearch =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.shortDesc.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.instruments.toLowerCase().includes(q) ||
        item.divisionLabel.toLowerCase().includes(q) ||
        item.techniqueCode.toLowerCase().includes(q) ||
        item.modalities.some((m) => m.toLowerCase().includes(q));

      return matchDiv && matchTech && matchModality && matchSearch;
    });

    if (sortOrder === "az") {
      return [...matches].sort((a, b) => a.title.localeCompare(b.title));
    }
    if (sortOrder === "za") {
      return [...matches].sort((a, b) => b.title.localeCompare(a.title));
    }
    return matches;
  }, [query, selectedDivisions, selectedTechniques, selectedModality, sortOrder]);

  const hasActiveFilters =
    query.trim() !== "" ||
    selectedDivisions.length > 0 ||
    selectedTechniques.length > 0 ||
    selectedModality !== "all";

  function toggleDivision(key: string) {
    setSelectedDivisions((prev) =>
      prev.includes(key) ? prev.filter((item) => item !== key) : [...prev, key]
    );
  }

  function toggleTechnique(code: string) {
    setSelectedTechniques((prev) =>
      prev.includes(code) ? prev.filter((item) => item !== code) : [...prev, code]
    );
  }

  function resetAll() {
    setQuery("");
    setFilterSearch("");
    setSelectedDivisions([]);
    setSelectedTechniques([]);
    setSelectedModality("all");
  }

  return (
    <div>
      {/* RICH JEWEL EMERALD HERO SEARCH & QUICK MODALITY BAR */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#054E31] via-[#065938] to-[#086B43] text-white py-12 lg:py-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.06)_1px,transparent_1px)] bg-[size:56px_100%]"
        />
        <div className="pointer-events-none absolute -top-24 right-0 w-96 h-96 rounded-full bg-[#1CD276]/15 blur-3xl" />

        <div className="container-boxed relative z-10 space-y-6">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-xs text-emerald-100/80"
          >
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <span>&gt;</span>
            <span className="text-white font-medium">Services</span>
          </nav>

          <div className="max-w-3xl space-y-2.5">
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-[#1CD276]">
              Services
            </h1>
            <p className="text-sm sm:text-base text-emerald-50/90 leading-relaxed font-light">
              Search the complete Ikesia Biologics service range by therapeutic modality,
              characterization platform, bioassay workflow, or regulatory deliverable.
            </p>
          </div>

          {/* Search Input */}
          <div className="max-w-xl relative">
            <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-emerald-100/80">
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <circle cx="11" cy="11" r="7" />
                <path strokeLinecap="round" d="m20 20-3.5-3.5" />
              </svg>
            </span>
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder='Try a service, "LC-MS MAM", "ADCC", or "stability"...'
              aria-label="Search biologics services"
              className="w-full pl-11 pr-14 py-3.5 rounded-xl bg-white/10 border border-white/25 text-sm text-white placeholder:text-emerald-100/70 focus:outline-none focus:border-[#1CD276] focus:bg-white/15 backdrop-blur-sm transition-colors"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear service search"
                className="absolute right-3 top-1/2 -translate-y-1/2 px-2 py-0.5 text-xs font-medium text-emerald-100 hover:text-white cursor-pointer"
              >
                Clear
              </button>
            )}
          </div>

          {/* Quick Jump Division Tabs (Synced with Left Filter Sidebar) */}
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <span className="text-xs text-emerald-100/80 mr-1">Jump to a specialty:</span>
            <button
              type="button"
              onClick={() => {
                setSelectedDivisions([]);
                setSelectedModality("all");
              }}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer touch-manipulation ${
                selectedDivisions.length === 0
                  ? "bg-[#00A862] border-[#1CD276] text-white shadow-xs"
                  : "bg-white/10 border-white/20 text-white hover:bg-white/20"
              }`}
            >
              All Services ({SERVICE_CATALOG.length})
            </button>
            {SERVICE_DIVISIONS.map((div) => {
              const active =
                selectedDivisions.length === 1 && selectedDivisions[0] === div.key;
              const count = divisionCounts[div.key] ?? 0;
              return (
                <button
                  key={div.key}
                  type="button"
                  onClick={() => setSelectedDivisions(active ? [] : [div.key])}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer touch-manipulation ${
                    active
                      ? "bg-[#00A862] border-[#1CD276] text-white shadow-xs"
                      : "bg-white/10 border-white/20 text-white hover:bg-white/20"
                  }`}
                >
                  {div.label} ({count})
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* PURE CRISP WHITE CANVAS BELOW HERO */}
      <section className="py-10 lg:py-14 bg-white">
        <div className="container-catalog grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Clean Sticky Left Filter Card */}
          <aside className="lg:col-span-3 bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 lg:sticky lg:top-28 space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h2 className="text-lg font-semibold text-[#00A862]">Filters</h2>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetAll}
                  className="text-xs font-semibold text-[#00A862] hover:underline cursor-pointer"
                >
                  Reset all
                </button>
              )}
            </div>

            {/* Service Division Filter */}
            <div className="space-y-3 border-b border-slate-100 pb-5">
              <button
                type="button"
                onClick={() => setDivisionOpen((prev) => !prev)}
                className="w-full flex items-center justify-between text-sm font-semibold text-[#111916] cursor-pointer"
              >
                <span className="border-l-2 border-[#00A862] pl-2.5">Service division</span>
                <ChevronDownIcon
                  className={`w-4 h-4 text-[#5A6560] transition-transform ${
                    divisionOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {divisionOpen && (
                <div className="space-y-3 pt-1">
                  <input
                    type="text"
                    value={filterSearch}
                    onChange={(e) => setFilterSearch(e.target.value)}
                    placeholder="Find service division"
                    aria-label="Filter service divisions"
                    className="w-full px-3.5 py-2 rounded-xl bg-[#F6F8F7] border border-slate-200/80 text-xs text-[#111916] placeholder:text-[#5A6560] focus:outline-none focus:border-[#00A862]"
                  />

                  <div className="space-y-2.5">
                    {visibleDivisions.map((div) => {
                      const checked = selectedDivisions.includes(div.key);
                      const count = divisionCounts[div.key] ?? 0;
                      return (
                        <label
                          key={div.key}
                          className="flex items-center justify-between gap-2 text-sm text-[#111916] cursor-pointer py-0.5 hover:text-[#00A862]"
                        >
                          <span className="flex items-center gap-2.5">
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() => toggleDivision(div.key)}
                              className="w-4 h-4 rounded border-slate-300 accent-[#00A862]"
                            />
                            <span className={checked ? "font-semibold text-[#00A862]" : ""}>
                              {div.label}
                            </span>
                          </span>
                          <span className="text-xs text-[#5A6560] tabular-nums">{count}</span>
                        </label>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Platform / Technique Filter */}
            <div className="space-y-3">
              <button
                type="button"
                onClick={() => setTechniqueOpen((prev) => !prev)}
                className="w-full flex items-center justify-between text-sm font-semibold text-[#111916] cursor-pointer"
              >
                <span className="border-l-2 border-[#00A862] pl-2.5">Analytical platform</span>
                <ChevronDownIcon
                  className={`w-4 h-4 text-[#5A6560] transition-transform ${
                    techniqueOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {techniqueOpen && (
                <div className="space-y-2.5 pt-1">
                  {TECHNIQUE_OPTIONS.map((tech) => {
                    const checked = selectedTechniques.includes(tech.code);
                    const count = techniqueCounts[tech.code] ?? 0;
                    return (
                      <label
                        key={tech.code}
                        className="flex items-center justify-between gap-2 text-xs sm:text-sm text-[#111916] cursor-pointer py-0.5 hover:text-[#00A862]"
                      >
                        <span className="flex items-center gap-2.5">
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleTechnique(tech.code)}
                            className="w-4 h-4 rounded border-slate-300 accent-[#00A862]"
                          />
                          <span className={checked ? "font-semibold text-[#00A862]" : ""}>
                            {tech.label}
                          </span>
                        </span>
                        <span className="text-xs text-[#5A6560] shrink-0 tabular-nums">{count}</span>
                      </label>
                    );
                  })}
                </div>
              )}
            </div>
          </aside>

          {/* Right Grid / List Results */}
          <div className="lg:col-span-9 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-2 border-b border-slate-100">
              <div className="flex flex-wrap items-center gap-2.5">
                <p className="text-base sm:text-lg font-semibold text-[#111916]">
                  {filteredServices.length}{" "}
                  {filteredServices.length === 1 ? "service" : "services"}
                </p>
                {selectedModality !== "all" && (
                  <button
                    type="button"
                    onClick={() => setSelectedModality("all")}
                    className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#ECFDF5] border border-emerald-200 text-xs font-medium text-[#00A862] cursor-pointer"
                  >
                    Modality: {selectedModality} ×
                  </button>
                )}
              </div>

              <div className="flex items-center gap-2.5">
                <select
                  aria-label="Sort services"
                  value={sortOrder}
                  onChange={(e) => setSortOrder(e.target.value as "featured" | "az" | "za")}
                  className="px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-xs font-medium text-[#111916] focus:outline-none focus:border-[#00A862]"
                >
                  <option value="featured">Featured Order</option>
                  <option value="az">Name A–Z</option>
                  <option value="za">Name Z–A</option>
                </select>

                <div className="inline-flex rounded-xl border border-slate-200 bg-[#F6F8F7] p-1">
                  <button
                    type="button"
                    onClick={() => setViewMode("grid")}
                    aria-label="Grid view"
                    title="Grid view"
                    className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                      viewMode === "grid"
                        ? "bg-white text-[#00A862] shadow-xs"
                        : "text-[#5A6560] hover:text-[#111916]"
                    }`}
                  >
                    <svg className="w-4 h-4" viewBox="0 0 16 16" fill="currentColor">
                      <rect x="2" y="2" width="5" height="5" rx="1" />
                      <rect x="9" y="2" width="5" height="5" rx="1" />
                      <rect x="2" y="9" width="5" height="5" rx="1" />
                      <rect x="9" y="9" width="5" height="5" rx="1" />
                    </svg>
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode("list")}
                    aria-label="List view"
                    title="List view"
                    className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                      viewMode === "list"
                        ? "bg-white text-[#00A862] shadow-xs"
                        : "text-[#5A6560] hover:text-[#111916]"
                    }`}
                  >
                    <svg
                      className="w-4 h-4"
                      viewBox="0 0 16 16"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={1.8}
                    >
                      <path strokeLinecap="round" d="M3 4h10M3 8h10M3 12h10" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>

            {filteredServices.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-slate-200 bg-[#F6F8F7] p-12 text-center space-y-3">
                <p className="text-lg font-semibold text-[#111916]">No matching services found</p>
                <p className="text-sm text-[#5A6560]">
                  Try clearing your search or filters to browse all 9 Ikesia Biologics service
                  platforms.
                </p>
                <button
                  type="button"
                  onClick={resetAll}
                  className="inline-flex items-center px-5 py-2.5 rounded-xl bg-[#00A862] hover:bg-[#00874E] text-white text-sm font-semibold cursor-pointer transition-colors"
                >
                  Show All Services
                </button>
              </div>
            ) : viewMode === "grid" ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                {filteredServices.map((service) => (
                  <Link
                    key={service.slug}
                    href={`/services/${service.slug}`}
                    className="group bg-white rounded-2xl border border-slate-200/90 hover:border-[#00A862] shadow-xs hover:shadow-md transition-all p-6 flex flex-col justify-between space-y-5"
                  >
                    {/* Top Clean Badges Row */}
                    <div className="space-y-4">
                      <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-100">
                        <span className="px-2.5 py-1 rounded-lg bg-[#ECFDF5] border border-emerald-200/70 text-xs font-semibold text-[#054E31]">
                          {service.techniqueCode}
                        </span>
                        <span className="px-2.5 py-1 rounded-lg bg-[#F6F8F7] text-[11px] font-medium text-[#475550]">
                          {service.divisionLabel}
                        </span>
                      </div>

                      <div className="space-y-2">
                        <h2 className="text-lg font-semibold text-[#00A862] group-hover:text-[#00874E] leading-snug transition-colors">
                          {service.title}
                        </h2>
                        <p className="text-sm text-[#5A6560] leading-relaxed line-clamp-3 font-normal">
                          {service.description}
                        </p>
                      </div>

                      {/* Real Scope Chips */}
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {service.scopeGroups.slice(0, 2).map((grp) => (
                          <span
                            key={grp.heading}
                            className="px-2.5 py-1 rounded-md bg-[#F6F8F7] border border-slate-200/60 text-[11px] font-medium text-[#111916]"
                          >
                            {grp.heading}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
                      <span className="text-xs text-[#5A6560]">
                        {service.modalities.slice(0, 2).join(", ")} +{" "}
                        {Math.max(0, service.modalities.length - 2)} more
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#00A862] shrink-0">
                        View Service
                        <ArrowRightIcon className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="space-y-4">
                {filteredServices.map((service) => (
                  <Link
                    key={service.slug}
                    href={`/services/${service.slug}`}
                    className="group bg-white rounded-2xl border border-slate-200/90 hover:border-[#00A862] shadow-xs hover:shadow-md p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-5 transition-all"
                  >
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="px-2.5 py-0.5 rounded-lg bg-[#ECFDF5] border border-emerald-200/70 text-xs font-semibold text-[#054E31]">
                          {service.techniqueCode}
                        </span>
                        <span className="px-2.5 py-0.5 rounded-lg bg-[#F6F8F7] text-xs font-medium text-[#475550]">
                          {service.divisionLabel}
                        </span>
                      </div>
                      <h2 className="text-lg font-semibold text-[#00A862] group-hover:text-[#00874E]">
                        {service.title}
                      </h2>
                      <p className="text-sm text-[#5A6560] leading-relaxed">
                        {service.shortDesc} — {service.instruments}
                      </p>
                    </div>

                    <div className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#00A862] shrink-0">
                      View Service
                      <ArrowRightIcon className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
