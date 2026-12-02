# Terjemahan UI — My Nahwu (Indonesia / Arab)

Draf lokal, 2 Desember 2026. Bahasa ketiga setelah Indonesia (default) dan Inggris. Bank soal TIDAK termasuk di sini (dikerjakan terpisah).

Cara pakai: `lang/id.js` (`STRINGS_ID`), `lang/en.js` (`STRINGS_EN`), dan `lang/ar.js` (`STRINGS_AR`) memakai kunci yang sama persis (355 kunci, paritas 0 — 350 kunci draf awal + 5 kunci baru globe/prompt, paritas 3 bahasa 0); `lang/i18n.js` menyediakan `t(kunci, {var})`, `applyI18n()`, `initI18n()`, `setLang('id'|'en'|'ar')`, dan `getLocale()`. Bahasa tersimpan di `localStorage` kunci `mynahwu_lang`. Wiring `'ar'` (pemilih bahasa ketiga + RTL) adalah tugas koordinator — lihat "Catatan teknis" di bawah.

Aturan terjemahan: bahasa Arab baku (MSA) yang alami dan sopan; istilah nahwu TETAP bentuk Arab aslinya (Isim→الاسم، Fi'il→الفعل، I'rob→الإعراب، Majrur→المجرور، Rafa'→المرفوع، Nashab→المنصوب، Jarr→الجرّ، Mubtada→المبتدأ، Khobar→الخبر، Fa'il→الفاعل، Maf'ul→المفعول به، Shorof→الصرف، Tashrif→التصريف، I'lal→الإعلال، Bina→البناء، Tasrif→التصريف، Kalam→الكلام، lafazh→اللفظ، nadham→النظم، syawahid→الشواهد، sanad→السند، masyayikh→المشايخ، dawuh→أقوال/كلام، Syarah→الشرح، santri→طالب العلم، pesantren→المعهد، wali→الأولياء); nama kitab ditulis huruf Arab (Jurumiyah→الآجرومية، Imrithi→العمريطية، Alfiyah→الألفية/ألفية ابن مالك); nama medali Nusantara + nama pendeknya dipertahankan sebagai nama diri (Latin, pola EN); nama orang/tempat/monumen Indonesia dipertahankan Latin sebagai nama diri; teks Arab tidak diubah, hanya bagian Indonesianya yang diterjemahkan; placeholder `{var}` dan `{n}` dipertahankan persis.

## Keputusan eksplisit: nama pangkat DITERJEMAHKAN

Mengikuti pola EN yang sudah disetujui Bos (pangkat diterjemahkan, bukan dipertahankan):

| Pangkat (ID) | English (disetujui) | Arab (draf ini) |
|---|---|---|
| Prajurit | Soldier | جندي |
| Jendral | General | جنرال |
| Panglima Besar | Grand Commander | القائد الأعظم |
| Kaisar | Emperor | الإمبراطور |

Catatan yang sama seperti butir EN #1: rank yang sama juga **dikirim ke profil Aksara** (payload `rankText` di `nahwu-login.js`) — saat bahasa Arab aktif, payload ikut berbahasa Arab. Apakah payload ke Aksara harus tetap Indonesia? Butuh keputusan Bos. Alternatif kata: Jendral→لواء (pangkat militer baku) atau فريق; Panglima Besar→القائد الأكبر / القائد العام; Kaisar→قيصر (istilah klasik Arab untuk kaisar Romawi). Lihat butir RAGU #1 dan #2.

## Tabel kunci | Indonesia | Arab

