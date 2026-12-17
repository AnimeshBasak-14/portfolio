import type { Metadata, Viewport } from "next";
import { Overpass } from "next/font/google";
import "./globals.css";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { JsonLd } from "@/components/site/JsonLd";
import { personalData } from "@/data/personal";
import { personJsonLd, siteUrl } from "@/lib/site";

// Overpass descends from Highway Gothic, the lettering on road signs.
const overpass = Overpass({ subsets: ["latin"], variable: "--font-overpass", display: "swap" });

const description =
  "Animesh Basak is a Ph.D. scholar at IIT Roorkee researching safe reinforcement learning for self-driving cars. Research, projects and writing.";

export const viewport: Viewport = {
  themeColor: "#000000",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Animesh Basak, autonomous driving researcher at IIT Roorkee",
    template: "%s | Animesh Basak",
  },
  description,
  authors: [{ name: personalData.name, url: siteUrl }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: personalData.name,
    title: "Animesh Basak, autonomous driving researcher at IIT Roorkee",
    description,
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={overpass.variable}>
      <body className="font-sans antialiased">
        <JsonLd data={personJsonLd} />
        <Header />
        <main id="main" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
