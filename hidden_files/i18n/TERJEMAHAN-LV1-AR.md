# Terjemahan Bank Soal My Nahwu — Level 1 (Arab)

- **Sumber:** `https://raw.githubusercontent.com/amogenz/Amogenz/main/db/amogenzdb-lv1.js`
  (diambil 2 Des 2026, 65.558 byte; salinan kerja di `/tmp/amogenzdb-lv1.js`)
- **Hasil:** `~/workspace/my-nahwu/hidden_files/i18n/amogenzdb-lv1-ar.js` (81.898 byte)
- **Pola acuan:** `amogenzdb-lv1-en.js` + `TERJEMAHAN-LV1.md` (pilot Inggris)
- **Status:** DRAF untuk dicek Bos. Di-push ke repo `amogenz/Amogenz`
  (`db/amogenzdb-lv1-ar.js`, branch `main`) agar bisa dipakai tahap 2 i18n;
  situs My Nahwu belum di-deploy dengan bank ini (live masih 1.1.4).
  File bank Indonesia yang asli TIDAK diubah.

## Keputusan paling besar (baca dulu)

File Inggris mempertahankan istilah nahwu sebagai transliterasi Latin
(`Rafa'`, `Isim`, `Mubtada`) karena bahasa Inggris tidak punya padanan
aksara Arab. **File Arab ini menulis SEMUA istilah nahwu dalam bentuk Arab
aslinya** (`الرفع`، `الاسم`، `المبتدأ`، `التنوين`، `الضمة` …) — sesuai
perintah tugas ("istilah nahwu tetap bentuk Arab aslinya"). Dampaknya:

- Ejaan ganda sumber menyatu dengan sendirinya: `Jer`/`Jarr` → `الجر`,
  `Khabar`/`Khobar` → `الخبر`, `Djamak`/`Jamak` → `الجمع`,
  `Dhammah`/`Dhommah`/`dhommah` → `الضمة`, `Sama'i`/`Simai` → `سماعي`,
  `Nida`/`Nida'` → `النداء`, `Fi mahalli rafa'`/`Rafa'` → `في محل رفع`.
- `kalimat` (artinya "kata" di bank ini) → `الكلمة`, `lafadz` → `اللفظ`,
  `kata` → `كلمة`, `jumlah ismiyah` → `الجملة الاسمية`.
- Alternatif yang DITOLAK untuk draf ini (bila Bos lebih suka, ganti):
  pertahankan transliterasi Latin seperti file -en. Lihat butir RAGU no. 1.

## Ringkasan

| Item | Jumlah |
|---|---|
| Kalimat (`id_kalimat`) | 14 (ID = AR, identik) |
| Langkah soal (`steps`) | 330 (ID = AR, identik) |
| `question` diterjemahkan | 330 / 330 (36 pola template) |
| `explanation` diterjemahkan | 330 / 330 (278 unik) |
| `options` unik | 133 → 111 istilah ditulis Arab aslinya, 22 frasa Indonesia diterjemahkan |
| `correct` unik | 71 → seluruhnya Arab (termasuk perbaikan bug `kemurnian`, lihat bawah) |
| Langkah dengan huruf Latin tersisa di field terjemahan | 0 dari 330 |

## Verifikasi (semua lolos)

1. `node --check` pada file AR (sebagai `.mjs`) — **OK**.
2. Perbandingan struktur ID vs AR — **0 masalah**:
   - 14 `id_kalimat`, 330 `steps`, semua `id_kalimat` / `id_lafadz` / `word` /
     `teks_kalimat` IDENTIK; nomor langkah identik; semua langkah punya
     `question` + `options` + `correct` + `explanation` yang terisi;
     `correct` selalu ada di dalam `options` (**330/330**).
3. Format loader dipertahankan: `export const AMOGENZ_DB_LV1 = [` sama persis,
   regex loader `script.js` cocok; header komentar dan penanda akhir
   `/////// 014` + `];` utuh; jumlah baris sama (667 = 667); diff vs sumber
   tepat 330 baris (satu per langkah) dan semuanya baris langkah — tidak ada
   baris lain yang tersentuh.
