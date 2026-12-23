import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { site } from "@/site";

// Latinica i naša slova (č, ć, š, ž, đ) su dva fajla iste porodice, oba se učitavaju unapred.
const text = localFont({ src: "../../node_modules/@fontsource-variable/sofia-sans/files/sofia-sans-latin-wght-normal.woff2", weight: "1 1000", variable: "--f-tekst", adjustFontFallback: false });
const textExt = localFont({ src: "../../node_modules/@fontsource-variable/sofia-sans/files/sofia-sans-latin-ext-wght-normal.woff2", weight: "1 1000", variable: "--f-tekst-ext", adjustFontFallback: false });
const head = localFont({ src: "../../node_modules/@fontsource-variable/sofia-sans-extra-condensed/files/sofia-sans-extra-condensed-latin-wght-italic.woff2", weight: "1 1000", style: "italic", variable: "--f-naslov", adjustFontFallback: false });
const headExt = localFont({ src: "../../node_modules/@fontsource-variable/sofia-sans-extra-condensed/files/sofia-sans-extra-condensed-latin-ext-wght-italic.woff2", weight: "1 1000", style: "italic", variable: "--f-naslov-ext", adjustFontFallback: false });

const title = "Tehnički pregled D&M Bogatić | Registracija vozila";
const description =
  "Tehnički pregled i registracija vozila u Bogatiću, uz plaćanje računa preko platne institucije Vakel.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: { title, description, type: "website", locale: "sr_RS", images: [{ url: "/og.jpg", width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#0b1530" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="sr-Latn" className={`${text.variable} ${textExt.variable} ${head.variable} ${headExt.variable}`}>
      <body>{children}</body>
    </html>
  );
}
