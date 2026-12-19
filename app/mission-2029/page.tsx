"use client";

import { useState } from "react";
import Link from "next/link";

interface StateInfo {
  name: string;
  currentSeats: number;
  projectedNote: string;
}

const STATES: StateInfo[] = [
  { name: "उत्तर प्रदेश", currentSeats: 80, projectedNote: "नए प्लान में लगभग 120 सीटें (~50% बढ़ोतरी)" },
  { name: "महाराष्ट्र", currentSeats: 48, projectedNote: "नए प्लान में लगभग 72 सीटें (~50% बढ़ोतरी)" },
  { name: "पश्चिम बंगाल", currentSeats: 42, projectedNote: "नए प्लान में लगभग 63 सीटें (~50% बढ़ोतरी)" },
  { name: "बिहार", currentSeats: 40, projectedNote: "नए प्लान में लगभग 60 सीटें (~50% बढ़ोतरी)" },
  { name: "तमिलनाडु", currentSeats: 39, projectedNote: "नए प्लान में लगभग 58–59 सीटें (~50% बढ़ोतरी)" },
  { name: "मध्य प्रदेश", currentSeats: 29, projectedNote: "नए प्लान में लगभग 43–44 सीटें (~50% बढ़ोतरी)" },
  { name: "कर्नाटक", currentSeats: 28, projectedNote: "नए प्लान में लगभग 42 सीटें (~50% बढ़ोतरी)" },
  { name: "गुजरात", currentSeats: 26, projectedNote: "नए प्लान में लगभग 39 सीटें (~50% बढ़ोतरी)" },
  { name: "राजस्थान", currentSeats: 25, projectedNote: "नए प्लान में लगभग 37–38 सीटें (~50% बढ़ोतरी)" },
  { name: "दिल्ली (NCT)", currentSeats: 7, projectedNote: "नए प्लान में लगभग 10–11 सीटें (~50% बढ़ोतरी)" },
  { name: "अन्य राज्य / केंद्र शासित प्रदेश", currentSeats: 179, projectedNote: "कुल मिलाकर 850 की नई अधिकतम सीट सीमा" },
];

export default function Mission2029Page() {
  const [selectedName, setSelectedName] = useState(STATES[0].name);
  const active = STATES.find((s) => s.name === selectedName) ?? STATES[0];

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:py-16">
      <div className="mx-auto max-w-3xl text-center">
        <span className="inline-block rounded-full bg-orange-100 px-3.5 py-1 text-xs font-bold text-orange-700">
          मिशन 2029 • लोकसभा सीटें
        </span>
        <h1 className="mt-3 text-3xl font-extrabold text-slate-900 md:text-4xl">
          नया सीट स्ट्रक्चर और 33% महिला आरक्षण
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
          2026 के नए विधेयक (850 सीट सीमा) और 2023 के महिला आरक्षण कानून के तहत 2029 के लिए हमारी तैयारी।
        </p>
      </div>

      <div className="mt-10 grid gap-5 md:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <div className="text-2xl font-extrabold text-orange-600">850 सीट सीमा</div>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            2026 के विधेयक के तहत लोकसभा की अधिकतम सीट सीमा 550 से बढ़ाकर 850 तय की गई है (राज्यों की मंजूरी व नए मैपिंग के बाद लागू)।
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <div className="text-2xl font-extrabold text-blue-900">33% महिला आरक्षण</div>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            106वें संविधान कानून (2023) के तहत लोकसभा और विधानसभाओं में एक-तिहाई सीटें महिलाओं के लिए होंगी।
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <div className="text-2xl font-extrabold text-emerald-700">उम्र सीमा 25+</div>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            संविधान के अनुच्छेद 84(b) के हिसाब से 25 साल या उससे ऊपर का कोई भी भारतीय वोटर लोकसभा चुनाव लड़ सकता है।
          </p>
        </div>
      </div>

      {/* State Explorer */}
      <div className="mt-10 rounded-2xl bg-slate-900 p-6 text-white sm:p-8">
        <h2 className="text-2xl font-extrabold">अपने राज्य की सीटें देखें</h2>
        <p className="mt-1.5 text-sm text-slate-300">
          अपना राज्य चुनें और सीधे वहीं से जुड़ें।
        </p>

        <div className="mt-6 grid gap-5 md:grid-cols-2 md:items-center">
          <div>
            <label htmlFor="stateSelector" className="mb-2 block text-xs font-bold text-slate-300">
              राज्य चुनें
            </label>
            <select
              id="stateSelector"
              value={selectedName}
              onChange={(e) => setSelectedName(e.target.value)}
              className="w-full rounded-xl bg-white px-4 py-3 text-sm font-semibold text-slate-900"
            >
              {STATES.map((st) => (
                <option key={st.name} value={st.name}>
                  {st.name}
                </option>
              ))}
            </select>
          </div>

          <div className="rounded-xl border border-white/15 bg-white/10 p-5">
            <div className="text-lg font-extrabold text-orange-400">{active.name}</div>
            <div className="mt-2 text-sm text-slate-100">
              अभी की लोकसभा सीटें: <strong>{active.currentSeats}</strong>
            </div>
            <div className="mt-1 text-xs text-slate-300">{active.projectedNote}</div>
          </div>
        </div>

        <Link
          href={`/join?state=${encodeURIComponent(active.name)}`}
          className="mt-6 inline-block rounded-xl bg-orange-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-orange-700"
        >
          {active.name} से जुड़ें →
        </Link>
      </div>
    </div>
  );
}
