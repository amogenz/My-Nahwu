# Terjemahan UI — My Nahwu (Bilingual Indonesia / English)

Draf lokal, 2 Desember 2026. Default bahasa tetap **Indonesia**. Bank soal TIDAK termasuk di sini (dikerjakan terpisah).

Cara pakai: `lang/id.js` (`STRINGS_ID`) dan `lang/en.js` (`STRINGS_EN`) memakai kunci yang sama persis; `lang/i18n.js` menyediakan `t(kunci, {var})`, `applyI18n()`, `initI18n()`, `setLang('id'|'en')`, dan `getLocale()`. Bahasa tersimpan di `localStorage` kunci `mynahwu_lang`.

Aturan terjemahan: istilah nahwu TETAP Arab/transliterasi (Isim, Fi'il, Huruf, I'rob, Majrur, Rafa', Nashab, Jarr, Mubtada, Khobar, Fa'il, Maf'ul, Shorof, Tashrif, I'lal, Bina, Tasrif, Kalam, lafazh, nadham, syawahid, sanad, masyayikh, dawuh, Syarah, santri, pesantren, wali); nama kitab tetap (Jurumiyah, Imrithi, Alfiyah, Shorof); nama medali Nusantara tetap sebagai nama diri; teks Arab tidak diubah, hanya bagian Indonesianya yang diterjemahkan.

## Tabel kunci | Indonesia | English

