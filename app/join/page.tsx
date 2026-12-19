"use client";

import { useState, useEffect, FormEvent } from "react";

interface Supporter {
  fullName: string;
  age: number;
  education: string;
  state: string;
  constituency: string;
  role: string;
}

const STORAGE_KEY = "nba_mission_2029_supporters";

export default function JoinPage() {
  const [supporters, setSupporters] = useState<Supporter[]>([]);
  const [latest, setLatest] = useState<Supporter | null>(null);

  const [fullName, setFullName] = useState("");
  const [age, setAge] = useState("");
  const [education, setEducation] = useState("");
  const [stateName, setStateName] = useState("");
  const [constituency, setConstituency] = useState("");
  const [role, setRole] = useState("अंडर-35 लोकसभा उम्मीदवार");

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
      setSupporters(saved);
    } catch {
      setSupporters([]);
    }
  }, []);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const entry: Supporter = {
      fullName: fullName.trim(),
      age: Number(age),
      education: education.trim(),
      state: stateName.trim(),
      constituency: constituency.trim(),
      role,
    };
    const updated = [...supporters, entry];
    setSupporters(updated);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    setLatest(entry);

    setFullName("");
    setAge("");
    setEducation("");
    setStateName("");
    setConstituency("");
  };

  const handleWhatsAppShare = () => {
    if (!latest) return;
    const text = `मैं ${latest.fullName} (${latest.constituency}, ${latest.state}) नवयुग भारत अभियान — मिशन 2029 से जुड़ चुका/चुकी हूँ। 0% भ्रष्टाचार, 100% मुफ्त पढ़ाई और इलाज!`;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank", "noopener");
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-14">
      <div className="grid gap-10 md:grid-cols-12">
        <div className="md:col-span-5">
          <h1 className="text-3xl font-extrabold text-slate-900">मिशन 2029 से जुड़ें</h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">
            यदि आपकी उम्र 18+ है (उम्मीदवारी के लिए 25–35 वर्ष), आपका रिकॉर्ड स्वच्छ है, और आप राजनीति को बदलने के लिए तैयार हैं — तो अभी अपना नाम दर्ज करें।
          </p>
          <ul className="mt-5 space-y-2 text-sm font-semibold text-slate-700">
            <li>✔ कोई गंभीर आपराधिक केस न होने की शपथ</li>
            <li>✔ पढ़ाई और काम का सही विवरण</li>
            <li>✔ अपने राज्य और लोकसभा क्षेत्र की जानकारी</li>
          </ul>
          <div className="mt-6 inline-block rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm">
            कुल पंजीकृत समर्थक (इस डिवाइस पर): <strong>{supporters.length}</strong>
          </div>

          <div className="mt-8 space-y-3">
            <h2 className="text-lg font-extrabold text-slate-900">अक्सर पूछे जाने वाले सवाल</h2>
            <details className="rounded-xl border border-slate-200 bg-white p-4 text-sm" open>
              <summary className="cursor-pointer font-bold">क्या यह पार्टी ECI में रजिस्टर हो चुकी है?</summary>
              <p className="mt-2 text-slate-600">
                अभी यह एक जन-सुधार अभियान (Pre-Registration Campaign) है। टीम जुड़ने के बाद ECI में औपचारिक रजिस्ट्रेशन किया जाएगा।
              </p>
            </details>
            <details className="rounded-xl border border-slate-200 bg-white p-4 text-sm">
              <summary className="cursor-pointer font-bold">चुनाव लड़ने की न्यूनतम उम्र क्या है?</summary>
              <p className="mt-2 text-slate-600">
                संविधान के अनुच्छेद 84(b) के अनुसार लोकसभा चुनाव के लिए न्यूनतम उम्र 25 वर्ष है।
              </p>
            </details>
          </div>
        </div>

        <div className="md:col-span-7">
          <form onSubmit={handleSubmit} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
            <div className="space-y-4">
              <div>
                <label className="mb-1 block text-sm font-semibold">पूरा नाम *</label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="उदा. राहुल शर्मा"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-sm font-semibold">उम्र (वर्ष) *</label>
                  <input
                    type="number"
                    min={18}
                    max={80}
                    required
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                    placeholder="25"
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-sm font-semibold">पढ़ाई (Qualification) *</label>
                  <input
                    type="text"
                    required
                    value={education}
                    onChange={(e) => setEducation(e.target.value)}
                    placeholder="उदा. B.Tech / BA / LLB"
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-sm font-semibold">राज्य *</label>
                  <input
                    type="text"
                    required
                    value={stateName}
                    onChange={(e) => setStateName(e.target.value)}
                    placeholder="उदा. उत्तर प्रदेश"
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-sm font-semibold">लोकसभा क्षेत्र *</label>
                  <input
                    type="text"
                    required
                    value={constituency}
                    onChange={(e) => setConstituency(e.target.value)}
                    placeholder="उदा. वाराणसी"
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-sm font-semibold">आपकी भूमिका *</label>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                >
                  <option value="अंडर-35 लोकसभा उम्मीदवार">अंडर-35 लोकसभा उम्मीदवार दावेदारी</option>
                  <option value="महिला नेतृत्व विंग">महिला नेतृत्व विंग (33% भागीदारी)</option>
                  <option value="जमीनी वॉलंटियर">जमीनी वॉलंटियर</option>
                  <option value="डिजिटल टीम">डिजिटल एवं मीडिया टीम</option>
                </select>
              </div>

              <label className="flex cursor-pointer items-start gap-2 text-xs text-slate-600">
                <input type="checkbox" required className="mt-0.5" />
                <span>
                  मैं शपथ लेता/लेती हूँ कि मुझ पर कोई गंभीर आपराधिक मामला नहीं है और मैं 0% भ्रष्टाचार के नियम का पालन करूँगा/करूँगी।
                </span>
              </label>

              <button
                type="submit"
                className="w-full rounded-xl bg-orange-600 py-3 text-sm font-bold text-white transition hover:bg-orange-700"
              >
                पंजीकरण सबमिट करें
              </button>
            </div>
          </form>

          {latest && (
            <div className="mt-5 rounded-2xl bg-gradient-to-br from-slate-900 to-blue-900 p-6 text-white">
              <div className="text-xs font-bold text-orange-300">मिशन 2029 • डिजिटल समर्थक कार्ड</div>
              <h3 className="mt-1 text-xl font-extrabold">{latest.fullName}</h3>
              <p className="mt-1 text-sm text-slate-200">
                {latest.constituency}, {latest.state} • {latest.role} ({latest.education})
              </p>
              <button
                type="button"
                onClick={handleWhatsAppShare}
                className="mt-4 rounded-lg bg-emerald-600 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-700"
              >
                WhatsApp पर शेयर करें
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
