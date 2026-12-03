import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Navbar from "@/components/site/Navbar";
import Footer from "@/components/site/Footer";
import PageTransition from "@/components/site/PageTransition";
import SmoothScroll from "@/components/motion/SmoothScroll";
import RevealObserver from "@/components/motion/RevealObserver";
import { site } from "@/content/site";
import { restaurantSchema } from "@/lib/schema";

// Self-hosted subsets (see scripts/subset-fonts.py): one small file per face, ₹ included.
// Rasa (Rosetta) is one serif drawn for Gujarati and Latin together, so both scripts share a voice.
// The Latin faces are preloaded; Rasa's Gujarati half loads when Gujarati text is laid out.
const rasa = localFont({ src: "./fonts/rasa.woff2", weight: "400 600", variable: "--font-rasa", adjustFontFallback: "Times New Roman" });
const rasaGu = localFont({ src: "./fonts/rasa-gu.woff2", weight: "400 600", variable: "--font-rasa-gu", adjustFontFallback: false, preload: false });
const inter = localFont({ src: "./fonts/inter.woff2", weight: "400 600", variable: "--font-inter" });

const description =
  "Unlimited Gujarati thali in Vadodara — ₹370, lunch and dinner, at Vasna-Bhayli and Karelibaug. Pure vegetarian, with Jain and Swaminarayan food available.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "Basundi — Unlimited Gujarati Thali in Vadodara", template: "%s · Basundi Gujarati Thali" },
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: site.fullName,
    title: "Basundi — Unlimited Gujarati Thali in Vadodara",
    description,
    images: [{ url: "/images/spread-overhead.jpg", width: 1600, height: 1201, alt: "A Basundi Gujarati spread seen from above" }],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#2a1a11" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${rasa.variable} ${rasaGu.variable} ${inter.variable}`} suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(restaurantSchema()).replace(/</g, "\\u003c") }}
        />
      </head>
      <body>
        <a href="#main" className="sr-only z-[100] bg-wood px-4 py-3 text-lime focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
          Skip to content
        </a>
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
        <PageTransition />
        <SmoothScroll />
        <RevealObserver />
      </body>
    </html>
  );
}
