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
    floatingWa: {
        tooltip: string;
        ariaLabel: string;
    };
    navbar: {
        links: { label: string; href: string }[];
        openMenuLabel: string;
        closeMenuLabel: string;
    };
    hero: {
        headline: string;
        highlightWords: string[];
        subheadline: string;
    };
    mockup: {
        headerTitle: string;
        statusLabel: string;
        sampleBadge: string;
        efficiencyLabel: string;
        inputEdgeLabel: string;
        outputEdgeLabel: string;
        compression: {
            eyebrow: string;
            fromCount: string;
            toCount: string;
            unit: string;
            manualLabel: string;
            manualSteps: string[];
            automatedLabel: string;
            automatedSummary: string;
        };
        metrics: { label: string; value: number; time: string; color: string }[];
        badges: {
            active: { label: string; value: string };
            automated: { label: string; value: string };
            accuracy: { label: string; value: string };
        };
    };
    techStack: {
        eyebrow: string;
        subtitle: string;
    };
    problem: {
        ctaButton: string;
        jumpToLabel: string;
        manualStamp: string;
        costStat: string;
        manualQueue: {
            header: string;
            status: string;
            items: { label: string; tag: string }[];
        };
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
        customPriceLabel: string;
        startingLabel: string;
        apiCostNote: string;
        perProjectSuffix: string;
        selectButtonPrefix: string;
        ctaLabel: string;
        ctaNote: string;
        whatsappTemplate: string;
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
    preview: {
        badge: string;
        title: string;
        subtitle: string;
        caption: string;
        steps: {
            id: "chat" | "check" | "done";
            number: string;
            title: string;
            description: string;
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
        email: string;
        location: string;
        hours: string;
        privacyLabel: string;
        copyright: string;
    };
    privacy: {
        metaTitle: string;
        metaDescription: string;
        backLabel: string;
        title: string;
        updatedLabel: string;
        intro: string;
        sections: {
            heading: string;
            body: string;
        }[];
        contactNote: string;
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
