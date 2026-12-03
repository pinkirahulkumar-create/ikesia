"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { SITE_CONFIG } from "@/data/siteData";
import ikesiaLogo from "../../public/images/ikesia-logo-bold.png";
import {
  ChevronDownIcon,
  GlobeIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
} from "./Icons";

const WHO_WE_ARE_LINKS = [
  { label: "About Us", href: "/about" },
  { label: "Leadership (Founders)", href: "/about#leadership" },
  { label: "Bengaluru Labs & BBC", href: "/about#facilities" },
  { label: "Quality & Regulatory", href: "/about#regulatory" },
];

const CAPABILITY_LINKS = [
  { label: "All Assays & Capabilities", href: "/products" },
  { label: "Biologics Characterization", href: "/products?category=physicochemical" },
  { label: "Functional Bioassays", href: "/products?category=bioassays" },
  { label: "Biosimilarity & Stability", href: "/products?category=biosimilarity-stability" },
  { label: "Fermentation & Downstream", href: "/products?category=fermentation" },
];

const SERVICE_LINKS = [
  { label: "All Development Services", href: "/services" },
  { label: "Physicochemical Characterization", href: "/services/physicochemical-characterization" },
  { label: "Functional Characterization & Bioassays", href: "/services/functional-bioassays" },
  { label: "Method Development & Qualification", href: "/services/method-qualification" },
  { label: "Stability Testing & Forced Degradation", href: "/services/stability" },
  { label: "Impurity Characterization", href: "/services/impurities" },
  { label: "Reference Standard Qualification", href: "/services/reference-standard" },
  { label: "Biosimilarity Assessment", href: "/services/biosimilarity" },
  { label: "Regulatory Query Support", href: "/services/regulatory" },
  { label: "Fermentation Upscaling & Downstream", href: "/services/fermentation" },
];

