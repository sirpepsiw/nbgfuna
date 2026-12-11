import type { Metadata, Viewport } from "next";
import { Anton, Inter, Montserrat } from "next/font/google";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { site } from "@/lib/site";
import "./globals.css";

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-anton",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Funa NBG Digital — Crecimiento real en redes",
    template: "%s · Funa NBG Digital",
  },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  keywords: [
    "marketing digital",
    "crecimiento en redes",
    "contenido",
    "paid media",
    "branding",
    "analítica",
    "agencia digital",
    "Funa NBG",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: "/",
    siteName: site.name,
    title: "Funa NBG Digital — Crecimiento real en redes",
    description: site.description,
  },
  twitter: {
    card: "summary_large_image",
    title: "Funa NBG Digital — Crecimiento real en redes",
    description: site.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: "#050607",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
  modal,
}: {
  children: React.ReactNode;
  modal: React.ReactNode;
}) {
  return (
    <html
      lang="es"
      className={`${anton.variable} ${montserrat.variable} ${inter.variable}`}
    >
      <body id="top" className="flex min-h-[100dvh] flex-col font-body">
        <a href="#contenido" className="skip-link">
          Saltar al contenido
        </a>

        <div className="site-bg" aria-hidden="true">
          <div className="site-grid" />
          <div className="site-noise" />
        </div>

        <SiteHeader />
        <main id="contenido" tabIndex={-1} className="flex-1">
          {children}
        </main>
        <SiteFooter />
        {modal}
      </body>
    </html>
  );
}
