import type { Metadata } from "next";
import { headers } from "next/headers";
import { Geist, Geist_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { getDictionary, Locale } from "@/dictionaries";
import { idDictionary } from "@/dictionaries/id";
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

const spaceGrotesk = Space_Grotesk({
  variable: "--font-display-grotesk",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://hackbitstudio.com"),
  title: idDictionary.meta.title,
  description: idDictionary.meta.description,
  keywords: idDictionary.meta.keywords,
  authors: [{ name: idDictionary.global.brandName }],
  openGraph: {
    title: idDictionary.meta.ogTitle,
    description: idDictionary.meta.ogDescription,
    url: "https://hackbitstudio.com/",
    siteName: idDictionary.global.brandName,
    locale: idDictionary.meta.locale,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: idDictionary.meta.ogTitle,
    description: idDictionary.meta.ogDescription,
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
    <html lang={locale} className={`${geistSans.variable} ${geistMono.variable} ${spaceGrotesk.variable}`}>
      <body className="relative antialiased">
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
