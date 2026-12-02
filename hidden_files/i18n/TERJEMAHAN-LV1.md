# Terjemahan Bank Soal My Nahwu — Level 1 (Pilot)

- **Sumber:** `https://raw.githubusercontent.com/amogenz/Amogenz/main/db/amogenzdb-lv1.js`
  (diambil 2 Des 2026, 65.558 byte; salinan kerja di `/tmp/amogenzdb-lv1.js`)
- **Hasil:** `~/workspace/my-nahwu/hidden_files/i18n/amogenzdb-lv1-en.js` (69.246 byte)
- **Status:** DRAF LOKAL untuk dicek Bos. Belum di-deploy, belum di-push ke GitHub.
  File bank Indonesia yang asli TIDAK diubah.

## Ringkasan

| Item | Jumlah |
|---|---|
| Kalimat (`id_kalimat`) | 14 (ID = EN, identik) |
| Langkah soal (`steps`) | 330 (ID = EN, identik) |
| `question` diterjemahkan | 330 / 330 |
| `explanation` diterjemahkan | 330 / 330 |
| `options` unik | 133 → 110 dipertahankan verbatim, 23 diterjemahkan |
| `correct` unik | 71 → 60 dipertahankan verbatim, 11 diterjemahkan |
| Langkah dengan ≥1 option terjemahan | 14 dari 330 |

## Verifikasi (semua lolos)

1. `node --check` pada file EN — **OK**.
2. Perbandingan struktur ID vs EN — **0 masalah**:
   - 14 `id_kalimat`, 330 `steps`, semua `id_kalimat` / `id_lafadz` / `word` /
     `teks_kalimat` IDENTIK; nomor langkah identik; semua langkah punya
     `question` + `options` + `correct` + `explanation` yang terisi;
     `correct` selalu ada di dalam `options` (330/330).
3. Format loader dipertahankan: `export const AMOGENZ_DB_LV1 = [` sama persis,
   regex loader `script.js` (`/export\s+const\s+AMOGENZ_DB_[A-Z0-9_]+\s*=\s*([\s\S]*?);?\s*$/`)
   cocok; header komentar dan penanda akhir `/////// 014` + `];` utuh; jumlah
   baris sama (668 = 668).
4. Pemindaian sisa bahasa Indonesia di field `question`/`options`/`correct`/
   `explanation`: **tidak ada yang tertinggal** kecuali istilah nahwu yang
   sengaja dipertahankan (lihat daftar di bawah) dan fragmen Arab. Kata
   `status` yang muncul adalah kata Inggris (ejaan sama dengan Indonesia).

## Contoh sebelum → sesudah (5 langkah)

### 1. kalimat_001 / lafadz_001 (زيد), langkah 1
- Q ID: `Apa jenis kalimat زيد?`
- Q EN: `What type of kalimat is زيد?`
- O: `["Isim", "Fi'il", "Huruf"]` → sama (istilah dipertahankan)
- C: `Isim` → sama
- E ID: `Karena menunjukkan nama orang. Dan semua yang menunjukkan nama termasuk isim`
- E EN: `Because it denotes a person's name. And everything denoting a name is an isim`

### 2. kalimat_001 / lafadz_001 (زيد), langkah 5
- Q ID: `Apa kedudukan I'rob dari lafadz زيد?`
- Q EN: `What is the I'rob position of the lafadz زيد?`
- O: `["Rafa'", "Nashab", "Jarr"]` → sama
- C: `Rafa'` → sama
- E ID: `Berada di awal kalimat sebagai subjek (mubtada'). Dan mubtada itu rafa'`
- E EN: `It is at the beginning of the kalimat as the subject (mubtada'). And a mubtada is rafa'`

### 3. kalimat_002 / lafadz_004 (ه), langkah 4
- Q ID: `Mengapa ه berstatus Mabni?`
- Q EN: `Why does ه have the status of Mabni?`
- O ID: `["Keserupaan dengan huruf", "Karena isim mufrad", "Karena amil"]`
- O EN: `["Resemblance to a huruf", "Because it is an isim mufrad", "Because of the amil"]`
- C ID: `Keserupaan dengan huruf` → C EN: `Resemblance to a huruf`
- E ID: `Dhomir menyerupai huruf dalam segi jumlah hurufnya.`
- E EN: `A dhomir resembles a huruf in terms of its number of letters.`

### 4. kalimat_004 / lafadz_010 (يَحْضُرْ), langkah 6
- Q ID: `Apa alasan يَحْضُرْ dihukumi Rafa'?`
- Q EN: `What is the reason يَحْضُرْ is judged Rafa'?`
- O ID: `["Amil Jazm", "Kemurnian", "Bentuk Fi'il"]`
- O EN: `["Amil Jazm", "Purity", "Fi'il form"]`
- C ID: `kemurnian` → C EN: `Purity` (lihat "Bug sumber" di bawah)
- E ID: `sunyi dari amil jazm dan amil nawasib.`
- E EN: `Free of a jazm amil and nawasib amils.`