| Kunci | Indonesia | English |
|---|---|---|
| `meta.title` | My Nahwu — Makin Paham, Makin Tahu. | My Nahwu — Understand More, Know More. |
| `meta.description` | My Nahwu — Makin Paham, Makin Tahu. Platform belajar Nahwu Shorof interaktif & analisis I'rob mendalam berbasis antarmuka iOS. Rujukan Kitab Matan Al-Jurumiyah, Imrithi, hingga Alfiyah Ibnu Malik. Powered by Amogenz Lab (Inovasi Teknologi AMOGENZ Mojokerto). | My Nahwu — Understand More, Know More. An interactive Nahwu Shorof learning platform with in-depth I'rob analysis and an iOS-style interface. Referencing the books Matan Al-Jurumiyah, Imrithi, and Alfiyah Ibnu Malik. Powered by Amogenz Lab (AMOGENZ Mojokerto Technology Innovation). |
| `nav.home` | Home | Home |
| `nav.kartu` | Kartu | Cards |
| `nav.syarah` | Syarah | Syarah |
| `nav.info` | Info | Info |
| `nav.amogenz_web` | Web Amogenz | Amogenz Website |
| `hero.greeting` | Assalamu'alaikum | Assalamu'alaikum |
| `hero.greeting_name` | Assalamu'alaikum, {name} | Assalamu'alaikum, {name} |
| `hero.subtitle` | Saya <b>Ammo</b>. Mari mengasah pemahaman I'rob dan kaidah kitab Nahwu Shorof secara interaktif. | I'm <b>Ammo</b>. Let's sharpen your understanding of I'rob and the rules of the Nahwu Shorof books, interactively. |
| `home.choose_level` | PILIH TINGKATAN KITAB | CHOOSE YOUR BOOK LEVEL |
| `home.start` | Mulai Belajar | Start Learning |
| `level.lv1` | Jurumiyah · Lv 1 | Jurumiyah · Level 1 |
| `level.lv1.name` | Jurumiyah | Jurumiyah |
| `level.lv1.desc` | Level 1 · Pemula | Level 1 · Beginner |
| `level.lv2` | Imrithi · Lv 2 | Imrithi · Level 2 |
| `level.lv2.name` | Imrithi | Imrithi |
| `level.lv2.desc` | Level 2 · Menengah | Level 2 · Intermediate |
| `level.alfiyah_isim` | Alfiyah Isim | Alfiyah Isim |
| `level.alfiyah_isim.name` | Alfiyah Isim | Alfiyah Isim |
| `level.alfiyah_isim.desc` | Lanjut · Isim | Advanced · Isim |
| `level.alfiyah_fiil` | Alfiyah Fi'il | Alfiyah Fi'il |
| `level.alfiyah_fiil.name` | Alfiyah Fi'il | Alfiyah Fi'il |
| `level.alfiyah_fiil.desc` | Lanjut · Fi'il | Advanced · Fi'il |
| `level.shorof` | Shorof | Shorof |
| `level.shorof.name` | Shorof | Shorof |
| `level.shorof.desc` | Tashrif & I'lal | Tashrif & I'lal |
| `level.bina` | Bina | Bina |
| `level.bina.name` | Shorof bina | Shorof bina |
| `level.bina.desc` | Shorof · i'lal | Shorof · I'lal |
| `level.tasrif` | Tasrif | Tasrif |
| `level.tasrif.name` | Shorof tashrif | Shorof tashrif |
| `level.tasrif.desc` | Shorof · Fi'il | Shorof · Fi'il |
| `resume.unfinished` | SOAL BELUM SELESAI | UNFINISHED QUIZ |
| `resume.continue` | Lanjutkan | Continue |
| `resume.delete_session` | Hapus Sesi | Delete Session |
| `resume.stopped_at_step` | Berhenti di Langkah {n} | Stopped at Step {n} |
| `quiz.preparing` | Menyiapkan Soal... | Preparing Questions... |
| `quiz.report_issue` | Laporkan Soal | Report Question |
| `quiz.history_warning` | Kamu pernah salah pada langkah ini sebelumnya. | You got this step wrong before. |
| `quiz.loading_sentence` | Memuat... | Loading... |
| `quiz.loading_word` | ... | ... |
| `quiz.loading_question` | Memuat pertanyaan... | Loading question... |
| `quiz.step_label` | LANGKAH {n}/{total} | STEP {n}/{total} |
| `quiz.choose_answer` | Pilih jawaban yang tepat: | Choose the correct answer: |
| `quiz.correct_fallback` | Jawaban kamu tepat! | Your answer is correct! |
| `quiz.fallback_sentence` | Lafadz Kitab | Kitab phrase |
| `user.default_name` | Pengguna My Nahwu | My Nahwu User |
| `user.default_greeting_name` | Ammo | Ammo |
| `kartu.title` | Pencapaian & Koleksi | Achievements & Collection |
| `kartu.rank_tab` | Pangkat Utama | Main Rank |
| `kartu.medals_tab` | Medali | Medals |
| `kartu.current_rank` | PANGKAT SAAT INI | CURRENT RANK |
| `kartu.rank_list` | DAFTAR TINGKATAN PANGKAT | RANK TIERS |
| `kartu.medals_collection` | KOLEKSI MEDALI NUSANTARA | NUSANTARA MEDAL COLLECTION |
| `kartu.medals_hint` | Ketuk medali untuk melihat detail filosofi dan syarat pembukaannya. | Tap a medal to see its philosophy and how to unlock it. |
| `rank.prajurit` | Prajurit | Soldier |
| `rank.jendral` | Jendral | General |
| `rank.panglima` | Panglima Besar | Grand Commander |
| `rank.kaisar` | Kaisar | Emperor |
| `rank.range.prajurit` | 0 - 19 Jawaban Benar | 0 - 19 Correct Answers |
| `rank.range.jendral` | 20 - 49 Jawaban Benar | 20 - 49 Correct Answers |
| `rank.range.panglima` | 50 - 99 Jawaban Benar | 50 - 99 Correct Answers |
| `rank.range.kaisar` | 100+ Jawaban Benar | 100+ Correct Answers |
| `rank.score_count` | {n} Jawaban Benar | {n} Correct Answers |
| `rank.next` | Selesaikan {n} soal lagi untuk naik ke {rank} | Answer {n} more questions to rank up to {rank} |
| `rank.next_max_label` | Mencapai Pangkat Tertinggi! | Reaching the Highest Rank! |
| `rank.max_reached` | Selamat! Kamu telah berada di Pangkat Tertinggi. | Congratulations! You have reached the highest rank. |
| `common.locked` | Terkunci | Locked |
| `common.unlocked` | Terbuka | Unlocked |
| `common.close` | Tutup | Close |
| `common.save` | Simpan | Save |
| `common.copy` | Salin | Copy |
| `medal.prasasti_yupa.name` | Prasasti Yupa | Prasasti Yupa |
| `medal.prasasti_yupa.short` | Prasasti Yupa | Prasasti Yupa |
| `medal.prasasti_yupa.req` | Menjawab 1 soal pertama di aplikasi. | Answer your first question in the app. |
| `medal.prasasti_yupa.philosophy` | Yupa di Kutai adalah bukti tertulis tertua di Nusantara. Langkah pertamamu mencatat sejarah awal perjalanan menuntut ilmu Nahwu. | The Yupa in Kutai is the oldest written evidence in the Archipelago. Your first step records the beginning of your journey in learning Nahwu. |
| `medal.sumpah_palapa.name` | Sumpah Palapa | Sumpah Palapa |
| `medal.sumpah_palapa.short` | Sumpah Palapa | Sumpah Palapa |
| `medal.sumpah_palapa.req` | Menjawab 10 langkah/soal berturut-turut tanpa salah (Combo Streak). | Answer 10 steps/questions in a row without a mistake (Combo Streak). |
| `medal.sumpah_palapa.philosophy` | Membuat ikrar teguh sebagaimana Mahapatih Gajah Mada menembus rintangan demi menyatukan pemahaman kaidah tanpa goyah. | Make a firm pledge, as Mahapatih Gajah Mada pushed through obstacles to unite understanding of the rules without wavering. |
| `medal.benteng_somba_opu.name` | Benteng Somba Opu | Benteng Somba Opu |
| `medal.benteng_somba_opu.short` | Somba Opu | Somba Opu |
| `medal.benteng_somba_opu.req` | Menyelesaikan 1 sesi analisis kalimat dengan Akurasi 100% (Perfect Run). | Complete one sentence-analysis session with 100% accuracy (Perfect Run). |
| `medal.benteng_somba_opu.philosophy` | Pertahanan Somba Opu di Gowa yang tangguh dan tak tertembus, merajai ketelitian tanpa celah dalam analisis I'rob. | The sturdy, impenetrable Somba Opu fortress in Gowa — mastering precision without a gap in I'rob analysis. |
| `medal.laskar_diponegoro.name` | Laskar Diponegoro | Laskar Diponegoro |
| `medal.laskar_diponegoro.short` | Diponegoro | Diponegoro |
| `medal.laskar_diponegoro.req` | Berhasil menjawab benar pada soal yang sebelumnya pernah salah (Recovery). | Answer correctly a question you previously got wrong (Recovery). |
| `medal.laskar_diponegoro.philosophy` | Semangat perang gerilya Pangeran Diponegoro yang selalu bangkit merancang strategi baru dari kekeliruan masa lalu. | The guerrilla spirit of Prince Diponegoro, always rising to devise a new strategy from past mistakes. |
| `medal.candi_borobudur.name` | Candi Borobudur | Candi Borobudur |
| `medal.candi_borobudur.short` | Borobudur | Borobudur |
| `medal.candi_borobudur.req` | Menyelesaikan analisis kalimat di Level Jurumiyah (Level 1). | Complete a sentence analysis at the Jurumiyah level (Level 1). |
| `medal.candi_borobudur.philosophy` | Pondasi megah Candi Borobudur mencerminkan penguasaan bab-bab awal Matan Al-Jurumiyah sebagai landasan kokoh. | The magnificent foundation of Borobudur Temple reflects mastery of the opening chapters of Matan Al-Jurumiyah as a solid foundation. |
| `medal.jembatan_ampera.name` | Jembatan Ampera | Jembatan Ampera |
| `medal.jembatan_ampera.short` | Ampera | Ampera |
| `medal.jembatan_ampera.req` | Menyelesaikan analisis kalimat di Level Imrithi (Level 2). | Complete a sentence analysis at the Imrithi level (Level 2). |
| `medal.jembatan_ampera.philosophy` | Penghubung megah di Sungai Musi, menyambungkan pemahaman pemula menuju kedalaman bait-bait nadham Imrithi. | The grand bridge over the Musi River, connecting a beginner's understanding to the depths of the Imrithi nadham verses. |
| `medal.puncak_rinjani.name` | Puncak Rinjani | Puncak Rinjani |
| `medal.puncak_rinjani.short` | Rinjani | Rinjani |
| `medal.puncak_rinjani.req` | Menyelesaikan analisis kalimat di Level Alfiyah Isim. | Complete a sentence analysis at the Alfiyah Isim level. |
| `medal.puncak_rinjani.philosophy` | Mencapai ketinggian Puncak Rinjani mewakili ketangguhan menaklukkan kerumitan hukum-hukum Isim dalam Alfiyah Ibnu Malik. | Reaching the summit of Mount Rinjani represents the resilience to conquer the complexities of the rules of Isim in the Alfiyah of Ibnu Malik. |
| `medal.laksamana_malahayati.name` | Laksamana Malahayati | Laksamana Malahayati |
| `medal.laksamana_malahayati.short` | Malahayati | Malahayati |
| `medal.laksamana_malahayati.req` | Menyelesaikan analisis kalimat di Level Alfiyah Fi'il. | Complete a sentence analysis at the Alfiyah Fi'il level. |
| `medal.laksamana_malahayati.philosophy` | Ketangkasan sang panglima laut perempuan pertama di dunia dalam mengarungi Samudra Fi'il dan perubahannya. | The skill of the world's first female naval commander in sailing the ocean of Fi'il and its changes. |
| `medal.sultan_hasanuddin.name` | Sultan Hasanuddin | Sultan Hasanuddin |
| `medal.sultan_hasanuddin.short` | Hasanuddin | Hasanuddin |
| `medal.sultan_hasanuddin.req` | Menyelesaikan latihan pada Modul Shorof (Tashrif & I'lal). | Complete an exercise in the Shorof module (Tashrif & I'lal). |
| `medal.sultan_hasanuddin.philosophy` | Keberanian Ayam Jantan dari Timur menembus kerumitan perubahan bentuk kata (Shorof) dan kaidah I'lal. | The courage of the Rooster of the East in breaking through the complexity of word-form changes (Shorof) and the rules of I'lal. |
| `medal.api_nan_tak_kunjung_padam.name` | Api Nan Tak Kunjung Padam | Api Nan Tak Kunjung Padam |
| `medal.api_nan_tak_kunjung_padam.short` | Api Abadi | Api Abadi |
| `medal.api_nan_tak_kunjung_padam.req` | Mencapai akumulasi total 25 Jawaban Benar. | Reach a total of 25 correct answers. |
| `medal.api_nan_tak_kunjung_padam.philosophy` | Semangat abadi bagaikan api alami Madura yang tak pernah padam menerangi konsistensi belajar. | An undying spirit, like the natural fire of Madura that never goes out, lighting the way for consistent learning. |
| `medal.ksatria_majapahit.name` | Ksatria Majapahit | Ksatria Majapahit |
| `medal.ksatria_majapahit.short` | Majapahit | Majapahit |
| `medal.ksatria_majapahit.req` | Mencapai akumulasi total 50 Jawaban Benar. | Reach a total of 50 correct answers. |
| `medal.ksatria_majapahit.philosophy` | Ketangguhan benteng pertahanan prajurit Wilwatikta dalam menguasai ragam soal dan syawahid. | The resilience of the Wilwatikta warriors' fortress in mastering many kinds of questions and syawahid. |
| `medal.garda_nusantara.name` | Garda Nusantara | Garda Nusantara |
| `medal.garda_nusantara.short` | Garda | Garda |
| `medal.garda_nusantara.req` | Mencapai akumulasi total 100 Jawaban Benar. | Reach a total of 100 correct answers. |
| `medal.garda_nusantara.philosophy` | Menjadi pelindung ilmu dan penjaga tradisi keilmuan pesantren yang berintegritas tinggi. | Becoming a guardian of knowledge and keeper of the pesantren's scholarly tradition with high integrity. |
| `medal.nusantara.name` | Nusantara | Nusantara |
| `medal.nusantara.short` | Nusantara | Nusantara |
| `medal.nusantara.req` | Menjawab 194 soal benar dan 5 benar berturut-turut (1945). | Answer 194 questions correctly, with 5 correct in a row (1945). |
| `medal.nusantara.philosophy` | Simbol Kemerdekaan 1945 — melambangkan puncak kejayaan dan ketangguhan penguasaan ilmu di seluruh penjuru Nusantara. | A symbol of the 1945 Independence — representing the peak of glory and resilience in mastering knowledge across the Archipelago. |
| `medal.monumen_nasional.name` | Monumen Nasional | Monumen Nasional |
| `medal.monumen_nasional.short` | Monas | Monas |
| `medal.monumen_nasional.req` | Pertama kali mengganti Foto Profil (PP) di halaman Pengaturan. | Change your profile photo (PP) for the first time on the Settings page. |
| `medal.monumen_nasional.philosophy` | Tugu kebanggaan nasional sebagai simbol identitas diri dan semangat juang yang menjulang tinggi. | A monument of national pride, a symbol of self-identity and a soaring fighting spirit. |
| `medal.pesona_raja_ampat.name` | Pesona Raja Ampat | Pesona Raja Ampat |
| `medal.pesona_raja_ampat.short` | Raja Ampat | Raja Ampat |
| `medal.pesona_raja_ampat.req` | Pertama kali mengubah Wallpaper Latar atau Warna Aksen aplikasi. | Change the background wallpaper or the app accent color for the first time. |
| `medal.pesona_raja_ampat.philosophy` | Keindahan visual kepulauan Raja Ampat yang memperelok tampilan antarmuka tempat menuntut ilmu. | The visual beauty of the Raja Ampat islands, beautifying the interface where you seek knowledge. |
| `medal.garuda_pancasila.name` | Garuda Pancasila | Garuda Pancasila |
| `medal.garuda_pancasila.short` | Garuda | Garuda |
| `medal.garuda_pancasila.req` | Pertama kali mengunduh atau membagikan Rapor Hasil (PNG). | Download or share your Result Report (PNG) for the first time. |
| `medal.garuda_pancasila.philosophy` | Mengepakkan sayap lambang negara untuk mensyiarkan prestasi dan dorongan motivasi belajar. | Spreading the wings of the national emblem to share your achievement and inspire learning. |
| `medal.wali_sanga.name` | Wali Sanga | Wali Sanga |
| `medal.wali_sanga.short` | Wali Sanga | Wali Sanga |
| `medal.wali_sanga.req` | Membuka link Komunitas / Grup Diskusi di tab Info. | Open the Community / Discussion Group link on the Info tab. |
| `medal.wali_sanga.philosophy` | Meneladani kearifan sembilan wali dalam merangkul masyarakat dan memperluas majelis ilmu. | Following the wisdom of the nine saints in embracing the community and widening the circle of learning. |
| `medal.how_to_unlock` | CARA MEMBUKA | HOW TO UNLOCK |
| `medal.philosophy_label` | FILOSOFI NUSANTARA | NUSANTARA PHILOSOPHY |
| `medal.default_name` | Nama Medali | Medal Name |
| `medal.default_req` | Syarat membuka medali... | Medal unlock requirement... |
| `medal.default_philosophy` | Filosofi kebudayaan... | Cultural philosophy... |
| `medal.best` | Medali Terbaik | Best Medal |
| `medals.count` | {n}/17 Medali | {n}/17 Medals |
| `dawuh.0` | من تبحر فى علم النحو اهتدى الى كل العلوم - Barangsiapa mendalami ilmu Nahwu, akan mendapat petunjuk ke segala ilmu. | من تبحر فى علم النحو اهتدى الى كل العلوم - Whoever delves deeply into the science of Nahwu will be guided to all sciences. |
| `dawuh.1` | تعلموا العربية فإنها من دينكم - Pelajarilah bahasa Arab, karena ia adalah bagian dari agamamu. (Umar bin Khattab) | تعلموا العربية فإنها من دينكم - Learn Arabic, for it is part of your religion. (Umar bin Khattab) |
| `dawuh.2` | النحو في الكلام كالملح في الطعام - Nahwu dalam ucapan ibarat garam dalam masakan. | النحو في الكلام كالملح في الطعام - Nahwu in speech is like salt in food. |
| `dawuh.3` | الخطأ في النحو كالجذام في الوجه - Kesalahan dalam Nahwu ibarat cacat di wajah. | الخطأ في النحو كالجذام في الوجه - A mistake in Nahwu is like a blemish on the face. |
| `dawuh.4` | من جد وجد - Barangsiapa bersungguh-sungguh, pasti dapat. | من جد وجد - Whoever strives sincerely will surely succeed. |
| `dawuh.5` | Kalam menurut ahli nahwu adalah lafazh yang tersusun yang memberi faedah dengan disengaja. | Kalam, according to the scholars of nahwu, is a composed lafazh that conveys a complete meaning, said deliberately. |
| `dawuh.6` | Awal ilmu adalah diam, kemudian mendengarkan, menghafal, dan mengamalkan. | The beginning of knowledge is silence, then listening, memorizing, and practicing it. |
| `dawuh.7` | Ilmu tanpa amal bagaikan pohon tanpa buah. | Knowledge without practice is like a tree without fruit. |
| `dawuh.8` | Setiap Fa'il itu Rafa', every Maf'ul itu Nashob. Pahami kaidah ini sebagai pondasi dasar. | Every Fa'il is Rafa', every Maf'ul is Nashab. Understand this rule as the basic foundation. |
| `toast.saved` | Pengaturan tersimpan | Settings saved |
| `toast.medal_unlocked` | Medali Terbuka: {medal}! | Medal Unlocked: {medal}! |
| `toast.pp_updated` | Foto profil diperbarui | Profile photo updated |
| `toast.accent_updated` | Warna aksen diperbarui | Accent color updated |
| `toast.bg_default` | Latar kembali ke default iOS | Background restored to iOS default |
| `toast.bg_gradient` | Latar gradasi diperbarui | Gradient background updated |
| `toast.wallpaper_set` | Wallpaper HP dipasang! | Phone wallpaper applied! |
| `toast.bg_darkness` | Kegelapan wallpaper: {v}% | Wallpaper darkness: {v}% |
| `toast.card_blur` | Blur kartu: {v}px | Card blur: {v}px |
| `toast.name_saved` | Nama berhasil disimpan | Name saved |
| `toast.session_resumed` | Progres berhasil dilanjutkan! | Progress resumed! |
| `toast.session_load_failed` | Gagal memuat sesi tersimpan | Failed to load the saved session |
| `toast.session_saved` | Progres kuis tersimpan | Quiz progress saved |
| `toast.session_deleted` | Sesi kuis dihapus | Quiz session deleted |
| `toast.rendering_png` | Mengolah Gambar HD... | Rendering HD image... |
| `toast.png_downloaded` | Gambar Rapor HD Berhasil Diunduh! | HD Report image downloaded! |
| `toast.png_failed` | Gagal mengunduh gambar | Failed to download the image |
| `toast.syarah_copied` | Syarah disalin! | Syarah copied! |
| `toast.syarah_result_copied` | Hasil syarah disalin! | Syarah result copied! |
| `toast.report_copied` | 📋 Detail disalin! Silakan tempel di DM IG | 📋 Details copied! Paste them in the IG DM |
| `toast.no_active_question` | ⚠️ Belum ada soal yang aktif | ⚠️ No active question yet |
| `toast.aksara_linked` | Akun Aksara terhubung | Aksara account linked |
| `modal.correct_title` | Benar | Correct |
| `modal.wrong_title` | Kurang Tepat | Not Quite |
| `modal.wrong_body` | Jawaban Benar: <b>{answer}</b><br><br>{explanation} | Correct Answer: <b>{answer}</b><br><br>{explanation} |
| `modal.continue` | Lanjut | Continue |
| `modal.agree` | Setuju | Agree |
| `modal.cancel` | Batal | Cancel |
| `modal.default_msg` | Penjelasan... | Explanation... |
| `confirm.new_quiz_title` | Mulai Kuis Baru? | Start a New Quiz? |
| `confirm.new_quiz_msg` | Sesi kuis yang tersimpan sebelumnya akan dihapus. | Your previously saved quiz session will be deleted. |
| `confirm.wipe_title` | ⚠️ Sapu Bersih Nuklir? | ⚠️ Nuclear Wipe? |
| `confirm.wipe_msg` | Tindakan ini akan MEMUSNAHKAN SELURUH cache, foto profil, wallpaper, data poin, medali, session, dan cookie sampai 0 KB bersih total tanpa sisa! | This will DESTROY ALL cache, profile photo, wallpaper, points, medals, session data, and cookies — wiped completely to 0 KB! |
| `error.db_download` | Gagal mengunduh database: {db} (Status: {status}) | Failed to download the database: {db} (Status: {status}) |
| `error.db_format` | Format data file {db} tidak valid. | The data file format for {db} is invalid. |
| `error.db_empty` | Database kosong! | Database is empty! |
| `error.quiz_structure` | Struktur soal tidak lengkap. | Question structure is incomplete. |
| `alert.db_failed` | Gagal memuat database. Cek koneksi internet brey! | Failed to load the database. Check your internet connection! |
| `alert.png_not_ready` | Fitur gambar sedang disiapkan, brey! | This image feature is still being prepared! |
| `report.header` | [LAPORAN KESALAHAN SOAL - MY NAHWU] | [MY NAHWU QUESTION ERROR REPORT] |
| `report.level` | 📌 Kitab/Level: {v} | 📌 Book/Level: {v} |
| `report.id` | 🆔 ID Kalimat: {v} | 🆔 Sentence ID: {v} |
| `report.sentence` | 📖 Kalimat: {v} | 📖 Sentence: {v} |
| `report.word` | 🔤 Lafadz: {v} (Lafadz ke-{n} dari {total}) | 🔤 Lafadz: {v} (Lafadz {n} of {total}) |
| `report.step` | 🔢 Langkah: Langkah {n} dari {total} | 🔢 Step: Step {n} of {total} |
| `report.question` | ❓ Pertanyaan: {v} | ❓ Question: {v} |
| `report.footer` | (Tempel teks ini di DM IG @nahwuos, sertakan screenshot jika ada) | (Paste this text in the @nahwuos IG DM, with a screenshot if you have one) |
| `report.preview_title` | Pratinjau Laporan | Report Preview |
| `report.preview_desc` | Periksa detail soal di bawah ini sebelum dikirim ke Instagram <b>@nahwuos</b>: | Check the question details below before sending them to Instagram <b>@nahwuos</b>: |
| `report.loading_preview` | Memuat pratinjau... | Loading preview... |
| `report.tip` | <b>Tips:</b> Kamu bisa screenshot (SS) bagian yang kurang tepat jika ingin melampirkan foto soal ke DM. | <b>Tip:</b> You can screenshot (SS) the incorrect part if you want to attach a photo of the question to the DM. |
| `report.send` | Kirim Laporan ke IG | Send Report to IG |
| `report_card.subtitle` | Rapor Analisis I'rob Kitab | Kitab I'rob Analysis Report |
| `report_card.passed_badge` | LULUS LAFADZ | LAFADZ PASSED |
| `report_card.level` | KITAB / LEVEL | BOOK / LEVEL |
| `report_card.correct` | JAWABAN BENAR | CORRECT ANSWERS |
| `report_card.wrong` | SALAH | WRONG |
| `report_card.winrate` | WINRATE | WIN RATE |
| `report_card.download_png` | Unduh PNG (Bagikan) | Download PNG (Share) |
| `report_card.continue` | Lanjut Belajar | Continue Learning |
| `quote.translation` | "Barangsiapa mendalami ilmu Nahwu, akan mendapat petunjuk ke segala ilmu." | "Whoever delves deeply into the science of Nahwu will be guided to all sciences." |
| `footer.copyright` | My Nahwu · Amogenz.Inc © 2026 | My Nahwu · Amogenz.Inc © 2026 |
| `syarah.title` | Syarah & Riwayat | Syarah & History |
| `syarah.ai_title` | Analisis AI Syarah | AI Syarah Analysis |
| `syarah.ai_desc` | Ingin mensyarahi lafadz baru? Gunakan AI di Nahwu OS. | Want to analyze a new lafadz? Use the AI in Nahwu OS. |
| `syarah.open_ai` | Buka AI | Open AI |
| `syarah.saved_history` | RIWAYAT TERSIMPAN | SAVED HISTORY |
| `syarah.saved_count` | {n} Tersimpan | {n} Saved |
| `syarah.back_to_history` | Kembali ke Riwayat | Back to History |
| `syarah.loading` | Memuat data dari Firebase... | Loading data from Firebase... |
| `syarah.empty` | Belum ada riwayat tersimpan. | No saved history yet. |
| `syarah.load_failed` | Gagal memuat data dari database. | Failed to load data from the database. |
| `syarah.no_detail` | Detail syarah tidak tersedia. | Syarah details are not available. |
| `syarah.no_content` | Tidak ada detail isi syarah yang tersimpan. | No saved syarah content available. |
| `syarah.lafadz_fallback` | Lafadz | Lafadz |
| `syarah.lafadz_label` | LAFADZ: | LAFADZ: |
| `settings.title` | Pengaturan | Settings |
| `settings.general` | PENGATURAN UMUM | GENERAL SETTINGS |
| `settings.sound` | Suara Efek | Sound Effects |
| `settings.sound_desc` | Audio saat menjawab soal | Audio when answering questions |
| `settings.language` | Bahasa / Language | Bahasa / Language |
| `settings.language.desc` | Bahasa antarmuka aplikasi | App interface language |
| `settings.language.id` | Bahasa Indonesia | Bahasa Indonesia |
| `settings.language.en` | English | English |
| `lang.picker.title` | Pilih Bahasa | Choose Language |
| `lang.globe.title` | Ganti bahasa | Change language |
| `lang.prompt.offer` | Beralih ke {lang}? | Switch to {lang}? |
| `lang.prompt.yes` | Ya | Yes |
| `lang.prompt.no` | Tidak | No |
| `settings.personalize` | PERSONALISASI PROFIL & WALLPAPER | PROFILE & WALLPAPER PERSONALIZATION |
| `settings.nickname` | Nama Panggilan | Nickname |
| `settings.nickname_desc` | Tampil di profil & kartu rapor | Shown on your profile & report card |
| `settings.nickname_ph` | Ketik nama kamu... | Type your name... |
| `settings.profile_photo` | Foto Profil (PP) | Profile Photo (PP) |
| `settings.profile_photo_desc` | Ubah foto profil pengguna | Change your profile photo |
| `settings.upload_pp` | Upload PP | Upload PP |
| `settings.reset_pp` | Reset PP | Reset PP |
| `settings.wallpaper` | Wallpaper Latar | Background Wallpaper |
| `settings.wallpaper_desc` | Foto dari galeri HP kamu | A photo from your phone gallery |
| `settings.choose_bg` | Pilih Latar | Choose Background |
| `settings.reset_bg` | Reset Latar | Reset Background |
| `settings.accent` | Warna Aksen Aplikasi | App Accent Color |
| `settings.accent_desc` | Pilih warna tombol & indikator | Choose button & indicator colors |
| `settings.color_blue` | System Blue | System Blue |
| `settings.color_green` | Emerald Green | Emerald Green |
| `settings.color_purple` | Indigo Purple | Indigo Purple |
| `settings.color_orange` | Sunset Orange | Sunset Orange |
| `settings.bg_darkness` | Kegelapan Lapisan Wallpaper | Wallpaper Overlay Darkness |
| `settings.bg_darkness_desc` | Makin kecil, wallpaper makin terang | The smaller, the brighter the wallpaper |
| `settings.card_blur` | Efek Blur Kartu (Frosted Glass) | Card Blur Effect (Frosted Glass) |
| `settings.card_blur_desc` | Set ke 0px agar wallpaper tembus jernih | Set to 0px for a crystal-clear wallpaper |
| `settings.preset_bg` | Preset Latar Belakang | Background Presets |
| `settings.preset_bg_desc` | Pilih warna gradasi iOS | Choose an iOS gradient color |
| `settings.preset_default` | Default iOS | Default iOS |
| `settings.preset_sky` | Sky Blue | Sky Blue |
| `settings.preset_purple` | Soft Purple | Soft Purple |
| `settings.preset_peach` | Peach Pink | Peach Pink |
| `settings.integration` | INTEGRASI | INTEGRATION |
| `settings.storage_title` | PENYIMPANAN & PEMBERSIHAN MEMORI | STORAGE & MEMORY CLEANUP |
| `settings.storage_usage` | Penggunaan Memori Lokal | Local Memory Usage |
| `settings.storage_usage_desc` | Total ukuran data tersimpan | Total size of stored data |
| `settings.clear_cache` | Hapus Cache & Reset Data | Clear Cache & Reset Data |
| `settings.community` | KOMUNITAS & DISKUSI | COMMUNITY & DISCUSSION |
| `settings.instagram_dev` | Instagram Developer | Developer Instagram |
| `settings.feedback_group` | Grup Masukan My Nahwu | My Nahwu Feedback Group |
| `login.aksara` | Aksara | Aksara |
| `login.sign_in` | Masuk dengan AMOGENZ | Sign in with AMOGENZ |
| `login.sign_in_note` | Login memakai Akun AMOGENZ. My Nahwu tidak pernah menerima sandi kamu. | Sign in with your AMOGENZ Account. My Nahwu never receives your password. |
| `login.account_desc` | Akun AMOGENZ — Satu akun untuk semua layanan AMOGENZ. | AMOGENZ Account — One account for all AMOGENZ services. |
| `login.account_avatar_alt` | Foto profil Akun AMOGENZ | AMOGENZ Account profile photo |
| `login.linked_to` | Tertaut ke @{user} | Linked to @{user} |
| `login.linked_since` | Tertaut sejak {date}. | Linked since {date}. |
| `login.manage_account` | Kelola di portal Akun AMOGENZ | Manage in the AMOGENZ Account portal |
| `login.show_in_profile` | Tampilkan di profil Aksara | Show on Aksara profile |
| `login.sync_now` | Sinkronkan sekarang | Sync now |
| `login.disconnect` | Putuskan koneksi | Disconnect |
| `login.default_user_name` | Pengguna AMOGENZ | AMOGENZ User |
| `login.rank_line` | {rank} · {n} jawaban benar · My Nahwu | {rank} · {n} correct answers · My Nahwu |
| `login.rank_empty` | Belum ada jawaban benar — jawab kuis dulu untuk mulai naik rank. | No correct answers yet — answer the quiz first to start ranking up. |
| `login.disconnect_confirm` | Putuskan koneksi Aksara? Rank dan medali tidak akan tampil lagi di profil Aksara. | Disconnect Aksara? Your rank and medals will no longer appear on your Aksara profile. |
| `login.toast_disconnected` | Koneksi Aksara diputuskan | Aksara connection disconnected |
| `login.start_failed` | Gagal memulai login. Coba lagi. | Failed to start sign-in. Please try again. |
| `login.status.not_linked` | Belum terhubung ke Akun AMOGENZ | Not linked to an AMOGENZ Account |
| `login.status.hidden` | Terhubung — disembunyikan dari profil Aksara | Linked — hidden from Aksara profile |
| `login.status.not_sent` | Terhubung — pencapaian belum terkirim | Linked — achievements not sent yet |
| `login.status.synced` | Terhubung — tampil di profil Aksara | Linked — shown on Aksara profile |
| `login.status.failed` | Terhubung — sinkronisasi gagal | Linked — sync failed |
| `login.note.sign_in` | Masuk dengan Akun AMOGENZ untuk menautkan pencapaian My Nahwu ke profil Aksara. | Sign in with your AMOGENZ Account to link your My Nahwu achievements to your Aksara profile. |
| `login.note.hidden` | Pencapaian disembunyikan dari profil Aksara karena saklar mati. Nyalakan saklar untuk menampilkan lagi. | Achievements are hidden from your Aksara profile because the switch is off. Turn it on to show them again. |
| `login.note.not_sent` | Pencapaian belum terkirim ke profil Aksara. Ketuk “Sinkronkan sekarang” di bawah. | Achievements have not been sent to your Aksara profile yet. Tap “Sync now” below. |
| `login.note.synced` | Pencapaian disinkronkan ke profil Aksara{time}. | Achievements synced to your Aksara profile{time}. |
| `login.note.synced_last_failed` | Sinkronisasi terakhir gagal: {error} | Last sync failed: {error} |
| `login.note.failed_suffix` | Ketuk “Sinkronkan sekarang” untuk mencoba lagi. | Tap “Sync now” to try again. |
| `login.err.bridge_not_ready` | Skor My Nahwu belum siap — tutup lalu buka lagi Pengaturan. | My Nahwu score is not ready yet — close and reopen Settings. |
| `login.err.not_linked` | Belum terhubung — masuk dulu dengan Akun AMOGENZ. | Not linked yet — sign in with your AMOGENZ Account first. |
| `login.err.needs_aksara_account` | Akun Aksara belum ada — buka app Aksara dulu untuk membuat profil, lalu kembali ke sini. | No Aksara account yet — open the Aksara app first to create a profile, then come back here. |
| `login.err.token_expired` | Token akses Akun AMOGENZ kedaluwarsa — masuk ulang dengan Akun AMOGENZ. | Your AMOGENZ Account access token has expired — sign in again with your AMOGENZ Account. |
| `login.err.firebase_key_wrong` | Kunci API Firebase salah konfigurasi — laporkan ke pengembang. | Firebase API key is misconfigured — please report this to the developer. |
| `login.err.firebase_refresh_failed` | Gagal memperbarui token Firebase{code} — coba lagi nanti. | Failed to refresh the Firebase token{code} — please try again later. |
| `login.err.firebase_token_failed` | Gagal menukar token di portal Akun AMOGENZ{code} — coba lagi nanti. | Failed to exchange the token at the AMOGENZ Account portal{code} — please try again later. |
| `login.err.firebase_token_empty` | Portal tidak mengembalikan token Firebase — coba lagi nanti. | The portal did not return a Firebase token — please try again later. |
| `login.err.firebase_signin_failed` | Gagal masuk Firebase Aksara{code}{detail} — coba lagi nanti. | Failed to sign in to Aksara Firebase{code}{detail} — please try again later. |
| `login.err.write_denied` | Sinkronisasi ditolak server (izin tulis{code}). Login tetap tersimpan; coba lagi nanti. | Sync was rejected by the server (write permission{code}). Your sign-in is still saved; please try again later. |
| `login.err.write_failed` | Sinkronisasi gagal{code} — periksa koneksi lalu ketuk “Sinkronkan sekarang”. | Sync failed{code} — check your connection, then tap “Sync now”. |
| `login.err.generic` | Sinkronisasi gagal — coba lagi nanti. | Sync failed — please try again later. |
| `event.mqsd.badge` | Reuni 3 & Anniversary 7 | 3rd Reunion & 7th Anniversary |
| `event.mqsd.hero_subtitle` | <b>Selamat dan sukses atas terselenggaranya acara Reuni Ke-3 & Anniversary Ke-7 Wahda Maqoshidana!</b><br><i>'Tujuh tahun merangkai cerita, tiga kali kembali bersua. Mengikat sanad keilmuan, merawat ingatan, dan meneguhkan ukhuwah abadi.'</i> | <b>Congratulations on the 3rd Reunion & 7th Anniversary of Wahda Maqoshidana!</b><br><i>'Seven years of woven stories, three reunions. Binding the chain of knowledge, keeping memories alive, and strengthening eternal brotherhood.'</i> |
| `event.mqsd.marquee.0` | WAYAHE WAYAHE — Selamat & Sukses atas Terselenggaranya acara Reuni 3 & Anniversary 7 Wahda Maqoshidana! | WAYAHE WAYAHE — Congratulations on the 3rd Reunion & 7th Anniversary of Wahda Maqoshidana! |
| `event.mqsd.marquee.1` | Sahabat lama itu seperti buku bagus; meski jarang dibuka, ceritanya tak pernah berubah. | An old friend is like a good book; rarely opened, its story never changes. |
| `event.mqsd.marquee.2` | Pernah bertumbuh di bawah atap dan doa guru yang sama — Menukar rindu menjadi tawa yang nyata. | Once growing under the same roof and the same teacher's prayers — turning longing into real laughter. |
| `event.mqsd.marquee.3` | اللَّهُمَّ انْفَعْنَا بِمَا عَلَّمْتَنَا وَعَلِّمْنَا مَا يَنْفَعُنَا — Melanggengkan sanad dan kebersamaan santri Maqoshidana. | اللَّهُمَّ انْفَعْنَا بِمَا عَلَّمْتَنَا وَعَلِّمْنَا مَا يَنْفَعُنَا — Keeping alive the sanad and togetherness of the Maqoshidana santri. |
| `event.mqsd.report_badge` | MQSD 20 | MQSD 20 |
| `event.hsn2026.badge` | Hari Santri Nasional 2026 | National Santri Day 2026 |
| `event.hsn2026.hero_subtitle` | <b>Selamat Hari Santri Nasional 2026!</b><br><i>'Menguatkan Akar Tradisi, Menjaga Keutuhan Negeri — dari bilik pesantren, untuk Indonesia.'</i> | <b>Happy National Santri Day 2026!</b><br><i>'Strengthening the Roots of Tradition, Safeguarding the Nation — from the pesantren, for Indonesia.'</i> |
| `event.hsn2026.marquee.0` | Selamat Hari Santri Nasional 2026 — Menguatkan Akar Tradisi, Menjaga Keutuhan Negeri! | Happy National Santri Day 2026 — Strengthening the Roots of Tradition, Safeguarding the Nation! |
| `event.hsn2026.marquee.1` | 22 Oktober 1945: Resolusi Jihad — santri berdiri di garda terdepan kemerdekaan Indonesia. | 22 October 1945: the Jihad Resolution — santri stood at the forefront of Indonesian independence. |
| `event.hsn2026.marquee.2` | Santri hari ini: menguasai ilmu dan teknologi, tanpa tercerabut dari sanad, adab, dan tradisi para masyayikh. | Today's santri: mastering knowledge and technology, without being uprooted from the sanad, adab, and traditions of the masyayikh. |
| `event.hsn2026.marquee.3` | رَبِّ زِدْنِي عِلْمًا وَارْزُقْنِي فَهْمًا — Ya Allah, tambahkanlah ilmuku dan berilah aku pemahaman. | رَبِّ زِدْنِي عِلْمًا وَارْزُقْنِي فَهْمًا — O Allah, increase my knowledge and grant me understanding. |
| `event.hsn2026.report_badge` | HSN 26 | HSN 26 |
| `event.17_agustus.badge` | 17 Agustus 1945 | 17 August 1945 |
| `event.17_agustus.hero_subtitle` | <b>Dirgahayu Republik Indonesia!</b> Kobarkan semangat juang belajar Nahwu. | <b>Happy Independence Day, Republic of Indonesia!</b> Ignite the fighting spirit of learning Nahwu. |
| `event.17_agustus.marquee.0` | Dirgahayu Republik Indonesia! Sekali Merdeka Tetap Merdeka. | Happy Independence Day, Republic of Indonesia! Once Free, Forever Free. |
| `event.17_agustus.marquee.1` | حُبُّ الْوَطَنِ مِنَ الْإِيمَانِ — Cinta Tanah Air adalah sebagian dari Iman. | حُبُّ الْوَطَنِ مِنَ الْإِيمَانِ — Love of one's homeland is part of faith. |
| `event.17_agustus.marquee.2` | Mari jaga tradisi keilmuan bangsa demi kejayaan Negeri. | Let's preserve our nation's scholarly tradition for the glory of the country. |
| `event.17_agustus.report_badge` | KEMERDEKAAN | INDEPENDENCE |
| `event.maulid_rasul.badge` | Maulid Nabi | Mawlid of the Prophet |
| `event.maulid_rasul.hero_subtitle` | <b>Selamat Memperingati Maulid Nabi Muhammad SAW!</b> Teladani akhlak Rasulullah melalui keindahan bahasa Al-Qur'an dan Hadis. | <b>Happy Mawlid of the Prophet Muhammad SAW!</b> Follow the noble character of the Prophet through the beauty of the language of the Qur'an and Hadith. |
| `event.maulid_rasul.marquee.0` | اللَّهُمَّ صَلِّ عَلَى سَيِّدِنَا مُحَمَّدٍ وَعَلَى آلِ سَيِّدِنَا مُحَمَّدٍ — Selamat Memperingati Maulid Nabi Muhammad SAW. | اللَّهُمَّ صَلِّ عَلَى سَيِّدِنَا مُحَمَّدٍ وَعَلَى آلِ سَيِّدِنَا مُحَمَّدٍ — Happy Mawlid of the Prophet Muhammad SAW. |
| `event.maulid_rasul.marquee.1` | مَنْ سَلَكَ طَرِيقًا يَلْتَمِسُ فِيهِ عِلْمًا سَهَّلَ اللَّهُ لَهُ بِهِ طَرِيقًا إِلَى الْجَنَّةِ — Barangsiapa menuntut ilmu, Allah mudahkan jalannya menuju Surga. | مَنْ سَلَكَ طَرِيقًا يَلْتَمِسُ فِيهِ عِلْمًا سَهَّلَ اللَّهُ لَهُ بِهِ طَرِيقًا إِلَى الْجَنَّةِ — Whoever seeks knowledge, Allah will ease their path to Paradise. |
| `event.maulid_rasul.marquee.2` | Mari agungkan sholawat dan perdalam pemahaman Nahwu untuk memahami dawuh dan sunnah Rasulullah SAW. | Let's honor the Prophet with salawat and deepen our understanding of Nahwu to grasp the words and sunnah of the Prophet SAW. |
| `event.maulid_rasul.report_badge` | MAULID RASUL | MAWLID OF THE PROPHET |
| `event.naruto.badge` | Jalan Ninjaku | My Ninja Way |
| `event.naruto.hero_subtitle` | <b>Dattebayo! Ini Adalah Jalan Ninjaku Dalam Belajar Nahwu!</b><br><i>'Aku tidak akan menarik kembali kata-kataku, dan tidak akan menyerah memahami I'rob. Itulah jalan ninjaku!'</i> | <b>Dattebayo! This Is My Ninja Way in Learning Nahwu!</b><br><i>'I will never take back my words, and I will never give up understanding I'rob. That is my ninja way!'</i> |
| `event.naruto.marquee.0` | DATTEBAYO! — Pahami kaidah Nahwu sampai menjadi Master Hokage Keilmuan! | DATTEBAYO! — Master the rules of Nahwu until you become a Master Hokage of Knowledge! |
| `event.naruto.marquee.1` | من جد وجد — Barangsiapa yang bersungguh-sungguh melatih Jurus I'rob-nya, dia yang akan berhasil. | من جد وجد — Whoever trains their I'rob technique sincerely will succeed. |
| `event.naruto.marquee.2` | Pantang menyerah dan tidak pernah menarik kata-kata — Itulah Jalan Ninja Santri Nahwu! | Never give up and never take back your words — that is the Ninja Way of the Nahwu santri! |
| `event.naruto.marquee.3` | Keluarkan Segel Jurus Tashrif & I'lal untuk menembus kitab-kitab gundul! | Unleash the Tashrif & I'lal technique seals to break through the unvoweled books! |
| `event.naruto.report_badge` | HOKAGE | HOKAGE |

