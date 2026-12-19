"use client";

import { useState } from "react";
import Link from "next/link";

const STATES = [
  "उत्तर प्रदेश",
  "बिहार",
  "महाराष्ट्र",
  "राजस्थान",
  "मध्य प्रदेश",
  "दिल्ली",
  "गुजरात",
  "पश्चिम बंगाल",
  "तमिलनाडु",
  "अन्य राज्य / केंद्र शासित प्रदेश",
];

export default function Mission2029Page() {
  const [selectedState, setSelectedState] = useState(STATES[0]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-14">
      <div className="text-center">
        <span className="inline-block rounded-full bg-blue-100 px-3 py-1 text-xs font-bold text-blue-900">
          रोडमैप 2029
        </span>
        <h1 className="mt-3 text-3xl font-extrabold text-slate-900 md:text-4xl">
          मिशन 2029 — 850 सीट सीमा व 33% महिला नेतृत्व
        </h1>
        <p className="mt-2 text-slate-600">
          संविधान (132वां संशोधन) विधेयक, 2026 और 106वें संशोधन (2023) के तहत नया रोडमैप
        </p>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <div className="text-2xl font-extrabold text-orange-600">850 सीट सीमा</div>
          <p className="mt-2 text-sm text-slate-600">
            2026 के नए विधेयक के तहत लोकसभा की अधिकतम संवैधानिक सीमा 550 से बढ़ाकर 850 की गई है।
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <div className="text-2xl font-extrabold text-blue-900">33% महिला आरक्षण</div>
          <p className="mt-2 text-sm text-slate-600">
            नारी शक्ति वंदन अधिनियम के तहत महिलाओं को लोकसभा सीटों पर 33% भागीदारी मिलेगी।
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <div className="text-2xl font-extrabold text-emerald-700">25–35 वर्ष युवा</div>
          <p className="mt-2 text-sm text-slate-600">
            अनुच्छेद 84(b) के तहत 25+ वर्ष के शिक्षित और स्वच्छ छवि वाले युवा चुनाव लड़ सकते हैं।
          </p>
        </div>
      </div>

      {/* Interactive State Explorer */}
      <div className="mt-10 rounded-2xl bg-blue-900 p-8 text-white">
        <h2 className="text-2xl font-extrabold">अपने राज्य से दावेदारी देखें</h2>
        <p className="mt-1 text-sm text-slate-200">
          अपना राज्य चुनें और जानें कि मिशन 2029 के लिए आप कैसे जुड़ सकते हैं।
        </p>

        <div className="mt-5 grid gap-4 md:grid-cols-2 md:items-center">
          <select
            value={selectedState}
            onChange={(e) => setSelectedState(e.target.value)}
            aria-label="राज्य चुनें"
            className="w-full rounded-xl bg-white px-4 py-3 text-sm font-semibold text-slate-900"
          >
            {STATES.map((st) => (
              <option key={st} value={st}>
                {st}
              </option>
            ))}
          </select>

          <div className="rounded-xl bg-white/10 p-4 text-sm">
            <strong>{selectedState}:</strong> अंडर-35 युवा व 33% महिला नेतृत्व के लिए वॉलंटियर और संभावित उम्मीदवार पंजीकरण शुरू है।
          </div>
        </div>

        <Link
          href="/join"
          className="mt-6 inline-block rounded-xl bg-orange-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-orange-700"
        >
          {selectedState} से आवेदन करें
        </Link>
      </div>
    </div>
  );
}
