import Link from "next/link";

const POLICIES = [
  {
    num: "01",
    title: "अपराध-मुक्त एवं स्वच्छ उम्मीदवार चयन",
    summary:
      "संगठन में सार्वजनिक जीवन की शुचिता सर्वोच्च प्राथमिकता है। किसी भी गंभीर आपराधिक मामले या दोषसिद्धि वाले व्यक्ति को उम्मीदवार नहीं बनाया जाएगा।",
    points: [
      "प्रत्येक संभावित उम्मीदवार का आपराधिक, वित्तीय व शैक्षणिक विवरण सार्वजनिक पोर्टल पर उपलब्ध होगा।",
      "गैर-जमानती अथवा 5 वर्ष से अधिक सजा वाले मामलों में आरोपित व्यक्तियों का पूर्ण निषेध।",
      "सार्वजनिक आचरण संहिता के उल्लंघन पर तत्काल सदस्यता समाप्त करने की स्वतंत्र समिति।",
    ],
  },
  {
    num: "02",
    title: "शिक्षित, योग्य एवं युवा नेतृत्व मानदंड",
    summary:
      "नीति-निर्माण के लिए समझ, विशेषज्ञता और संवेदनशीलता आवश्यक है। यह मंच देश के हर वर्ग व क्षेत्र से आने वाले शिक्षित और सक्षम युवाओं के लिए खुला है।",
    points: [
      "लोकसभा उम्मीदवारी हेतु आंतरिक मानदंड: आयु 25 से 34 वर्ष के बीच और स्नातक/समकक्ष शिक्षा अथवा प्रमाणित क्षेत्र विशेषज्ञता।",
      "निर्वाचित व संभावित प्रतिनिधियों को संवैधानिक प्रक्रिया, बजट विश्लेषण और जन-नीतियों का अनिवार्य प्रशिक्षण।",
      "योग्यता आधारित पारदर्शी चयन — परिवारवाद अथवा धनबल से पूर्ण मुक्ति।",
    ],
  },
  {
    num: "03",
    title: "शून्य भ्रष्टाचार एवं ओपन डिजिटल लेज़र",
    summary:
      "सार्वजनिक धन के एक-एक रुपये की जवाबदेही सुनिश्चित करना ही वास्तविक सुशासन है।",
    points: [
      "अभियान में प्राप्त प्रत्येक दान और उसके उपयोग का रियल-टाइम सार्वजनिक डैशबोर्ड।",
      "चुनाव के बाद संसद सदस्य स्थानीय क्षेत्र विकास निधि (MPLADS) की प्रत्येक परियोजना का ऑनलाइन सोशल ऑडिट।",
      "डिजिटल माध्यम से शिकायत निवारण और नियमित स्वतंत्र वित्तीय ऑडिट।",
    ],
  },
  {
    num: "04",
    title: "100% निःशुल्क एवं विश्व-स्तरीय शिक्षा प्रणाली",
    summary:
      "शिक्षा कोई व्यवसाय नहीं, बल्कि प्रत्येक बच्चे का समान अधिकार है। हमारा लक्ष्य निजी मुनाफाखोरी से मुक्त, समान गुणवत्ता वाली शिक्षा व्यवस्था स्थापित करना है।",
    points: [
      "निजी विद्यालयों का चरणबद्ध सरकारी अधिग्रहण एवं सार्वजनिक प्रबंधन में एकीकरण।",
      "प्राथमिक से उच्च शिक्षा तक शिक्षण शुल्क, पुस्तकें, प्रयोगशालाएं और डिजिटल संसाधन पूर्णतः निःशुल्क।",
      "शिक्षकों के लिए सम्मानजनक वेतन, आधुनिक प्रशिक्षण और कौशल-आधारित पाठ्यक्रम।",
    ],
  },
  {
    num: "05",
    title: "100% निःशुल्क सार्वजनिक स्वास्थ्य सेवा",
    summary:
      "उत्तम उपचार किसी परिवार की आर्थिक स्थिति पर निर्भर नहीं होना चाहिए। हर नागरिक को उच्च-स्तरीय चिकित्सा सुविधा निःशुल्क मिलनी चाहिए।",
    points: [
      "निजी चिकित्सा व्यवस्था के स्थान पर सुदृढ़ एवं आधुनिक सार्वजनिक अस्पतालों का विस्तार।",
      "प्रत्येक नागरिक के लिए जांच, आवश्यक दवाइयां, शल्य-चिकित्सा और आपातकालीन सेवाएं 100% निःशुल्क।",
      "हर लोकसभा क्षेत्र में प्राथमिक स्वास्थ्य केंद्र, विशेषज्ञ चिकित्सक और डिजिटल स्वास्थ्य रिकॉर्ड।",
    ],
  },
  {
    num: "06",
    title: "युवा सशक्तिकरण एवं 33% महिला प्रतिनिधित्व",
    summary:
      "बढ़ती आबादी और बदलते भारत की चुनौतियों का समाधान नई पीढ़ी और महिलाओं की समान भागीदारी से ही संभव है।",
    points: [
      "106वें संविधान संशोधन (2023) और 2026 के 850-सीट ढांचे के अनुरूप 33% महिला नेतृत्व सुनिश्चित करना।",
      "भर्ती परीक्षाओं में पूर्ण पारदर्शिता और कौशल-आधारित रोजगार अवसरों का विस्तार।",
      "स्वयंसेवी और नीति-निर्माण समितियों में युवाओं का सक्रिय प्रतिनिधित्व।",
    ],
  },
];

export default function ManifestoPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:py-16">
      <div className="mx-auto max-w-3xl text-center">
        <span className="inline-block rounded-full bg-blue-100 px-3.5 py-1 text-xs font-bold text-blue-900">
          नीतिगत रूपरेखा • मिशन 2029
        </span>
        <h1 className="mt-3 text-3xl font-extrabold text-slate-900 md:text-4xl">
          विस्तृत घोषणापत्र एवं क्रियान्वयन मॉडल
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
          केवल वादे नहीं, बल्कि स्वच्छ नेतृत्व, शिक्षा, स्वास्थ्य और पारदर्शिता को धरातल पर लागू करने की स्पष्ट नीतिगत कार्ययोजना।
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
          क्या आप इन सिद्धांतों से सहमत हैं?
        </h2>
        <p className="mx-auto mt-2 max-w-xl text-sm text-slate-300">
          स्वच्छ छवि वाले योग्य युवा और महिलाएं अपने क्षेत्र से प्रारंभिक पंजीकरण कर इस पहल को आगे बढ़ा सकते हैं।
        </p>
        <Link
          href="/join"
          className="mt-6 inline-block rounded-xl bg-orange-600 px-7 py-3 text-sm font-bold text-white transition hover:bg-orange-700"
        >
          अभियान से जुड़ें
        </Link>
      </div>
    </div>
  );
}
