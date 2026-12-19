"use client";

import { Suspense, useState, FormEvent } from "react";
import { useSearchParams } from "next/navigation";

interface Supporter {
  fullName: string;
  age: number;
  education: string;
  state: string;
  constituency: string;
  role: string;
}

const CANDIDATE_ROLE = "संभावित लोकसभा उम्मीदवार (25–34 वर्ष)";
const STORAGE_KEY = "nba_mission_2029_supporters";

function JoinFormContent() {
  const searchParams = useSearchParams();
  const initialState = searchParams.get("state") || "";

  const [latest, setLatest] = useState<Supporter | null>(null);
  const [error, setError] = useState("");

  const [fullName, setFullName] = useState("");
  const [age, setAge] = useState("");
  const [education, setEducation] = useState("");
  const [stateName, setStateName] = useState(initialState);
  const [constituency, setConstituency] = useState("");
  const [role, setRole] = useState(CANDIDATE_ROLE);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError("");

    const numericAge = Number(age);
    if (role === CANDIDATE_ROLE && (numericAge < 25 || numericAge >= 35)) {
      setError(
        "संभावित लोकसभा उम्मीदवार (अंडर-35) के लिए आपकी आयु 25 से 34 वर्ष के बीच होनी चाहिए। अन्य आयु वर्ग के साथी वॉलंटियर अथवा डिजिटल टीम विकल्प चुनें।"
      );
      return;
    }

    const entry: Supporter = {
      fullName: fullName.trim(),
      age: numericAge,
      education: education.trim(),
      state: stateName.trim(),
      constituency: constituency.trim(),
      role,
    };

    try {
      const existing = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
      localStorage.setItem(STORAGE_KEY, JSON.stringify([...existing, entry]));
    } catch {
      // Ignore storage quota errors in preview mode
    }

    setLatest(entry);
    setFullName("");
    setAge("");
    setEducation("");
    setConstituency("");
  };

  const handleWhatsAppShare = () => {
    if (!latest) return;
    const text = `मैं ${latest.fullName} (${latest.constituency}, ${latest.state}) नवयुग भारत अभियान — Reform Politics, Reform India (मिशन 2029) से जुड़ा/जुड़ी हूँ।`;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank", "noopener");
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:py-16">
      <div className="grid gap-10 md:grid-cols-12">
        <div className="md:col-span-5">
          <span className="inline-block rounded-full bg-orange-100 px-3 py-1 text-xs font-bold text-orange-700">
            प्रारंभिक पंजीकरण
          </span>
          <h1 className="mt-3 text-3xl font-extrabold text-slate-900">मिशन 2029 से जुड़ें</h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">
            स्वच्छ छवि, शिक्षा और जनसेवा की भावना रखने वाले योग्य नागरिक अपनी भूमिका के अनुसार इस अभियान में प्रारंभिक पंजीकरण कर सकते हैं।
          </p>

          <ul className="mt-5 space-y-2.5 text-sm font-medium text-slate-700">
            <li className="flex gap-2">
              <span className="font-bold text-emerald-700">✓</span>
              <span>कोई गंभीर आपराधिक मामला न होने की स्व-घोषणा</span>
            </li>
            <li className="flex gap-2">
              <span className="font-bold text-emerald-700">✓</span>
              <span>शैक्षणिक योग्यता व कार्य अनुभव का विवरण</span>
            </li>
            <li className="flex gap-2">
              <span className="font-bold text-emerald-700">✓</span>
              <span>राज्य एवं लोकसभा क्षेत्र की जानकारी</span>
            </li>
          </ul>

          <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs leading-relaxed text-amber-900">
            <strong>सूचना:</strong> यह वर्तमान में एक प्रारंभिक अभियान (Pre-Registration Prototype) है। अभी सबमिट किया गया विवरण आपके ब्राउज़र में डिजिटल समर्थक कार्ड बनाने हेतु उपयोग होता है।
          </div>

          <div className="mt-8 space-y-3">
            <h2 className="text-base font-extrabold text-slate-900">अक्सर पूछे जाने वाले प्रश्न</h2>
            <details className="rounded-xl border border-slate-200 bg-white p-4 text-sm" open>
              <summary className="cursor-pointer font-bold text-slate-900">
                क्या यह संगठन ECI में पंजीकृत है?
              </summary>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">
                वर्तमान में यह एक जन-सुधार अभियान (Pre-Registration Initiative) है। संगठन विस्तार के पश्चात भारत निर्वाचन आयोग के सभी नियमों के अनुसार औपचारिक पंजीकरण किया जाएगा।
              </p>
            </details>
            <details className="rounded-xl border border-slate-200 bg-white p-4 text-sm">
              <summary className="cursor-pointer font-bold text-slate-900">
                लोकसभा उम्मीदवारी के लिए आयु मानदंड क्या है?
              </summary>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">
                भारतीय संविधान के अनुच्छेद 84(b) के तहत न्यूनतम आयु 25 वर्ष है। अभियान की आंतरिक नीति के अंतर्गत 25 से 34 वर्ष के युवाओं को उम्मीदवारी में प्राथमिकता दी जाएगी।
              </p>
            </details>
          </div>
        </div>

        <div className="md:col-span-7">
          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
          >
            <div className="space-y-4">
              <div>
                <label htmlFor="fullName" className="mb-1 block text-sm font-semibold text-slate-800">
                  पूरा नाम *
                </label>
                <input
                  id="fullName"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="अपना पूरा नाम दर्ज करें"
                  className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="age" className="mb-1 block text-sm font-semibold text-slate-800">
                    आयु (वर्ष) *
                  </label>
                  <input
                    id="age"
                    type="number"
                    min={18}
                    max={80}
                    required
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                    placeholder="25"
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
                  />
                </div>
                <div>
                  <label htmlFor="education" className="mb-1 block text-sm font-semibold text-slate-800">
                    शैक्षणिक योग्यता *
                  </label>
                  <input
                    id="education"
                    type="text"
                    required
                    value={education}
                    onChange={(e) => setEducation(e.target.value)}
                    placeholder="उदा. स्नातक / स्नातकोत्तर / अन्य"
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="stateName" className="mb-1 block text-sm font-semibold text-slate-800">
                    राज्य / केंद्र शासित प्रदेश *
                  </label>
                  <input
                    id="stateName"
                    type="text"
                    required
                    value={stateName}
                    onChange={(e) => setStateName(e.target.value)}
                    placeholder="उदा. उत्तर प्रदेश"
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
                  />
                </div>
                <div>
                  <label htmlFor="constituency" className="mb-1 block text-sm font-semibold text-slate-800">
                    लोकसभा क्षेत्र *
                  </label>
                  <input
                    id="constituency"
                    type="text"
                    required
                    value={constituency}
                    onChange={(e) => setConstituency(e.target.value)}
                    placeholder="अपना संसदीय क्षेत्र लिखें"
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="role" className="mb-1 block text-sm font-semibold text-slate-800">
                  आपकी भूमिका *
                </label>
                <select
                  id="role"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
                >
                  <option value={CANDIDATE_ROLE}>{CANDIDATE_ROLE}</option>
                  <option value="महिला नेतृत्व विंग (33% भागीदारी)">महिला नेतृत्व विंग (33% भागीदारी)</option>
                  <option value="क्षेत्रीय वॉलंटियर (18+ वर्ष)">क्षेत्रीय वॉलंटियर (18+ वर्ष)</option>
                  <option value="नीति, शोध एवं डिजिटल टीम">नीति, शोध एवं डिजिटल टीम</option>
                </select>
              </div>

              <label className="flex cursor-pointer items-start gap-2.5 text-xs leading-relaxed text-slate-600">
                <input type="checkbox" required className="mt-1 shrink-0" />
                <span>
                  मैं घोषणा करता/करती हूँ कि मेरे विरुद्ध कोई गंभीर आपराधिक मामला नहीं है और मैं पूर्ण पारदर्शिता व ईमानदारी के सिद्धांतों का पालन करूँगा/करूँगी।
                </span>
              </label>

              {error && (
                <div className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-semibold text-red-700">
                  {error}
                </div>
              )}

              <button
                type="submit"
                className="w-full rounded-xl bg-orange-600 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-orange-700"
              >
                डिजिटल समर्थक कार्ड बनाएं
              </button>
            </div>
          </form>

          {latest && (
            <div className="mt-6 rounded-2xl bg-gradient-to-br from-slate-900 to-blue-950 p-6 text-white shadow-md">
              <div className="text-xs font-bold uppercase tracking-wider text-orange-400">
                नवयुग भारत अभियान • डिजिटल समर्थक कार्ड
              </div>
              <h3 className="mt-2 text-2xl font-extrabold">{latest.fullName}</h3>
              <p className="mt-1 text-sm text-slate-200">
                {latest.constituency}, {latest.state}
              </p>
              <p className="mt-1 text-xs text-slate-300">
                {latest.role} • {latest.education} • आयु {latest.age} वर्ष
              </p>
              <button
                type="button"
                onClick={handleWhatsAppShare}
                className="mt-5 rounded-lg bg-emerald-600 px-5 py-2.5 text-xs font-bold text-white transition hover:bg-emerald-700"
              >
                WhatsApp पर साझा करें
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function JoinPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-6xl px-4 py-16 text-center text-sm text-slate-500">
          लोड हो रहा है...
        </div>
      }
    >
      <JoinFormContent />
    </Suspense>
  );
}
