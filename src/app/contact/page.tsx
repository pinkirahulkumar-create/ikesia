import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import ContactFormClient from "@/components/ContactFormClient";
import { ArrowRightIcon, MailIcon, MapPinIcon, PhoneIcon } from "@/components/Icons";
import { SITE_CONFIG } from "@/data/siteData";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Ikesia Biologics in Electronic City Phase-1, Bengaluru for biologics characterization, bioassays, biosimilarity, or fermentation inquiries.",
};

export default function ContactPage() {
  return (
    <div>
      <section className="relative overflow-hidden bg-gradient-to-br from-[#054E31] via-[#065938] to-[#086B43] text-white py-7 sm:py-9">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.06)_1px,transparent_1px)] bg-[size:56px_100%]"
        />
        <div className="container-boxed relative z-10 space-y-3 max-w-3xl">
          <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-white/10 border border-white/20 text-xs font-semibold text-[#1CD276]">
            Contact Ikesia Biologics
          </span>
          <h1 className="text-2xl sm:text-3xl font-bold">
            Get in <span className="text-[#1CD276]">Touch</span> With Us
          </h1>
          <p className="text-base sm:text-lg text-emerald-50/90 font-normal leading-relaxed">
            Reach our Electronic City Phase-1 laboratory and scientific leadership in Bengaluru to
            discuss your biologics development program.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container-boxed space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7">
              <Suspense
                fallback={
                  <div className="rounded-2xl bg-white p-8 border border-slate-200 text-sm text-[#5A6560]">
                    Loading inquiry form...
                  </div>
                }
              >
                <ContactFormClient />
              </Suspense>
            </div>

            <div className="lg:col-span-5 space-y-5">
              <div className="bg-white rounded-2xl border border-slate-200/90 p-6 space-y-4 shadow-xs">
                <h2 className="text-xl font-semibold text-[#111916]">Our Office Information</h2>
                <div className="space-y-3 text-sm text-[#5A6560]">
                  <p className="flex items-start gap-2.5">
                    <MapPinIcon className="w-5 h-5 text-[#00A862] shrink-0 mt-0.5" />
                    <span>{SITE_CONFIG.headOffice.address}</span>
                  </p>
                  <p className="flex items-center gap-2.5">
                    <MailIcon className="w-5 h-5 text-[#00A862] shrink-0" />
                    <a
                      href={`mailto:${SITE_CONFIG.email}`}
                      className="text-[#111916] font-medium hover:text-[#00A862]"
                    >
                      {SITE_CONFIG.email}
                    </a>
                  </p>
                  <p className="flex items-center gap-2.5">
                    <PhoneIcon className="w-5 h-5 text-[#00A862] shrink-0" />
                    <a
                      href={`tel:${SITE_CONFIG.phone.replace(/\s+/g, "")}`}
                      className="text-[#111916] font-medium hover:text-[#00A862]"
                    >
                      {SITE_CONFIG.phone}
                    </a>
                  </p>
                </div>
              </div>

              <div className="bg-[#F6F8F7] rounded-2xl border border-slate-200/90 p-6 space-y-3 shadow-xs">
                <span className="inline-block px-3 py-1 rounded-full bg-white border border-slate-200 text-xs font-semibold text-[#00A862]">
                  Direct Consultation &amp; Quick Connect
                </span>
                <h3 className="text-lg font-semibold text-[#111916]">
                  Book Appointment or Chat on WhatsApp
                </h3>
                <p className="text-sm text-[#5A6560] leading-relaxed">
                  Schedule a virtual technical consultation or message our team directly on
                  WhatsApp ({SITE_CONFIG.phone}).
                </p>
                <div className="flex flex-wrap gap-3 pt-1">
                  <Link
                    href={SITE_CONFIG.appointmentPath}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#00A862] hover:bg-[#00874E] text-white text-sm font-semibold transition-colors shadow-xs"
                  >
                    Book Appointment
                    <ArrowRightIcon className="w-4 h-4" />
                  </Link>
                  <a
                    href={SITE_CONFIG.whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white border border-slate-200 hover:border-[#00A862] text-[#111916] text-sm font-semibold transition-colors"
                  >
                    <PhoneIcon className="w-4 h-4 text-[#00A862]" />
                    WhatsApp Chat
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200/90 p-4 sm:p-6 space-y-4 shadow-xs">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-[#00A862]">
                  {SITE_CONFIG.headOffice.mapLabel}
                </p>
                <h2 className="text-lg font-semibold text-[#111916]">
                  {SITE_CONFIG.headOffice.name}
                </h2>
              </div>
              <p className="text-xs text-[#5A6560] max-w-md">{SITE_CONFIG.headOffice.address}</p>
            </div>
            <iframe
              src={SITE_CONFIG.mapEmbedUrl}
              title={SITE_CONFIG.headOffice.name}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-72 sm:h-80 rounded-xl border border-slate-200"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
