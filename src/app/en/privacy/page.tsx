import type { Metadata } from "next";
import PrivacyPage from "@/components/PrivacyPage";
import { enDictionary } from "@/dictionaries/en";

export const metadata: Metadata = {
    title: enDictionary.privacy.metaTitle,
    description: enDictionary.privacy.metaDescription,
    alternates: {
        canonical: "https://hackbitstudio.com/en/privacy",
        languages: {
            "id-ID": "https://hackbitstudio.com/privacy",
            "en-US": "https://hackbitstudio.com/en/privacy",
        },
    },
};

export default function EnglishPrivacyPage() {
    return <PrivacyPage locale="en" />;
}
