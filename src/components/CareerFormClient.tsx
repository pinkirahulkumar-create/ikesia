"use client";

import { type ChangeEvent, type FormEvent, useRef, useState } from "react";
import { SITE_CONFIG } from "@/data/siteData";
import { ArrowRightIcon, CheckCircleIcon, MailIcon, PhoneIcon } from "./Icons";

const ROLE_OPTIONS = [
  "LC-MS/MS, MAM & Biophysical Scientists",
  "Cell-Based Bioassays & Immunology Associates",
  "Fermentation & Protein Purification Engineers",
  "Method Qualification & Regulatory Support",
  "Research Associate / Internship (Bengaluru)",
] as const;

const MAX_RESUME_BYTES = 5 * 1024 * 1024;
const ALLOWED_EXTENSIONS = /\.(pdf|doc|docx)$/i;

export default function CareerFormClient() {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [role, setRole] = useState<string>(ROLE_OPTIONS[0]);
  const [experience, setExperience] = useState("");
  const [location, setLocation] = useState("");
  const [message, setMessage] = useState("");
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [website, setWebsite] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [statusMode, setStatusMode] = useState<"idle" | "sent" | "local_fallback">("idle");

  function handleFileChange(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0] ?? null;
    if (!file) {
      setResumeFile(null);
      return;
    }

    if (!ALLOWED_EXTENSIONS.test(file.name)) {
      setError("Please upload your resume in .pdf, .doc, or .docx format only.");
      e.target.value = "";
      setResumeFile(null);
      return;
    }

    if (file.size > MAX_RESUME_BYTES) {
      setError("Resume file size must be 5 MB or smaller.");
      e.target.value = "";
      setResumeFile(null);
      return;
    }

    setError("");
    setResumeFile(file);
  }

  function clearResume() {
    setResumeFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  }

  function buildDirectLinks() {
    const subject = encodeURIComponent(`Career Application: ${role} (${name || "Candidate"})`);
    const bodyText = [
      `Name: ${name}`,
      `Email: ${email}`,
      `Phone / WhatsApp: ${phone || "Not provided"}`,
      `Applied Role / Division: ${role}`,
      `Qualification & Experience: ${experience || "Not provided"}`,
      `Current Location / Notice: ${location || "Not provided"}`,
      `Selected Resume File: ${resumeFile ? resumeFile.name : "Please attach CV"}`,
      "",
      "Profile Summary:",
      message,
    ].join("\n");

    return {
      mailtoHref: `mailto:${SITE_CONFIG.email}?subject=${subject}&body=${encodeURIComponent(bodyText)}`,
      whatsappHref: `${SITE_CONFIG.whatsappUrl}?text=${encodeURIComponent(bodyText)}`,
    };
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !phone.trim() || !message.trim()) {
      setError("Please fill in your full name, email, phone number, and profile summary.");
      return;
    }

    if (!resumeFile) {
      setError("Please upload your resume / CV (.pdf, .doc, or .docx).");
      return;
    }

    setError("");
    setSubmitting(true);

    try {
      const formData = new FormData();
      formData.append("requestType", "Career Application");
      formData.append("name", name.trim());
      formData.append("email", email.trim());
      formData.append("phone", phone.trim());
      formData.append("inquiryType", role);
      formData.append("experience", experience.trim());
      formData.append("location", location.trim());
      formData.append("message", message.trim());
      formData.append("website", website);
      formData.append("resume", resumeFile);

      const res = await fetch(SITE_CONFIG.contactEndpoint, {
        method: "POST",
        body: formData,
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
            `Could not submit via mail server. Please email ${SITE_CONFIG.email} directly.`
        );
        return;
      }

      setStatusMode("sent");
    } catch {
      setError(
        `Network error while sending application. Please email ${SITE_CONFIG.email} or use WhatsApp below.`
      );
    } finally {
      setSubmitting(false);
    }
  }

  if (statusMode === "sent" || statusMode === "local_fallback") {
    const { mailtoHref, whatsappHref } = buildDirectLinks();
    const isServerSent = statusMode === "sent";

    return (
      <div className="rounded-2xl border border-slate-200 bg-[#F6F8F7] p-6 sm:p-8 text-center shadow-sm space-y-5">
        <div className="w-12 h-12 rounded-full bg-[#ECFDF5] text-[#00A862] flex items-center justify-center mx-auto">
          <CheckCircleIcon className="w-7 h-7" />
        </div>
        <h3 className="text-2xl font-semibold text-[#111916]">
          {isServerSent
            ? "Application Sent to Ikesia Biologics"
            : "Local Preview Mode — PHP Mailer Ready for Hosting"}
        </h3>
        <p className="text-sm text-[#5A6560] max-w-lg mx-auto leading-relaxed">
          {isServerSent ? (
            <>
              Thank you, <span className="font-semibold text-[#111916]">{name}</span>. Your
              application for <span className="font-medium text-[#00A862]">{role}</span> along with{" "}
              <span className="font-medium text-[#111916]">{resumeFile?.name}</span> has been sent
              to <span className="font-medium text-[#111916]">{SITE_CONFIG.email}</span>.
            </>
          ) : (
            <>
              Your details and resume (<span className="font-semibold text-[#111916]">{resumeFile?.name}</span>)
              are validated. Live email dispatch with file attachment runs via PHP on hosting;
              for instant local sending, open your email app (attach the resume) or WhatsApp below:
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
            Edit / New Application
          </button>
        </div>
      </div>
    );
  }

  const { mailtoHref, whatsappHref } = buildDirectLinks();

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-[#F6F8F7] rounded-2xl border border-slate-200/90 shadow-sm p-6 sm:p-8 space-y-5"
    >
      <div>
        <h2 className="text-2xl font-semibold text-[#111916]">Submit Your Application &amp; CV</h2>
        <p className="text-sm text-[#5A6560] mt-1">
          All details and your uploaded resume are dispatched directly to{" "}
          <span className="font-medium text-[#111916]">{SITE_CONFIG.email}</span>.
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
          <label htmlFor="career-name" className="block text-sm font-medium text-[#111916] mb-1.5">
            Full Name *
          </label>
          <input
            id="career-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-[#111916] focus:outline-none focus:border-[#00A862]"
          />
        </div>
        <div>
          <label htmlFor="career-email" className="block text-sm font-medium text-[#111916] mb-1.5">
            Email Address *
          </label>
          <input
            id="career-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-[#111916] focus:outline-none focus:border-[#00A862]"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="career-phone" className="block text-sm font-medium text-[#111916] mb-1.5">
            Phone / WhatsApp *
          </label>
          <input
            id="career-phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98XXXXXXXX"
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-[#111916] focus:outline-none focus:border-[#00A862]"
          />
        </div>
        <div>
          <label htmlFor="career-role" className="block text-sm font-medium text-[#111916] mb-1.5">
            Preferred Scientific Role
          </label>
          <select
            id="career-role"
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-[#111916] bg-white focus:outline-none focus:border-[#00A862]"
          >
            {ROLE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="career-experience"
            className="block text-sm font-medium text-[#111916] mb-1.5"
          >
            Qualification &amp; Experience
          </label>
          <input
            id="career-experience"
            type="text"
            value={experience}
            onChange={(e) => setExperience(e.target.value)}
            placeholder="e.g. M.Sc Biotechnology • 3 yrs LC-MS"
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-[#111916] focus:outline-none focus:border-[#00A862]"
          />
        </div>
        <div>
          <label
            htmlFor="career-location"
            className="block text-sm font-medium text-[#111916] mb-1.5"
          >
            Current City &amp; Notice Period
          </label>
          <input
            id="career-location"
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="e.g. Bengaluru • Immediate / 30 days"
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-[#111916] focus:outline-none focus:border-[#00A862]"
          />
        </div>
      </div>

      <div>
        <label htmlFor="career-resume" className="block text-sm font-medium text-[#111916] mb-1.5">
          Upload Resume / CV * <span className="text-xs font-normal text-[#5A6560]">(.pdf, .doc, .docx — Max 5 MB)</span>
        </label>
        <div className="rounded-xl border border-dashed border-slate-300 bg-[#F6F8F7] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <input
            ref={fileInputRef}
            id="career-resume"
            type="file"
            accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
            onChange={handleFileChange}
            className="block w-full text-xs sm:text-sm text-[#475550] file:mr-3 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-xs sm:file:text-sm file:font-semibold file:bg-[#00A862] file:text-white hover:file:bg-[#00874E] file:cursor-pointer cursor-pointer"
          />
          {resumeFile && (
            <div className="flex items-center gap-2 shrink-0 text-xs text-[#054E31] bg-[#ECFDF5] border border-emerald-200 px-3 py-1.5 rounded-lg">
              <span className="font-medium truncate max-w-[160px]">{resumeFile.name}</span>
              <span className="text-[#5A6560]">
                ({Math.max(1, Math.round(resumeFile.size / 1024))} KB)
              </span>
              <button
                type="button"
                onClick={clearResume}
                className="text-red-600 hover:underline font-semibold ml-1 cursor-pointer"
              >
                Remove
              </button>
            </div>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="career-message" className="block text-sm font-medium text-[#111916] mb-1.5">
          Key Skills &amp; Cover Note *
        </label>
        <textarea
          id="career-message"
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Briefly highlight your instrumentation skills (HPLC, LC-MS/MS, cell-based assays, fermentation, downstream) and background..."
          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-[#111916] focus:outline-none focus:border-[#00A862]"
        />
      </div>

      <div className="flex flex-wrap items-center gap-3 pt-1">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#00A862] hover:bg-[#00874E] disabled:opacity-60 text-white text-sm font-semibold transition-colors shadow-xs cursor-pointer"
        >
          {submitting ? "Sending Application..." : "Submit Application"}
          <ArrowRightIcon className="w-4 h-4" />
        </button>

        <a
          href={mailtoHref}
          className="inline-flex items-center gap-2 px-4 py-3 rounded-xl border border-slate-200 hover:border-[#00A862] text-sm font-medium text-[#111916] transition-colors"
        >
          <MailIcon className="w-4 h-4 text-[#00A862]" />
          Email Direct
        </a>

        <a
          href={whatsappHref}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 px-4 py-3 rounded-xl border border-slate-200 hover:border-[#00A862] text-sm font-medium text-[#111916] transition-colors"
        >
          <PhoneIcon className="w-4 h-4 text-[#00A862]" />
          WhatsApp
        </a>
      </div>
    </form>
  );
}
