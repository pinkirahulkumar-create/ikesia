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
    title: "अपराध-मुक्त नेतृत्व",
    desc: "गंभीर आपराधिक मामलों या दोषसिद्धि वाले व्यक्तियों को संगठन में पद या टिकट नहीं। हर उम्मीदवार का हलफनामा सार्वजनिक होगा।",
  },
  {
    icon: AcademicIcon,
    accent: "bg-blue-50 text-blue-900",
    title: "शिक्षित व युवा प्रतिनिधि",
    desc: "35 वर्ष से कम आयु के योग्य, शिक्षित और राष्ट्र-निर्माण के प्रति समर्पित युवाओं का स्वतंत्र मंच।",
  },
  {
    icon: ChartIcon,
    accent: "bg-emerald-50 text-emerald-700",
    title: "शून्य भ्रष्टाचार व पारदर्शिता",
    desc: "अभियान के प्रत्येक योगदान और निर्वाचित होने पर सार्वजनिक निधि के खर्च का खुला डिजिटल लेखा-जोखा।",
  },
  {
    icon: BookIcon,
    accent: "bg-orange-50 text-orange-700",
    title: "निःशुल्क विश्व-स्तरीय शिक्षा",
    desc: "निजी विद्यालयों को सरकारी नियंत्रण में लेकर हर बच्चे को समान, आधुनिक और 100% निःशुल्क शिक्षा।",
  },
  {
    icon: HeartPulseIcon,
    accent: "bg-sky-50 text-sky-800",
    title: "निःशुल्क विश्व-स्तरीय स्वास्थ्य",
    desc: "सार्वजनिक स्वास्थ्य प्रणाली का आधुनिकीकरण ताकि प्रत्येक नागरिक को हर रोग का निःशुल्क व गुणवत्तापूर्ण उपचार मिले।",
  },
  {
    icon: UsersIcon,
    accent: "bg-indigo-50 text-indigo-800",
    title: "युवा व 33% महिला भागीदारी",
    desc: "2026 के नए संवैधानिक ढांचे और 33% महिला आरक्षण के अनुरूप देशव्यापी समावेशी नेतृत्व।",
  },
];

const ROADMAP = [
  {
    step: "01",
    title: "सक्षम युवाओं का संगठन",
    desc: "हर लोकसभा क्षेत्र में 25 से 34 वर्ष के शिक्षित व स्वच्छ छवि वाले युवाओं की पहचान और संवाद।",
  },
  {
    step: "02",
    title: "33% महिला नेतृत्व विंग",
    desc: "राज्य एवं क्षेत्रीय स्तर पर महिला नेतृत्व को समान अवसर और निर्णय प्रक्रिया में भागीदारी।",
  },
  {
    step: "03",
    title: "औपचारिक ECI पंजीकरण",
    desc: "संगठन तैयार होने पर चुनाव आयोग (ECI) के सभी नियमों व संवैधानिक शर्तों के साथ पंजीकरण।",
  },
  {
    step: "04",
    title: "मिशन 2029 दावेदारी",
    desc: "आगामी आम चुनाव में पारदर्शी नीतियों और जनसेवा के स्पष्ट एजेंडे के साथ राष्ट्रीय उपस्थिति।",
  },
];