### 5. kalimat_007 / lafadz_020 (مُجْتَهِدَانِ), langkah 2
- Q ID: `Apa tanda/alasan مُجْتَهِدَانِ disebut Isim?`
- Q EN: `What is the sign/reason مُجْتَهِدَانِ is called an Isim?`
- O ID: `["Al (diperkirakan)", "Isnad", "Mutsanna"]`
- O EN: `["Al (estimated)", "Isnad", "Mutsanna"]`
- C: `Isnad` → sama
- E ID: `Disandarkan pada mubtada.`
- E EN: `It is attributed to the mubtada.`

## Daftar RAGU — butuh keputusan Bos

Terjemahan di bawah ini adalah pilihan paling aman; Bos bisa ganti dengan
alternatif yang dicantumkan.

1. **`Kemurnian` → `Purity`** — kalimat_004 / lafadz_010 langkah 6, alasan
   يَحْضُرْ dihukumi Rafa'; opsi lain `Amil Jazm`, `Bentuk Fi'il`; penjelasan:
   "sunyi dari amil jazm dan amil nawasib". Maksudnya fi'il mudhori' yang
   "murni"/bebas dari amil. Alternatif: `Being free (of amils)`, `Tajarrud`.
2. **`Hapus Huruf` → `Deletion of a letter`, `Hapus Nun` → `Deletion of the nun`**
   — kalimat_004 langkah 7, pilihan tanda i'rob fi'il mudhori'. Istilah
   aslinya *hadzf harf al-'illah* / *hadzf an-nun*. Alternatif transliterasi:
   `Hadhf al-harf`, `Hadhf an-nun`.
3. **`Al (diperkirakan)` → `Al (estimated)`** — kalimat_007 / lafadz_020
   langkah 2, opsi tanda isim. `diperkirakan` = *muqaddar* (Al yang
   diperkirakan ada). Alternatif: `Al (implied)`.
4. **`Asal` → `Origin`** — kalimat_010 / lafadz_026 langkah 6, alasan Kaana
   mabni 'ala fathi; penjelasan: "Mabni fathah karena tidak ada sebab
   perubahan." Maksudnya hukum asal. Alternatif: `Its original ruling`,
   `By origin`.
5. **`Sesuai pendengaran` → `According to what is heard (sama'i)`** —
   kalimat_006 / lafadz_016 langkah 8, opsi alasan tanda mabni 'ala sukun.
   Alternatif: cukup `Sama'i`.
6. **`Dikhofadhkan oleh 'min'` → `Made jarr by 'min'`** — opsi alasan jarr.
   `dikhofadhkan` = di-jarr-kan (bahasa Arab yang di-Indonesia-kan).
   Alternatif: `Jarred by 'min'`.
7. **`Bentuk Fi'il` → `Fi'il form`** — kalimat_004 langkah 6, opsi bersanding
   dengan `Purity`. Maksudnya kurang jelas ("karena bentuk fi'ilnya"?).
   Alternatif: `Because of the fi'il form`.
8. **`Bentuk aslinya` → `Its original form`** — kalimat_002 / lafadz_004
   langkah 8, alasan tanda mabni 'ala dhommi; penjelasan: "Mabni berdasarkan
   pendengaran dari orang Arab." Yang dimaksud mungkin harakat asli dhomir.
   Alternatif: `Its original harakah`.
9. **`Karena asalnya` → `Because of its origin`** — kalimat_006 langkah 8,
   opsi alasan tanda mabni 'ala sukun. Sama seperti no. 4.
10. **`Sesuai lafadz` → `According to its lafadz`** — kalimat_014 / lafadz_039
    langkah 8, alasan tanda mabni 'ala dhommi. Alternatif: `According to its
    pronunciation/form`.
11. **`Karena asli` → `Because it is original`** — kalimat_003 / lafadz_007
    langkah 6, alasan Kaana mabni; maksudnya hukum asal fi'il madhi.
    Alternatif: `Because of its original ruling`.
12. **`Tidak menerima tanda isim/fi'il` → `Does not accept the signs of isim/fi'il`**
    — opsi tanda/alasan huruf. Terjemahan harfiah; maksudnya mungkin "tidak
    menerima tanda isim maupun fi'il". Alternatif: `Accepts neither the isim
    nor the fi'il signs`.
13. **Ejaan ganda `Jer` vs `Jarr`** — sumber memakai keduanya (`Jer`,
    `Jer (Idhofah)`, `Huruf Jer` vs `Jarr`). Dipertahankan apa adanya.
    Keputusan: samakan semua ke `Jarr`, atau biarkan?
14. **Ejaan ganda `Khabar` vs `Khobar`** — keduanya dipertahankan apa adanya.
    Keputusan: samakan ke satu ejaan, atau biarkan?
15. **`Djamak`** — ejaan lama dari `Jamak`, dipertahankan apa adanya.
    Keputusan: samakan ke `Jamak`, atau biarkan?
16. **Normalisasi `dhommah`/`dhomah` → `Dhammah`** — sumber memakai `Dhammah`,
    `Dhommah`, `dhommah`, `dhomah` untuk satu istilah yang sama; di file EN
    diseragamkan ke `Dhammah`/`dhammah`. Mohon konfirmasi.
17. **`Isnad`, `Isnad/Makna`, `Tanwin/Makna`** — dipertahankan sebagai istilah.
    `Makna` di sini = "makna" sebagai tanda isim. Alternatif: terjemahkan
    `Makna` → `Meaning` pada opsi tersebut?
18. **`hal/istiqbal`** — pada "Fi'il yang menunjukkan hal/istiqbal" diterjemahkan
    "A fi'il denoting the present/future (hal/istiqbal)". Alternatif: terjemah
    penuh tanpa mempertahankan `hal`.

## Istilah nahwu yang DIPERTAHANKAN (tidak diterjemahkan)

Isim, Fi'il, Huruf, I'rob, Majrur, Rafa', Nashab, Jarr (dan ejaan sumber `Jer`),
Mubtada, Khobar / Khabar, Fa'il, Mu'rob, Mabni, Tanwin, Dhomir, Isim Mufrad,
Isim Mutsanna, Isim Isyarah, Isim Maushul, Isim Syarat, Isim Dhomir, Isim Inna,
Isim Kaana, Khabar Inna, Khabar Kaana, Khabar Tsani, Maf'ul Bih, Naibul Fa'il,
Mudhof Ilaih, Harf Jer, Huruf Jer, Huruf Mudhoro'ah, Amil, Amil Jazm, Awamil,
Mauqi', Makna, Qod, Sin, Ta' Ta'nits, Fi'il Madhi, Fi'il Mudhori', Fi'il Amr,
Shahihul Akhir, Mu'tal Akhir, Af'alul Khomsah, Asmaul Khomsah, Jamak Taksir,
Jamak Muannas Salim, Jamak Muzakkar Salim, Jamak Salim, Jamak, Mutsanna,
Djamak, Nida', Idhofah, Na'at, Taukid, Badal, Hal, Zhoraf, Tajarrud, Jazm,
Dhammah, Fathah, Kasrah, Sukun, Alif, Wawu, Ya', Nun, Isnad, Ghoiru Munsharif,
Alam, Alamiyah, 'Adl, Uzmah, Nawasikh, Jurumiyah, Ma'rifati 'Alamatil I'rob,
Mabni 'ala Fathi / Sukun / Dhommi / Kasri, Fi mahalli Rafa' / Nashab / Jarr,
Laa mahalla lahu, Sama'i / Simai, Isim Ghoiru Munsharif, Isim Mutamakkin,
Isim Mabni, Isim Jamak, Isim Sifat, Lafadz Jalalah, Al-Ta'rif, Alif Lam,
Sifat Huruf / Sifat Isim / Sifat Fi'il, Kaidah Huruf / Kaidah Isim /
Kaidah Fi'il, lafadz, kalimat, jumlah (dalam `jumlah ismiyah`), sifat,
hal (dalam `hal/istiqbal`), akhir (dalam `shahihul akhir` / `mu'tal akhir`).

Catatan: `kalimat`, `lafadz`, `jumlah`, `sifat`, `hal`, `akhir` dipertahankan
sesuai pola contoh tugas ("What type of kalimat is زيد?") — kata-kata ini
adalah istilah teknis dalam konteks bank soal, bukan bahasa Indonesia umum.

## Typo sumber yang dinormalisasi HANYA di file EN (file ID tidak disentuh)

- `khusu` → `special` ("tanda khusu kalimat isim")
- `provesi` → `profession` ("nama provesi")
- `mu'rab` → `mu'rob`
- `rofa'` → `rafa'`
- `rqfa'` → `rafa'` (pada pertanyaan "Mengapa tanda rqfa'nya menggunakan Dhammah?")
- `shihul akhir` → `shahihul akhir`
- `dijerrkan` → `made jarr`
- `dhomah` / `dhommah` → `dhammah` / `Dhammah`
- `lafafz` → `lafadz` (pada pertanyaan, diterjemahkan sebagai "lafadz")
- Spasi ganda / spasi akhir pada beberapa kalimat dibersihkan di EN.

## Bug sumber yang ditemukan (di file ID, TIDAK diperbaiki di sana)

- **kalimat_004 / lafadz_010 langkah 6:** `correct` tertulis `"kemurnian"`
  (huruf kecil) sedangkan option-nya `"Kemurnian"` (huruf besar). Bila aplikasi
  membandingkan secara case-sensitive, langkah ini **tidak pernah bisa dijawab
  benar** di versi Indonesia. Di file EN, keduanya diseragamkan ke `Purity`
  sehingga `correct` ∈ `options`. Perbaikan file ID diserahkan ke koordinator/
  Bos (di luar skop tugas ini).

## Yang tidak dikerjakan

- Bank soal level 2–7 TIDAK diterjemahkan (sesuai skop: pilot Level 1 saja).
- UI (`index.html` / `script.js`, ~134 label + ~124 string) TIDAK diterjemahkan
  (skop tahap ini hanya bank soal Level 1).
- Tidak ada push ke GitHub, tidak ada deploy.
- Tidak ada perubahan pada file bank Indonesia yang asli.
