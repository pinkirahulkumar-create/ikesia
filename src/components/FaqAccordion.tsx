"use client";

import { useState } from "react";
import type { FaqItem } from "@/data/siteData";
import { ChevronDownIcon } from "./Icons";

export default function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <div className="space-y-3">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={item.number}
            className="rounded-2xl border border-slate-200 bg-white overflow-hidden transition-shadow hover:shadow-sm"
          >
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? -1 : idx)}
              aria-expanded={isOpen}
              className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left cursor-pointer touch-manipulation"
            >
              <div className="flex items-center gap-4">
                <span className="text-sm font-semibold px-2.5 py-1 rounded-lg bg-[#ECFDF5] text-[#00A862]">
                  {item.number}
                </span>
                <h3 className="text-base sm:text-lg font-semibold text-[#111916]">
                  {item.question}
                </h3>
              </div>
              <ChevronDownIcon
                className={`w-5 h-5 text-[#00A862] shrink-0 transition-transform duration-200 ${
                  isOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            {isOpen && (
              <div className="px-6 pb-5 pt-0 pl-16 text-sm sm:text-base text-[#5A6560] leading-relaxed">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
