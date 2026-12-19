import Link from "next/link";

const MANIFESTO_ITEMS = [
  {
    icon: "🚫",
    title: "1. No Criminal — कोई गुंडा या अपराधी नहीं",
    desc: "गंभीर अपराध या केस वाले किसी भी व्यक्ति को टिकट या पद नहीं मिलेगा। हर उम्मीदवार का पूरा रिकॉर्ड वेबसाइट पर सबके सामने होगा।",
  },
  {
    icon: "🎓",
    title: "2. All Under 35 — हर क्षेत्र के पढ़े-लिखे युवा",
    desc: "हमारी टीम किसी एक पेशे या बैकग्राउंड तक सीमित नहीं है। आप किसी भी क्षेत्र से हों — डॉक्टर्स, इंजीनियर्स, वकील, शिक्षक, वैज्ञानिक, अर्थशास्त्री, किसान, उद्यमी, छात्र, पत्रकार या सोशल वर्कर — अगर आपकी उम्र 35 साल से कम है और आप देश बदलना चाहते हैं, तो यह मंच आपका है।",
  },
  {
    icon: "🔄",
    title: "3. Zero Old Politics — 0% भ्रष्टाचार",
    desc: "मौजूदा राजनीतिक पार्टियों और पुरानी राजनीति से हमारा कोई लेना-देना नहीं है। अभियान का चंदा और जीतने के बाद मिलने वाले हर सरकारी पैसे का हिसाब वेबसाइट पर लाइव दिखेगा।",
  },
  {
    icon: "🏫",
    title: "4. वर्ल्ड-क्लास मुफ्त शिक्षा (सरकारी अधिग्रहण)",
    desc: "बच्चों का भविष्य किसी का बिज़नेस नहीं होगा। प्राइवेट स्कूलों को सरकार अधिग्रहित कर खुद चलाएगी। हर बच्चे को वर्ल्ड-क्लास पढ़ाई, लैब, खेल और स्मार्ट क्लासरूम 100% मुफ्त मिलेंगे — किसी 2–4 लोगों की जेब नहीं भरेगी।",
  },
  {
    icon: "🏥",
    title: "5. वर्ल्ड-क्लास मुफ्त इलाज",
    desc: "इलाज कोई लग्ज़री नहीं, हर नागरिक का हक है। प्राइवेट अस्पतालों की लूट खत्म करके देश भर में वर्ल्ड-क्लास सरकारी अस्पताल बनाए जाएंगे। हर बीमारी का इलाज, जांच, ऑपरेशन और दवाइयां 100% मुफ्त — किसी 2–4 लोगों की जेब नहीं भरेगी।",
  },
  {
    icon: "🇮🇳",
    title: "6. 33% महिला शक्ति व मिशन 2029",
    desc: "850 लोकसभा सीट सीमा (2026 विधेयक) और 33% महिला आरक्षण के तहत युवाओं और महिलाओं की नई टीम पूरे देश की लोकसभा सीटों पर दावेदारी पेश करेगी।",
  },
];

export default function ManifestoPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:py-14">
      <div className="text-center">
        <span className="inline-block rounded-full bg-slate-900 px-3.5 py-1 text-[11px] font-bold text-orange-300 sm:text-xs">
          REFORM POLITICS • REFORM INDIA
        </span>
        <h1 className="mt-3 text-2xl font-extrabold text-slate-900 sm:text-3xl md:text-4xl">
          हमारा घोषणापत्र (Manifesto)
        </h1>
        <p className="mt-2 text-sm text-slate-600 sm:text-base">
          No Criminal • Under 35 • 100% Educated • Zero Old Politics
        </p>
      </div>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {MANIFESTO_ITEMS.map((item) => (
          <article
            key={item.title}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md sm:p-6"
          >
            <div className="text-3xl">{item.icon}</div>
            <h2 className="mt-3 text-base font-extrabold text-blue-900 sm:text-lg">{item.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.desc}</p>
          </article>
        ))}
      </div>

      <div className="mt-10 rounded-2xl bg-blue-900 p-6 text-center text-white sm:p-8">
        <p className="text-xs font-extrabold uppercase tracking-wide text-orange-300">
          किसी 2–4 लोगों की जेब नहीं भरेगी
        </p>
        <h2 className="mt-2 text-xl font-extrabold sm:text-2xl">
          क्या आप सच में देश बदलने के लिए तैयार हैं?
        </h2>
        <p className="mt-2 text-sm text-slate-200">
          अपने राज्य और लोकसभा क्षेत्र से दावेदारी या वॉलंटियर के रूप में जुड़ें।
        </p>
        <Link
          href="/join"
          className="mt-5 inline-block w-full rounded-xl bg-orange-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-orange-700 sm:w-auto"
        >
          अभी जुड़ें
        </Link>
      </div>
    </div>
  );
}
