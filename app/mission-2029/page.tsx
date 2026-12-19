"use client";

import { useState } from "react";
import Link from "next/link";

interface StateInfo {
  name: string;
  currentSeats: number;
  projectedNote: string;
}

const STATES: StateInfo[] = [
  { name: "उत्तर प्रदेश", currentSeats: 80, projectedNote: "लगभग 120 संभावित सीटें (~50% वृद्धि प्रस्तावित)" },
  { name: "महाराष्ट्र", currentSeats: 48, projectedNote: "लगभग 72 संभावित सीटें (~50% वृद्धि प्रस्तावित)" },
  { name: "पश्चिम बंगाल", currentSeats: 42, projectedNote: "लगभग 63 संभावित सीटें (~50% वृद्धि प्रस्तावित)" },
  { name: "बिहार", currentSeats: 40, projectedNote: "लगभग 60 संभावित सीटें (~50% वृद्धि प्रस्तावित)" },
  { name: "तमिलनाडु", currentSeats: 39, projectedNote: "लगभग 58–59 संभावित सीटें (~50% वृद्धि प्रस्तावित)" },
  { name: "मध्य प्रदेश", currentSeats: 29, projectedNote: "लगभग 43–44 संभावित सीटें (~50% वृद्धि प्रस्तावित)" },
  { name: "कर्नाटक", currentSeats: 28, projectedNote: "लगभग 42 संभावित सीटें (~50% वृद्धि प्रस्तावित)" },
  { name: "गुजरात", currentSeats: 26, projectedNote: "लगभग 39 संभावित सीटें (~50% वृद्धि प्रस्तावित)" },
  { name: "राजस्थान", currentSeats: 25, projectedNote: "लगभग 37–38 संभावित सीटें (~50% वृद्धि प्रस्तावित)" },
  { name: "दिल्ली (NCT)", currentSeats: 7, projectedNote: "लगभग 10–11 संभावित सीटें (~50% वृद्धि प्रस्तावित)" },
  { name: "अन्य राज्य / केंद्र शासित प्रदेश", currentSeats: 179, projectedNote: "कुल मिलाकर 850 की नई अधिकतम संवैधानिक सीमा" },
];

export default function Mission2029Page() {
  const [selectedName, setSelectedName] = useState(STATES[0].name);
  const active = STATES.find((s) => s.name === selectedName) ?? STATES[0];

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:py-16">
      <div className="mx-auto max-w-3xl text-center">
        <span className="inline-block rounded-full bg-orange-100 px-3.5 py-1 text-xs font-bold text-orange-700">
          संवैधानिक संदर्भ एवं रोडमैप
        </span>
        <h1 className="mt-3 text-3xl font-extrabold text-slate-900 md:text-4xl">
          मिशन 2029 — विस्तृत लोकसभा संरचना
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
          संविधान (132वां संशोधन) विधेयक, 2026 और नारी शक्ति वंदन अधिनियम (106वां संशोधन, 2023) के नए ढांचे में युवा और महिला नेतृत्व की तैयारी।
        </p>
      </div>

      <div className="mt-10 grid gap-5 md:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <div className="text-2xl font-extrabold text-orange-600">850 सीट सीमा</div>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            2026 के विधेयक के तहत लोकसभा की अधिकतम संवैधानिक सीमा 550 से बढ़ाकर 850 निर्धारित की गई है (राज्यों के समर्थन व परिसीमन के पश्चात लागू)।
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <div className="text-2xl font-extrabold text-blue-900">33% महिला आरक्षण</div>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            106वें संविधान संशोधन के माध्यम से लोकसभा और राज्य विधानसभाओं में एक-तिहाई सीटें महिलाओं के लिए आरक्षित होंगी।
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <div className="text-2xl font-extrabold text-emerald-700">अनुच्छेद 84(b)</div>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            भारत का कोई भी नागरिक, जिसकी आयु कम से कम 25 वर्ष है और जो मतदाता के रूप में पंजीकृत है, लोकसभा चुनाव लड़ने हेतु पात्र है।
          </p>
        </div>
      </div>

      {/* State Explorer */}
      <div className="mt-10 rounded-2xl bg-slate-900 p-6 text-white sm:p-8">
        <h2 className="text-2xl font-extrabold">राज्यवार स्थिति एवं भागीदारी</h2>
        <p className="mt-1.5 text-sm text-slate-300">
          अपना राज्य चुनकर वर्तमान लोकसभा सीटों की संख्या देखें और सीधे पंजीकरण पृष्ठ पर जाएं।
        </p>

        <div className="mt-6 grid gap-5 md:grid-cols-2 md:items-center">
          <div>
            <label htmlFor="stateSelector" className="mb-2 block text-xs font-bold text-slate-300">
              राज्य / केंद्र शासित प्रदेश चुनें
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
              वर्तमान लोकसभा सीटें: <strong>{active.currentSeats}</strong>
            </div>
            <div className="mt-1 text-xs text-slate-300">{active.projectedNote}</div>
          </div>
        </div>

        <Link
          href={`/join?state=${encodeURIComponent(active.name)}`}
          className="mt-6 inline-block rounded-xl bg-orange-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-orange-700"
        >
          {active.name} से पंजीकरण करें →
        </Link>
      </div>
    </div>
  );
}