4. Pemindaian sisa huruf Latin di field `question`/`options`/`correct`/
   `explanation`: **tidak ada yang tertinggal** (0 temuan).

## Contoh sebelum → sesudah (5 langkah, sejajar contoh file -en)

### 1. kalimat_001 / lafadz_001 (زيد), langkah 1
- Q ID: `Apa jenis kalimat زيد?`
- Q AR: `ما نوع الكلمة زيد؟`
- O: `["Isim", "Fi'il", "Huruf"]` → `["الاسم", "الفعل", "الحرف"]`
- C: `Isim` → `الاسم`
- E ID: `Karena menunjukkan nama orang. Dan semua yang menunjukkan nama termasuk isim`
- E AR: `لأنه يدل على اسم شخص. وكل ما يدل على اسم فهو اسم.`

### 2. kalimat_001 / lafadz_001 (زيد), langkah 5
- Q ID: `Apa kedudukan I'rob dari lafadz زيد?`
- Q AR: `ما المحل الإعرابي للفظ زيد؟`
- O: `["Rafa'", "Nashab", "Jarr"]` → `["الرفع", "النصب", "الجر"]`
- C: `Rafa'` → `الرفع`
- E ID: `Berada di awal kalimat sebagai subjek (mubtada'). Dan mubtada itu rafa'`
- E AR: `يقع في أول الكلمة مبتدأً. والمبتدأ مرفوع.`

### 3. kalimat_002 / lafadz_004 (ه), langkah 4
- Q ID: `Mengapa ه berstatus Mabni?`
- Q AR: `لماذا ه مبني؟`
- O ID: `["Keserupaan dengan huruf", "Karena isim mufrad", "Karena amil"]`
- O AR: `["مشابهة الحرف", "لأنه اسم مفرد", "بسبب العامل"]`
- C ID: `Keserupaan dengan huruf` → C AR: `مشابهة الحرف`
- E ID: `Dhomir menyerupai huruf dalam segi jumlah hurufnya.`
- E AR: `يشبه الضمير الحرف في عدد حروفه.`

### 4. kalimat_004 / lafadz_010 (يَحْضُرْ), langkah 6 — LANGKAH BUG
- Q ID: `Apa alasan يَحْضُرْ dihukumi Rafa'?`
- Q AR: `ما سبب حكم يَحْضُرْ بالرفع؟`
- O ID: `["Amil Jazm", "Kemurnian", "Bentuk Fi'il"]`
- O AR: `["عامل الجزم", "التجرد", "صيغة الفعل"]`
- C ID: `kemurnian` (huruf kecil, BUG) → C AR: `التجرد` (lihat "Bug sumber")
- E ID: `sunyi dari amil jazm dan amil nawasib.`
- E AR: `خالٍ من عامل الجزم وعوامل النصب.`

### 5. kalimat_007 / lafadz_020 (مُجْتَهِدَانِ), langkah 2
- Q ID: `Apa tanda/alasan مُجْتَهِدَانِ disebut Isim?`
- Q AR: `ما العلامة أو السبب في كون مُجْتَهِدَانِ اسمًا؟`
- O ID: `["Al (diperkirakan)", "Isnad", "Mutsanna"]`
- O AR: `["أل (مقدَّرة)", "الإسناد", "المثنى"]`
- C: `Isnad` → `الإسناد`
- E ID: `Disandarkan pada mubtada.`
- E AR: `يُسند إلى المبتدأ.`

## Pola pertanyaan (36 template)

