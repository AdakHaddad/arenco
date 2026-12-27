import type { Metadata } from "next";
import localFont from "next/font/local";
import { SITE_URL } from "@/lib/config";
import { SITE_TITLE, SITE_DESCRIPTION } from "@/lib/seo";
import "./globals.css";

const sans = localFont({
  src: "./fonts/arenco-sans.woff2",
  variable: "--font-arenco",
  weight: "100 800",
  display: "swap",
  fallback: ["Arial", "sans-serif"],
});

export const metadata: Metadata = {
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  ...(SITE_URL ? { metadataBase: new URL(SITE_URL), alternates: { canonical: SITE_URL } } : {}),
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    siteName: "Arenco",
    type: "website",
    locale: "id_ID",
    ...(SITE_URL ? { url: SITE_URL } : {}),
    ...(SITE_URL ? { images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Arenco, gula aren cair homemade" }] } : {}),
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    ...(SITE_URL ? { images: [new URL("/og.jpg", SITE_URL).toString()] } : {}),
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" className={sans.variable}>
      {!SITE_URL && <head><meta property="og:image" content="/og.jpg" /><meta property="og:image:width" content="1200" /><meta property="og:image:height" content="630" /><meta property="og:image:alt" content="Arenco, gula aren cair homemade" /></head>}
      <body>{children}</body>
    </html>
  );
}
