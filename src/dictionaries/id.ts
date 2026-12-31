import { StudioDictionary } from "./types";

export const idDictionary: StudioDictionary = {
    global: {
        brandName: "Hackbit Studio",
        whatsappNumber: "6285126075886",
        whatsappMessage: "Halo Hackbit Studio, saya ingin konsultasi sistem otomasi bisnis.",
        ctas: {
            consultation: "Konsultasi Gratis",
            howItWorks: "Lihat Cara Kerja",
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
        eyebrow: "Otomasi Bisnis",
        headline: "Pangkas Kerja Manual. Biar Sistem Jalan 24/7.",
        highlightWords: ["24/7."],
        subheadline:
            "Salin data antar aplikasi, balas chat yang sama, sampai rekap laporan harian bisa berjalan otomatis. Kami menyambungkan WhatsApp, Google Sheets, dan aplikasi kerja tim Anda.",
    },
    techStack: {
        eyebrow: "Teknologi",
        subtitle: "Alat Kerja yang Stabil",
    },
    problem: {
        ctaButton: "Lihat Harga",
        jumpToLabel: "Lompat ke",
        costStat: "HILANG",
        manualQueue: {
            header: "Antrean Kerja Manual",
            status: "Menumpuk",
            items: [
                { label: "Salin pesanan dari WhatsApp", tag: "Manual" },
                { label: "Cek ulang bukti transfer", tag: "Tertunda" },
                { label: "Rekap laporan ke Google Sheets", tag: "Menunggu" },
            ],
        },
        chapters: [
            {
                id: "trap",
                label: "MASALAH",
                theme: "red",
                title: "Jam kerja tim habis untuk input data dan chat berulang.",
                sub: "Tiap hari, tim Anda membuang banyak waktu memindahkan data antar aplikasi, membalas pertanyaan serupa, dan menyusun laporan secara manual.",
                visual: "loading-error",
            },
            {
                id: "cost",
                label: "DAMPAK",
                theme: "orange",
                title: "Telat balas dan salah input bikin peluang terbuang.",
                sub: "Calon pembeli keburu pindah saat chat telat dibalas, dan salah ketik satu angka memaksa tim lembur memperbaiki laporan.",
                visual: "revenue-drop",
                visualBadge: "PROSPEK HILANG",
            },
            {
                id: "solution",
                label: "SOLUSI",
                theme: "green",
                title: "Operasional rapi yang jalan otomatis 24/7.",
                sub: "Hackbit Studio menyambungkan aplikasi kerja Anda. Prospek masuk tercatat otomatis, laporan selalu terbarui, dan chat pelanggan tertangani AI sepanjang hari.",
                visual: "comparison-table",
            },
        ],
        comparisonTitle: "Perbandingan Waktu",
        comparison: [
            { label: "Cara Manual", value: "Berjam-jam", color: "bg-red-500" },
            { label: "Pakai Otomasi", value: "Instan", color: "bg-brand-green" },
        ],
    },
    automation: {
        titlePrefix: "Cara Kerja ",
        titleHighlight: "Otomasi",
        titleSuffix: "",
        description:
            "Data dari chat dan formulir langsung masuk ke laporan serta notifikasi di aplikasi yang sudah Anda pakai, tanpa salin tempel.",
        stage1Title: "Data Masuk",
        stage1Items: [
            { name: "WhatsApp & Chat", icon: "message", color: "text-green-400" },
            { name: "Google Sheets & Database", icon: "sheet", color: "text-green-600" },
            { name: "Email & Formulir Web", icon: "mail", color: "text-blue-400" },
        ],
        stage2Title: "Sistem Otomasi",
        stage2Subtitle: "Kerja AI 24/7",
        stage3Title: "Hasil Otomatis",
        stage3Items: [
            { name: "Dashboard Real-time", icon: "chart", color: "text-purple-400" },
            { name: "Notifikasi Otomatis", icon: "bell", color: "text-yellow-400" },
            { name: "Invoice Otomatis", icon: "file", color: "text-red-400" },
        ],
    },
    preview: {
        badge: "Contoh Ilustrasi",
        title: "Dari Berantakan Jadi Rapi.",
        chaosLabel: "INPUT MANUAL",
        flowLabel: "ALUR OTOMASI",
        steps: [
            {
                id: "intake",
                index: "01",
                title: "Pesan Masuk",
                description: "Chat, formulir, dan bukti transfer masuk lewat satu pintu.",
            },
            {
                id: "process",
                index: "02",
                title: "Proses Otomatis",
                description: "Sistem memilah, mengecek, dan merapikan data tanpa salin tempel.",
            },
            {
                id: "ready",
                index: "03",
                title: "Siap Pakai",
                description: "Laporan langsung terbarui, invoice terbit, dan balasan terkirim.",
            },
        ],
    },
    pricing: {
        headerTitle: "Biaya Sesuai Kebutuhan",
        headerSubtitle: "Anda mendapat estimasi pasti setelah diskusi singkat soal alur kerja tim Anda.",
        customPriceLabel: "Kustom",
        startingLabel: "Mulai dari",
        apiCostNote: "Biaya API & server terpisah",
        perProjectSuffix: "/proyek",
        ctaLabel: "Konsultasi Gratis",
        ctaNote: "Diskusi langsung lewat WhatsApp, tanpa komitmen.",
        whatsappTemplate: "Halo Hackbit Studio, saya tertarik konsultasi mengenai {planName}.",
        plans: [
            {
                name: "Otomasi Bisnis Kustom",
                price: "Rp 4,9 juta",
                description:
                    "Sudah termasuk rancangan alur, integrasi aplikasi, uji coba, dan pendampingan tim sampai jalan.",
                features: [
                    "Dashboard & Panel Admin Sesuai Kebutuhan",
                    "Asisten AI untuk Balas Chat & Pilah Data",
                    "Otomasi Input Data & Laporan",
                    "Integrasi API (WhatsApp, Midtrans/Xendit, CRM)",
                    "Keamanan Data & Pembatasan Akses",
                    "Dukungan & Perawatan Rutin",
                ],
                highlight: true,
                badge: "Solusi Kustom",
                isPromo: false,
            },
        ],
    },
    faq: {
        headerTitle: "Pertanyaan Umum",
        headerSubtitle: "Jawaban singkat seputar layanan otomasi bisnis Hackbit Studio.",
        items: [
            {
                question: "Apa itu otomasi bisnis?",
                answer: "Otomasi bisnis memanfaatkan software, API, dan AI untuk mengambil alih tugas berulang. Contohnya: kirim invoice begitu pesanan masuk, balas chat pelanggan lewat AI, dan pindahkan data antar aplikasi tanpa salin tempel.",
            },
            {
                question: "Berapa lama pengerjaannya?",
                answer: "Umumnya 2 minggu sampai 2 bulan dari diskusi awal hingga siap pakai, tergantung kerumitan alur dan jumlah aplikasi yang disambungkan.",
            },
            {
                question: "Proses apa saja yang bisa diotomatisasi?",
                answer: "Mulai dari pencatatan prospek (CRM), pembaruan stok, rekap laporan keuangan, pembuatan invoice, sampai balas chat pelanggan pakai AI.",
            },
            {
                question: "Bagaimana keamanan data bisnis saya?",
                answer: "Data dienkripsi saat dikirim maupun disimpan, hak akses dibatasi sesuai peran tim, dan kunci API disimpan di server terisolasi.",
            },
            {
                question: "Bagaimana cara menghitung biayanya?",
                answer: "Biaya dihitung setelah konsultasi awal. Kami melihat aplikasi yang dipakai, volume harian, dan integrasi yang dibutuhkan, lalu mengirim penawaran tetap sebelum pengerjaan dimulai.",
            },
            {
                question: "Apakah tim saya perlu keahlian teknis?",
                answer: "Tidak perlu. Tim Anda cukup pakai dashboard sederhana seperti aplikasi harian biasa. Semua integrasi dan proses AI berjalan di balik layar.",
            },
        ],
    },
    footer: {
        tagline: "Kami membangun sistem otomasi bisnis untuk memangkas kerja manual tim Anda.",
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
        metaDescription: "Cara Hackbit Studio menjaga data bisnis dan kontak Anda selama konsultasi maupun pengerjaan sistem otomasi.",
        backLabel: "Kembali ke Beranda",
        title: "Kebijakan Privasi",
        updatedLabel: "Diperbarui 31 Desember 2026",
        intro: "Hackbit Studio menjaga kerahasiaan data bisnis dan kontak yang Anda kirim saat berkonsultasi atau memakai layanan otomasi kami.",
        sections: [
            {
                heading: "1. Data yang Kami Terima",
                body: "Saat Anda menghubungi kami lewat WhatsApp atau email, kami hanya menerima informasi yang Anda bagikan seperti nama, nama usaha, nomor kontak, email, dan gambaran alur kerja yang ingin diotomatisasi. Website ini tidak memasang formulir pelacakan iklan.",
            },
            {
                heading: "2. Penggunaan Informasi",
                body: "Informasi tersebut dipakai untuk membalas pertanyaan, memetakan ruang lingkup proyek, mengirim penawaran, dan mengerjakan sistem sesuai kesepakatan tertulis bersama Anda.",
            },
            {
                heading: "3. Keamanan & Penyimpanan",
                body: "Pada proyek produksi, kunci API disimpan di server terisolasi proyek, lalu lintas data dienkripsi dengan HTTPS, dan akses admin dibatasi sesuai peran tim. Kami tidak menjual atau membagikan data bisnis klien ke pihak luar selain penyedia infrastruktur resmi yang disetujui dalam proyek.",
            },
            {
                heading: "4. Hak Akses & Penghapusan Data",
                body: "Anda bisa meminta perubahan atau penghapusan data kontak dan catatan diskusi kapan saja dengan mengirim email ke hackbitstudio@gmail.com.",
            },
        ],
        contactNote: "Pertanyaan soal privasi bisa dikirim ke hackbitstudio@gmail.com (Surabaya, Indonesia · Senin-Sabtu, 09.00-20.00 WIB).",
    },
    meta: {
        title: "Hackbit Studio - Jasa Otomasi Bisnis Kustom",
        description:
            "Ubah pekerjaan manual tim Anda jadi alur otomatis 24/7 lewat AI dan integrasi WhatsApp, Google Sheets, serta aplikasi kerja.",
        keywords: [
            "otomasi bisnis",
            "jasa otomasi bisnis",
            "jasa automasi bisnis",
            "business automation",
            "ai automation",
            "hackbit studio",
            "integrasi sistem",
            "otomasi operasional",
        ],
        ogTitle: "Hackbit Studio - Jasa Otomasi Bisnis Kustom",
        ogDescription:
            "Ubah pekerjaan manual tim Anda jadi alur otomatis 24/7 lewat AI dan integrasi WhatsApp, Google Sheets, serta aplikasi kerja.",
        locale: "id_ID",
    },
};
