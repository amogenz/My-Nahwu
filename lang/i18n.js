// i18n runtime My Nahwu — kamus + penerapan ke DOM.
// Default: Indonesia ("id"). Bila user belum pernah memilih, bahasa
// terdeteksi otomatis dari navigator.language (ar-* -> "ar", en-* -> "en",
// lainnya "id").
// Pilihan user disimpan di localStorage kunci "mynahwu_lang" dan selalu menang.
// Kamus: ./id.js (STRINGS_ID), ./en.js (STRINGS_EN), ./ar.js (STRINGS_AR),
// kunci SAMA PERSIS.
// String yang tidak ada di kamus aktif -> fallback ke kamus Indonesia,
// lalu ke kunci itu sendiri (jangan pernah tampil kosong).
// Bahasa Arab (ar): antarmuka RTL — applyI18n() menyetel
// documentElement.dir = 'rtl' (dan 'ltr' untuk id/en) beserta lang.
//
// ATURAN PRIORITAS BAHASA (final, tahap 2 — switcher globe + auto IP):
//   (1) Pilihan tersimpan "mynahwu_lang" selalu menang.
//   (2) navigator.language bila memetakan ke id/en/ar — diterapkan langsung
//       saat start (sinkron, tanpa menunggu jaringan).
//   (3) IP negara HANYA bila (2) tidak memetakan — hasilnya DITAWARKAN lewat
//       prompt satu-kali (mynahwu_lang_prompted), TIDAK auto-pindah, karena
//       IP sinyal lemah (VPN/proxy/diaspora bisa menyesatkan).
//   (4) Bila browser tidak memetakan DAN deteksi IP gagal/timeout (fetch
//       tersedia tapi endpoint tidak menjawab) -> fallback English (lingua
//       franca) dan diterapkan.
//   (5) Bila TIDAK ADA sinyal sama sekali — objek navigator tidak tersedia
//       DAN fetch tidak tersedia sehingga kode deteksi tidak bisa jalan sama
//       sekali -> Indonesia (default lama dipertahankan).
// Perbedaan (4) vs (5): (4) masih punya jalur deteksi (fetch ada) tapi
// jalurnya gagal — English dipilih sebagai bahasa yang paling mungkin
// dipahami pengunjung luar; (5) bahkan jalur deteksinya pun tidak ada,
// jadi tidak ada dasar apa pun untuk meninggalkan default Indonesia.
// Deteksi IP STRICT non-blocking: jalan di background SETELAH aplikasi
// tampil, timeout maks 1,5 detik, tidak pernah menunda splash/render/init.
//
// Pemetaan negara -> bahasa (IP):
//   ID, MY -> "id" (Indonesia; MY = Melayu serumpun, UI Indonesia dipahami).
//   SA EG AE QA KW BH OM JO LB SY IQ YE LY TN DZ MA MR SD -> "ar".
//   Negara lain -> "en".
// Endpoint IP: https://www.cloudflare.com/cdn-cgi/trace (gratis, tanpa
// kunci; baca baris "loc=XX"; CORS Access-Control-Allow-Origin: * —
// teruji dari VM 2 Des 2026). ip-api.com TIDAK dipakai: endpoint HTTPS-nya
// menolak ("SSL unavailable ... order a key") dan HTTP-nya diblokir
// mixed-content di situs HTTPS.
//
// API: t(key, vars?), getLang(), getLocale(), initI18n(), applyI18n(),
// setLang('id'|'en'|'ar'), LANG_KEY, LANG_PROMPTED_KEY, SUPPORTED_LANGS,
// detectLang(), hasSavedLang(), browserMappedLang(), hasDetectionSignals(),
// wasLangPrompted(), markLangPrompted(), countryToLang(), detectLangFromIp().
// setLang() memicu event window 'mynahwu:lang-changed' supaya script.js
// dan nahwu-login.js me-render ulang teks dinamis.
// applyI18n() hanya mengganti NODE TEKS (ikon Phosphor di dalam tombol
// dipertahankan), dan menangani data-i18n (teks), data-i18n-ph
// (placeholder), data-i18n-html (innerHTML), data-i18n-title (atribut
// title), data-i18n-alt (atribut alt), serta <title> dan
// <meta name="description">.

