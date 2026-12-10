"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { SITE_CONFIG } from "@/data/siteData";
import ikesiaLogo from "../../public/images/ikesia-emblem-hd.png";
import {
  ChevronDownIcon,
  GlobeIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
} from "./Icons";

const SERVICE_LINKS = [
  { label: "All Development Services", href: "/services" },
  { label: "Physicochemical Characterization", href: "/services/physicochemical-characterization" },
  { label: "Immunogenicity Characterization & Bioassays", href: "/services/functional-bioassays" },
  { label: "Method Development & Qualification", href: "/services/method-qualification" },
  { label: "Stability Testing & Forced Degradation", href: "/services/stability" },
  { label: "Impurity Characterization", href: "/services/impurities" },
  { label: "Reference Standard Qualification", href: "/services/reference-standard" },
  { label: "Biosimilarity Assessment", href: "/services/biosimilarity" },
  { label: "Regulatory Support", href: "/services/regulatory" },
  { label: "Fermentation & Downstream", href: "/services/fermentation" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname() || "/";
  const isTabActive = (prefix: string) =>
    prefix === "/"
      ? pathname === "/"
      : pathname === prefix || pathname.startsWith(`${prefix}/`);
  const desktopTabClass = (prefix: string) =>
    `inline-flex items-center gap-1 py-2 border-b-2 transition-colors ${
      isTabActive(prefix)
        ? "border-[#00A862] text-[#00A862] font-semibold"
        : "border-transparent hover:text-[#00A862]"
    }`;
  const mobileTabClass = (prefix: string, extra = "text-sm font-medium") =>
    `block px-2 py-2 ${extra} touch-manipulation transition-colors ${
      isTabActive(prefix)
        ? "text-[#00A862] underline decoration-2 underline-offset-4"
        : extra.includes("text-[#00A862]")
          ? ""
          : "text-[#111916] hover:text-[#00A862]"
    }`;

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-slate-200/80 shadow-xs">
      {/* Dark Forest Emerald Top Utility Bar */}
      <div className="hidden sm:block bg-[#043622] border-b border-[#086B43]/60 text-emerald-50/90 text-xs">
        <div className="container-boxed py-2 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-4">
            <span className="inline-flex items-center gap-1.5 font-medium text-white">
              <MapPinIcon className="w-3.5 h-3.5 text-[#1CD276]" />
              Electronic City, Bengaluru • India
            </span>
            <span className="hidden sm:inline text-emerald-200/30">|</span>
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="inline-flex items-center gap-1.5 hover:text-[#1CD276] transition-colors"
            >
              <MailIcon className="w-3.5 h-3.5 text-[#1CD276]" />
              {SITE_CONFIG.email}
            </a>
            <a
              href={`tel:${SITE_CONFIG.phone.replace(/\s+/g, "")}`}
              className="hidden sm:inline-flex items-center gap-1.5 hover:text-[#1CD276] transition-colors"
            >
              <PhoneIcon className="w-3.5 h-3.5 text-[#1CD276]" />
              {SITE_CONFIG.phone}
            </a>
          </div>
          <div className="flex items-center gap-4">
            <Link
              href={SITE_CONFIG.appointmentPath}
              className="hover:text-[#1CD276] transition-colors font-medium text-white"
            >
              Book Appointment
            </Link>
            <span className="inline-flex items-center gap-1 text-emerald-100/90 font-medium">
              <GlobeIcon className="w-3.5 h-3.5 text-[#1CD276]" />
              EN
            </span>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="container-boxed h-16 sm:h-20 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center shrink-0 group py-1">
          <Image
            src={ikesiaLogo}
            alt="Ikesia Biologics"
            priority
            className="h-11 sm:h-14 w-auto object-contain transition-transform group-hover:scale-[1.02]"
          />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#111916]">
          <Link href="/" className={desktopTabClass("/")}>
            Home
          </Link>

          <Link href="/about" className={desktopTabClass("/about")}>
            About Us
          </Link>

          <div className="relative group">
            <Link href="/services" className={desktopTabClass("/services")}>
              Services
              <ChevronDownIcon
                className={`w-4 h-4 transition-colors ${
                  isTabActive("/services")
                    ? "text-[#00A862]"
                    : "text-[#5A6560] group-hover:text-[#00A862]"
                }`}
              />
            </Link>
            <div className="invisible opacity-0 group-hover:visible group-hover:opacity-100 transition-all duration-150 absolute left-0 top-full pt-2 w-80">
              <div className="bg-white rounded-xl border border-slate-200 shadow-lg py-2">
                {SERVICE_LINKS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="block px-4 py-2 text-sm text-[#111916] hover:bg-[#F6F8F7] hover:text-[#00A862]"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <Link href="/careers" className={desktopTabClass("/careers")}>
            Careers
          </Link>
        </nav>

        {/* Desktop CTAs */}
        <div className="hidden lg:flex items-center gap-3">
          <Link
            href={SITE_CONFIG.appointmentPath}
            className={`px-4 py-2.5 text-sm font-medium rounded-xl border transition-colors ${
              isTabActive("/appointment")
                ? "border-[#00A862] text-[#00A862] bg-[#ECFDF5]/60 underline decoration-2 underline-offset-4"
                : "border-slate-200 text-[#111916] hover:border-[#00A862] hover:text-[#00A862]"
            }`}
          >
            Appointment
          </Link>
          <Link
            href="/contact"
            className={`px-5 py-2.5 text-sm font-semibold rounded-xl bg-[#00A862] text-white hover:bg-[#00874E] transition-colors shadow-xs ${
              isTabActive("/contact") ? "underline decoration-2 underline-offset-4" : ""
            }`}
          >
            Contact Us
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label="Toggle navigation menu"
          className="lg:hidden relative z-20 shrink-0 p-2.5 rounded-lg border border-slate-200 text-[#111916] hover:bg-[#F6F8F7] cursor-pointer touch-manipulation"
        >
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            {mobileOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Scrollable Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-slate-200 px-4 py-4 space-y-3 max-h-[calc(100dvh-4rem)] sm:max-h-[calc(100dvh-7.5rem)] overflow-y-auto">
          <div className="space-y-1">
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className={mobileTabClass("/")}
            >
              Home
            </Link>
            <Link
              href="/about"
              onClick={() => setMobileOpen(false)}
              className={mobileTabClass("/about")}
            >
              About Us
            </Link>
          </div>
          <div className="border-t border-slate-100 pt-2 space-y-1">
            <Link
              href="/services"
              onClick={() => setMobileOpen(false)}
              className={mobileTabClass("/services", "text-xs font-semibold uppercase tracking-wider text-[#00A862]")}
            >
              Services (Explorer)
            </Link>
            {SERVICE_LINKS.slice(1).map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="block px-2 py-2 text-sm text-[#111916] hover:text-[#00A862] touch-manipulation"
              >
                {item.label}
              </Link>
            ))}
          </div>
          <div className="border-t border-slate-100 pt-2 space-y-1">
            <Link
              href="/careers"
              onClick={() => setMobileOpen(false)}
              className={mobileTabClass("/careers")}
            >
              Careers
            </Link>
          </div>
          <div className="pt-2 flex gap-2">
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="flex-1 text-center py-2.5 rounded-xl bg-[#00A862] text-white text-sm font-semibold touch-manipulation"
            >
              Contact Us
            </Link>
            <Link
              href={SITE_CONFIG.appointmentPath}
              onClick={() => setMobileOpen(false)}
              className="flex-1 text-center py-2.5 rounded-xl border border-slate-200 text-[#111916] text-sm font-medium touch-manipulation"
            >
              Appointment
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
