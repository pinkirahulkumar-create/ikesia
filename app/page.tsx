import Link from "next/link";

function ShieldIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 3l7 3v6c0 4.5-3 8.2-7 9-4-.8-7-4.5-7-9V6l7-3z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4" />
    </svg>
  );
}

function AcademicIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4l9 4.5-9 4.5-9-4.5L12 4z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 11v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5" />
    </svg>
  );
}

function ChartIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 19h16M7 15v-4M12 15V8M17 15v-6" />
    </svg>
  );
}

function BookIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 6.5A2.5 2.5 0 016.5 4H12v16H6.5A2.5 2.5 0 004 17.5v-11z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M20 6.5A2.5 2.5 0 0017.5 4H12v16h5.5a2.5 2.5 0 012.5-2.5v-11z" />
    </svg>
  );
}

function HeartPulseIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 12h4l2-5 4 10 2-5h4" />
      <rect x="3" y="4" width="18" height="16" rx="3" strokeOpacity="0.35" />
    </svg>
  );
}

function UsersIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="9" cy="8" r="3" />
      <path strokeLinecap="round" d="M3 19c0-3 2.7-5 6-5s6 2 6 5" />
      <circle cx="17" cy="9" r="2.2" />
      <path strokeLinecap="round" d="M16.5 14c2.4.3 4.5 1.9 4.5 4.5" />
    </svg>
  );
}