| Pola ID | Pola AR |
|---|---|
| `Apa jenis kalimat W?` | `ما نوع الكلمة W؟` |
| `Apa alasan lafadz W termasuk Isim?` | `ما سبب كون لفظ W اسمًا؟` |
| `Apa alasan W dihukumi Rafa'/Nashab/Jarr?` | `ما سبب حكم W بالرفع/بالنصب/بالجر؟` |
| `Apa alasan W dihukumi Mabni 'ala Fathi/Sukun?` | `ما سبب حكم W بالبناء على الفتح/على السكون؟` |
| `Apa alasan W dihukumi Fi mahalli Rafa'/Nashab?` | `ما سبب حكم W بكونه في محل رفع/نصب؟` |
| `Apa I'rob dari lafadz W?` | `ما إعراب لفظ W؟` |
| `Apa kedudukan I'rob dari lafadz W?` | `ما المحل الإعرابي للفظ W؟` |
| `Apa kedudukan I'rob/Mabni kata W?` | `ما موقع الإعراب أو البناء لكلمة W؟` |
| `Apa tanda I'rob rofa pada lafadz W?` | `ما علامة إعراب الرفع في لفظ W؟` |
| `Apa tanda I'rob/Mahal I'rob pada (lafadz) W?` | `ما علامة الإعراب أو محل الإعراب في (لفظ) W؟` |
| `Apa tanda/alasan W disebut Isim/Fi'il/Huruf?` | `ما العلامة أو السبب في كون W اسمًا/فعلًا/حرفًا؟` |
| `Apa tandanya lafafz W termasuk kalimat Isim?` | `ما العلامة على أن لفظ W اسم؟` |
| `Apakah status W Mu'rob atau Mabni?` | `هل W معرب أم مبني؟` |
| `Lafadz W itu Mu'rob atau Mabni?` / `lafadz W itu statusnya …?` | `هل لفظ W معرب أم مبني؟` |
| `Mengapa lafadz W dihukumi Mu'rob?` | `لماذا حُكم على لفظ W بأنه معرب؟` |
| `Mengapa tandanya menggunakan X?` | `لماذا علامته X؟` (X = الضمة/الفتحة/الكسرة/الألف/البناء على الضم/… ) |
| `Mengapa tandanya menggunakan Laa mahalla lahu?` | `لماذا علامته أنه لا محل له؟` |
| `Mengapa tandanya menggunakan Laysa lahu mahallun?` | `لماذا علامته أنه ليس له محل؟` |
| `Mengapa W berstatus Mu'rob/Mabni?` | `لماذا W معرب/مبني؟` |
| `Mengapa W tidak boleh tanwin?` | `لماذا لا يجوز تنوين W؟` |
| `lafafz W termasuk kalimat apa ?` | `لفظ W من أي نوع من الكلمة؟` |

Catatan: kata Latin `wajib` yang terselip di 7 pertanyaan kalimat_013
(diulang dari sumber; field `word`-nya sendiri sudah Arab: `واجب`)
ditulis `واجب` di pertanyaan AR. Typo sumber `lafafz`, `rqfa'`,
`rofa` diperbaiki di AR mengikuti maksudnya.

## Daftar RAGU — butuh keputusan Bos

Pilihan di bawah ini adalah yang paling aman menurut kaidah; Bos bisa ganti
dengan alternatif yang dicantumkan.

1. **Istilah nahwu aksara Arab vs transliterasi Latin dipertahankan** —
   keputusan terbesar file ini (lihat atas). Dipilih aksara Arab
   (`الرفع`، `الاسم`، `المبتدأ` …). Alternatif: pertahankan `Rafa'`,
   `Isim`, `Mubtada` seperti file -en (Latin bercampur di kalimat Arab).
2. **`Kemurnian` → `التجرد`** — kalimat_004 / lafadz_010 langkah 6.
   `التجرد` adalah istilah nahwu baku (fi'il mudhari' yang sunyi dari
   amil nawashib/jawazim), jadi `correct` dan `options` diseragamkan ke
   bentuk ini. File -en memilih `Purity`; alternatif AR: `الخلو من العوامل`.
