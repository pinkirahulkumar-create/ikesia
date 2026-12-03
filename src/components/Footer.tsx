import Image from "next/image";
import Link from "next/link";
import { MOLECULE_CLASSES, SITE_CONFIG } from "@/data/siteData";
import ikesiaLogoHd from "../../public/images/ikesia-logo-hd.png";
import { MailIcon, MapPinIcon, PhoneIcon } from "./Icons";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-br from-[#054229] to-[#043622] text-emerald-50 pt-16 pb-8">
      <div className="container-boxed">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/15">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <Link
              href="/"
              className="inline-flex items-center rounded-2xl bg-white px-5 py-3.5 shadow-sm"
            >
              <Image
                src={ikesiaLogoHd}
                alt="Ikesia Biologics"
                className="h-24 w-auto object-contain"
              />
            </Link>
            <p className="text-sm text-emerald-100/85 leading-relaxed">
              {SITE_CONFIG.description}
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              {SITE_CONFIG.qualityStandards.map((item) => (
                <span
                  key={item.code}
                  className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-white/10 text-emerald-100 border border-white/15"
                >
                  {item.code}
                </span>
              ))}
            </div>
          </div>

          {/* Useful Links */}
          <div className="lg:col-span-2 space-y-3">
            <h6 className="text-xs font-semibold uppercase tracking-wider text-[#1CD276]">
              Useful Links
            </h6>
            <ul className="space-y-2 text-sm text-emerald-100/85">
              <li>
                <Link href="/" className="hover:text-[#1CD276] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[#1CD276] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/about#leadership" className="hover:text-[#1CD276] transition-colors">
                  Leadership
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-[#1CD276] transition-colors">
                  Our Services
                </Link>
              </li>
              <li>
                <Link
                  href="/resources#instruments"
                  className="hover:text-[#1CD276] transition-colors"
                >
                  BBC Instruments PDF
                </Link>
              </li>
              <li>
                <Link
                  href={SITE_CONFIG.appointmentPath}
                  className="hover:text-[#1CD276] transition-colors"
                >
                  Book Appointment
                </Link>
              </li>
            </ul>
          </div>

          {/* Analytical & Bioprocess Services */}
          <div className="lg:col-span-3 space-y-3">
            <h6 className="text-xs font-semibold uppercase tracking-wider text-[#1CD276]">
              Core Capabilities
            </h6>
            <ul className="space-y-2 text-sm text-emerald-100/85">
              <li>
                <Link
                  href="/services/physicochemical-characterization"
                  className="hover:text-[#1CD276] transition-colors"
                >
                  Physicochemical Characterization
                </Link>
              </li>
              <li>
                <Link
                  href="/services/functional-bioassays"
                  className="hover:text-[#1CD276] transition-colors"
                >
                  Functional Bioassays
                </Link>
              </li>
              <li>
                <Link
                  href="/services/method-qualification"
                  className="hover:text-[#1CD276] transition-colors"
                >
                  Method Qualification
                </Link>
              </li>
              <li>
                <Link href="/services/stability" className="hover:text-[#1CD276] transition-colors">
                  Stability &amp; Impurity Testing
                </Link>
              </li>
              <li>
                <Link
                  href="/services/reference-standard"
                  className="hover:text-[#1CD276] transition-colors"
                >
                  Reference Standard &amp; Biosimilarity
                </Link>
              </li>
              <li>
                <Link
                  href="/services/fermentation"
                  className="hover:text-[#1CD276] transition-colors"
                >
                  Fermentation Upscaling &amp; Downstream
                </Link>
              </li>
            </ul>
          </div>

          {/* Office Information & Molecules */}
          <div className="lg:col-span-3 space-y-4">
            <div className="space-y-2.5">
              <h6 className="text-xs font-semibold uppercase tracking-wider text-[#1CD276]">
                Office Information
              </h6>
              <p className="text-sm text-emerald-100/85 flex items-start gap-2">
                <MapPinIcon className="w-4 h-4 text-[#1CD276] shrink-0 mt-0.5" />
                <span>{SITE_CONFIG.headOffice.address}</span>
              </p>
              <p className="text-sm text-emerald-100/85 flex items-center gap-2">
                <MailIcon className="w-4 h-4 text-[#1CD276] shrink-0" />
                <a href={`mailto:${SITE_CONFIG.email}`} className="hover:text-white">
                  {SITE_CONFIG.email}
                </a>
              </p>
              <p className="text-sm text-emerald-100/85 flex items-center gap-2">
                <PhoneIcon className="w-4 h-4 text-[#1CD276] shrink-0" />
                <a
                  href={`tel:${SITE_CONFIG.phone.replace(/\s+/g, "")}`}
                  className="hover:text-white"
                >
                  {SITE_CONFIG.phone}
                </a>
                <span className="text-emerald-200/40">•</span>
                <a
                  href={SITE_CONFIG.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[#1CD276] hover:text-white font-medium"
                >
                  WhatsApp
                </a>
              </p>
            </div>

            <div className="space-y-2 pt-1">
              <h6 className="text-xs font-semibold uppercase tracking-wider text-[#1CD276]">
                Molecule Coverage
              </h6>
              <div className="flex flex-wrap gap-1.5">
                {MOLECULE_CLASSES.slice(0, 6).map((mol) => (
                  <Link
                    key={mol}
                    href={`/services?modality=${encodeURIComponent(mol)}`}
                    className="text-xs px-2.5 py-1 rounded-lg bg-white/10 border border-white/15 text-emerald-50 hover:border-[#1CD276] hover:text-white transition-colors"
                  >
                    {mol}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 grid grid-cols-1 lg:grid-cols-3 items-center gap-4 text-xs text-emerald-100/75 text-center">
          <p className="lg:text-left">© 2026 {SITE_CONFIG.legalName} All rights reserved.</p>

          <p className="lg:text-center">
            Designed &amp; Developed by{" "}
            <a
              href="https://www.jayanticybernetics.in/"
              target="_blank"
              rel="noopener"
              title="Jayanti Cybernetics — Website & Software Development Company"
              className="text-[#1CD276] hover:text-white font-semibold hover:underline transition-colors"
            >
              Jayanti Cybernetics
            </a>
          </p>

          <p className="lg:text-right">
            Biologics Characterization &amp; Bioprocessing CRO • Bengaluru
          </p>
        </div>
      </div>
    </footer>
  );
}
