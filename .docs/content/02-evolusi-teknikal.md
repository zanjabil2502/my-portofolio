---
title: "Evolusi Teknikal — Apa yang Saya Pelajari dan Kenapa Berubah"
slug: technical-evolution
order: 2
period: "2019 – 2026"
---

# Evolusi Teknikal

Ini bukan daftar tool yang pernah dipakai. Ini catatan **kenapa saya berpindah abstraksi** — tiap fase lahir karena saya menemukan batas dari pendekatan fase sebelumnya.

Benang merahnya satu: *memahami kelemahan pendekatan yang sedang dipakai, lalu pindah ke abstraksi yang lebih tepat.*

---

## Fase 1 — Fondasi Fisika & Signal Processing (2019 – 2022)

**Fokus:** Memahami sifat sinyal dan sistem sebelum memahami model.

Berangkat dari Teknik Fisika, bukan Informatika. Konsekuensinya: saya tidak pernah punya kemewahan untuk memperlakukan AI sebagai black box. Yang saya pelajari duluan justru **apa yang terjadi pada data sebelum data itu masuk ke neural network**.

**Yang dipelajari:**
- Karakteristik sinyal akustik, ekstraksi fitur, dan preprocessing audio
- PCA sebagai dimensionality reduction & feature extraction — memisahkan sumber suara tanpa deep learning
- Matematika sistem kontrol: LQR, model reference control
- Arsitektur CNN, 1D-CNN, RNN, dan pre-trained model (PANNs) untuk domain biomedis

**Yang membentuk cara berpikir:**
Segmentasi suara batuk pada Tugas Akhir dikerjakan dengan signal processing murni **sebelum** neural network dilibatkan. Dari situ terbentuk kebiasaan yang tidak pernah hilang: *pahami datanya dulu, baru pilih modelnya.*

**Batas yang ditemukan:** Model yang akurat di notebook tidak berarti apa-apa kalau tidak bisa jalan sebagai sistem.

---

## Fase 2 — Software Engineering & On-Premise Systems (2023)

**Fokus:** `model.predict()` bukan produk. Model AI itu berat dan butuh arsitektur sistem yang efisien.

Latar belakang saya bukan software engineering maupun informatika. Fase ini adalah proses jembatan yang saya kejar sendiri.

**Yang dipelajari:**
- **Concurrency** — threading, async, dan semaphore sebagai konsep programming, bukan sekadar sintaks. Kapan pakai yang mana, dan kenapa.
- **Membangun API dan service** dari nol — bukan script, tapi service yang harus hidup terus
- **Datastore** — Redis sebagai message queue, MongoDB sebagai status store
- **Low-level acceleration** — membedah bottleneck Python vanilla, lalu memanfaatkan library berbasis C engine (`faster-whisper`, `CTranslate2`) untuk memangkas latency inference

**Yang paling berkesan:** menangani sistem **on-premise**. Mengukur kinerja riil sistem, mencari batas maksimum resource dan performance, stress test, dan monitoring resource. Di sinilah saya benar-benar merasakan bahwa software berjalan di atas hardware fisik dengan batas yang nyata — dan latar belakang fisika saya justru terpakai di sini.

**Batas yang ditemukan:** Sistem sudah stabil, tapi AI-nya masih pasif. Bisa mentranskripsi, belum bisa bertindak.

---

## Fase 3 — ReAct Agent, Function Tool Calling & Event-Driven Streaming (2024)

**Fokus:** Dari model yang menjawab, ke agent yang bertindak.

**Arsitektur agent saat itu:**
- **ReAct Agent** (Reasoning + Acting) sebagai pola dasar
- **Function Tool Calling** untuk memberi agent kemampuan nyata
- **Multi-routing Agent** — satu router yang melempar niat pengguna ke agent spesifik (Maps, Call, Tax, MoM, Translation, Open Knowledge)

**Transport & session:**
Mengoptimalkan komunikasi via **Socket.IO** dengan session handling dan streaming input–output dua arah. Untuk speech-to-speech, latensi persepsi adalah produk itu sendiri — kalau delay-nya terasa, seluruh ilusi percakapan runtuh.

**Yang dipelajari secara paralel:** multimodal. Vision (conveyor, face recognition), spatial (Web GIS), dan document intelligence (DocLayout + OCR + bounding box) masuk di tahun yang sama.

**Batas yang ditemukan:** ReAct memberi kebebasan, tapi alurnya sulit ditebak dan sulit di-trace. Ketika satu use case gagal, sulit tahu di titik mana reasoning-nya melenceng. Dan tidak ada cara menjalankan beberapa langkah secara paralel.

---

## Fase 4 — Workflow Graph Agent, Parallel Execution & Multilingual Indexing (2025)

**Fokus:** Kontrol dan observability. Pergeseran dari ReAct ke Workflow Graph Agent.

Pergeseran ini terjadi **justru setelah saya memahami betul cara kerja Function Tool Calling**. Semakin paham mekanismenya, semakin jelas bahwa alur agent sebaiknya dirancang eksplisit, bukan diserahkan ke model.

**Apa yang didapat dari Workflow Graph Agent:**

