import { StudioDictionary } from "./types";

export const idDictionary: StudioDictionary = {
    global: {
        brandName: "Hackbit Studio",
        whatsappNumber: "6285126075886",
        whatsappMessage: "Halo Hackbit Studio, saya ingin konsultasi sistem otomasi bisnis.",
        ctas: {
            consultation: "Konsultasi Gratis",
            liveDemo: "Lihat Cara Kerja",
            contact: "Hubungi Kami",
        },
    },
    floatingWa: {
        tooltip: "Konsultasi via WhatsApp",
        ariaLabel: "Hubungi kami di WhatsApp",
    },
    navbar: {
        links: [
            { label: "Solusi", href: "#automation" },
            { label: "Harga", href: "#pricing" },
            { label: "FAQ", href: "#faq" },
        ],
        openMenuLabel: "Buka menu navigasi",
        closeMenuLabel: "Tutup menu navigasi",
    },
    hero: {
        headline: "Hentikan Kerja Manual Berulang. Biarkan Sistem Bekerja 24/7.",
        highlightWords: ["Manual", "Berulang.", "24/7."],
        subheadline:
            "Tim Anda berhenti menyalin data, membalas chat berulang, dan merekap laporan manual. Kami membangun sistem otomasi untuk WhatsApp, Google Sheets, dan aplikasi kerja Anda.",
    },
    mockup: {
        headerTitle: "Alur Otomasi",
        statusLabel: "Aktif",
        sampleBadge: "Ilustrasi",
        efficiencyLabel: "Efisiensi",
        inputEdgeLabel: "Input: Chat & Data",
        outputEdgeLabel: "Output: Tercatat & Terkirim",
        compression: {
            eyebrow: "Proses Klien",
            fromCount: "5",
            toCount: "1",
            unit: "langkah",
            manualLabel: "Manual",
            manualSteps: ["Chat", "Catat", "Cek", "Input", "Kirim"],
            automatedLabel: "Otomasi",
            automatedSummary: "Satu alur otomatis berjalan 24/7",
        },
        metrics: [
            { label: "TUGAS", value: 0.9, time: "12k+", color: "#76fd0f" },
            { label: "HEMAT", value: 0.75, time: "140j+", color: "#3ddb1a" },
            { label: "ERROR", value: 0.05, time: "0,1%", color: "#22c55e" },
        ],
        badges: {
            active: { label: "Operasional", value: "24/7/365" },
            automated: { label: "Tugas Otomatis", value: "12k+" },
            accuracy: { label: "Akurasi", value: "99,9%" },
        },
    },
    techStack: {
        eyebrow: "Teknologi",
        subtitle: "Alat Produksi yang Stabil",
    },
    problem: {
        ctaButton: "Lihat Penawaran",
        jumpToLabel: "Lompat ke",
        manualStamp: "TERLALU\nLAMBAT",
        costStat: "HILANG",
        manualQueue: {
            header: "Antrean Kerja Manual",
            status: "Menumpuk",
            items: [
                { label: "Salin pesanan dari WhatsApp", tag: "Manual" },
                { label: "Cek ulang bukti transfer", tag: "Tertunda" },
                { label: "Rekap laporan ke spreadsheet", tag: "Menunggu" },
            ],
        },
        chapters: [
            {
                id: "trap",
                label: "MASALAH",
                theme: "red",
                title: "Waktu tim habis untuk entri data dan pesan berulang.",
                sub: "Karyawan Anda menghabiskan berjam-jam setiap hari memindahkan data antar aplikasi, membalas pertanyaan yang sama, dan menyusun laporan manual.",
                visual: "loading-error",
                visualBadge: "BEBAN KERJA\nMANUAL",
            },
            {
                id: "cost",
                label: "DAMPAK",
                theme: "orange",
                title: "Balasan lambat dan salah input memakan biaya operasional.",
                sub: "Balasan lambat membuat calon pembeli pindah ke kompetitor, sementara salah input data menguras waktu dan biaya operasional untuk perbaikan.",
                visual: "revenue-drop",
                visualBadge: "PROSPEK HILANG",
            },
            {
                id: "solution",
                label: "SOLUSI",
                theme: "green",
                title: "Alur kerja otomatis yang berjalan 24/7.",
                sub: "Hackbit menghubungkan aplikasi kerja Anda untuk menyinkronkan prospek, memperbarui laporan, dan menangani chat pelanggan dengan AI sepanjang hari.",
                visual: "comparison-table",
            },
        ],
        comparisonTitle: "Efisiensi Operasional",
        comparison: [
            { label: "Proses Manual", value: "Berjam-jam", color: "bg-red-500" },
            { label: "Sistem Otomasi", value: "Instan", color: "bg-brand-green" },
        ],
    },
    automation: {
        titlePrefix: "Bagaimana ",
        titleHighlight: "Otomasi",
        titleSuffix: " Bekerja?",
        description:
            "Kami menghubungkan aplikasi yang sudah Anda pakai agar data mengalir langsung dari chat dan formulir ke laporan serta notifikasi tanpa salin tempel.",
        stage1Title: "Sumber Data",
        stage1Items: [
            { name: "WhatsApp & Chat", icon: "message", color: "text-green-400" },
            { name: "Google Sheets & Database", icon: "sheet", color: "text-green-600" },
            { name: "Email & Formulir Web", icon: "mail", color: "text-blue-400" },
        ],
        stage2Title: "Mesin Otomasi",
        stage2Subtitle: "Pemrosesan AI 24/7",
        stage3Title: "Hasil Akhir",
        stage3Items: [
            { name: "Dashboard Real-time", icon: "chart", color: "text-purple-400" },
            { name: "Notifikasi Otomatis", icon: "bell", color: "text-yellow-400" },
            { name: "Pembuatan Invoice Otomatis", icon: "file", color: "text-red-400" },
        ],
    },
    pricing: {
        headerTitle: "Harga Sesuai Ruang Lingkup",
        headerSubtitle: "Sistem otomasi yang dirancang mengikuti alat kerja, volume transaksi, dan proses tim Anda.",
        customPriceLabel: "Kustom",
        startingLabel: "Mulai dari",
        apiCostNote: "Biaya API & server terpisah",
        perProjectSuffix: "/proyek",
        selectButtonPrefix: "Pilih",
        ctaLabel: "Mulai Konsultasi",
        ctaNote: "Diskusi langsung via WhatsApp, tanpa komitmen.",
        whatsappTemplate: "Halo Hackbit Studio, saya tertarik konsultasi mengenai paket {planName}.",
        plans: [
            {
                name: "Otomasi Bisnis Kustom",
                price: "Rp 4,9 juta",
                description:
                    "Alur kerja khusus yang disesuaikan dengan aplikasi, volume pesan, dan kebutuhan operasional bisnis Anda.",
                features: [
                    "Dashboard & Panel Admin Kustom",
                    "Asisten AI untuk Chat & Klasifikasi Data",
                    "Otomatisasi Input Data & Laporan",
                    "Integrasi API (WhatsApp, Midtrans/Xendit, CRM)",
                    "Enkripsi Data & Kontrol Akses",
                    "Dukungan & Pemeliharaan Prioritas",
                ],
                highlight: true,
                badge: "Solusi Kustom",
                isPromo: false,
            },
        ],
    },
    preview: {
        badge: "Contoh Ilustrasi",
        title: "Dari Chat ke Beres",
        subtitle: "Begini gambaran singkat saat pesanan masuk ke WhatsApp Anda.",
        caption: "Contoh ilustrasi · Tanpa perlu balas & rekap manual",
        steps: [
            {
                id: "chat",
                number: "1",
                title: "Pelanggan Chat",
                description: "Budi kirim pesan & bukti transfer Rp 250.000 di WhatsApp.",
            },
            {
                id: "check",
                number: "2",
                title: "Dicek Otomatis",
                description: "Sistem baca nominal dan pastikan pembayaran cocok & aman.",
            },
            {
                id: "done",
                number: "3",
                title: "Beres Tercatat",
                description: "Data masuk laporan, balasan & nota terkirim otomatis.",
            },
        ],
    },
    faq: {
        headerTitle: "Pertanyaan Umum",
        headerSubtitle: "Jawaban singkat seputar layanan otomasi bisnis Hackbit Studio.",
        items: [
            {
                question: "Apa itu otomasi bisnis?",
                answer: "Otomasi bisnis memakai perangkat lunak, API, dan AI untuk menjalankan tugas berulang tanpa campur tangan manual. Contohnya mengirim invoice saat pesanan masuk, membalas chat pelanggan lewat AI, dan memindahkan data antar aplikasi.",
            },
            {
                question: "Berapa lama proses pembuatannya?",
                answer: "Sebagian besar proyek memakan waktu 2 minggu hingga 2 bulan sejak pemetaan kebutuhan hingga peluncuran, bergantung pada kompleksitas alur kerja dan jumlah integrasi.",
            },
            {
                question: "Proses apa saja yang bisa diotomatisasi?",
                answer: "Anda dapat mengotomatisasi manajemen prospek (CRM), pembaruan stok, rekap laporan keuangan, pembuatan invoice, dan layanan pelanggan berbasis AI.",
            },
            {
                question: "Bagaimana keamanan data bisnis kami?",
                answer: "Kami mengenkripsi data saat dikirim maupun disimpan, membatasi akses per peran, dan menyimpan kredensial API di lingkungan server yang terisolasi.",
            },
            {
                question: "Bagaimana cara menentukan harga?",
                answer: "Kami menghitung biaya setelah sesi konsultasi awal. Kami meninjau aplikasi yang Anda pakai, volume pekerjaan, dan integrasi yang dibutuhkan, lalu mengirim penawaran tetap sesuai ruang lingkup proyek.",
            },
            {
                question: "Apakah tim saya perlu keahlian teknis?",
                answer: "Tidak perlu. Tim Anda cukup memakai dashboard sederhana seperti aplikasi harian biasa, sementara integrasi dan logika AI berjalan di server kami.",
            },
        ],
    },
    footer: {
        tagline: "Kami membangun sistem otomasi dan website bisnis untuk mengurangi kerja manual tim Anda.",
        quickLinksTitle: "Navigasi",
        contactTitle: "Kontak",
        email: "hackbitstudio@gmail.com",
        location: "Surabaya, Indonesia",
        hours: "Senin-Sabtu, 09.00-20.00 WIB",
        privacyLabel: "Kebijakan Privasi",
        copyright: "Hak cipta dilindungi.",
    },
    privacy: {
        metaTitle: "Kebijakan Privasi - Hackbit Studio",
        metaDescription: "Cara Hackbit Studio menangani data bisnis dan informasi kontak selama sesi konsultasi maupun implementasi sistem otomasi.",
        backLabel: "Kembali ke Beranda",
        title: "Kebijakan Privasi",
        updatedLabel: "Diperbarui 31 Desember 2026",
        intro: "Hackbit Studio menghormati kerahasiaan data bisnis dan kontak yang Anda kirim saat berkonsultasi atau memakai layanan otomasi kami.",
        sections: [
            {
                heading: "1. Data yang Kami Terima",
                body: "Saat Anda menghubungi kami melalui WhatsApp atau email, kami menerima informasi yang Anda bagikan secara sukarela seperti nama, nama usaha, nomor kontak, email, dan gambaran alur kerja yang ingin diotomasi. Website ini tidak menjual formulir pelacakan iklan.",
            },
            {
                heading: "2. Penggunaan Informasi",
                body: "Kami memakai informasi tersebut untuk membalas pertanyaan, memetakan ruang lingkup proyek, mengirim penawaran, dan menjalankan implementasi sistem sesuai kesepakatan tertulis bersama Anda.",
            },
            {
                heading: "3. Keamanan & Penyimpanan",
                body: "Pada proyek produksi, kredensial API disimpan di environment server terisolasi milik proyek, lalu lintas data dienkripsi melalui HTTPS, dan akses admin dibatasi per peran. Kami tidak menjual atau membagikan data bisnis klien kepada pihak ketiga di luar penyedia infrastruktur resmi yang disetujui dalam proyek.",
            },
            {
                heading: "4. Hak Akses & Penghapusan Data",
                body: "Anda dapat meminta perubahan atau penghapusan data kontak dan catatan diskusi Anda kapan saja dengan mengirim email ke hackbitstudio@gmail.com.",
            },
        ],
        contactNote: "Pertanyaan seputar privasi dapat dikirim ke hackbitstudio@gmail.com (Surabaya, Indonesia · Senin-Sabtu, 09.00-20.00 WIB).",
    },
    meta: {
        title: "Hackbit Studio - Jasa Otomasi Bisnis Kustom",
        description:
            "Otomatiskan operasional bisnis Anda dengan AI dan integrasi aplikasi. Ubah pekerjaan manual berulang menjadi alur kerja 24/7.",
        keywords: [
            "otomasi bisnis",
            "jasa otomasi bisnis",
            "jasa automasi bisnis",
            "business automation",
            "ai automation",
            "hackbit studio",
            "integrasi sistem",
            "otomatisasi operasional",
        ],
        ogTitle: "Hackbit Studio - Jasa Otomasi Bisnis Kustom",
        ogDescription:
            "Otomatiskan operasional bisnis Anda dengan AI dan integrasi aplikasi. Ubah pekerjaan manual berulang menjadi alur kerja 24/7.",
        locale: "id_ID",
    },
};
