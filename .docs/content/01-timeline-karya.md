---
title: "Timeline Karya — Apa Saja yang Sudah Saya Bangun"
slug: what-i-build
order: 1
period: "2019 – 2026"
---

# Timeline Karya

Rekam jejak apa saja yang pernah saya bangun, dari riset kampus sampai sistem AI skala nasional dan lintas negara. Diurutkan kronologis per era, bukan per tech stack — supaya kelihatan bagaimana satu karya menjadi fondasi karya berikutnya.

---

## Era 1 — Kampus & Riset Akademik (2019 – 2022)

**Latar:** Teknik Fisika. Fokus pada sinyal, sensor, dan riset terapan.

### Tugas Akhir — Deteksi COVID-19 dari Suara Batuk
- **Problem:** Butuh metode skrining COVID-19 yang non-invasif, cepat, dan murah berbasis sinyal akustik.
- **Pendekatan:** Pre-trained PANNs sebagai backbone, digabung preprocessing custom. Menggabungkan 3 dataset batuk crowdsourced untuk generalisasi. Mengembangkan metode segmentasi suara batuk murni berbasis signal processing sebelum masuk ke neural network.
- **Hasil:** Dipublikasikan di jurnal ilmiah internasional bereputasi **Q2**.

### Kompetisi — Deteksi Penyakit Paru dari Suara Auskultasi
- **Problem:** Deteksi dini kelainan paru dari sinyal akustik stetoskop secara otomatis.
- **Pendekatan:** Algoritma **1D-CNN** langsung pada sinyal 1D auskultasi (dataset open source hasil rekaman stetoskop).
- **Hasil:** **PIMNAS Nasional** — Medali Emas (presentasi) & Medali Perunggu (poster).

### Mentoring Tugas Besar & Tugas Akhir Adik Tingkat
Masih berstatus mahasiswa, sudah dipercaya membimbing:
- **Audio Masking Separation (RNN)** — pemisahan/masking sinyal audio.
- **Audio Gender Separation (PCA)** — memisahkan suara pria dan wanita lewat feature extraction & dimensionality reduction, tanpa deep learning.
- **Environmental Sound Classification (CNN)** — klasifikasi suara lingkungan.
- **Ship Rudder Control System (ANN Model Reference LQR)** — kontrol kemudi kapal, kombinasi teori kontrol modern (LQR) dan ANN.

---

## Era 2 — Bahasakita, RnD Staff (± 2022 – 2023)

Transisi dari akademis ke production AI. Bukan sekadar memakai model, tapi membongkar sampai jeroannya.

1. **Whisper Inference Acceleration** — membedah codebase Whisper untuk mencari bottleneck, lalu berpindah ke library berbasis C/C++ engine (`faster-whisper` / `CTranslate2`) supaya overhead Python vanilla terpangkas signifikan.
2. **Code-Switching / Multi-language Transcription** — akurasi anjlok saat penutur berganti bahasa. Diselesaikan dengan integrasi **LID (Language Identification)** yang diproses paralel, menghasilkan language switching yang jauh lebih baik.
3. **Streaming Pyannote Diarization** — merombak pipeline Pyannote dari batch/non-streaming menjadi chunk-based streaming, sehingga bisa dipakai untuk diarization live.
4. **Rich Closed-Captioning** — menambahkan label non-speech event (musik, suara lingkungan) ke transkrip agar caption punya konteks situasi.
5. **Hallucination Reduction (Rule-Based WER)** — menangani penyakit utama Whisper (looping/pengulangan) dengan filtering rule-based yang dipandu metrik Word Error Rate.
6. **Whisper Streaming via Parent–Child Model** — arsitektur untuk mengelola context window, buffer audio, dan hierarki chunk, sehingga Whisper yang aslinya didesain untuk blok 30 detik bisa transkripsi secara streaming.

---

## Era 3 — Bahasakita, Divisi Produk (± 2023 – 2024)

Dari model research melompat ke distributed system, frontend produk, dan integrasi hardware.

