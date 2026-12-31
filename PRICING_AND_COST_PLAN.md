# Rancangan Biaya (Modal) dan Daftar Harga - Hackbit Studio

Dokumen ini menjadi acuan internal perhitungan modal, batas harga aman, termin pembayaran, dan struktur paket layanan otomasi bisnis kustom Hackbit Studio. Rancangan ini selaras dengan tiga prototype demo dalam [DEMO_PROTOTYPES_PLAN.md](./DEMO_PROTOTYPES_PLAN.md).

> **Catatan:** Seluruh harga di bawah ini **belum termasuk pajak** (PPN bila sudah PKP, atau PPh sesuai status pajak usaha) dan biaya pihak ketiga yang dibayar langsung oleh klien.

---

## 1. Prinsip Penetapan Harga

Pada jasa otomasi kustom, komponen biaya terbesar datang dari **jam kerja tim**, sementara biaya server atau API relatif kecil. Menetapkan harga hanya dari biaya hosting atau token AI akan menggerus arus kas begitu terjadi revisi atau saat Anda merekrut developer.

Empat aturan dasar yang dipakai dokumen ini:

1. **Pisahkan tiga kantong biaya:** Jasa pengembangan (ke Hackbit Studio), tagihan vendor pihak ketiga (pass-through di akun klien), dan retainer pemeliharaan bulanan.
2. **Hitung waktu dengan jujur:** Masukkan jam rapat, setup kredensial Meta/API, testing, 2 putaran revisi, dokumentasi, dan pelatihan tim admin.
3. **Kunci batas bawah (floor):** Jangan menerima proyek di bawah titik impas solo agar waktu kerja tidak merugi.
4. **Lindungi margin dari trafik klien:** Jangan memasukkan token AI atau kuota WhatsApp tanpa batas ke dalam harga flat.

---

## 2. Asumsi Dasar Modal Internal

| Parameter | Nilai Acuan | Dasar Perhitungan |
| --- | --- | --- |
| **Tarif Modal Studio (target jangka panjang)** | **Rp 100.000 / jam** | Setara gaji developer Rp 16.000.000/bulan ÷ 160 jam produktif |
| **Batas Bawah Solo (titik impas pribadi)** | **Rp 60.000 / jam** | Setara Rp 9.600.000/bulan ÷ 160 jam produktif (hanya untuk fase solo darurat) |
| **Buffer risiko, revisi & garansi 30 hari** | **20%** (standar) / **25%** (integrasi kompleks) | Menutup perbaikan minor, perubahan kecil alur, dan kendala API eksternal |
| **Target markup di atas total modal studio** | **1,50× - 1,58×** | Menghasilkan laba kotor sekitar **33% - 37%** dari omzet proyek |

Jika Anda memiliki angka modal jam kerja sendiri (mis. Rp 50.000/jam atau Rp 150.000/jam), ganti nilai `Tarif Modal Studio` pada rumus di Bagian 8.

---

## 3. Modal Awal Studio (Sebelum Klien Pertama)

Sesuai pembaruan di [DEMO_PROTOTYPES_PLAN.md](./DEMO_PROTOTYPES_PLAN.md), **Fase 1 demo memakai mode simulasi UI & alur lokal (Rp 0)**. Biaya infrastruktur di bawah ini baru aktif pada **Fase 2** saat Anda membuka demo live backend atau mulai menampung proyek klien pertama di **Shared VPS**:

| Komponen | Jenis Biaya | Estimasi | Catatan |
| --- | --- | --- | --- |
| **Fase 1: Demo simulasi UI & alur (`localhost:3000/demo`)** | Sekali / Bulanan | **Rp 0** | Tanpa VPS, Meta Cloud API, DB, Redis, atau API key AI |
| **Fase 2: Shared VPS Singapura (2 vCPU / 4 GB RAM)** | Bulanan | Rp 80.000 - Rp 150.000 | Menampung demo live + 1-3 klien Starter (Docker terisolasi + Caddy + Postgres + Redis) |
| **Fase 2: Serverless Open-Weight API (`Qwen` + `Qwen-VL`)** | Bulanan | Rp 0 - Rp 35.000 | Free tier Groq/OpenRouter saat dev dummy; DeepInfra/ZDR saat produksi |
| **Fase 2: Backup off-site (R2/B2) & uptime monitoring** | Bulanan | Rp 0 | Free tier cukup untuk fase awal |
| **Fase 2: Nomor SIM/eSIM khusus demo WA** | Sekali beli | Rp 15.000 - Rp 30.000 | Terpisah dari nomor utama `6285126075886` (saat dev pakai Meta Test Number gratis) |
| **Total operasional bulanan Fase 2 (Shared VPS)** | **Bulanan** | **Rp 80.000 - Rp 185.000** | Biaya per slot turun ke ~Rp 20.000-37.500 saat menampung 1 demo + 3 klien |

