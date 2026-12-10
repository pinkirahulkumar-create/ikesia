import type { Metadata } from "next";
import AppointmentFormClient from "@/components/AppointmentFormClient";
import { CheckCircleIcon, MailIcon, MapPinIcon, PhoneIcon } from "@/components/Icons";
import { SITE_CONFIG } from "@/data/siteData";

export const metadata: Metadata = {
  title: "Book Appointment",
  description:
    "Schedule an online scientific consultation or Electronic City Phase-1 Bengaluru lab visit with Ikesia Biologics.",
};

export default function AppointmentPage() {
  return (
    <div>
      <section className="relative overflow-hidden bg-gradient-to-br from-[#054E31] via-[#065938] to-[#086B43] text-white py-7 sm:py-9">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.06)_1px,transparent_1px)] bg-[size:56px_100%]"
        />
        <div className="container-boxed relative z-10 space-y-3 max-w-3xl">
          <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-white/10 border border-white/20 text-xs font-semibold text-[#1CD276]">
            Consultation Scheduling
          </span>
          <h1 className="text-2xl sm:text-3xl font-bold">
            Book an <span className="text-[#1CD276]">Appointment</span>
          </h1>
          <p className="text-base sm:text-lg text-emerald-50/90 font-normal leading-relaxed">
            Select a convenient date and time slot to speak with our biologics characterization,
            bioassay, or fermentation leadership team.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container-boxed grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7">
            <AppointmentFormClient />
          </div>

          <div className="lg:col-span-5 space-y-5">
            <div className="bg-[#F6F8F7] rounded-2xl border border-slate-200/90 p-6 space-y-4">
              <h2 className="text-xl font-semibold text-[#111916]">How Scheduling Works</h2>
              <ul className="space-y-3 text-sm text-[#5A6560]">
                <li className="flex items-start gap-2.5">
                  <CheckCircleIcon className="w-5 h-5 text-[#00A862] shrink-0 mt-0.5" />
                  <span>Choose your preferred date, IST time slot, and consultation topic.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircleIcon className="w-5 h-5 text-[#00A862] shrink-0 mt-0.5" />
                  <span>
                    Our team reviews availability and sends a confirmed meeting link (or lab gate
                    pass) directly to your email.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircleIcon className="w-5 h-5 text-[#00A862] shrink-0 mt-0.5" />
                  <span>
                    NDA-ready technical discussions covering mAbs, bispecifics, peptides, insulins,
                    ADCs, and biosimilars.
                  </span>
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200/90 p-6 space-y-3 text-sm text-[#5A6560] shadow-xs">
              <h3 className="text-lg font-semibold text-[#111916]">Bengaluru Laboratory</h3>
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
        </div>
      </section>
    </div>
  );
}
