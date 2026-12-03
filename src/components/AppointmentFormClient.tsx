"use client";

import { type FormEvent, useState } from "react";
import { SITE_CONFIG } from "@/data/siteData";
import { ArrowRightIcon, CheckCircleIcon, MailIcon } from "./Icons";

const TIME_SLOTS = [
  { label: "10:00 AM IST", startHour: 10, startMin: 0 },
  { label: "11:30 AM IST", startHour: 11, startMin: 30 },
  { label: "02:30 PM IST", startHour: 14, startMin: 30 },
  { label: "04:00 PM IST", startHour: 16, startMin: 0 },
  { label: "05:30 PM IST", startHour: 17, startMin: 30 },
] as const;

const TOPICS = [
  "Physicochemical & Structural Characterization",
  "Functional Characterization & Bioassays",
  "Method Development & Qualification",
  "Stability Testing & Impurity Characterization",
  "Reference Standard & Biosimilarity Assessment",
  "Fermentation Upscaling & Downstream Purification",
  "Technical Support for Regulatory Query Response",
] as const;

function buildGoogleCalendarLink({
  date,
  slotLabel,
  topic,
  mode,
  agenda,
}: {
  date: string;
  slotLabel: string;
  topic: string;
  mode: string;
  agenda: string;
}) {
  const slot = TIME_SLOTS.find((s) => s.label === slotLabel) ?? TIME_SLOTS[0];
  const [y, m, d] = date.split("-").map(Number);
  if (!y || !m || !d) {
    return "https://calendar.google.com/calendar/render?action=TEMPLATE";
  }

  const startUtc = new Date(Date.UTC(y, m - 1, d, slot.startHour - 5, slot.startMin - 30));
  const endUtc = new Date(startUtc.getTime() + 45 * 60 * 1000);
  const fmt = (dt: Date) =>
    dt
      .toISOString()
      .replace(/[-:]/g, "")
      .replace(/\.\d{3}Z$/, "Z");

  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: `Ikesia Biologics Consultation: ${topic}`,
    dates: `${fmt(startUtc)}/${fmt(endUtc)}`,
    details: `Mode: ${mode}\nContact: ${SITE_CONFIG.email} | ${SITE_CONFIG.phone}\n\nAgenda:\n${agenda}`,
    location:
      mode === "Electronic City Bengaluru Lab Visit"
        ? SITE_CONFIG.headOffice.address
        : "Online Video Meeting (Link confirmed via email)",
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export default function AppointmentFormClient() {
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [topic, setTopic] = useState<string>(TOPICS[0]);
  const [preferredDate, setPreferredDate] = useState("");
  const [preferredTime, setPreferredTime] = useState<string>(TIME_SLOTS[0].label);
  const [meetingMode, setMeetingMode] = useState("Online Video Consultation");
  const [agenda, setAgenda] = useState("");
  const [website, setWebsite] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [statusMode, setStatusMode] = useState<"idle" | "sent" | "local_fallback">("idle");

  function buildMailtoHref() {
    const subject = encodeURIComponent(
      `Appointment Request (${preferredDate} ${preferredTime}) — ${name}`
    );
    const body = encodeURIComponent(
      [
        `Name: ${name}`,
        `Organization: ${company || "Not provided"}`,
        `Email: ${email}`,
        `Phone: ${phone || "Not provided"}`,
        `Topic: ${topic}`,
        `Preferred Date: ${preferredDate}`,
        `Preferred Time: ${preferredTime}`,
        `Mode: ${meetingMode}`,
        "",
        "Agenda:",
        agenda,
      ].join("\n")
    );
    return `mailto:${SITE_CONFIG.email}?subject=${subject}&body=${body}`;
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !preferredDate || !agenda.trim()) {
      setError("Please fill in your name, work email, preferred date, and meeting agenda.");
      return;
    }

    const todayStr = new Date().toISOString().slice(0, 10);
    if (preferredDate < todayStr) {
      setError("Please select today or a future date for your consultation.");
      return;
    }

    setError("");
    setSubmitting(true);

    try {
      const res = await fetch(SITE_CONFIG.contactEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          requestType: "Appointment Request",
          name: name.trim(),
          company: company.trim(),
          email: email.trim(),
          phone: phone.trim(),
          inquiryType: topic,
          preferredDate,
          preferredTime,
          meetingMode,
          message: agenda.trim(),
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
            `Could not send booking request. Please email ${SITE_CONFIG.email} directly.`
        );
        return;
      }

      setStatusMode("sent");
    } catch {
      setError(
        `Network error while submitting appointment request. Please email ${SITE_CONFIG.email} directly.`
      );
    } finally {
      setSubmitting(false);
    }
  }

  if (statusMode === "sent" || statusMode === "local_fallback") {
    const isServerSent = statusMode === "sent";
    const calendarHref = buildGoogleCalendarLink({
      date: preferredDate,
      slotLabel: preferredTime,
      topic,
      mode: meetingMode,
      agenda,
    });

    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm space-y-5">
        <div className="w-12 h-12 rounded-2xl bg-[#ECFDF5] border border-emerald-200/70 text-[#00A862] flex items-center justify-center">
          <CheckCircleIcon className="w-6 h-6" />
        </div>
        <div className="space-y-2">
          <h2 className="text-2xl font-semibold text-[#111916]">
            {isServerSent
              ? "Appointment Request Received"
              : "Appointment Details Prepared (Local Preview)"}
          </h2>
          <p className="text-sm text-[#5A6560] leading-relaxed">
            {isServerSent ? (
              <>
                Thank you, <span className="font-semibold text-[#111916]">{name}</span>. Your
                appointment request has been emailed to{" "}
                <span className="font-medium text-[#111916]">{SITE_CONFIG.email}</span>. Our
                scientific team will confirm the slot and send the private meeting link to{" "}
                <span className="font-medium text-[#111916]">{email}</span>.
              </>
            ) : (
              <>
                Your consultation request is validated. Automated PHP email dispatch runs on
                Hostinger once deployed; on local preview you can send via your Email App or save
                the slot to Google Calendar below.
              </>
            )}
          </p>
        </div>

        <dl className="rounded-2xl bg-[#F6F8F7] border border-slate-200 p-5 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div>
            <dt className="text-[#5A6560] font-medium uppercase">Date &amp; Time</dt>
            <dd className="font-semibold text-[#111916] mt-1">
              {preferredDate} • {preferredTime}
            </dd>
          </div>
          <div>
            <dt className="text-[#5A6560] font-medium uppercase">Meeting Mode</dt>
            <dd className="font-semibold text-[#111916] mt-1">{meetingMode}</dd>
          </div>
          <div className="sm:col-span-2">
            <dt className="text-[#5A6560] font-medium uppercase">Topic</dt>
            <dd className="font-semibold text-[#00A862] mt-1">{topic}</dd>
          </div>
        </dl>

        <div className="flex flex-wrap gap-3 pt-1">
          <a
            href={calendarHref}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#00A862] hover:bg-[#00874E] text-white text-sm font-semibold transition-colors shadow-xs"
          >
            Add to Google Calendar
            <ArrowRightIcon className="w-4 h-4" />
          </a>
          {!isServerSent && (
            <a
              href={buildMailtoHref()}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-slate-200 text-[#111916] hover:border-[#00A862] hover:text-[#00A862] text-sm font-semibold transition-colors"
            >
              <MailIcon className="w-4 h-4" />
              Send via Email App
            </a>
          )}
          <button
            type="button"
            onClick={() => setStatusMode("idle")}
            className="px-6 py-3 rounded-xl border border-slate-200 bg-white text-[#111916] text-sm font-semibold hover:border-[#00A862] cursor-pointer transition-colors"
          >
            Schedule Another Slot
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 sm:p-8 space-y-5"
    >
      <div>
        <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#ECFDF5] border border-emerald-200/60 text-xs font-semibold text-[#00A862]">
          Slot Request
        </span>
        <h2 className="text-2xl font-semibold text-[#111916] mt-2">
          Schedule a Scientific Consultation
        </h2>
        <p className="text-sm text-[#5A6560] mt-1 leading-relaxed">
          Pick your preferred date, time slot, and focus area—our Bengaluru leads will confirm
          your calendar invite and meeting link by email.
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
        <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-sm text-red-700">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="appt-name"
            className="block text-xs font-semibold uppercase tracking-wider text-[#5A6560] mb-1.5"
          >
            Full Name *
          </label>
          <input
            id="appt-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm text-[#111916] focus:outline-none focus:border-[#00A862]"
          />
        </div>
        <div>
          <label
            htmlFor="appt-company"
            className="block text-xs font-semibold uppercase tracking-wider text-[#5A6560] mb-1.5"
          >
            Organization
          </label>
          <input
            id="appt-company"
            type="text"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Company / Institute"
            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm text-[#111916] focus:outline-none focus:border-[#00A862]"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="appt-email"
            className="block text-xs font-semibold uppercase tracking-wider text-[#5A6560] mb-1.5"
          >
            Work Email *
          </label>
          <input
            id="appt-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@company.com"
            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm text-[#111916] focus:outline-none focus:border-[#00A862]"
          />
        </div>
        <div>
          <label
            htmlFor="appt-phone"
            className="block text-xs font-semibold uppercase tracking-wider text-[#5A6560] mb-1.5"
          >
            Phone Number
          </label>
          <input
            id="appt-phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 ..."
            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm text-[#111916] focus:outline-none focus:border-[#00A862]"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="appt-date"
            className="block text-xs font-semibold uppercase tracking-wider text-[#5A6560] mb-1.5"
          >
            Preferred Date *
          </label>
          <input
            id="appt-date"
            type="date"
            value={preferredDate}
            onChange={(e) => setPreferredDate(e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm text-[#111916] focus:outline-none focus:border-[#00A862]"
          />
        </div>
        <div>
          <label
            htmlFor="appt-time"
            className="block text-xs font-semibold uppercase tracking-wider text-[#5A6560] mb-1.5"
          >
            Preferred Time Slot (IST) *
          </label>
          <select
            id="appt-time"
            value={preferredTime}
            onChange={(e) => setPreferredTime(e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm text-[#111916] bg-white focus:outline-none focus:border-[#00A862]"
          >
            {TIME_SLOTS.map((slot) => (
              <option key={slot.label} value={slot.label}>
                {slot.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="appt-topic"
            className="block text-xs font-semibold uppercase tracking-wider text-[#5A6560] mb-1.5"
          >
            Consultation Topic
          </label>
          <select
            id="appt-topic"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm text-[#111916] bg-white focus:outline-none focus:border-[#00A862]"
          >
            {TOPICS.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="appt-mode"
            className="block text-xs font-semibold uppercase tracking-wider text-[#5A6560] mb-1.5"
          >
            Meeting Mode
          </label>
          <select
            id="appt-mode"
            value={meetingMode}
            onChange={(e) => setMeetingMode(e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm text-[#111916] bg-white focus:outline-none focus:border-[#00A862]"
          >
            <option value="Online Video Consultation">Online Video Consultation</option>
            <option value="Electronic City Bengaluru Lab Visit">
              Electronic City Bengaluru Lab Visit
            </option>
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="appt-agenda"
          className="block text-xs font-semibold uppercase tracking-wider text-[#5A6560] mb-1.5"
        >
          Brief Agenda / Molecule Notes *
        </label>
        <textarea
          id="appt-agenda"
          rows={4}
          value={agenda}
          onChange={(e) => setAgenda(e.target.value)}
          placeholder="Share your molecule type, desired characterization/bioassays, or regulatory timeline..."
          className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm text-[#111916] focus:outline-none focus:border-[#00A862]"
        />
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex items-center gap-2 px-7 py-3 rounded-xl bg-[#00A862] hover:bg-[#00874E] disabled:opacity-60 text-white font-semibold text-sm transition-colors shadow-xs cursor-pointer"
      >
        {submitting ? "Requesting Slot..." : "Request Appointment"}
        <ArrowRightIcon className="w-4 h-4" />
      </button>
    </form>
  );
}
