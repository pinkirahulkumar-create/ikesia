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
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-[#faf9f5]/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5">
        <Link href="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <svg viewBox="0 0 40 40" className="h-9 w-9 shrink-0" aria-hidden="true">
            <rect x="1" y="1" width="38" height="38" rx="10" fill="#0f172a" />
            <path
              d="M11 27 L20 11 L29 27"
              fill="none"
              stroke="#ffffff"
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="20" cy="24.5" r="3" fill="#14b8a6" />
          </svg>
          <div className="leading-tight">
            <div className="text-sm font-extrabold tracking-tight text-slate-900 sm:text-base">
              नवयुग भारत अभियान
            </div>
            <div className="text-[11px] font-bold tracking-wide text-teal-700 sm:text-xs">
              Reform Politics, Reform India
            </div>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-7 text-sm font-semibold text-slate-600 md:flex">
          {NAV_LINKS.map((item) => {
            const active = pathname === item.href || pathname === `${item.href}/`;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative py-1 transition hover:text-slate-950 ${
                  active ? "font-bold text-slate-950" : ""
                }`}
              >
                {item.label}
                {active && (
                  <span className="absolute right-0 -bottom-0.5 left-0 h-0.5 rounded-full bg-teal-600" />
                )}
              </Link>
            );
          })}
          <Link
            href="/join"
            className="rounded-lg bg-teal-700 px-4 py-2 text-white shadow-sm transition hover:bg-teal-800"
          >
            अभी जुड़ें
          </Link>
        </nav>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 md:hidden">
          <Link
            href="/join"
            onClick={() => setOpen(false)}
            className="rounded-lg bg-teal-700 px-3 py-1.5 text-xs font-bold text-white"
          >
            जुड़ें
          </Link>
          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-label={open ? "मेनू बंद करें" : "मेनू खोलें"}
            aria-expanded={open}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-300 bg-white text-slate-900"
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
        <nav className="border-t border-slate-200 bg-white px-4 py-3 shadow-lg md:hidden">
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => {
              const active = pathname === item.href || pathname === `${item.href}/`;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`rounded-lg px-3 py-2.5 text-sm font-bold ${
                    active ? "bg-teal-50 text-teal-800" : "text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              href="/join"
              onClick={() => setOpen(false)}
              className="mt-2 rounded-lg bg-teal-700 px-3 py-2.5 text-center text-sm font-bold text-white"
            >
              अभी जुड़ें / दावेदारी करें
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
