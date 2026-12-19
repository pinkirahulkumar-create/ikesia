import Link from "next/link";

function ShieldIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.9">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 3l7 3v6c0 4.5-3 8.2-7 9-4-.8-7-4.5-7-9V6l7-3z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4" />
    </svg>
  );
}

function AcademicIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.9">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4l9 4.5-9 4.5-9-4.5L12 4z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 11v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5" />
    </svg>
  );
}

function ChartIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.9">
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 19h16M7 15v-4M12 15V8M17 15v-6" />
    </svg>
  );
}

function BookIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.9">
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 6.5A2.5 2.5 0 016.5 4H12v16H6.5A2.5 2.5 0 004 17.5v-11z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M20 6.5A2.5 2.5 0 0017.5 4H12v16h5.5a2.5 2.5 0 012.5-2.5v-11z" />
    </svg>
  );
}

function HeartPulseIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.9">
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 12h4l2-5 4 10 2-5h4" />
      <rect x="3" y="4" width="18" height="16" rx="3" strokeOpacity="0.35" />
    </svg>
  );
}

function UsersIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.9">
      <circle cx="9" cy="8" r="3" />
      <path strokeLinecap="round" d="M3 19c0-3 2.7-5 6-5s6 2 6 5" />
      <circle cx="17" cy="9" r="2.2" />
      <path strokeLinecap="round" d="M16.5 14c2.4.3 4.5 1.9 4.5 4.5" />
    </svg>
  );
}

const PROMISES = [
  {
    num: "01",
    icon: ShieldIcon,
    title: "नो क्रिमिनल रिकॉर्ड",
    desc: "जिस पर गंभीर क्रिमिनल केस हो, उसे टिकट या पद नहीं मिलेगा। हर उम्मीदवार का पूरा रिकॉर्ड वेबसाइट पर सबके सामने होगा।",
  },
  {
    num: "02",
    icon: AcademicIcon,
    title: "35 से नीचे, पढ़े-लिखे युवा",
    desc: "हर फील्ड के पढ़े-लिखे और काबिल युवा (उम्र 25–34), जो सच में देश के लिए काम करना चाहते हैं।",
  },
  {
    num: "03",
    icon: ChartIcon,
    title: "0% भ्रष्टाचार, लाइव हिसाब",
    desc: "चंदे और सरकारी फंड के हर रुपये का हिसाब वेबसाइट पर लाइव रहेगा — कोई छुपा हुआ पैसा नहीं।",
  },
  {
    num: "04",
    icon: BookIcon,
    title: "100% फ्री वर्ल्ड-क्लास पढ़ाई",
    desc: "प्राइवेट स्कूलों को सरकार टेकओवर करके खुद चलाएगी — हर बच्चे को बिना फीस, टॉप क्लास पढ़ाई मिलेगी।",
  },
  {
    num: "05",
    icon: HeartPulseIcon,
    title: "100% फ्री वर्ल्ड-क्लास इलाज",
    desc: "स्कूलों की तरह प्राइवेट अस्पतालों को भी सरकार टेकओवर करके चलाएगी — टेस्ट, दवाइयां, ऑपरेशन और इमरजेंसी इलाज सब फ्री।",
  },
  {
    num: "06",
    icon: UsersIcon,
    title: "33% महिला शक्ति व नई पीढ़ी",
    desc: "2026 के 850-सीट ढांचे और 33% महिला आरक्षण के साथ युवाओं और महिलाओं को बराबर की लीडरशिप मिलेगी।",
  },
];

