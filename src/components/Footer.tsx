import Image from "next/image";
import Link from "next/link";
import { SITE_CONFIG } from "@/data/siteData";
import ikesiaLogoHd from "../../public/images/ikesia-logo-hd.png";
import { MailIcon, MapPinIcon, PhoneIcon } from "./Icons";

const USEFUL_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Our Services", href: "/services" },
  { label: "Careers", href: "/careers" },
  { label: "Book Appointment", href: SITE_CONFIG.appointmentPath },
];

const CAPABILITY_LINKS = [
  { label: "Physicochemical Assays", href: "/services/physicochemical-characterization" },
  { label: "Immunogenicity & Bioassays", href: "/services/functional-bioassays" },
  { label: "Method Qualification", href: "/services/method-qualification" },
  { label: "Stability & Impurities", href: "/services/stability" },
  { label: "Fermentation & Downstream", href: "/services/fermentation" },
];

export default function Footer() {
  return (
    <footer className="bg-[#043622] text-emerald-50 pt-8 sm:pt-10 pb-5">
      <div className="container-boxed">
        <div className="grid grid-cols-2 lg:grid-cols-12 gap-6 lg:gap-8 pb-6 border-b border-white/15">
          {/* Brand Column */}
          <div className="col-span-2 lg:col-span-3 flex items-start">
            <Link
              href="/"
              className="inline-flex items-center rounded-2xl bg-white px-4 py-3 shadow-xs"
            >
              <Image
                src={ikesiaLogoHd}
                alt="Ikesia Biologics"
                className="h-28 sm:h-32 w-auto object-contain"
              />
            </Link>
          </div>

          {/* Useful Links */}
          <div className="col-span-1 lg:col-span-2 space-y-2">
            <h6 className="text-xs font-semibold uppercase tracking-wider text-[#1CD276]">
              Useful Links
            </h6>
            <ul className="space-y-1.5 text-xs sm:text-[13px] text-emerald-100/85">
              {USEFUL_LINKS.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-[#1CD276] transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Core Capabilities */}
          <div className="col-span-1 lg:col-span-3 space-y-2">
            <h6 className="text-xs font-semibold uppercase tracking-wider text-[#1CD276]">
              Core Capabilities
            </h6>
            <ul className="space-y-1.5 text-xs sm:text-[13px] text-emerald-100/85">
              {CAPABILITY_LINKS.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-[#1CD276] transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Office Information */}
          <div className="col-span-2 lg:col-span-3 space-y-2">
            <h6 className="text-xs font-semibold uppercase tracking-wider text-[#1CD276]">
              Office Information
            </h6>
            <p className="text-xs text-emerald-100/85 leading-relaxed flex items-start gap-2">
              <MapPinIcon className="w-3.5 h-3.5 text-[#1CD276] shrink-0 mt-0.5" />
              <span>{SITE_CONFIG.headOffice.address}</span>
            </p>
            <p className="text-xs text-emerald-100/85 flex items-center gap-2">
              <MailIcon className="w-3.5 h-3.5 text-[#1CD276] shrink-0" />
              <a href={`mailto:${SITE_CONFIG.email}`} className="hover:text-white">
                {SITE_CONFIG.email}
              </a>
            </p>
            <p className="text-xs text-emerald-100/85 flex items-center gap-2">
              <PhoneIcon className="w-3.5 h-3.5 text-[#1CD276] shrink-0" />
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
        </div>

        <div className="pt-4 grid grid-cols-1 lg:grid-cols-3 items-center gap-2 text-xs text-emerald-100/75 text-center">
          <p className="lg:text-left">© 2026 {SITE_CONFIG.legalName} All rights reserved.</p>

          <p className="lg:text-center">
            Designed &amp; Developed by{" "}
            <a
              href="https://www.jayanticybernetics.in/?utm_source=ikesiabiologics&utm_medium=footer&utm_campaign=client_credit"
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: "Ikesia Biologics",
              url: "https://ikesiabiologics.com",
              creator: {
                "@type": "Organization",
                name: "Jayanti Cybernetics",
                url: "https://jayanticybernetics.in",
              },
            }),
          }}
        />
      </div>
    </footer>
  );
}