const RESOURCE_LINKS = [
  { label: "Technical Focus & Molecules", href: "/resources#blogs" },
  { label: "BBC Instruments Brochure (PDF)", href: "/resources#instruments" },
  { label: "Method Qualification & Regulatory", href: "/resources#policies" },
  { label: "Careers at Ikesia", href: "/resources#careers" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-slate-200/80 shadow-xs">
      {/* Crisp White Top Utility Bar */}
      <div className="bg-white border-b border-slate-200/70 text-[#475550] text-xs">
        <div className="container-boxed py-2 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-4">
            <span className="inline-flex items-center gap-1.5 font-medium text-[#111916]">
              <MapPinIcon className="w-3.5 h-3.5 text-[#00A862]" />
              Electronic City, Bengaluru • India
            </span>
            <span className="hidden sm:inline text-slate-300">|</span>
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="inline-flex items-center gap-1.5 hover:text-[#00A862] transition-colors"
            >
              <MailIcon className="w-3.5 h-3.5 text-[#00A862]" />
              {SITE_CONFIG.email}
            </a>
            <a
              href={`tel:${SITE_CONFIG.phone.replace(/\s+/g, "")}`}
              className="hidden sm:inline-flex items-center gap-1.5 hover:text-[#00A862] transition-colors"
            >
              <PhoneIcon className="w-3.5 h-3.5 text-[#00A862]" />
              {SITE_CONFIG.phone}
            </a>
          </div>
          <div className="flex items-center gap-4">
            <Link
              href={SITE_CONFIG.appointmentPath}
              className="hover:text-[#00A862] transition-colors font-medium text-[#111916]"
            >
              Book Appointment
            </Link>
            <span className="inline-flex items-center gap-1 text-[#5A6560] font-medium">
              <GlobeIcon className="w-3.5 h-3.5 text-[#00A862]" />
              EN
            </span>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="container-boxed h-20 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center shrink-0 group py-1">
          <Image
            src={ikesiaLogo}
            alt="Ikesia Biologics"
            priority
            className="h-14 w-auto object-contain transition-transform group-hover:scale-[1.02]"
          />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#111916]">
          <div className="relative group py-2">
            <Link
              href="/about"
              className="inline-flex items-center gap-1 hover:text-[#00A862] transition-colors"
            >
              About Us
              <ChevronDownIcon className="w-4 h-4 text-[#5A6560] group-hover:text-[#00A862]" />
            </Link>
            <div className="invisible opacity-0 group-hover:visible group-hover:opacity-100 transition-all duration-150 absolute left-0 top-full pt-2 w-60">
              <div className="bg-white rounded-xl border border-slate-200 shadow-lg py-2">
                {WHO_WE_ARE_LINKS.map((item) => (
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

          <div className="relative group py-2">
            <Link
              href="/products"
              className="inline-flex items-center gap-1 hover:text-[#00A862] transition-colors"
            >
              Assays &amp; Capabilities
              <ChevronDownIcon className="w-4 h-4 text-[#5A6560] group-hover:text-[#00A862]" />
            </Link>
            <div className="invisible opacity-0 group-hover:visible group-hover:opacity-100 transition-all duration-150 absolute left-0 top-full pt-2 w-64">
              <div className="bg-white rounded-xl border border-slate-200 shadow-lg py-2">
                {CAPABILITY_LINKS.map((item) => (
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

          <div className="relative group py-2">
            <Link
              href="/services"
              className="inline-flex items-center gap-1 hover:text-[#00A862] transition-colors"
            >
              Services
              <ChevronDownIcon className="w-4 h-4 text-[#5A6560] group-hover:text-[#00A862]" />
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

          <div className="relative group py-2">
            <Link
              href="/resources"
              className="inline-flex items-center gap-1 hover:text-[#00A862] transition-colors"
            >
              Resources
              <ChevronDownIcon className="w-4 h-4 text-[#5A6560] group-hover:text-[#00A862]" />
            </Link>
            <div className="invisible opacity-0 group-hover:visible group-hover:opacity-100 transition-all duration-150 absolute left-0 top-full pt-2 w-68">
              <div className="bg-white rounded-xl border border-slate-200 shadow-lg py-2">
                {RESOURCE_LINKS.map((item) => (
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
        </nav>

        {/* Desktop CTAs */}
        <div className="hidden lg:flex items-center gap-3">
          <Link
            href={SITE_CONFIG.appointmentPath}
            className="px-4 py-2.5 text-sm font-medium rounded-xl border border-slate-200 text-[#111916] hover:border-[#00A862] hover:text-[#00A862] transition-colors"
          >
            Appointment
          </Link>
          <Link
            href="/contact"
            className="px-5 py-2.5 text-sm font-semibold rounded-xl bg-[#00A862] text-white hover:bg-[#00874E] transition-colors shadow-xs"
          >
            Contact Us
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          className="lg:hidden p-2.5 rounded-lg border border-slate-200 text-[#111916] hover:bg-[#F6F8F7] touch-manipulation"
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
        <div className="lg:hidden bg-white border-t border-slate-200 px-4 py-4 space-y-3 max-h-[calc(100dvh-7.5rem)] overflow-y-auto">
          <div className="space-y-1">
            <Link
              href="/about"
              onClick={() => setMobileOpen(false)}
              className="block px-2 py-2 text-xs font-semibold uppercase tracking-wider text-[#00A862] touch-manipulation"
            >
              About Us
            </Link>
            {WHO_WE_ARE_LINKS.slice(1).map((item) => (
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
              href="/services"
              onClick={() => setMobileOpen(false)}
              className="block px-2 py-2 text-xs font-semibold uppercase tracking-wider text-[#00A862] touch-manipulation"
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
              href="/products"
              onClick={() => setMobileOpen(false)}
              className="block px-2 py-2 text-sm font-medium text-[#111916] hover:text-[#00A862] touch-manipulation"
            >
              Assays &amp; Characterization Matrix
            </Link>
            <Link
              href="/resources"
              onClick={() => setMobileOpen(false)}
              className="block px-2 py-2 text-sm font-medium text-[#111916] hover:text-[#00A862] touch-manipulation"
            >
              Resources &amp; BBC Instruments PDF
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
