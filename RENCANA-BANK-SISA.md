# Rencana Terjemahan 6 Bank Soal Sisa — My Nahwu Inggris + Arab Penuh

Status: DRAF — belum dikerjakan. Pilot lv1 (330 soal) dikerjakan di tahap 1 (EN)
dan tahap 2 (AR).
Aturan yang sama dengan pilot: teks Arab / id_kalimat / id_lafadz / word TIDAK
berubah; yang diterjemahkan hanya question, options (kecuali istilah nahwu),
correct (bila kata Indonesia), dan explanation. Istilah nahwu tetap
Arab/transliterasi. Setiap bank jadi DUA file paralel `amogenzdb-<db>-en.js`
dan `amogenzdb-<db>-ar.js` di repo `amogenz/Amogenz` db/ dengan nama export
yang SAMA seperti file Indonesia. Loader memilih file `-en` bila bahasa aktif
English, `-ar` bila bahasa aktif Arab, fallback ke file Indonesia bila file
bahasa aktif gagal dimuat. Volume AR per bank kira-kira sevolume EN-nya
(soal yang sama, dua bahasa target).

## Volume terukur (fetch live 2 Des 2026 dari raw.githubusercontent.com)

| # | Bank (db) | File | Kalimat | Soal (langkah) | Urutan |
|---|-----------|------|---------|----------------|--------|
| 1 | shorof | amogenzdb-shorof.js (46 KB) | 27 | 216 | 1 |
| 2 | bina | amogenzdb-bina.js (120 KB) | 21 | 172 | 2 |
| 3 | tasrif | amogenzdb-tasrif.js (143 KB) | 21 | 184 | 3 |
| 4 | alfiyah-isim | amogenzdb-alfiyah-isim.js (125 KB) | 7 | 300 | 4 |
| 5 | alfiyah-fiil | amogenzdb-alfiyah-fiil.js (225 KB) | 7 | 456 | 5 |
| 6 | lv2 (Imrithi) | amogenzdb-lv2.js (252 KB) | 59 | 1007 | 6 |
| | **Total 6 bank** | **~911 KB** | **142** | **2335** | |

Total keseluruhan 7 bank: 2665 soal (lv1 330 + sisa 2335).

## Urutan yang diusulkan

Terkecil dulu (shorof → bina → tasrif → alfiyah-isim → alfiyah-fiil → lv2):
glosarium istilah nahwu matang di bank kecil sebelum menghadapi lv2 yang
paling besar (1007 soal, ~43% dari sisa). Alternatif bila Bos mengutamakan
alur belajar: lv2 dulu (lanjutan langsung lv1 / Imrithi), baru shorof/bina/
tasrif, lalu alfiyah. Keputusan urutan menunggu Bos.

## Estimasi

Skala pilot lv1: 330 soal = 1 batch penerjemahan + review PER BAHASA. Dengan
kecepatan yang sama, perkiraan kasar per bank (hanya sebagai patokan, bukan
janji) — angka di bawah per bahasa (EN saja atau AR saja); total dua bahasa
= 2x:
- shorof (216): ~0,7x pilot
- bina (172): ~0,5x pilot
- tasrif (184): ~0,6x pilot
- alfiyah-isim (300): ~0,9x pilot
- alfiyah-fiil (456): ~1,4x pilot
- lv2 (1007): ~3x pilot
- Total 6 bank: ~7x volume pilot PER BAHASA, ~14x untuk EN + AR.

Setiap bank WAJIB melewati: node --check (.mjs), perbandingan struktur
(jumlah kalimat/langkah/id identik), dan review Bos atas daftar istilah ragu
sebelum file -en/-ar di-push ke repo Amogenz. Daftar istilah ragu AR
(terjemahan istilah penjelasan ke Arab) dibuat terpisah per bank, mengikuti
pola daftar ragu EN — JANGAN mulai bank sisa sebelum daftar ragu EN
diputuskan, supaya tidak mengulang 2.335 soal x 2 bahasa.

## Glosarium (dari pilot lv1 + UI — berlaku untuk semua bank sisa)

Istilah nahwu yang DIPERTAHANKAN (Arab/transliterasi, tidak diterjemahkan):
Isim, Fi'il, Huruf, I'rob, Majrur, Rafa', Nashab, Jarr, Mubtada, Khobar,
Fa'il, Mu'rob, Mabni, Tanwin, Syarah, Santri, Kalam, Lafadz, Dhomir, Amil,
Nawasikh, dan semua istilah sejenis. Nama kitab (Jurumiyah, Imrithi,
Alfiyah, Shorof) tetap. Nama pendek medali dipertahankan sebagai nama diri.

Daftar istilah RAGU yang masih menunggu keputusan Bos (lengkap dengan
konteks + alternatif — JANGAN mulai bank sisa sebelum diputuskan, supaya
tidak mengulang 2.335 soal):
- UI (23 butir): `TERJEMAHAN-UI.md` — yang paling berdampak: nama pangkat
  diterjemahkan atau tidak (dan apakah payload `rankText` ke profil Aksara
  harus tetap Indonesia), tagline "Makin Paham, Makin Tahu." diterjemahkan
  atau tidak, "Kartu" → "Cards" atau "Achievements", ejaan "Nashob" vs
  "Nashab", slang "brey" dipertahankan atau tidak.
- Bank lv1 (18 butir): `hidden_files/i18n/TERJEMAHAN-LV1.md` — yang paling
  berdampak: `Kemurnian` → `Purity` vs `Tajarrud`, `Hapus Huruf` →
  `Deletion of a letter` vs `Hadhf al-harf`, ejaan ganda `Jer`/`Jarr` dan
  `Khabar`/`Khobar` diseragamkan atau dibiarkan, `Djamak` (ejaan lama),
  normalisasi `dhommah`/`dhomah` → `Dhammah`.

Catatan dari pilot: file sumber Indonesia mengandung bug `correct`
"kemurnian" (huruf kecil) vs option "Kemurnian" (kalimat_004 langkah 6)
yang membuat langkah itu tidak pernah bisa dijawab benar bila perbandingan
case-sensitive — file EN menyeragamkan ke `Purity`. Perbaikan file ID
menunggu keputusan Bos (di luar skop i18n).

## Yang tidak berubah

- File bank Indonesia tidak disentuh.
- Default bahasa tetap Indonesia; file -en hanya dimuat bila bahasa aktif English, file -ar hanya bila bahasa aktif Arab.
- Nahwu-OS dan Aksara tidak disentuh.
