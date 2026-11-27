import "./globals.css";
import { Bricolage_Grotesque, Instrument_Sans } from "next/font/google";
import SmoothScroll from "@/components/SmoothScroll";

const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-display", display: "swap" });
const body = Instrument_Sans({ subsets: ["latin"], variable: "--font-body", display: "swap" });

const description =
  "AFIAP, the Azerbaijan First IT Assistance Platform, connects talented Azerbaijani students with international technology and innovation competitions in robotics, AI, cybersecurity, and computer science.";

export const metadata = {
  metadataBase: new URL("https://afiap.example"),
  title: { default: "AFIAP | Azerbaijan First IT Assistance Platform", template: "%s | AFIAP" },
  description,
  keywords: ["AFIAP", "Azerbaijan", "robotics", "artificial intelligence", "cybersecurity", "international competitions", "student teams"],
  openGraph: { title: "AFIAP | Azerbaijan First IT Assistance Platform", description, type: "website", locale: "en_US", siteName: "AFIAP" },
  twitter: { card: "summary_large_image", title: "AFIAP", description },
  robots: { index: true, follow: true },
};

export const viewport = { themeColor: "#050B1F" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Azerbaijan First IT Assistance Platform",
  alternateName: "AFIAP",
  description,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-white focus:px-5 focus:py-2 focus:text-ink">Skip to content</a>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
