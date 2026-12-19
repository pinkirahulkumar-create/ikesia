import Link from "next/link";

const POLICIES = [
  {
    num: "01",
    title: "नो क्रिमिनल रिकॉर्ड — साफ छवि वाले उम्मीदवार",
    summary:
      "हमारी टीम में किसी भी गंभीर क्रिमिनल केस वाले व्यक्ति के लिए कोई जगह नहीं है। हर उम्मीदवार का पूरा रिकॉर्ड सबके सामने होगा।",
    points: [
      "हर उम्मीदवार का क्रिमिनल, फाइनेंशियल और पढ़ाई का रिकॉर्ड वेबसाइट पर पब्लिक रहेगा।",
      "गंभीर क्रिमिनल केस या सजा वाले व्यक्ति को टिकट या कोई भी पद नहीं मिलेगा।",
      "नियम तोड़ने वाले सदस्य पर तुरंत जांच और निष्कासन की स्वतंत्र टीम होगी।",
    ],
  },
  {
    num: "02",
    title: "35 से कम उम्र के पढ़े-लिखे युवा",
    summary:
      "देश को आगे बढ़ाने के लिए नई सोच और समझदार लोग चाहिए। यह मंच हर फील्ड के पढ़े-लिखे और काबिल युवाओं के लिए खुला है।",
    points: [
      "उम्मीदवारी के लिए उम्र 25 से 34 साल और ग्रेजुएशन या अपने फील्ड की पक्की समझ होनी चाहिए।",
      "चुनाव से पहले हर उम्मीदवार को बजट, कानून और जनता के काम की प्रैक्टिकल ट्रेनिंग दी जाएगी।",
      "चयन सिर्फ योग्यता और काम करने के जज़्बे पर होगा — कोई परिवारवाद या पैसों का खेल नहीं।",
    ],
  },
  {
    num: "03",
    title: "0% भ्रष्टाचार और लाइव फंड ट्रैकर",
    summary:
      "चंदे और सरकारी पैसे के एक-एक रुपये का हिसाब जनता के सामने होना चाहिए।",
    points: [
      "अभियान में आने वाले हर रुपये का लाइव हिसाब वेबसाइट पर दिखेगा।",
      "जीतने के बाद सांसद फंड (MPLADS) का हर खर्च ऑनलाइन पब्लिक डैशबोर्ड पर अपडेट होगा।",
      "शिकायत दर्ज करने के लिए ऑनलाइन पोर्टल और समय-समय पर स्वतंत्र ऑडिट।",
    ],
  },
  {
    num: "04",
    title: "100% फ्री वर्ल्ड-क्लास पढ़ाई",
    summary:
      "शिक्षा कोई बिज़नेस नहीं है। हर बच्चे को एक जैसी, टॉप क्लास और फ्री पढ़ाई मिलनी चाहिए।",
    points: [
      "प्राइवेट स्कूलों को सरकार टेकओवर करके खुद चलाएगी — भारी फीस और डोनेशन पूरी तरह बंद।",
      "स्कूल से कॉलेज तक ट्यूशन फीस, किताबें, लैब और डिजिटल पढ़ाई 100% फ्री।",
      "टीचर्स के लिए अच्छी सैलरी, मॉडर्न ट्रेनिंग और स्किल-बेस्ड पढ़ाई पर फोकस।",
    ],
  },
  {
    num: "05",
    title: "100% फ्री वर्ल्ड-क्लास इलाज",
    summary:
      "इलाज का खर्च किसी परिवार पर बोझ नहीं होना चाहिए। हर बीमारी का इलाज सबके लिए 100% फ्री होगा।",
    points: [
      "प्राइवेट स्कूलों की तरह प्राइवेट अस्पतालों को भी सरकार टेकओवर करके खुद चलाएगी।",
      "टेस्ट, दवाइयां, ऑपरेशन और इमरजेंसी इलाज — सब कुछ 100% फ्री।",
      "हर इलाके में मॉडर्न अस्पताल, स्पेशलिस्ट डॉक्टर और डिजिटल हेल्थ रिकॉर्ड।",
    ],
  },
  {
    num: "06",
    title: "33% महिला शक्ति और रोजगार",
    summary:
      "नई पीढ़ी और महिलाओं की बराबर भागीदारी से ही देश तेजी से आगे बढ़ सकता है।",
    points: [
      "106वें संशोधन (2023) और 2026 के 850-सीट ढांचे के तहत 33% महिला लीडरशिप पक्की करना।",
      "सरकारी नौकरियों की परीक्षाएं साफ, पारदर्शी और पेपर-लीक मुक्त कराना।",
      "युवाओं के लिए स्किल ट्रेनिंग और नए रोजगार के मौके बढ़ाना।",
    ],
  },
  {
    num: "07",
    title: "One Nation, One Tax — सिर्फ एक सिंपल टैक्स",
    summary:
      "अलग-अलग उलझे हुए टैक्स और टैक्स चोरी का झंझट खत्म करके पूरे देश में एक साफ, आसान डिजिटल टैक्स सिस्टम लाना।",
    points: [
      "Income Tax, GST और VAT की जगह सिर्फ एक सिंपल ट्रांजेक्शन टैक्स (सही दर आर्थिक विशेषज्ञों की स्टडी से तय होगी)।",
      "₹5,000 से ज्यादा का कैश लेन-देन बंद, ताकि ब्लैक मनी और भ्रष्टाचार पर सीधा कंट्रोल हो सके।",
      "आम लोगों और छोटे व्यापारियों के लिए रिटर्न फाइलिंग और कंप्लायंस की जटिलता खत्म करना।",
    ],
  },
];