1. **Microservice Worker Transcription** — service worker berbasis microservice dengan **Redis** sebagai message queue, **MongoDB** sebagai status store, **threading** untuk eksekusi paralel, dan **semaphore** untuk membatasi concurrent process agar resource tidak habis.
2. **Stress Test, Race Condition & Benchmarking** — menguji Redis queue agar bebas race condition, serta benchmark model + service dalam satu VM untuk memetakan performance model dan batas concurrent process pada hardware tertentu.
3. **Translation & Diarization Worker** — service worker terpisah untuk text-to-text translation dan diarization.
4. **Frontend Produk "Diktein" (React.js)** — dipegang end-to-end:
   - Integrasi **Keycloak** + desain halaman login
   - Landing page
   - Speech Transcription Streaming page
   - Upload Speech Transcription & Diarization page
   - Editor Transcription page
   - Text-to-Text Translation page
   - Text-to-Speech page
5. **Integrasi & Maintenance End-to-End** — menyambungkan Frontend ↔ Backend ↔ Service Worker, plus pemeliharaan rutin.
6. **Project Client Speech-to-Speech + Radio Intercom** — memegang 4 peran sekaligus:
   - *UI/UX Designer* — merancang alur dan tampilan antarmuka
   - *Frontend Engineer* — membangun dan memastikan interface berjalan
   - *AI Engineer* — riset dan eksperimen pipeline speech-to-speech
   - *System Analyst / Hardware Specialist* — riset integrasi software dengan perangkat radio komunikasi intercom

---

## Era 4 — Ajari Technologies, AI Engineer Staff (Maret 2024 – akhir 2024)

Tahun paling padat secara variasi domain: speech, vision, GIS, document intelligence, dan agentic AI.

### Produk & Service
- **SeeU — Real-time Transcription & Speech-to-Speech Translation** — dibangun di atas WebSocket, lalu di-refactor ke **Socket.IO** untuk keandalan reconnection, room management, dan event-driven streaming.
- **Face Recognition Attendance Service** — service presensi digital berbasis biometrik, dilanjutkan stress test dengan **JMeter** untuk mengukur kemampuan service dan konsumsi resource.

### NISA — Speech-to-Speech Multi-Agent Assistant (2024)
PoC dibangun dalam **satu minggu**, salah satu yang pertama di Indonesia untuk kategori ini. Peran saya: membangun website dan melakukan integrasi sistem via protokol Socket.IO. Setelah PoC, saya membangun agent-agent-nya dan routing multi-agent:

| Agent | Kemampuan |
|---|---|
| **Maps** | Tanya lokasi, rekomendasi tempat, memilih tempat, memberi petunjuk jalan |
| **Call Reservation** | Menelepon nomor tujuan (mis. restoran) dan melakukan reservasi — terintegrasi **Twilio** |
| **Open Knowledge** | Pencarian informasi real-time ke internet |
| **Perpajakan** | Knowledge perundang-undangan pajak + simulasi perhitungan |
| **Translation** | Membantu percakapan multilingual |
| **MoM** | Mencatat rapat, menyusun Minutes of Meeting, dan bisa ditanya soal isi rapat |

Ditambah **persona kontekstual**: empatik, sadar lokasi, tahu nama personal, dan sadar waktu — sapaan menyesuaikan pagi/siang/malam. Multi-bahasa.

### Eksperimen & PoC
- **Voice Cloning / Voice Conversion** — cloning suara dari sampel audio.
- **TTS Bahasa Indonesia** — eksperimen training dengan dataset audiobook Indonesia.
- **Computer Vision — Pengukuran Batu Bata di Conveyor** — mendeteksi dan mengukur dimensi batu bata yang bergerak di jalur produksi.
- **Layout-Preserving Document Translation** — menerjemahkan dokumen tanpa mengubah posisi dan layout; hanya teksnya yang berganti. Berbasis **DocLayout model + OCR + penyesuaian bounding box**.
- **Web GIS Smart Analytics — BPBD Jakarta** — PoC pemetaan daerah potensi banjir untuk penanganan bencana.
- **Speech-to-Speech dengan Wake Word — Client UAE** — demo web interaktif dengan aktivasi wake word.
- **AI-Powered Education LMS (demo)** — AI Assistant terintegrasi data trainee dan trainer, mampu memberi analisis performa dan kompetensi keduanya.

---

## Era 5 — Ajari Technologies, Lead AI Engineer (2025)

Awal 2025 diberi amanat sebagai **AI Lead**: koordinasi tim AI internal, PM, divisi lain, dan manajemen. Membagi task, menentukan strategi, mengalokasikan resource personel, mengarahkan dan membimbing tim.

