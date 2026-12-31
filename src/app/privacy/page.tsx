import type { Metadata } from "next";
import PrivacyPage from "@/components/PrivacyPage";
import { idDictionary } from "@/dictionaries/id";

export const metadata: Metadata = {
    title: idDictionary.privacy.metaTitle,
    description: idDictionary.privacy.metaDescription,
    alternates: {
        canonical: "https://hackbitstudio.com/privacy",
        languages: {
            "id-ID": "https://hackbitstudio.com/privacy",
            "en-US": "https://hackbitstudio.com/en/privacy",
        },
    },
};

export default function IndonesianPrivacyPage() {
    return <PrivacyPage locale="id" />;
}
