import type { Metadata } from "next";
import { Noto_Sans_Devanagari } from "next/font/google";
import Navbar from "./components/Navbar";
import "./globals.css";

const notoDevanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari", "latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "नवयुग भारत अभियान — Reform Politics, Reform India | मिशन 2029",
  description:
    "Reform Politics, Reform India — No Criminal, All Under 35, 100% Educated (हर क्षेत्र के युवा), Zero Old Politics. वर्ल्ड-क्लास मुफ्त शिक्षा और इलाज, किसी 2-4 लोगों की जेब नहीं भरेगी।",
  keywords: [
    "Reform Politics Reform India",
    "नवयुग भारत अभियान",
    "मिशन 2029",
    "No Criminal",
    "Under 35",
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
      <body className={`${notoDevanagari.className} overflow-x-hidden bg-slate-50 text-slate-900 antialiased`}>
        <Navbar />
        <main>{children}</main>
        <footer className="bg-slate-900 py-8 text-sm text-slate-300">
          <div className="mx-auto flex max-w-6xl flex-col justify-between gap-4 px-4 md:flex-row md:items-start">
            <div>
              <strong className="text-white">नवयुग भारत अभियान — Reform Politics, Reform India</strong>
              <p className="mt-1 max-w-2xl text-xs leading-relaxed text-slate-400">
                अस्वीकरण (Disclaimer): नवयुग भारत अभियान वर्तमान में एक जन-सुधार एवं युवा जागरूकता अभियान (Pre-Registration Campaign) है। मौजूदा राजनीतिक पार्टियों से हमारा कोई लेना-देना नहीं है। यह अभी भारत निर्वाचन आयोग (ECI) में औपचारिक रूप से पंजीकृत राजनीतिक दल नहीं है।
              </p>
            </div>
            <div className="text-xs text-slate-400">© 2026 नवयुग भारत अभियान</div>
          </div>
        </footer>
      </body>
    </html>
  );
}
