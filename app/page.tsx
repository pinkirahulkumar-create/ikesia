import Link from "next/link";

const MANIFESTO_PREVIEW = [
  {
    icon: "🚫",
    title: "1. No Criminal — कोई गुंडा नहीं",
    desc: "गंभीर अपराध या केस वाले किसी भी व्यक्ति को टिकट या पद नहीं मिलेगा। हर उम्मीदवार का पूरा रिकॉर्ड वेबसाइट पर सबके सामने होगा।",
  },
  {
    icon: "🎓",
    title: "2. All Under 35 व हर क्षेत्र के पढ़े-लिखे युवा",
    desc: "किसी एक पेशे तक सीमित नहीं — डॉक्टर्स, इंजीनियर्स, वकील, शिक्षक, वैज्ञानिक, अर्थशास्त्री, किसान, उद्यमी, छात्र, पत्रकार और हर वह पढ़ा-लिखा युवा जिसकी उम्र 35 से कम है।",
  },
  {
    icon: "🔍",
    title: "3. 0% भ्रष्टाचार, Zero Old Politics",
    desc: "मौजूदा राजनीतिक पार्टियों और पुरानी राजनीति से हमारा कोई लेना-देना नहीं। चंदे और हर सरकारी पैसे का हिसाब वेबसाइट पर लाइव दिखेगा।",
  },
  {
    icon: "🏫",
    title: "4. वर्ल्ड-क्लास मुफ्त शिक्षा",
    desc: "बच्चों का भविष्य किसी का बिज़नेस नहीं होगा। प्राइवेट स्कूलों का सरकारी अधिग्रहण करके हर बच्चे को वर्ल्ड-क्लास पढ़ाई 100% मुफ्त मिलेगी — किसी 2-4 लोगों की जेब नहीं भरेगी।",
  },
  {
    icon: "🏥",
    title: "5. वर्ल्ड-क्लास मुफ्त इलाज",
    desc: "इलाज कोई लग्ज़री नहीं, हर नागरिक का हक है। प्राइवेट अस्पतालों की लूट खत्म कर हर बीमारी का वर्ल्ड-क्लास इलाज, जांच व दवाइयां 100% मुफ्त मिलेंगी।",
  },
  {
    icon: "🇮🇳",
    title: "6. 33% महिला शक्ति व मिशन 2029",
    desc: "850 लोकसभा सीट सीमा (2026 विधेयक) और 33% महिला आरक्षण के तहत युवाओं और महिलाओं की नई टीम पूरे देश में बदलाव लाएगी।",
  },
];

const ROADMAP_STEPS = [
  {
    step: "कदम 1",
    title: "देश बदलने वाले युवाओं की टीम",
    desc: "हर लोकसभा क्षेत्र से 25 से 35 साल के पढ़े-लिखे, साफ छवि वाले युवाओं को हर क्षेत्र से जोड़ना।",
  },
  {
    step: "कदम 2",
    title: "33% महिला नेतृत्व का गठन",
    desc: "हर राज्य में महिला नेतृत्व विंग बनाकर महिलाओं को बराबर की भागीदारी देना।",
  },
  {
    step: "कदम 3",
    title: "ECI रजिस्ट्रेशन व पब्लिक हलफनामा",
    desc: "टीम तैयार होने पर चुनाव आयोग (ECI) में औपचारिक रजिस्ट्रेशन और सभी उम्मीदवारों का रिकॉर्ड सार्वजनिक करना।",
  },
  {
    step: "कदम 4",
    title: "मिशन 2029 लोकसभा दावेदारी",
    desc: "2026 के 850-सीट ढांचे और 33% महिला आरक्षण के तहत पुरानी राजनीति के विकल्प के रूप में चुनाव लड़ना।",
  },
];

const ROLES = [
  {
    title: "अंडर-35 लोकसभा उम्मीदवार",
    desc: "25 से 35 साल के पढ़े-लिखे युवा (किसी भी क्षेत्र से) जो सच में देश बदलना चाहते हैं।",
  },
  {
    title: "महिला नेतृत्व विंग",
    desc: "33% महिला आरक्षण के तहत राजनीति में बदलाव लाने वाली महिलाएं।",
  },
  {
    title: "जमीनी वॉलंटियर",
    desc: "अपने गांव, शहर और वार्ड में लोगों को अभियान से जोड़ने वाले साथी।",
  },
  {
    title: "डिजिटल एवं मीडिया टीम",
    desc: "सोशल मीडिया, कंटेंट और पारदर्शिता डैशबोर्ड संभालने वाले युवा।",
  },
];

