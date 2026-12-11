import { StudioDictionary } from "./types";

export const idDictionary: StudioDictionary = {
    global: {
        brandName: "Hackbit Studio",
        whatsappNumber: "6285126075886",
        whatsappMessage: "Halo Hackbit Studio, saya ingin konsultasi sistem automasi bisnis.",
        ctas: {
            consultation: "Konsultasi Gratis",
            liveDemo: "Lihat Cara Kerja",
            contact: "Hubungi Kami",
        },
    },
    navbar: {
        links: [
            { label: "Solusi", href: "#automation" },
            { label: "Harga", href: "#pricing" },
            { label: "FAQ", href: "#faq" },
        ],
    },
    hero: {
        headline: "Otomatiskan Bisnis Anda, Lipatgandakan Efisiensi.",
        highlightWords: ["Otomatiskan", "Lipatgandakan", "Efisiensi."],
        subheadline:
            "Tinggalkan proses manual yang memakan waktu dan rawan error. Kami membangun sistem automasi pintar agar Anda bisa fokus pada pertumbuhan bisnis.",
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
        eyebrow: "Dibangun Dengan",
        subtitle: "Teknologi Modern & Andal",
    },
    problem: {
        sectionTag: "PROBLEM & SOLUTION",
        ctaButton: "Lihat Penawaran",
        chapters: [
            {
                id: "trap",
                label: "THE TRAP",
                theme: "red",
                title: "Terjebak dalam rutinitas kerja manual dan entri data berulang.",
                sub: "Karyawan Anda menghabiskan berjam-jam setiap hari untuk memindahkan data, membalas pesan rutin, atau membuat laporan manual.",
                visual: "loading-error",
                visualBadge: "MANUAL PROCESS OVERLOAD",
            },
            {
                id: "cost",
                label: "THE COST",
                theme: "orange",
                title: "Biaya overhead membengkak dan lambatnya respon karena human error.",
                sub: "Kesalahan input data dan proses yang lambat tidak hanya membuat pelanggan lari, tapi juga membuang anggaran operasional Anda secara sia-sia.",
                visual: "revenue-drop",
                visualBadge: "WASTED TIME",
            },
            {
                id: "solution",
                label: "THE WAY OUT",
                theme: "green",
                title: "Sistem automasi pintar yang bekerja 24/7 tanpa henti.",
                sub: "Hackbit membangun sistem yang mengotomatisasi alur kerja Anda. Dari sinkronisasi data hingga layanan pelanggan otomatis dengan AI.",
                visual: "comparison-table",
            },
        ],
        comparisonTitle: "Efisiensi Operasional",
        comparison: [
            { label: "Proses Manual", value: "Berjam-jam", color: "bg-red-500" },
            { label: "Sistem Automasi", value: "Instan", color: "bg-brand-green" },
        ],
    },
    automation: {
        titlePrefix: "Bagaimana ",
        titleHighlight: "Automasi",
        titleSuffix: " Bekerja?",
        description:
            "Kami menghubungkan berbagai platform dan aplikasi yang Anda gunakan, membangun jembatan pintar di tengahnya, dan membiarkan sistem bekerja secara independen 24/7.",
        stage1Title: "Sumber Data (Input)",
        stage1Items: [
            { name: "WhatsApp & Chat", icon: "message", color: "text-green-400" },
            { name: "Google Sheets", icon: "sheet", color: "text-green-600" },
            { name: "Email & Web Forms", icon: "mail", color: "text-blue-400" },
        ],
        stage2Title: "Automation Engine",
        stage2Subtitle: "24/7 AI Processing",
        stage3Title: "Hasil Akhir (Output)",
        stage3Items: [
            { name: "Dashboard Real-time", icon: "chart", color: "text-purple-400" },
            { name: "Notifikasi Otomatis", icon: "bell", color: "text-yellow-400" },
            { name: "Generate Invoice", icon: "file", color: "text-red-400" },
        ],
    },
    pricing: {
        headerTitle: "Harga Fleksibel Sesuai Kebutuhan",
        headerSubtitle: "Solusi automasi yang disesuaikan dengan skala dan model operasional bisnis Anda.",
        plans: [
            {
                name: "Custom Business Automation",
                price: "Custom",
                description:
                    "Solusi automasi yang dirancang khusus menyesuaikan dengan skala dan kebutuhan operasional bisnis Anda.",
                features: [
                    "Custom Dashboard & Admin Panel",
                    "Integrasi AI (Agentic Workflow)",
                    "Otomatisasi Input Data & Pelaporan",
                    "Integrasi API (WhatsApp, Payment, dll)",
                    "Keamanan Data Tingkat Tinggi",
                    "Support & Maintenance Prioritas",
                ],
                highlight: true,
                badge: "Best Value",
                isPromo: false,
            },
        ],
    },
    faq: {
        headerTitle: "Frequently Asked Questions",
        headerSubtitle: "Pertanyaan yang paling sering diajukan seputar solusi automasi bisnis kami.",
        items: [
            {
                question: "Apa itu Automasi Bisnis?",
                answer: "Automasi bisnis adalah penggunaan teknologi untuk menjalankan tugas-tugas berulang secara otomatis tanpa campur tangan manusia. Contohnya: otomatis mengirim invoice saat ada pembelian, membalas chat pelanggan dengan AI, atau memindahkan data antar aplikasi.",
            },
            {
                question: "Berapa lama proses pembuatan sistem automasi?",
                answer: "Waktu pengerjaan sangat bervariasi tergantung pada kompleksitas alur kerja yang ingin diotomatisasi. Biasanya berkisar antara 2 minggu hingga 2 bulan.",
            },
            {
                question: "Sistem seperti apa saja yang bisa diotomatisasi?",
                answer: "Hampir semua alur kerja digital dapat diotomatisasi. Mulai dari manajemen prospek (CRM), sinkronisasi inventaris, pembuatan laporan keuangan, hingga layanan pelanggan menggunakan AI.",
            },
            {
                question: "Apakah sistem automasi ini aman?",
                answer: "Sangat aman. Kami menggunakan standar keamanan industri terbaik untuk melindungi data Anda. Data Anda dienkripsi dan sistem kami dirancang dengan praktik keamanan (best practices) modern.",
            },
            {
                question: "Bagaimana cara menentukan harga (Custom Price)?",
                answer: "Harga ditentukan setelah sesi konsultasi. Kami akan menganalisis kebutuhan bisnis Anda, menentukan fitur yang tepat, lalu memberikan penawaran harga yang transparan berdasarkan ruang lingkup proyek.",
            },
            {
                question: "Apakah saya perlu kemampuan teknis untuk menggunakan sistem ini?",
                answer: "Tidak. Kami akan membuatkan dashboard antarmuka (UI) yang mudah digunakan. Tim Anda hanya perlu menggunakan sistem layaknya menggunakan aplikasi biasa, semua kerumitan teknis berjalan di latar belakang (background).",
            },
        ],
    },
    footer: {
        tagline: "Bikin sistem automasi dan website bisnis berkecepatan tinggi untuk melipatgandakan efisiensi bisnis Anda.",
        quickLinksTitle: "Navigasi",
        contactTitle: "Kontak",
        copyright: "All rights reserved.",
    },
    meta: {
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
        ogTitle: "Hackbit Studio - Solusi Business Automation",
        ogDescription:
            "Otomatiskan operasional bisnis Anda dengan AI dan integrasi cerdas. Mengubah proses manual menjadi sistem 24/7 yang efisien.",
        locale: "id_ID",
    },
};
