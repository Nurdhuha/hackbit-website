import type { Metadata } from "next";
import { headers } from "next/headers";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { getDictionary, Locale } from "@/dictionaries";
import CursorGlow from "@/components/ui/CursorGlow";
import BottomBlur from "@/components/ui/BottomBlur";
import SmoothScrollProvider from "@/components/providers/SmoothScrollProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://hackbitstudio.com"),
  title: "Hackbit Studio - Custom Business Automation",
  description: "Otomatiskan operasional bisnis Anda dengan AI dan integrasi cerdas. Kami membantu mengubah proses manual berulang menjadi sistem 24/7 yang efisien.",
  keywords: ["business automation", "jasa automasi bisnis", "ai automation", "hackbit studio", "integrasi sistem", "otomatisasi operasional"],
  authors: [{ name: "Hackbit Studio" }],
  openGraph: {
    title: "Hackbit Studio - Solusi Business Automation",
    description: "Otomatiskan operasional bisnis Anda dengan AI dan integrasi cerdas. Kami membantu mengubah proses manual berulang menjadi sistem 24/7 yang efisien.",
    url: "https://hackbitstudio.com/",
    siteName: "Hackbit Studio",
    locale: "id_ID",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hackbit Studio - Custom Business Automation",
    description: "Otomatiskan operasional bisnis Anda dengan AI dan integrasi cerdas. Kami membantu mengubah proses manual berulang menjadi sistem 24/7 yang efisien.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const headerStore = await headers();
  const locale: Locale = headerStore.get("x-locale") === "en" ? "en" : "id";
  const dict = getDictionary(locale);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: dict.global.brandName,
    url: locale === "en" ? "https://hackbitstudio.com/en" : "https://hackbitstudio.com",
    telephone: dict.global.whatsappNumber,
    description: dict.meta.description,
  };

  return (
    <html lang={locale} className={`${geistSans.variable} ${geistMono.variable}`}>
      <body className="antialiased">
        <SmoothScrollProvider>
          <CursorGlow />
          <BottomBlur />
          {children}
        </SmoothScrollProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
      </body>
    </html>
  );
}