*Titik impas biaya Shared VPS:* Satu proyek **Starter** (laba kotor Rp 1.950.000) cukup menutup biaya Shared VPS maksimal (Rp 185.000/bulan) selama lebih dari 10 bulan (`1.950.000 ÷ 185.000 = 10,5 bulan`), atau satu klien retainer **Care** (Rp 950.000/bulan) langsung menutup biaya bulanan sejak bulan pertama.

---

## 4. Rincian Harga Pasti Setup Sekali Bayar

### A. Ringkasan Modal & Harga Jual

| Paket | Jam Kerja | Modal Tenaga Kerja (@ Rp 100 rb) | Tools & Testing | Buffer Risiko | Total Modal Studio | Batas Bawah Solo (@ Rp 60 rb) | **Harga Jual Pasti** | Laba Kotor (Margin) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **Starter** *(1 alur: WA AI **atau** OCR + PDF)* | 30 jam | Rp 3.000.000 | Rp 350.000 | Rp 600.000 (20%) | **Rp 3.950.000** | Rp 2.510.000 | **Rp 5.900.000** | Rp 1.950.000 (33%) |
| **Operasional Terpadu** *(WA AI + OCR/PDF + Dashboard + 2-3 API)* | 90 jam | Rp 9.000.000 | Rp 650.000 | Rp 1.800.000 (20%) | **Rp 11.450.000** | Rp 7.130.000 | **Rp 17.500.000** | Rp 6.050.000 (35%) |
| **Skala Bisnis** *(baseline multi-role, ERP/POS, server terisolasi)* | 180 jam | Rp 18.000.000 | Rp 1.500.000 | Rp 4.500.000 (25%) | **Rp 24.000.000** | Rp 15.000.000 | **Rp 38.000.000** | Rp 14.000.000 (37%) |

### B. Rincian Alokasi Jam per Paket

**1. Paket Starter (30 jam, estimasi durasi 1-2 minggu)**
- Discovery & pemetaan alur kerja: 3 jam
- Setup Meta Cloud API, Google Sheets/DB, dan kredensial LLM: 6 jam
- Pembuatan logika inti, prompt, rate limit, dan validasi data: 12 jam
- Pengujian end-to-end dan maksimal 2 putaran revisi: 6 jam
- Dokumentasi, handover, dan pelatihan singkat admin: 3 jam

**2. Paket Operasional Terpadu (90 jam, estimasi durasi 3-5 minggu)**
- Discovery, skema database, dan wireframe dashboard: 8 jam
- Integrasi WhatsApp Cloud API + AI CS & Lead Qualifier: 16 jam
- Pipeline OCR bukti transfer/struk + validasi + generator invoice PDF: 18 jam
- Dashboard admin kustom (autentikasi, filter, status pipeline, KPI, ekspor): 26 jam
- Integrasi tambahan (email, notifikasi admin, mirror Google Sheets, payment hook): 10 jam
- QA/pemeriksaan keamanan, maksimal 2 putaran revisi, deployment, dan pelatihan tim: 12 jam

**3. Paket Skala Bisnis (baseline 180 jam, estimasi durasi 6-8+ minggu)**
- Audit lintas divisi, arsitektur sistem, dan kontrak integrasi: 20 jam
- Otomasi multi-cabang dan beberapa alur paralel: 45 jam
- Dashboard multi-role dan audit log aktivitas: 50 jam
- Integrasi ERP/POS internal dan migrasi data awal: 35 jam
- Pengujian beban/keamanan, UAT berlapis, deployment terisolasi, dan pelatihan: 30 jam