1. **Kebebasan developer merancang agent** — alur ditentukan, bukan ditebak.
2. **Parallel function call** — ini keuntungan terbesarnya. Proses seperti **guardrail, intent classification, dan extract metadata bisa jalan bersamaan dalam satu pass**, bukan berurutan. Processing time turun drastis.
3. **Kontrol alur process dan alur sistem** — bisa memastikan state transition yang aman.
4. **Trace process jadi mudah** — ketika ada yang salah, jelas node mana yang bermasalah.

Sepanjang 2025 fokusnya adalah mengoptimalkan workflow agent ini.

**Di sisi data:**
Fokus pada **RAG indexing** — khususnya ekstraksi dokumen kompleks agar menghasilkan format yang sesuai. Catatan jujur: fokus pada RAG-nya sendiri tidak terlalu dalam; yang benar-benar digarap adalah **multilingual extraction and indexing document** (kebutuhan project Azerbaijan: memproses seluruh buku pelajaran nasional).

**Di sisi infrastruktur:**
Masuk ke strategi deployment on-premise — alokasi GPU, **MIG (Multi-Instance GPU)**, dan alokasi resource antar-service.

**Batas yang ditemukan:** **Deterministic flow.** Agent jadi sangat bergantung pada alur yang dibuat developer. Artinya tiap use case harus punya jalur flow-nya sendiri sampai end node. Setiap kebutuhan baru = jalur baru. Tidak scalable secara desain.

---

## Fase 5 — Harness Agent, K8s Performance & On-the-Fly Indexing (2026)

**Fokus:** Mengatasi deterministic flow, dan turun lagi ke lapisan infrastruktur.

### Harness Agent — graph + loop

Solusi atas deterministic flow adalah **harness agent dengan kemampuan graph dan loop process**. Struktur graph tetap ada untuk kontrol, tapi loop memberi ruang agent menentukan langkah berikutnya sendiri — tanpa harus punya jalur pre-defined untuk setiap use case.

**Human-in-the-Loop (HITL)** menjadi bagian dari desain, bukan tambalan: agent bisa meminta konteks tambahan pada user query, atau menanyakan feedback ke user saat ambigu.

### Artefact System

Concern berikutnya: **artefak yang dihasilkan assistant**. Bukan sekadar teks jawaban, tapi dokumen atau platform interaktif yang bisa dimainkan user. Ini yang mendorong lahirnya MCP tools (AI Education tool, AI Teacher tool, AI Workspace) yang masing-masing menghasilkan artefact berbeda.

Ditambah **MCP, skill, dan persona** sebagai standar cara agent memperluas kemampuannya.

### Systems Performance di Kubernetes

Karena concern terhadap efektivitas dan efisiensi sistem, saya banyak berdiskusi dengan DevOps soal perilaku K8s. Yang dipelajari:

- **Time slice, time freeze, dan CPU throttling** terhadap penggunaan vCPU dalam K8s
- **Efek multiprocessing / multi-worker dalam satu node** — temuannya: lebih baik **satu worker per service, tapi dipecah menjadi microservice**, daripada menumpuk banyak worker dalam satu container
- **Pembedaan CPU-bound, GPU-bound, dan IO-bound** — dari titik ini saya bisa membedah suatu proses menjadi microservice worker, dan tahu persis **titik mana yang perlu di-scaling**

Buahnya konkret: indexing service yang memisahkan CPU-bound dan IO-bound, Redis Streams sebagai message queue antar-worker, dan auto-scaling berdasarkan observasi antrean.

### On-the-Fly Indexing

Ekstraksi dan indexing komprehensif **dari TOC hingga content**, dengan syarat: resource murah dan cepat, karena kebutuhannya on-the-fly. Hasilnya OCR **400 ms per halaman**.

### AI sebagai akselerator

Di 2026 ini Claude Code sangat membantu — bukan untuk mengetik kode, tapi untuk **meningkatkan proses brainstorming, eksplorasi, dan belajar**. Detailnya ada di dokumen [Cara Saya Bekerja dengan AI](./04-cara-kerja-dengan-ai.md).

---

## Ringkasan Pergeseran

| Fase | Tahun | Abstraksi | Batas yang mendorong pindah |
|---|---|---|---|
| 1 | 2019–2022 | Signal processing & model | Model akurat ≠ sistem yang jalan |
| 2 | 2023 | Service, concurrency, on-prem | Sistem stabil tapi AI masih pasif |
| 3 | 2024 | ReAct + Function Tool Calling | Alur tak terduga, sulit di-trace, tak bisa paralel |
| 4 | 2025 | Workflow Graph Agent | Deterministic flow — tiap use case butuh jalur sendiri |
| 5 | 2026 | Harness Agent (graph + loop) + HITL | *sedang berjalan* |

## Pola yang Terlihat

1. **Selalu turun satu lapisan.** Whisper lambat → bongkar codebase, bukan tambah server. K8s lemot → bedah CPU throttling, bukan tambah node. RAG berat → perbaiki ekstraksinya dulu, bukan tuning model.
2. **Kelemahan pendekatan lama yang menentukan arah berikutnya**, bukan tren. Pindah dari ReAct ke Graph karena butuh trace dan paralel. Pindah dari Graph ke Harness karena determinisme jadi beban.
3. **Software dan hardware tidak pernah dipisah.** Latar belakang fisika membuat GPU sizing, MIG, CPU throttling, dan I/O boundary terasa seperti persoalan yang sama dengan sistem fisik.