| Kunci | Indonesia | Arab |
|---|---|---|
| `meta.title` | My Nahwu — Makin Paham, Makin Tahu. | My Nahwu — افهم أكثر، اعرف أكثر. |
| `meta.description` | My Nahwu — Makin Paham, Makin Tahu. Platform belajar Nahwu Shorof interaktif & analisis I'rob mendalam berbasis antarmuka iOS. Rujukan Kitab Matan Al-Jurumiyah, Imrithi, hingga Alfiyah Ibnu Malik. Powered by Amogenz Lab (Inovasi Teknologi AMOGENZ Mojokerto). | My Nahwu — افهم أكثر، اعرف أكثر. منصة تفاعلية لتعلم النحو والصرف مع تحليل عميق للإعراب بواجهة على طراز iOS. مرجعها كتب متن الآجرومية والعمريطية حتى ألفية ابن مالك. بدعم من Amogenz Lab (ابتكار تكنولوجي من AMOGENZ Mojokerto). |
| `nav.home` | Home | الرئيسية |
| `nav.kartu` | Kartu | البطاقات |
| `nav.syarah` | Syarah | الشرح |
| `nav.info` | Info | معلومات |
| `nav.amogenz_web` | Web Amogenz | موقع Amogenz |
| `hero.greeting` | Assalamu'alaikum | السلام عليكم |
| `hero.greeting_name` | Assalamu'alaikum, {name} | السلام عليكم، {name} |
| `hero.subtitle` | Saya <b>Ammo</b>. Mari mengasah pemahaman I'rob dan kaidah kitab Nahwu Shorof secara interaktif. | أنا <b>Ammo</b>. لنُصقل فهم الإعراب وقواعد كتب النحو والصرف بشكل تفاعلي. |
| `home.choose_level` | PILIH TINGKATAN KITAB | اختر مستوى الكتاب |
| `home.start` | Mulai Belajar | ابدأ التعلم |
| `level.lv1` | Jurumiyah · Lv 1 | الآجرومية · المستوى 1 |
| `level.lv1.name` | Jurumiyah | الآجرومية |
| `level.lv1.desc` | Level 1 · Pemula | المستوى 1 · مبتدئ |
| `level.lv2` | Imrithi · Lv 2 | العمريطية · المستوى 2 |
| `level.lv2.name` | Imrithi | العمريطية |
| `level.lv2.desc` | Level 2 · Menengah | المستوى 2 · متوسط |
| `level.alfiyah_isim` | Alfiyah Isim | ألفية الاسم |
| `level.alfiyah_isim.name` | Alfiyah Isim | ألفية الاسم |
| `level.alfiyah_isim.desc` | Lanjut · Isim | متقدم · الاسم |
| `level.alfiyah_fiil` | Alfiyah Fi'il | ألفية الفعل |
| `level.alfiyah_fiil.name` | Alfiyah Fi'il | ألفية الفعل |
| `level.alfiyah_fiil.desc` | Lanjut · Fi'il | متقدم · الفعل |
| `level.shorof` | Shorof | الصرف |
| `level.shorof.name` | Shorof | الصرف |
| `level.shorof.desc` | Tashrif & I'lal | التصريف والإعلال |
| `level.bina` | Bina | البناء |
| `level.bina.name` | Shorof bina | صرف البناء |
| `level.bina.desc` | Shorof · i'lal | الصرف · الإعلال |
| `level.tasrif` | Tasrif | التصريف |
| `level.tasrif.name` | Shorof tashrif | صرف التصريف |
| `level.tasrif.desc` | Shorof · Fi'il | الصرف · الفعل |
| `resume.unfinished` | SOAL BELUM SELESAI | اختبار غير مكتمل |
| `resume.continue` | Lanjutkan | متابعة |
| `resume.delete_session` | Hapus Sesi | حذف الجلسة |
| `resume.stopped_at_step` | Berhenti di Langkah {n} | توقفت عند الخطوة {n} |
| `quiz.preparing` | Menyiapkan Soal... | جارٍ تجهيز الأسئلة... |
| `quiz.report_issue` | Laporkan Soal | الإبلاغ عن سؤال |
| `quiz.history_warning` | Kamu pernah salah pada langkah ini sebelumnya. | لقد أخطأت في هذه الخطوة من قبل. |
| `quiz.loading_sentence` | Memuat... | جارٍ التحميل... |
| `quiz.loading_word` | ... | ... |
| `quiz.loading_question` | Memuat pertanyaan... | جارٍ تحميل السؤال... |
| `quiz.step_label` | LANGKAH {n}/{total} | الخطوة {n}/{total} |
| `quiz.choose_answer` | Pilih jawaban yang tepat: | اختر الإجابة الصحيحة: |
| `quiz.correct_fallback` | Jawaban kamu tepat! | إجابتك صحيحة! |
| `quiz.fallback_sentence` | Lafadz Kitab | لفظ الكتاب |
| `user.default_name` | Pengguna My Nahwu | مستخدم My Nahwu |
| `user.default_greeting_name` | Ammo | Ammo |
| `kartu.title` | Pencapaian & Koleksi | الإنجازات والمجموعة |
| `kartu.rank_tab` | Pangkat Utama | الرتبة الرئيسية |
| `kartu.medals_tab` | Medali | الميداليات |
| `kartu.current_rank` | PANGKAT SAAT INI | الرتبة الحالية |
| `kartu.rank_list` | DAFTAR TINGKATAN PANGKAT | قائمة مستويات الرتب |
| `kartu.medals_collection` | KOLEKSI MEDALI NUSANTARA | مجموعة ميداليات نوسانتارا |
| `kartu.medals_hint` | Ketuk medali untuk melihat detail filosofi dan syarat pembukaannya. | انقر على ميدالية لعرض تفاصيل فلسفتها وشروط فتحها. |
| `rank.prajurit` | Prajurit | جندي |
| `rank.jendral` | Jendral | جنرال |
| `rank.panglima` | Panglima Besar | القائد الأعظم |
| `rank.kaisar` | Kaisar | الإمبراطور |
| `rank.range.prajurit` | 0 - 19 Jawaban Benar | 0 - 19 إجابة صحيحة |
| `rank.range.jendral` | 20 - 49 Jawaban Benar | 20 - 49 إجابة صحيحة |
| `rank.range.panglima` | 50 - 99 Jawaban Benar | 50 - 99 إجابة صحيحة |
| `rank.range.kaisar` | 100+ Jawaban Benar | 100+ إجابة صحيحة |
| `rank.score_count` | {n} Jawaban Benar | {n} إجابة صحيحة |
| `rank.next` | Selesaikan {n} soal lagi untuk naik ke {rank} | أجب عن {n} أسئلة أخرى للترقية إلى رتبة {rank} |
| `rank.next_max_label` | Mencapai Pangkat Tertinggi! | بلوغ أعلى رتبة! |
| `rank.max_reached` | Selamat! Kamu telah berada di Pangkat Tertinggi. | تهانينا! لقد وصلت إلى أعلى رتبة. |
| `common.locked` | Terkunci | مقفل |
| `common.unlocked` | Terbuka | مفتوح |
| `common.close` | Tutup | إغلاق |
| `common.save` | Simpan | حفظ |
| `common.copy` | Salin | نسخ |
| `medal.prasasti_yupa.name` | Prasasti Yupa | Prasasti Yupa |
| `medal.prasasti_yupa.short` | Prasasti Yupa | Prasasti Yupa |
| `medal.prasasti_yupa.req` | Menjawab 1 soal pertama di aplikasi. | أجب عن أول سؤال في التطبيق. |
| `medal.prasasti_yupa.philosophy` | Yupa di Kutai adalah bukti tertulis tertua di Nusantara. Langkah pertamamu mencatat sejarah awal perjalanan menuntut ilmu Nahwu. | Yupa في Kutai هي أقدم دليل مكتوب في الأرخبيل. خطوتك الأولى تسجّل بداية رحلتك في طلب علم النحو. |
| `medal.sumpah_palapa.name` | Sumpah Palapa | Sumpah Palapa |
| `medal.sumpah_palapa.short` | Sumpah Palapa | Sumpah Palapa |
| `medal.sumpah_palapa.req` | Menjawab 10 langkah/soal berturut-turut tanpa salah (Combo Streak). | أجب عن 10 خطوات/أسئلة متتالية دون خطأ (Combo Streak). |
| `medal.sumpah_palapa.philosophy` | Membuat ikrar teguh sebagaimana Mahapatih Gajah Mada menembus rintangan demi menyatukan pemahaman kaidah tanpa goyah. | اعقد عهدًا ثابتًا، كما اخترق Mahapatih Gajah Mada العقبات لتوحيد فهم القواعد دون تردد. |
| `medal.benteng_somba_opu.name` | Benteng Somba Opu | Benteng Somba Opu |
| `medal.benteng_somba_opu.short` | Somba Opu | Somba Opu |
| `medal.benteng_somba_opu.req` | Menyelesaikan 1 sesi analisis kalimat dengan Akurasi 100% (Perfect Run). | أكمل جلسة تحليل جملة واحدة بدقة 100٪ (Perfect Run). |
| `medal.benteng_somba_opu.philosophy` | Pertahanan Somba Opu di Gowa yang tangguh dan tak tertembus, merajai ketelitian tanpa celah dalam analisis I'rob. | دفاع Somba Opu في Gowa القوي الذي لا يُخترق، وسيادة الدقة بلا ثغرة في تحليل الإعراب. |
| `medal.laskar_diponegoro.name` | Laskar Diponegoro | Laskar Diponegoro |
| `medal.laskar_diponegoro.short` | Diponegoro | Diponegoro |
| `medal.laskar_diponegoro.req` | Berhasil menjawab benar pada soal yang sebelumnya pernah salah (Recovery). | أجب إجابة صحيحة عن سؤال أخطأت فيه من قبل (Recovery). |
| `medal.laskar_diponegoro.philosophy` | Semangat perang gerilya Pangeran Diponegoro yang selalu bangkit merancang strategi baru dari kekeliruan masa lalu. | روح حرب العصابات للأمير Diponegoro، الذي ينهض دائمًا ليصوغ استراتيجية جديدة من أخطاء الماضي. |
| `medal.candi_borobudur.name` | Candi Borobudur | Candi Borobudur |
| `medal.candi_borobudur.short` | Borobudur | Borobudur |
| `medal.candi_borobudur.req` | Menyelesaikan analisis kalimat di Level Jurumiyah (Level 1). | أكمل تحليل جملة في مستوى الآجرومية (المستوى 1). |
| `medal.candi_borobudur.philosophy` | Pondasi megah Candi Borobudur mencerminkan penguasaan bab-bab awal Matan Al-Jurumiyah sebagai landasan kokoh. | الأساس العظيم لمعبد Borobudur يعكس إتقان الأبواب الأولى من متن الآجرومية كأساس متين. |
| `medal.jembatan_ampera.name` | Jembatan Ampera | Jembatan Ampera |
| `medal.jembatan_ampera.short` | Ampera | Ampera |
| `medal.jembatan_ampera.req` | Menyelesaikan analisis kalimat di Level Imrithi (Level 2). | أكمل تحليل جملة في مستوى العمريطية (المستوى 2). |
| `medal.jembatan_ampera.philosophy` | Penghubung megah di Sungai Musi, menyambungkan pemahaman pemula menuju kedalaman bait-bait nadham Imrithi. | الجسر العظيم فوق نهر Musi، يصل فهم المبتدئ إلى أعماق أبيات نظم العمريطية. |
| `medal.puncak_rinjani.name` | Puncak Rinjani | Puncak Rinjani |
| `medal.puncak_rinjani.short` | Rinjani | Rinjani |
| `medal.puncak_rinjani.req` | Menyelesaikan analisis kalimat di Level Alfiyah Isim. | أكمل تحليل جملة في مستوى ألفية الاسم. |
| `medal.puncak_rinjani.philosophy` | Mencapai ketinggian Puncak Rinjani mewakili ketangguhan menaklukkan kerumitan hukum-hukum Isim dalam Alfiyah Ibnu Malik. | بلوغ قمة Rinjani يمثل الصمود في قهر تعقيدات أحكام الاسم في ألفية ابن مالك. |
| `medal.laksamana_malahayati.name` | Laksamana Malahayati | Laksamana Malahayati |
| `medal.laksamana_malahayati.short` | Malahayati | Malahayati |
| `medal.laksamana_malahayati.req` | Menyelesaikan analisis kalimat di Level Alfiyah Fi'il. | أكمل تحليل جملة في مستوى ألفية الفعل. |
| `medal.laksamana_malahayati.philosophy` | Ketangkasan sang panglima laut perempuan pertama di dunia dalam mengarungi Samudra Fi'il dan perubahannya. | مهارة أول قائدة بحرية في العالم في الإبحار عبر بحر الفعل وتغيراته. |
| `medal.sultan_hasanuddin.name` | Sultan Hasanuddin | Sultan Hasanuddin |
| `medal.sultan_hasanuddin.short` | Hasanuddin | Hasanuddin |
| `medal.sultan_hasanuddin.req` | Menyelesaikan latihan pada Modul Shorof (Tashrif & I'lal). | أكمل تمرينًا في وحدة الصرف (التصريف والإعلال). |
| `medal.sultan_hasanuddin.philosophy` | Keberanian Ayam Jantan dari Timur menembus kerumitan perubahan bentuk kata (Shorof) dan kaidah I'lal. | شجاعة ديك الشرق في اختراق تعقيدات تغيّر صيغ الكلمات (الصرف) وقواعد الإعلال. |
| `medal.api_nan_tak_kunjung_padam.name` | Api Nan Tak Kunjung Padam | Api Nan Tak Kunjung Padam |
| `medal.api_nan_tak_kunjung_padam.short` | Api Abadi | Api Abadi |
| `medal.api_nan_tak_kunjung_padam.req` | Mencapai akumulasi total 25 Jawaban Benar. | بلغ مجموعًا تراكميًا قدره 25 إجابة صحيحة. |
| `medal.api_nan_tak_kunjung_padam.philosophy` | Semangat abadi bagaikan api alami Madura yang tak pernah padam menerangi konsistensi belajar. | روح خالدة، مثل نار Madura الطبيعية التي لا تنطفئ أبدًا، تضيء طريق الاستمرار في التعلم. |
| `medal.ksatria_majapahit.name` | Ksatria Majapahit | Ksatria Majapahit |
| `medal.ksatria_majapahit.short` | Majapahit | Majapahit |
| `medal.ksatria_majapahit.req` | Mencapai akumulasi total 50 Jawaban Benar. | بلغ مجموعًا تراكميًا قدره 50 إجابة صحيحة. |
| `medal.ksatria_majapahit.philosophy` | Ketangguhan benteng pertahanan prajurit Wilwatikta dalam menguasai ragam soal dan syawahid. | صمود حصن محاربي Wilwatikta في إتقان أنواع الأسئلة والشواهد. |
| `medal.garda_nusantara.name` | Garda Nusantara | Garda Nusantara |
| `medal.garda_nusantara.short` | Garda | Garda |
| `medal.garda_nusantara.req` | Mencapai akumulasi total 100 Jawaban Benar. | بلغ مجموعًا تراكميًا قدره 100 إجابة صحيحة. |
| `medal.garda_nusantara.philosophy` | Menjadi pelindung ilmu dan penjaga tradisi keilmuan pesantren yang berintegritas tinggi. | أن تكون حاميًا للعلم وحارسًا للتقاليد العلمية للمعهد بنزاهة عالية. |
| `medal.nusantara.name` | Nusantara | Nusantara |
| `medal.nusantara.short` | Nusantara | Nusantara |
| `medal.nusantara.req` | Menjawab 194 soal benar dan 5 benar berturut-turut (1945). | أجب عن 194 سؤالًا إجابة صحيحة، مع 5 إجابات صحيحة متتالية (1945). |
| `medal.nusantara.philosophy` | Simbol Kemerdekaan 1945 — melambangkan puncak kejayaan dan ketangguhan penguasaan ilmu di seluruh penjuru Nusantara. | رمز استقلال 1945 — يمثل ذروة المجد والصمود في إتقان العلم في جميع أنحاء الأرخبيل. |
| `medal.monumen_nasional.name` | Monumen Nasional | Monumen Nasional |
| `medal.monumen_nasional.short` | Monas | Monas |
| `medal.monumen_nasional.req` | Pertama kali mengganti Foto Profil (PP) di halaman Pengaturan. | غيّر صورة الملف الشخصي (PP) لأول مرة في صفحة الإعدادات. |
| `medal.monumen_nasional.philosophy` | Tugu kebanggaan nasional sebagai simbol identitas diri dan semangat juang yang menjulang tinggi. | نصب الفخر الوطني، رمز للهوية الذاتية وروح كفاح سامية. |
| `medal.pesona_raja_ampat.name` | Pesona Raja Ampat | Pesona Raja Ampat |
| `medal.pesona_raja_ampat.short` | Raja Ampat | Raja Ampat |
| `medal.pesona_raja_ampat.req` | Pertama kali mengubah Wallpaper Latar atau Warna Aksen aplikasi. | غيّر خلفية الشاشة أو لون التمييز في التطبيق لأول مرة. |
| `medal.pesona_raja_ampat.philosophy` | Keindahan visual kepulauan Raja Ampat yang memperelok tampilan antarmuka tempat menuntut ilmu. | الجمال البصري لجزر Raja Ampat، الذي يجمّل واجهة المكان الذي تطلب فيه العلم. |
| `medal.garuda_pancasila.name` | Garuda Pancasila | Garuda Pancasila |
| `medal.garuda_pancasila.short` | Garuda | Garuda |
| `medal.garuda_pancasila.req` | Pertama kali mengunduh atau membagikan Rapor Hasil (PNG). | حمّل أو شارك تقرير النتائج (PNG) لأول مرة. |
| `medal.garuda_pancasila.philosophy` | Mengepakkan sayap lambang negara untuk mensyiarkan prestasi dan dorongan motivasi belajar. | نشر جناحي شعار الدولة لمشاركة إنجازك وإلهام التعلم. |
| `medal.wali_sanga.name` | Wali Sanga | Wali Sanga |
| `medal.wali_sanga.short` | Wali Sanga | Wali Sanga |
| `medal.wali_sanga.req` | Membuka link Komunitas / Grup Diskusi di tab Info. | افتح رابط المجتمع / مجموعة المناقشة في تبويب المعلومات. |
| `medal.wali_sanga.philosophy` | Meneladani kearifan sembilan wali dalam merangkul masyarakat dan memperluas majelis ilmu. | الاقتداء بحكمة الأولياء التسعة في احتضان المجتمع وتوسيع مجالس العلم. |
| `medal.how_to_unlock` | CARA MEMBUKA | طريقة الفتح |
| `medal.philosophy_label` | FILOSOFI NUSANTARA | فلسفة نوسانتارا |
| `medal.default_name` | Nama Medali | اسم الميدالية |
| `medal.default_req` | Syarat membuka medali... | شرط فتح الميدالية... |
| `medal.default_philosophy` | Filosofi kebudayaan... | الفلسفة الثقافية... |
| `medal.best` | Medali Terbaik | أفضل ميدالية |
| `medals.count` | {n}/17 Medali | {n}/17 ميدالية |
| `dawuh.0` | من تبحر فى علم النحو اهتدى الى كل العلوم - Barangsiapa mendalami ilmu Nahwu, akan mendapat petunjuk ke segala ilmu. | من تبحر فى علم النحو اهتدى الى كل العلوم - من تعمّق في علم النحو، هداه الله إلى كل العلوم. |
| `dawuh.1` | تعلموا العربية فإنها من دينكم - Pelajarilah bahasa Arab, karena ia adalah bagian dari agamamu. (Umar bin Khattab) | تعلموا العربية فإنها من دينكم - تعلّموا اللغة العربية، فإنها من دينكم. (عمر بن الخطاب) |
| `dawuh.2` | النحو في الكلام كالملح في الطعام - Nahwu dalam ucapan ibarat garam dalam masakan. | النحو في الكلام كالملح في الطعام - النحو في الكلام مثل الملح في الطعام؛ به يستقيم الكلام ويحسُن. |
| `dawuh.3` | الخطأ في النحو كالجذام في الوجه - Kesalahan dalam Nahwu ibarat cacat di wajah. | الخطأ في النحو كالجذام في الوجه - الخطأ في النحو كعيبٍ ظاهر في الوجه. |
| `dawuh.4` | من جد وجد - Barangsiapa bersungguh-sungguh, pasti dapat. | من جد وجد - من اجتهد بصدقٍ نال ما يريد. |
| `dawuh.5` | Kalam menurut ahli nahwu adalah lafazh yang tersusun yang memberi faedah dengan disengaja. | الكلام عند علماء النحو هو اللفظ المركّب المفيد بالوضع. |
| `dawuh.6` | Awal ilmu adalah diam, kemudian mendengarkan, menghafal, dan mengamalkan. | أول العلم الصمت، ثم الاستماع، ثم الحفظ، ثم العمل به. |
| `dawuh.7` | Ilmu tanpa amal bagaikan pohon tanpa buah. | العلم بلا عمل كشجرة بلا ثمر. |
| `dawuh.8` | Setiap Fa'il itu Rafa', every Maf'ul itu Nashob. Pahami kaidah ini sebagai pondasi dasar. | كل فاعل مرفوع، وكل مفعول به منصوب. افهم هذه القاعدة فهي الأساس. |
| `toast.saved` | Pengaturan tersimpan | تم حفظ الإعدادات |
| `toast.medal_unlocked` | Medali Terbuka: {medal}! | تم فتح الميدالية: {medal}! |
| `toast.pp_updated` | Foto profil diperbarui | تم تحديث صورة الملف الشخصي |
| `toast.accent_updated` | Warna aksen diperbarui | تم تحديث لون التمييز |
| `toast.bg_default` | Latar kembali ke default iOS | عادت الخلفية إلى افتراضي iOS |
| `toast.bg_gradient` | Latar gradasi diperbarui | تم تحديث الخلفية المتدرجة |
| `toast.wallpaper_set` | Wallpaper HP dipasang! | تم تثبيت خلفية الهاتف! |
| `toast.bg_darkness` | Kegelapan wallpaper: {v}% | قتامة الخلفية: {v}٪ |
| `toast.card_blur` | Blur kartu: {v}px | ضبابية البطاقة: {v}px |
| `toast.name_saved` | Nama berhasil disimpan | تم حفظ الاسم |
| `toast.session_resumed` | Progres berhasil dilanjutkan! | تمت متابعة التقدم بنجاح! |
| `toast.session_load_failed` | Gagal memuat sesi tersimpan | تعذّر تحميل الجلسة المحفوظة |
| `toast.session_saved` | Progres kuis tersimpan | تم حفظ تقدم الاختبار |
| `toast.session_deleted` | Sesi kuis dihapus | تم حذف جلسة الاختبار |
| `toast.rendering_png` | Mengolah Gambar HD... | جارٍ معالجة الصورة عالية الدقة... |
| `toast.png_downloaded` | Gambar Rapor HD Berhasil Diunduh! | تم تنزيل صورة التقرير عالية الدقة بنجاح! |
| `toast.png_failed` | Gagal mengunduh gambar | تعذّر تنزيل الصورة |
| `toast.syarah_copied` | Syarah disalin! | تم نسخ الشرح! |
| `toast.syarah_result_copied` | Hasil syarah disalin! | تم نسخ نتيجة الشرح! |
| `toast.report_copied` | 📋 Detail disalin! Silakan tempel di DM IG | 📋 تم نسخ التفاصيل! الصقها في رسائل إنستغرام المباشرة |
| `toast.no_active_question` | ⚠️ Belum ada soal yang aktif | ⚠️ لا يوجد سؤال نشط بعد |
| `toast.aksara_linked` | Akun Aksara terhubung | تم ربط حساب أكسارا |
| `modal.correct_title` | Benar | صحيح |
| `modal.wrong_title` | Kurang Tepat | ليست دقيقة تمامًا |
| `modal.wrong_body` | Jawaban Benar: <b>{answer}</b><br><br>{explanation} | الإجابة الصحيحة: <b>{answer}</b><br><br>{explanation} |
| `modal.continue` | Lanjut | متابعة |
| `modal.agree` | Setuju | موافق |
| `modal.cancel` | Batal | إلغاء |
| `modal.default_msg` | Penjelasan... | الشرح... |
| `confirm.new_quiz_title` | Mulai Kuis Baru? | بدء اختبار جديد؟ |
| `confirm.new_quiz_msg` | Sesi kuis yang tersimpan sebelumnya akan dihapus. | سيتم حذف جلسة الاختبار المحفوظة سابقًا. |
| `confirm.wipe_title` | ⚠️ Sapu Bersih Nuklir? | ⚠️ مسح نووي؟ |
| `confirm.wipe_msg` | Tindakan ini akan MEMUSNAHKAN SELURUH cache, foto profil, wallpaper, data poin, medali, session, dan cookie sampai 0 KB bersih total tanpa sisa! | سيؤدي هذا الإجراء إلى تدمير كل ذاكرة التخزين المؤقت، وصورة الملف الشخصي، والخلفية، وبيانات النقاط، والميداليات، والجلسات، وملفات تعريف الارتباط بالكامل حتى تصبح 0 كيلوبايت نظيفة تمامًا بلا بقايا! |
| `error.db_download` | Gagal mengunduh database: {db} (Status: {status}) | تعذّر تنزيل قاعدة البيانات: {db} (الحالة: {status}) |
| `error.db_format` | Format data file {db} tidak valid. | تنسيق ملف البيانات {db} غير صالح. |
| `error.db_empty` | Database kosong! | قاعدة البيانات فارغة! |
| `error.quiz_structure` | Struktur soal tidak lengkap. | بنية الأسئلة غير مكتملة. |
| `alert.db_failed` | Gagal memuat database. Cek koneksi internet brey! | تعذّر تحميل قاعدة البيانات. تحقق من اتصالك بالإنترنت! |
| `alert.png_not_ready` | Fitur gambar sedang disiapkan, brey! | ميزة الصور ما زالت قيد التجهيز! |
| `report.header` | [LAPORAN KESALAHAN SOAL - MY NAHWU] | [تقرير خطأ في سؤال - MY NAHWU] |
| `report.level` | 📌 Kitab/Level: {v} | 📌 الكتاب/المستوى: {v} |
| `report.id` | 🆔 ID Kalimat: {v} | 🆔 معرّف الجملة: {v} |
| `report.sentence` | 📖 Kalimat: {v} | 📖 الجملة: {v} |
| `report.word` | 🔤 Lafadz: {v} (Lafadz ke-{n} dari {total}) | 🔤 اللفظ: {v} (اللفظ رقم {n} من {total}) |
| `report.step` | 🔢 Langkah: Langkah {n} dari {total} | 🔢 الخطوة: الخطوة {n} من {total} |
| `report.question` | ❓ Pertanyaan: {v} | ❓ السؤال: {v} |
| `report.footer` | (Tempel teks ini di DM IG @nahwuos, sertakan screenshot jika ada) | (الصق هذا النص في رسائل إنستغرام المباشرة لحساب @nahwuos، مع لقطة شاشة إن وُجدت) |
| `report.preview_title` | Pratinjau Laporan | معاينة التقرير |
| `report.preview_desc` | Periksa detail soal di bawah ini sebelum dikirim ke Instagram <b>@nahwuos</b>: | تحقق من تفاصيل السؤال أدناه قبل إرسالها إلى إنستغرام <b>@nahwuos</b>: |
| `report.loading_preview` | Memuat pratinjau... | جارٍ تحميل المعاينة... |
| `report.tip` | <b>Tips:</b> Kamu bisa screenshot (SS) bagian yang kurang tepat jika ingin melampirkan foto soal ke DM. | <b>تلميح:</b> يمكنك أخذ لقطة شاشة (SS) للجزء غير الصحيح إذا أردت إرفاق صورة السؤال في الرسالة. |
| `report.send` | Kirim Laporan ke IG | إرسال التقرير إلى إنستغرام |
| `report_card.subtitle` | Rapor Analisis I'rob Kitab | تقرير تحليل الإعراب للكتاب |
| `report_card.passed_badge` | LULUS LAFADZ | اللفظ ناجح |
| `report_card.level` | KITAB / LEVEL | الكتاب / المستوى |
| `report_card.correct` | JAWABAN BENAR | الإجابات الصحيحة |
| `report_card.wrong` | SALAH | خاطئة |
| `report_card.winrate` | WINRATE | معدل الفوز |
| `report_card.download_png` | Unduh PNG (Bagikan) | تنزيل PNG (مشاركة) |
| `report_card.continue` | Lanjut Belajar | متابعة التعلم |
| `quote.translation` | "Barangsiapa mendalami ilmu Nahwu, akan mendapat petunjuk ke segala ilmu." | «من تعمّق في علم النحو اهتدى إلى كل العلوم.» |
| `footer.copyright` | My Nahwu · Amogenz.Inc © 2026 | My Nahwu · Amogenz.Inc © 2026 |
| `syarah.title` | Syarah & Riwayat | الشرح والسجل |
| `syarah.ai_title` | Analisis AI Syarah | تحليل الذكاء الاصطناعي للشرح |
| `syarah.ai_desc` | Ingin mensyarahi lafadz baru? Gunakan AI di Nahwu OS. | هل تريد شرح لفظ جديد؟ استخدم الذكاء الاصطناعي في Nahwu OS. |
| `syarah.open_ai` | Buka AI | فتح الذكاء الاصطناعي |
| `syarah.saved_history` | RIWAYAT TERSIMPAN | السجل المحفوظ |
| `syarah.saved_count` | {n} Tersimpan | {n} محفوظ |
| `syarah.back_to_history` | Kembali ke Riwayat | العودة إلى السجل |
| `syarah.loading` | Memuat data dari Firebase... | جارٍ تحميل البيانات من Firebase... |
| `syarah.empty` | Belum ada riwayat tersimpan. | لا يوجد سجل محفوظ بعد. |
| `syarah.load_failed` | Gagal memuat data dari database. | تعذّر تحميل البيانات من قاعدة البيانات. |
| `syarah.no_detail` | Detail syarah tidak tersedia. | تفاصيل الشرح غير متوفرة. |
| `syarah.no_content` | Tidak ada detail isi syarah yang tersimpan. | لا يوجد محتوى شرح محفوظ. |
| `syarah.lafadz_fallback` | Lafadz | اللفظ |
| `syarah.lafadz_label` | LAFADZ: | اللفظ: |
| `settings.title` | Pengaturan | الإعدادات |
| `settings.general` | PENGATURAN UMUM | الإعدادات العامة |
| `settings.sound` | Suara Efek | المؤثرات الصوتية |
| `settings.sound_desc` | Audio saat menjawab soal | الصوت عند الإجابة عن الأسئلة |
| `settings.language` | Bahasa / Language | اللغة / Language |
| `settings.language.desc` | Bahasa antarmuka aplikasi | لغة واجهة التطبيق |
| `settings.language.id` | Bahasa Indonesia | Bahasa Indonesia |
| `settings.language.en` | English | English |
| `settings.personalize` | PERSONALISASI PROFIL & WALLPAPER | تخصيص الملف الشخصي والخلفية |
| `settings.nickname` | Nama Panggilan | الاسم المستعار |
| `settings.nickname_desc` | Tampil di profil & kartu rapor | يظهر في الملف الشخصي وبطاقة التقرير |
| `settings.nickname_ph` | Ketik nama kamu... | اكتب اسمك... |
| `settings.profile_photo` | Foto Profil (PP) | صورة الملف الشخصي (PP) |
| `settings.profile_photo_desc` | Ubah foto profil pengguna | تغيير صورة الملف الشخصي للمستخدم |
| `settings.upload_pp` | Upload PP | رفع PP |
| `settings.reset_pp` | Reset PP | إعادة تعيين PP |
| `settings.wallpaper` | Wallpaper Latar | خلفية الشاشة |
| `settings.wallpaper_desc` | Foto dari galeri HP kamu | صورة من معرض هاتفك |
| `settings.choose_bg` | Pilih Latar | اختيار الخلفية |
| `settings.reset_bg` | Reset Latar | إعادة تعيين الخلفية |
| `settings.accent` | Warna Aksen Aplikasi | لون تمييز التطبيق |
| `settings.accent_desc` | Pilih warna tombol & indikator | اختر ألوان الأزرار والمؤشرات |
| `settings.color_blue` | System Blue | أزرق النظام |
| `settings.color_green` | Emerald Green | أخضر زمردي |
| `settings.color_purple` | Indigo Purple | بنفسجي نيلي |
| `settings.color_orange` | Sunset Orange | برتقالي الغروب |
| `settings.bg_darkness` | Kegelapan Lapisan Wallpaper | قتامة طبقة الخلفية |
| `settings.bg_darkness_desc` | Makin kecil, wallpaper makin terang | كلما قلّت القيمة، كانت الخلفية أفتح |
| `settings.card_blur` | Efek Blur Kartu (Frosted Glass) | تأثير ضبابية البطاقة (زجاج مصنفر) |
| `settings.card_blur_desc` | Set ke 0px agar wallpaper tembus jernih | اضبط على 0px لتظهر الخلفية واضحة تمامًا |
| `settings.preset_bg` | Preset Latar Belakang | خلفيات جاهزة |
| `settings.preset_bg_desc` | Pilih warna gradasi iOS | اختر لونًا متدرجًا من iOS |
| `settings.preset_default` | Default iOS | افتراضي iOS |
| `settings.preset_sky` | Sky Blue | أزرق سماوي |
| `settings.preset_purple` | Soft Purple | بنفسجي ناعم |
| `settings.preset_peach` | Peach Pink | وردي خوخي |
| `settings.integration` | INTEGRASI | التكامل |
| `settings.storage_title` | PENYIMPANAN & PEMBERSIHAN MEMORI | التخزين وتنظيف الذاكرة |
| `settings.storage_usage` | Penggunaan Memori Lokal | استخدام الذاكرة المحلية |
| `settings.storage_usage_desc` | Total ukuran data tersimpan | الحجم الإجمالي للبيانات المحفوظة |
| `settings.clear_cache` | Hapus Cache & Reset Data | مسح ذاكرة التخزين المؤقت وإعادة تعيين البيانات |
| `settings.community` | KOMUNITAS & DISKUSI | المجتمع والمناقشة |
| `settings.instagram_dev` | Instagram Developer | إنستغرام المطوّر |
| `settings.feedback_group` | Grup Masukan My Nahwu | مجموعة ملاحظات My Nahwu |
| `login.aksara` | Aksara | أكسارا |
| `login.sign_in` | Masuk dengan AMOGENZ | تسجيل الدخول بحساب AMOGENZ |
| `login.sign_in_note` | Login memakai Akun AMOGENZ. My Nahwu tidak pernah menerima sandi kamu. | سجّل الدخول بحساب AMOGENZ. لا يتلقى My Nahwu كلمة مرورك أبدًا. |
| `login.account_desc` | Akun AMOGENZ — Satu akun untuk semua layanan AMOGENZ. | حساب AMOGENZ — حساب واحد لجميع خدمات AMOGENZ. |
| `login.account_avatar_alt` | Foto profil Akun AMOGENZ | صورة الملف الشخصي لحساب AMOGENZ |
| `login.linked_to` | Tertaut ke @{user} | مرتبط بـ @{user} |
| `login.linked_since` | Tertaut sejak {date}. | مرتبط منذ {date}. |
| `login.manage_account` | Kelola di portal Akun AMOGENZ | إدارة الحساب في بوابة حساب AMOGENZ |
| `login.show_in_profile` | Tampilkan di profil Aksara | إظهار في ملف أكسارا الشخصي |
| `login.sync_now` | Sinkronkan sekarang | مزامنة الآن |
| `login.disconnect` | Putuskan koneksi | قطع الاتصال |
| `login.default_user_name` | Pengguna AMOGENZ | مستخدم AMOGENZ |
| `login.rank_line` | {rank} · {n} jawaban benar · My Nahwu | {rank} · {n} إجابة صحيحة · My Nahwu |
| `login.rank_empty` | Belum ada jawaban benar — jawab kuis dulu untuk mulai naik rank. | لا توجد إجابات صحيحة بعد — أجب عن الاختبار أولًا لتبدأ الترقي في الرتبة. |
| `login.disconnect_confirm` | Putuskan koneksi Aksara? Rank dan medali tidak akan tampil lagi di profil Aksara. | هل تريد قطع اتصال أكسارا؟ لن تظهر رتبتك وميدالياتك بعد الآن في ملف أكسارا الشخصي. |
| `login.toast_disconnected` | Koneksi Aksara diputuskan | تم قطع اتصال أكسارا |
| `login.start_failed` | Gagal memulai login. Coba lagi. | تعذّر بدء تسجيل الدخول. حاول مرة أخرى. |
| `login.status.not_linked` | Belum terhubung ke Akun AMOGENZ | غير مرتبط بحساب AMOGENZ |
| `login.status.hidden` | Terhubung — disembunyikan dari profil Aksara | مرتبط — مخفي من ملف أكسارا الشخصي |
| `login.status.not_sent` | Terhubung — pencapaian belum terkirim | مرتبط — لم تُرسل الإنجازات بعد |
| `login.status.synced` | Terhubung — tampil di profil Aksara | مرتبط — يظهر في ملف أكسارا الشخصي |
| `login.status.failed` | Terhubung — sinkronisasi gagal | مرتبط — فشلت المزامنة |
| `login.note.sign_in` | Masuk dengan Akun AMOGENZ untuk menautkan pencapaian My Nahwu ke profil Aksara. | سجّل الدخول بحساب AMOGENZ لربط إنجازات My Nahwu بملف أكسارا الشخصي. |
| `login.note.hidden` | Pencapaian disembunyikan dari profil Aksara karena saklar mati. Nyalakan saklar untuk menampilkan lagi. | الإنجازات مخفية من ملف أكسارا الشخصي لأن المفتاح مغلق. شغّل المفتاح لإظهارها مجددًا. |
| `login.note.not_sent` | Pencapaian belum terkirim ke profil Aksara. Ketuk “Sinkronkan sekarang” di bawah. | لم تُرسل الإنجازات إلى ملف أكسارا الشخصي بعد. انقر على «مزامنة الآن» أدناه. |
| `login.note.synced` | Pencapaian disinkronkan ke profil Aksara{time}. | تمت مزامنة الإنجازات إلى ملف أكسارا الشخصي{time}. |
| `login.note.synced_last_failed` | Sinkronisasi terakhir gagal: {error} | فشلت المزامنة الأخيرة: {error} |
| `login.note.failed_suffix` | Ketuk “Sinkronkan sekarang” untuk mencoba lagi. | انقر على «مزامنة الآن» للمحاولة مجددًا. |
| `login.err.bridge_not_ready` | Skor My Nahwu belum siap — tutup lalu buka lagi Pengaturan. | نتيجة My Nahwu ليست جاهزة بعد — أغلق الإعدادات ثم افتحها مجددًا. |
| `login.err.not_linked` | Belum terhubung — masuk dulu dengan Akun AMOGENZ. | غير مرتبط بعد — سجّل الدخول بحساب AMOGENZ أولًا. |
| `login.err.needs_aksara_account` | Akun Aksara belum ada — buka app Aksara dulu untuk membuat profil, lalu kembali ke sini. | لا يوجد حساب أكسارا بعد — افتح تطبيق أكسارا أولًا لإنشاء ملف شخصي، ثم عُد إلى هنا. |
| `login.err.token_expired` | Token akses Akun AMOGENZ kedaluwarsa — masuk ulang dengan Akun AMOGENZ. | انتهت صلاحية رمز الوصول إلى حساب AMOGENZ — سجّل الدخول مجددًا بحساب AMOGENZ. |
| `login.err.firebase_key_wrong` | Kunci API Firebase salah konfigurasi — laporkan ke pengembang. | مفتاح Firebase API غير مضبوط بشكل صحيح — أبلغ المطوّر. |
| `login.err.firebase_refresh_failed` | Gagal memperbarui token Firebase{code} — coba lagi nanti. | تعذّر تحديث رمز Firebase‏{code} — حاول مرة أخرى لاحقًا. |
| `login.err.firebase_token_failed` | Gagal menukar token di portal Akun AMOGENZ{code} — coba lagi nanti. | تعذّر تبديل الرمز في بوابة حساب AMOGENZ‏{code} — حاول مرة أخرى لاحقًا. |
| `login.err.firebase_token_empty` | Portal tidak mengembalikan token Firebase — coba lagi nanti. | لم تُرجع البوابة رمز Firebase — حاول مرة أخرى لاحقًا. |
| `login.err.firebase_signin_failed` | Gagal masuk Firebase Aksara{code}{detail} — coba lagi nanti. | تعذّر تسجيل الدخول إلى Firebase أكسارا{code}{detail} — حاول مرة أخرى لاحقًا. |
| `login.err.write_denied` | Sinkronisasi ditolak server (izin tulis{code}). Login tetap tersimpan; coba lagi nanti. | رفض الخادم المزامنة (إذن الكتابة{code}). ما زال تسجيل دخولك محفوظًا؛ حاول مرة أخرى لاحقًا. |
| `login.err.write_failed` | Sinkronisasi gagal{code} — periksa koneksi lalu ketuk “Sinkronkan sekarang”. | فشلت المزامنة{code} — تحقق من الاتصال ثم انقر على «مزامنة الآن». |
| `login.err.generic` | Sinkronisasi gagal — coba lagi nanti. | فشلت المزامنة — حاول مرة أخرى لاحقًا. |
| `event.mqsd.badge` | Reuni 3 & Anniversary 7 | اللقاء الثالث والذكرى السنوية السابعة |
| `event.mqsd.hero_subtitle` | <b>Selamat dan sukses atas terselenggaranya acara Reuni Ke-3 & Anniversary Ke-7 Wahda Maqoshidana!</b><br><i>'Tujuh tahun merangkai cerita, tiga kali kembali bersua. Mengikat sanad keilmuan, merawat ingatan, dan meneguhkan ukhuwah abadi.'</i> | <b>تهانينا على انعقاد اللقاء الثالث والذكرى السنوية السابعة لـ Wahda Maqoshidana!</b><br><i>'سبع سنوات من نسج القصص، وثلاثة لقاءات. نربط سند العلم، ونرعى الذكريات، ونثبّت الأخوة الأبدية.'</i> |
| `event.mqsd.marquee.0` | WAYAHE WAYAHE — Selamat & Sukses atas Terselenggaranya acara Reuni 3 & Anniversary 7 Wahda Maqoshidana! | WAYAHE WAYAHE — تهانينا على انعقاد اللقاء الثالث والذكرى السنوية السابعة لـ Wahda Maqoshidana! |
| `event.mqsd.marquee.1` | Sahabat lama itu seperti buku bagus; meski jarang dibuka, ceritanya tak pernah berubah. | الصديق القديم مثل كتاب جيد؛ وإن قلّ فتحه، فقصته لا تتغير أبدًا. |
| `event.mqsd.marquee.2` | Pernah bertumbuh di bawah atap dan doa guru yang sama — Menukar rindu menjadi tawa yang nyata. | كبرنا يومًا تحت سقف واحد ودعاء معلم واحد — نحوّل الحنين إلى ضحك حقيقي. |
| `event.mqsd.marquee.3` | اللَّهُمَّ انْفَعْنَا بِمَا عَلَّمْتَنَا وَعَلِّمْنَا مَا يَنْفَعُنَا — Melanggengkan sanad dan kebersamaan santri Maqoshidana. | اللَّهُمَّ انْفَعْنَا بِمَا عَلَّمْتَنَا وَعَلِّمْنَا مَا يَنْفَعُنَا — إدامة سند طلاب Maqoshidana واجتماعهم. |
| `event.mqsd.report_badge` | MQSD 20 | MQSD 20 |
| `event.hsn2026.badge` | Hari Santri Nasional 2026 | اليوم الوطني لطلاب العلم 2026 |
| `event.hsn2026.hero_subtitle` | <b>Selamat Hari Santri Nasional 2026!</b><br><i>'Menguatkan Akar Tradisi, Menjaga Keutuhan Negeri — dari bilik pesantren, untuk Indonesia.'</i> | <b>تهانينا باليوم الوطني لطلاب العلم 2026!</b><br><i>'تعزيز جذور التقاليد، والحفاظ على وحدة الوطن — من حجرات المعهد، من أجل إندونيسيا.'</i> |
| `event.hsn2026.marquee.0` | Selamat Hari Santri Nasional 2026 — Menguatkan Akar Tradisi, Menjaga Keutuhan Negeri! | تهانينا باليوم الوطني لطلاب العلم 2026 — تعزيز جذور التقاليد، والحفاظ على وحدة الوطن! |
| `event.hsn2026.marquee.1` | 22 Oktober 1945: Resolusi Jihad — santri berdiri di garda terdepan kemerdekaan Indonesia. | 22 أكتوبر 1945: قرار الجهاد — وقف طلاب العلم في الصفوف الأمامية لاستقلال إندونيسيا. |
| `event.hsn2026.marquee.2` | Santri hari ini: menguasai ilmu dan teknologi, tanpa tercerabut dari sanad, adab, dan tradisi para masyayikh. | طالب العلم اليوم: يتقن العلم والتكنولوجيا، دون أن ينقطع عن السند والأدب وتقاليد المشايخ. |
| `event.hsn2026.marquee.3` | رَبِّ زِدْنِي عِلْمًا وَارْزُقْنِي فَهْمًا — Ya Allah, tambahkanlah ilmuku dan berilah aku pemahaman. | رَبِّ زِدْنِي عِلْمًا وَارْزُقْنِي فَهْمًا — يا الله، زدني علمًا وارزقني فهمًا. |
| `event.hsn2026.report_badge` | HSN 26 | HSN 26 |
| `event.17_agustus.badge` | 17 Agustus 1945 | 17 أغسطس 1945 |
| `event.17_agustus.hero_subtitle` | <b>Dirgahayu Republik Indonesia!</b> Kobarkan semangat juang belajar Nahwu. | <b>عاشت جمهورية إندونيسيا!</b> أشعل روح الكفاح في تعلم النحو. |
| `event.17_agustus.marquee.0` | Dirgahayu Republik Indonesia! Sekali Merdeka Tetap Merdeka. | عاشت جمهورية إندونيسيا! مرة حرة تبقى حرة إلى الأبد. |
| `event.17_agustus.marquee.1` | حُبُّ الْوَطَنِ مِنَ الْإِيمَانِ — Cinta Tanah Air adalah sebagian dari Iman. | حُبُّ الْوَطَنِ مِنَ الْإِيمَانِ — حب الوطن جزء من الإيمان. |
| `event.17_agustus.marquee.2` | Mari jaga tradisi keilmuan bangsa demi kejayaan Negeri. | لنحافظ على التقاليد العلمية للأمة من أجل مجد الوطن. |
| `event.17_agustus.report_badge` | KEMERDEKAAN | الاستقلال |
| `event.maulid_rasul.badge` | Maulid Nabi | المولد النبوي |
| `event.maulid_rasul.hero_subtitle` | <b>Selamat Memperingati Maulid Nabi Muhammad SAW!</b> Teladani akhlak Rasulullah melalui keindahan bahasa Al-Qur'an dan Hadis. | <b>نهنئكم بذكرى المولد النبوي الشريف!</b> اقتدوا بأخلاق رسول الله ﷺ من خلال جمال لغة القرآن والحديث. |
| `event.maulid_rasul.marquee.0` | اللَّهُمَّ صَلِّ عَلَى سَيِّدِنَا مُحَمَّدٍ وَعَلَى آلِ سَيِّدِنَا مُحَمَّدٍ — Selamat Memperingati Maulid Nabi Muhammad SAW. | اللَّهُمَّ صَلِّ عَلَى سَيِّدِنَا مُحَمَّدٍ وَعَلَى آلِ سَيِّدِنَا مُحَمَّدٍ — نهنئكم بذكرى المولد النبوي الشريف. |
| `event.maulid_rasul.marquee.1` | مَنْ سَلَكَ طَرِيقًا يَلْتَمِسُ فِيهِ عِلْمًا سَهَّلَ اللَّهُ لَهُ بِهِ طَرِيقًا إِلَى الْجَنَّةِ — Barangsiapa menuntut ilmu, Allah mudahkan jalannya menuju Surga. | مَنْ سَلَكَ طَرِيقًا يَلْتَمِسُ فِيهِ عِلْمًا سَهَّلَ اللَّهُ لَهُ بِهِ طَرِيقًا إِلَى الْجَنَّةِ — من سلك طريقًا يلتمس فيه علمًا سهّل الله له به طريقًا إلى الجنة. |
| `event.maulid_rasul.marquee.2` | Mari agungkan sholawat dan perdalam pemahaman Nahwu untuk memahami dawuh dan sunnah Rasulullah SAW. | لنُعظّم الصلاة على النبي ولنُعمّق فهم النحو لإدراك أقوال رسول الله ﷺ وسنّته. |
| `event.maulid_rasul.report_badge` | MAULID RASUL | المولد النبوي |
| `event.naruto.badge` | Jalan Ninjaku | طريق النينجا الخاص بي |
| `event.naruto.hero_subtitle` | <b>Dattebayo! Ini Adalah Jalan Ninjaku Dalam Belajar Nahwu!</b><br><i>'Aku tidak akan menarik kembali kata-kataku, dan tidak akan menyerah memahami I'rob. Itulah jalan ninjaku!'</i> | <b>Dattebayo! هذا هو طريق النينجا الخاص بي في تعلم النحو!</b><br><i>'لن أسحب كلماتي أبدًا، ولن أستسلم في فهم الإعراب. هذا هو طريق النينجا الخاص بي!'</i> |
| `event.naruto.marquee.0` | DATTEBAYO! — Pahami kaidah Nahwu sampai menjadi Master Hokage Keilmuan! | DATTEBAYO! — أتقن قواعد النحو حتى تصبح هوكاغي العلم! |
| `event.naruto.marquee.1` | من جد وجد — Barangsiapa yang bersungguh-sungguh melatih Jurus I'rob-nya, dia yang akan berhasil. | من جد وجد — من اجتهد بصدق في تدريب تقنية الإعراب، فهو الذي سينجح. |
| `event.naruto.marquee.2` | Pantang menyerah dan tidak pernah menarik kata-kata — Itulah Jalan Ninja Santri Nahwu! | لا تستسلم أبدًا ولا تسحب كلماتك — هذا هو طريق نينجا طالب النحو! |
| `event.naruto.marquee.3` | Keluarkan Segel Jurus Tashrif & I'lal untuk menembus kitab-kitab gundul! | أطلق أختام تقنيتي التصريف والإعلال لاختراق الكتب غير المشكولة! |
| `event.naruto.report_badge` | HOKAGE | HOKAGE |
| `lang.picker.title` | Pilih Bahasa | اختر اللغة |
| `lang.globe.title` | Ganti bahasa | تغيير اللغة |
| `lang.prompt.offer` | Beralih ke {lang}? | التبديل إلى {lang}؟ |
| `lang.prompt.yes` | Ya | نعم |
| `lang.prompt.no` | Tidak | لا |

## Daftar RAGU — butuh keputusan Bos

1. **Nama pangkat DITERJEMAHKAN** (keputusan eksplisit, lihat atas): Prajurit→جندي، Jendral→جنرال، Panglima Besar→القائد الأعظم، Kaisar→الإمبراطور. Alternatif: dipertahankan sebagai istilah khas My Nahwu. Dampak: payload `rankText` ke profil Aksara ikut berbahasa Arab saat bahasa Arab aktif — apakah payload ke Aksara harus tetap Indonesia? (Sama seperti butir EN #1.)
2. **"Jendral" → "جنرال"** — kata serapan dari Inggris (General). Alternatif baku militer Arab: **لواء** (Liwa') atau **فريق** (Fariq). **"Panglima Besar" → "القائد الأعظم"**; alternatif **القائد الأكبر** atau **القائد العام**. **"Kaisar" → "الإمبراطور"**; alternatif klasik **قيصر** (Qayshar). Mana yang paling pas sebagai nama pangkat?
3. **Nama kitab: huruf Arab vs Latin** — draf ini memakai huruf Arab (الآجرومية، العمريطية، الألفية، ألفية ابن مالك) karena itulah nama asli kitab-kitab tersebut. Alternatif: dipertahankan Latin "Jurumiyah / Imrithi / Alfiyah" seperti di EN. Dampak: hanya label tampilan yang berubah; kunci level dan nama file bank soal tetap Latin.
4. **Tagline "Makin Paham, Makin Tahu."** → "افهم أكثر، اعرف أكثر." (mengikuti EN "Understand More, Know More."). Alternatif: dipertahankan sebagai slogan. (Dipakai di `<title>` dan meta description.)
5. **"Santri" → "طالب العلم" dan "pesantren" → "المعهد"** — diterjemahkan ke Arab baku. Alternatif: transliterasi "سانتري" / "بيسانترين" sebagai istilah khas. "طالب العلم" lebih jelas bagi pembaca Arab, tapi kehilangan kekhasan; "سانتري" lebih khas tapi asing. Berdampak besar karena muncul di seluruh teks Hari Santri Nasional dan marquee Naruto.
6. **"Nusantara"** — di teks berjalan diterjemahkan **الأرخبيل** (mengikuti EN "the Archipelago"), tapi di judul/label dipertahankan sebagai transliterasi **نوسانتارا** (mengikuti EN yang mempertahankan "NUSANTARA" di judul koleksi dan label filosofi). Apakah konsisten, atau semuanya "الأرخبيل", atau semuanya transliterasi?
7. **Nama-nama Indonesia (orang, tempat, monumen) dipertahankan Latin** — Yupa, Kutai, Somba Opu, Gowa, Borobudur, Musi, Rinjani, Madura, Wilwatikta, Raja Ampat, Mahapatih Gajah Mada, Diponegoro, Mojokerto, Maqoshidana — mengikuti pola EN (nama diri tidak diterjemahkan). Alternatif: transliterasi ke huruf Arab (بوروبودور، رينجاني...). Perhatian: nama Latin di tengah kalimat RTL dapat mengganggu alur baca — perlu uji visual RTL.
8. **Nama pendek medali dipertahankan Latin sebagai nama diri** (pola EN): "Prasasti Yupa", "Somba Opu", "Monas", "Api Abadi", "Garuda", dsb. — bukan diterjemahkan. Sama untuk semua nama medali.
9. **"Syarah" → "الشرح"** — kata Indonesianya sendiri berasal dari Arab شرح، jadi bentuk Arabnya adalah الشرح (tab, judul halaman, toast, pesan error). Berbeda dengan EN yang mempertahankan "Syarah" sebagai istilah. Apakah tab "Syarah" harus tetap "Syarah" (Latin) sebagai nama fitur, atau "الشرح"?
10. **"Lafadz" → "اللفظ"** (bentuk Arab aslinya). Badge "LULUS LAFADZ" → "اللفظ ناجح"; "Lafadz Kitab" (teks darurat) → "لفظ الكتاب". Apakah "Lafadz" dipertahankan mentah seperti di EN ("LAFADZ PASSED")?
11. **Dawuh 0–4: bagian kedua adalah parafrase Arab** — karena teks aslinya sudah Arab, "terjemahan" Indonesianya menjadi penjelasan Arab yang hampir identik dengan aslinya (dawuh.2 kedua bagiannya nyaris sama persis). Apakah bagian kedua sebaiknya dihapus (hanya tampilkan teks Arabnya), atau dipertahankan sebagai penjelasan?
12. **Dawuh.5 (definisi Kalam)**: "dengan disengaja" diterjemahkan mengikuti definisi klasik **بالوضع** (اللفظ المركّب المفيد بالوضع). Alternatif harfiah "بالقصد". Mana yang dipakai?
13. **"Dirgahayu"** → "عاشت جمهورية إندونيسيا!" (harfiah "panjang umur/hidup"), berbeda dengan EN "Happy Independence Day". Apakah ucapan ini sudah tepat, atau "عيد استقلال سعيد!"?
14. **"Hari Santri Nasional"** → "اليوم الوطني لطلاب العلم". Alternatif: "اليوم الوطني للسانتري" (transliterasi). Lihat butir #5.
15. **"Maulid Nabi"** → "المولد النبوي". Tidak ada masalah ejaan seperti di EN ("Mawlid" vs "Maulid") karena ditulis huruf Arab.
16. **"Sapu Bersih Nuklir"** → "مسح نووي" (terjemahan harfiah, mengikuti EN "Nuclear Wipe"). Apakah istilah ini dipertahankan?
17. **Slang "brey"** dihilangkan di AR (seperti di EN — tidak ada padanan). Apakah "brey" dipertahankan sebagai ciri khas?
18. **"Combo Streak", "Perfect Run", "Recovery"** dipertahankan Inggris di dalam teks Arab (seperti di EN, karena sudah Inggris di teks Indonesia). Alternatif: diterjemahkan (سلسلة متتالية / جولة مثالية / تعافٍ).
19. **"PP"** dipertahankan di tombol Upload/Reset PP dan syarat medali Monas (mengikuti EN "Profile Photo (PP)"). Di Arab, singkatan "PP" tidak bermakna — apakah tetap dipakai atau ditulis lengkap "صورة الملف الشخصي" saja?
20. **"Frosted Glass"** → "زجاج مصنفر" (diterjemahkan; EN mempertahankannya karena sudah Inggris).
21. **"WINRATE"** → "معدل الفوز".
22. **"Bina" / "Tasrif" sebagai nama modul**: "صرف البناء" / "صرف التصريف" (mengikuti pola EN "Shorof bina" / "Shorof tashrif"). "صرف التصريف" terdengar berulang — alternatif: "البناء" dan "التصريف" saja.
23. **"WAYAHE WAYAHE"** (bahasa Jawa) dan **"Dattebayo!"** dipertahankan tanpa terjemahan (seperti EN).
24. **"Hokage"** — di teks berjalan ditransliterasi **هوكاغي** (marquee Naruto), tapi badge rapor tetap Latin "HOKAGE" (seperti EN). Apakah transliterasi ini bisa diterima, atau dipertahankan Latin di semua tempat?
25. **"17 Agustus 1945"** → "17 أغسطس 1945" (nama bulan Arab). Format tanggal saat bahasa Arab aktif memakai locale `ar` (mis. "2 ديسمبر 2026") — otomatis lewat `getLocale()` bila koordinator menambahkan `'ar'`.
26. **"Masuk dengan AMOGENZ"** → "تسجيل الدخول بحساب AMOGENZ" (dipilih "تسجيل الدخول", padanan "Sign in" di EN).
27. **"IG" / "DM IG" / "SS"**: "IG DM" diterjemahkan menjadi "رسائل إنستغرام المباشرة" (singkatan IG tidak dipertahankan), tapi "(SS)" dipertahankan di `report.tip`. Apakah "IG" harus dipertahankan mentah seperti di EN?
28. **Tab "Kartu"** → "البطاقات" (mengikuti EN "Cards"). Alternatif: "الإنجازات".
29. **"Salam"**: "Assalamu'alaikum" → "السلام عليكم" (bentuk Arab penuh, bukan transliterasi).
30. **Tanda persen**: dipakai "٪" (Arab) di `toast.bg_darkness`; alternatif "%" Latin seperti ID/EN.
31. **Tidak ada kunci `settings.language.ar`** — SELESAI saat wiring: label "العربية" ditulis hardcoded di <option> (nama bahasa selalu tampil dalam bahasanya sendiri), jadi kunci ini tidak diperlukan; paritas 355 dipertahankan.

## Yang TIDAK diterjemahkan (sengaja)

- Teks Arab (ayat, dawuh, lafadz) — tidak diubah (ejaan asli dipertahankan, termasuk فى/الى tanpa hamzah di dawuh.0).
- Istilah nahwu/shorof dalam bentuk Arab aslinya: الاسم، الفعل، الحرف، الإعراب، المجرور، المرفوع، المنصوب، الجرّ، المبتدأ، الخبر، الفاعل، المفعول به، الصرف، التصريف، الإعلال، البناء، الكلام، اللفظ، النظم، الأبيات، الشواهد، السند، المشايخ، الأقوال، الشرح، طالب العلم، المعهد، الأولياء، السند، الأدب.
- Nama kitab dalam huruf Arab: الآجرومية، العمريطية، الألفية (ابن مالك)، الصرف.
- Nama medali Nusantara + nama pendeknya, nama event (HSN 26, MQSD 20, HOKAGE), nama produk (My Nahwu, Aksara, AMOGENZ, Nahwu OS, @nahwuos, @amogenz).
- Nama orang: Ammo.
- Nama-nama Indonesia sebagai nama diri (Latin): Yupa, Kutai, Somba Opu, Gowa, Borobudur, Musi, Rinjani, Madura, Wilwatikta, Raja Ampat, Mahapatih Gajah Mada, Diponegoro, Mojokerto, Maqoshidana.
- WAYAHE WAYAHE, Dattebayo!, Combo Streak, Perfect Run, Recovery, PP, iOS, Firebase, PNG.

## Catatan teknis (untuk koordinator)

- `lang/i18n.js` kini mengenal `'id'|'en'|'ar'` (wiring SELESAI tahap 2): `STRINGS_AR` diimpor, opsi ketiga di Pengaturan + tombol globe di navbar, deteksi otomatis `ar-*`, **RTL** (`document.dir = 'rtl'` saat Arab, `'ltr'` saat id/en) + verifikasi visual lolos; 5 kunci baru globe/prompt sudah masuk ketiga kamus (paritas 355).
- Format tanggal Arab memakai locale `ar` lewat `getLocale()` (mis. "2 ديسمبر 2026").
- `setLang('ar')` memicu event `mynahwu:lang-changed` yang sama seperti bahasa lain; `script.js` dan `nahwu-login.js` me-render ulang teks dinamis dari `t()`.
- Placeholder `{var}`/`{n}` dipertahankan persis di semua nilai (terverifikasi otomatis: 0 mismatch).
- Salinan `deploy/` TIDAK disentuh (output deploy, bukan sumber). `version.json` tidak diubah, `?v=` tidak dinaikkan, tidak ada deploy. Ini draf.
- Meta Open Graph / Twitter Card / JSON-LD masih Indonesia (SEO) — belum diterjemahkan.
- Titah Bos 2 Des ~16:48 WIB (diteruskan ke koordinator sebagai tambahan skop tahap 2, bukan bagian draf ini): switcher bahasa jangan cuma tersembunyi di Pengaturan — harus ada tombol globe yang kelihatan di layar utama + prompt sekali saat kunjungan pertama bila bahasa terdeteksi beda; auto tetap pakai bahasa browser sebagai sinyal utama, IP negara hanya cadangan.
