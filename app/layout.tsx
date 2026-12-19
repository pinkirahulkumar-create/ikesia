import type { Metadata } from "next";
import { Noto_Sans_Devanagari } from "next/font/google";
import Link from "next/link";
import Navbar from "./components/Navbar";
import "./globals.css";

const notoDevanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari", "latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "नवयुग भारत अभियान — Reform Politics, Reform India | मिशन 2029",
  description:
    "नवयुग भारत अभियान (मिशन 2029): अपराध-मुक्त राजनीति, शिक्षित व 35 वर्ष से कम उम्र का नेतृत्व, 100% निःशुल्क विश्व-स्तरीय शिक्षा और स्वास्थ्य सेवाएं।",
  keywords: [
    "Reform Politics Reform India",
    "नवयुग भारत अभियान",
    "मिशन 2029",
    "अपराध मुक्त राजनीति",
    "भ्रष्टाचार मुक्त भारत",
    "निःशुल्क शिक्षा",
    "निःशुल्क स्वास्थ्य सेवा",
    "Navyug Bharat Abhiyan",
    "Mission 2029",
  ],
  openGraph: {
    title: "नवयुग भारत अभियान — Reform Politics, Reform India",
    description:
      "अपराध-मुक्त, पारदर्शी और शिक्षित युवा नेतृत्व। 100% निःशुल्क विश्व-स्तरीय शिक्षा एवं स्वास्थ्य।",
    type: "website",
    locale: "hi_IN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="hi">
      <body className={`${notoDevanagari.className} overflow-x-hidden bg-slate-50 text-slate-900 antialiased`}>
        <Navbar />
        <main>{children}</main>
        <footer className="border-t border-slate-800 bg-slate-950 py-10 text-sm text-slate-300">
          <div className="mx-auto max-w-6xl px-4">
            <div className="grid gap-8 md:grid-cols-12">
              <div className="md:col-span-6">
                <div className="text-base font-extrabold text-white">नवयुग भारत अभियान</div>
                <div className="mt-1 text-xs font-semibold tracking-wide text-orange-400">
                  Reform Politics, Reform India • मिशन 2029
                </div>
                <p className="mt-3 max-w-xl text-xs leading-relaxed text-slate-400">
                  अस्वीकरण: नवयुग भारत अभियान वर्तमान में एक स्वतंत्र जन-सुधार एवं युवा जागरूकता अभियान (Pre-Registration Initiative) है। यह अभी भारत निर्वाचन आयोग (ECI) में औपचारिक रूप से पंजीकृत राजनीतिक दल नहीं है।
                </p>
              </div>
              <div className="md:col-span-3">
                <div className="text-xs font-bold uppercase tracking-wider text-slate-400">मुख्य पृष्ठ</div>
                <ul className="mt-3 space-y-2 text-sm">
                  <li>
                    <Link href="/" className="text-slate-300 transition hover:text-white">
                      होम
                    </Link>
                  </li>
                  <li>
                    <Link href="/manifesto" className="text-slate-300 transition hover:text-white">
                      घोषणापत्र व नीतियां
                    </Link>
                  </li>
                  <li>
                    <Link href="/mission-2029" className="text-slate-300 transition hover:text-white">
                      मिशन 2029 रोडमैप
                    </Link>
                  </li>
                  <li>
                    <Link href="/join" className="text-slate-300 transition hover:text-white">
                      अभियान से जुड़ें
                    </Link>
                  </li>
                </ul>
              </div>
              <div className="md:col-span-3">
                <div className="text-xs font-bold uppercase tracking-wider text-slate-400">आधार सिद्धांत</div>
                <ul className="mt-3 space-y-2 text-xs text-slate-400">
                  <li>• अपराध-मुक्त एवं स्वच्छ नेतृत्व</li>
                  <li>• 35 वर्ष से कम आयु के शिक्षित प्रतिनिधि</li>
                  <li>• 100% निःशुल्क शिक्षा व स्वास्थ्य</li>
                  <li>• पूर्ण वित्तीय पारदर्शिता</li>
                </ul>
              </div>
            </div>
            <div className="mt-8 flex flex-col justify-between gap-2 border-t border-slate-800 pt-5 text-xs text-slate-500 sm:flex-row">
              <span>© 2026 नवयुग भारत अभियान। सर्वाधिकार सुरक्षित।</span>
              <span>Pre-Registration Civic Reform Campaign</span>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
