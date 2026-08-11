---
title: "Cara Saya Bekerja & Menyelesaikan Masalah"
slug: how-i-think
order: 3
---

# Cara Saya Bekerja & Menyelesaikan Masalah

Ringkasan satu kalimat:

> **Understand deeply, map the system broadly, make the right decision, then execute rapidly.**

---

## 1. Multi-POV sebelum menyentuh kode

Ketika saya diberi challenge, PoC, task, atau project, saya tidak langsung mengeksekusi. Saya melihatnya dari beberapa sudut pandang sekaligus:

- **Sisi teknikal** — arsitekturnya seperti apa, apakah ini realistis dengan resource yang ada
- **Jangka panjang vs jangka pendek** — ini juga yang menentukan **bagaimana cara delivery-nya**. Demo 4 jam dan sistem produksi 3 bulan tidak boleh dibangun dengan cara yang sama.
- **Flow process** — bagaimana data dan keputusan mengalir dari ujung ke ujung
- **Kebutuhan integrasi** — sistem ini akan menempel ke apa, dan apa konsekuensinya
- **User journey** — bagaimana flow ini dirasakan user, supaya experience-nya mudah

Poin terakhir yang paling sering dilewatkan orang teknikal: sistem AI secanggih apa pun tidak bernilai kalau experience-nya membingungkan.

## 2. Kalau masalahnya dalam, pahami dulu akarnya

Untuk masalah yang deep, saya tidak menambal gejala. Urutannya selalu:

1. **Pahami core permasalahannya** — apa yang sebenarnya rusak, bukan apa yang terlihat rusak
2. **Pelajari dulu** mekanismenya
3. **Diskusi** dengan orang yang lebih paham di domain itu (misalnya DevOps untuk perilaku K8s)
4. **Cari insight** — sampai gambarannya benar-benar terang

Contoh nyata dari pola ini:

| Gejala | Respons umum | Yang saya lakukan |
|---|---|---|
| Whisper lambat | Ganti server / tambah GPU | Bongkar codebase, cari bottleneck, pindah ke C engine binding |
| K8s lemot | Scale out, tambah node | Bedah internal behavior K8s: CPU throttling, time slice, time freeze |
| RAG hasilnya jelek | Tuning model / ganti embedding | Perbaiki ekstraksi dokumennya dulu — TOC sampai content — supaya RAG tidak overload |
| Whisper halusinasi | Ganti model | Rule-based filtering yang dipandu metrik WER |

## 3. AI sebagai teman diskusi, bukan mesin ketik

Saya menggunakan AI — Google AI Mode, Gemini, sampai Claude Code — sebagai **teman diskusi yang dalam**. Yang saya cari dari AI:

- Cari tahu dan pahami sesuatu yang baru
- **Best practice flow**-nya bagaimana
- Insight-insight yang belum terpikirkan
- **Pro dan cons**-nya seperti apa
- **Helicopter view**-nya bagaimana

Metode dan pola kerjanya dibahas terpisah di [Cara Saya Memanfaatkan AI](./04-cara-kerja-dengan-ai.md).

## 4. Penasaran, dan tidak menunda rasa penasaran itu

Saya tipe orang yang penasaran. Sering tiba-tiba melempar pertanyaan *one-shot* ke Google AI Mode hanya karena penasaran: proses A-B-C itu sebenarnya bagaimana, kalau case-nya A-B-C hasilnya seperti apa.

Kelihatannya sepele, tapi ini yang membuat saya sudah punya konteks ketika masalah serupa muncul di project nyata. Banyak keputusan arsitektur yang saya ambil cepat justru karena pertanyaan iseng berbulan-bulan sebelumnya.

## 5. Terbiasa dengan pace tinggi dan tekanan

Terbiasa bekerja dengan pace tinggi, di bawah tekanan, termasuk lembur dan kerja tengah malam — dan biasanya di jam-jam itu otak masih memikirkan sistem.

Rekam jejaknya:

| Deliverable | Waktu |
|---|---|
| Demo multimodal transcription & analytics (client Kazakhstan) | **4 jam** |
| PoC NISA — speech-to-speech multi-agent | **1 minggu** |
| Demo Mining & AMDAL Defense AI | **3 hari** |
| LearnXpert Education "Garuda" — 4 role, end-to-end | **4 hari** |
| LearnXpert Military — end-to-end | **4 hari** |

Kecepatan ini bukan improvisasi. Itu hasil dari poin 1 sampai 4: karena sudut pandangnya sudah dipetakan lebih dulu dan konteksnya sudah dikumpulkan jauh sebelum deadline datang.

## 6. Tertarik pada sistem end-to-end

Saya tertarik pada sistem dari awal hingga akhir — **dari sisi user sampai ke teknikal**. Bukan hanya bagian AI-nya.

Praktisnya, dalam satu project saya bisa berpindah peran: merancang UI/UX, membangun frontend, membangun AI service, menyusun arsitektur worker, sampai meriset integrasi hardware. Bukan karena ingin mengerjakan semuanya, tapi karena batas antar-bagian itulah tempat sebagian besar masalah sistem bersembunyi.

---

## Ringkasan sebagai Prinsip

1. **Multi-POV Analysis** — teknikal, user journey, integrasi, urgensi bisnis, jangka pendek, jangka panjang.
2. **Root Cause First** — tidak menambal gejala; bedah sampai batas sistem dan bottleneck sebenarnya ketemu.
3. **System Flow Thinking** — software dilihat sebagai aliran user, data, keputusan, service, latency, infrastruktur, dan feedback loop.
4. **AI as Thinking Partner** — AI dipakai untuk menantang asumsi, membandingkan trade-off, dan mempercepat proses belajar.
5. **High-Pace Execution** — nyaman di siklus delivery bertekanan tinggi dan PoC cepat, tanpa melepas kualitas arsitektur.

> "I don't patch symptoms; I deconstruct the root cause."
