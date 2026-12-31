import { StudioDictionary } from "./types";

export const enDictionary: StudioDictionary = {
    global: {
        brandName: "Hackbit Studio",
        whatsappNumber: "6285126075886",
        whatsappMessage: "Hello Hackbit Studio, I would like to consult about business automation solutions.",
        ctas: {
            consultation: "Free Consultation",
            liveDemo: "See How It Works",
            contact: "Contact Us",
        },
    },
    floatingWa: {
        tooltip: "Chat on WhatsApp",
        ariaLabel: "Contact us on WhatsApp",
    },
    navbar: {
        links: [
            { label: "Solutions", href: "#automation" },
            { label: "Pricing", href: "#pricing" },
            { label: "FAQ", href: "#faq" },
        ],
        openMenuLabel: "Open navigation menu",
        closeMenuLabel: "Close navigation menu",
    },
    hero: {
        headline: "Cut Repetitive Manual Work. Run Operations 24/7.",
        highlightWords: ["Manual", "Work.", "24/7."],
        subheadline:
            "Stop wasting staff hours copying data, answering routine messages, and building manual reports. We automate workflows across WhatsApp, spreadsheets, and your internal tools.",
    },
    mockup: {
        headerTitle: "Automation Flow",
        statusLabel: "Live",
        sampleBadge: "Sample",
        efficiencyLabel: "Efficiency",
        inputEdgeLabel: "Input: Chats & Data",
        outputEdgeLabel: "Output: Synced & Sent",
        compression: {
            eyebrow: "Client Process",
            fromCount: "5",
            toCount: "1",
            unit: "step",
            manualLabel: "Manual",
            manualSteps: ["Reply", "Log", "Check", "Enter", "Send"],
            automatedLabel: "Automated",
            automatedSummary: "One automated flow running 24/7",
        },
        metrics: [
            { label: "TASKS", value: 0.9, time: "12k+", color: "#76fd0f" },
            { label: "HOURS", value: 0.75, time: "140h+", color: "#3ddb1a" },
            { label: "ERROR", value: 0.05, time: "0.1%", color: "#22c55e" },
        ],
        badges: {
            active: { label: "Uptime", value: "24/7/365" },
            automated: { label: "Tasks Automated", value: "12k+" },
            accuracy: { label: "Accuracy", value: "99.9%" },
        },
    },
    techStack: {
        eyebrow: "Built With",
        subtitle: "Proven Production Tools",
    },
    problem: {
        ctaButton: "View Pricing",
        jumpToLabel: "Jump to",
        manualStamp: "TOO\nSLOW",
        costStat: "LOST",
        manualQueue: {
            header: "Manual Work Queue",
            status: "Backlogged",
            items: [
                { label: "Copy orders from WhatsApp", tag: "Manual" },
                { label: "Verify payment screenshots", tag: "Delayed" },
                { label: "Update weekly spreadsheets", tag: "Pending" },
            ],
        },
        chapters: [
            {
                id: "trap",
                label: "THE TRAP",
                theme: "red",
                title: "Your team loses hours to manual data entry and repeat replies.",
                sub: "Staff spend hours each day moving data between apps, answering the same questions, and assembling manual reports.",
                visual: "loading-error",
                visualBadge: "MANUAL PROCESS\nOVERLOAD",
            },
            {
                id: "cost",
                label: "THE COST",
                theme: "orange",
                title: "Slow replies and data mistakes drain operating budget.",
                sub: "Slow replies send leads to competitors, and data entry mistakes force your team to spend paid hours fixing avoidable errors.",
                visual: "revenue-drop",
                visualBadge: "MISSED LEADS",
            },
            {
                id: "solution",
                label: "THE WAY OUT",
                theme: "green",
                title: "Automated workflows running 24/7.",
                sub: "Hackbit connects your tools to sync leads, trigger updates, and handle routine customer chats with AI around the clock.",
                visual: "comparison-table",
            },
        ],
        comparisonTitle: "Operational Efficiency",
        comparison: [
            { label: "Manual Process", value: "Hours", color: "bg-red-500" },
            { label: "Automated System", value: "Instant", color: "bg-brand-green" },
        ],
    },
    automation: {
        titlePrefix: "How ",
        titleHighlight: "Automation",
        titleSuffix: " Works",
        description:
            "We connect the apps your team already uses so leads, orders, and form entries flow straight into dashboards, alerts, and invoices.",
        stage1Title: "Inputs",
        stage1Items: [
            { name: "WhatsApp & Chat", icon: "message", color: "text-green-400" },
            { name: "Google Sheets & DB", icon: "sheet", color: "text-green-600" },
            { name: "Email & Web Forms", icon: "mail", color: "text-blue-400" },
        ],
        stage2Title: "Automation Engine",
        stage2Subtitle: "24/7 AI Processing",
        stage3Title: "Outputs",
        stage3Items: [
            { name: "Real-time Dashboard", icon: "chart", color: "text-purple-400" },
            { name: "Instant Notifications", icon: "bell", color: "text-yellow-400" },
            { name: "Automated Invoices", icon: "file", color: "text-red-400" },
        ],
    },
    pricing: {
        headerTitle: "Pricing Built Around Your Scope",
        headerSubtitle: "Custom workflows sized to your tools, transaction volume, and team process.",
        customPriceLabel: "Custom",
        startingLabel: "Starting from",
        apiCostNote: "API & hosting billed separately",
        perProjectSuffix: "/project",
        selectButtonPrefix: "Select",
        ctaLabel: "Start Consultation",
        ctaNote: "Direct WhatsApp discussion, no commitment.",
        whatsappTemplate: "Hello Hackbit Studio, I would like to consult regarding the {planName} package.",
        plans: [
            {
                name: "Custom Business Automation",
                price: "$300",
                description:
                    "Custom workflows designed for your tools, transaction volume, and team process.",
                features: [
                    "Custom Dashboard & Admin Panel",
                    "AI Assistants for Chat & Data Triage",
                    "Automated Data Entry & Reporting",
                    "API Integrations (WhatsApp, Stripe/PayPal, CRM)",
                    "Data Encryption & Access Controls",
                    "Priority Support & Maintenance",
                ],
                highlight: true,
                badge: "Custom Scope",
                isPromo: false,
            },
        ],
    },
    preview: {
        badge: "Live Example",
        title: "From Chat to Done",
        subtitle: "A quick look at what happens when an order hits your WhatsApp.",
        caption: "Illustrative example · No manual replies or spreadsheets",
        steps: [
            {
                id: "chat",
                number: "1",
                title: "Customer Chats",
                description: "A buyer sends an order and $25 transfer proof on WhatsApp.",
            },
            {
                id: "check",
                number: "2",
                title: "Checked Automatically",
                description: "The system reads the amount and confirms the payment matches.",
            },
            {
                id: "done",
                number: "3",
                title: "Logged & Sent",
                description: "Your report updates, and the reply and receipt go out automatically.",
            },
        ],
    },
    faq: {
        headerTitle: "Frequently Asked Questions",
        headerSubtitle: "Common answers about working with Hackbit Studio on business automation.",
        items: [
            {
                question: "What is business automation?",
                answer: "Business automation uses software, APIs, and AI to run repetitive tasks without manual work. Examples include issuing invoices after purchase, answering customer chats with AI, and syncing records across apps.",
            },
            {
                question: "How long does implementation take?",
                answer: "Most builds take 2 weeks to 2 months from scoping to launch, depending on workflow complexity and integration count.",
            },
            {
                question: "Which workflows can you automate?",
                answer: "You can automate CRM lead routing, inventory updates, financial reports, invoice creation, and AI-assisted customer support.",
            },
            {
                question: "How do you protect business data?",
                answer: "We encrypt data in transit and at rest, restrict access by role, and store API credentials in isolated server environments.",
            },
            {
                question: "How is pricing calculated?",
                answer: "We quote after a discovery call. We review your current apps, task volume, and required integrations, then send a fixed quote tied to project scope.",
            },
            {
                question: "Does my team need coding skills?",
                answer: "No coding skills required. Your team uses a straightforward dashboard while integrations and AI logic run on our servers.",
            },
        ],
    },
    footer: {
        tagline: "We build automation systems and business websites that cut manual work for your team.",
        quickLinksTitle: "Navigation",
        contactTitle: "Contact",
        email: "hackbitstudio@gmail.com",
        location: "Surabaya, Indonesia",
        hours: "Mon-Sat, 09:00-20:00 WIB",
        privacyLabel: "Privacy Policy",
        copyright: "All rights reserved.",
    },
    privacy: {
        metaTitle: "Privacy Policy - Hackbit Studio",
        metaDescription: "How Hackbit Studio handles business details and contact information during consultations and automation builds.",
        backLabel: "Back to Home",
        title: "Privacy Policy",
        updatedLabel: "Updated December 31, 2026",
        intro: "Hackbit Studio protects the business details and contact information you share when consulting with us or using our automation systems.",
        sections: [
            {
                heading: "1. Information We Receive",
                body: "When you reach out via WhatsApp or email, we receive only the details you choose to share such as your name, company name, phone number, email address, and workflow requirements.",
            },
            {
                heading: "2. How We Use Information",
                body: "We use these details to respond to inquiries, scope workflows, issue fixed quotes, and deliver automation builds agreed in writing.",
            },
            {
                heading: "3. Security & Storage",
                body: "Production builds store API credentials in isolated server environments, encrypt traffic over HTTPS, and apply role-based access controls. We never sell client data or share it outside approved infrastructure providers.",
            },
            {
                heading: "4. Access & Deletion Requests",
                body: "You can request edits or deletion of your contact records and consultation notes at any time by emailing hackbitstudio@gmail.com.",
            },
        ],
        contactNote: "Send privacy inquiries to hackbitstudio@gmail.com (Surabaya, Indonesia · Mon-Sat, 09:00-20:00 WIB).",
    },
    meta: {
        title: "Hackbit Studio - Custom Business Automation & AI Workflows",
        description:
            "Automate operations with AI and app integrations. Turn repetitive manual tasks into 24/7 workflows.",
        keywords: [
            "business automation",
            "custom automation agency",
            "ai workflow automation",
            "hackbit studio",
            "system integration",
            "operational efficiency",
        ],
        ogTitle: "Hackbit Studio - Custom Business Automation & AI Workflows",
        ogDescription:
            "Automate operations with AI and app integrations. Turn repetitive manual tasks into 24/7 workflows.",
        locale: "en_US",
    },
};
