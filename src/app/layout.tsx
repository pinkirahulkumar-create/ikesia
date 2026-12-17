import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import BackToTopButton from "@/components/BackToTopButton";
import VisitorTracker from "@/components/VisitorTracker";
import BreadcrumbBar from "@/components/BreadcrumbBar";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { SITE_CONFIG } from "@/data/siteData";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: `${SITE_CONFIG.name} — ${SITE_CONFIG.tagline}`,
    template: `%s | ${SITE_CONFIG.name}`,
  },
  description: SITE_CONFIG.description,
  verification: {
    google: [
      "KyZX-uFKg7v4aNZyy6Bzov8TbkXvwQ2-4xWWnpFHmOc",
      "PtIbgYatFdAx5dr1UH_aB_T9PJwBjzkbBKMUMvFNdt0",
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${poppins.variable} h-full antialiased`}>
      <body className={`${poppins.className} min-h-full flex flex-col bg-white text-[#111916]`}>
        <Navbar />
        <BreadcrumbBar />
        <main className="flex-1">{children}</main>
        <Footer />
        <BackToTopButton />
        <VisitorTracker />
      </body>
    </html>
  );
}