const ROADMAP = [
  {
    step: "01",
    title: "सही युवाओं की टीम बनाना",
    desc: "हर लोकसभा क्षेत्र से 25 से 34 साल के पढ़े-लिखे और साफ छवि वाले युवाओं को जोड़ना।",
  },
  {
    step: "02",
    title: "33% महिला नेतृत्व विंग",
    desc: "हर राज्य में महिलाओं को बराबर की जिम्मेदारी और फैसले लेने में हिस्सेदारी देना।",
  },
  {
    step: "03",
    title: "ECI रजिस्ट्रेशन और खुला रिकॉर्ड",
    desc: "टीम तैयार होते ही चुनाव आयोग (ECI) के नियमों के तहत औपचारिक रजिस्ट्रेशन कराना।",
  },
  {
    step: "04",
    title: "मिशन 2029 चुनाव",
    desc: "पुरानी राजनीति से हटकर साफ नीतियों और काम के विज़न के साथ पूरे देश में दावेदारी पेश करना।",
  },
];

const ROLES = [
  {
    title: "लोकसभा उम्मीदवार",
    meta: "उम्र 25–34 साल",
    desc: "अपने इलाके से साफ छवि और नई सोच के साथ आगे आने वाले पढ़े-लिखे युवा।",
  },
  {
    title: "महिला लीडरशिप विंग",
    meta: "33% भागीदारी",
    desc: "शिक्षा, स्वास्थ्य और स्थानीय मुद्दों पर लीड करने वाली महिलाएं।",
  },
  {
    title: "ग्राउंड वॉलंटियर",
    meta: "उम्र 18+ साल",
    desc: "अपने शहर, कस्बे और गांव में लोगों तक सही बात पहुंचाने वाले साथी।",
  },
  {
    title: "डिजिटल व रिसर्च टीम",
    meta: "डेटा और मीडिया",
    desc: "सोशल मीडिया, पॉलिसी रिसर्च और लाइव फंड ट्रैकर संभालने वाले युवा।",
  },
];

