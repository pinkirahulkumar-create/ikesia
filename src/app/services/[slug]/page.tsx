import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRightIcon,
  CheckCircleIcon,
  FlaskIcon,
  PhoneIcon,
  ShieldIcon,
} from "@/components/Icons";
import {
  ASSAY_CAPABILITIES,
  getServiceBySlug,
  SERVICE_CATALOG,
  SITE_CONFIG,
} from "@/data/siteData";
import aboutLabImg from "../../../../public/images/about-lab.png";
import bioassaysImg from "../../../../public/images/bioassays.jpg";
import characterizationImg from "../../../../public/images/characterization.png";

const SERVICE_IMAGES = {
  characterization: characterizationImg,
  bioassays: bioassaysImg,
  lab: aboutLabImg,
};

export function generateStaticParams() {
  return SERVICE_CATALOG.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) {
    return {
      title: "Service Not Found",
    };
  }
  return {
    title: `${service.title} — Ikesia Biologics`,
    description: service.description,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const relatedAssays = ASSAY_CAPABILITIES.filter((assay) =>
    service.relatedAssayIds.includes(assay.id)
  );
  const siblingServices = SERVICE_CATALOG.filter((item) => item.slug !== service.slug).slice(
    0,
    3
  );

  return (
    <div>
      {/* RICH JEWEL EMERALD HERO HEADER */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#054E31] via-[#065938] to-[#086B43] text-white py-14 lg:py-18">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.06)_1px,transparent_1px)] bg-[size:56px_100%]"
        />
        <div className="container-boxed relative z-10 space-y-6">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-xs text-emerald-100/80"
          >
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <span>&gt;</span>
            <Link href="/services" className="hover:text-white transition-colors">
              Services
            </Link>
            <span>&gt;</span>
            <span className="text-white font-medium">{service.title}</span>
          </nav>

          <div className="max-w-3xl space-y-4">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="px-3 py-1 rounded-full bg-white/10 border border-white/20 text-xs font-semibold text-[#1CD276]">
                {service.divisionLabel}
              </span>
              <span className="px-3 py-1 rounded-full bg-white/10 border border-white/20 text-xs font-medium text-white">
                {service.techniqueCode} • {service.tagCode}
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-bold leading-tight text-white">
              {service.title}
            </h1>

            <p className="text-base sm:text-lg text-emerald-50/90 leading-relaxed font-light">
              {service.description}
            </p>

            <div className="flex flex-wrap gap-3.5 pt-2">
              <Link
                href={`/contact?service=${encodeURIComponent(service.title)}`}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#00A862] hover:bg-[#00874E] text-white font-semibold text-sm transition-colors shadow-sm"
              >
                Request Study Proposal
                <ArrowRightIcon className="w-4 h-4" />
              </Link>
              <Link
                href={SITE_CONFIG.appointmentPath}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-white/30 hover:bg-white/10 text-white font-semibold text-sm transition-colors"
              >
                Schedule Scientific Call
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* MAIN TECHNICAL SCOPE + SIDEBAR */}
      <section className="py-16 bg-white">
        <div className="container-boxed grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Detailed Scope & Related Assays */}
          <div className="lg:col-span-8 space-y-8">
            <div className="space-y-2">
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#ECFDF5] border border-emerald-200/70 text-xs font-semibold text-[#00A862]">
                Detailed Technical Scope
              </span>
              <h2 className="text-2xl sm:text-3xl font-semibold text-[#111916]">
                Methods, <span className="text-[#00A862]">Workflows</span> &amp; Analytical
                Parameters
              </h2>
            </div>

            <div className="space-y-5">
              {service.scopeGroups.map((group) => (
                <div
                  key={group.heading}
                  className="rounded-2xl bg-[#F6F8F7] border border-slate-200/80 p-6 sm:p-7 space-y-4"
                >
                  <h3 className="text-lg font-semibold text-[#111916]">{group.heading}</h3>
                  <ul className="space-y-3">
                    {group.points.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-3 text-sm text-[#111916] leading-relaxed"
                      >
                        <CheckCircleIcon className="w-5 h-5 text-[#00A862] shrink-0 mt-0.5" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-3 shadow-xs">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#00A862]">
                <FlaskIcon className="w-4 h-4" />
                Instrumentation &amp; Platforms
              </div>
              <p className="text-sm sm:text-base font-medium text-[#111916] leading-relaxed">
                {service.instruments}
              </p>
            </div>

            {relatedAssays.length > 0 && (
              <div className="space-y-4 pt-2">
                <h3 className="text-xl font-semibold text-[#111916]">
                  Linked Assay &amp; Capability Modules
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {relatedAssays.map((assay) => (
                    <div
                      key={assay.id}
                      className="rounded-2xl border border-slate-200 bg-[#F6F8F7] p-5 space-y-2.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-[#00A862]">
                          {assay.categoryLabel}
                        </span>
                        <span className="px-2 py-0.5 rounded-md bg-white border border-slate-200 text-[11px] font-semibold text-[#111916]">
                          {assay.techniqueCode}
                        </span>
                      </div>
                      <h4 className="text-base font-semibold text-[#111916]">{assay.name}</h4>
                      <p className="text-xs text-[#5A6560] leading-relaxed">{assay.summary}</p>
                      <Link
                        href={`/products?category=${assay.category}`}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#00A862] hover:text-[#00874E] pt-1"
                      >
                        Inspect in Assay Matrix
                        <ArrowRightIcon className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Sticky Sidebar */}
          <aside className="lg:col-span-4 space-y-5 lg:sticky lg:top-28">
            <div className="rounded-2xl border border-slate-200 bg-[#F6F8F7] p-2">
              <Image
                src={SERVICE_IMAGES[service.imageKey]}
                alt={service.title}
                className="w-full h-52 object-cover rounded-xl"
              />
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4 shadow-xs">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#00A862]">
                <ShieldIcon className="w-4 h-4" />
                Study Deliverables
              </div>
              <ul className="space-y-2.5 text-sm text-[#5A6560]">
                {service.deliverables.map((del) => (
                  <li key={del} className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#00A862] mt-2 shrink-0" />
                    <span>{del}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-3 shadow-xs">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#111916]">
                Supported Modalities
              </p>
              <div className="flex flex-wrap gap-2">
                {service.modalities.map((mol) => (
                  <Link
                    key={mol}
                    href={`/services?modality=${encodeURIComponent(mol)}`}
                    className="px-3 py-1 rounded-full bg-[#F6F8F7] border border-slate-200 hover:border-[#00A862] text-xs font-medium text-[#111916] hover:text-[#00A862] transition-colors"
                  >
                    {mol}
                  </Link>
                ))}
              </div>
            </div>

            <div className="rounded-2xl bg-gradient-to-br from-[#054E31] to-[#086B43] text-white p-6 space-y-4">
              <h3 className="text-lg font-semibold">Discuss This Service</h3>
              <p className="text-xs text-emerald-50/85 leading-relaxed font-light">
                Speak directly with our Electronic City Phase-1 leads ({SITE_CONFIG.phone}) for
                study timelines and regulatory scope.
              </p>
              <div className="space-y-2.5">
                <Link
                  href={`/contact?service=${encodeURIComponent(service.title)}`}
                  className="inline-flex items-center justify-center gap-2 w-full py-2.5 px-5 rounded-xl bg-[#00A862] hover:bg-[#00874E] text-white text-sm font-semibold transition-colors"
                >
                  Request Study Proposal
                  <ArrowRightIcon className="w-4 h-4" />
                </Link>
                <a
                  href={SITE_CONFIG.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 w-full py-2.5 px-5 rounded-xl border border-white/25 hover:bg-white/10 text-white text-sm font-semibold transition-colors"
                >
                  <PhoneIcon className="w-4 h-4 text-[#1CD276]" />
                  WhatsApp Scientific Team
                </a>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* SIBLING SERVICES STRIP */}
      <section className="py-14 bg-[#F6F8F7] border-t border-slate-200/80">
        <div className="container-boxed space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-[#00A862]">
                Continue Exploring
              </span>
              <h2 className="text-2xl sm:text-3xl font-semibold text-[#111916]">
                Other Development Services
              </h2>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white border border-slate-200 hover:border-[#00A862] text-sm font-semibold text-[#111916] transition-colors"
            >
              Browse All 9 Services
              <ArrowRightIcon className="w-4 h-4 text-[#00A862]" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {siblingServices.map((other) => (
              <Link
                key={other.slug}
                href={`/services/${other.slug}`}
                className="group rounded-2xl bg-white border border-slate-200/90 hover:border-[#00A862] p-6 flex flex-col justify-between space-y-4 transition-all shadow-xs"
              >
                <div className="space-y-2">
                  <span className="text-xs font-semibold text-[#00A862]">
                    {other.divisionLabel}
                  </span>
                  <h3 className="text-lg font-semibold text-[#111916] group-hover:text-[#00A862] transition-colors">
                    {other.title}
                  </h3>
                  <p className="text-xs text-[#5A6560] leading-relaxed">{other.shortDesc}</p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#00A862]">
                  Open Service Page
                  <ArrowRightIcon className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