// Kamus dimuat MALAS (dynamic import, perbaikan performa v1.1.5 #6): hanya
// bahasa aktif yang diunduh di awal; ganti bahasa memuat kamus itu on-demand.
// Sebelumnya ketiga kamus diimpor statis (91.236 B cold) walau hanya satu
// yang dipakai. Kamus Indonesia SELALU dimuat juga sebagai fallback t() —
// jadi load awal = kamus aktif (+ id bila aktif bukan id). Gagal muat kamus
// aktif = fallback ke Indonesia, antarmuka tidak pernah mati.
// PENTING: pemuatan dimulai begitu modul ini dievaluasi (bukan menunggu
// initI18n) supaya t() yang dipanggil modul lain sudah punya kamus.
const DICT_URL = { id: './id.js?v=1', en: './en.js?v=1', ar: './ar.js?v=1' };
const DICT_EXPORT = { id: 'STRINGS_ID', en: 'STRINGS_EN', ar: 'STRINGS_AR' };
const DICTS = { id: null, en: null, ar: null };
const DICT_LOADING = {};
export function loadDict(lang) {
    if (DICTS[lang]) return Promise.resolve(DICTS[lang]);
    if (!DICT_LOADING[lang]) {
        DICT_LOADING[lang] = import(DICT_URL[lang]).then((mod) => {
            DICTS[lang] = mod[DICT_EXPORT[lang]] || {};
            return DICTS[lang];
        }).catch((err) => {
            delete DICT_LOADING[lang];
            console.warn('Kamus ' + lang + ' gagal dimuat, fallback Indonesia:', err);
            return null;
        });
    }
    return DICT_LOADING[lang];
}

export const LANG_KEY = 'mynahwu_lang';
export const SUPPORTED_LANGS = ['id', 'en', 'ar'];
// Ditandai setelah prompt tawaran bahasa satu-kali ditampilkan/dijawab/
// ditutup — prompt tidak pernah muncul lagi sesudahnya.
export const LANG_PROMPTED_KEY = 'mynahwu_lang_prompted';

let currentLang = 'id';

export function detectLang() {
    // 1) Preferensi tersimpan selalu menang. 2) Bila belum ada, deteksi dari
    // bahasa browser: ar-* -> Arab, en-* -> English, lainnya -> Indonesia (default).
    try {
        const saved = localStorage.getItem(LANG_KEY);
        if (saved === 'id' || saved === 'en' || saved === 'ar') return saved;
    } catch (e) { /* localStorage tidak tersedia */ }
    const nav = (typeof navigator !== 'undefined' && navigator.language
        ? navigator.language : 'id').toLowerCase();
    if (nav.startsWith('ar')) return 'ar';
    return nav.startsWith('en') ? 'en' : 'id';
}

export function getLang() {
    return currentLang;
}

// Mulai muat kamus sedini mungkin (saat modul pertama diimpor): Indonesia
// (fallback) + bahasa terdeteksi. initI18n()/setLang() tinggal menunggu.
loadDict('id');
loadDict(detectLang());

// --- Deteksi tahap 2: pemisah sinyal sinkron vs async (aturan 1-5) ---

// Apakah user sudah pernah menyimpan pilihan bahasa? (aturan 1)
export function hasSavedLang() {
    try {
        const saved = localStorage.getItem(LANG_KEY);
        return saved === 'id' || saved === 'en' || saved === 'ar';
    } catch (e) { return false; }
}

// Bahasa dari navigator.language bila memetakan ke id/en/ar, atau null
// bila tidak memetakan / navigator tidak tersedia. (aturan 2)
export function browserMappedLang() {
    if (typeof navigator === 'undefined' || !navigator.language) return null;
    const nav = String(navigator.language).toLowerCase();
    if (nav.startsWith('ar')) return 'ar';
    if (nav.startsWith('en')) return 'en';
    if (nav.startsWith('id') || nav.startsWith('in')) return 'id';
    return null;
}

// Apakah ada sinyal deteksi sama sekali? False hanya bila navigator tidak
// tersedia DAN fetch tidak tersedia — kasus aturan (5) -> tetap Indonesia.
export function hasDetectionSignals() {
    const navOk = typeof navigator !== 'undefined' && !!navigator.language;
    const fetchOk = typeof fetch !== 'undefined';
    return navOk || fetchOk;
}

export function wasLangPrompted() {
    try { return localStorage.getItem(LANG_PROMPTED_KEY) === '1'; }
    catch (e) { return false; }
}

export function markLangPrompted() {
    try { localStorage.setItem(LANG_PROMPTED_KEY, '1'); }
    catch (e) { /* abaikan */ }
}

// Pemetaan negara (kode ISO 2 huruf, huruf besar) -> bahasa. ID/MY ->
// Indonesia; negara-negara Arab -> Arab; sisanya -> English.
const AR_COUNTRIES = new Set(['SA', 'EG', 'AE', 'QA', 'KW', 'BH', 'OM', 'JO', 'LB', 'SY', 'IQ', 'YE', 'LY', 'TN', 'DZ', 'MA', 'MR', 'SD']);
const ID_COUNTRIES = new Set(['ID', 'MY']);

export function countryToLang(code) {
    if (!code) return 'en';
    const cc = String(code).trim().toUpperCase();
    if (ID_COUNTRIES.has(cc)) return 'id';
    if (AR_COUNTRIES.has(cc)) return 'ar';
    return 'en';
}

