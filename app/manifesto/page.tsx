import Link from "next/link";

const MANIFESTO_ITEMS = [
  {
    icon: "⚖️",
    title: "1. कोई गुंडा या अपराधी नहीं",
    desc: "गंभीर अपराध या केस वाले किसी भी व्यक्ति को टिकट या पद नहीं मिलेगा। हर उम्मीदवार का पूरा रिकॉर्ड वेबसाइट पर सबके सामने होगा।",
  },
  {
    icon: "🎓",
    title: "2. 100% पढ़ा-लिखा नेतृत्व",
    desc: "सभी उम्मीदवार पढ़े-लिखे (ग्रेजुएट या अपने काम के जानकार) होंगे, ताकि वे जनता की समस्याएं और सरकारी बजट सही से समझ सकें।",
  },
  {
    icon: "🔍",
    title: "3. 0% भ्रष्टाचार, पूरा हिसाब",
    desc: "भ्रष्टाचार पर बिल्कुल सख्ती होगी। अभियान का चंदा और जीतने के बाद मिलने वाले हर सरकारी पैसे का हिसाब वेबसाइट पर लाइव दिखेगा।",
  },
  {
    icon: "🏫",
    title: "4. 100% मुफ्त पढ़ाई (सरकारी अधिग्रहण)",
    desc: "प्राइवेट स्कूलों को सरकार अधिग्रहित कर खुद चलाएगी। देश के हर बच्चे को बिना किसी फीस के अच्छी पढ़ाई, किताबें और डिजिटल सुविधाएं मुफ्त मिलेंगी।",
  },
  {
    icon: "🏥",
    title: "5. 100% मुफ्त और सरकारी इलाज",
    desc: "प्राइवेट अस्पतालों का सिस्टम खत्म होगा। हर नागरिक को हर बीमारी का 100% मुफ्त इलाज, जांच और दवाइयां सरकारी अस्पतालों में मिलेंगी।",
  },
  {
    icon: "🇮🇳",
    title: "6. अंडर-35 युवा और 33% महिला शक्ति",
    desc: "25 से 35 साल के युवाओं और 33% महिला आरक्षण के तहत महिलाओं को पूरे देश की लोकसभा सीटों पर आगे लाया जाएगा।",
  },
];

export default function ManifestoPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-14">
      <div className="text-center">
        <span className="inline-block rounded-full bg-orange-100 px-3 py-1 text-xs font-bold text-orange-700">
          मिशन 2029 • घोषणापत्र
        </span>
        <h1 className="mt-3 text-3xl font-extrabold text-slate-900 md:text-4xl">
          हमारा घोषणापत्र (Manifesto)
        </h1>
        <p className="mt-2 text-slate-600">नवयुग भारत अभियान के 6 मुख्य वादे — बिल्कुल सरल भाषा में</p>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {MANIFESTO_ITEMS.map((item) => (
          <article
            key={item.title}
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
          >
            <div className="text-3xl">{item.icon}</div>
            <h2 className="mt-3 text-lg font-extrabold text-blue-900">{item.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.desc}</p>
          </article>
        ))}
      </div>

      <div className="mt-12 rounded-2xl bg-blue-900 p-8 text-center text-white">
        <h2 className="text-2xl font-extrabold">क्या आप इस बदलाव का हिस्सा बनना चाहते हैं?</h2>
        <p className="mt-2 text-sm text-slate-200">
          अपने राज्य और लोकसभा क्षेत्र से दावेदारी या वॉलंटियर के रूप में जुड़ें।
        </p>
        <Link
          href="/join"
          className="mt-5 inline-block rounded-xl bg-orange-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-orange-700"
        >
          अभी जुड़ें
        </Link>
      </div>
    </div>
  );
}