1. **Bappenas — Real-time Transcription + Speaker Recognition** — sistem pencatatan rapat yang tidak hanya menghasilkan transkrip, tapi juga mengenali siapa yang sedang bicara, sehingga notulen terikat langsung ke nama pembicara.
2. **Learning Guideline System** — dibangun bersama tim untuk personalisasi pembelajaran di produk LMS, mencakup beberapa kategori disabilitas belajar, dengan output berupa susunan pembelajaran sampai aktivitas pembelajaran.
3. **Demo AI Assistant Education & Empathic — Ministry of Science and Education Azerbaijan** — assistant yang mampu memberi pemahaman, materi dasar, sekaligus respons empatik.
4. **Demo 4 Jam — Client Kazakhstan** — membangun Frontend + Backend AI Service dalam **4 jam**: transcription, text analysis, analitik anomali, dan sentiment analysis. Input berupa audio, video, maupun teks artikel/berita.
5. **Eksekusi Project Azerbaijan (3 bulan)** — menyusun strategi tim, membagi kerja research, lalu membangun:
   - Sistem **Parse & Index** untuk keseluruhan buku pelajaran Azerbaijan
   - AI Assistant untuk **3 role dengan 3 persona**: student, teacher, parent — masing-masing dengan fitur sendiri
   - **AI Question Generator**
   - **AI Automate Scoring**
6. **Delivery & Koordinasi Lintas Negara** — delegasi dan delivery ke tim Ministry di Azerbaijan, konsolidasi dengan vendor Azerbaijan untuk integrasi sistem, sambil mengatur ritme kerja tim dengan selisih **3 jam** zona waktu.
7. **Strategi Deployment On-Premise** — alokasi GPU, pemilihan model, pemanfaatan **MIG**, alokasi resource antar-service, integrasi dengan pihak Azerbaijan, dan perbaikan berkelanjutan terhadap service yang disediakan.
8. **LearnXpert LnD untuk GITEX 2025** — membagi tim dan merancang sistem AI Onboarding serta AI Assistant untuk kebutuhan demo di GITEX 2025.
9. **NISA V2** — interface baru dan kemampuan reasoning yang lebih komprehensif.
10. **Product Journey LearnXpert LnD (3 bulan)** — masuk sebagai bagian tim Product: research, planning, menyusun journey dan process, membangun mockup design dengan **Figma Make**.
11. **LearnXpert Education — "Garuda" (4 hari, end-to-end)** — demo platform pendidikan skala nasional:
    - Design system + halaman per halaman dari login hingga tiap fitur, dibangun dengan Figma Make
    - **4 role**: student, teacher, parent, government
    - Skenario dan persona bernuansa lokal Indonesia, disusun sendiri
    - Untuk role government: analisis data, rekomendasi, dan **peta talenta** untuk melihat sebaran serta performa pendidikan di Indonesia
12. **LearnXpert Military (4 hari, end-to-end)** — interface dan penyesuaian design bertema militer, skenario disusun bersama tim product, plus fitur **mapping intelligence**: simulasi kesiapan (readiness) kadet terhadap suatu kondisi bencana — sistem menganalisis penyelesaian bencana, kondisi readiness, dan lokasi deployment kadet.

---

## Era 6 — Ajari Technologies, Lead AI Engineer (2026)

> **Tim AI terpilih sebagai tim/divisi terbaik di perusahaan** pada Town Hall 2026.

### Project Kantor
1. **Demo Ketahanan Tambang & Mineral (3 hari, Figma Make)** — AI Assistant dengan analisis dan geolocation. Menampilkan wilayah Indonesia khususnya Kalimantan beserta titik-titik pertambangan, lalu AI menganalisis:
   - Apakah tambang tersebut melanggar AMDAL
   - Apakah bersinggungan dengan hutan lindung
   - Berapa revenue tambang tersebut
   - Berapa potensi cadangan mineral yang belum dieksploitasi jika diuangkan bagi negara