## Daftar RAGU — butuh keputusan Bos

1. **Nama pangkat** — Prajurit→Soldier, Jendral→General, Panglima Besar→Grand Commander, Kaisar→Emperor. Apakah pangkat diterjemahkan, atau dipertahankan sebagai istilah khas My Nahwu? Catatan: rank yang sama juga **dikirim ke profil Aksara** (payload `rankText` di `nahwu-login.js`) — saat bahasa Inggris aktif, payload ikut berbahasa Inggris. Apakah payload ke Aksara harus tetap Indonesia?
2. **Tagline "Makin Paham, Makin Tahu."** → "Understand More, Know More." — tagline merek; diterjemahkan atau dipertahankan sebagai slogan? (Dipakai di `<title>` dan meta description.)
3. **Tab "Kartu"** → "Cards". Apakah "Cards" tepat, atau "Achievements"?
4. **"Syarah" dipertahankan** (tidak diterjemahkan) sebagai istilah. Benar begitu?
5. **Ejaan "Nashob" vs "Nashab"** — sumber menulis "Nashob" di dawuh ke-9 (`Setiap Fa'il itu Rafa', every Maf'ul itu Nashob`) tapi "Nashab" di bagian lain. EN diseragamkan ke "Nashab". Mana ejaan baku yang dipakai?
6. **"Combo Streak", "Perfect Run", "Recovery"** — sudah bahasa Inggris di teks Indonesia; dipertahankan apa adanya di EN.
7. **Slang "brey"** di dua alert ("Gagal memuat database. Cek koneksi internet brey!", "Fitur gambar sedang disiapkan, brey!") dihilangkan di EN karena tidak ada padanan. Apakah "brey" dipertahankan sebagai ciri khas?
8. **"Lafadz Kitab"** (teks darurat bila kalimat soal kosong) → "Kitab phrase". Apakah "Lafadz" harus dipertahankan mentah?
9. **"LULUS LAFADZ"** (badge rapor) → "LAFADZ PASSED". Apakah "LULUS" diterjemahkan atau dipertahankan?
10. **"Lv 1 / Lv 2"** → "Level 1 / Level 2" di EN (ditulis penuh). Apakah singkatan "Lv" dipertahankan saja?
11. **"Sapu Bersih Nuklir"** → "Nuclear Wipe" (terjemahan harfiah). Apakah istilah ini dipertahankan?
12. **"WAYAHE WAYAHE"** (bahasa Jawa) dan **"Dattebayo!"** dipertahankan tanpa terjemahan.
13. **Nama pendek medali "Api Abadi"** dipertahankan sebagai nama diri di EN (bukan "Eternal Flame"). Sama untuk semua nama pendek medali.
14. **Dawuh "Kalam ... lafazh ... memberi faedah"** — "Kalam" dan "lafazh" dipertahankan; "memberi faedah" diterjemahkan "conveys a complete meaning". Apakah nuansa "faedah" sudah tepat?
15. **"PP"** (Foto Profil) dipertahankan sebagai singkatan di EN: "Profile Photo (PP)". Apakah "(PP)" tetap dipakai di EN?
16. **"Frosted Glass"** dipertahankan (sudah Inggris).
17. **"WINRATE"** → "WIN RATE" (dipisah). Sepele, tapi dicatat.
18. **Format tanggal EN** memakai locale `en-US` (mis. "December 2, 2026") vs ID "2 Desember 2026" — otomatis lewat `getLocale()`.
19. **"Maulid Nabi"** → "Mawlid of the Prophet" — ejaan Inggris yang dipakai "Mawlid" (bukan "Maulid"). Perlu konfirmasi Bos.
20. **"Dirgahayu"** → "Happy Independence Day" (terjemahan bebas sebagai ucapan; harfiahnya "long live"). Apakah sudah tepat?
21. **"17 Agustus 1945"** → "17 August 1945" (urutan tanggal gaya British, bukan "August 17, 1945" ala Amerika). Sengaja dipertahankan dekat dengan nama historisnya.
22. **"Hari Santri Nasional"** → "National Santri Day" — "Santri" dipertahankan (tidak ada padanan Inggris).
23. **"Masuk dengan AMOGENZ"** → "Sign in with AMOGENZ" (dipilih "Sign in", bukan "Log in").

