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
    navbar: {
        links: [
            { label: "Solutions", href: "#automation" },
            { label: "Pricing", href: "#pricing" },
            { label: "FAQ", href: "#faq" },
        ],
    },
    hero: {
        headline: "Automate Your Business, Multiply Your Efficiency.",
        highlightWords: ["Automate", "Multiply", "Efficiency."],
        subheadline:
            "Say goodbye to time-consuming, error-prone manual tasks. We engineer intelligent automation workflows so you can focus entirely on scaling your business.",
    },
    mockup: {
        efficiencyLabel: "Efficiency",
        metrics: [
            { label: "TASKS", value: 0.9, time: "12k+", color: "#76fd0f" },
            { label: "HOURS", value: 0.75, time: "140h+", color: "#3ddb1a" },
            { label: "ERROR", value: 0.05, time: "0.01%", color: "#22c55e" },
        ],
        badges: {
            synced: "Auto-Synced",
            agent: "AI Agent Active",
            response: "< 1s Response",
        },
    },
    techStack: {
        eyebrow: "Engineered With",
        subtitle: "Modern Stack Technology",
    },
    problem: {
        sectionTag: "PROBLEM & SOLUTION",
        ctaButton: "View Pricing",
        chapters: [
            {
                id: "trap",
                label: "THE TRAP",
                theme: "red",
                title: "Trapped in repetitive manual routines and endless data entry.",
                sub: "Your team spends valuable hours every day copying data, responding to repetitive queries, and compiling manual reports.",
                visual: "loading-error",
                visualBadge: "MANUAL PROCESS OVERLOAD",
            },
            {
                id: "cost",
                label: "THE COST",
                theme: "orange",
                title: "Skyrocketing operational overhead and costly human errors.",
                sub: "Slow turnaround times and input errors don't just frustrate clients—they quietly bleed your operational budget dry.",
                visual: "revenue-drop",
                visualBadge: "WASTED TIME",
            },
            {
                id: "solution",
                label: "THE WAY OUT",
                theme: "green",
                title: "Intelligent automation engines working flawlessly 24/7.",
                sub: "Hackbit designs systems that seamlessly automate your pipelines. From real-time data sync to autonomous AI-driven customer workflows.",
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
        titlePrefix: "How Does ",
        titleHighlight: "Automation",
        titleSuffix: " Work?",
        description:
            "We integrate the tools and software you already rely on, build an intelligent orchestration bridge, and empower your systems to run independently around the clock.",
        stage1Title: "Data Sources (Input)",
        stage1Items: [
            { name: "WhatsApp & Chat", icon: "message", color: "text-green-400" },
            { name: "Google Sheets & DB", icon: "sheet", color: "text-green-600" },
            { name: "Email & Web Forms", icon: "mail", color: "text-blue-400" },
        ],
        stage2Title: "Automation Engine",
        stage2Subtitle: "24/7 AI Processing",
        stage3Title: "Final Output (Execution)",
        stage3Items: [
            { name: "Real-time Dashboard", icon: "chart", color: "text-purple-400" },
            { name: "Instant Notifications", icon: "bell", color: "text-yellow-400" },
            { name: "Automated Invoices", icon: "file", color: "text-red-400" },
        ],
    },
    pricing: {
        headerTitle: "Tailored Pricing for Every Scale",
        headerSubtitle: "Custom automation architectures designed to match your operational volume and growth goals.",
        plans: [
            {
                name: "Custom Business Automation",
                price: "Custom",
                description:
                    "End-to-end bespoke automation engineered to solve your exact bottlenecks and scale effortlessly.",
                features: [
                    "Custom Web Dashboard & Admin UI",
                    "AI Agentic Workflow Integration",
                    "Automated Data Sync & Live Reporting",
                    "Full API Integrations (WhatsApp, CRM, Stripe, etc.)",
                    "Enterprise-Grade Data Security",
                    "Priority Maintenance & Dedicated SLA",
                ],
                highlight: true,
                badge: "Best Value",
                isPromo: false,
            },
        ],
    },
    faq: {
        headerTitle: "Frequently Asked Questions",
        headerSubtitle: "Common questions regarding business automation and partnering with Hackbit Studio.",
        items: [
            {
                question: "What is Business Automation?",
                answer: "Business automation involves using modern software, APIs, and AI to execute repetitive workflows without human intervention. Examples include automated invoicing upon purchase, AI-powered customer inquiry management, and synchronizing data across databases.",
            },
            {
                question: "How long does implementation take?",
                answer: "Development timelines depend on the complexity of the workflow being automated. A standard integration typically takes between 2 weeks to 2 months from initial architecture to final deployment.",
            },
            {
                question: "What kinds of workflows can be automated?",
                answer: "Almost any digital business workflow can be automated: CRM lead routing, order fulfillment, financial reporting, inventory management, and customer service with conversational AI agents.",
            },
            {
                question: "How secure is the automation system?",
                answer: "Security is our highest priority. We implement industry-leading encryption standards (in-transit and at-rest), secure token storage, and modern best practices to safeguard your business data.",
            },
            {
                question: "How is custom pricing determined?",
                answer: "Pricing is calculated after an initial discovery consultation where we assess your tech stack, workflow volume, and required integrations. We provide a transparent, fixed quote based on project scope.",
            },
            {
                question: "Do I or my team need technical coding skills?",
                answer: "Not at all. We build clean, intuitive user interfaces and dashboards. Your team interacts with it just like any regular app, while all complex logic runs automatically behind the scenes.",
            },
        ],
    },
    footer: {
        tagline: "Building high-performance automation systems and web applications to multiply your business efficiency.",
        quickLinksTitle: "Navigation",
        contactTitle: "Contact",
        copyright: "All rights reserved.",
    },
    meta: {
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
        ogTitle: "Hackbit Studio - Custom Business Automation",
        ogDescription:
            "Automate your business operations with intelligent AI workflows and seamless integrations. Transform manual tasks into scalable 24/7 systems.",
        locale: "en_US",
    },
};
