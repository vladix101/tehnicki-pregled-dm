import type { Metadata, Viewport } from "next";
import "@fontsource-variable/sofia-sans/wght.css";
import "@fontsource-variable/sofia-sans-extra-condensed/wght-italic.css";
import "./globals.css";
import { site } from "@/site";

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
    <html lang="sr-Latn">
      <body>{children}</body>
    </html>
  );
}