3. **`Al` (opsi tunggal) → `أل`** — sebagai nama أداة التعريف. Alternatif: `ال`.
4. **`Karena asli` → `لأنه على أصله`** vs **`Karena asalnya` → `بسبب أصله`** —
   dua opsi sumber yang mirip maknanya, dibedakan terjemahannya.
   Maksud sumber kurang jelas (keduanya alasan mabni 'ala fathah Kaana).
   Alternatif: samakan keduanya ke `بسبب أصله`.
5. **`Asal` → `الأصل`** — kalimat_010 / lafadz_026 langkah 6, alasan Kaana
   mabni 'ala fathi; maksudnya hukum asal. Alternatif: `الحكم الأصلي`.
6. **`Bentuk Fi'il` → `صيغة الفعل`** — kalimat_004 langkah 6, opsi
   bersanding dengan `التجرد`. Maksudnya kurang jelas ("karena bentuk
   fi'ilnya"?). Alternatif: `شكل الفعل`.
7. **`Bentuk aslinya` → `صورته الأصلية`** — kalimat_002 / lafadz_004
   langkah 8, alasan tanda mabni 'ala dhommi. Alternatif: `حركته الأصلية`
   (bila yang dimaksud harakat asli dhomir).
8. **`Al (diperkirakan)` → `أل (مقدَّرة)`** — kalimat_007 / lafadz_020
   langkah 2, opsi tanda isim. `diperkirakan` = *muqaddar* (Al yang
   diperkirakan ada). Alternatif: `أل (مضمرة)`.
9. **`Sesuai pendengaran` → `وفق السماع`**; **`Sama'i`/`Simai` → `سماعي`** —
   ketiganya dirujuk ke سماع. Alternatif: `وفق ما سُمع`.
10. **`Dikhofadhkan oleh 'min'` → `مجرور بـ«من»`** — opsi alasan jarr.
    `dikhofadhkan` = di-jarr-kan (bahasa Arab yang di-Indonesia-kan).
11. **`Tidak menerima tanda isim/fi'il` → `لا يقبل علامة الاسم/الفعل`** —
    opsi tanda/alasan huruf. Terjemahan harfiah; maksudnya mungkin "tidak
    menerima tanda isim maupun fi'il".
12. **`Menjadi pelengkap Kaana` → `يقع متممًا لكان`** dan
    **`Menjadi pelengkap dari Inna` → `يقع متممًا لإنّ`** — dipilih harfiah
    ("pelengkap") tanpa menebak; bila yang dimaksud adalah خبر كان /
    خبر إنّ, minta konfirmasi untuk menggantinya.
13. **`Mengganti kasrah karena tidak boleh tanwin.` → `الفتحة بدل الكسرة لأنه لا يجوز تنوينه.`**
    — penjelasan ini menjelaskan tanda fathah (jarr ghairu munsharif),
    bukan sekadar "mengganti kasrah"; diterjemahkan sesuai konteks langkahnya.
14. **`Disandarkan oleh kata sebelumnya.` → `يُسند إلى الكلمة السابقة.`** —
    arah isnad (kepada kata sebelumnya). Alternatif: `تُسند إليه الكلمة السابقة.`
15. **`Isim rafa' yang jatuh setelah fi'il ma'lum.` → `اسم مرفوع وقع بعد فعل مبني للمعلوم.`**
    — `ma'lum` diartikan مبني للمعلوم (lawan majhul).
16. **`Subjek`/`Pelaku` → `المبتدأ`/`الفاعل`** — "Subjek di awal kalimat"
    diterjemahkan `المبتدأ في الأول`, "Subjek pekerjaan" → `فاعل الفعل`,
    "Kata sifat pelaku" → `صفة تدل على الفاعل`. Bila Bos ingin "subjek"
    dipertahankan sebagai istilah ajar, bisa diganti `الفاعل`/`المبتدأ`
    sesuai konteks (sudah begitu).
17. **`Berdasarkan bangsa Arab terdahulu.` → `بناءً على ما ورد عن العرب الأوائل.`**
    dan **`Berdasarkan rujukan lisan Arab asli.` → `استنادًا إلى النقل الشفهي عن العرب.`**
    — keduanya penjelasan سماعي dengan redaksi berbeda; diterjemahkan
    bernuansa sama.
18. **`Hamba-hamba-Nya.` → `عباده.`** — penjelasan langkah 1 lafadz عباده;
    dipilih bentuk Arabnya langsung.
19. **`Kata sifat (orang berilmu).` → `يدل على صفة (العالِم).`** —
    penjelasan menunjuk lafadz عالما; "orang berilmu" diterjemahkan `العالِم`.
20. **`Mengapa tandanya menggunakan Laa mahalla lahu?` → `لماذا علامته أنه لا محل له؟`**
    — struktur pertanyaan sumber janggal (tandanya = ketiadaan mahal);
    diterjemahkan apa adanya. Alternatif: `لماذا قيل إنه لا محل له؟`

## Istilah nahwu — bentuk Arab yang dipakai (dipilih, bukan diterjemahkan)

الاسم، الفعل، الحرف، الإعراب، المعرب، المبني، الرفع، النصب، الجر، الجزم،
الضمة، الفتحة، الكسرة، السكون، الألف، الواو، الياء، النون، التنوين، الضمير،
المبتدأ، الخبر، الفاعل، النعت، التوكيد، البدل، الحال، المفعول به،
نائب الفاعل، المضاف إليه، الإضافة، الاسم المفرد، الاسم المثنى، اسم الإشارة،
الاسم الموصول، اسم الشرط، اسم الضمير، اسم إنّ، اسم كان، اسم الجمع،
الاسم المبني، خبر إنّ، خبر كان، الخبر الثاني، حرف الجر، حروف المضارعة،
الفعل الماضي، الفعل المضارع، فعل الأمر، صحيح الآخر، معتل الآخر،
الأفعال الخمسة، الأسماء الخمسة، الجمع، جمع التكسير، جمع المؤنث السالم،
جمع المذكر السالم، الجمع السالم، المثنى، غير المنصرف، النداء، قد، السين،
تاء التأنيث، التجرد، الإسناد، المعنى، التنوين، الألف واللام، العامل،
عامل الجزم، العوامل، الموقع، قاعدة الاسم/الفعل/الحرف،
صفة الاسم/الفعل/الحرف، في محل رفع/نصب/جر، لا محل له، ليس له محل،
مبني على الفتح/الضم/الكسر/السكون، سماعي، الظرف، العلمية، العدل، التأنيث،
العجمة، ألف ونون، الكلمة، اللفظ، الجملة الاسمية، لفظ الجلالة،
باب معرفة علامات الإعراب، الآجرومية.

## Typo sumber yang dinormalisasi HANYA di file AR (file ID tidak disentuh)

- `khusu` → `خاصة` ("tanda khusu kalimat isim")
- `provesi`/`provesi` → `مهنة` ("nama provesi")
- `mu'rab` → `معرب`
- `rofa'` / `rqfa'` → `الرفع`
- `shihul akhir` → `صحيح الآخر`
- `dijerrkan` → `يُجرّ`
- `dhomah` / `dhommah` → `الضمة`
- `lafafz` → `لفظ` (pada pertanyaan)
- `wajib` (Latin di pertanyaan) → `واجب`
- Spasi ganda / spasi akhir pada beberapa kalimat dibersihkan di AR.

## Bug sumber yang ditemukan (di file ID, TIDAK diperbaiki di sana)

- **kalimat_004 / lafadz_010 langkah 6:** `correct` tertulis `"kemurnian"`
  (huruf kecil) sedangkan option-nya `"Kemurnian"` (huruf besar). Bila aplikasi
  membandingkan secara case-sensitive, langkah ini **tidak pernah bisa dijawab
  benar** di versi Indonesia. Di file AR, keduanya diseragamkan ke `التجرد`
  sehingga `correct` ∈ `options` (330/330). Perbaikan file ID diserahkan ke
  koordinator / Bos (di luar skop tugas ini; Bos masih menunggu keputusan
  perbaikan bug ini — lihat MEMORY 2 Des 16:45).

## Yang tidak dikerjakan

- Bank soal level 2–7 TIDAK diterjemahkan (sesuai skop: pilot Level 1 saja).
- UI (`index.html` / `script.js`, `lang/*`) TIDAK disentuh (di luar skop
  tugas ini; dikerjakan koordinator tahap 2).
- Tidak ada perubahan pada file bank Indonesia yang asli (lokal maupun repo).
- Tidak ada deploy situs My Nahwu (live masih 1.1.4).