// Deteksi negara lewat IP (aturan 3/4) — STRICT non-blocking: timeout maks
// 1,5 detik via AbortController; gagal/timeout/parse gagal -> null (pemanggil
// yang memutuskan fallback). Tidak pernah throw.
export async function detectLangFromIp(timeoutMs = 1500) {
    if (typeof fetch === 'undefined') return null;
    let controller;
    let timer = null;
    try {
        controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
        if (controller) {
            timer = setTimeout(() => controller.abort(), timeoutMs);
        }
        const res = await fetch('https://www.cloudflare.com/cdn-cgi/trace', {
            signal: controller ? controller.signal : undefined,
            cache: 'no-store',
        });
        if (!res || !res.ok) return null;
        const text = await res.text();
        const m = text.match(/^loc=([A-Z]{2})$/m);
        if (!m) return null;
        return countryToLang(m[1]);
    } catch (e) {
        return null; // timeout / jaringan gagal / abort -> fallback di pemanggil
    } finally {
        if (timer) clearTimeout(timer);
    }
}

export function getLocale() {
    // 'ar-EG': Mesir populasi Arab terbesar dan varian MSA yang paling umum
    // dipakai di konten edukasi — dipakai untuk format tanggal/waktu saja,
    // bukan untuk terjemahan (terjemahan memakai MSA netral dari kamus).
    if (currentLang === 'ar') return 'ar-EG';
    return currentLang === 'en' ? 'en-US' : 'id-ID';
}

function dictFor(lang) {
    // Kamus aktif bila sudah dimuat; bila belum (mis. t() dipanggil sebelum
    // initI18n selesai), pakai kamus Indonesia bila sudah ada, lalu {} —
    // t() di bawah lalu mengembalikan kunci itu sendiri, bukan kosong.
    if (DICTS[lang]) return DICTS[lang];
    return DICTS.id || {};
}

export function t(key, vars) {
    const active = dictFor(currentLang);
    let s;
    if (active && Object.prototype.hasOwnProperty.call(active, key)) s = active[key];
    else if (DICTS.id && Object.prototype.hasOwnProperty.call(DICTS.id, key)) s = DICTS.id[key];
    else return key;
    if (vars) {
        for (const [k, v] of Object.entries(vars)) {
            s = s.split('{' + k + '}').join(String(v));
        }
    }
    return s;
}

function setTextPreservingChildren(el, text) {
    // Ganti hanya node teks langsung; elemen anak (ikon <i>, <span>) utuh.
    const textNodes = Array.from(el.childNodes).filter(
        (n) => n.nodeType === 3 && n.textContent.trim() !== ''
    );
    if (textNodes.length === 0) {
        el.textContent = text;
        return;
    }
    textNodes[0].textContent = text;
    for (let i = 1; i < textNodes.length; i++) textNodes[i].textContent = '';
}

export function applyI18n() {
    if (typeof document === 'undefined') return;
    document.documentElement.lang = currentLang;
    // Arab: RTL; Indonesia/English: LTR.
    document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
    document.querySelectorAll('[data-i18n]').forEach((el) => {
        setTextPreservingChildren(el, t(el.getAttribute('data-i18n')));
    });
    document.querySelectorAll('[data-i18n-ph]').forEach((el) => {
        el.setAttribute('placeholder', t(el.getAttribute('data-i18n-ph')));
    });
    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
        el.innerHTML = t(el.getAttribute('data-i18n-html'));
    });
    document.querySelectorAll('[data-i18n-title]').forEach((el) => {
        el.setAttribute('title', t(el.getAttribute('data-i18n-title')));
    });
    document.querySelectorAll('[data-i18n-alt]').forEach((el) => {
        el.setAttribute('alt', t(el.getAttribute('data-i18n-alt')));
    });
    const titleEl = document.querySelector('title');
    if (titleEl) titleEl.textContent = t('meta.title');
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', t('meta.description'));
    const sel = document.getElementById('lang-select');
    if (sel) sel.value = currentLang;
}

export async function initI18n() {
    currentLang = detectLang();
    // Muat kamus Indonesia (fallback) + kamus aktif; keduanya sudah mulai
    // dimuat saat modul dievaluasi, di sini hanya ditunggu sampai siap.
    await loadDict('id');
    if (currentLang !== 'id') await loadDict(currentLang);
    applyI18n();
    return currentLang;
}

export async function setLang(lang) {
    if (lang !== 'id' && lang !== 'en' && lang !== 'ar') return currentLang;
    // Muat kamus bahasa baru dulu; bila gagal (jaringan), jatuh ke
    // Indonesia supaya antarmuka tetap berhuruf, bukan kunci mentah.
    const loaded = await loadDict(lang);
    if (!loaded && lang !== 'id') lang = 'id';
    currentLang = lang;
    try {
        localStorage.setItem(LANG_KEY, lang);
    } catch (e) { /* abaikan: bahasa tetap berlaku untuk sesi ini */ }
    applyI18n();
    if (typeof window !== 'undefined') {
        window.dispatchEvent(new CustomEvent('mynahwu:lang-changed', { detail: { lang } }));
    }
    return currentLang;
}
