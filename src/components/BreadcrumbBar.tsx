"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { getServiceBySlug } from "@/data/siteData";

const ROUTE_LABELS: Record<string, string> = {
  "/about": "About Us",
  "/services": "Services",
  "/careers": "Careers",
  "/contact": "Contact Us",
  "/appointment": "Book Appointment",
  "/products": "Assays & Capabilities",
  "/resources": "Resources",
};

interface CrumbItem {
  label: string;
  href?: string;
}

function buildBreadcrumbs(pathname: string): CrumbItem[] | null {
  const normalized = pathname === "/" ? "/" : pathname.replace(/\/+$/, "");
  if (!normalized || normalized === "/") {
    return null;
  }

  if (normalized.startsWith("/services/")) {
    const slug = normalized.slice("/services/".length).split("/")[0];
    const title = getServiceBySlug(slug)?.title ?? slug;
    return [
      { label: "Home", href: "/" },
      { label: "Services", href: "/services" },
      { label: title },
    ];
  }

  const mappedLabel = ROUTE_LABELS[normalized];
  const fallbackLabel = normalized
    .slice(1)
    .split("/")
    .pop()
    ?.replace(/-/g, " ")
    .replace(/\b\w/g, (ch) => ch.toUpperCase());

  return [
    { label: "Home", href: "/" },
    { label: mappedLabel ?? fallbackLabel ?? "Page" },
  ];
}

/** White top breadcrumb bar rendered below Navbar on all non-home routes. */
export default function BreadcrumbBar() {
  const pathname = usePathname() || "/";
  const crumbs = buildBreadcrumbs(pathname);

  if (!crumbs) {
    return null;
  }

  return (
    <nav aria-label="Breadcrumb" className="bg-white border-b border-slate-200/70">
      <div className="container-boxed py-2.5">
        <ol className="flex flex-wrap items-center gap-2 text-xs sm:text-[13px] text-[#5A6560]">
          {crumbs.map((crumb, idx) => {
            const isLast = idx === crumbs.length - 1;
            return (
              <li key={`${crumb.label}-${idx}`} className="inline-flex items-center gap-2">
                {idx > 0 && (
                  <span aria-hidden="true" className="text-slate-400 select-none">
                    &raquo;
                  </span>
                )}
                {isLast || !crumb.href ? (
                  <span aria-current="page" className="font-semibold text-[#111916]">
                    {crumb.label}
                  </span>
                ) : (
                  <Link href={crumb.href} className="hover:text-[#00A862] transition-colors">
                    {crumb.label}
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </nav>
  );
}
