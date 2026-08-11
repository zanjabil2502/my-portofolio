---
title: "Cara Saya Memanfaatkan AI dalam Bekerja"
slug: how-i-work-with-ai
order: 4
---

# Cara Saya Memanfaatkan AI dalam Bekerja

Premisnya satu kalimat:

> **Kualitas AI-assisted engineering tidak ditentukan oleh seberapa detail prompt pertama, tapi oleh kecocokan antara jenis task dan pola eksekusi yang dipilih.**

Bagi saya Claude Code bukan autocomplete. Ia adalah co-engineer yang harus **dipilih polanya, diarahkan, dibatasi, dan diverifikasi** sesuai sifat masalahnya.

---

## Bagian 1 — Pattern Selection: memilih pola sebelum menulis prompt

Ini inti dari cara saya bekerja dengan AI. **Sebelum mengetik prompt pertama**, saya bertanya dulu: *task ini termasuk pola yang mana?*

### Tabel pemilihan pola

| Jenis task | Pola yang cocok |
|---|---|
| Setup service atau backend baru, polanya sudah jelas | **Pattern A** — vague, iterasi cepat |
| Keputusan arsitektur, sistem baru, trade-off kompleks | **Pattern B** — brainstorm dulu |
| Project turunan dari family yang sudah ada | **Pattern C** — reference project |
| Butuh pemahaman brand, API, atau riset eksternal | **Pattern D** — pelajari dokumennya dulu |
| Task high-stakes yang sudah dipikirkan matang | **Pattern E.1** — spesifikasi detail di depan |

### Decision tree

```mermaid
flowchart TD
    Q1{"Apakah polanya<br/>sudah standar?"} -->|ya| A["Pattern A:<br/>Vague, iterate"]
    Q1 -->|tidak| Q2{"Apakah ada project<br/>serupa?"}
    Q2 -->|ya| C["Pattern C:<br/>Reference project"]
    Q2 -->|tidak| Q3{"Apakah ada dokumen sumber<br/>(brand / API / riset)?"}
    Q3 -->|ya| D["Pattern D:<br/>Study the doc first"]
    Q3 -->|tidak| B["Pattern B:<br/>Brainstorm first"]
```

### Rule of thumb

Kalau saya **ragu di antara dua baris tabel**, itu justru sinyalnya: task-nya sendiri yang belum jelas. Dalam kondisi itu saya selalu mulai dari **Pattern B — Brainstorm First**, untuk memperjelas sifat masalahnya dulu, baru memilih pola eksekusi.

Jadi decision tree ini berfungsi sebagai **routing mechanism sebelum eksekusi**. Saya tidak langsung memberi instruksi ke Claude — saya menentukan dulu *cara berpikirnya* dan *cara eksekusinya*.

---

## Bagian 2 — Workflow Efektif & Agentic Control

Bagaimana sesi dijalankan setelah polanya terpilih.

### Plan Mode dulu, jangan langsung koding
Tidak pernah langsung menyuruh AI menulis kode. Selalu diawali eksplorasi: membedah struktur file, dependencies, lalu menyusun roadmap langkah demi langkah. Kode baru ditulis setelah rencananya jelas.

### Iteratif dan modular, bukan satu prompt raksasa
Pekerjaan dibagi menjadi fase-fase kecil yang bisa diverifikasi. Prompt raksasa yang berharap keajaiban adalah cara tercepat menghasilkan kekacauan yang harus dibaca ulang seluruhnya.

### Verification gate yang ketat
Setiap output AI wajib melewati sanity check atau pengujian sebelum dianggap selesai. Tidak ada output yang diterima begitu saja.

### Context window management
Saya peka terhadap penurunan kualitas reasoning akibat konteks yang menumpuk. Ketika sesi mulai panjang atau AI mulai berputar-putar, saya melakukan compaction — merangkum state terakhir — lalu me-reset sesi supaya reasoning-nya tetap tajam.

---

## Bagian 3 — Anatomi Prompt & Batasan yang Presisi

Bagaimana satu prompt disusun.

### Struktur yang jelas
Pola yang saya pakai: **Context + Goal + Constraints + Output Format**. Empat komponen ini mengunci arah berpikir AI supaya tidak melebar.

### Negative constraints
Mendefinisikan secara tegas apa yang **tidak boleh** dilakukan. Contoh: *"jangan ubah schema database tanpa konfirmasi"*, *"jangan ganti library A dengan B"*, *"jangan sampai breaking change"*. Batasan negatif seringkali lebih menentukan hasil daripada instruksi positif.

### Role & perspective grounding
Memberi kacamata spesifik sebelum AI berpikir — misalnya *"act as a Principal K8s & Systems Architect"* — supaya kedalaman dan sudut pandang keputusan teknisnya sesuai skala yang dibutuhkan.

---

## Bagian 4 — AI sebagai Cognitive Amplifier

Di luar penulisan kode, AI adalah tempat saya berpikir:

- **Brainstorming & eksplorasi** — menguji hipotesis, memetakan opsi arsitektur, mencari edge case
- **Belajar cepat** — memahami mekanisme baru, best practice, dan pro-cons sebuah pendekatan
- **Helicopter view** — melihat masalah dari atas sebelum turun ke detail
- **One-shot inquiry** — pertanyaan cepat saat penasaran, sering di luar konteks pekerjaan saat itu

Efeknya terlihat langsung pada kecepatan eksekusi: platform end-to-end yang selesai dalam sprint 3–4 hari, dan sistem AI Assistant enterprise (frontend, backend, AI service, upload service, indexing service) yang dibangun dengan bantuan Claude Code — tanpa mengorbankan keputusan arsitektur, karena keputusan itu tetap saya yang pegang.

---

## Referensi

Metodologi ini saya tuliskan lebih lengkap di course yang saya susun sendiri:

- Repo: [`zanjabil2502/claude-code-course`](https://github.com/zanjabil2502/claude-code-course)
- [`03-workflow-efektif.md`](https://github.com/zanjabil2502/claude-code-course/blob/main/content/en/03-workflow-efektif.md) — dasar Bagian 2
- [`07-anatomi-prompt.md`](https://github.com/zanjabil2502/claude-code-course/blob/main/content/en/07-anatomi-prompt.md) — dasar Bagian 3

---

## Posisi yang Ingin Ditegaskan

Saya bukan:
- engineer yang kebetulan memakai AI
- prompt engineer
- vibe coder

Lebih tepat: **AI-augmented systems engineer yang tahu cara memilih, mengarahkan, membatasi, dan memverifikasi eksekusi AI sesuai sifat masalahnya.**
