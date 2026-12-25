import type { Metadata } from "next";
import HomePage from "@/components/HomePage";
import { idDictionary } from "@/dictionaries/id";

export const metadata: Metadata = {
    title: idDictionary.meta.title,
    description: idDictionary.meta.description,
    keywords: idDictionary.meta.keywords,
    alternates: {
        canonical: "https://hackbitstudio.com",
        languages: {
            "id-ID": "https://hackbitstudio.com",
            "en-US": "https://hackbitstudio.com/en",
        },
    },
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
};

export default function Home() {
    return <HomePage locale="id" />;
}
