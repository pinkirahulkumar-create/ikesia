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

const CANDIDATE_ROLE = "लोकसभा उम्मीदवार (25–34 साल)";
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
        "अंडर-35 लोकसभा उम्मीदवार के लिए उम्र 25 से 34 साल के बीच होनी चाहिए। बाकी उम्र के साथी वॉलंटियर या डिजिटल टीम चुनें।"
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
    const text = `मैं ${latest.fullName} (${latest.constituency}, ${latest.state}) नवयुग भारत अभियान — Reform Politics, Reform India (मिशन 2029) से जुड़ चुका/चुकी हूँ।`;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank", "noopener");
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:py-16">
      <div className="grid gap-10 md:grid-cols-12">
        <div className="md:col-span-5">
          <div className="text-xs font-bold uppercase tracking-[0.16em] text-teal-700">
            अभी जुड़ें
          </div>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            मिशन 2029 से जुड़ें
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">
            अगर आपकी छवि साफ है, आप पढ़े-लिखे हैं और सच में देश के लिए काम करना चाहते हैं — तो अपनी जानकारी भरकर शुरुआत करें।
          </p>

          <ul className="mt-6 space-y-2.5 text-sm font-medium text-slate-700">
            <li className="flex gap-2">
              <span className="font-bold text-teal-600">✓</span>
              <span>कोई गंभीर क्रिमिनल केस न होने की घोषणा</span>
            </li>
            <li className="flex gap-2">
              <span className="font-bold text-teal-600">✓</span>
              <span>पढ़ाई और अपने काम की जानकारी</span>
            </li>
            <li className="flex gap-2">
              <span className="font-bold text-teal-600">✓</span>
              <span>अपना राज्य और लोकसभा क्षेत्र</span>
            </li>
          </ul>

          <div className="mt-6 border-l-2 border-teal-600 bg-teal-50/70 p-4 text-xs leading-relaxed text-slate-700">
            <strong className="text-teal-900">नोट:</strong> यह अभी प्री-रजिस्ट्रेशन प्रोटोटाइप है। फॉर्म सबमिट करने पर आपका डिजिटल समर्थक कार्ड आपके ब्राउज़र में ही तैयार होता है।
          </div>

          <div className="mt-8 space-y-3">
            <h2 className="text-base font-extrabold text-slate-900">जरूरी सवाल-जवाब</h2>
            <details className="border-b border-slate-200 pb-3 text-sm" open>
              <summary className="cursor-pointer font-bold text-slate-900">
                क्या यह पार्टी ECI में रजिस्टर्ड है?
              </summary>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">
                अभी यह एक बदलाव अभियान (Pre-Registration Campaign) है। टीम जुड़ने के बाद चुनाव आयोग के नियमों के हिसाब से रजिस्ट्रेशन कराया जाएगा।
              </p>
            </details>
            <details className="border-b border-slate-200 pb-3 text-sm">
              <summary className="cursor-pointer font-bold text-slate-900">
                चुनाव लड़ने के लिए उम्र कितनी होनी चाहिए?
              </summary>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">
                संविधान के मुताबिक कम से कम 25 साल उम्र होनी चाहिए। हमारी टीम में 25 से 34 साल के युवाओं को उम्मीदवारी दी जाएगी।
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
                  placeholder="अपना पूरा नाम लिखें"
                  className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="age" className="mb-1 block text-sm font-semibold text-slate-800">
                    उम्र (साल) *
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
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
                  />
                </div>
                <div>
                  <label htmlFor="education" className="mb-1 block text-sm font-semibold text-slate-800">
                    पढ़ाई *
                  </label>
                  <input
                    id="education"
                    type="text"
                    required
                    value={education}
                    onChange={(e) => setEducation(e.target.value)}
                    placeholder="उदा. ग्रेजुएट / पोस्ट ग्रेजुएट"
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="stateName" className="mb-1 block text-sm font-semibold text-slate-800">
                    राज्य *
                  </label>
                  <input
                    id="stateName"
                    type="text"
                    required
                    value={stateName}
                    onChange={(e) => setStateName(e.target.value)}
                    placeholder="उदा. उत्तर प्रदेश"
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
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
                    placeholder="अपने इलाके का नाम लिखें"
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="role" className="mb-1 block text-sm font-semibold text-slate-800">
                  आप किस रोल में जुड़ना चाहते हैं? *
                </label>
                <select
                  id="role"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
                >
                  <option value={CANDIDATE_ROLE}>{CANDIDATE_ROLE}</option>
                  <option value="महिला लीडरशिप विंग (33% भागीदारी)">महिला लीडरशिप विंग (33% भागीदारी)</option>
                  <option value="ग्राउंड वॉलंटियर (18+ साल)">ग्राउंड वॉलंटियर (18+ साल)</option>
                  <option value="डिजिटल व रिसर्च टीम">डिजिटल व रिसर्च टीम</option>
                </select>
              </div>

              <label className="flex cursor-pointer items-start gap-2.5 text-xs leading-relaxed text-slate-600">
                <input type="checkbox" required className="mt-1 shrink-0 accent-teal-600" />
                <span>
                  मैं साफ कहता/कहती हूँ कि मुझ पर कोई गंभीर क्रिमिनल केस नहीं है और मैं पूरी ईमानदारी से काम करूँगा/करूँगी।
                </span>
              </label>

              {error && (
                <div className="rounded-lg border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-semibold text-rose-700">
                  {error}
                </div>
              )}

              <button
                type="submit"
                className="w-full rounded-xl bg-teal-700 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-teal-800"
              >
                डिजिटल समर्थक कार्ड बनाएं
              </button>
            </div>
          </form>

          {/* Poster-style Supporter Card */}
          {latest && (
            <div className="mt-6 overflow-hidden rounded-2xl bg-[#0b1120] text-white shadow-lg ring-1 ring-slate-800">
              <div className="flex items-center justify-between bg-teal-600 px-6 py-2.5 text-[11px] font-extrabold tracking-[0.14em] text-slate-950 uppercase">
                <span>नवयुग भारत अभियान</span>
                <span>मिशन 2029</span>
              </div>
              <div className="p-6">
                <div className="text-[11px] font-bold uppercase tracking-widest text-teal-400">
                  डिजिटल समर्थक कार्ड
                </div>
                <h3 className="mt-1.5 text-2xl font-extrabold tracking-tight">{latest.fullName}</h3>
                <div className="mt-2 flex flex-wrap gap-2 text-xs text-slate-300">
                  <span>{latest.constituency}, {latest.state}</span>
                  <span>•</span>
                  <span>उम्र {latest.age} साल</span>
                  <span>•</span>
                  <span>{latest.education}</span>
                </div>
                <div className="mt-4 inline-block rounded-md border border-teal-400/40 bg-teal-500/10 px-3 py-1 text-xs font-bold text-teal-300">
                  {latest.role}
                </div>
                <div className="mt-6 flex flex-col items-start justify-between gap-3 border-t border-slate-800 pt-4 sm:flex-row sm:items-center">
                  <span className="text-[11px] font-bold tracking-wider text-slate-400 uppercase">
                    Reform Politics, Reform India
                  </span>
                  <button
                    type="button"
                    onClick={handleWhatsAppShare}
                    className="rounded-lg bg-teal-500 px-5 py-2 text-xs font-extrabold text-slate-950 transition hover:bg-teal-400"
                  >
                    WhatsApp पर शेयर करें
                  </button>
                </div>
              </div>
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