2. **AI Assistant Kementerian Pertahanan** — on-premise, **air-gapped**. Fitur: geolocation intelligence (menunjukkan lokasi saat ditanya), generasi diagram/chart/tabel sebagai hasil analisis, dan teks analisis komprehensif secara streaming real-time.
3. **AI Assistant Kabupaten Probolinggo** — geolocation intelligence, chart & tabel sebagai data analisis, serta streaming text comprehensive. Berbasis data pemerintah kabupaten untuk melihat gap maupun perkembangan daerah.
4. **UAT Leadership — Azerbaijan Ministry** — mengawal, menyusun strategi, dan mengarahkan tim untuk proses UAT komprehensif: membagi task, mengambil keputusan, dan memastikan target UAT terhadap flow sistem terpenuhi.
5. **AI Education Games** — project personal untuk kantor: gamifikasi pembelajaran, di mana suatu materi diubah menjadi beberapa mode interaktif agar anak belajar sambil bermain.
6. **AI Assistant End-to-End (Enterprise)** — dibangun penuh: Frontend, Backend, AI Service, Upload Service, dan Indexing Service.
   - **1 Account 1 Device** — access token acak yang disimpan; jika user login di device lain, token diubah, sehingga sesi lama otomatis logout saat dicek.
   - **Indexing service sebagai microservice** — memisahkan bagian CPU-bound dan IO-bound.
   - **OCR 400 ms per halaman.**
   - **Redis Streams** sebagai message queue antar-worker.
   - **Auto-scaling** berdasarkan observasi antrean Redis.
   - Dibangun dengan bantuan **Claude Code**.

### Project Pribadi
7. **AI Platform Education — MindMap Assistant** — user cukup mengetik apa yang ingin dipelajari, AI membuatkan mindmap pembelajaran. Tiap node berisi materi dan terhubung sampai node akhir sebagai goal. Tiap node punya **XP gamification** yang didapat dari membaca materi dan mengerjakan kuis untuk membuka stage berikutnya. Dibangun dengan bantuan Claude Code.
8. **NISA Next-Gen** — pemanfaatan **Harness Agent**, plus **MCP, skill, persona, dan artefact**:
   - **MCP tools**: AI Education tool, AI Teacher tool, AI Workspace — semuanya menghasilkan artefact seperti edukasi interaktif, worksheet guru, report, dan sheet.
   - **Own Drive** — tiap user punya drive sendiri, bisa mengunggah dokumen apa saja sebagai pusat indexing, lalu *ask document* atau *mention document*.
   - Dibangun end-to-end: Frontend, Backend, AI Service, MCP Service, Upload Service, Indexing Service. Dengan bantuan Claude Code.

---

## Rentang Domain yang Pernah Disentuh

| Domain | Contoh Karya |
|---|---|
| **Speech & Audio** | Whisper acceleration, streaming diarization, code-switching, TTS, voice cloning, speech-to-speech |
| **Agentic AI** | NISA V1 → V2 → Next-Gen, multi-agent routing, MCP, artefact |
| **Document Intelligence** | Layout-preserving translation, Parse & Index buku nasional, OCR 400ms, on-the-fly indexing |
| **Computer Vision** | Face recognition attendance, pengukuran batu bata di conveyor |
| **Geospatial** | Web GIS banjir BPBD, mining & AMDAL Kalimantan, geolocation intelligence Kemenhan & Probolinggo |
| **Education** | LMS, Learning Guideline, Question Generator, Auto Scoring, gamification, mindmap learning |
| **Infrastruktur** | Microservice worker, Redis Streams, K8s, on-premise, air-gapped, GPU/MIG |
| **Frontend & Produk** | Diktein (React), Garuda, Military, design system via Figma Make |

## Sektor Klien

Pemerintahan (Bappenas, Kemenhan, Kabupaten Probolinggo, BPBD DKI), pendidikan (Ministry of Science and Education Azerbaijan), pertahanan, tambang & mineral, kebencanaan, serta klien internasional (Azerbaijan, Kazakhstan, UAE).

---

## Catatan Akurasi

Beberapa hal yang perlu dikonfirmasi ulang sebelum dipublikasikan:
- Tahun pasti masuk & keluar Bahasakita (di sini ditulis perkiraan ± 2022–awal 2024).
- Judul, nama jurnal, dan tahun terbit paper Q2.
- Tahun pasti PIMNAS.
- Nama resmi produk/klien yang boleh disebut publik — beberapa project pemerintahan dan pertahanan mungkin punya batasan NDA.