export default function HomePage() {
  return (
    <>
      {/* 1. Hero Section */}
      <section className="border-b border-slate-200 bg-gradient-to-br from-orange-50 via-white to-emerald-50 py-10 sm:py-14 md:py-16">
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-7">
            <span className="inline-block rounded-full bg-slate-900 px-3.5 py-1 text-[11px] font-extrabold tracking-wide text-orange-300 sm:text-xs">
              REFORM POLITICS • REFORM INDIA
            </span>
            <h1 className="mt-4 text-[1.85rem] font-extrabold leading-[1.2] text-slate-900 sm:text-4xl md:text-5xl">
              No Criminal. <span className="text-orange-600">Under 35.</span>{" "}
              सिर्फ देश बदलने वाले लोग।
            </h1>
            <p className="mt-3 text-sm font-bold text-blue-900 sm:text-base">
              राजनीति बदलो, भारत बदलो — Zero Old Politics.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base md:text-lg">
              मौजूदा राजनीतिक पार्टियों और पुरानी राजनीति से हमारा कोई लेना-देना नहीं है। हम ऐसी टीम बना रहे हैं जहाँ हर उम्मीदवार <strong>35 साल से कम</strong> उम्र का, <strong>पढ़ा-लिखा</strong> (किसी भी क्षेत्र से — डॉक्टर्स, इंजीनियर्स, वकील, शिक्षक, वैज्ञानिक, किसान, उद्यमी, छात्र व समाजसेवी) और <strong>100% साफ छवि</strong> वाला होगा।
            </p>

            <div className="mt-5 flex flex-wrap gap-2 text-[11px] font-bold sm:text-xs">
              <span className="rounded-md bg-red-100 px-2.5 py-1 text-red-700">🚫 NO CRIMINAL</span>
              <span className="rounded-md bg-orange-100 px-2.5 py-1 text-orange-800">⚡ ALL UNDER 35</span>
              <span className="rounded-md bg-blue-100 px-2.5 py-1 text-blue-900">🎓 हर क्षेत्र के पढ़े-लिखे युवा</span>
              <span className="rounded-md bg-emerald-100 px-2.5 py-1 text-emerald-800">🔄 ZERO OLD POLITICS</span>
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link
                href="/join"
                className="w-full rounded-xl bg-orange-600 px-6 py-3 text-center text-sm font-bold text-white shadow-sm transition hover:bg-orange-700 sm:w-auto"
              >
                अभियान से जुड़ें
              </Link>
              <Link
                href="/manifesto"
                className="w-full rounded-xl border-2 border-blue-900 px-6 py-3 text-center text-sm font-bold text-blue-900 transition hover:bg-blue-900 hover:text-white sm:w-auto"
              >
                घोषणापत्र पढ़ें
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-4 md:col-span-5">
            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
              <div className="text-2xl font-extrabold text-slate-900 sm:text-3xl">850</div>
              <div className="mt-1 text-xs font-bold text-slate-800 sm:text-sm">लोकसभा सीट सीमा</div>
              <div className="mt-1 text-[11px] leading-snug text-slate-500 sm:text-xs">संविधान (132वां संशोधन) विधेयक, 2026</div>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
              <div className="text-2xl font-extrabold text-slate-900 sm:text-3xl">33%</div>
              <div className="mt-1 text-xs font-bold text-slate-800 sm:text-sm">महिला आरक्षण</div>
              <div className="mt-1 text-[11px] leading-snug text-slate-500 sm:text-xs">106वां संविधान संशोधन, 2023</div>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
              <div className="text-2xl font-extrabold text-slate-900 sm:text-3xl">&lt; 35</div>
              <div className="mt-1 text-xs font-bold text-slate-800 sm:text-sm">सभी उम्मीदवार 35 से नीचे</div>
              <div className="mt-1 text-[11px] leading-snug text-slate-500 sm:text-xs">अनुच्छेद 84(b) के तहत 25–35 पात्रता</div>
            </div>
            <div className="rounded-2xl bg-blue-900 p-4 text-white shadow-sm sm:p-5">
              <div className="text-2xl font-extrabold sm:text-3xl">0%</div>
              <div className="mt-1 text-xs font-bold sm:text-sm">भ्रष्टाचार व अपराध</div>
              <div className="mt-1 text-[11px] leading-snug text-slate-300 sm:text-xs">No Criminal Guarantee</div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Core Ideology (3 Pillars) */}
      <section className="py-12 sm:py-14">
        <div className="mx-auto max-w-6xl px-4">
          <div className="text-center">
            <h2 className="text-2xl font-extrabold text-slate-900 md:text-3xl">
              नवयुग भारत अभियान ही क्यों?
            </h2>
            <p className="mt-2 text-sm text-slate-600">पुरानी राजनीति से हटकर हमारी 3 सबसे बड़ी ताक़त</p>
          </div>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <div className="text-xs font-extrabold text-orange-600 sm:text-sm">01 • ZERO OLD POLITICS</div>
              <h3 className="mt-2 text-lg font-bold text-slate-900">पुरानी पार्टियों से कोई नाता नहीं</h3>
              <p className="mt-2 text-sm text-slate-600">
                कुर्सी के खिलाड़ी नहीं, असल में देश बदलने वाले लोग। न बाहुबल चलेगा, न परिवारवाद — हर फैसला जनता के सामने होगा।
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <div className="text-xs font-extrabold text-blue-900 sm:text-sm">02 • WORLD-CLASS FREE SERVICES</div>
              <h3 className="mt-2 text-lg font-bold text-slate-900">किसी 2–4 लोगों की जेब नहीं भरेगी</h3>
              <p className="mt-2 text-sm text-slate-600">
                देश का पैसा सीधे जनता की <strong>वर्ल्ड-क्लास मुफ्त पढ़ाई और मुफ्त इलाज</strong> पर लगेगा — आम आदमी की जेब खाली नहीं होगी।
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <div className="text-xs font-extrabold text-emerald-700 sm:text-sm">03 • ALL FIELDS, UNDER 35</div>
              <h3 className="mt-2 text-lg font-bold text-slate-900">हर क्षेत्र के पढ़े-लिखे युवा</h3>
              <p className="mt-2 text-sm text-slate-600">
                हमारी टीम किसी एक पेशे तक सीमित नहीं है। हर क्षेत्र के 35 से कम उम्र के पढ़े-लिखे और ईमानदार युवाओं का खुला मंच।
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. ADR Fact Box */}
      <section className="pb-12">
        <div className="mx-auto max-w-6xl px-4">
          <div className="rounded-2xl border-l-4 border-blue-900 bg-white p-5 shadow-sm sm:p-6 md:p-8">
            <div className="text-xs font-bold uppercase text-blue-900">तथ्य और संदर्भ (ADR 2024 रिपोर्ट)</div>
            <h2 className="mt-1 text-xl font-extrabold text-slate-900 sm:text-2xl">बदलाव क्यों ज़रूरी है?</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
              <strong>एसोसिएशन फॉर डेमोक्रेटिक रिफॉर्म्स (ADR)</strong> और नेशनल इलेक्शन वॉच की 2024 लोकसभा रिपोर्ट के अनुसार, चुने गए 543 सांसदों में से लगभग{" "}
              <strong>46% (251 सांसदों)</strong> ने अपने खिलाफ आपराधिक मामले घोषित किए थे, और{" "}
              <strong>31% (170 सांसदों)</strong> पर गंभीर आपराधिक मामले दर्ज थे।
            </p>
          </div>
        </div>
      </section>

      {/* 4. Comparison Section */}
      <section className="bg-slate-100 py-12 sm:py-14">
        <div className="mx-auto max-w-6xl px-4">
          <div className="text-center">
            <h2 className="text-2xl font-extrabold text-slate-900 md:text-3xl">अभी का सिस्टम बनाम हमारा प्लान</h2>
            <p className="mt-2 text-sm font-semibold text-slate-700">
              सिस्टम से मुनाफाखोरी खत्म: न किसी 2–4 लोगों की जेब भरेगी, न आम आदमी की जेब खाली होगी।
            </p>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
              <span className="inline-block rounded-md bg-red-100 px-3 py-1 text-xs font-extrabold text-red-700">
                अभी का सिस्टम
              </span>
              <ul className="mt-4 space-y-3 text-sm font-medium text-slate-700">
                <li>✖ प्राइवेट स्कूलों की भारी फीस और डोनेशन से आम परिवार परेशान</li>
                <li>✖ प्राइवेट अस्पतालों में इलाज के नाम पर लाखों की लूट</li>
                <li>✖ लगभग 46% सांसदों पर आपराधिक मामले (ADR 2024)</li>
                <li>✖ पुरानी राजनीति और चंद लोगों के फायदे वाली व्यवस्था</li>
              </ul>
            </div>

            <div className="rounded-2xl border-2 border-emerald-600 bg-white p-5 shadow-sm sm:p-6">
              <span className="inline-block rounded-md bg-emerald-100 px-3 py-1 text-xs font-extrabold text-emerald-700">
                नवयुग भारत प्लान
              </span>
              <ul className="mt-4 space-y-3 text-sm font-medium text-slate-800">
                <li>✔ प्राइवेट स्कूलों का सरकारी अधिग्रहण — हर बच्चे को वर्ल्ड-क्लास पढ़ाई 100% मुफ्त</li>
                <li>✔ प्राइवेट अस्पताल की लूट खत्म — वर्ल्ड-क्लास सरकारी अस्पताल व 100% मुफ्त इलाज</li>
                <li>✔ No Criminal — सभी उम्मीदवार 35 से नीचे और पढ़े-लिखे</li>
                <li>✔ किसी 2–4 लोगों की जेब नहीं भरेगी — हर रुपये का हिसाब लाइव दिखेगा</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Manifesto Highlights */}
      <section className="py-12 sm:py-14">
        <div className="mx-auto max-w-6xl px-4">
          <div className="flex flex-col items-start justify-between gap-3 md:flex-row md:items-end">
            <div>
              <h2 className="text-2xl font-extrabold text-slate-900 md:text-3xl">हमारी 6 मुख्य गारंटियां</h2>
              <p className="mt-1 text-sm text-slate-600">सरल हिंदी में हमारा पूरा घोषणापत्र</p>
            </div>
            <Link href="/manifesto" className="text-sm font-bold text-orange-600 hover:underline">
              पूरा घोषणापत्र देखें →
            </Link>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {MANIFESTO_PREVIEW.map((item) => (
              <article key={item.title} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
                <div className="text-3xl">{item.icon}</div>
                <h3 className="mt-3 text-base font-extrabold text-blue-900 sm:text-lg">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Mission 2029 Roadmap */}
      <section className="bg-blue-900 py-12 text-white sm:py-14">
        <div className="mx-auto max-w-6xl px-4">
          <div className="text-center">
            <h2 className="text-2xl font-extrabold md:text-3xl">मिशन 2029 कैसे काम करेगा?</h2>
            <p className="mt-2 text-sm text-slate-200">2026 से 2029 तक का 4-कदम रोडमैप</p>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {ROADMAP_STEPS.map((s) => (
              <div key={s.step} className="rounded-2xl bg-white/10 p-5">
                <div className="text-xs font-bold text-orange-300">{s.step}</div>
                <h3 className="mt-1 text-base font-extrabold">{s.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-200">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Who Can Join */}
      <section className="py-12 sm:py-14">
        <div className="mx-auto max-w-6xl px-4">
          <div className="text-center">
            <h2 className="text-2xl font-extrabold text-slate-900 md:text-3xl">आप कैसे जुड़ सकते हैं?</h2>
            <p className="mt-2 text-sm text-slate-600">
              अगर सच में देश बदलना चाहते हैं, तो अपनी भूमिका चुनें
            </p>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {ROLES.map((r) => (
              <div key={r.title} className="rounded-2xl border border-slate-200 bg-white p-5">
                <h3 className="text-base font-extrabold text-slate-900">{r.title}</h3>
                <p className="mt-2 text-sm text-slate-600">{r.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Transparency & 9. CTA */}
      <section className="bg-slate-100 py-12 sm:py-14">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 md:grid-cols-2 md:gap-8">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7">
            <span className="text-xs font-bold text-emerald-700">0% भ्रष्टाचार मॉडल</span>
            <h2 className="mt-1 text-2xl font-extrabold text-slate-900">हर रुपये का खुला हिसाब</h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              अभियान में आने वाला हर चंदा और चुनाव जीतने के बाद मिलने वाले सरकारी फंड (MPLADS) का पूरा ब्यौरा वेबसाइट पर आम जनता के लिए खुला रहेगा। कोई गुप्त लेन-देन नहीं होगा।
            </p>
            <Link
              href="/mission-2029"
              className="mt-5 inline-block text-sm font-bold text-blue-900 hover:underline"
            >
              अपने राज्य की स्थिति देखें →
            </Link>
          </div>

          <div className="rounded-2xl bg-gradient-to-br from-orange-600 to-orange-700 p-6 text-white sm:p-7">
            <div className="text-xs font-extrabold uppercase tracking-wide text-orange-100">
              Reform Politics, Reform India
            </div>
            <h2 className="mt-1 text-2xl font-extrabold">2029 के लिए अपनी दावेदारी पेश करें</h2>
            <p className="mt-3 text-sm text-orange-50">
              अगर आपकी उम्र 18+ है (उम्मीदवारी के लिए 25–35 वर्ष) और आप साफ राजनीति चाहते हैं, तो आज ही अपना पंजीकरण करें।
            </p>
            <div className="mt-6">
              <Link
                href="/join"
                className="inline-block w-full rounded-xl bg-white px-6 py-3 text-center text-sm font-extrabold text-orange-700 transition hover:bg-orange-50 sm:w-auto"
              >
                अभी जुड़ें / दावेदारी करें
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
