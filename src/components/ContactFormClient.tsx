"use client";

import { useSearchParams } from "next/navigation";
import { type FormEvent, useState } from "react";
import { SITE_CONFIG } from "@/data/siteData";
import { ArrowRightIcon, CheckCircleIcon, MailIcon, PhoneIcon } from "./Icons";

export default function ContactFormClient() {
  const searchParams = useSearchParams();
  const productParam = searchParams.get("product") ?? "";
  const serviceParam = searchParams.get("service") ?? "";

  return (
    <ContactFormInner
      key={`${productParam}|${serviceParam}`}
      productParam={productParam}
      serviceParam={serviceParam}
    />
  );
}

function ContactFormInner({
  productParam,
  serviceParam,
}: {
  productParam: string;
  serviceParam: string;
}) {
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [moleculeClass, setMoleculeClass] = useState("mAb / Bispecific mAb");
  const [inquiryType, setInquiryType] = useState(
    serviceParam || "Biologics Characterization"
  );
  const [message, setMessage] = useState(
    productParam
      ? `Requesting technical scope, timeline, and study quote for: ${productParam}.`
      : ""
  );
  const [website, setWebsite] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [statusMode, setStatusMode] = useState<"idle" | "sent" | "local_fallback">("idle");

  function buildDirectLinks() {
    const subject = encodeURIComponent(`Ikesia Biologics Inquiry: ${inquiryType} (${name || "Client"})`);
    const bodyText = [
      `Name: ${name}`,
      `Organization: ${company || "Not provided"}`,
      `Email: ${email}`,
      `Phone / WhatsApp: ${phone || "Not provided"}`,
      `Molecule Category: ${moleculeClass}`,
      `Service Area: ${inquiryType}`,
      "",
      "Study Scope:",
      message,
    ].join("\n");

    return {
      mailtoHref: `mailto:${SITE_CONFIG.email}?subject=${subject}&body=${encodeURIComponent(bodyText)}`,
      whatsappHref: `${SITE_CONFIG.whatsappUrl}?text=${encodeURIComponent(bodyText)}`,
    };
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError("Please fill in your name, work email address, and project scope.");
      return;
    }

    setError("");
    setSubmitting(true);

    try {
      const res = await fetch(SITE_CONFIG.contactEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          company: company.trim(),
          email: email.trim(),
          phone: phone.trim(),
          moleculeClass,
          inquiryType,
          message: message.trim(),
          website,
        }),
      });

      const contentType = res.headers.get("content-type") ?? "";
      if (!contentType.includes("application/json")) {
        setStatusMode("local_fallback");
        return;
      }

      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        setError(
          data.error ||
            `Could not send via mail server. Please email ${SITE_CONFIG.email} directly.`
        );
        return;
      }

      setStatusMode("sent");
    } catch {
      setError(
        `Network error while sending inquiry. Please email ${SITE_CONFIG.email} or use WhatsApp below.`
      );
    } finally {
      setSubmitting(false);
    }
  }

  if (statusMode === "sent" || statusMode === "local_fallback") {
    const { mailtoHref, whatsappHref } = buildDirectLinks();
    const isServerSent = statusMode === "sent";

    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm space-y-5">
        <div className="w-12 h-12 rounded-full bg-[#ECFDF5] text-[#00A862] flex items-center justify-center mx-auto">
          <CheckCircleIcon className="w-7 h-7" />
        </div>
        <h3 className="text-2xl font-semibold text-[#111916]">
          {isServerSent
            ? "Inquiry Sent to Ikesia Biologics"
            : "Local Preview Mode — PHP Mailer Ready for Hosting"}
        </h3>
        <p className="text-sm text-[#5A6560] max-w-lg mx-auto leading-relaxed">
          {isServerSent ? (
            <>
              Thank you, <span className="font-semibold text-[#111916]">{name}</span>. Your{" "}
              <span className="font-medium text-[#00A862]">{inquiryType}</span> request has been
              dispatched to{" "}
              <span className="font-medium text-[#111916]">{SITE_CONFIG.email}</span>.
            </>
          ) : (
            <>
              Your inquiry details for{" "}
              <span className="font-semibold text-[#111916]">{inquiryType}</span> are validated.
              Automated PHP email delivery runs on Hostinger once uploaded; for immediate sending
              from local preview, click Email or WhatsApp below:
            </>
          )}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
          <a
            href={mailtoHref}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#00A862] hover:bg-[#00874E] text-white text-sm font-semibold transition-colors"
          >
            <MailIcon className="w-4 h-4" />
            Send via Email App
          </a>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#054E31] hover:bg-[#043A24] text-white text-sm font-semibold transition-colors"
          >
            <PhoneIcon className="w-4 h-4" />
            Send via WhatsApp
          </a>
          <button
            type="button"
            onClick={() => setStatusMode("idle")}
            className="px-5 py-2.5 rounded-xl border border-slate-200 bg-white text-[#111916] text-sm font-medium hover:border-[#00A862] cursor-pointer"
          >
            Edit / New Inquiry
          </button>
        </div>
      </div>
    );
  }

  const { mailtoHref, whatsappHref } = buildDirectLinks();

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 sm:p-8 space-y-5"
    >
      <div>
        <h2 className="text-2xl font-semibold text-[#111916]">
          Discuss your biotherapeutic program
        </h2>
        <p className="text-sm text-[#5A6560] mt-1">
          Send directly to <span className="font-medium text-[#111916]">{SITE_CONFIG.email}</span>{" "}
          or connect with our analytical &amp; bioprocessing leads.
        </p>
      </div>

      <input
        type="text"
        name="website"
        value={website}
        onChange={(e) => setWebsite(e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />

      {error && (
        <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-sm text-red-700">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="contact-name" className="block text-sm font-medium text-[#111916] mb-1.5">
            Full Name *
          </label>
          <input
            id="contact-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-[#111916] focus:outline-none focus:border-[#00A862]"
          />
        </div>
        <div>
          <label htmlFor="contact-company" className="block text-sm font-medium text-[#111916] mb-1.5">
            Biopharma / Organization
          </label>
          <input
            id="contact-company"
            type="text"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Organization name"
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-[#111916] focus:outline-none focus:border-[#00A862]"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="contact-email" className="block text-sm font-medium text-[#111916] mb-1.5">
            Work Email *
          </label>
          <input
            id="contact-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@company.com"
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-[#111916] focus:outline-none focus:border-[#00A862]"
          />
        </div>
        <div>
          <label htmlFor="contact-phone" className="block text-sm font-medium text-[#111916] mb-1.5">
            Phone / WhatsApp
          </label>
          <input
            id="contact-phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 ..."
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-[#111916] focus:outline-none focus:border-[#00A862]"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="contact-molecule" className="block text-sm font-medium text-[#111916] mb-1.5">
            Molecule Category
          </label>
          <select
            id="contact-molecule"
            value={moleculeClass}
            onChange={(e) => setMoleculeClass(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-[#111916] bg-white focus:outline-none focus:border-[#00A862]"
          >
            <option value="mAb / Bispecific mAb">mAb / Bispecific mAb</option>
            <option value="Peptides / Hormones / Insulins">Peptides / Hormones / Insulins</option>
            <option value="ADC / Fusion Protein / Glycoprotein">
              ADC / Fusion Protein / Glycoprotein
            </option>
            <option value="Biosimilar Comparability">Biosimilar Comparability</option>
            <option value="Small Molecule / Other">Small Molecule / Other</option>
          </select>
        </div>

        <div>
          <label htmlFor="contact-type" className="block text-sm font-medium text-[#111916] mb-1.5">
            Service Area
          </label>
          <select
            id="contact-type"
            value={inquiryType}
            onChange={(e) => setInquiryType(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-[#111916] bg-white focus:outline-none focus:border-[#00A862]"
          >
            <option value="Biologics Characterization">
              Physicochemical &amp; Structural Characterization
            </option>
            <option value="Functional Characterization & Bioassays">
              Functional Characterization &amp; Bioassays
            </option>
            <option value="Method Development & Qualification">
              Method Development &amp; Qualification
            </option>
            <option value="Stability Testing & Forced Degradation">
              Stability Testing &amp; Forced Degradation
            </option>
            <option value="Impurity Characterization">Impurity Characterization</option>
            <option value="Reference Standard Qualification">
              Reference Standard Qualification
            </option>
            <option value="Biosimilarity Assessment">Biosimilarity Assessment</option>
            <option value="Regulatory Query Support">
              Technical Support for Regulatory Query Response
            </option>
            <option value="Fermentation Upscaling & Downstream">
              Fermentation Upscaling &amp; Downstream Purification
            </option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="contact-message" className="block text-sm font-medium text-[#111916] mb-1.5">
          Study Scope &amp; Analytical Requirements *
        </label>
        <textarea
          id="contact-message"
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Describe your molecule stage, target assays (e.g. LC-MS/MS MAM, ADCC/CDC, CD/DSC/AUC, stability), or fermentation scale-up goals..."
          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-[#111916] focus:outline-none focus:border-[#00A862]"
        />
      </div>

      <div className="flex flex-wrap items-center gap-3 pt-1">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center gap-2 px-8 py-3 rounded-xl bg-[#00A862] hover:bg-[#00874E] disabled:opacity-60 text-white font-semibold text-sm transition-colors cursor-pointer shadow-xs"
        >
          {submitting ? "Sending Inquiry..." : "Submit Study Inquiry"}
          <ArrowRightIcon className="w-4 h-4" />
        </button>

        <a
          href={mailtoHref}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold text-[#111916] hover:border-[#00A862] transition-colors"
        >
          <MailIcon className="w-3.5 h-3.5 text-[#00A862]" />
          Email Directly
        </a>

        <a
          href={whatsappHref}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold text-[#111916] hover:border-[#00A862] transition-colors"
        >
          <PhoneIcon className="w-3.5 h-3.5 text-[#00A862]" />
          WhatsApp
        </a>
      </div>
    </form>
  );
}