const ROLES = [
  {
    title: "संभावित लोकसभा उम्मीदवार",
    meta: "आयु 25–34 वर्ष",
    desc: "अपने संसदीय क्षेत्र के लिए स्वच्छ, शिक्षित और जन-केन्द्रित नेतृत्व प्रदान करने के इच्छुक युवा।",
  },
  {
    title: "महिला नेतृत्व विंग",
    meta: "33% भागीदारी",
    desc: "नीति निर्माण, शिक्षा, स्वास्थ्य और क्षेत्रीय नेतृत्व में सक्रिय भूमिका निभाने वाली महिलाएं।",
  },
  {
    title: "क्षेत्रीय वॉलंटियर",
    meta: "आयु 18+ वर्ष",
    desc: "वार्ड, गांव और शहर स्तर पर जन-संपर्क व जागरूकता अभियान को आगे बढ़ाने वाले साथी।",
  },
  {
    title: "नीति व डिजिटल टीम",
    meta: "शोध एवं तकनीक",
    desc: "डेटा विश्लेषण, संचार, सोशल मीडिया और पारदर्शिता पोर्टल में योगदान देने वाले विशेषज्ञ।",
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
            <h1 className="mt-4 text-3xl font-extrabold leading-[1.2] sm:text-4xl md:text-5xl">
              स्वच्छ राजनीति, शिक्षित नेतृत्व — <span className="text-orange-400">मिशन 2029</span>
            </h1>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-200 sm:text-base md:text-lg">
              नवयुग भारत अभियान एक स्वतंत्र जन-सुधार मंच है जो पारंपरिक राजनीति से हटकर <strong>अपराध-मुक्त</strong>, <strong>35 वर्ष से कम आयु के शिक्षित युवाओं</strong> को देश के नीति-निर्माण से जोड़ने और प्रत्येक नागरिक को <strong>100% निःशुल्क विश्व-स्तरीय शिक्षा व स्वास्थ्य</strong> उपलब्ध कराने के लिए प्रतिबद्ध है।
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/join"
                className="w-full rounded-xl bg-orange-600 px-6 py-3 text-center text-sm font-bold text-white shadow-md transition hover:bg-orange-700 sm:w-auto"
              >
                अभियान से जुड़ें
              </Link>
              <Link
                href="/manifesto"
                className="w-full rounded-xl border border-slate-500 px-6 py-3 text-center text-sm font-bold text-white transition hover:border-white hover:bg-white/10 sm:w-auto"
              >
                घोषणापत्र व नीतियां पढ़ें
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-4 md:col-span-5">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur sm:p-5">
              <div className="text-2xl font-extrabold text-white sm:text-3xl">850</div>
              <div className="mt-1 text-xs font-bold text-slate-200 sm:text-sm">लोकसभा सीट सीमा</div>
              <div className="mt-1 text-[11px] text-slate-400">132वां संशोधन विधेयक, 2026</div>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur sm:p-5">
              <div className="text-2xl font-extrabold text-orange-400 sm:text-3xl">33%</div>
              <div className="mt-1 text-xs font-bold text-slate-200 sm:text-sm">महिला आरक्षण</div>
              <div className="mt-1 text-[11px] text-slate-400">106वां संविधान संशोधन, 2023</div>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur sm:p-5">
              <div className="text-2xl font-extrabold text-emerald-400 sm:text-3xl">&lt; 35</div>
              <div className="mt-1 text-xs font-bold text-slate-200 sm:text-sm">युवा उम्मीदवार मानक</div>
              <div className="mt-1 text-[11px] text-slate-400">अनुच्छेद 84(b): न्यूनतम 25 वर्ष</div>
            </div>
            <div className="rounded-2xl border border-orange-500/40 bg-orange-600/20 p-4 backdrop-blur sm:p-5">
              <div className="text-2xl font-extrabold text-white sm:text-3xl">0%</div>
              <div className="mt-1 text-xs font-bold text-orange-200 sm:text-sm">अपराध व भ्रष्टाचार</div>
              <div className="mt-1 text-[11px] text-orange-100/80">अनिवार्य सार्वजनिक हलफनामा</div>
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
                  तथ्यात्मक संदर्भ • ADR एवं नेशनल इलेक्शन वॉच (2024 रिपोर्ट)
                </div>
                <h2 className="mt-1.5 text-xl font-extrabold text-slate-900 sm:text-2xl">
                  राजनीतिक सुधार आज समय की आवश्यकता क्यों है?
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
                  2024 के लोकसभा चुनाव के बाद चुने गए 543 सांसदों के स्व-घोषित हलफनामों के अनुसार, लगभग{" "}
                  <strong>46% (251 सांसदों)</strong> के विरुद्ध आपराधिक मामले दर्ज थे, जिनमें से{" "}
                  <strong>31% (170 सांसदों)</strong> पर गंभीर आपराधिक मामले शामिल थे। स्वच्छ और योग्य जनप्रतिनिधित्व ही एक सशक्त लोकतंत्र की नींव है।
                </p>
              </div>
              <div className="grid grid-cols-2 gap-3 md:col-span-4">
                <div className="rounded-xl border border-slate-200 bg-white p-4 text-center">
                  <div className="text-2xl font-extrabold text-blue-950 sm:text-3xl">46%</div>
                  <div className="mt-1 text-[11px] font-semibold text-slate-600">सांसदों पर आपराधिक मामले</div>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white p-4 text-center">
                  <div className="text-2xl font-extrabold text-red-700 sm:text-3xl">31%</div>
                  <div className="mt-1 text-[11px] font-semibold text-slate-600">गंभीर आपराधिक आरोप</div>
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
              वर्तमान व्यवस्था बनाम नवयुग विज़न
            </h2>
            <p className="mt-2 text-sm text-slate-600 sm:text-base">
              बुनियादी सेवाओं से मुनाफाखोरी हटाकर जनता के संसाधनों को सीधे जनता के हित में लगाना हमारा मूल उद्देश्य है।
            </p>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <span className="inline-block rounded-md bg-slate-200 px-3 py-1 text-xs font-bold text-slate-800">
                वर्तमान व्यवस्था
              </span>
              <ul className="mt-4 space-y-3 text-sm text-slate-700">
                <li className="flex gap-2.5">
                  <span className="font-bold text-red-600">—</span>
                  <span>महंगी निजी शिक्षा एवं भारी शुल्क का आम परिवारों पर आर्थिक दबाव</span>
                </li>
                <li className="flex gap-2.5">
                  <span className="font-bold text-red-600">—</span>
                  <span>निजी स्वास्थ्य सेवाओं के अत्यधिक खर्च से परिवारों की आर्थिक अस्थिरता</span>
                </li>
                <li className="flex gap-2.5">
                  <span className="font-bold text-red-600">—</span>
                  <span>लगभग 46% सांसदों पर घोषित आपराधिक मामले (ADR 2024)</span>
                </li>
                <li className="flex gap-2.5">
                  <span className="font-bold text-red-600">—</span>
                  <span>राजनीतिक चंदे और सार्वजनिक निधि के खर्च में सीमित पारदर्शिता</span>
                </li>
              </ul>
            </div>

            <div className="rounded-2xl border-2 border-emerald-600 bg-white p-6 shadow-sm">
              <span className="inline-block rounded-md bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-800">
                नवयुग भारत विज़न
              </span>
              <ul className="mt-4 space-y-3 text-sm font-medium text-slate-800">
                <li className="flex gap-2.5">
                  <span className="font-bold text-emerald-700">✓</span>
                  <span>निजी विद्यालयों का सरकारी अधिग्रहण — सभी बच्चों को 100% निःशुल्क विश्व-स्तरीय शिक्षा</span>
                </li>
                <li className="flex gap-2.5">
                  <span className="font-bold text-emerald-700">✓</span>
                  <span>मजबूत सार्वजनिक स्वास्थ्य नेटवर्क — प्रत्येक बीमारी का 100% निःशुल्क उपचार</span>
                </li>
                <li className="flex gap-2.5">
                  <span className="font-bold text-emerald-700">✓</span>
                  <span>अपराध-मुक्त, शिक्षित एवं 35 वर्ष से कम आयु का स्वतंत्र युवा नेतृत्व</span>
                </li>
                <li className="flex gap-2.5">
                  <span className="font-bold text-emerald-700">✓</span>
                  <span>अभियान निधि और सार्वजनिक खर्च का पूर्णतः खुला डिजिटल लेखा-जोखा</span>
                </li>
              </ul>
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
                छह प्रमुख सुधार स्तंभ
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                स्वच्छ शासन और जन-कल्याण के लिए हमारी नीतिगत प्रतिबद्धताएं
              </p>
            </div>
            <Link
              href="/manifesto"
              className="text-sm font-bold text-orange-600 transition hover:text-orange-700 hover:underline"
            >
              विस्तृत घोषणापत्र एवं क्रियान्वयन मॉडल →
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
            <p className="mt-2 text-sm text-slate-300">चरणबद्ध एवं व्यवस्थित राष्ट्रीय संगठन निर्माण</p>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {ROADMAP.map((r) => (
              <div key={r.step} className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <div className="text-xs font-extrabold tracking-widest text-orange-400">चरण {r.step}</div>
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
              अपने राज्य की स्थिति देखें →
            </Link>
          </div>
        </div>
      </section>

      {/* Roles & CTA */}
      <section className="bg-slate-50 py-14">
        <div className="mx-auto max-w-6xl px-4">
          <div className="text-center">
            <h2 className="text-2xl font-extrabold text-slate-900 md:text-3xl">भागीदारी के अवसर</h2>
            <p className="mt-2 text-sm text-slate-600">
              देश के किसी भी वर्ग और क्षेत्र के योग्य नागरिक इस अभियान में अपना योगदान दे सकते हैं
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
              सकारात्मक बदलाव का हिस्सा बनें
            </h2>
            <p className="mx-auto mt-2 max-w-2xl text-sm text-orange-50 sm:text-base">
              अपनी योग्यता और क्षेत्र के अनुसार संभावित उम्मीदवार, महिला नेतृत्व या वॉलंटियर के रूप में अपना प्रारंभिक पंजीकरण दर्ज करें।
            </p>
            <Link
              href="/join"
              className="mt-6 inline-block rounded-xl bg-white px-7 py-3 text-sm font-extrabold text-orange-700 shadow transition hover:bg-orange-50"
            >
              अभी पंजीकरण करें
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