export default function ManifestoPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:py-16">
      <div className="mx-auto max-w-3xl text-center">
        <span className="inline-block rounded-full bg-blue-100 px-3.5 py-1 text-xs font-bold text-blue-900">
          मिशन 2029 • घोषणापत्र
        </span>
        <h1 className="mt-3 text-3xl font-extrabold text-slate-900 md:text-4xl">
          हमारा पूरा प्लान कैसे काम करेगा?
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
          साफ शब्दों में हमारे 7 मुख्य नियम — जिन्हें हम ज़मीन पर उतारने के लिए प्रतिबद्ध हैं।
        </p>
      </div>

      <div className="mt-10 space-y-6">
        {POLICIES.map((policy) => (
          <article
            key={policy.num}
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
          >
            <div className="flex flex-col gap-4 md:flex-row md:items-start">
              <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-slate-900 text-sm font-extrabold text-orange-400">
                {policy.num}
              </div>
              <div className="flex-1">
                <h2 className="text-xl font-extrabold text-slate-900 sm:text-2xl">
                  {policy.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
                  {policy.summary}
                </p>
                <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4 text-sm text-slate-700">
                  {policy.points.map((pt) => (
                    <li key={pt} className="flex gap-2.5">
                      <span className="mt-0.5 font-bold text-emerald-700">✓</span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-12 rounded-2xl bg-slate-900 p-7 text-center text-white sm:p-10">
        <div className="text-xs font-bold uppercase tracking-widest text-orange-400">
          Reform Politics, Reform India
        </div>
        <h2 className="mt-2 text-2xl font-extrabold sm:text-3xl">
          क्या आप इस सोच के साथ हैं?
        </h2>
        <p className="mx-auto mt-2 max-w-xl text-sm text-slate-300">
          अपने इलाके से जुड़ें और नई, साफ राजनीति की शुरुआत में साथ दें।
        </p>
        <Link
          href="/join"
          className="mt-6 inline-block rounded-xl bg-orange-600 px-7 py-3 text-sm font-bold text-white transition hover:bg-orange-700"
        >
          अभी जुड़ें
        </Link>
      </div>
    </div>
  );
}