*Proyek Skala Bisnis yang melebihi 180 jam dihitung per modul menggunakan rumus di Bagian 8.*

### C. Harga Khusus Early Partner (Opsional, 2-3 Klien Pertama)

Gunakan potongan terbatas ini hanya untuk mendapatkan portofolio awal. Tulis syarat berikut dalam kesepakatan: izin publikasi studi kasus (data sensitif disamarkan), rekaman demo layar, dan testimoni setelah go-live.

| Paket | Harga Normal | **Harga Early Partner** | Selisih vs Modal Studio |
| --- | --- | --- | --- |
| **Starter** | Rp 5.900.000 | **Rp 4.500.000** | Laba Rp 550.000 |
| **Operasional Terpadu** | Rp 17.500.000 | **Rp 14.000.000** | Laba Rp 2.550.000 |

Paket Skala Bisnis tidak diberi harga diskon peluncuran karena kompleksitas dan risikonya tinggi.

---

## 5. Harga Retainer Maintenance Bulanan & Sesi Blueprint

### A. Retainer Pemeliharaan (Opsional, Disarankan Pasca Garansi 30 Hari)

| Paket Retainer | Jam Kerja/Bulan | Modal (@ Rp 100 rb + alat) | **Harga Jual Pasti** | Laba Kotor (Margin) | Cakupan |
| --- | --- | --- | --- | --- | --- |
| **Care** | 4 jam | Rp 500.000 *(Rp 400 rb + Rp 100 rb monitoring)* | **Rp 950.000 / bln** | Rp 450.000 (47%) | Cek uptime & log, backup berkala, perbaikan bug, penyesuaian minor API/prompt |
| **Growth** | 10 jam | Rp 1.150.000 *(Rp 1 jt + Rp 150 rb alat)* | **Rp 2.500.000 / bln** | Rp 1.350.000 (54%) | Seluruh cakupan Care + kuota pengembangan kecil/revisi alur + ringkasan bulanan |

*Sisa jam retainer bulanan tidak diakumulasikan ke bulan berikutnya. Pekerjaan di luar kuota ditagih sebagai modul tambahan menggunakan rumus Bagian 8.*

### B. Sesi Konsultasi & Audit Blueprint

| Layanan | Harga | Ketentuan |
| --- | --- | --- |
| Konsultasi awal via WhatsApp (20-30 menit) | **Rp 0 (Gratis)** | Kualifikasi kebutuhan dan gambaran kasar solusi |
| Dokumen Blueprint Teknis tertulis + diagram alur + estimasi modul | **Rp 750.000** | Dipotong penuh dari DP 50% jika klien lanjut kontrak proyek |

---

## 6. Modal Operasional Pihak Ketiga (Pass-Through Klien)

Akun dan metode pembayaran berada langsung atas nama klien. Daftar ini dipakai untuk memberi gambaran transparan sejak sesi konsultasi:

| Vendor / Layanan | Perkiraan Biaya Klien | Keterangan |
| --- | --- | --- |
| VPS kecil (jika pakai n8n/server khusus) | Rp 100.000 - Rp 200.000 / bln | Opsional bila tidak murni serverless |
| Domain (`.com` / `.id`) | Rp 150.000 - Rp 300.000 / tahun | Sekitar Rp 12.500 - Rp 25.000/bulan |
| Meta WhatsApp Cloud API (`+62`) | Rp 0 s.d. 1.000 pesan Service/bln | Setelah kuota gratis: sekitar **Rp 356/pesan** (+PPN). Simulasi 2.000 pesan Service/bln: `1.000 × Rp 356` = Rp 356.000 (+PPN 11% = **Rp 395.160/bln**) |
| Token AI (Gemini Flash / GPT mini) | Rp 30.000 - Rp 150.000 / bln | Volume UMKM menengah (chat + 300-500 foto OCR) |
| Database & hosting (Neon / Supabase / Vercel) | Rp 0 - Rp 350.000 / bln | Naik ke tier berbayar saat trafik tumbuh |
| **Total estimasi rutin klien** | **Rp 150.000 - Rp 900.000 / bln** | Bervariasi sesuai volume pesan dan dokumen |

---

## 7. Termin Pembayaran & Batas Kontrak (SOW)

### A. Skema Termin `50% / 30% / 20%`