## Yang TIDAK diterjemahkan (sengaja)

- Teks Arab (ayat, dawuh, lafadz) — tidak diubah.
- Istilah nahwu/shorof: Isim, Fi'il, Huruf, I'rob, Majrur, Rafa', Nashab, Jarr, Mubtada, Khobar, Fa'il, Maf'ul, Shorof, Tashrif, I'lal, Bina, Tasrif, Kalam, lafazh, nadham, bait, syawahid, sanad, masyayikh, dawuh, Syarah, santri, pesantren, wali, sanad, adab.
- Nama kitab: Jurumiyah, Imrithi, Alfiyah (Ibnu Malik), Shorof.
- Nama medali Nusantara + nama pendeknya, nama event (HSN 26, MQSD 20, HOKAGE), nama produk (My Nahwu, Aksara, AMOGENZ, Nahwu OS, @nahwuos, @amogenz).
- Nama orang: Ammo.

## Catatan teknis (untuk koordinator)

- `lang/i18n.js` mengekspor `t`, `applyI18n`, `initI18n`, `setLang`, `getLang`, `getLocale`. `setLang()` memicu event `mynahwu:lang-changed` di `window`; `script.js` dan `nahwu-login.js` mendengarkan event itu dan me-render ulang teks dinamis.
- `applyI18n()` hanya mengganti node teks (ikon Phosphor di dalam tombol dipertahankan), menangani `data-i18n` (teks), `data-i18n-ph` (placeholder), `data-i18n-html` (innerHTML), `data-i18n-title` (atribut title), `data-i18n-alt` (atribut alt), serta `<title>` dan `<meta name="description">`.
- Handler `<select id="lang-select">` BELUM ditulis — koordinator yang wiring (panggil `setLang(value)`).
- `MEDALS_DB` di `script.js` memakai getter (`get title() { return t(...) }`) supaya teks medali selalu mengikuti bahasa aktif; `DAWUH_PLAYLIST` dibangun ulang dari `t()` saat bahasa diganti; string event (badge, subtitle, marquee, badge rapor) diambil dari `lang/*.js` lewat `getEventStrings`/`getEventMarquee`.
- Pratinjau teks laporan (`openReportModal`) dibuat dari `t()` saat modal dibuka; bila bahasa diganti saat modal terbuka, pratinjau baru berubah saat modal dibuka ulang.
- Salinan `deploy/` TIDAK disentuh (output deploy, bukan sumber). `version.json` tidak diubah, `?v=` tidak dinaikkan, tidak ada deploy.
- Meta Open Graph / Twitter Card / JSON-LD masih Indonesia (SEO) — belum diterjemahkan.

