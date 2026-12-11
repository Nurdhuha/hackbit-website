export interface StudioDictionary {
    global: {
        brandName: string;
        whatsappNumber: string;
        whatsappMessage: string;
        ctas: {
            consultation: string;
            liveDemo: string;
            contact: string;
        };
    };
    navbar: {
        links: { label: string; href: string }[];
    };
    hero: {
        headline: string;
        highlightWords: string[];
        subheadline: string;
    };
    mockup: {
        efficiencyLabel: string;
        metrics: { label: string; value: number; time: string; color: string }[];
        badges: {
            synced: string;
            agent: string;
            response: string;
        };
    };
    techStack: {
        eyebrow: string;
        subtitle: string;
    };
    problem: {
        sectionTag: string;
        ctaButton: string;
        chapters: {
            id: string;
            label: string;
            theme: "red" | "orange" | "green";
            title: string;
            sub: string;
            visual: "loading-error" | "revenue-drop" | "comparison-table";
            visualBadge?: string;
        }[];
        comparisonTitle: string;
        comparison: { label: string; value: string; color: string }[];
    };
    automation: {
        titlePrefix: string;
        titleHighlight: string;
        titleSuffix: string;
        description: string;
        stage1Title: string;
        stage1Items: { name: string; icon: string; color: string }[];
        stage2Title: string;
        stage2Subtitle: string;
        stage3Title: string;
        stage3Items: { name: string; icon: string; color: string }[];
    };
    pricing: {
        headerTitle: string;
        headerSubtitle: string;
        plans: {
            name: string;
            price: string;
            description: string;
            features: string[];
            highlight: boolean;
            badge: string;
            isPromo: boolean;
        }[];
    };
    faq: {
        headerTitle: string;
        headerSubtitle: string;
        items: {
            question: string;
            answer: string;
        }[];
    };
    footer: {
        tagline: string;
        quickLinksTitle: string;
        contactTitle: string;
        copyright: string;
    };
    meta: {
        title: string;
        description: string;
        keywords: string[];
        ogTitle: string;
        ogDescription: string;
        locale: string;
    };
}
