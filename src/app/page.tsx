import type { Metadata } from "next";
import HomePage from "@/components/HomePage";

export const metadata: Metadata = {
    title: "Hackbit Studio - Custom Business Automation",
    description:
        "Otomatiskan operasional bisnis Anda dengan AI dan integrasi cerdas. Kami membantu mengubah proses manual berulang menjadi sistem 24/7 yang efisien.",
    keywords: [
        "business automation",
        "jasa automasi bisnis",
        "ai automation",
        "hackbit studio",
        "integrasi sistem",
        "otomatisasi operasional",
    ],
    alternates: {
        canonical: "https://hackbitstudio.com",
        languages: {
            "id-ID": "https://hackbitstudio.com",
            "en-US": "https://hackbitstudio.com/en",
        },
    },
    openGraph: {
        title: "Hackbit Studio - Solusi Business Automation",
        description:
            "Otomatiskan operasional bisnis Anda dengan AI dan integrasi cerdas. Kami membantu mengubah proses manual berulang menjadi sistem 24/7 yang efisien.",
        url: "https://hackbitstudio.com/",
        siteName: "Hackbit Studio",
        locale: "id_ID",
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: "Hackbit Studio - Custom Business Automation",
        description:
            "Otomatiskan operasional bisnis Anda dengan AI dan integrasi cerdas. Kami membantu mengubah proses manual berulang menjadi sistem 24/7 yang efisien.",
    },
};

export default function Home() {
    return <HomePage locale="id" />;
}
