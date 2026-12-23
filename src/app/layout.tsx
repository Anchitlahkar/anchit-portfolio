import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/next";
import { OG_IMAGE, SITE_DESCRIPTION, SITE_URL } from "@/lib/seo";
import "./globals.css";

const archivo = localFont({
  src: "../fonts/archivo.woff2",
  variable: "--font-archivo",
  weight: "100 900",
  declarations: [{ prop: "font-stretch", value: "62% 125%" }],
  display: "swap",
});

const stix = localFont({
  src: [
    { path: "../fonts/stix.woff2", weight: "400 700", style: "normal" },
    { path: "../fonts/stix-italic.woff2", weight: "400 700", style: "italic" },
  ],
  variable: "--font-stix",
  display: "swap",
});

export const viewport: Viewport = { themeColor: "#15123d" };

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Anchit Lahkar: quantum, security and 3D vision", template: "%s | Anchit Lahkar" },
  description: SITE_DESCRIPTION,
  authors: [{ name: "Anchit Lahkar", url: SITE_URL }],
  creator: "Anchit Lahkar",
  openGraph: { type: "website", siteName: "Anchit Lahkar", locale: "en_IN", images: [OG_IMAGE] },
  twitter: { card: "summary_large_image", images: [OG_IMAGE.url] },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${archivo.variable} ${stix.variable}`}>
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