const HIGHLIGHTS = [
  {
    icon: ShieldIcon,
    accent: "bg-red-50 text-red-700",
    title: "नो क्रिमिनल रिकॉर्ड",
    desc: "जिस पर गंभीर क्रिमिनल केस हो, उसे टिकट या पद नहीं मिलेगा। हर उम्मीदवार का पूरा रिकॉर्ड वेबसाइट पर सबके सामने होगा।",
  },
  {
    icon: AcademicIcon,
    accent: "bg-blue-50 text-blue-900",
    title: "35 से नीचे, पढ़े-लिखे युवा",
    desc: "हर फील्ड के पढ़े-लिखे और काबिल युवा (उम्र 25–34), जो सच में देश के लिए काम करना चाहते हैं।",
  },
  {
    icon: ChartIcon,
    accent: "bg-emerald-50 text-emerald-700",
    title: "0% भ्रष्टाचार, लाइव हिसाब",
    desc: "चंदे और सरकारी फंड के हर रुपये का हिसाब वेबसाइट पर लाइव रहेगा — कोई छुपा हुआ पैसा नहीं।",
  },
  {
    icon: BookIcon,
    accent: "bg-orange-50 text-orange-700",
    title: "100% फ्री वर्ल्ड-क्लास पढ़ाई",
    desc: "प्राइवेट स्कूलों को सरकार टेकओवर करके खुद चलाएगी — हर बच्चे को बिना फीस, टॉप क्लास पढ़ाई मिलेगी।",
  },
  {
    icon: HeartPulseIcon,
    accent: "bg-sky-50 text-sky-800",
    title: "100% फ्री वर्ल्ड-क्लास इलाज",
    desc: "स्कूलों की तरह प्राइवेट अस्पतालों को भी सरकार टेकओवर करके चलाएगी — टेस्ट, दवाइयां, ऑपरेशन और इमरजेंसी इलाज सब फ्री।",
  },
  {
    icon: UsersIcon,
    accent: "bg-indigo-50 text-indigo-800",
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
      {/* Hero Section */}
      <section className="border-b border-slate-200 bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 py-14 text-white sm:py-16 md:py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 md:grid-cols-12">
          <div className="md:col-span-7">
            <span className="inline-block rounded-full border border-orange-400/40 bg-orange-500/15 px-3.5 py-1 text-[11px] font-bold tracking-widest text-orange-300 uppercase sm:text-xs">
              Reform Politics, Reform India
            </span>
            <h1 className="mt-4 text-3xl font-extrabold leading-[1.22] sm:text-4xl md:text-5xl">
              साफ राजनीति, पढ़े-लिखे युवा — <span className="text-orange-400">मिशन 2029</span>
            </h1>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-200 sm:text-base md:text-lg">
              नवयुग भारत अभियान एक नया, स्वतंत्र मंच है — जहाँ कोई क्रिमिनल रिकॉर्ड वाला नहीं होगा, सभी उम्मीदवार <strong>35 साल से कम</strong> उम्र के और पढ़े-लिखे होंगे, और हर नागरिक को <strong>100% फ्री वर्ल्ड-क्लास पढ़ाई व इलाज</strong> मिलेगा।
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/join"
                className="w-full rounded-xl bg-orange-600 px-6 py-3 text-center text-sm font-bold text-white shadow-md transition hover:bg-orange-700 sm:w-auto"
              >
                अभी जुड़ें
              </Link>
              <Link
                href="/manifesto"
                className="w-full rounded-xl border border-slate-500 px-6 py-3 text-center text-sm font-bold text-white transition hover:border-white hover:bg-white/10 sm:w-auto"
              >
                पूरा प्लान पढ़ें
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-4 md:col-span-5">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur sm:p-5">
              <div className="text-2xl font-extrabold text-white sm:text-3xl">850</div>
              <div className="mt-1 text-xs font-bold text-slate-200 sm:text-sm">लोकसभा सीट सीमा</div>
              <div className="mt-1 text-[11px] text-slate-400">2026 का नया विधेयक</div>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur sm:p-5">
              <div className="text-2xl font-extrabold text-orange-400 sm:text-3xl">33%</div>
              <div className="mt-1 text-xs font-bold text-slate-200 sm:text-sm">महिला आरक्षण</div>
              <div className="mt-1 text-[11px] text-slate-400">2023 का संविधान कानून</div>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur sm:p-5">
              <div className="text-2xl font-extrabold text-emerald-400 sm:text-3xl">&lt; 35</div>
              <div className="mt-1 text-xs font-bold text-slate-200 sm:text-sm">युवा उम्मीदवार</div>
              <div className="mt-1 text-[11px] text-slate-400">उम्र 25–34 साल (अनुच्छेद 84b)</div>
            </div>
            <div className="rounded-2xl border border-orange-500/40 bg-orange-600/20 p-4 backdrop-blur sm:p-5">
              <div className="text-2xl font-extrabold text-white sm:text-3xl">0%</div>
              <div className="mt-1 text-xs font-bold text-orange-200 sm:text-sm">क्राइम व भ्रष्टाचार</div>
              <div className="mt-1 text-[11px] text-orange-100/80">सबका रिकॉर्ड पब्लिक</div>
            </div>
          </div>
        </div>
      </section>

      {/* Verified ADR Fact Strip */}
      <section className="bg-white py-12">
        <div className="mx-auto max-w-6xl px-4">
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="grid gap-6 md:grid-cols-12 md:items-center">
              <div className="md:col-span-8">
                <div className="text-xs font-bold uppercase tracking-wider text-blue-900">
                  डेटा और तथ्य • ADR रिपोर्ट (2024 लोकसभा)
                </div>
                <h2 className="mt-1.5 text-xl font-extrabold text-slate-900 sm:text-2xl">
                  अब बदलाव ज़रूरी क्यों है?
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
                  2024 लोकसभा चुनाव में जीते 543 सांसदों में से लगभग{" "}
                  <strong>46% (251 सांसदों)</strong> ने अपने ऊपर क्रिमिनल केस घोषित किए थे, और{" "}
                  <strong>31% (170 सांसदों)</strong> पर गंभीर केस दर्ज थे। देश को आगे बढ़ाने के लिए साफ छवि और पढ़े-लिखे लोगों का आगे आना ज़रूरी है।
                </p>
              </div>
              <div className="grid grid-cols-2 gap-3 md:col-span-4">
                <div className="rounded-xl border border-slate-200 bg-white p-4 text-center">
                  <div className="text-2xl font-extrabold text-blue-950 sm:text-3xl">46%</div>
                  <div className="mt-1 text-[11px] font-semibold text-slate-600">क्रिमिनल केस वाले सांसद</div>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white p-4 text-center">
                  <div className="text-2xl font-extrabold text-red-700 sm:text-3xl">31%</div>
                  <div className="mt-1 text-[11px] font-semibold text-slate-600">गंभीर केस वाले सांसद</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Comparison Section */}
      <section className="border-y border-slate-200 bg-slate-100 py-14">
        <div className="mx-auto max-w-6xl px-4">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-2xl font-extrabold text-slate-900 md:text-3xl">
              आज का सिस्टम बनाम हमारा प्लान
            </h2>
            <p className="mt-2 text-sm text-slate-600 sm:text-base">
              पढ़ाई और इलाज को कमाई का जरिया नहीं बनने देना है — जनता का पैसा सीधे जनता के काम आए।
            </p>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <span className="inline-block rounded-md bg-slate-200 px-3 py-1 text-xs font-bold text-slate-800">
                आज का सिस्टम
              </span>
              <ul className="mt-4 space-y-3 text-sm text-slate-700">
                <li className="flex gap-2.5">
                  <span className="font-bold text-red-600">—</span>
                  <span>प्राइवेट स्कूलों की भारी फीस और एडमिशन का खर्च</span>
                </li>
                <li className="flex gap-2.5">
                  <span className="font-bold text-red-600">—</span>
                  <span>प्राइवेट अस्पतालों के बड़े बिल से परिवार कर्ज में</span>
                </li>
                <li className="flex gap-2.5">
                  <span className="font-bold text-red-600">—</span>
                  <span>लगभग 46% सांसदों पर घोषित क्रिमिनल केस (ADR 2024)</span>
                </li>
                <li className="flex gap-2.5">
                  <span className="font-bold text-red-600">—</span>
                  <span>चंदे और सरकारी फंड का हिसाब आम लोगों से दूर</span>
                </li>
              </ul>
            </div>

            <div className="rounded-2xl border-2 border-emerald-600 bg-white p-6 shadow-sm">
              <span className="inline-block rounded-md bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-800">
                हमारा प्लान
              </span>
              <ul className="mt-4 space-y-3 text-sm font-medium text-slate-800">
                <li className="flex gap-2.5">
                  <span className="font-bold text-emerald-700">✓</span>
                  <span>प्राइवेट स्कूलों का सरकारी टेकओवर — सबको टॉप क्लास पढ़ाई 100% फ्री</span>
                </li>
                <li className="flex gap-2.5">
                  <span className="font-bold text-emerald-700">✓</span>
                  <span>प्राइवेट अस्पतालों का सरकारी टेकओवर — हर बीमारी का इलाज 100% फ्री</span>
                </li>
                <li className="flex gap-2.5">
                  <span className="font-bold text-emerald-700">✓</span>
                  <span>नो क्रिमिनल रिकॉर्ड — 35 से कम उम्र के पढ़े-लिखे युवा</span>
                </li>
                <li className="flex gap-2.5">
                  <span className="font-bold text-emerald-700">✓</span>
                  <span>चंदे और सरकारी फंड के हर रुपये का हिसाब वेबसाइट पर लाइव</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* One Nation, One Tax Spotlight */}
      <section className="bg-slate-900 py-12 text-white sm:py-14">
        <div className="mx-auto max-w-6xl px-4">
          <div className="grid gap-8 md:grid-cols-12 md:items-center">
            <div className="md:col-span-7">
              <span className="inline-block rounded-full border border-orange-400/40 bg-orange-500/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-orange-300">
                आर्थिक सुधार • नया टैक्स मॉडल
              </span>
              <h2 className="mt-3 text-2xl font-extrabold sm:text-3xl">
                One Nation, One Tax
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                कोई Income Tax नहीं, कोई GST नहीं, कोई VAT नहीं — उलझे हुए कई टैक्स खत्म करके सिर्फ <strong>एक सिंपल ट्रांजेक्शन टैक्स</strong>। साथ ही <strong>₹5,000 से ज्यादा का कैश लेन-देन बंद</strong>, ताकि ब्लैक मनी और भ्रष्टाचार पर सीधा कंट्रोल हो।
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 md:col-span-5">
              <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                <div className="text-sm font-extrabold text-orange-400">सिर्फ एक टैक्स</div>
                <p className="mt-1 text-xs leading-relaxed text-slate-300">
                  Income Tax, GST और VAT की जगह एक साफ, आसान डिजिटल टैक्स सिस्टम।
                </p>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                <div className="text-sm font-extrabold text-emerald-400">₹5,000 कैश लिमिट</div>
                <p className="mt-1 text-xs leading-relaxed text-slate-300">
                  बड़े कैश लेन-देन पर रोक से पारदर्शिता बढ़ेगी और ब्लैक मनी रुकेगी।
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6 Policy Highlights */}
      <section className="bg-white py-14">
        <div className="mx-auto max-w-6xl px-4">
          <div className="flex flex-col items-start justify-between gap-3 md:flex-row md:items-end">
            <div>
              <h2 className="text-2xl font-extrabold text-slate-900 md:text-3xl">
                हमारे 6 बड़े वादे
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                सीधे और आसान शब्दों में हमारा पूरा एजेंडा
              </p>
            </div>
            <Link
              href="/manifesto"
              className="text-sm font-bold text-orange-600 transition hover:text-orange-700 hover:underline"
            >
              पूरा घोषणापत्र विस्तार से पढ़ें →
            </Link>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {HIGHLIGHTS.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.title}
                  className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6 transition hover:border-slate-300 hover:bg-white hover:shadow-sm"
                >
                  <div className={`inline-flex h-10 w-10 items-center justify-center rounded-xl ${item.accent}`}>
                    <Icon />
                  </div>
                  <h3 className="mt-4 text-base font-extrabold text-slate-900">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.desc}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Roadmap */}
      <section className="bg-blue-950 py-14 text-white">
        <div className="mx-auto max-w-6xl px-4">
          <div className="text-center">
            <h2 className="text-2xl font-extrabold md:text-3xl">मिशन 2029 रोडमैप</h2>
            <p className="mt-2 text-sm text-slate-300">हम कदम-दर-कदम कैसे आगे बढ़ रहे हैं</p>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {ROADMAP.map((r) => (
              <div key={r.step} className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <div className="text-xs font-extrabold tracking-widest text-orange-400">STEP {r.step}</div>
                <h3 className="mt-2 text-base font-bold">{r.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-300">{r.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 text-center">
            <Link
              href="/mission-2029"
              className="inline-block rounded-xl border border-white/30 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-white/10"
            >
              अपने राज्य की सीटें देखें →
            </Link>
          </div>
        </div>
      </section>

      {/* Roles & CTA */}
      <section className="bg-slate-50 py-14">
        <div className="mx-auto max-w-6xl px-4">
          <div className="text-center">
            <h2 className="text-2xl font-extrabold text-slate-900 md:text-3xl">आप कैसे जुड़ सकते हैं?</h2>
            <p className="mt-2 text-sm text-slate-600">
              अपनी उम्र, समय और हुनर के हिसाब से रोल चुनें
            </p>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {ROLES.map((r) => (
              <div key={r.title} className="rounded-2xl border border-slate-200 bg-white p-5">
                <span className="inline-block rounded-md bg-orange-50 px-2.5 py-0.5 text-[11px] font-bold text-orange-700">
                  {r.meta}
                </span>
                <h3 className="mt-3 text-base font-extrabold text-slate-900">{r.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{r.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 rounded-2xl bg-gradient-to-r from-orange-600 to-orange-700 p-7 text-center text-white sm:p-10">
            <div className="text-xs font-bold uppercase tracking-widest text-orange-100">
              Reform Politics, Reform India
            </div>
            <h2 className="mt-2 text-2xl font-extrabold sm:text-3xl">
              बदलाव का हिस्सा बनें
            </h2>
            <p className="mx-auto mt-2 max-w-2xl text-sm text-orange-50 sm:text-base">
              अगर आप साफ राजनीति चाहते हैं और देश के लिए काम करने को तैयार हैं, तो आज ही अपना नाम जोड़ें।
            </p>
            <Link
              href="/join"
              className="mt-6 inline-block rounded-xl bg-white px-7 py-3 text-sm font-extrabold text-orange-700 shadow transition hover:bg-orange-50"
            >
              अभी जुड़ें
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
