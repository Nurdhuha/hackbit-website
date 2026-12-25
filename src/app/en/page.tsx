import type { Metadata } from "next";
import HomePage from "@/components/HomePage";
import { enDictionary } from "@/dictionaries/en";

export const metadata: Metadata = {
    title: enDictionary.meta.title,
    description: enDictionary.meta.description,
    keywords: enDictionary.meta.keywords,
    alternates: {
        canonical: "https://hackbitstudio.com/en",
        languages: {
            "id-ID": "https://hackbitstudio.com",
            "en-US": "https://hackbitstudio.com/en",
        },
    },
    openGraph: {
        title: enDictionary.meta.ogTitle,
        description: enDictionary.meta.ogDescription,
        url: "https://hackbitstudio.com/en",
        siteName: enDictionary.global.brandName,
        locale: enDictionary.meta.locale,
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: enDictionary.meta.ogTitle,
        description: enDictionary.meta.ogDescription,
    },
};

export default function EnglishHome() {
    return <HomePage locale="en" />;
}
