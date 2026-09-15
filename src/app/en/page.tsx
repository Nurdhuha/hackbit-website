import type { Metadata } from "next";
import HomePage from "@/components/HomePage";

export const metadata: Metadata = {
    title: "Hackbit Studio - Custom Business Automation & AI Solutions",
    description:
        "Automate your business operations with intelligent AI workflows and seamless integrations. Transform manual tasks into scalable 24/7 systems.",
    keywords: [
        "business automation",
        "custom automation agency",
        "ai workflow automation",
        "hackbit studio",
        "system integration",
        "operational efficiency",
    ],
    alternates: {
        canonical: "https://hackbitstudio.com/en",
        languages: {
            "id-ID": "https://hackbitstudio.com",
            "en-US": "https://hackbitstudio.com/en",
        },
    },
    openGraph: {
        title: "Hackbit Studio - Custom Business Automation & AI Solutions",
        description:
            "Automate your business operations with intelligent AI workflows and seamless integrations. Transform manual tasks into scalable 24/7 systems.",
        url: "https://hackbitstudio.com/en",
        siteName: "Hackbit Studio",
        locale: "en_US",
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: "Hackbit Studio - Custom Business Automation & AI Solutions",
        description:
            "Automate your business operations with intelligent AI workflows and seamless integrations. Transform manual tasks into scalable 24/7 systems.",
    },
};

export default function EnglishHome() {
    return <HomePage locale="en" />;
}
