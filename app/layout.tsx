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
    "नवयुग भारत अभियान (मिशन 2029): साफ राजनीति, नो क्रिमिनल रिकॉर्ड, 35 से कम उम्र के पढ़े-लिखे युवा, One Nation One Tax, और 100% फ्री वर्ल्ड-क्लास पढ़ाई व इलाज।",
  keywords: [
    "Reform Politics Reform India",
    "नवयुग भारत अभियान",
    "मिशन 2029",
    "One Nation One Tax",
    "क्लीन पॉलिटिक्स",
    "फ्री एजुकेशन",
    "फ्री हेल्थकेयर",
    "Navyug Bharat Abhiyan",
    "Mission 2029",
  ],
  openGraph: {
    title: "नवयुग भारत अभियान — Reform Politics, Reform India",
    description:
      "नो क्रिमिनल रिकॉर्ड, 35 से कम उम्र के पढ़े-लिखे युवा और 100% फ्री वर्ल्ड-क्लास पढ़ाई व इलाज।",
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
      <body className={`${notoDevanagari.className} overflow-x-hidden bg-[#faf9f5] text-slate-900 antialiased`}>
        <Navbar />
        <main>{children}</main>
        <footer className="border-t border-slate-800 bg-[#0b1120] py-12 text-sm text-slate-300">
          <div className="mx-auto max-w-6xl px-4">
            <div className="grid gap-8 md:grid-cols-12">
              <div className="md:col-span-6">
                <div className="flex items-center gap-2.5">
                  <svg viewBox="0 0 40 40" className="h-7 w-7 shrink-0" aria-hidden="true">
                    <rect x="1" y="1" width="38" height="38" rx="10" fill="#1e293b" />
                    <path
                      d="M11 27 L20 11 L29 27"
                      fill="none"
                      stroke="#ffffff"
                      strokeWidth="2.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <circle cx="20" cy="24.5" r="3" fill="#2dd4bf" />
                  </svg>
                  <span className="text-base font-extrabold text-white">नवयुग भारत अभियान</span>
                </div>
                <div className="mt-2 text-xs font-bold tracking-wider text-teal-400 uppercase">
                  Reform Politics, Reform India • मिशन 2029
                </div>
                <p className="mt-3 max-w-xl text-xs leading-relaxed text-slate-400">
                  नोट: नवयुग भारत अभियान अभी युवाओं का एक स्वतंत्र बदलाव अभियान (Pre-Registration Campaign) है। यह अभी चुनाव आयोग (ECI) में औपचारिक रूप से रजिस्टर्ड राजनीतिक पार्टी नहीं है।
                </p>
              </div>
              <div className="md:col-span-3">
                <div className="text-xs font-bold uppercase tracking-wider text-slate-500">पेज लिंक</div>
                <ul className="mt-3 space-y-2.5 text-sm">
                  <li>
                    <Link href="/" className="text-slate-300 transition hover:text-teal-300">
                      होम
                    </Link>
                  </li>
                  <li>
                    <Link href="/manifesto" className="text-slate-300 transition hover:text-teal-300">
                      घोषणापत्र
                    </Link>
                  </li>
                  <li>
                    <Link href="/mission-2029" className="text-slate-300 transition hover:text-teal-300">
                      मिशन 2029
                    </Link>
                  </li>
                  <li>
                    <Link href="/join" className="text-slate-300 transition hover:text-teal-300">
                      अभी जुड़ें
                    </Link>
                  </li>
                </ul>
              </div>
              <div className="md:col-span-3">
                <div className="text-xs font-bold uppercase tracking-wider text-slate-500">हमारे नियम</div>
                <ul className="mt-3 space-y-2 text-xs text-slate-400">
                  <li>• नो क्रिमिनल रिकॉर्ड, साफ छवि</li>
                  <li>• 35 से कम उम्र के पढ़े-लिखे युवा</li>
                  <li>• 100% फ्री वर्ल्ड-क्लास पढ़ाई व इलाज</li>
                  <li>• One Nation, One Tax</li>
                </ul>
              </div>
            </div>
            <div className="mt-10 flex flex-col justify-between gap-2 border-t border-slate-800/80 pt-5 text-xs text-slate-500 sm:flex-row">
              <span>© 2026 नवयुग भारत अभियान।</span>
              <span>Independent Civic Reform Initiative</span>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
