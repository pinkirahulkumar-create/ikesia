"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_LINKS = [
  { href: "/", label: "होम" },
  { href: "/manifesto", label: "घोषणापत्र" },
  { href: "/mission-2029", label: "मिशन 2029" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
          <svg viewBox="0 0 40 40" className="h-9 w-9 shrink-0" aria-hidden="true">
            <circle cx="20" cy="20" r="19" fill="#0f172a" stroke="#ea580c" strokeWidth="2" />
            <path
              d="M12 27 L20 11 L28 27 Z"
              fill="none"
              stroke="#ffffff"
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            <circle cx="20" cy="21" r="2.5" fill="#16a34a" />
          </svg>
          <div className="leading-tight">
            <div className="text-sm font-extrabold text-slate-900 sm:text-base">नवयुग भारत अभियान</div>
            <div className="text-[11px] font-bold text-orange-600 sm:text-xs">
              Reform Politics • Mission 2029
            </div>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-6 text-sm font-semibold text-slate-600 md:flex">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`transition hover:text-orange-600 ${
                pathname === item.href ? "text-orange-600" : ""
              }`}
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/join"
            className="rounded-lg bg-orange-600 px-4 py-2 text-white transition hover:bg-orange-700"
          >
            जुड़ें / दावेदारी
          </Link>
        </nav>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 md:hidden">
          <Link
            href="/join"
            onClick={() => setOpen(false)}
            className="rounded-lg bg-orange-600 px-3 py-1.5 text-xs font-bold text-white"
          >
            जुड़ें
          </Link>
          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-label="मेनू खोलें"
            aria-expanded={open}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-300 bg-white text-slate-800"
          >
            {open ? (
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2">
                <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2">
                <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {open && (
        <nav className="border-t border-slate-200 bg-white px-4 py-3 md:hidden">
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`rounded-lg px-3 py-2.5 text-sm font-bold ${
                  pathname === item.href
                    ? "bg-orange-50 text-orange-700"
                    : "text-slate-700 hover:bg-slate-50"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/join"
              onClick={() => setOpen(false)}
              className="mt-2 rounded-lg bg-orange-600 px-3 py-2.5 text-center text-sm font-bold text-white"
            >
              अभियान से जुड़ें / दावेदारी करें
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