| Paket | DP Kick-off (50%) | Setelah Demo / UAT (30%) | Saat Go-Live (20%) | Total |
| --- | --- | --- | --- | --- |
| **Starter** | Rp 2.950.000 | Rp 1.770.000 | Rp 1.180.000 | **Rp 5.900.000** |
| **Operasional Terpadu** | Rp 8.750.000 | Rp 5.250.000 | Rp 3.500.000 | **Rp 17.500.000** |
| **Skala Bisnis** | Rp 19.000.000 | Rp 11.400.000 | Rp 7.600.000 | **Rp 38.000.000** |

### B. Klausul Wajib dalam Penawaran

- **Ruang lingkup tertulis (SOW):** Tulis daftar integrasi, kolom data, dan fitur yang masuk paket. Fitur di luar daftar masuk sebagai *change request* berbayar.
- **Batas revisi:** Maksimal **2 putaran revisi** untuk alur dan tampilan dalam masa pengerjaan.
- **Garansi bug:** **30 hari kalender** sejak go-live untuk memperbaiki kesalahan logika yang dibangun Hackbit Studio (perubahan API pihak ketiga atau penambahan fitur masuk retainer/tagihan terpisah).
- **Kepemilikan aset:** Kode aplikasi, template alur, dan database diserahkan kepada klien setelah pelunasan 100%, kecuali library umum atau komponen inti internal Hackbit Studio yang dilisensikan ulang.
- **Kerahasiaan & data:** Kredensial API klien disimpan terpisah di environment produksi klien dan dilarang dipakai untuk demo publik.

---

## 8. Rumus Kalkulator Harga Custom (Proyek / Modul Tambahan)

Gunakan rumus ini untuk menghitung proyek di luar tiga paket standar atau modul tambahan:

```text
Total Modal = (Total Jam × Rp 100.000 × Pengali Risiko) + Biaya Tools/Testing
Harga Jual  = Total Modal × 1,50
```

- **Pengali Risiko `1,20`:** API terdokumentasi rapi (WhatsApp Cloud API, Google Sheets, Neon, Midtrans/Xendit).
- **Pengali Risiko `1,25`:** Integrasi API lama/tanpa dokumentasi jelas, ERP lokal, atau infrastruktur on-premise klien.
- **Pembulatan:** Bulatkan ke kelipatan Rp 500.000 ke atas bila integrasi menyentuh pihak ketiga eksternal.

**Contoh perhitungan modul tambahan (Integrasi Payment Gateway Midtrans/Xendit + webhook status lunas):**
- Estimasi kerja: 14 jam (`14 × Rp 100.000 × 1,20 = Rp 1.680.000`)
- Biaya testing & tools: `Rp 100.000`
- Total Modal: `Rp 1.780.000`
- Harga Jual rumus: `Rp 1.780.000 × 1,50 = Rp 2.670.000`
- **Harga penawaran bulat ke atas:** **Rp 3.000.000** (laba kotor Rp 1.220.000 / margin 40,7%).

---

## 9. Opsi Penerapan di Website (`hackbitstudio.com`)

| Opsi | Perubahan di `PricingTables.tsx` | Kelebihan | Pertimbangan |
| --- | --- | --- | --- |
| **Opsi A (1 Kartu Berjangkar)** | Pertahankan 1 kartu `"Otomasi Bisnis Kustom"`, tambah baris `"Proyek awal mulai dari Rp 5.900.000"` dan catatan biaya API/server terpisah | Desain tetap minimalis seperti versi sekarang | Calon klien belum melihat beda isi Starter vs Terpadu sebelum chat |
| **Opsi B (3 Kartu Berjangkar)** | Tampilkan Starter (`Mulai Rp 5,9 jt`), Operasional Terpadu (`Mulai Rp 17,5 jt`, highlight), Skala Bisnis (`Mulai Rp 38 jt+`) + catatan retainer Care/Growth | Menyaring budget lebih tajam dan memudahkan prospek memilih paket saat klik WhatsApp | Mengubah tata letak 1 kolom menjadi grid 3 kolom pada desktop |

Keduanya tetap mempertahankan kalimat `"Harga final mengikuti ruang lingkup proyek"` agar fleksibilitas kustom Hackbit Studio terjaga.
