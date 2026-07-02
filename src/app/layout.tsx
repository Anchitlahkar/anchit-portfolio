import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import {
  SITE_URL,
  SITE_NAME,
  SITE_DESCRIPTION,
  SITE_KEYWORDS,
  personJsonLd,
  websiteJsonLd,
} from "@/lib/seo";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["300", "400", "500"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["300", "400", "500"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#050709",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Anchit Lahkar — Quantum · Security · Systems | Portfolio",
    template: "%s | Anchit Lahkar",
  },
  description: SITE_DESCRIPTION,
  keywords: SITE_KEYWORDS,
  authors: [{ name: "Anchit Lahkar", url: "https://github.com/Anchitlahkar" }],
  creator: "Anchit Lahkar",
  publisher: "Anchit Lahkar",
  category: "technology",
  alternates: {
    canonical: SITE_URL,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "profile",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: "Anchit Lahkar — Quantum · Security · Systems",
    description:
      "Interactive 3D portfolio of Anchit Lahkar — SRMIST CS undergraduate researching quantum-inspired optimization, post-quantum cryptography, and computer vision. ICPC High Honor 2025.",
    locale: "en_US",
    firstName: "Anchit",
    lastName: "Lahkar",
    username: "Anchitlahkar",
    images: [
      {
        url: "/images/anchit.jpg",
        width: 1200,
        height: 1600,
        alt: "Anchit Lahkar — Systems Researcher and CS Undergraduate at SRMIST",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Anchit Lahkar — Quantum · Security · Systems",
    description:
      "Interactive 3D portfolio — quantum computing, post-quantum cryptography, computer vision. SRMIST · ICPC High Honor.",
    images: ["/images/anchit.jpg"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="grain">
        {children}
        <Analytics />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd()) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd()) }}
        />
      </body>
    </html>
  );
}