export default function HomePage() {
  return (
    <>
      {/* 1. Editorial Hero */}
      <section className="relative overflow-hidden bg-[#0b1120] text-white">
        {/* Subtle geometric rising horizon SVG */}
        <svg
          viewBox="0 0 1200 400"
          className="pointer-events-none absolute right-0 bottom-0 left-0 h-full w-full opacity-[0.14]"
          preserveAspectRatio="xMidYMax slice"
          aria-hidden="true"
        >
          <circle cx="960" cy="400" r="240" fill="none" stroke="#2dd4bf" strokeWidth="1.5" />
          <circle cx="960" cy="400" r="360" fill="none" stroke="#2dd4bf" strokeWidth="1" />
          <circle cx="960" cy="400" r="480" fill="none" stroke="#94a3b8" strokeWidth="0.75" />
          <line x1="0" y1="320" x2="1200" y2="320" stroke="#1e293b" strokeWidth="1" />
        </svg>

        <div className="relative mx-auto max-w-6xl px-4 pt-14 pb-12 sm:pt-20 sm:pb-16">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-teal-400/30 bg-teal-500/10 px-3.5 py-1 text-[11px] font-bold tracking-[0.16em] text-teal-300 uppercase sm:text-xs">
              <span className="h-1.5 w-1.5 rounded-full bg-teal-400" />
              Reform Politics, Reform India
            </div>

            <h1 className="mt-5 text-[2rem] font-extrabold leading-[1.16] tracking-tight sm:text-5xl md:text-6xl">
              साफ राजनीति।<br />
              <span className="text-teal-400">पढ़े-लिखे युवा।</span><br />
              मिशन 2029।
            </h1>

            <p className="mt-5 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-lg">
              नवयुग भारत अभियान एक नया, स्वतंत्र मंच है — जहाँ कोई क्रिमिनल रिकॉर्ड वाला नहीं होगा, सभी उम्मीदवार <strong className="text-white">35 साल से कम</strong> उम्र के और पढ़े-लिखे होंगे, और हर नागरिक को <strong className="text-white">100% फ्री वर्ल्ड-क्लास पढ़ाई व इलाज</strong> मिलेगा।
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/join"
                className="w-full rounded-xl bg-teal-500 px-7 py-3.5 text-center text-sm font-extrabold text-slate-950 transition hover:bg-teal-400 sm:w-auto"
              >
                अभियान से जुड़ें
              </Link>
              <Link
                href="/manifesto"
                className="w-full rounded-xl border border-slate-600 px-7 py-3.5 text-center text-sm font-bold text-white transition hover:border-teal-400 hover:text-teal-300 sm:w-auto"
              >
                पूरा प्लान पढ़ें →
              </Link>
            </div>
          </div>

          {/* Minimal Bottom Key Metrics Strip */}
          <div className="mt-12 grid grid-cols-2 gap-6 border-t border-slate-800 pt-7 sm:grid-cols-4 sm:gap-8">
            <div>
              <div className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">850</div>
              <div className="mt-1 text-xs font-semibold text-teal-300">लोकसभा सीट सीमा</div>
              <div className="mt-0.5 text-[11px] text-slate-400">2026 का नया विधेयक</div>
            </div>
            <div>
              <div className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">33%</div>
              <div className="mt-1 text-xs font-semibold text-teal-300">महिला आरक्षण</div>
              <div className="mt-0.5 text-[11px] text-slate-400">2023 का संविधान कानून</div>
            </div>
            <div>
              <div className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">&lt; 35</div>
              <div className="mt-1 text-xs font-semibold text-teal-300">युवा उम्मीदवार</div>
              <div className="mt-0.5 text-[11px] text-slate-400">उम्र 25–34 (अनुच्छेद 84b)</div>
            </div>
            <div>
              <div className="text-2xl font-extrabold tracking-tight text-teal-400 sm:text-3xl">0%</div>
              <div className="mt-1 text-xs font-semibold text-teal-300">क्राइम व भ्रष्टाचार</div>
              <div className="mt-0.5 text-[11px] text-slate-400">सबका रिकॉर्ड पब्लिक</div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Visual Data Bar — ADR 2024 */}
      <section className="border-b border-slate-200 bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4">
          <div className="grid gap-10 md:grid-cols-12 md:items-center">
            <div className="md:col-span-5">
              <div className="text-xs font-bold uppercase tracking-[0.14em] text-teal-700">
                डेटा और तथ्य • ADR रिपोर्ट 2024
              </div>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                अब बदलाव ज़रूरी क्यों है?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                2024 लोकसभा चुनाव में जीते 543 सांसदों में से लगभग <strong>46% (251)</strong> पर क्रिमिनल केस घोषित थे और <strong>31% (170)</strong> पर गंभीर केस दर्ज थे। देश को आगे बढ़ाने के लिए साफ छवि और पढ़े-लिखे लोगों का आना ज़रूरी है।
              </p>
            </div>

            <div className="space-y-5 md:col-span-7">
              <div>
                <div className="mb-1.5 flex items-baseline justify-between text-xs font-bold sm:text-sm">
                  <span className="text-slate-800">2024 सांसद जिन पर क्रिमिनल केस (251/543)</span>
                  <span className="text-slate-900">46%</span>
                </div>
                <div className="h-3.5 w-full overflow-hidden rounded-full bg-slate-100">
                  <div className="h-full w-[46%] rounded-full bg-slate-800" />
                </div>
              </div>

              <div>
                <div className="mb-1.5 flex items-baseline justify-between text-xs font-bold sm:text-sm">
                  <span className="text-slate-800">गंभीर क्रिमिनल केस वाले सांसद (170/543)</span>
                  <span className="text-rose-700">31%</span>
                </div>
                <div className="h-3.5 w-full overflow-hidden rounded-full bg-slate-100">
                  <div className="h-full w-[31%] rounded-full bg-rose-600" />
                </div>
              </div>

              <div>
                <div className="mb-1.5 flex items-baseline justify-between text-xs font-bold sm:text-sm">
                  <span className="text-teal-800">नवयुग भारत अभियान का नियम (मिशन 2029)</span>
                  <span className="text-teal-700">0%</span>
                </div>
                <div className="h-3.5 w-full overflow-hidden rounded-full bg-teal-50 ring-1 ring-teal-200">
                  <div className="h-full w-[2%] rounded-full bg-teal-600" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Clean Editorial Split Comparison (No Heavy Box Spam) */}
      <section className="py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4">
          <div className="max-w-2xl">
            <div className="text-xs font-bold uppercase tracking-[0.14em] text-teal-700">
              सीधी तुलना
            </div>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              आज का सिस्टम बनाम हमारा प्लान
            </h2>
          </div>

          <div className="mt-10 grid gap-10 border-t border-slate-300 pt-8 md:grid-cols-2 md:gap-12">
            <div>
              <div className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                आज का सिस्टम
              </div>
              <ul className="mt-5 divide-y divide-slate-200 text-sm text-slate-700">
                <li className="py-3.5">प्राइवेट स्कूलों की भारी फीस और एडमिशन का खर्च</li>
                <li className="py-3.5">प्राइवेट अस्पतालों के बड़े बिल से परिवार कर्ज में</li>
                <li className="py-3.5">लगभग 46% सांसदों पर घोषित क्रिमिनल केस (ADR 2024)</li>
                <li className="py-3.5">चंदे और सरकारी फंड का हिसाब आम लोगों से दूर</li>
              </ul>
            </div>

            <div className="md:border-l md:border-teal-600 md:pl-10">
              <div className="text-xs font-extrabold uppercase tracking-wider text-teal-700">
                नवयुग भारत प्लान
              </div>
              <ul className="mt-5 divide-y divide-teal-200/70 text-sm font-semibold text-slate-900">
                <li className="py-3.5">प्राइवेट स्कूलों का सरकारी टेकओवर — सबको टॉप क्लास पढ़ाई 100% फ्री</li>
                <li className="py-3.5">प्राइवेट अस्पतालों का सरकारी टेकओवर — हर बीमारी का इलाज 100% फ्री</li>
                <li className="py-3.5">नो क्रिमिनल रिकॉर्ड — 35 से कम उम्र के पढ़े-लिखे युवा</li>
                <li className="py-3.5">चंदे और सरकारी फंड के हर रुपये का हिसाब वेबसाइट पर लाइव</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Full-Bleed Peacock Teal Band — One Nation, One Tax */}
      <section className="bg-gradient-to-br from-teal-800 via-teal-700 to-teal-900 py-14 text-white sm:py-16">
        <div className="mx-auto max-w-6xl px-4">
          <div className="grid gap-8 md:grid-cols-12 md:items-center">
            <div className="md:col-span-7">
              <div className="text-xs font-bold uppercase tracking-[0.16em] text-teal-200">
                आर्थिक सुधार • नया टैक्स सिस्टम
              </div>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
                One Nation, One Tax
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-teal-50/95 sm:text-base">
                कोई Income Tax नहीं, कोई GST नहीं, कोई VAT नहीं — उलझे हुए कई टैक्स खत्म करके सिर्फ <strong>एक सिंपल ट्रांजेक्शन टैक्स</strong>। साथ ही <strong>₹5,000 से ज्यादा का कैश लेन-देन बंद</strong>, ताकि ब्लैक मनी और भ्रष्टाचार पर सीधा कंट्रोल हो।
              </p>
            </div>

            <div className="grid gap-4 border-t border-white/20 pt-6 sm:grid-cols-2 md:col-span-5 md:border-t-0 md:border-l md:pt-0 md:pl-8">
              <div>
                <div className="text-lg font-extrabold text-white">सिर्फ एक टैक्स</div>
                <p className="mt-1 text-xs leading-relaxed text-teal-100">
                  Income Tax, GST और VAT की जगह एक साफ और आसान डिजिटल टैक्स।
                </p>
              </div>
              <div>
                <div className="text-lg font-extrabold text-white">₹5,000 कैश लिमिट</div>
                <p className="mt-1 text-xs leading-relaxed text-teal-100">
                  बड़े कैश लेन-देन पर रोक से पारदर्शिता बढ़ेगी और ब्लैक मनी रुकेगी।
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Editorial Numbered Manifesto Index (Not Box Spam) */}
      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4">
          <div className="flex flex-col items-start justify-between gap-3 border-b border-slate-900 pb-5 md:flex-row md:items-end">
            <div>
              <div className="text-xs font-bold uppercase tracking-[0.14em] text-teal-700">
                मुख्य एजेंडा
              </div>
              <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                हमारे 6 बड़े वादे
              </h2>
            </div>
            <Link
              href="/manifesto"
              className="text-sm font-bold text-teal-700 transition hover:text-teal-900 hover:underline"
            >
              पूरा घोषणापत्र (7 पॉइंट) पढ़ें →
            </Link>
          </div>

          <div className="divide-y divide-slate-200">
            {PROMISES.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.num}
                  className="grid gap-3 py-6 sm:grid-cols-12 sm:items-center sm:gap-6"
                >
                  <div className="flex items-center gap-3 sm:col-span-5">
                    <span className="font-mono text-xs font-bold text-slate-400">{item.num}</span>
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-teal-50 text-teal-700">
                      <Icon />
                    </span>
                    <h3 className="text-base font-extrabold text-slate-900 sm:text-lg">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-sm leading-relaxed text-slate-600 sm:col-span-7">
                    {item.desc}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Roadmap — Clean Horizontal Steps */}
      <section className="bg-[#0b1120] py-14 text-white sm:py-16">
        <div className="mx-auto max-w-6xl px-4">
          <div className="flex flex-col items-start justify-between gap-3 md:flex-row md:items-end">
            <div>
              <div className="text-xs font-bold uppercase tracking-[0.14em] text-teal-400">
                2026 → 2029
              </div>
              <h2 className="mt-1 text-2xl font-extrabold tracking-tight sm:text-3xl">
                मिशन 2029 रोडमैप
              </h2>
            </div>
            <Link
              href="/mission-2029"
              className="text-sm font-bold text-teal-300 transition hover:text-teal-200 hover:underline"
            >
              अपने राज्य की सीटें देखें →
            </Link>
          </div>

          <div className="mt-10 grid gap-8 border-t border-slate-800 pt-8 sm:grid-cols-2 lg:grid-cols-4">
            {ROADMAP.map((r) => (
              <div key={r.step}>
                <div className="font-mono text-2xl font-extrabold text-teal-400">{r.step}</div>
                <h3 className="mt-2 text-base font-bold text-white">{r.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-400">{r.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Roles & Bold Final CTA */}
      <section className="py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4">
          <div className="text-center">
            <div className="text-xs font-bold uppercase tracking-[0.14em] text-teal-700">
              आगे आएं
            </div>
            <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              आप कैसे जुड़ सकते हैं?
            </h2>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {ROLES.map((r) => (
              <div
                key={r.title}
                className="border-t-2 border-slate-900 bg-white p-5 transition hover:border-teal-600"
              >
                <div className="text-[11px] font-bold uppercase tracking-wider text-teal-700">
                  {r.meta}
                </div>
                <h3 className="mt-2 text-base font-extrabold text-slate-900">{r.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{r.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 rounded-2xl bg-[#0b1120] p-8 text-center text-white sm:p-12">
            <div className="text-xs font-bold uppercase tracking-[0.16em] text-teal-400">
              Reform Politics, Reform India
            </div>
            <h2 className="mt-3 text-2xl font-extrabold tracking-tight sm:text-4xl">
              अब बदलाव आपके हाथ में है।
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm text-slate-300 sm:text-base">
              अगर आप साफ राजनीति चाहते हैं और देश के लिए काम करने को तैयार हैं, तो आज ही अपना नाम जोड़ें।
            </p>
            <Link
              href="/join"
              className="mt-7 inline-block rounded-xl bg-teal-500 px-8 py-3.5 text-sm font-extrabold text-slate-950 transition hover:bg-teal-400"
            >
              अभी जुड़ें
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
