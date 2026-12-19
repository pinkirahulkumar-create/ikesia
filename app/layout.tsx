import type { Metadata } from "next";
import { Noto_Sans_Devanagari } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const notoDevanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari", "latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "नवयुग भारत अभियान — मिशन 2029 | स्वच्छ राजनीति, मुफ्त शिक्षा और इलाज",
  description:
    "नवयुग भारत अभियान (मिशन 2029): 0% भ्रष्टाचार, 100% पढ़ा-लिखा नेतृत्व, कोई अपराधी नहीं, 100% मुफ्त पढ़ाई और इलाज। अंडर-35 युवा व 33% महिला शक्ति।",
  keywords: [
    "नवयुग भारत अभियान",
    "मिशन 2029",
    "भ्रष्टाचार मुक्त भारत",
    "अपराध मुक्त राजनीति",
    "मुफ्त शिक्षा",
    "मुफ्त इलाज",
    "Navyug Bharat Abhiyan",
    "Mission 2029",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="hi">
      <body className={`${notoDevanagari.className} bg-slate-50 text-slate-900 antialiased`}>
        <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
            <Link href="/" className="flex items-center gap-2.5">
              <svg viewBox="0 0 40 40" className="h-9 w-9 shrink-0" aria-hidden="true">
                <circle cx="20" cy="20" r="19" fill="#0f172a" stroke="#ea580c" strokeWidth="2" />
                <path
                  d="M12 27 L20 11 L28 27 Z"
                  fill="none"
                  stroke="#ffffff"
                  strokeWidth="2.4"
                  strokeLinejoin="round"
                />
                <circle cx="20" cy="21" r="2.5" fill="#16a34a" />
              </svg>
              <div className="leading-tight">
                <div className="text-base font-extrabold text-slate-900">नवयुग भारत अभियान</div>
                <div className="text-xs font-bold text-orange-600">मिशन 2029</div>
              </div>
            </Link>

            <nav className="hidden items-center gap-6 text-sm font-semibold text-slate-600 md:flex">
              <Link href="/" className="hover:text-orange-600">
                होम
              </Link>
              <Link href="/manifesto" className="hover:text-orange-600">
                घोषणापत्र
              </Link>
              <Link href="/mission-2029" className="hover:text-orange-600">
                मिशन 2029
              </Link>
              <Link
                href="/join"
                className="rounded-lg bg-orange-600 px-4 py-2 text-white transition hover:bg-orange-700"
              >
                जुड़ें / दावेदारी
              </Link>
            </nav>

            <Link
              href="/join"
              className="rounded-lg bg-orange-600 px-3 py-1.5 text-xs font-bold text-white md:hidden"
            >
              जुड़ें
            </Link>
          </div>
        </header>

        <main>{children}</main>

        <footer className="bg-slate-900 py-8 text-sm text-slate-300">
          <div className="mx-auto flex max-w-6xl flex-col justify-between gap-4 px-4 md:flex-row md:items-start">
            <div>
              <strong className="text-white">नवयुग भारत अभियान — मिशन 2029</strong>
              <p className="mt-1 max-w-2xl text-xs text-slate-400">
                अस्वीकरण (Disclaimer): नवयुग भारत अभियान वर्तमान में एक जन-सुधार एवं युवा जागरूकता अभियान (Pre-Registration Campaign) है। यह अभी भारत निर्वाचन आयोग (ECI) में औपचारिक रूप से पंजीकृत राजनीतिक दल नहीं है।
              </p>
            </div>
            <div className="text-xs text-slate-400">© 2026 नवयुग भारत अभियान</div>
          </div>
        </footer>
      </body>
    </html>
  );
}
