// --- 1. FIREBASE SDK (MALAS — perbaikan performa v1.1.5 #5) ---
// SDK Firebase (70.538 B, menahan DCL) HANYA diunduh saat tab Syarah pertama
// dibuka — satu-satunya pemakai RTDB (initExploreSyarahSync). Sebelum itu
// tidak ada satu pun request ke gstatic/firebasedatabase di load awal.
// Sebelumnya: static import di atas, diunduh + dieksekusi tiap buka halaman.

// --- I18N: kamus bahasa antarmuka (default Indonesia) ---
import { t, initI18n, getLocale, getLang, setLang, SUPPORTED_LANGS, hasSavedLang, browserMappedLang, hasDetectionSignals, wasLangPrompted, markLangPrompted, detectLangFromIp } from './lang/i18n.js?v=2';
await initI18n();

// --- 2. KONFIGURASI FIREBASE AMOGENZ ---
const firebaseConfig = { 
    apiKey: "AIzaSyBDyEfe83-_CzRchqcO_lLnuO6Rg9_AF_8", 
    authDomain: "amogenz.firebaseapp.com", 
    databaseURL: "https://amogenz-default-rtdb.asia-southeast1.firebasedatabase.app", 
    projectId: "amogenz", 
    storageBucket: "amogenz.firebasestorage.app", 
    messagingSenderId: "864003468268", 
    appId: "1:864003468268:web:7c861806529a0dacd66ec9" 
};

// --- 3. INISIALISASI FIREBASE (MALAS) ---
// Janji tunggal supaya SDK hanya diunduh + init sekali walau tab Syarah
// dibuka-tutup berkali-kali. Gagal muat (jaringan) = janji dibuang supaya
// percobaan berikut bisa mencoba lagi; initExploreSyarahSync menampilkan
// pesan gagal, bukan halaman mati.
let __firebase = null; // { db, ref, onValue } sesudah dimuat
let __firebasePromise = null;
function getFirebase() {
    if (__firebase) return Promise.resolve(__firebase);
    if (!__firebasePromise) {
        __firebasePromise = Promise.all([
            import("https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js"),
            import("https://www.gstatic.com/firebasejs/10.8.0/firebase-database.js"),
        ]).then(([appMod, dbMod]) => {
            const app = appMod.initializeApp(firebaseConfig);
            __firebase = { db: dbMod.getDatabase(app), ref: dbMod.ref, onValue: dbMod.onValue };
            return __firebase;
        }).catch((err) => { __firebasePromise = null; throw err; });
    }
    return __firebasePromise;
}

// Splash disembunyikan oleh inline script di index.html (batas waktu paksa
// 2500ms) — jangan gantung ke window.load di sini: load menunggu semua host
// luar, satu host nyangkut = splash muter selamanya.

// DEFAULT CONSTANTS
const DEFAULT_AVATAR = 'https://i.ibb.co.com/G4JH6kXK/My-Nahwu.webp';
const SECRET_SALT = "AmogenzSecretKey2026_N3hwv_SecureRank";
const MEDAL_SECRET_SALT = "AmogenzNusantaraMedals2026_SecureHash";
// FUNGSI SAFE TRACKER UMAMI
function trackUmami(eventName, eventData = {}) {
    if (window.umami && typeof window.umami.track === 'function') {
        window.umami.track(eventName, eventData);
    }
}

// SVG ICONS DICTIONARY FOR RANKS
const SVG_ICONS = {
    kaisar: `<svg height="21px" width="21px" version="1.1" id="Layer_1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 512 512" xml:space="preserve" fill="#000000"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <g transform="translate(1 1)"> <g> <path style="fill:#00DA6C;" d="M425.667,442.842H84.333c-9.387,0-17.067-7.68-17.067-17.067s7.68-17.067,17.067-17.067h341.333 c9.387,0,17.067,7.68,17.067,17.067S435.053,442.842,425.667,442.842"></path> <path style="fill:#00DA6C;" d="M425.667,340.442H84.333c-9.387,0-17.067-7.68-17.067-17.067c0-9.387,7.68-17.067,17.067-17.067 h341.333c9.387,0,17.067,7.68,17.067,17.067C442.733,332.762,435.053,340.442,425.667,340.442"></path> </g> <path style="fill:#FFFFFF;" d="M92.867,323.375c0-9.387,7.68-17.067,17.067-17.067h-25.6c-9.387,0-17.067,7.68-17.067,17.067 c0,9.387,7.68,17.067,17.067,17.067h25.6C100.547,340.442,92.867,332.762,92.867,323.375"></path> <g> <path style="fill:#00AD55;" d="M417.133,323.375c0,9.387-7.68,17.067-17.067,17.067h25.6c9.387,0,17.067-7.68,17.067-17.067 c0-9.387-7.68-17.067-17.067-17.067h-25.6C409.453,306.309,417.133,313.989,417.133,323.375"></path> <path style="fill:#00AD55;" d="M417.133,425.775c0,9.387-7.68,17.067-17.067,17.067h25.6c9.387,0,17.067-7.68,17.067-17.067 s-7.68-17.067-17.067-17.067h-25.6C409.453,408.709,417.133,416.389,417.133,425.775"></path> </g> <path style="fill:#FFFFFF;" d="M92.867,425.775c0-9.387,7.68-17.067,17.067-17.067h-25.6c-9.387,0-17.067,7.68-17.067,17.067 s7.68,17.067,17.067,17.067h25.6C100.547,442.842,92.867,435.162,92.867,425.775"></path> <path style="fill:#00DA6C;" d="M255,220.975L255,220.975c-9.387,0-17.067-7.68-17.067-17.067v-68.267 c0-9.387,7.68-17.067,17.067-17.067s17.067,7.68,17.067,17.067v68.267C272.067,213.295,264.387,220.975,255,220.975"></path> <polygon style="fill:#FFE100;" points="92.867,408.709 417.133,408.709 417.133,340.442 92.867,340.442 "></polygon> <polygon style="fill:#FFA800;" points="391.533,408.709 417.133,408.709 417.133,340.442 391.533,340.442 "></polygon> <polygon style="fill:#FFFFFF;" points="92.867,408.709 118.467,408.709 118.467,340.442 92.867,340.442 "></polygon> <g> <path style="fill:#FFE100;" d="M169.667,179.162L169.667,179.162C70.68,174.895,7.533,67.375,7.533,67.375 s-0.853,163.84,98.133,203.093C115.053,232.922,138.093,199.642,169.667,179.162"></path> <path style="fill:#FFE100;" d="M340.333,178.309L340.333,178.309c31.573,21.333,54.613,54.613,64,92.16 c98.987-39.253,98.133-203.093,98.133-203.093S439.32,174.895,340.333,178.309"></path> </g> <path style="fill:#FFA800;" d="M483.693,94.682c-4.267,44.373-19.627,133.973-81.92,169.813c0.853,2.56,1.707,5.12,1.707,7.68 c99.84-39.253,98.987-203.093,98.987-203.093S495.64,80.175,483.693,94.682"></path> <path style="fill:#FFFFFF;" d="M28.013,92.975c4.267,44.373,19.627,133.973,81.92,169.813c-0.853,2.56-1.707,5.12-1.707,7.68 C8.387,231.215,9.24,67.375,9.24,67.375S16.067,78.469,28.013,92.975"></path> <path style="fill:#FFE100;" d="M272.067,153.562v50.347c0,9.387-7.68,17.067-17.067,17.067s-17.067-7.68-17.067-17.067v-50.347 c-76.8,8.533-136.533,73.387-136.533,152.747h307.2C408.6,226.949,348.867,162.095,272.067,153.562"></path> <path d="M425.667,348.975H84.333c-14.507,0-25.6-11.093-25.6-25.6c0-14.507,11.093-25.6,25.6-25.6h341.333 c14.507,0,25.6,11.093,25.6,25.6C451.267,337.882,440.173,348.975,425.667,348.975z M84.333,314.842 c-5.12,0-8.533,3.413-8.533,8.533c0,5.12,3.413,8.533,8.533,8.533h341.333c5.12,0,8.533-3.413,8.533-8.533 c0-5.12-3.413-8.533-8.533-8.533H84.333z"></path> <path d="M425.667,451.375H84.333c-14.507,0-25.6-11.093-25.6-25.6s11.093-25.6,25.6-25.6h341.333c14.507,0,25.6,11.093,25.6,25.6 S440.173,451.375,425.667,451.375z M84.333,417.242c-5.12,0-8.533,3.413-8.533,8.533s3.413,8.533,8.533,8.533h341.333 c5.12,0,8.533-3.413,8.533-8.533s-3.413-8.533-8.533-8.533H84.333z"></path> <path d="M425.667,417.242H84.333v-85.333h341.333V417.242z M101.4,400.175h307.2v-51.2H101.4V400.175z"></path> <path d="M220.867,383.109H152.6c-5.12,0-8.533-3.413-8.533-8.533s3.413-8.533,8.533-8.533h68.267c5.12,0,8.533,3.413,8.533,8.533 S225.987,383.109,220.867,383.109z"></path> <path d="M357.4,383.109h-68.267c-5.12,0-8.533-3.413-8.533-8.533s3.413-8.533,8.533-8.533H357.4c5.12,0,8.533,3.413,8.533,8.533 S362.52,383.109,357.4,383.109z"></path> <path d="M263.533,374.575c0,5.12-3.413,8.533-8.533,8.533s-8.533-3.413-8.533-8.533s3.413-8.533,8.533-8.533 S263.533,369.455,263.533,374.575"></path> <path d="M400.067,374.575c0,5.12-3.413,8.533-8.533,8.533S383,379.695,383,374.575s3.413-8.533,8.533-8.533 S400.067,369.455,400.067,374.575"></path> <path d="M109.933,374.575c0-5.12,3.413-8.533,8.533-8.533s8.533,3.413,8.533,8.533s-3.413,8.533-8.533,8.533 S109.933,379.695,109.933,374.575"></path> <path d="M105.667,279.002c-0.853,0-1.707,0-3.413-0.853C-1,237.189-1,74.202-1,67.375c0-3.413,2.56-6.827,5.973-8.533 c3.413-0.853,7.68,0.853,9.387,4.267c0.853,0.853,63.147,103.253,155.307,106.667c3.413,0,5.973,1.707,6.827,4.267 s0.853,5.973,0,8.533c-0.853,0.853-1.707,2.56-2.56,2.56c-29.867,20.48-51.2,51.2-59.733,86.187 c-0.853,2.56-2.56,4.267-4.267,5.973C108.227,279.002,107.373,279.002,105.667,279.002z M17.773,97.242 c5.12,45.227,21.333,130.56,81.92,161.28c8.533-29.013,25.6-54.613,47.787-74.24C86.893,173.189,41.667,127.109,17.773,97.242z"></path> <path d="M404.333,279.002c-1.707,0-2.56,0-4.267-0.853c-2.56-0.853-3.413-3.413-4.267-5.973 c-8.533-35.84-29.867-66.56-59.733-86.187c-0.853-0.853-1.707-1.707-2.56-2.56c-1.707-2.56-1.707-5.973-0.853-8.533 c1.707-2.56,4.267-5.12,6.827-5.12c93.013-3.413,155.307-105.813,155.307-106.667c1.707-3.413,5.973-5.12,9.387-4.267 c4.267,1.707,6.827,4.267,6.827,8.533c0,6.827,0,169.813-103.253,210.773C406.04,279.002,405.187,279.002,404.333,279.002z M361.667,184.282c22.187,19.627,39.253,45.227,47.787,74.24c60.587-30.72,77.653-116.053,81.92-161.28 C468.333,127.109,423.107,173.189,361.667,184.282z"></path> <path d="M255,229.509c-14.507,0-25.6-11.093-25.6-25.6v-68.267c0-14.507,11.093-25.6,25.6-25.6c14.507,0,25.6,11.093,25.6,25.6 v68.267C280.6,218.415,269.507,229.509,255,229.509z M255,127.109c-5.12,0-8.533,3.413-8.533,8.533v68.267 c0,5.12,3.413,8.533,8.533,8.533s8.533-3.413,8.533-8.533v-68.267C263.533,130.522,260.12,127.109,255,127.109z"></path> <path d="M408.6,314.842H101.4c-5.12,0-8.533-3.413-8.533-8.533c0-82.773,62.293-151.893,144.213-161.28 c2.56,0,5.12,0.853,6.827,1.707c1.707,1.707,2.56,4.267,2.56,5.973v51.2c0,5.12,3.413,8.533,8.533,8.533 c5.12,0,8.533-3.413,8.533-8.533v-50.347c0-2.56,0.853-5.12,2.56-5.973c1.707-1.707,4.267-2.56,6.827-1.707 c81.92,8.533,144.213,77.653,144.213,160.427C417.133,311.429,413.72,314.842,408.6,314.842z M109.933,297.775h290.133 C395.8,230.362,347.16,174.895,280.6,163.802v40.107c0,14.507-11.093,25.6-25.6,25.6c-14.507,0-25.6-11.093-25.6-25.6v-40.107 C163.693,174.895,114.2,230.362,109.933,297.775z"></path> <path d="M220.867,255.109h-34.133c-5.12,0-8.533-3.413-8.533-8.533s3.413-8.533,8.533-8.533h34.133c5.12,0,8.533,3.413,8.533,8.533 S225.987,255.109,220.867,255.109z"></path> <path d="M144.067,246.575c0-5.12,3.413-8.533,8.533-8.533c5.12,0,8.533,3.413,8.533,8.533s-3.413,8.533-8.533,8.533 C147.48,255.109,144.067,251.695,144.067,246.575"></path> <path d="M331.8,272.175h-34.133c-5.12,0-8.533-3.413-8.533-8.533c0-5.12,3.413-8.533,8.533-8.533H331.8c5.12,0,8.533,3.413,8.533,8.533C340.333,268.762,336.92,272.175,331.8,272.175z"></path> <path d="M374.467,263.642c0,5.12-3.413,8.533-8.533,8.533s-8.533-3.413-8.533-8.533c0-5.12,3.413-8.533,8.533-8.533 S374.467,258.522,374.467,263.642"></path> </g> </g></svg>`,
    
    panglima: `<svg height="19px" width="19px" version="1.1" id="Layer_1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 503.82 503.82" xml:space="preserve" fill="#000000" stroke="#000000" stroke-width="0.0050382000000000005"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <g transform="translate(1 1)"> <g> <path style="fill:#ffffff;" d="M400.313,451.62c4.197-4.197,10.072-6.715,16.787-7.554l-57.075-56.236l-23.502,23.502 l57.075,57.075C393.599,462.532,396.117,456.656,400.313,451.62"></path> <path style="fill:#ffffff;" d="M101.507,451.62c-4.197-4.197-10.072-6.715-16.787-7.554l57.075-57.075l23.502,23.502 l-57.075,57.915C108.222,462.532,105.704,456.656,101.507,451.62"></path> </g> <g> <path style="fill:#00ff00;" d="M348.274,398.742C348.274,399.581,348.274,399.581,348.274,398.742 c-14.269,14.269-31.895,23.502-51.2,26.859c-10.911,1.679-20.984-5.875-20.144-16.787l0,0c0-7.554,5.875-14.269,13.43-15.948 c12.59-2.518,24.341-8.393,33.574-17.626c10.072-10.072,15.948-21.823,18.466-35.252c1.679-7.554,8.393-13.43,15.948-13.43l0,0 c10.072,0,18.466,9.233,16.787,19.305C372.615,366.007,362.543,384.473,348.274,398.742"></path> <path style="fill:#00ff00;" d="M436.405,451.62c10.072,10.072,10.072,26.02,0,35.252c-10.072,10.072-26.02,10.072-35.252,0 c-10.072-10.072-10.072-26.02,0-35.252C410.386,441.548,426.333,441.548,436.405,451.62"></path> <path style="fill:#00ff00;" d="M153.546,398.742C153.546,399.581,153.546,399.581,153.546,398.742 c14.269,14.269,31.895,23.502,51.2,26.859c10.911,1.679,20.984-5.875,20.144-16.787l0,0c0-7.554,5.875-14.269,13.43-15.948 c-12.59-2.518-24.341-8.393-33.574-17.626c-10.072-10.072-15.948-21.823-18.466-35.252c-1.679-7.554-8.393-13.43-15.948-13.43l0,0 c-10.072,0-18.466,9.233-16.787,19.305C129.205,366.007,139.277,384.473,153.546,398.742"></path> <path style="fill:#00ff00;" d="M65.415,451.62c-10.072,10.072-10.072,26.02,0,35.252c10.072,10.072,26.02,10.072,35.252,0 c10.072-10.072,10.072-26.02,0-35.252C91.435,441.548,75.487,441.548,65.415,451.62"></path> </g> <g> <path style="fill:#ffffff;" d="M191.317,386.152c-5.036-2.518-10.072-5.875-14.269-10.072s-7.554-8.393-10.072-13.43 l99.043-99.043c83.095-83.095,112.472-160.315,112.472-160.315C438.923,87.345,485.927,7.607,485.927,7.607 s4.197,76.38-25.18,142.689c-4.197,9.233-41.967,8.393-41.967,8.393s10.911,31.056,8.393,33.574 c-5.036,5.875-84.774,89.81-127.58,113.311c-10.072,5.036-20.144,10.911-29.377,17.626 C250.91,335.791,221.533,357.614,191.317,386.152"></path> <path style="fill:#ffffff;" d="M215.658,313.129l35.252-35.252l-15.108-15.108C152.707,179.673,123.33,102.453,123.33,102.453 C62.897,87.345,15.894,7.607,15.894,7.607s-4.197,76.38,25.18,142.689c4.197,9.233,41.967,8.393,41.967,8.393 s-10.911,31.056-8.393,33.574c5.036,5.875,84.774,89.81,127.58,113.311C207.264,308.093,211.461,310.611,215.658,313.129"></path> <path style="fill:#ffffff;" d="M270.215,323.201c-5.875,4.197-11.751,8.393-19.305,13.43c17.626,12.59,38.61,29.377,59.593,49.521 c5.036-2.518,10.072-5.875,14.269-10.072s7.554-8.393,10.072-13.43l-48.682-48.682 C280.287,316.486,275.251,319.843,270.215,323.201"></path> </g> <path d="M293.717,434.834c-5.875,0-11.751-2.518-16.787-5.875c-5.875-5.036-9.233-12.59-8.393-20.144 c0-11.751,9.233-21.823,20.144-23.502c10.911-1.679,20.984-7.554,29.377-15.108c8.393-8.393,14.269-19.305,15.948-31.056 c1.679-11.751,12.59-20.144,24.341-20.144c7.554,0,15.108,3.357,20.144,9.233c5.036,5.875,6.715,13.43,5.875,20.144 c-4.197,21.823-14.269,41.128-30.216,57.075l0,0l0,0c-15.108,15.108-34.413,25.18-55.397,29.377 C297.074,434.834,295.395,434.834,293.717,434.834z M359.186,335.791L359.186,335.791c-4.197,0-7.554,2.518-8.393,6.715 c-2.518,14.269-10.072,28.538-20.984,39.449s-24.341,17.626-38.61,20.144c-3.357,0.839-6.715,4.197-6.715,7.554 s1.679,5.875,2.518,6.715c1.679,1.679,5.036,2.518,7.554,1.679c17.626-3.357,33.574-11.751,46.164-24.341l6.715,5.875l-5.875-5.875 c12.59-12.59,21.823-30.216,25.18-47.843c0.839-3.357-0.839-5.036-1.679-6.715C364.222,336.63,361.704,335.791,359.186,335.791z"></path> <path d="M418.779,502.82c-8.393,0-16.787-3.357-23.502-10.072c-13.43-13.43-13.43-34.413,0-47.843 c13.429-13.43,34.413-13.43,47.843,0c13.429,13.429,13.429,34.413,0,47.843C435.566,499.463,427.172,502.82,418.779,502.82z M418.779,452.46c-4.197,0-8.393,1.679-11.751,5.036c-6.715,6.715-6.715,16.787,0,23.502c6.715,6.715,17.626,6.715,23.502,0 c6.715-6.715,6.715-16.787,0-23.502C427.172,454.138,422.976,452.46,418.779,452.46z"></path> <path d="M393.599,476.801c-2.518,0-4.197-0.839-5.875-2.518l-57.075-57.075c-3.357-3.357-3.357-8.393,0-11.751l23.502-23.502 c3.357-3.357,8.393-3.357,11.751,0l57.075,57.075c2.518,2.518,3.357,5.875,1.679,9.233c-0.839,3.357-4.197,5.036-7.554,5.036 s-7.554,0.839-10.911,5.036c-3.357,3.357-5.036,8.393-5.036,10.911c0,3.357-2.518,5.875-5.036,7.554 C395.277,476.801,394.438,476.801,393.599,476.801z M348.274,411.332l41.128,41.128c1.679-2.518,3.357-5.036,5.036-6.715 c1.679-1.679,4.197-3.357,6.715-5.036l-41.128-41.128L348.274,411.332z"></path> <path d="M208.104,434.834c-1.679,0-3.357,0-5.036-0.839c-20.984-4.197-40.289-14.269-55.397-28.538l-0.839-0.839 c-15.948-15.948-26.02-35.252-30.216-57.075c-1.679-7.554,0.839-14.269,5.875-20.144c5.036-5.875,12.59-9.233,20.144-9.233 c11.751,0,21.823,8.393,24.341,20.144c1.679,10.911,7.554,21.823,15.948,31.056c8.393,8.393,18.466,13.43,29.377,15.108 c11.751,1.679,20.144,11.751,20.144,23.502c0,7.554-3.357,15.108-8.393,20.144C219.854,433.155,213.979,434.834,208.104,434.834z M159.422,393.706c12.59,12.59,28.538,20.984,46.164,24.341c2.518,0.839,5.036,0,7.554-1.679c0.839-0.839,3.357-3.357,2.518-6.715 c0-4.197-2.518-7.554-6.715-7.554c-14.269-2.518-27.698-9.233-38.61-20.144c-10.911-10.911-18.466-25.18-20.984-39.449 c-0.839-3.357-4.197-6.715-7.554-6.715c-2.518,0-5.036,0.839-6.715,3.357c-0.839,0.839-2.518,3.357-1.679,6.715 C137.599,362.65,145.992,380.276,159.422,393.706C159.422,392.866,159.422,392.866,159.422,393.706l-6.715,5.875L159.422,393.706z"></path> <path d="M83.041,502.82c-8.393,0-16.787-3.357-23.502-10.072c-13.43-13.43-13.43-34.413,0-47.843l0,0 c13.43-13.43,34.413-13.43,47.843,0c13.43,13.429,13.43,34.413,0,47.843C100.668,499.463,92.274,502.82,83.041,502.82z M71.291,457.496c-6.715,6.715-6.715,16.787,0,23.502c6.715,6.715,16.787,6.715,23.502,0c6.715-6.715,6.715-16.787,0-23.502 C88.917,450.781,78.005,450.781,71.291,457.496L71.291,457.496z"></path> <path d="M191.317,394.545c-1.679,0-2.518,0-4.197-0.839c-5.875-3.357-10.911-7.554-15.948-11.751 c-4.197-4.197-8.393-9.233-11.751-15.108c-1.679-3.357-1.679-7.554,0.839-10.072l99.043-99.043c82.256-82.256,111.633-157.797,111.633-157.797c0.839-2.518,3.357-4.197,5.875-5.036C433.048,79.791,478.372,4.25,478.372,3.411 c1.679-3.357,5.875-5.036,9.233-4.197c4.197,0.839,6.715,4.197,6.715,7.554s4.197,78.898-26.02,146.885 c-3.357,7.554-15.948,12.59-37.771,13.43c8.393,25.18,5.875,27.698,3.357,31.056c-5.036,5.875-84.774,90.649-130.098,115.83 c-8.393,5.036-19.305,10.072-28.538,16.787c-19.305,13.43-48.682,34.413-78.059,62.111 C195.513,393.706,192.995,394.545,191.317,394.545z M177.887,363.489c1.679,2.518,3.357,4.197,5.875,6.715 c1.679,1.679,4.197,4.197,6.715,5.875c28.538-26.02,56.236-46.164,75.541-59.593c10.072-6.715,20.984-12.59,30.216-17.626 c38.61-20.984,110.793-95.685,123.384-109.954c-0.839-5.036-4.197-17.626-8.393-27.698c-0.839-2.518-0.839-5.036,0.839-7.554 c1.679-2.518,4.197-3.357,6.715-3.357c14.269,0,31.056-1.679,34.413-4.197c17.626-39.449,22.662-83.934,23.502-110.793 c-18.466,25.18-52.039,62.111-92.328,74.702c-7.554,16.787-38.61,84.774-113.311,159.475L177.887,363.489z M420.458,187.227 L420.458,187.227L420.458,187.227z"></path> <path d="M108.222,476.801c-0.839,0-1.679,0-3.357-0.839c-3.357-0.839-5.036-4.197-5.036-7.554s-0.839-7.554-5.036-10.911l0,0 c-3.357-3.357-8.393-5.036-10.911-5.036c-3.357,0-5.875-2.518-7.554-5.036c-0.839-3.357-0.839-6.715,1.679-9.233l57.075-57.075 c3.357-3.357,8.393-3.357,11.751,0l23.502,23.502c3.357,3.357,3.357,8.393,0,11.751l-57.075,57.075 C112.418,475.961,110.74,476.801,108.222,476.801z M107.382,445.745c1.679,1.679,3.357,4.197,5.036,6.715l41.128-41.128 l-11.751-11.751l-41.128,41.128C103.186,442.388,104.864,444.066,107.382,445.745L107.382,445.745z"></path> <path d="M215.658,321.522c-1.679,0-2.518,0-4.197-0.839c-4.197-2.518-8.393-5.036-13.43-7.554 C152.707,288.788,72.13,203.175,67.933,197.299c-2.518-2.518-4.197-5.036,3.357-30.216c-21.823-0.839-34.413-5.036-37.77-13.43 C3.304,86.506,7.5,10.125,7.5,6.768s2.518-6.715,6.715-7.554c3.357-0.839,7.554,0.839,9.233,4.197 c0,0.839,45.325,76.38,101.561,90.649c2.518,0.839,5.036,2.518,5.875,5.036c0,0.839,30.216,76.38,110.793,156.957l15.108,15.108 c1.679,1.679,2.518,3.357,2.518,5.875s-0.839,4.197-2.518,5.875l-35.252,35.252C219.854,320.683,218.176,321.522,215.658,321.522z M83.041,188.906c12.59,14.269,84.774,88.131,123.384,109.954c2.518,1.679,5.036,3.357,8.393,4.197l24.341-24.341l-9.233-9.233 c-73.862-73.862-105.757-141.849-113.311-159.475c-40.289-12.59-73.862-50.361-92.328-74.702 c1.679,27.698,6.715,71.344,23.502,110.793c4.197,2.518,20.144,4.197,35.252,4.197c2.518,0,5.036,1.679,6.715,3.357 c1.679,2.518,1.679,5.036,0.839,7.554C87.238,171.279,83.881,183.87,83.041,188.906z M81.363,187.227L81.363,187.227 L81.363,187.227z"></path> <path d="M310.504,394.545c-1.679,0-4.197-0.839-5.875-2.518c-17.626-16.787-37.771-32.734-58.754-48.682 c-2.518-1.679-3.357-4.197-3.357-6.715s1.679-5.036,3.357-6.715c7.554-5.036,14.269-10.072,19.305-14.269 c5.036-3.357,10.072-6.715,15.948-10.072c3.357-1.679,7.554-1.679,10.072,1.679l48.682,48.682 c2.518,2.518,3.357,6.715,1.679,10.072c-3.357,5.875-7.554,10.911-11.751,15.108c-4.197,4.197-10.072,8.393-15.948,11.751 C313.861,393.706,312.182,394.545,310.504,394.545z M265.179,336.63c16.787,12.59,31.895,25.18,46.164,38.61 c2.518-1.679,5.036-3.357,6.715-5.875c1.679-1.679,3.357-4.197,5.036-6.715l-38.61-38.61c-3.357,2.518-6.715,4.197-10.072,5.875 l0,0C271.894,332.434,268.536,334.112,265.179,336.63z M270.215,323.201L270.215,323.201L270.215,323.201z"></path> </g> </g></svg>`,
    
    jendral: `<svg height="17px" width="17px" version="1.1" id="Layer_1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 511.147 511.147" xml:space="preserve" fill="#000000"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <g transform="translate(1 1)"> <path style="fill:#ffffff;" d="M450.84,177.347V57.88c-11.093-12.8-45.227-24.747-82.773-34.987 c-74.24-19.627-152.747-19.627-226.987,0C103.534,33.133,69.4,45.08,58.307,57.88v119.467c0,0-3.413,237.227,196.267,324.267 C454.254,414.573,450.84,177.347,450.84,177.347"></path> <path style="fill:#FFA800;" d="M451.694,177.347V57.88c-11.093-12.8-45.227-24.747-82.773-34.987 c-31.573-8.533-64-12.8-95.573-14.507c26.453,1.707,52.907,6.827,78.507,13.653c37.547,10.24,72.533,22.187,82.773,34.987v119.467 c0,0,3.413,230.4-188.587,320.853c3.413,1.707,5.973,3.413,9.387,4.267C455.107,414.573,451.694,177.347,451.694,177.347"></path> <path style="fill:#FFFFFF;" d="M58.307,177.347V57.88c11.093-12.8,45.227-24.747,82.773-34.987c31.573-8.533,64-12.8,95.573-14.507c-26.453,1.707-52.907,6.827-78.507,13.653c-37.547,9.387-71.68,22.187-82.773,34.987v119.467c0,0-3.413,230.4,188.587,320.853c-3.413,1.707-5.973,3.413-9.387,4.267C54.894,414.573,58.307,177.347,58.307,177.347"></path> <path style="fill:#ffffff;" d="M254.574,454.68c-153.6-80.213-153.6-268.8-153.6-276.48V80.92 c9.387-4.267,24.747-10.24,51.2-17.067c33.28-9.387,67.413-13.653,102.4-13.653s69.12,4.267,102.4,13.653 c26.453,6.827,41.813,12.8,51.2,17.067v96.427C408.174,185.88,408.174,374.467,254.574,454.68"></path> <path style="fill:#63D3FD;" d="M237.507,245.613c0,44.373-24.747,75.093-24.747,75.093l23.04-4.267l18.773,23.04l18.773-23.04 l23.04,4.267c0,0-24.747-30.72-24.747-75.093c44.373,0,75.093,24.747,75.093,24.747l-4.267-23.04l23.04-18.773l-23.04-18.773 l4.267-23.04c0,0-30.72,24.747-75.093,24.747c0-44.373,24.747-75.093,24.747-75.093l-23.04,4.267l-18.773-23.04l-18.773,23.04 l-23.04-4.267c0,0,24.747,30.72,24.747,75.093c-44.373,0-75.093-24.747-75.093-24.747l4.267,23.04l-23.04,18.773l23.04,18.773 l-4.267,23.04C162.414,270.36,193.134,245.613,237.507,245.613"></path> <path d="M254.574,348.013c-2.56,0-5.12-0.853-6.827-3.413l-15.36-18.773l-17.92,3.413c-3.413,0.853-6.827-0.853-8.533-4.267 c-1.707-3.413-1.707-6.827,0.853-9.387c0,0,19.627-24.747,22.187-61.44c-35.84,2.56-60.587,22.187-61.44,22.187 c-2.56,2.56-6.827,2.56-9.387,0.853c-2.56-1.707-4.267-5.12-4.267-8.533l3.413-17.92l-18.773-15.36 c-2.56-1.707-3.413-4.267-3.413-6.827s0.853-5.12,3.413-6.827l18.773-15.36l-3.413-17.92c-0.853-3.413,0.853-6.827,4.267-8.533 c3.413-1.707,6.827-1.707,9.387,0.853c0,0,24.747,19.627,61.44,22.187c-2.56-35.84-22.187-60.587-22.187-61.44 c-2.56-2.56-2.56-6.827-0.853-9.387c1.707-3.413,5.12-4.267,8.533-4.267l17.92,3.413l15.36-18.773 c3.413-4.267,10.24-4.267,13.653,0l15.36,18.773l17.92-3.413c3.413-0.853,6.827,0.853,8.533,4.267 c1.707,3.413,1.707,6.827-0.853,9.387c0,0-19.627,24.747-22.187,61.44c35.84-2.56,60.587-22.187,61.44-22.187 c2.56-2.56,6.827-2.56,9.387-0.853c3.413,1.707,4.267,5.12,4.267,8.533l-3.413,17.92l18.773,15.36 c1.707,1.707,3.413,4.267,3.413,6.827s-0.853,5.12-3.413,6.827l-18.773,15.36l3.413,17.92c0.853,3.413-0.853,6.827-4.267,8.533 s-6.827,1.707-9.387-0.853c0,0-24.747-19.627-61.44-22.187c2.56,35.84,22.187,60.587,22.187,61.44 c2.56,2.56,2.56,6.827,0.853,9.387c-1.707,3.413-5.12,4.267-8.533,4.267l-17.92-3.413L261.4,344.6 C259.694,347.16,257.134,348.013,254.574,348.013z M235.8,307.907c2.56,0,5.12,0.853,6.827,3.413l11.947,14.507l11.947-14.507 c1.707-2.56,5.12-3.413,8.533-3.413l4.267,0.853c-7.68-14.507-16.213-36.693-16.213-63.147c0-5.12,3.413-8.533,8.533-8.533 c26.453,0,48.64,8.533,63.147,15.36l-0.853-4.267c-0.853-3.413,0.853-5.973,3.413-8.533l14.507-11.947l-14.507-11.947 c-2.56-1.707-3.413-5.12-3.413-8.533l0.853-4.267c-14.507,8.533-36.693,17.067-63.147,17.067c-5.12,0-8.533-3.413-8.533-8.533 c0-26.453,8.533-48.64,15.36-63.147l-4.267,0.853c-3.413,0.853-5.973-0.853-8.533-3.413l-11.093-14.507l-11.947,14.507 c-1.707,2.56-5.12,3.413-8.533,3.413l-4.267-0.853c7.68,14.507,16.213,36.693,16.213,63.147c0,5.12-3.413,8.533-8.533,8.533 c-26.453,0-48.64-8.533-63.147-15.36l0.853,4.267c0.853,3.413-0.853,5.973-3.413,8.533l-14.507,11.093l14.507,11.947 c2.56,1.707,3.413,5.12,3.413,8.533l-0.853,4.267c14.507-7.68,36.693-16.213,63.147-16.213c5.12,0,8.533,3.413,8.533,8.533 c0,26.453-8.533,48.64-15.36,63.147l4.267-0.853C234.947,307.907,235.8,307.907,235.8,307.907z"></path> <path d="M254.574,510.147c-0.853,0-2.56,0-3.413-0.853C48.067,420.547,49.774,179.907,49.774,177.347V57.88 c0-1.707,0.853-4.267,1.707-5.12c11.093-12.8,39.253-25.6,87.893-38.4c75.947-20.48,155.307-20.48,231.253,0 c47.787,12.8,76.8,25.6,87.04,37.547c0.853,1.707,1.707,4.267,1.707,5.973v119.467c0,5.973,0,244.053-201.387,331.947 C257.134,510.147,255.427,510.147,254.574,510.147z M66.84,61.293v116.053c0,2.56-0.853,229.547,187.733,314.88 c188.587-85.333,187.733-312.32,187.733-314.88l0,0V61.293c-6.827-5.973-25.6-16.213-76.8-30.72 c-72.533-19.627-149.333-19.627-221.867,0C92.44,45.08,73.667,55.32,66.84,61.293z"></path> <path d="M254.574,463.213c-1.707,0-2.56,0-4.267-0.853C92.44,379.587,92.44,185.88,92.44,178.2V80.92 c0-3.413,1.707-6.827,5.12-7.68c12.8-5.12,30.72-11.093,52.907-17.067c68.267-18.773,140.8-18.773,209.067,0 C381.72,62.147,399.64,68.12,412.44,73.24c2.56,0.853,4.267,4.267,4.267,7.68v96.427c0,8.533,0,202.24-157.867,284.16 C257.134,462.36,256.28,463.213,254.574,463.213z M109.507,86.893V178.2c0,7.68,0,187.733,145.067,267.093 C399.64,365.933,399.64,185.027,399.64,177.347V86.893c-8.533-3.413-23.04-8.533-45.227-14.507 c-64.853-17.92-134.827-17.92-199.68,0C132.547,78.36,118.04,82.627,109.507,86.893z"></path> </g> </g></svg>`,
    
    prajurit: `<svg height="17px" width="17px" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 22C12 22 20 18 20 12V5L12 2L4 5V12C4 18 12 22 12 22Z" fill="#8E8E93" stroke="#FFFFFF" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`
};

// --- DATABASE 17 MEDALI NUSANTARA & FILOSOFI ---
// IKON SVG KUSTOM MEDALI NUSANTARA
const SVG_MEDAL_NUSANTARA = `<svg fill="currentColor" version="1.1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 82" style="width: 100%; height: auto; max-height: 28px;" stroke="currentColor"><g><path d="M124.786,30.3l1.038-8.14l5.332-0.26l-0.519-2.383l-4.861-3.138l1.133-2.076l-5.12-6.914l-0.236-4.011l-8.376,1.463 l-0.637,6.135l-4.695,8.801l-4.53,1.321L99.87,19.66l-4.507,0.707L93.57,22.82l-8.352,0.496l-5.215-4.766l-2.312,6.04l1.321,5.686 l5.592,5.285l1.746,9.084l3.681-0.826l9.06,2.407l2.926-2.006l6.134,1.581l1.888,3.846l7.055-3.35l2.925-6.819l-1.51-3.445 L124.786,30.3z M101.002,68.098l-1.014-3.303l-5.026-0.661l-5.403-0.944l-0.92,2.431l-8.471-0.213l-3.893-2.902l-6.535-0.401 l-1.392-0.024l-3.705-0.707l-1.227,3.468l3.516,2.359l0.778,2.195l10.429,1.533l1.793-0.943l6.701,0.802l4.365,1.415l0.543,0.118 l11.986-0.377l4.247,1.628l2.383-4.341l-6.229,0.094L101.002,68.098z M160.177,79.494l3.634,0.566l3.421-3.751l-0.802-2.855 L160.177,79.494z M140.924,70.458l-1.463,3.186l10.051-0.236l5.427-1.628l0.873-2.548l-3.657,2.76L140.924,70.458z M164.306,19.163 l-2.052-2.005l-3.776,3.114l-8.966-0.566l-7.101-1.369l-1.676,3.162l-2.737,0.377l-2.241,8.612l-0.944,6.159l-2.926,4.483 l1.109,4.199l3.044-0.566l0.92,4.412l-1.25,5.663l2.524,1.722l2.761-1.109l0.448-4.766l-0.637-7.597l3.728-1.817l-0.897,3.445 l3.634,3.586l5.804,0.661l-1.651-6.229l-4.672-6.158l4.389-3.28l2.265-3.209h-7.15l-2.17,3.162l-5.545-3.846l1.227-6.205 l5.214-0.189l8.943-0.59l2.666,0.779l4.719-0.732L164.306,19.163z M185.282,14.658l-7.22,2.312l4.152,10.547l0.795-0.636 l-1.62-5.947l3.94-3.492L185.282,14.658z M175.679,45.188l1.817-3.705l-6.088,0.496l-0.896,2.581L175.679,45.188z M184.463,40.77 l-0.283,2.761l7.205-0.526l7.204,1.475l-1.628-4.129l-5.577-0.813L184.463,40.77z M122.945,72.298l1.038,3.161l9.249-1.981 l1.133-2.69l-6.205,0.472L122.945,72.298z M257.74,35.421l-6.771-1.18l-12.6-4.837l-8.069,4.625l-5.238,6.818l-2.831-0.118 l-1.911-2.784l-2.855-2.524l0.283-5.946l-1.935-3.516l-3.374,0.165l-4.011-1.887l-8.235,3.02l-1.439,3.586l5.356,0.661l5.073,6.654 l0.118,4.978l3.138,2.029l1.746-2.831l7.527,3.775l6.417,1.392l10.264,3.988l6.63,9.367l1.557,4.506l-1.242,2.728l-0.457-3.86 l-4.601,1.368l-2.359,4.554l4.742,0.023l2.582-1.879l-0.222,0.487l6.512-0.047l6.111,6.182L258,58.118L257.74,35.421z M63.888,47.288l-2.69-4.46l-4.034-0.377l-3.115-6.607l-5.19-1.25l1.462-5.427l-7.196-2.524l-2.053-3.233l-3.846-1.557l-2.099-2.69 l-4.224-1.652l-3.232-3.303l-8.14-4.624L14.859,3.26L7.238,3.285L2,1.939l1.392,3.988l5.757,5.403l2.572,0.708l5.073,7.573 l2.005,0.425l3.775,3.445l2.525,6.913l3.374,1.392l7.786,12.953l14.888,12.293l3.964,3.681l8.069,0.472l-0.306-8.99L63.888,47.288z M114.49,74.372l-4.333-2.917l6.083-0.667l1.417,2.167L114.49,74.372z"></path></g></svg>`;
const MEDALS_DB = {
    prasasti_yupa: {
        id: 'prasasti_yupa',
        get title() { return t('medal.prasasti_yupa.name'); },
        icon: 'ph-fill ph-scroll',
        get req() { return t('medal.prasasti_yupa.req'); },
        get philosophy() { return t('medal.prasasti_yupa.philosophy'); }
    },
    sumpah_palapa: {
        id: 'sumpah_palapa',
        get title() { return t('medal.sumpah_palapa.name'); },
        icon: 'ph-fill ph-hand-fist',
        get req() { return t('medal.sumpah_palapa.req'); },
        get philosophy() { return t('medal.sumpah_palapa.philosophy'); }
    },
    benteng_somba_opu: {
        id: 'benteng_somba_opu',
        get title() { return t('medal.benteng_somba_opu.name'); },
        icon: 'ph-fill ph-castle-turret',
        get req() { return t('medal.benteng_somba_opu.req'); },
        get philosophy() { return t('medal.benteng_somba_opu.philosophy'); }
    },
    laskar_diponegoro: {
        id: 'laskar_diponegoro',
        get title() { return t('medal.laskar_diponegoro.name'); },
        icon: 'ph-fill ph-horse',
        get req() { return t('medal.laskar_diponegoro.req'); },
        get philosophy() { return t('medal.laskar_diponegoro.philosophy'); }
    },
    candi_borobudur: {
        id: 'candi_borobudur',
        get title() { return t('medal.candi_borobudur.name'); },
        icon: 'ph-fill ph-stack',
        get req() { return t('medal.candi_borobudur.req'); },
        get philosophy() { return t('medal.candi_borobudur.philosophy'); }
    },
    jembatan_ampera: {
        id: 'jembatan_ampera',
        get title() { return t('medal.jembatan_ampera.name'); },
        icon: 'ph-fill ph-bridge',
        get req() { return t('medal.jembatan_ampera.req'); },
        get philosophy() { return t('medal.jembatan_ampera.philosophy'); }
    },
    puncak_rinjani: {
        id: 'puncak_rinjani',
        get title() { return t('medal.puncak_rinjani.name'); },
        icon: 'ph-fill ph-mountains',
        get req() { return t('medal.puncak_rinjani.req'); },
        get philosophy() { return t('medal.puncak_rinjani.philosophy'); }
    },
    laksamana_malahayati: {
        id: 'laksamana_malahayati',
        get title() { return t('medal.laksamana_malahayati.name'); },
        icon: 'ph-fill ph-anchor',
        get req() { return t('medal.laksamana_malahayati.req'); },
        get philosophy() { return t('medal.laksamana_malahayati.philosophy'); }
    },
    sultan_hasanuddin: {
        id: 'sultan_hasanuddin',
        get title() { return t('medal.sultan_hasanuddin.name'); },
        icon: 'ph-fill ph-crown',
        get req() { return t('medal.sultan_hasanuddin.req'); },
        get philosophy() { return t('medal.sultan_hasanuddin.philosophy'); }
    },
    api_nan_tak_kunjung_padam: {
        id: 'api_nan_tak_kunjung_padam',
        get title() { return t('medal.api_nan_tak_kunjung_padam.name'); },
        icon: 'ph-fill ph-fire',
        get req() { return t('medal.api_nan_tak_kunjung_padam.req'); },
        get philosophy() { return t('medal.api_nan_tak_kunjung_padam.philosophy'); }
    },
    ksatria_majapahit: {
        id: 'ksatria_majapahit',
        get title() { return t('medal.ksatria_majapahit.name'); },
        icon: 'ph-fill ph-shield-checkered',
        get req() { return t('medal.ksatria_majapahit.req'); },
        get philosophy() { return t('medal.ksatria_majapahit.philosophy'); }
    },
    garda_nusantara: {
        id: 'garda_nusantara',
        get title() { return t('medal.garda_nusantara.name'); },
        icon: 'ph-fill ph-shield-star',
        get req() { return t('medal.garda_nusantara.req'); },
        get philosophy() { return t('medal.garda_nusantara.philosophy'); }
    },
    nusantara: {
        id: 'nusantara',
        get title() { return t('medal.nusantara.name'); },
        icon: SVG_MEDAL_NUSANTARA,
        get req() { return t('medal.nusantara.req'); },
        get philosophy() { return t('medal.nusantara.philosophy'); }
    },
    monumen_nasional: {
        id: 'monumen_nasional',
        get title() { return t('medal.monumen_nasional.name'); },
        icon: 'ph-fill ph-lighthouse',
        get req() { return t('medal.monumen_nasional.req'); },
        get philosophy() { return t('medal.monumen_nasional.philosophy'); }
    },
    pesona_raja_ampat: {
        id: 'pesona_raja_ampat',
        get title() { return t('medal.pesona_raja_ampat.name'); },
        icon: 'ph-fill ph-waves',
        get req() { return t('medal.pesona_raja_ampat.req'); },
        get philosophy() { return t('medal.pesona_raja_ampat.philosophy'); }
    },
    garuda_pancasila: {
        id: 'garuda_pancasila',
        get title() { return t('medal.garuda_pancasila.name'); },
        icon: 'ph-fill ph-bird',
        get req() { return t('medal.garuda_pancasila.req'); },
        get philosophy() { return t('medal.garuda_pancasila.philosophy'); }
    },
    wali_sanga: {
        id: 'wali_sanga',
        get title() { return t('medal.wali_sanga.name'); },
        icon: 'ph-fill ph-compass',
        get req() { return t('medal.wali_sanga.req'); },
        get philosophy() { return t('medal.wali_sanga.philosophy'); }
    }
};

// --- 1. ENKRIPSI & ANTI-TAMPER SECURITY SYSTEM ---
function simpleHash(str) {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
        let char = str.charCodeAt(i);
        hash = ((hash << 5) - hash) + char;
        hash |= 0;
    }
    return Math.abs(hash).toString(36);
}

// SCORE SECURITY
function getSecureScore() {
    const rawScore = localStorage.getItem('mynahwu_sec_sc');
    const rawSig = localStorage.getItem('mynahwu_sec_sig');
    
    if (!rawScore || !rawSig) return 0;

    try {
        const decodedScore = parseInt(atob(rawScore), 10);
        if (isNaN(decodedScore) || decodedScore < 0) return 0;

        const expectedSig = simpleHash(decodedScore + SECRET_SALT);
        if (rawSig !== expectedSig) {
            console.warn("⚠️ Anti-Cheat Warning: Injeksi Console Dideteksi! Skor di-reset.");
            saveSecureScore(0);
            return 0;
        }
        return decodedScore;
    } catch(e) {
        return 0;
    }
}

function saveSecureScore(score) {
    const validScore = Math.max(0, parseInt(score, 10) || 0);
    const encodedScore = btoa(validScore.toString());
    const sig = simpleHash(validScore + SECRET_SALT);
    
    localStorage.setItem('mynahwu_sec_sc', encodedScore);
    localStorage.setItem('mynahwu_sec_sig', sig);
}

// Function simpan skor dan cek medali
function addAccumulatedCorrect(scoreToAdd, currentStreak = 0) {
    const current = getSecureScore();
    const updated = current + scoreToAdd;
    saveSecureScore(updated);
    
    // Check Cumulative Score Medals dengan membawa combo streak saat ini
    checkCumulativeScoreMedals(updated, currentStreak);
    updateRankUI();
}

// MEDALS SECURITY (BASE64 + HASH SIGNATURE)
function getUnlockedMedals() {
    const rawData = localStorage.getItem('mynahwu_medals_data');
    const rawSig = localStorage.getItem('mynahwu_medals_sig');

    if (!rawData || !rawSig) return [];

    try {
        const expectedSig = simpleHash(rawData + MEDAL_SECRET_SALT);
        if (rawSig !== expectedSig) {
            console.warn("⚠️ Anti-Cheat Warning: Injeksi Console Dideteksi pada Data Medali! Medali di-reset.");
            saveUnlockedMedals([]);
            return [];
        }

        const decodedJson = atob(rawData);
        const medalsArr = JSON.parse(decodedJson);
        return Array.isArray(medalsArr) ? medalsArr : [];
    } catch (e) {
        return [];
    }
}

function saveUnlockedMedals(medalsArr) {
    const validArr = Array.isArray(medalsArr) ? medalsArr : [];
    const jsonStr = JSON.stringify(validArr);
    const encodedData = btoa(jsonStr);
    const sig = simpleHash(encodedData + MEDAL_SECRET_SALT);

    localStorage.setItem('mynahwu_medals_data', encodedData);
    localStorage.setItem('mynahwu_medals_sig', sig);
}

function unlockMedal(medalId) {
    if (!MEDALS_DB[medalId]) return;

    const unlocked = getUnlockedMedals();
    if (!unlocked.includes(medalId)) {
        unlocked.push(medalId);
        saveUnlockedMedals(unlocked);
        
        const medal = MEDALS_DB[medalId];
        showToast(t('toast.medal_unlocked', { medal: medal.title }));
        updateMedalsUI();
    }
}

// Function pengecekan syarat medali akumulasi
function checkCumulativeScoreMedals(totalScore, streak = 0) {
    if (totalScore >= 25) unlockMedal('api_nan_tak_kunjung_padam');
    if (totalScore >= 50) unlockMedal('ksatria_majapahit');
    if (totalScore >= 100) unlockMedal('garda_nusantara');
    
    // Syarat Medali Nusantara: Total Benar >= 194 DAN Streak Saat Ini >= 5
    if (totalScore >= 194 && streak >= 5) {
        unlockMedal('nusantara');
    }
}

// --- 2. AUDIO SFX (MALAS — perbaikan performa v1.1.5 #1) ---
// Dua MP3 Mixkit (237.827 B tiap load, 91,5% byte warm, menahan window.load)
// JANGAN dibuat saat modul dievaluasi: objek Audio baru dibuat saat jawaban
// pertama membutuhkan suara, jadi load awal tidak menarik byte apa pun.
// preload sengaja tidak dipanggil — play() pertama memicu unduh (di jaringan
// biasa ~0,5 dtk), masih dalam batas toleransi jeda umpan balik jawaban.
const SFX_URL_CORRECT = 'https://assets.mixkit.co/active_storage/sfx/2000/2000-preview.mp3';
const SFX_URL_WRONG = 'https://assets.mixkit.co/active_storage/sfx/995/995-preview.mp3';
let sndCorrect = null;
let sndWrong = null;
function getSndCorrect() { if (!sndCorrect) sndCorrect = new Audio(SFX_URL_CORRECT); return sndCorrect; }
function getSndWrong() { if (!sndWrong) sndWrong = new Audio(SFX_URL_WRONG); return sndWrong; }

let wrongSoundTimer = null;
function mainkanSuaraSalah() {
    if (wrongSoundTimer) clearTimeout(wrongSoundTimer);
    const a = getSndWrong();
    a.pause();
    a.currentTime = 0;

    a.play().then(() => {
        wrongSoundTimer = setTimeout(() => {
            a.pause();
            a.currentTime = 0;
        }, 1300);
    }).catch(err => console.log("Autoplay diblokir:", err));
}

// --- 3. MARQUEE DATA ---
// Dawuh / ticker dibangun dari kamus (t()) supaya mengikuti bahasa aktif.
function buildDawuhPlaylist() {
    return [
        t('dawuh.0'),
        t('dawuh.1'),
        t('dawuh.2'),
        t('dawuh.3'),
        t('dawuh.4'),
        t('dawuh.5'),
        t('dawuh.6'),
        t('dawuh.7'),
        t('dawuh.8')
    ];
}
let DAWUH_PLAYLIST = buildDawuhPlaylist();
let dawuhIndex = 0;

const TAB_ICONS = {
    home: { active: 'ph-fill ph-house', inactive: 'ph ph-house' },
    kartu: { active: 'ph-fill ph-cards', inactive: 'ph ph-cards' },
    syarah: { active: 'ph-fill ph-sparkle', inactive: 'ph ph-sparkle' }, // 👈 Tambahkan baris ini
    info: { active: 'ph-fill ph-gear', inactive: 'ph ph-gear' }
};

// --- 4. STATE ---
let quizData = null;
let dbCache = {};
// Buang semua bank soal yang ter-cache (dipakai saat bahasa diganti agar
// kuis berikut memuat file bahasa aktif, bukan bank bahasa lama).
function clearDbCache() { dbCache = {}; }

// --- TAHAP 2: GANTI BAHASA (dipakai BERSAMA oleh #lang-select Pengaturan,
// pemilih bahasa bottom-sheet tombol globe, prompt satu-kali, dan fallback
// IP). Satu jalur supaya bank soal + kuis berjalan selalu ikut bahasa baru.
const NATIVE_LANG_NAMES = { id: 'Bahasa Indonesia', en: 'English', ar: 'العربية' };

async function applyLanguageChange(next) {
    const lang = SUPPORTED_LANGS.includes(next) ? next : 'id';
    if (lang === getLang()) return;
    await setLang(lang);
    hideLangPrompt(true); // bila prompt sedang tampil, pilihan ini menjawabnya
    // Bank soal mengikuti bahasa aktif: buang cache agar kuis berikut
    // memuat file bahasa aktif (atau fallback Indonesia bila file
    // terjemahan bahasa itu belum ada).
    clearDbCache();
    // Bila kuis sedang berjalan, muat ulang kalimat yang sama dalam
    // bahasa baru (posisi kata + langkah dipertahankan).
    if (quizData && els.viewQuiz && els.viewQuiz.style.display !== 'none') {
        try {
            const DATABASE = await loadDatabaseAsync(currentDatabase, true);
            const same = DATABASE.find(q => q && q.id_kalimat === quizData.id);
            if (same && same.analysis) {
                quizData = {
                    id: same.id_kalimat,
                    sentence: same.teks_kalimat || t('quiz.fallback_sentence'),
                    analysis: same.analysis
                };
                if (!quizData.analysis[wordIndex]) wordIndex = 0;
                const steps = (quizData.analysis[wordIndex] && quizData.analysis[wordIndex].steps) || {};
                if (!steps[stepIndex.toString()]) stepIndex = 1;
                renderQuestion();
            }
        } catch (err) {
            console.warn('Gagal memuat ulang soal dalam bahasa baru:', err);
        }
    }
}

// Lencana kode bahasa di tombol globe navbar (ID/EN/AR) + aria-label.
function refreshLangGlobeUI() {
    const badge = document.getElementById('lang-code-badge');
    if (badge) badge.textContent = getLang().toUpperCase();
    const btn = document.getElementById('btn-lang-globe');
    if (btn) btn.setAttribute('aria-label', t('lang.globe.title'));
}

// Tandai pilihan aktif di bottom-sheet pemilih bahasa.
function refreshLangPickerUI() {
    document.querySelectorAll('.lang-picker-item').forEach((item) => {
        item.classList.toggle('active', item.getAttribute('data-lang') === getLang());
    });
}

function openLangPicker() {
    refreshLangPickerUI();
    const modal = document.getElementById('modal-lang-picker');
    if (!modal) return;
    modal.style.display = 'flex';
    setTimeout(() => modal.classList.add('show'), 10);
}

function closeLangPicker() {
    const modal = document.getElementById('modal-lang-picker');
    if (!modal) return;
    modal.classList.remove('show');
    setTimeout(() => { modal.style.display = 'none'; }, 250);
}

// --- Prompt tawaran bahasa SATU-KALI (pil kecil, bukan modal) ---
let pendingOfferedLang = null;

function showLangPrompt(offered) {
    if (wasLangPrompted() || offered === getLang()) return;
    pendingOfferedLang = offered;
    const pill = document.getElementById('lang-prompt');
    const text = document.getElementById('lang-prompt-text');
    if (!pill || !text) return;
    text.textContent = t('lang.prompt.offer', { lang: NATIVE_LANG_NAMES[offered] || offered });
    pill.hidden = false;
}

function hideLangPrompt(markDone) {
    const pill = document.getElementById('lang-prompt');
    if (pill) pill.hidden = true;
    pendingOfferedLang = null;
    if (markDone) markLangPrompted();
}

// Prompt tidak boleh tampil sebelum splash hilang (splash menutup layar
// penuh; prompt di bawahnya tak terlihat tapi tetap jangan berebut fokus).
// Poll ringan maks ~6 detik, lalu tampil apa adanya.
function waitForSplashHidden() {
    return new Promise((resolve) => {
        let n = 0;
        const timer = setInterval(() => {
            const splash = document.getElementById('splash-screen');
            if (!splash || splash.classList.contains('hide') || ++n > 30) {
                clearInterval(timer);
                resolve();
            }
        }, 200);
    });
}

// --- Deteksi IP cadangan (aturan 1-5, lihat lang/i18n.js) ---
// STRICT non-blocking: dipanggil dari initApp lewat setTimeout SETELAH
// aplikasi tampil; tidak menunda splash/render/initI18n. Hanya jalan bila
// TIDAK ada pilihan tersimpan (1) DAN browser tidak memetakan (2).
async function maybeResolveLangFromIp() {
    if (hasSavedLang()) return;            // (1) pilihan tersimpan menang
    if (browserMappedLang()) return;       // (2) sudah diterapkan saat start
    if (wasLangPrompted()) return;         // prompt satu-kali sudah dipakai
    if (!hasDetectionSignals()) return;    // (5) tanpa sinyal -> tetap id
    const offered = await detectLangFromIp(1500); // (3) maks 1,5 dtk
    await waitForSplashHidden();
    if (wasLangPrompted() || hasSavedLang()) return; // user sempat memilih
    if (offered) {
        // (3) IP berhasil: DITAWARKAN lewat prompt, tidak auto-pindah.
        // Bila tawaran == bahasa aktif (mis. ID/MY -> id) showLangPrompt
        // diam karena offered === getLang().
        showLangPrompt(offered);
        return;
    }
    // (4) Browser tak memetakan DAN IP gagal/timeout -> fallback English
    // (lingua franca) dan terapkan. fetch tersedia di sini (kalau tidak,
    // hasDetectionSignals di atas sudah menghentikan di aturan 5).
    if (typeof fetch !== 'undefined') {
        await applyLanguageChange('en');
    }
}
let wordIndex = 0;
let stepIndex = 1;
let quizScore = { correct: 0, wrong: 0, total: 0 };
let failedStepsHistory = new Set();
let els = {};
let currentDatabase = 'lv1';
let toastTimer = null;

// QUIZ REALTIME STREAK & SESSION STATS FOR MEDALS
let comboStreak = 0;
let sessionHasError = false;
let lastSyarahCount = 0; // jumlah riwayat Syarah terakhir (untuk render ulang bahasa)

// --- 5. TOAST NOTIFICATION ---
function showToast(message) {
    const toast = document.getElementById('ios-toast');
    const toastMsg = document.getElementById('toast-msg');
    if (!toast || !toastMsg) return;

    toastMsg.innerText = message;
    toast.classList.add('show');

    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
        toast.classList.remove('show');
    }, 2200);
}

// --- 6. MEMORY CACHE INDICATOR & RESET ---
function getLocalStorageSizeKB() {
    let total = 0;
    for (let key in localStorage) {
        if (localStorage.hasOwnProperty(key)) {
            total += (localStorage[key].length + key.length) * 2;
        }
    }
    const kb = total / 1024;
    return kb > 1024 ? `${(kb / 1024).toFixed(2)} MB` : `${kb.toFixed(2)} KB`;
}

function updateStorageSizeUI() {
    if (els.storageSizeVal) {
        els.storageSizeVal.innerText = getLocalStorageSizeKB();
        // Tempel total cache bank soal (Cache Storage, async) begitu
        // terhitung; gagal hitung = tetap angka localStorage saja.
        bankCacheTotalBytes().then((bytes) => {
            if (!els.storageSizeVal) return;
            els.storageSizeVal.innerText = getLocalStorageSizeKB() + ' + bank ' + formatBytes(bytes);
        }).catch(() => {});
    }
}

// --- 7. LOGIKA CALCULATE PANGKAT & UNLOCK BADGES ---
function calculateUserRank(totalCorrect) {
    let rankPosition = 4;
    if (totalCorrect >= 100) rankPosition = 1;
    else if (totalCorrect >= 50) rankPosition = 2;
    else if (totalCorrect >= 20) rankPosition = 3;

    let autoColor = '#8E8E93';
    let rankText = t('rank.prajurit').toUpperCase();
    let rankIconSvg = SVG_ICONS.prajurit;

    if (rankPosition === 1) {
        autoColor = '#FFD700'; // Emas
        rankText = t('rank.kaisar').toUpperCase();
        rankIconSvg = SVG_ICONS.kaisar;
    } else if (rankPosition === 2) {
        autoColor = '#34C759'; // Hijau Santri
        rankText = t('rank.panglima').toUpperCase();
        rankIconSvg = SVG_ICONS.panglima;
    } else if (rankPosition === 3) {
        autoColor = '#007AFF'; // Biru Premium
        rankText = t('rank.jendral').toUpperCase();
        rankIconSvg = SVG_ICONS.jendral;
    }

    return { rankPosition, autoColor, rankText, rankIconSvg };
}

function updateRankUI() {
    const totalCorrect = getSecureScore();
    const rankObj = calculateUserRank(totalCorrect);

    // Apply UI Pangkat dengan SVG Icon & Auto Color
    if (els.userRankPill) {
        els.userRankPill.innerHTML = `${rankObj.rankIconSvg} <span>${rankObj.rankText}</span>`;
        els.userRankPill.style.backgroundColor = rankObj.autoColor;
    }

    if (els.quizUserRank) {
        els.quizUserRank.innerHTML = `${rankObj.rankIconSvg} <span>${rankObj.rankText}</span>`;
        els.quizUserRank.style.color = rankObj.autoColor;
        els.quizUserRank.style.backgroundColor = `${rankObj.autoColor}20`;
    }

    if (els.rcUserRankBadge) {
        els.rcUserRankBadge.innerHTML = `${rankObj.rankIconSvg} <span>${rankObj.rankText}</span>`;
        els.rcUserRankBadge.style.backgroundColor = rankObj.autoColor;
    }

    if (els.badgePageRankTitle) {
        els.badgePageRankTitle.innerHTML = `${rankObj.rankIconSvg} <span>${rankObj.rankText}</span>`;
    }

    if (els.badgePageScorePill) {
        els.badgePageScorePill.innerText = t('rank.score_count', { n: totalCorrect });
    }

    // Set Icon SVG pada List Badge Pangkat di Tab Kartu
    const bicPrajurit = document.getElementById('bic-icon-prajurit');
    const bicJendral = document.getElementById('bic-icon-jendral');
    const bicPanglima = document.getElementById('bic-icon-panglima');
    const bicKaisar = document.getElementById('bic-icon-kaisar');

    if (bicPrajurit) bicPrajurit.innerHTML = SVG_ICONS.prajurit;
    if (bicJendral) bicJendral.innerHTML = SVG_ICONS.jendral;
    if (bicPanglima) bicPanglima.innerHTML = SVG_ICONS.panglima;
    if (bicKaisar) bicKaisar.innerHTML = SVG_ICONS.kaisar;

    // Update Progress Bar
    let maxGoal = 20;
    let nextTitle = t('rank.jendral').toUpperCase();
    if (totalCorrect >= 100) {
        maxGoal = 100;
        nextTitle = t('rank.next_max_label');
    } else if (totalCorrect >= 50) {
        maxGoal = 100;
        nextTitle = t('rank.kaisar').toUpperCase();
    } else if (totalCorrect >= 20) {
        maxGoal = 50;
        nextTitle = t('rank.panglima').toUpperCase();
    }

    const percent = Math.min(100, Math.round((totalCorrect / maxGoal) * 100));
    if (els.rpcBarFill) els.rpcBarFill.style.width = `${percent}%`;

    if (els.rpcNextText) {
        if (totalCorrect >= 100) {
            els.rpcNextText.innerText = t('rank.max_reached');
        } else {
            const needMore = maxGoal - totalCorrect;
            els.rpcNextText.innerText = t('rank.next', { n: needMore, rank: nextTitle });
        }
    }

    // Update Visual Lock / Unlock pada List Badge
    updateBadgeCardVisual('badge-card-prajurit', totalCorrect >= 0);
    updateBadgeCardVisual('badge-card-jendral', totalCorrect >= 20);
    updateBadgeCardVisual('badge-card-panglima', totalCorrect >= 50);
    updateBadgeCardVisual('badge-card-kaisar', totalCorrect >= 100);

    updateStorageSizeUI();
}

function updateBadgeCardVisual(elementId, isUnlocked) {
    const card = document.getElementById(elementId);
    if (!card) return;

    const statusSpan = card.querySelector('.bic-status');
    if (isUnlocked) {
        card.classList.remove('locked');
        card.classList.add('unlocked');
        if (statusSpan) {
            statusSpan.className = 'bic-status unlocked';
            statusSpan.innerHTML = '<i class="ph-bold ph-check"></i> ' + t('common.unlocked');
        }
    } else {
        card.classList.remove('unlocked');
        card.classList.add('locked');
        if (statusSpan) {
            statusSpan.className = 'bic-status locked';
            statusSpan.innerHTML = '<i class="ph-bold ph-lock"></i> ' + t('common.locked');
        }
    }
}

// --- 8. LOGIKA MEDALI NUSANTARA UI & BOTTOM SHEET ---
function updateMedalsUI() {
    const unlocked = getUnlockedMedals();
    
    // 1. Update Counter Label
    if (els.unlockedCountLabel) {
        els.unlockedCountLabel.innerText = unlocked.length;
    }
    if (els.rcMedalsVal) {
        els.rcMedalsVal.innerText = t('medals.count', { n: unlocked.length });
    }

    // 2. Update Grid Tiles Visual
    document.querySelectorAll('.medal-tile').forEach(tile => {
        const medalId = tile.getAttribute('data-medal-id');
        if (unlocked.includes(medalId)) {
            tile.classList.remove('locked');
            tile.classList.add('unlocked');
        } else {
            tile.classList.remove('unlocked');
            tile.classList.add('locked');
        }
    });

    // 3. Update Result Card Stamp & Pin Badge (Telegram Style)
    if (unlocked.length > 0) {
        const latestMedalId = unlocked[unlocked.length - 1];
        const medalObj = MEDALS_DB[latestMedalId];

        if (medalObj) {
            if (els.rcWatermarkIcon) {
                els.rcWatermarkIcon.className = medalObj.icon;
            }
            if (els.rcPinIcon) {
                els.rcPinIcon.className = medalObj.icon;
            }
        }
    } else {
        if (els.rcWatermarkIcon) els.rcWatermarkIcon.className = 'ph-fill ph-seal-check';
        if (els.rcPinIcon) els.rcPinIcon.className = 'ph-fill ph-medal';
    }
}

function openMedalSheet(medalId) {
    const medal = MEDALS_DB[medalId];
    if (!medal) return;

    const unlocked = getUnlockedMedals().includes(medalId);

    if (els.sheetMedalIconBox) {
        els.sheetMedalIconBox.className = unlocked ? 'sheet-medal-icon-box unlocked' : 'sheet-medal-icon-box';
    }

    // --- PERBAIKAN PENANGANAN IKON (SVG VS FONT CLASS) ---
    if (els.sheetMedalIcon) {
        const isSvg = medal.icon.trim().startsWith('<svg');
        if (isSvg) {
            // Jika ikon berupa SVG Kustom, render sebagai HTML
            els.sheetMedalIcon.innerHTML = medal.icon;
            els.sheetMedalIcon.className = 'custom-svg-container'; 
        } else {
            // Jika ikon biasa (Phosphor Icon Class)
            els.sheetMedalIcon.innerHTML = '';
            els.sheetMedalIcon.className = medal.icon;
        }
    }

    if (els.sheetMedalTitle) {
        els.sheetMedalTitle.innerText = medal.title;
    }
    if (els.sheetMedalStatus) {
        if (unlocked) {
            els.sheetMedalStatus.className = 'sheet-status-pill unlocked';
            els.sheetMedalStatus.innerHTML = '<i class="ph-bold ph-check-circle"></i> ' + t('common.unlocked');
        } else {
            els.sheetMedalStatus.className = 'sheet-status-pill locked';
            els.sheetMedalStatus.innerHTML = '<i class="ph-bold ph-lock"></i> ' + t('common.locked');
        }
    }
    if (els.sheetMedalRequirement) {
        els.sheetMedalRequirement.innerText = medal.req;
    }
    if (els.sheetMedalPhilosophy) {
        els.sheetMedalPhilosophy.innerText = medal.philosophy;
    }

    if (els.modalMedalDetail) {
        els.modalMedalDetail.style.display = 'flex';
        setTimeout(() => els.modalMedalDetail.classList.add('show'), 10);
    }
}

function closeMedalSheet() {
    if (els.modalMedalDetail) {
        els.modalMedalDetail.classList.remove('show');
        setTimeout(() => {
            els.modalMedalDetail.style.display = 'none';
        }, 250);
    }
}

// --- 9. HELPER FUNGSI ---
function getLevelLabel(dbKey) {
    switch(dbKey) {
        case 'lv1':          return t('level.lv1');
        case 'lv2':          return t('level.lv2');
        case 'alfiyah-isim': return t('level.alfiyah_isim');
        case 'alfiyah-fiil': return t('level.alfiyah_fiil');
        case 'shorof':       return t('level.shorof');
        case 'bina':       return t('level.bina');
        case 'tasrif':       return t('level.tasrif');
        default:             return t('level.lv1.name');
    }
}

function updateMarquee(text) {
    if (els.marqueeTexts && els.marqueeTexts.length > 0) {
        els.marqueeTexts.forEach(el => el.innerText = text || "");
    }
}

function setRandomMarquee() {
    if (DAWUH_PLAYLIST.length > 0) {
        const randomIdx = Math.floor(Math.random() * DAWUH_PLAYLIST.length);
        updateMarquee(DAWUH_PLAYLIST[randomIdx]);
        dawuhIndex = randomIdx;
    }
}

// MEMORI CACHE LOCAL (Di tingkat aplikasi)

// Bank soal yang SUDAH punya file terjemahan di repo Amogenz, per bahasa.
// Tambahkan nama db di sini tiap kali satu bank selesai diterjemahkan;
// bank yang belum ada di daftar bahasa itu selalu memakai file Indonesia.
const LANG_DBS = { en: ['lv1'], ar: ['lv1'] };

// --- CACHE BANK SOAL MENETAP, BATAS 70 MB + AUTO-CLEAR LRU (v1.1.5 #3) ---
// Titah Bos 2026-12-02 17:13: cache aplikasi MAKS 70 MB, bila penuh bersih
// sendiri (yang paling lama tidak dipakai dihapus dulu), kuis tetap jalan
// karena yang terhapus bisa diunduh ulang.
// Arsitektur dua lapis (audit performa 2026-12-02 §4): lapis 1 memori
// `dbCache` tetap seperti sekarang — kuis yang sedang jalan tidak pernah
// tersentuh eviksi; lapis 2 menetap = Cache Storage untuk isi bank (kunci
// URL) + IndexedDB untuk metadata LRU {key, url, bytes, lastUsed, version}.
// Batas 70 MB TIDAK BISA ditegakkan oleh HTTP cache browser (tidak ada API
// ukur/hapus per bank) — karena itu dicatat sendiri per bank di sini.
// Total bank riil saat ini hanya ~1,08 MB (9 file), jadi LRU praktis tidak
// akan bekerja oleh pemakaian normal; ia pagar pengaman untuk pertumbuhan
// mendatang (bank baru, bank audio, dsb.) — pengujiannya disimulasikan.
const MAX_CACHE_BYTES = 70 * 1024 * 1024; // 70 MB — BATAS KERAS, ditegakkan di bankCachePut
const BANK_CACHE_NAME = 'mynahwu-banks';
const BANK_META_DB = 'mynahwu-bank-meta';
const BANK_META_STORE = 'meta';
// VERSI BANK — ATURAN: NAIKKAN nilainya SETIAP KALI isi bank soal berubah
// (file amogenzdb-*.js di repo Amogenz), supaya cache menetap tidak
// menyajikan bank basi. Nilai awal '2026-12-02' BARU karena bank lv1 baru
// saja berubah 2 Des 2026 (perbaikan "kemurnian", commit f22bbd94) — load
// pertama sesudah deploy mengambil bank yang sudah diperbaiki, bukan cache
// lama. Entri cache dari versi lain dibersihkan otomatis (bankMetaPurgeStale).
const BANK_VERSION = '2026-12-02';
// Kait uji (HANYA untuk simulasi batas di console/devtools — TIDAK dipakai
// aplikasi normal): window.MyNahwuBridge.bankCache.setLimitForTest(n)
// menurunkan batas sementara supaya auto-clear bisa diuji tanpa mengisi
// 70 MB sungguhan. Nilai 0 = kembali ke MAX_CACHE_BYTES.
let __bankCacheTestLimit = 0;
function bankCacheLimit() { return __bankCacheTestLimit > 0 ? __bankCacheTestLimit : MAX_CACHE_BYTES; }

// --- IndexedDB: metadata LRU ---
let __bankMetaDbPromise = null;
function openBankMetaDb() {
    if (typeof indexedDB === 'undefined') return Promise.reject(new Error('indexedDB tak tersedia'));
    if (__bankMetaDbPromise) return __bankMetaDbPromise;
    __bankMetaDbPromise = new Promise((resolve, reject) => {
        const req = indexedDB.open(BANK_META_DB, 1);
        req.onupgradeneeded = () => { req.result.createObjectStore(BANK_META_STORE, { keyPath: 'key' }); };
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error || new Error('indexedDB gagal dibuka'));
        req.onblocked = () => reject(new Error('indexedDB diblokir'));
    });
    __bankMetaDbPromise.catch(() => { __bankMetaDbPromise = null; });
    return __bankMetaDbPromise;
}
function idbRequest(req) {
    return new Promise((resolve, reject) => {
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error || new Error('IndexedDB gagal'));
    });
}
async function bankMetaAll() {
    const db = await openBankMetaDb();
    return idbRequest(db.transaction(BANK_META_STORE, 'readonly').objectStore(BANK_META_STORE).getAll());
}
async function bankMetaPut(rec) {
    const db = await openBankMetaDb();
    return idbRequest(db.transaction(BANK_META_STORE, 'readwrite').objectStore(BANK_META_STORE).put(rec));
}
async function bankMetaDelete(key) {
    const db = await openBankMetaDb();
    return idbRequest(db.transaction(BANK_META_STORE, 'readwrite').objectStore(BANK_META_STORE).delete(key));
}
async function bankMetaClear() {
    const db = await openBankMetaDb();
    return idbRequest(db.transaction(BANK_META_STORE, 'readwrite').objectStore(BANK_META_STORE).clear());
}
// Total byte cache bank dari metadata (sumber kebenaran ukuran aplikasi).
// Bersihkan dulu entri versi lama supaya total tidak menghitung bank basi.
async function bankCacheTotalBytes() {
    try {
        await bankMetaPurgeStale();
        const metas = await bankMetaAll();
        return metas.reduce((a, m) => a + (m.bytes || 0), 0);
    } catch (e) { return 0; }
}
function formatBytes(n) {
    if (n >= 1024 * 1024) return (n / (1024 * 1024)).toFixed(2) + ' MB';
    return (n / 1024).toFixed(2) + ' KB';
}

// --- Cache Storage: isi bank ---
async function bankCacheGet(url) {
    if (typeof caches === 'undefined') return null;
    const cache = await caches.open(BANK_CACHE_NAME);
    return cache.match(url);
}
async function bankCacheDeleteEntry(meta) {
    try {
        if (typeof caches !== 'undefined') {
            const cache = await caches.open(BANK_CACHE_NAME);
            await cache.delete(meta.url);
        }
    } catch (e) { /* lanjut: metadata tetap dihapus */ }
    try { await bankMetaDelete(meta.key); } catch (e) { /* abaikan */ }
}
// Hapus entri dari versi bank lama (sekali per sesi). Tanpa ini, naiknya
// BANK_VERSION meninggalkan bank basi yang tetap dihitung ke total.
let __bankStalePurged = false;
async function bankMetaPurgeStale() {
    if (__bankStalePurged) return;
    __bankStalePurged = true;
    try {
        const metas = await bankMetaAll();
        for (const m of metas) {
            if (m.version !== BANK_VERSION) await bankCacheDeleteEntry(m);
        }
    } catch (e) { /* cache tak tersedia: kuis tetap jalan lewat jaringan */ }
}
// Simpan bank ke cache menetap + tegakkan batas: hapus entri lastUsed
// tertua secukupnya sampai total + bytes baru <= batas. Gagal simpan
// (kuota, mode privat) TIDAK PERNAH menggagalkan kuis — pemanggil menelan
// error (lihat fetchDatabase).
async function bankCachePut(key, url, bytes, response) {
    await bankMetaPurgeStale();
    const metas = await bankMetaAll();
    let total = metas.reduce((a, m) => a + (m.bytes || 0), 0);
    const existing = metas.find((m) => m.key === key);
    if (existing) total -= (existing.bytes || 0); // timpa: jangan hitung ganda
    const limit = bankCacheLimit();
    const sorted = metas.filter((m) => m.key !== key)
        .slice().sort((a, b) => (a.lastUsed || 0) - (b.lastUsed || 0));
    for (const m of sorted) {
        if (total + bytes <= limit) break;
        await bankCacheDeleteEntry(m);
        total -= (m.bytes || 0);
    }
    if (typeof caches === 'undefined') return;
    const cache = await caches.open(BANK_CACHE_NAME);
    await cache.put(url, response);
    await bankMetaPut({ key, url, bytes, lastUsed: Date.now(), version: BANK_VERSION });
}
// Perbarui lastUsed saat bank dipakai dari cache (LRU) — fire-and-forget.
function bankMetaTouch(key) {
    bankMetaAll().then((metas) => {
        const m = metas.find((x) => x.key === key);
        if (m) bankMetaPut({ ...m, lastUsed: Date.now() }).catch(() => {});
    }).catch(() => {});
}
// Hapus SEMUA cache bank (dipakai tombol "Hapus Cache & Reset Data" lewat
// caches.delete di tempat lain, dan untuk pengujian).
async function bankCacheClearAll() {
    try {
        if (typeof caches !== 'undefined') await caches.delete(BANK_CACHE_NAME);
    } catch (e) { /* abaikan */ }
    try { await bankMetaClear(); } catch (e) { /* abaikan */ }
}

function getDbUrl(dbName, lang) {
    // 1. Gunakan raw.githubusercontent.com agar langsung ke origin GitHub
    const baseUrl = "https://raw.githubusercontent.com/amogenz/Amogenz/main/db";
    // ?v= versi STABIL (bukan Date.now()): URL yang sama bisa dipakai ulang
    // Cache Storage + HTTP cache, dan pembaruan isi bank ikut naiknya
    // BANK_VERSION (lihat aturan di atas). Date.now() membuat URL unik tiap
    // detik sehingga bank selalu diunduh ulang penuh (audit §2a).
    const cacheBuster = BANK_VERSION;
    // File terjemahan hanya dipakai bila bahasa aktif BUKAN Indonesia DAN
    // bank itu sudah diterjemahkan ke bahasa tersebut; selain itu selalu
    // file Indonesia (jangan sampai kuis mati).
    const suffix =
        (lang === 'en' && LANG_DBS.en.includes(dbName)) ? '-en' :
        (lang === 'ar' && LANG_DBS.ar.includes(dbName)) ? '-ar' : '';

    switch(dbName) {
        case 'lv1':          return `${baseUrl}/amogenzdb-lv1${suffix}.js?v=${cacheBuster}`;
        case 'lv2':          return `${baseUrl}/amogenzdb-lv2${suffix}.js?v=${cacheBuster}`;
        case 'alfiyah-fiil': return `${baseUrl}/amogenzdb-alfiyah-fiil${suffix}.js?v=${cacheBuster}`;
        case 'alfiyah-isim': return `${baseUrl}/amogenzdb-alfiyah-isim${suffix}.js?v=${cacheBuster}`;
        case 'shorof':       return `${baseUrl}/amogenzdb-shorof${suffix}.js?v=${cacheBuster}`;
        case 'bina':         return `${baseUrl}/amogenzdb-bina${suffix}.js?v=${cacheBuster}`;
        case 'tasrif':       return `${baseUrl}/amogenzdb-tasrif${suffix}.js?v=${cacheBuster}`;
        default:             return `${baseUrl}/amogenzdb-lv1${suffix}.js?v=${cacheBuster}`;
    }
}

function parseBankText(text, dbName) {
    const match = text.match(/export\s+const\s+AMOGENZ_DB_[A-Z0-9_]+\s*=\s*([\s\S]*?);?\s*$/);
    if (!match || !match[1]) {
        throw new Error(t('error.db_format', { db: dbName }));
    }
    let rawData = match[1].trim();
    return new Function(`return ${rawData}`)();
}

async function fetchDatabase(dbName, lang) {
    const url = getDbUrl(dbName, lang);

    // Dilarang menambah custom headers (Pragma/Cache-Control) agar tidak memicu kegagalan CORS Preflight
    const response = await fetch(url);

    if (!response.ok) {
        throw new Error(t('error.db_download', { db: dbName, status: response.status }));
    }

    // Clone untuk cache menetap SEBELUM body dibaca (Response hanya bisa
    // dipakai sekali). Ukuran yang dicatat = ukuran TEKS ter-decode
    // (blob.size), BUKAN Content-Length: header itu ukuran wire yang
    // terkompresi gzip/brotli (lv1: ~8 KB wire vs 65.558 B isi) dan
    // berubah-ubah menurut encoding transport — tidak cocok sebagai
    // ukuran isi yang stabil. blob.size cocok dengan ukuran bank yang
    // terukur di audit (§4a) dan arahnya konservatif (menghitung lebih
    // besar dari byte yang benar-benar tersimpan di disk).
    const cloneForCache = (typeof caches !== 'undefined') ? response.clone() : null;
    const text = await response.text();
    const data = parseBankText(text, dbName);
    if (cloneForCache) {
        const bytes = new Blob([text]).size;
        try {
            await bankCachePut(`${dbName}:${lang}`, url, bytes, cloneForCache);
        } catch (e) {
            console.warn('Bank gagal disimpan ke cache menetap (kuis tetap jalan):', e);
        }
    }
    return data;
}

// Muat satu bank untuk satu bahasa: memori -> Cache Storage -> jaringan.
// forceReload melewati MEMORI saja; cache menetap tetap dipakai (0 byte
// jaringan) — isi bank yang berubah ditangani BANK_VERSION, bukan force.
async function loadBank(dbName, lang, forceReload = false) {
    const cacheKey = `${dbName}:${lang}`;
    if (!forceReload && dbCache[cacheKey]) {
        return dbCache[cacheKey];
    }

    try {
        const cached = await bankCacheGet(getDbUrl(dbName, lang));
        if (cached) {
            try {
                const data = parseBankText(await cached.text(), dbName);
                dbCache[cacheKey] = data;
                bankMetaTouch(cacheKey);
                return data;
            } catch (parseErr) {
                // Entri cache rusak: buang lalu jatuh ke jaringan.
                console.warn(`Cache bank ${cacheKey} rusak, unduh ulang:`, parseErr);
                const metas = await bankMetaAll().catch(() => []);
                const m = metas.find((x) => x.key === cacheKey);
                if (m) await bankCacheDeleteEntry(m);
            }
        }
    } catch (e) { /* cache tak tersedia/rusak -> jaringan */ }

    const data = await fetchDatabase(dbName, lang);
    dbCache[cacheKey] = data;
    return data;
}

async function loadDatabaseAsync(dbName, forceReload = false) {
    const lang = getLang();

    try {
        return await loadBank(dbName, lang, forceReload);
    } catch (err) {
        // Fallback: file terjemahan (-en/-ar) belum ada / gagal dimuat ->
        // pakai bank Indonesia supaya kuis tetap jalan (UI tetap bahasa
        // aktif, soal Indonesia). Jalur fallback juga lewat cache menetap.
        if (lang !== 'id') {
            console.warn(`Bank soal ${dbName} (-${lang}) gagal dimuat, fallback ke Indonesia:`, err);
            const dataId = await loadBank(dbName, 'id', forceReload);
            return dataId;
        }
        throw err;
    }
}

// Variabel penyimpan teks laporan yang disiapkan
let generatedReportText = "";

// 1. FUNGSI UNTUK MEMBUKA MODAL PRATINJAU LAPORAN
function openReportModal() {
    if (!quizData || !quizData.analysis || !quizData.analysis[wordIndex]) {
        showToast(t('toast.no_active_question'));
        return;
    }
    // === TAMBAHKAN BARIS INI ===
    trackUmami('lapor_soal_diklik', { id_kalimat: quizData.id || 'unknown' });


    const curWord = quizData.analysis[wordIndex];
    const totalWords = quizData.analysis.length;
    const curStep = curWord.steps ? curWord.steps[stepIndex.toString()] : null;
    const totalSteps = curWord.steps ? Object.keys(curWord.steps).length : 1;

    // Susun format laporan detail
    generatedReportText = `${t('report.header')}
----------------------------------
${t('report.level', { v: getLevelLabel(currentDatabase) })}
${t('report.id', { v: quizData.id || '-' })}
${t('report.sentence', { v: quizData.sentence || '-' })}
${t('report.word', { v: curWord.word || '-', n: wordIndex + 1, total: totalWords })}
${t('report.step', { n: stepIndex, total: totalSteps })}
${t('report.question', { v: curStep ? curStep.question : '-' })}
----------------------------------
${t('report.footer')}`;

    // Tampilkan teks ke dalam modal
    const previewElem = document.getElementById('report-preview-text');
    if (previewElem) previewElem.innerText = generatedReportText;

    // Tampilkan modal
    const modalReport = document.getElementById('modal-report');
    if (modalReport) {
        modalReport.style.display = 'flex';
    }
}

// 2. FUNGSI UNTUK MENUTUP MODAL LAPORAN
function closeReportModal() {
    const modalReport = document.getElementById('modal-report');
    if (modalReport) {
        modalReport.style.display = 'none';
    }
}

// 3. FUNGSI UNTUK MENYALIN TEKS DAN REDIRECT KE IG DM
function executeSendReport() {
    if (!generatedReportText) return;

    // Salin otomatis ke Clipboard HP User
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(generatedReportText).then(() => {
            showToast(t('toast.report_copied'));
        }).catch(() => fallbackCopyText(generatedReportText));
    } else {
        fallbackCopyText(generatedReportText);
    }

    closeReportModal();

    // Direct ke DM Instagram @nahwuos
    setTimeout(() => {
        window.open('https://ig.me/m/nahwuos', '_blank');
    }, 600);
}

function fallbackCopyText(text) {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand("copy");
    document.body.removeChild(textarea);
    showToast(t('toast.report_copied'));
}

// -------------------
function getSeenSentences() { 
    const key = `mynahwu_seen_indices_${currentDatabase}`;
    const seen = localStorage.getItem(key); 
    return seen ? JSON.parse(seen) : []; 
}

function markSentenceSeen(id) { 
    if (id && id !== "ai_generated") { 
        const key = `mynahwu_seen_indices_${currentDatabase}`;
        const seen = getSeenSentences(); 
        if (!seen.includes(id)) { 
            seen.push(id); 
            localStorage.setItem(key, JSON.stringify(seen)); 
        } 
    } 
}

function playSound(isCorrect) { 
    if (!els.soundToggle || !els.soundToggle.checked) return; 
    if (isCorrect) { 
        const a = getSndCorrect();
        a.currentTime = 0; 
        a.play().catch(() => {}); 
    } else { 
        mainkanSuaraSalah(); 
    } 
}

function updateScoreUI() {
    if (els.scoreCorrect) els.scoreCorrect.innerText = quizScore.correct;
    if (els.scoreWrong) els.scoreWrong.innerText = quizScore.wrong;
}

// =====================================
// SYSTEM DOODLE / EVENT SKIN TEMPLATES
// ====================================

// Event dipaksa MATI (perbaikan performa v1.1.5 #8): "hsn2026" (Hari Santri
// Nasional, 15–22 Okt 2026) sudah lewat, tapi selama FORCE_EVENT diset,
// Russo One + skin event dimuat tiap startup tanpa cek tanggal. Matikan
// pemicunya saja — semua template EVENT_TEMPLATES tetap ada, dan
// getActiveEvent() tetap mengaktifkan event lain BILA tanggalnya tiba.
// DAMPAK TAMPILAN: skin Hari Santri (aksen hijau emerald, font Russo One,
// badge event, marquee HSN) TIDAK tampil lagi; tampilan kembali default.
const FORCE_EVENT = null;

const EVENT_TEMPLATES = {
    "mqsd": {
        id: "mqsd",
        name: "Reuni 3 & Anniversary 7 Wahda Maqoshidana",
        dateRange: { start: "08-01 00:00:00", end: "08-13 23:59:59" },
        theme: {
            accentColor: "#00A859", // Hijau Emerald Utama Maqoshidana
            glowColor: "rgba(0, 168, 89, 0.25)",
            accentGradient: "linear-gradient(90deg, #111827, #00A859, #059669)", // Gradasi Hitam ke Hijau Emerald
            bgGradient: "linear-gradient(135deg, #F9FAFB 0%, #E5E7EB 50%, #D1D5DB 100%)", // Latar Light Neutral Bersih
            
            fontFamily: "'Russo One', sans-serif",
            fontUrl: "https://fonts.googleapis.com/css2?family=Russo+One&display=swap",
            
            watermarkIcon: "ph-fill ph-users-three"
        },
        brandText: 'My Nahwu <svg class="brand-svg-icon" viewBox="0 0 24 24" width="18" height="18" fill="currentColor" style="display:inline-block; vertical-align:-2px; margin-left:4px; color:#00A859;"><path d="M12 3L1 9L12 15L21 10.09V17H23V9M5 13.18V17.18C5 19.5 8.13 21 12 21C15.87 21 19 19.5 19 17.18V13.18L12 17L5 13.18Z"/></svg>',

    },
    "hsn2026": {
        id: "hsn2026",
        name: "Hari Santri Nasional 2026",
        dateRange: { start: "10-15 00:00:00", end: "10-22 23:59:59" },
        theme: {
            accentColor: "#00A859", // Hijau Emerald — warna khas santri & NU
            glowColor: "rgba(0, 168, 89, 0.25)",
            accentGradient: "linear-gradient(90deg, #111827, #00A859, #F5B301)", // Hitam → Emerald → Emas (bintang logo HSN 2026)
            bgGradient: "linear-gradient(135deg, #F9FAFB 0%, #E5E7EB 50%, #D1D5DB 100%)", // Latar Light Neutral Bersih

            fontFamily: "'Russo One', sans-serif",
            fontUrl: "https://fonts.googleapis.com/css2?family=Russo+One&display=swap",

            watermarkIcon: "ph-fill ph-book-open" // Kitab kuning — ikon santri
        },
        brandText: 'My Nahwu <svg class="brand-svg-icon" viewBox="0 0 24 24" width="18" height="18" fill="currentColor" style="display:inline-block; vertical-align:-2px; margin-left:4px; color:#00A859;"><path d="M12 3L1 9L12 15L21 10.09V17H23V9M5 13.18V17.18C5 19.5 8.13 21 12 21C15.87 21 19 19.5 19 17.18V13.18L12 17L5 13.18Z"/></svg>',

    },
    "17_agustus": {
        id: "17_agustus",
        name: "HUT Kemerdekaan RI",
        // Format Waktu: Bulan-Tanggal Jam:Menit:Detik (MM-DD HH:mm:ss)
        dateRange: { start: "08-14 00:00:00", end: "08-19 23:59:39" },
        theme: {
            accentColor: "#FF3B30",
            glowColor: "rgba(255, 59, 48, 0.35)",
            accentGradient: "linear-gradient(90deg, #FF3B30, #FFFFFF, #FF3B30)",
            bgGradient: "linear-gradient(135deg, #ffffff 0%, #ffe5e5 100%)",
            fontFamily: "'Russo One', sans-serif",
            fontUrl: "https://fonts.googleapis.com/css2?family=Russo+One&display=swap",
            watermarkIcon: "ph-fill ph-flag-banner"
        },
        brandText: "My Nahwu 🇮🇩",
    },
    "maulid_rasul": {
        id: "maulid_rasul",
        name: "Maulid Nabi Muhammad SAW",
        dateRange: { start: "08-21 00:00:00", end: "09-21 23:59:59" },
        theme: {
            accentColor: "#006B3F", // Hijau Kubah Nabawi
            glowColor: "rgba(0, 107, 63, 0.45)",
            accentGradient: "linear-gradient(90deg, #006B3F, #111111, #D4AF37, #006B3F)",
            bgGradient: "linear-gradient(135deg, #e6f4ea 0%, #fef3c7 50%, #e5e7eb 100%)",
            
            // FONT BARU: EL MESSIRI (Lekukan Kaligrafi Modern & Sangat Rapi)
            fontFamily: "'Montserrat', sans-serif",
            fontUrl: "https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,100..900;1,100..900&family=Noto+Kufi+Arabic:wght@100..900&display=swap",
            
            watermarkIcon: "ph-fill ph-moon-stars"
        },
        brandText: 'My Nahwu <svg class="brand-svg-icon" viewBox="0 0 24 24" width="18" height="18" fill="currentColor" style="display:inline-block; vertical-align:-2px; margin-left:4px; color:#006B3F;"><path d="M12 2C11.5 3 10 4.5 10 7C7 8.5 5 11.5 5 15V21H19V15C19 11.5 17 8.5 14 7C14 4.5 12.5 3 12 2ZM12 4.2C12.3 4.8 12.8 5.6 13.2 6.2C12.8 6.1 12.4 6 10.8 6.2C11.2 5.6 11.7 4.8 12 4.2ZM7 16C7 13.2 9.2 11 12 11C14.8 11 17 13.2 17 16V19H7V16Z"/></svg>',
    },
    "naruto": {
        id: "naruto",
        name: "Edisi Jalan Ninja Nahwu (Naruto Theme)",
        dateRange: { start: "10-01 00:00:00", end: "10-31 23:59:59" },
        theme: {
            accentColor: "#FF6B00", // Oranye Khas Baju Naruto / Hokage
            glowColor: "rgba(255, 107, 0, 0.45)",
            accentGradient: "linear-gradient(90deg, #FF6B00, #FF0000, #00A3FF)", // Oranye Kyuubi ke Biru Rasengan
            bgGradient: "linear-gradient(135deg, #FFF8F0 0%, #FFF0E0 50%, #F5E8D8 100%)",
            
            // FONT KHUSUS STYLE NINJA / JAPANESE BRUSH (NJOKO / PERMANENT MARKER)
            fontFamily: "'Permanent Marker', 'Plus Jakarta Sans', cursive",
            fontUrl: "https://fonts.googleapis.com/css2?family=Permanent+Marker&display=swap",
            
            watermarkIcon: "ph-fill ph-fire"
        },
        // LOGO BRAND: "My Nahwu" + SVG Khas Lambang Uzumaki / Spiral Chakra
        brandText: 'My Nahwu <svg class="brand-svg-icon" viewBox="0 0 24 24" width="18" height="18" fill="currentColor" style="display:inline-block; vertical-align:-2px; margin-left:4px; color:#FF6B00;"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm0-14c-3.31 0-6 2.69-6 6 0 2.97 2.16 5.43 5 5.91V14c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2h2c0-2.21-1.79-4-4-4z"/></svg>',
    },

};

function getActiveEvent() {
    if (FORCE_EVENT && EVENT_TEMPLATES[FORCE_EVENT]) {
        return EVENT_TEMPLATES[FORCE_EVENT];
    }

    const now = new Date();
    // Padding otomatis agar selalu 2 digit
    const MM = String(now.getMonth() + 1).padStart(2, '0');
    const DD = String(now.getDate()).padStart(2, '0');
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    const ss = String(now.getSeconds()).padStart(2, '0');

    // Format waktu user saat ini: "MM-DD HH:mm:ss"
    const currentTimeStr = `${MM}-${DD} ${hh}:${mm}:${ss}`;

    for (const key in EVENT_TEMPLATES) {
        const ev = EVENT_TEMPLATES[key];
        const { start, end } = ev.dateRange;

        // Cek jika event melewati pergantian tahun (contoh: 31 Des sampai 2 Jan)
        if (start > end) {
            if (currentTimeStr >= start || currentTimeStr <= end) return ev;
        } else {
            // Cek di rentang normal
            if (currentTimeStr >= start && currentTimeStr <= end) return ev;
        }
    }
    return null;
}

// String event (badge, subtitle, marquee, badge rapor) tinggal di lang/*.js.
function getEventMarquee(evId) {
    const out = [];
    for (let i = 0; i < 8; i++) {
        const key = `event.${evId}.marquee.${i}`;
        const s = t(key);
        if (s === key) break; // kunci tidak ada = marquee habis
        out.push(s);
    }
    return out;
}

function applyEventSkin() {
    const activeEvent = getActiveEvent();
    
    if (!activeEvent) {
        document.body.removeAttribute('data-event');
        document.documentElement.style.removeProperty('--event-font-family');
        
        // Hapus elemen yang diinjeksi jika event berakhir
        const navBadge = document.getElementById('nav-event-badge');
        if(navBadge) navBadge.style.display = 'none';
        
        return;
    }

    // 1. Load Google Font Khusus Event secara Dinamis (Anti Lag)
    if (activeEvent.theme.fontUrl && !document.getElementById(`font-event-${activeEvent.id}`)) {
        const link = document.createElement('link');
        link.id = `font-event-${activeEvent.id}`;
        link.rel = 'stylesheet';
        link.href = activeEvent.theme.fontUrl;
        document.head.appendChild(link);
    }

    // 2. Set Atribut Body & Variabel CSS Utama
    document.body.setAttribute('data-event', activeEvent.id);
    document.documentElement.style.setProperty('--event-accent-color', activeEvent.theme.accentColor);
    document.documentElement.style.setProperty('--event-glow-color', activeEvent.theme.glowColor);
    document.documentElement.style.setProperty('--event-accent-gradient', activeEvent.theme.accentGradient);
    
    if (activeEvent.theme.fontFamily) {
        document.documentElement.style.setProperty('--event-font-family', activeEvent.theme.fontFamily);
    }

    // Paksa Ubah Aksen Utama Aplikasi saat Event
    document.documentElement.style.setProperty('--ios-blue', activeEvent.theme.accentColor);

    // 3. Ubah Teks Judul Branding "My Nahwu"
    const titleElements = document.querySelectorAll('.pill-title, .splash-brand, .rc-brand h3');
    if (activeEvent.brandText) {
        titleElements.forEach(el => el.innerHTML = activeEvent.brandText);
    }

    // 4. Ubah Latar Belakang jika masih default
    const savedBg = localStorage.getItem('mynahwu_custom_bg') || 'default';
    if (savedBg === 'default' || !savedBg) {
        const bgLayer = document.getElementById('app-bg-layer');
        if (bgLayer && activeEvent.theme.bgGradient) {
            bgLayer.style.backgroundImage = 'none';
            bgLayer.style.background = activeEvent.theme.bgGradient;
        }
    }

    // 5. Tampilkan Badge Event di Navbar
    const navBadge = document.getElementById('nav-event-badge');
    if (navBadge) {
        navBadge.innerText = t('event.' + activeEvent.id + '.badge');
        navBadge.style.backgroundColor = activeEvent.theme.accentColor;
        navBadge.style.display = 'inline-flex';
    }

    // 6. Update Subtitle Sapaan di Home Header
    const heroSubtitleEl = document.querySelector('.ios-hero-header p');
    if (heroSubtitleEl) {
        heroSubtitleEl.innerHTML = t('event.' + activeEvent.id + '.hero_subtitle');
    }

    // 7. Masukkan Pesan Event ke Running Text Marquee (teks dari lang/*.js)
    const marqueeList = getEventMarquee(activeEvent.id);

    // Masukkan semua lafadz ke paling depan DAWUH_PLAYLIST
    marqueeList.slice().reverse().forEach(msg => {
        if (!DAWUH_PLAYLIST.includes(msg)) {
            DAWUH_PLAYLIST.unshift(msg);
        }
    });

    // Jalankan marquee dari lafadz pertama
    if (typeof updateMarquee === 'function') {
        updateMarquee(DAWUH_PLAYLIST[0]);
    }

    // 8. Update Badge & Watermark Rapor PNG
    const rcBadge = document.querySelector('.rc-badge-pill');
    if (rcBadge) {
        rcBadge.innerText = t('event.' + activeEvent.id + '.report_badge');
        rcBadge.style.backgroundColor = activeEvent.theme.accentColor;
    }

    const rcWatermark = document.getElementById('rc-watermark-icon');
    if (rcWatermark && activeEvent.theme.watermarkIcon) {
        rcWatermark.className = activeEvent.theme.watermarkIcon;
    }
}

// --- 10. PERSONALIZATION HANDLERS ---
function loadPersonalization() {
    // 1. Nama Panggilan
    const savedName = localStorage.getItem('mynahwu_user_name') || '';
    if (els.userNameInput) els.userNameInput.value = savedName;
    updateGreetingUI(savedName);

    // 2. Foto Profil (PP)
    const savedPP = localStorage.getItem('mynahwu_user_pp') || DEFAULT_AVATAR;
    applyUserPP(savedPP, false);

    // 3. Warna Aksen
    const savedColor = localStorage.getItem('mynahwu_accent_color') || '#007AFF';
    applyAccentColor(savedColor, false);

    // 4. Wallpaper Latar Belakang
    const savedBg = localStorage.getItem('mynahwu_custom_bg') || 'default';
    applyBackground(savedBg, false);

    // 5. Slider Opacity Overlay
    const savedOpacity = localStorage.getItem('mynahwu_bg_opacity') || '15';
    if (els.sliderBgOpacity) {
        els.sliderBgOpacity.value = savedOpacity;
        applyBgOpacity(savedOpacity, false);
    }

    // 6. Slider Blur Kartu
    const savedBlur = localStorage.getItem('mynahwu_card_blur') || '6';
    if (els.sliderCardBlur) {
        els.sliderCardBlur.value = savedBlur;
        applyCardBlur(savedBlur, false);
    }

    // 7. Update Pangkat, Medali, & Memori UI
    updateRankUI();
    updateMedalsUI();
    // INJEKSI SKIN EVENT AUTOMATIC
    applyEventSkin();
}

function updateGreetingUI(name) {
    const cleanName = name.trim();
    if (els.greetingTitle) {
        els.greetingTitle.innerText = cleanName ? t('hero.greeting_name', { name: cleanName }) : t('hero.greeting');
    }
    if (els.greetingNameBold) {
        els.greetingNameBold.innerText = cleanName || t('user.default_greeting_name');
    }
    if (els.quizUserName) {
        els.quizUserName.innerText = cleanName || t('user.default_name');
    }
}

function applyUserPP(ppSrc, triggerToast = true) {
    if (els.heroAvatar) els.heroAvatar.src = ppSrc;
    if (els.quizUserAvatar) els.quizUserAvatar.src = ppSrc;
    if (els.rcUserPP) els.rcUserPP.src = ppSrc;

    localStorage.setItem('mynahwu_user_pp', ppSrc);
    
    if (triggerToast) {
        showToast(t('toast.pp_updated'));
        unlockMedal('monumen_nasional'); // Trigger Medal 14: Monumen Nasional
    }
}

function applyAccentColor(hex, triggerToast = true) {
    document.documentElement.style.setProperty('--ios-blue', hex);
    localStorage.setItem('mynahwu_accent_color', hex);
    
    document.querySelectorAll('.color-dot').forEach(btn => {
        if (btn.getAttribute('data-color') === hex) btn.classList.add('active');
        else btn.classList.remove('active');
    });

    if (triggerToast) {
        showToast(t('toast.accent_updated'));
        unlockMedal('pesona_raja_ampat'); // Trigger Medal 15: Pesona Raja Ampat
    }
}

function applyBackground(bgValue, triggerToast = true) {
    const bgLayer = document.getElementById('app-bg-layer');
    if (!bgLayer) return;

    if (bgValue === 'default' || !bgValue) {
        bgLayer.style.backgroundImage = 'none';
        bgLayer.style.background = '#F2F2F7';
        localStorage.setItem('mynahwu_custom_bg', 'default');
        if (triggerToast) showToast(t('toast.bg_default'));

    } else if (bgValue.startsWith('linear-gradient')) {
        bgLayer.style.backgroundImage = 'none';
        bgLayer.style.background = bgValue;
        localStorage.setItem('mynahwu_custom_bg', bgValue);
        if (triggerToast) {
            showToast(t('toast.bg_gradient'));
            unlockMedal('pesona_raja_ampat'); // Trigger Medal 15
        }

    } else {
        bgLayer.style.background = 'none';
        bgLayer.style.backgroundImage = `url("${bgValue}")`;
        localStorage.setItem('mynahwu_custom_bg', bgValue);
        if (triggerToast) {
            showToast(t('toast.wallpaper_set'));
            unlockMedal('pesona_raja_ampat'); // Trigger Medal 15
        }
    }

    document.querySelectorAll('.preset-dot').forEach(btn => {
        if (btn.getAttribute('data-bg') === bgValue) btn.classList.add('active');
        else btn.classList.remove('active');
    });
}

function applyBgOpacity(val, triggerToast = true) {
    const opacityDecimal = (parseInt(val) / 100).toFixed(2);
    document.documentElement.style.setProperty('--app-overlay-opacity', opacityDecimal);
    localStorage.setItem('mynahwu_bg_opacity', val);
    if (els.valBgOpacity) els.valBgOpacity.innerText = `${val}%`;
    if (triggerToast) showToast(t('toast.bg_darkness', { v: val }));
}

function applyCardBlur(val, triggerToast = true) {
    document.documentElement.style.setProperty('--card-blur', `${val}px`);
    localStorage.setItem('mynahwu_card_blur', val);
    if (els.valCardBlur) els.valCardBlur.innerText = `${val}px`;
    if (triggerToast) showToast(t('toast.card_blur', { v: val }));
}

// --- 11. MODAL MANAGEMENT ---
function resetModalState() {
    if (els.fbBtnCancel) els.fbBtnCancel.style.display = 'none';
    if (els.fbBtn) {
        els.fbBtn.innerText = t('modal.continue');
        els.fbBtn.classList.remove('danger');
    }
}

function closeModal(callback) {
    els.mCard.style.transform = 'scale(0.92)';
    setTimeout(() => {
        els.modal.style.display = 'none';
        resetModalState();
        if (callback) callback();
    }, 150);
}

function showConfirmModal(title, msg, onConfirm) {
    resetModalState();
    els.mTitle.innerText = title;
    els.mTitle.style.color = "#000000";
    els.mIcon.innerHTML = '<i class="ph-fill ph-warning" style="color: var(--ios-orange); font-size: 2.1rem;"></i>';
    els.mMsg.innerText = msg;
    
    if (els.fbBtnCancel) els.fbBtnCancel.style.display = 'block';
    if (els.fbBtn) {
        els.fbBtn.innerText = t('modal.agree');
        els.fbBtn.classList.add('danger');
    }

    els.modal.style.display = 'flex';
    setTimeout(() => els.mCard.style.transform = 'scale(1)', 10);

    if (els.fbBtnCancel) {
        els.fbBtnCancel.onclick = () => closeModal();
    }

    els.fbBtn.onclick = () => closeModal(onConfirm);
}
// --- FUNGSI MANAJEMEN AUTO-SAVE SESI KUIS ---
function saveActiveSession() {
    if (!quizData || !quizData.analysis) return;
    const sessionPayload = {
        currentDatabase,
        quizData,
        wordIndex,
        stepIndex,
        quizScore,
        comboStreak,
        sessionHasError,
        failedStepsHistory: Array.from(failedStepsHistory)
    };
    localStorage.setItem('mynahwu_saved_session', JSON.stringify(sessionPayload));
}

function clearActiveSession() {
    localStorage.removeItem('mynahwu_saved_session');
    checkSavedSessionUI();
}

function checkSavedSessionUI() {
    const rawSaved = localStorage.getItem('mynahwu_saved_session');
    const cardResume = document.getElementById('resume-session-card');
    if (!cardResume) return;

    if (rawSaved) {
        try {
            const data = JSON.parse(rawSaved);
            const levelName = getLevelLabel(data.currentDatabase);
            
            const rscTitle = document.getElementById('rsc-title');
            const rscSubtitle = document.getElementById('rsc-subtitle');
            
            if (rscTitle) rscTitle.innerText = levelName;
            if (rscSubtitle) rscSubtitle.innerText = t('resume.stopped_at_step', { n: data.stepIndex });
            
            cardResume.style.display = 'flex';
        } catch(e) {
            cardResume.style.display = 'none';
        }
    } else {
        cardResume.style.display = 'none';
    }
}

function resumeSavedSession() {
    const rawSaved = localStorage.getItem('mynahwu_saved_session');
    if (!rawSaved) return;

    try {
        const data = JSON.parse(rawSaved);
        currentDatabase = data.currentDatabase;
        quizData = data.quizData;
        wordIndex = data.wordIndex;
        stepIndex = data.stepIndex;
        quizScore = data.quizScore;
        comboStreak = data.comboStreak || 0;
        sessionHasError = data.sessionHasError || false;
        failedStepsHistory = new Set(data.failedStepsHistory || []);

        // Sinkronkan UI grid kitab aktif
        document.querySelectorAll('.ios-grid-item').forEach(b => {
            if (b.getAttribute('data-db') === currentDatabase) b.classList.add('active');
            else b.classList.remove('active');
        });

        updateScoreUI();
        els.viewStart.style.display = 'none';
        els.viewQuiz.style.display = 'flex';
        renderQuestion();
        showToast(t('toast.session_resumed'));
    } catch(e) {
        showToast(t('toast.session_load_failed'));
        clearActiveSession();
    }
}

// --- 12. LOGIKA QUIZ SAFE & ANTI-UNDEFINED ---
async function startLearningCycle() {
    els.viewStart.style.display = 'none';
    els.viewQuiz.style.display = 'none';
    els.viewLoading.style.display = 'flex';

    await new Promise(resolve => setTimeout(resolve, 300));

    try {
        const DATABASE = await loadDatabaseAsync(currentDatabase);
        if (!Array.isArray(DATABASE) || DATABASE.length === 0) {
            throw new Error(t('error.db_empty'));
        }

        const seenIds = getSeenSentences();
        let availableQuizzes = DATABASE.filter(q => q && q.id_kalimat && !seenIds.includes(q.id_kalimat));
        
        if (availableQuizzes.length === 0) {
            availableQuizzes = DATABASE;
        }

        const selectedQuiz = availableQuizzes[Math.floor(Math.random() * availableQuizzes.length)];

        if (!selectedQuiz || !selectedQuiz.analysis || !Array.isArray(selectedQuiz.analysis) || selectedQuiz.analysis.length === 0) {
            throw new Error(t('error.quiz_structure'));
        }

        quizData = {
            id: selectedQuiz.id_kalimat,
            sentence: selectedQuiz.teks_kalimat || t('quiz.fallback_sentence'),
            analysis: selectedQuiz.analysis
        };

        markSentenceSeen(quizData.id);
        setRandomMarquee();

        wordIndex = 0; 
        stepIndex = 1;
        quizScore = { correct: 0, wrong: 0, total: 0 };
        failedStepsHistory.clear();
        comboStreak = 0;
        sessionHasError = false;

        updateScoreUI();
        
        els.viewLoading.style.display = 'none';
        els.viewQuiz.style.display = 'flex';
        
        renderQuestion();

    } catch (error) {
        console.error("Error loading quiz data:", error);
        alert(t('alert.db_failed'));
        els.viewLoading.style.display = 'none';
        els.viewStart.style.display = 'flex';
    }
}

function renderQuestion() {
    if (!quizData || !Array.isArray(quizData.analysis) || !quizData.analysis[wordIndex]) {
        startLearningCycle();
        return;
    }

    const curWord = quizData.analysis[wordIndex];
    if (!curWord || !curWord.steps) {
        startLearningCycle();
        return;
    }

    const stepKey = stepIndex.toString();
    const curStep = curWord.steps[stepKey];
    const totalSteps = Object.keys(curWord.steps).length;

    if (!curStep) {
        if (stepIndex > totalSteps) {
            showRewardPhase();
        } else {
            stepIndex = 1;
            renderQuestion();
        }
        return;
    }

    if (els.badgeLevel) els.badgeLevel.innerText = getLevelLabel(currentDatabase);
    els.badge.innerText = t('quiz.step_label', { n: stepIndex, total: totalSteps });

    const currentStepSignature = `${wordIndex}_${stepIndex}`;
    if (els.historyWarning) {
        if (failedStepsHistory.has(currentStepSignature)) {
            els.historyWarning.style.display = 'flex';
        } else {
            els.historyWarning.style.display = 'none';
        }
    }

    els.ctxSent.innerText = quizData.sentence || "-";
    els.ctxWord.innerText = curWord.word || "-";
    els.qText.innerHTML = curStep.question || t('quiz.choose_answer');
    els.options.innerHTML = '';
    
    const optionsList = Array.isArray(curStep.options) ? curStep.options : [];
    const shuffled = [...optionsList].sort(() => Math.random() - 0.5);
    
    shuffled.forEach(opt => {
        const btn = document.createElement('div');
        btn.className = 'btn-option';
        btn.innerHTML = `<span>${opt || ""}</span> <i class="ph-bold ph-caret-right" style="color: var(--ios-gray);"></i>`;
        btn.onclick = () => handleAnswer(opt, curStep);
        els.options.appendChild(btn);
    });
}

function handleAnswer(ans, data) {
    if (!data) return;

    resetModalState();

    const cleanUser = (ans || "").trim().toLowerCase();
    const cleanCorrect = (data.correct || "").trim().toLowerCase();
    const isCorrect = cleanUser === cleanCorrect;

    playSound(isCorrect);

    quizScore.total++;
    const currentStepSignature = `${wordIndex}_${stepIndex}`;

    if (isCorrect) {
        quizScore.correct++;
        comboStreak++;
        
        // Trigger Medal 1: Prasasti Yupa (Jawaban Pertama)
        unlockMedal('prasasti_yupa');

        // Trigger Medal 2: Sumpah Palapa (Combo Streak 10)
        if (comboStreak >= 10) {
            unlockMedal('sumpah_palapa');
        }

        // Trigger Medal 4: Laskar Diponegoro (Recovery)
        if (failedStepsHistory.has(currentStepSignature)) {
            unlockMedal('laskar_diponegoro');
        }
         // Masukkan comboStreak ke parameter kedua
        addAccumulatedCorrect(1, comboStreak);
        addAccumulatedCorrect(1);
    } else {
        quizScore.wrong++;
        comboStreak = 0; // Reset Combo
        sessionHasError = true; // Tandai sesi ada kesalahan
        failedStepsHistory.add(currentStepSignature);
    }
    updateScoreUI();

    const currentWordData = quizData ? quizData.analysis[wordIndex] : null;
    const totalSteps = currentWordData && currentWordData.steps ? Object.keys(currentWordData.steps).length : 1;

    if (isCorrect) {
        els.mTitle.innerText = t('modal.correct_title'); 
        els.mTitle.style.color = "#000000"; 
        els.mIcon.innerHTML = '<i class="ph-fill ph-check-circle" style="color: var(--ios-green); font-size: 2rem;"></i>';
        els.mMsg.innerText = data.explanation || t('quiz.correct_fallback'); 
        els.modal.style.display = 'flex';
        setTimeout(() => els.mCard.style.transform = 'scale(1)', 10);
        
        els.fbBtn.onclick = () => {
            closeModal(() => {
                if (stepIndex < totalSteps) {
                    stepIndex++; 
                    renderQuestion();
                } else {
                    showRewardPhase(); 
                }
            });
        };

    } else {
        els.mTitle.innerText = t('modal.wrong_title'); 
        els.mTitle.style.color = "#000000"; 
        els.mIcon.innerHTML = '<i class="ph-fill ph-x-circle" style="color: var(--ios-red); font-size: 2rem;"></i>';
        els.mMsg.innerHTML = t('modal.wrong_body', { answer: data.correct || '-', explanation: data.explanation || '' });
        els.modal.style.display = 'flex';
        setTimeout(() => els.mCard.style.transform = 'scale(1)', 10);
        els.fbBtn.onclick = () => { 
            closeModal();
        };
    }
}

// SHOW RAPOR RESULT CARD & TRIGGER LEVEL MEDALS
function showRewardPhase() {
    clearActiveSession(); // Hapus simpanan sesi karena kuis sudah tuntas
    const userName = localStorage.getItem('mynahwu_user_name') || t('user.default_name');
    const userPP = localStorage.getItem('mynahwu_user_pp') || DEFAULT_AVATAR;

    if (els.rcUserName) els.rcUserName.innerText = userName;
    if (els.rcUserPP) els.rcUserPP.src = userPP;
    if (els.rcLevelVal) els.rcLevelVal.innerText = getLevelLabel(currentDatabase);
    if (els.rcCorrectVal) els.rcCorrectVal.innerText = quizScore.correct;
    if (els.rcWrongVal) els.rcWrongVal.innerText = quizScore.wrong;

    const totalAns = quizScore.correct + quizScore.wrong;
    const accPercent = totalAns > 0 ? Math.round((quizScore.correct / totalAns) * 100) : 100;
    if (els.rcAccuracyVal) els.rcAccuracyVal.innerText = `${accPercent}%`;

    const now = new Date();
    const dateStr = now.toLocaleDateString(getLocale(), { day: 'numeric', month: 'long', year: 'numeric' });
    if (els.rcDate) els.rcDate.innerText = dateStr;

    // Trigger Medal 3: Benteng Somba Opu (Perfect Run 100% Akurasi)
    if (!sessionHasError && quizScore.correct > 0) {
        unlockMedal('benteng_somba_opu');
    }

    // Trigger Medali Kategori Penguasaan Kitab (Level Progress)
    if (currentDatabase === 'lv1') unlockMedal('candi_borobudur');
    else if (currentDatabase === 'lv2') unlockMedal('jembatan_ampera');
    else if (currentDatabase === 'alfiyah-isim') unlockMedal('puncak_rinjani');
    else if (currentDatabase === 'alfiyah-fiil') unlockMedal('laksamana_malahayati');
    else if (currentDatabase === 'shorof') unlockMedal('sultan_hasanuddin');

    updateRankUI();
    updateMedalsUI();

    if (els.modalResult) els.modalResult.style.display = 'flex';
}

// EXPORT RESULT CARD TO PNG (ULTRA HD / WA HD READY)
function exportResultPNG() {
    // === TAMBAHKAN BARIS INI ===
    trackUmami('unduh_rapor_png', { kitab: currentDatabase });
    
    const cardElement = document.getElementById('result-card-render');
    if (!cardElement || typeof html2canvas === 'undefined') {
        alert(t('alert.png_not_ready'));
        return;
    }

    showToast(t('toast.rendering_png'));

    // Patok target lebar ke 2500px agar memicu indikator HD di WhatsApp
    const targetWidth = 2500; 
    const currentWidth = cardElement.offsetWidth || 360;
    
    // Minimal skala dipatok ke 4x - 5x dari ukuran elemen di HP
    const dynamicScale = Math.max(4, targetWidth / currentWidth);

    html2canvas(cardElement, {
        scale: dynamicScale, // Menghasilkan resolusi raksasa (2500px+)
        backgroundColor: "#FFFFFF",
        useCORS: true,
        logging: false,
        imageTimeout: 0
    }).then(canvas => {
        const link = document.createElement('a');
        link.download = `Rapor-MyNahwu-UHD-${Date.now()}.png`;
        link.href = canvas.toDataURL('image/png', 1.0);
        link.click();
        showToast(t('toast.png_downloaded'));
        
        // Trigger Medal 16: Garuda Pancasila (Bagikan/Download PNG)
        unlockMedal('garuda_pancasila');
    }).catch(err => {
        console.error("Gagal export PNG:", err);
        showToast(t('toast.png_failed'));
    });
}

// --- 13. PAGE NAVIGATION & SWITCHING ---

// --- LOGIKA TAB SYARAH (READ-ONLY CACHE FIREBASE) ---
function escapeHTML(str) {
    if (!str) return '';
    return String(str).replace(/[&<>'"]/g, 
        tag => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[tag] || tag)
    );
}

// 1. PARSER TEKS SYARAH (SAFE PARSER)
function parseSyarahContent(rawText) {
    if (!rawText) return `<div class="sd-paragraph-card">${t('syarah.no_detail')}</div>`;
    
    // Clean & Escape HTML
    let text = String(rawText).replace(/[&<>'"]/g, 
        tag => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[tag] || tag)
    );

    // Format Header Lafadz Khusus
    text = text.replace(/===\s*LAFADZ:\s*(.*?)\s*===/gi, (match, word) => {
        return `<div class="sd-lafadz-badge"><i class="ph-bold ph-book-bookmark"></i> ${t('syarah.lafadz_label')} <strong>${word}</strong></div>`;
    });

    // Format Bold (**teks**) dengan Badge Highlight
    text = text.replace(/\*\*(.*?)\*\*/g, '<span class="sd-highlight">$1</span>');

    const lines = text.split('\n');
    let formatted = '';

    lines.forEach(line => {
        const trimmed = line.trim();
        
        // Poin Berangka (Contoh: "1. Isim Majrur...") -> Kartu Poin dengan Pill Angka
        if (/^\d+\./.test(trimmed)) {
            const match = trimmed.match(/^(\d+)\.\s*(.*)/);
            if (match) {
                formatted += `
                    <div class="sd-point-card">
                        <span class="sd-point-num">${match[1]}</span>
                        <div class="sd-point-text">${match[2]}</div>
                    </div>`;
            } else {
                formatted += `<div class="sd-point-card"><div class="sd-point-text">${trimmed}</div></div>`;
            }
        } 
        // Paragraf Biasa -> Kartu Keterangan Inset
        else if (trimmed !== '') {
            formatted += `<div class="sd-paragraph-card">${trimmed}</div>`;
        }
    });

    return formatted || `<div class="sd-paragraph-card">${text}</div>`;
}


// 2. FETCH & BIND DATA GRID FIREBASE (AUTO-DETECT FIELDS)

async function initExploreSyarahSync() {
    const grid = document.getElementById('syarah-grid');
    const badge = document.getElementById('syarah-count-badge');
    if (!grid) return;

    grid.innerHTML = '<p style="grid-column: 1/-1; text-align:center; padding: 25px; font-size:0.8rem; color: var(--ios-gray);">' + t('syarah.loading') + '</p>';

    // Firebase SDK dimuat MALAS di sini (pertama kali tab Syarah dibuka),
    // bukan saat load halaman — lihat getFirebase() di atas.
    let fb;
    try {
        fb = await getFirebase();
    } catch (err) {
        console.error("Firebase gagal dimuat:", err);
        grid.innerHTML = '<p style="grid-column: 1/-1; text-align:center; padding: 25px; font-size:0.8rem; color: var(--ios-red);">' + t('syarah.load_failed') + '</p>';
        return;
    }
    const { db, ref, onValue } = fb;
    const cacheRef = ref(db, 'syarah_cache');

    onValue(cacheRef, (snapshot) => {
        grid.innerHTML = '';

        if (!snapshot.exists()) {
            if (badge) { badge.innerText = t('syarah.saved_count', { n: 0 }); lastSyarahCount = 0; }
            grid.innerHTML = '<p style="grid-column: 1/-1; text-align:center; padding: 25px; font-size:0.85rem; color: var(--text-tertiary);">' + t('syarah.empty') + '</p>';
            return;
        }

        const val = snapshot.val();
        
        // Konversi objek Firebase menjadi array
        const items = Object.entries(val).map(([key, data]) => ({ key, ...data }));

        // Urutkan paling baru di paling atas (descending)
        items.sort((a, b) => {
            const timeA = new Date(a.created_at || a.date || 0).getTime() || 0;
            const timeB = new Date(b.created_at || b.date || 0).getTime() || 0;

            if (timeA && timeB && timeA !== timeB) {
                return timeB - timeA;
            }
            // Fallback jika timestamp tidak ada/sama: urutkan berdasarkan Firebase Push Key
            return b.key.localeCompare(a.key);
        });

        if (badge) { badge.innerText = t('syarah.saved_count', { n: items.length }); lastSyarahCount = items.length; }

        items.forEach(item => {
            // Auto-detect nama field lafadz & isi syarah dari Firebase
            const originalInput = item.original_input || item.text || item.lafadz || item.title || t('syarah.lafadz_fallback');
            const resultText = item.result || item.content || item.syarah || item.explanation || item.detail || "";
            const timestamp = item.created_at ? new Date(item.created_at).toLocaleDateString(getLocale()) : (item.date || '-');

            const card = document.createElement('div');
            card.className = 'syarah-card-item';
            card.innerHTML = `
                <div class="sci-arabic">${originalInput}</div>
                <div class="sci-date">${timestamp}</div>
            `;

            // Kirim objek data lengkap ke fungsi detail
            card.onclick = () => openSyarahDetail(originalInput, resultText);
            grid.appendChild(card);
        });
    }, (error) => {
        console.error("Firebase Error:", error);
        grid.innerHTML = '<p style="grid-column: 1/-1; text-align:center; padding: 25px; font-size:0.8rem; color: var(--ios-red);">' + t('syarah.load_failed') + '</p>';
    });
}


// 3. FUNGSI BUKA DETAIL SYARAH (PERBAIKAN DOM RENDER)
function openSyarahDetail(title, content) {
    const mainView = document.getElementById('syarah-main-view');
    const detailView = document.getElementById('syarah-detail-view');
    const titleEl = document.getElementById('syarah-detail-title');
    const bodyEl = document.getElementById('syarah-detail-body');
    const btnCopy = document.getElementById('btn-copy-syarah-detail');

    if (!titleEl || !bodyEl || !mainView || !detailView) {
        console.error("Elemen DOM Syarah Detail tidak ditemukan.");
        return;
    }

    // Pastikan string tidak kosong
    const safeTitle = title && title !== "" ? title : t('syarah.lafadz_fallback');
    const safeContent = content && content !== "" ? content : t('syarah.no_content');

    // Render ke layar
    titleEl.innerText = safeTitle;
    bodyEl.innerHTML = parseSyarahContent(safeContent);

    // Switch tampilan
    mainView.style.display = 'none';
    detailView.style.display = 'block';

    if (btnCopy) {
        btnCopy.onclick = () => {
            if (navigator.clipboard) {
                navigator.clipboard.writeText(safeContent);
                if (typeof showToast === 'function') showToast(t('toast.syarah_copied'));
            }
        };
    }
}


function showExploreDetail(item) {
    const detailView = document.getElementById('explore-detail-view');
    const detailContent = document.getElementById('explore-detail-content');
    const detailTitle = document.getElementById('explore-detail-title');
    const mainView = document.getElementById('explore-main-view');
    const exploreHeader = document.querySelector('.explore-header-box');

    if (detailContent && detailView) {
        if (detailTitle) detailTitle.innerText = item.text;
        detailContent.innerHTML = parseSyarahMarkdown(item.content);
        
        if (mainView) mainView.style.display = 'none';
        if (exploreHeader) exploreHeader.style.display = 'none';
        detailView.style.display = 'block';

        const btnCopy = document.getElementById('btn-copy-explore');
        if (btnCopy) {
            btnCopy.onclick = () => {
                if (navigator.clipboard) {
                    navigator.clipboard.writeText(item.content);
                    if (typeof showToast === 'function') showToast(t('toast.syarah_result_copied'));
                }
            };
        }
    }
}

// 1. FUNGSI KEMBALI DARI DETAIL KE RIWAYAT
function closeSyarahDetail() {
    const mainView = document.getElementById('syarah-main-view');
    const detailView = document.getElementById('syarah-detail-view');

    if (detailView) detailView.style.display = 'none';
    if (mainView) mainView.style.display = 'block';
}

function switchPage(pageName) {
    trackUmami('buka_tab_menu', { nama_tab: pageName });

    document.querySelectorAll('.page-content').forEach(page => page.classList.remove('active'));
    
    const targetPage = document.getElementById(`page-${pageName}`);
    if (targetPage) targetPage.classList.add('active');
    
    // ✅ PERBAIKAN: Gunakan closeSyarahDetail()
    if (pageName === 'syarah') {
        closeSyarahDetail();
        initExploreSyarahSync();
    }

    document.querySelectorAll('.tab-button').forEach(btn => {
        const btnPage = btn.getAttribute('data-page');
        const iconEl = btn.querySelector('.tab-icon');
        
        if (btnPage === pageName) {
            btn.classList.add('active');
            if (iconEl && TAB_ICONS[btnPage]) iconEl.className = `tab-icon ${TAB_ICONS[btnPage].active}`;
        } else {
            btn.classList.remove('active');
            if (iconEl && TAB_ICONS[btnPage]) iconEl.className = `tab-icon ${TAB_ICONS[btnPage].inactive}`;
        }
    });

    if (pageName === 'kartu') {
        updateRankUI();
        updateMedalsUI();
    }
    if (pageName === 'info') updateStorageSizeUI();
}

// --- 14. INIT APP ---
function initApp() {
    els = {
        viewStart: document.getElementById('view-start'), 
        viewLoading: document.getElementById('view-loading'), 
        viewQuiz: document.getElementById('view-quiz'),
        greetingTitle: document.getElementById('greeting-title'),
        greetingNameBold: document.getElementById('greeting-name-bold'),
        heroAvatar: document.getElementById('hero-avatar'),
        userRankPill: document.getElementById('user-rank-pill'),
        quizUserAvatar: document.getElementById('quiz-user-avatar'),
        quizUserName: document.getElementById('quiz-user-name'),
        quizUserRank: document.getElementById('quiz-user-rank'),
        userNameInput: document.getElementById('user-name-input'),
        btnSaveName: document.getElementById('btn-save-name'),
        ppUploadInput: document.getElementById('pp-upload-input'),
        btnResetPp: document.getElementById('btn-reset-pp'),
        bgUploadInput: document.getElementById('bg-upload-input'),
        btnResetBg: document.getElementById('btn-reset-bg'),
        sliderBgOpacity: document.getElementById('slider-bg-opacity'),
        valBgOpacity: document.getElementById('val-bg-opacity'),
        sliderCardBlur: document.getElementById('slider-card-blur'),
        valCardBlur: document.getElementById('val-card-blur'),
        ctxSent: document.getElementById('ctx-sentence'), 
        ctxWord: document.getElementById('ctx-word'), 
        badgeLevel: document.getElementById('badge-level'),
        badge: document.getElementById('badge-step'), 
        historyWarning: document.getElementById('history-warning'),
        scoreCorrect: document.getElementById('score-correct-val'),
        scoreWrong: document.getElementById('score-wrong-val'),
        qText: document.getElementById('question-text'), 
        options: document.getElementById('options-container'),
        modal: document.getElementById('modal-feedback'), 
        mCard: document.getElementById('modal-card'), 
        mTitle: document.getElementById('fb-title'), 
        mIcon: document.getElementById('fb-icon'), 
        mMsg: document.getElementById('fb-msg'), 
        fbBtn: document.getElementById('fb-btn'),
        fbBtnCancel: document.getElementById('fb-btn-cancel'),
        modalResult: document.getElementById('modal-result'),
        rcUserPP: document.getElementById('rc-user-pp'),
        rcUserName: document.getElementById('rc-user-name'),
        rcUserRankBadge: document.getElementById('rc-user-rank-badge'),
        rcDate: document.getElementById('rc-date'),
        rcLevelVal: document.getElementById('rc-level-val'),
        rcCorrectVal: document.getElementById('rc-correct-val'),
        rcWrongVal: document.getElementById('rc-wrong-val'),
        rcAccuracyVal: document.getElementById('rc-accuracy-val'),
        btnSharePng: document.getElementById('btn-share-png'),
        btnContinueQuiz: document.getElementById('btn-continue-quiz'),
        soundToggle: document.getElementById('sound-toggle'),
        marqueeTexts: document.querySelectorAll('.marquee-text'),
        badgePageRankTitle: document.getElementById('badge-page-rank-title'),
        badgePageScorePill: document.getElementById('badge-page-score-pill'),
        rpcBarFill: document.getElementById('rpc-bar-fill'),
        rpcNextText: document.getElementById('rpc-next-text'),
        storageSizeVal: document.getElementById('storage-size-val'),
        btnClearCache: document.getElementById('btn-clear-cache'),

        // MEDALS UI ELEMENTS
        unlockedCountLabel: document.getElementById('unlocked-count-label'),
        modalMedalDetail: document.getElementById('modal-medal-detail'),
        sheetMedalIconBox: document.getElementById('sheet-medal-icon-box'),
        sheetMedalIcon: document.getElementById('sheet-medal-icon'),
        sheetMedalTitle: document.getElementById('sheet-medal-title'),
        sheetMedalStatus: document.getElementById('sheet-medal-status'),
        sheetMedalRequirement: document.getElementById('sheet-medal-requirement'),
        sheetMedalPhilosophy: document.getElementById('sheet-medal-philosophy'),
        sheetBtnClose: document.getElementById('sheet-btn-close'),
        rcWatermarkIcon: document.getElementById('rc-watermark-icon'),
        rcPinIcon: document.getElementById('rc-pin-icon'),
        rcMedalsVal: document.getElementById('rc-medals-val')
    };

    // Load Personalisasi, Pangkat, & Medali
    loadPersonalization();

    // Segmented Switch Listener (Pangkat Utama vs Medali)
    const switchPangkat = document.getElementById('tab-switch-pangkat');
    const switchMedali = document.getElementById('tab-switch-medali');
    const sectionPangkat = document.getElementById('section-pangkat');
    const sectionMedali = document.getElementById('section-medali');

    if (switchPangkat && switchMedali && sectionPangkat && sectionMedali) {
        switchPangkat.addEventListener('click', () => {
            switchPangkat.classList.add('active');
            switchMedali.classList.remove('active');
            sectionPangkat.style.display = 'flex';
            sectionMedali.style.display = 'none';
        });

        switchMedali.addEventListener('click', () => {
            switchMedali.classList.add('active');
            switchPangkat.classList.remove('active');
            sectionMedali.style.display = 'flex';
            sectionPangkat.style.display = 'none';
            updateMedalsUI();
        });
    }

    // Listener Compact Grid Tiles Medali
    document.querySelectorAll('.medal-tile').forEach(tile => {
        tile.addEventListener('click', (e) => {
            const medalId = e.currentTarget.getAttribute('data-medal-id');
            openMedalSheet(medalId);
        });
    });

    // Listener Close Bottom Sheet Medali
    if (els.sheetBtnClose) {
        els.sheetBtnClose.addEventListener('click', closeMedalSheet);
    }
    if (els.modalMedalDetail) {
        els.modalMedalDetail.addEventListener('click', (e) => {
            if (e.target === els.modalMedalDetail) closeMedalSheet();
        });
    }
    // Render Ikon SVG Nusantara di Grid Tile
    const tileNusantara = document.querySelector('.medal-tile[data-medal-id="nusantara"] .mt-icon-box');
    if (tileNusantara) {
    tileNusantara.innerHTML = SVG_MEDAL_NUSANTARA;
}

    // Listener Link Komunitas (Medal 17: Wali Sanga)
    const linkCommunity = document.getElementById('link-community-group');
    if (linkCommunity) {
        linkCommunity.addEventListener('click', () => {
            unlockMedal('wali_sanga');
        });
    }

    // Listener Simpan Nama
    if (els.btnSaveName && els.userNameInput) {
        els.btnSaveName.addEventListener('click', () => {
            const val = els.userNameInput.value.trim();
            localStorage.setItem('mynahwu_user_name', val);
            updateGreetingUI(val);
            showToast(t('toast.name_saved'));
        });
    }

    // Listener Pilih Bahasa (i18n) — ganti bahasa UI + bank soal, simpan pilihan.
    // Jalur yang sama dipakai pemilih globe + prompt + fallback IP.
    const langSelect = document.getElementById('lang-select');
    if (langSelect) {
        langSelect.addEventListener('change', async (e) => {
            await applyLanguageChange(e.target.value);
        });
    }

    // Tombol globe di navbar -> bottom-sheet pemilih bahasa (2 jalan masuk:
    // globe + baris Bahasa di Pengaturan).
    const btnLangGlobe = document.getElementById('btn-lang-globe');
    if (btnLangGlobe) btnLangGlobe.addEventListener('click', openLangPicker);
    const modalLangPicker = document.getElementById('modal-lang-picker');
    if (modalLangPicker) {
        modalLangPicker.addEventListener('click', (e) => {
            if (e.target === modalLangPicker) closeLangPicker();
        });
    }
    const langPickerClose = document.getElementById('lang-picker-close');
    if (langPickerClose) langPickerClose.addEventListener('click', closeLangPicker);
    document.querySelectorAll('.lang-picker-item').forEach((item) => {
        item.addEventListener('click', async () => {
            closeLangPicker();
            await applyLanguageChange(item.getAttribute('data-lang'));
        });
    });

    // Prompt tawaran bahasa satu-kali: Ya -> pindah + tandai; Tidak -> tetap
    // + tandai (tidak pernah muncul lagi dalam kedua kasus).
    const langPromptYes = document.getElementById('lang-prompt-yes');
    if (langPromptYes) {
        langPromptYes.addEventListener('click', async () => {
            const offered = pendingOfferedLang;
            hideLangPrompt(true);
            if (offered) await applyLanguageChange(offered);
        });
    }
    const langPromptNo = document.getElementById('lang-prompt-no');
    if (langPromptNo) langPromptNo.addEventListener('click', () => hideLangPrompt(true));

    refreshLangGlobeUI();
    refreshLangPickerUI();
    // Deteksi IP cadangan: background, SETELAH aplikasi tampil (non-blocking).
    setTimeout(() => { maybeResolveLangFromIp(); }, 300);

    // Listener Upload Foto Profil (PP)
    if (els.ppUploadInput) {
        els.ppUploadInput.addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = (event) => {
                    applyUserPP(event.target.result, true);
                };
                reader.readAsDataURL(file);
            }
        });
    }

    // Listener Reset PP
    if (els.btnResetPp) {
        els.btnResetPp.addEventListener('click', () => {
            applyUserPP(DEFAULT_AVATAR, true);
        });
    }

    // Listener Sliders
    if (els.sliderBgOpacity) {
        els.sliderBgOpacity.addEventListener('input', (e) => applyBgOpacity(e.target.value, false));
        els.sliderBgOpacity.addEventListener('change', (e) => applyBgOpacity(e.target.value, true));
    }

    if (els.sliderCardBlur) {
        els.sliderCardBlur.addEventListener('input', (e) => applyCardBlur(e.target.value, false));
        els.sliderCardBlur.addEventListener('change', (e) => applyCardBlur(e.target.value, true));
    }

    // Listener Colors Accent
    document.querySelectorAll('.color-dot').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const color = e.currentTarget.getAttribute('data-color');
            if (color) applyAccentColor(color, true);
        });
    });

    // Listener Upload Background HP
    if (els.bgUploadInput) {
        els.bgUploadInput.addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = (event) => applyBackground(event.target.result, true);
                reader.readAsDataURL(file);
            }
        });
    }

    // Listener Reset Background
    if (els.btnResetBg) {
        els.btnResetBg.addEventListener('click', () => applyBackground('default', true));
    }

    // Listener Presets Gradient
    document.querySelectorAll('.preset-dot').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const bgVal = e.currentTarget.getAttribute('data-bg');
            if (bgVal) applyBackground(bgVal, true);
        });
    });

    // Reset Data & Cache Nuklir
    if (els.btnClearCache) {
        els.btnClearCache.addEventListener('click', () => {
            showConfirmModal(
                t('confirm.wipe_title'),
                t('confirm.wipe_msg'),
                async () => {
                    try {
                        if ('caches' in window) {
                            const cacheKeys = await caches.keys();
                            await Promise.all(cacheKeys.map(key => caches.delete(key)));
                        }

                        if ('serviceWorker' in navigator) {
                            const registrations = await navigator.serviceWorker.getRegistrations();
                            for (let reg of registrations) {
                                await reg.unregister();
                            }
                        }

                        if (window.indexedDB && indexedDB.databases) {
                            const dbs = await indexedDB.databases();
                            for (let db of dbs) {
                                if (db.name) indexedDB.deleteDatabase(db.name);
                            }
                        }

                        localStorage.clear();
                        sessionStorage.clear();

                        const cookies = document.cookie.split(";");
                        for (let i = 0; i < cookies.length; i++) {
                            const cookie = cookies[i];
                            const eqPos = cookie.indexOf("=");
                            const name = eqPos > -1 ? cookie.substr(0, eqPos) : cookie;
                            document.cookie = name.trim() + "=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/";
                        }

                        window.location.href = window.location.origin + window.location.pathname + '?reset=' + Date.now();

                    } catch (err) {
                        console.error("Gagal sapu bersih:", err);
                        location.reload();
                    }
                }
            );
        });
    }

    // Listener Unduh PNG Rapor
    if (els.btnSharePng) {
        els.btnSharePng.addEventListener('click', exportResultPNG);
    }

    // Listener Lanjut Belajar
    if (els.btnContinueQuiz) {
        els.btnContinueQuiz.addEventListener('click', () => {
            if (els.modalResult) els.modalResult.style.display = 'none';
            if (quizData && quizData.analysis && wordIndex < quizData.analysis.length - 1) {
                wordIndex++; 
                stepIndex = 1; 
                renderQuestion();
            } else {
                startLearningCycle();
            }
        });
    }

    document.getElementById('btn-start').addEventListener('click', () => {
    if (localStorage.getItem('mynahwu_saved_session')) {
        showConfirmModal(
            t('confirm.new_quiz_title'),
            t('confirm.new_quiz_msg'),
            () => {
                clearActiveSession();
                trackUmami('mulai_belajar_diklik', { kitab_aktif: currentDatabase });
                startLearningCycle();
            }
        );
    } else {
        trackUmami('mulai_belajar_diklik', { kitab_aktif: currentDatabase });
        startLearningCycle();
    }
});


    
    // Confirmation Alert untuk Tombol Kembali
    document.getElementById('btn-back-home').addEventListener('click', () => {
    saveActiveSession(); // Otomatis simpan sesi saat kembali ke Home
    els.viewQuiz.style.display = 'none';
    els.viewStart.style.display = 'flex';
    checkSavedSessionUI(); // Munculkan card di Home
    showToast(t('toast.session_saved'));
});

    
    document.querySelectorAll('.ios-grid-item').forEach(btn => {
        btn.addEventListener('click', (e) => {
            document.querySelectorAll('.ios-grid-item').forEach(b => b.classList.remove('active'));
            const target = e.currentTarget;
            target.classList.add('active');
            currentDatabase = target.getAttribute('data-db');
            trackUmami('pilih_kitab', { kitab: currentDatabase });
        });
    });
    
    document.querySelectorAll('.tab-button').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const page = e.currentTarget.getAttribute('data-page');
            if (page) switchPage(page);
        });
    });
    
    if (els.marqueeTexts && els.marqueeTexts.length > 0) {
        els.marqueeTexts[0].addEventListener('animationiteration', () => {
            dawuhIndex = (dawuhIndex + 1) % DAWUH_PLAYLIST.length;
            updateMarquee(DAWUH_PLAYLIST[dawuhIndex]);
        });
    }
        // Listener Tombol Lapor (Buka Pratinjau Modal)
    const btnReport = document.getElementById('btn-report-issue');
    if (btnReport) {
        btnReport.addEventListener('click', openReportModal);
    }

    // Listener Tombol Batal & Kirim di Modal Laporan
    const btnCancelReport = document.getElementById('btn-cancel-report');
    if (btnCancelReport) {
        btnCancelReport.addEventListener('click', closeReportModal);
    }

    const btnSubmitReport = document.getElementById('btn-submit-report');
    if (btnSubmitReport) {
        btnSubmitReport.addEventListener('click', executeSendReport);
    }

    // Listener Tombol Sesi Card
const btnResumeAction = document.getElementById('btn-resume-action');
if (btnResumeAction) {
    btnResumeAction.addEventListener('click', resumeSavedSession);
}

const btnDiscardAction = document.getElementById('btn-discard-action');
if (btnDiscardAction) {
    btnDiscardAction.addEventListener('click', () => {
        clearActiveSession();
        showToast(t('toast.session_deleted'));
    });
}

// Cek jika ada sesi tersimpan saat aplikasi pertama kali dimuat
checkSavedSessionUI();

// Badge jumlah Syarah mengikuti bahasa aktif (0 sebelum data Firebase tiba)
const syarahCountBadgeInit = document.getElementById('syarah-count-badge');
if (syarahCountBadgeInit) syarahCountBadgeInit.innerText = t('syarah.saved_count', { n: 0 });

// Tambahkan di dalam initApp():
const btnBackExplore = document.getElementById('btn-back-explore');
if (btnBackExplore) {
    btnBackExplore.addEventListener('click', closeExploreDetail);
}
// Cek jika ada sesi tersimpan saat aplikasi pertama kali dimuat
    checkSavedSessionUI();

    // ✅ Event Listener Tombol Kembali Syarah saat App Init
    const btnBackSyarah = document.getElementById('btn-back-syarah');
    if (btnBackSyarah) {
        btnBackSyarah.addEventListener('click', (e) => {
            e.preventDefault();
            closeSyarahDetail();
        });
    }

    // --- JEMBATAN AKSARA (Fase 1) -------------------------------------------
    // Ekspos skor lokal (masih 100% localStorage) ke nahwu-login.js agar
    // pencapaian bisa dikirim ke profil Aksara setelah login AMOGENZ.
    // Tidak ada data yang dikirim dari sini — pengiriman hanya terjadi
    // dari nahwu-login.js sesudah pengguna menautkan akun.
    window.MyNahwuBridge = {
        getScore: getSecureScore,
        getRank: calculateUserRank,
        getMedals: getUnlockedMedals,
        getLevel: () => getLevelLabel(currentDatabase),
        getDbKey: () => currentDatabase,
        switchPage,
        showToast,
        // Kait uji cache bank 70 MB + suara (dipakai verifikasi v1.1.5;
        // hanya baca/uji, tidak mengubah perilaku aplikasi normal).
        bankCache: {
            totalBytes: bankCacheTotalBytes,
            list: () => bankMetaAll().catch(() => []),
            maxBytes: () => bankCacheLimit(),
            setLimitForTest: (n) => { __bankCacheTestLimit = n > 0 ? n : 0; },
            clear: bankCacheClearAll,
        },
        sfxState: () => ({
            correct: sndCorrect ? { paused: sndCorrect.paused, time: sndCorrect.currentTime, src: sndCorrect.currentSrc } : null,
            wrong: sndWrong ? { paused: sndWrong.paused, time: sndWrong.currentTime, src: sndWrong.currentSrc } : null,
        }),
    };
    // Kembali dari login AMOGENZ (?aksara=linked) → buka Pengaturan.
    if (new URLSearchParams(location.search).get('aksara') === 'linked') {
        switchPage('info');
        showToast(t('toast.aksara_linked'));
        history.replaceState(null, '', location.pathname);
    }

    //// init akhir
}

// --- I18N: render ulang teks dinamis saat bahasa diganti ---
// (applyI18n() sudah menangani semua elemen data-i18n statis.)
window.addEventListener('mynahwu:lang-changed', () => {
    DAWUH_PLAYLIST = buildDawuhPlaylist();
    updateRankUI();
    updateMedalsUI();
    updateGreetingUI(localStorage.getItem('mynahwu_user_name') || '');
    checkSavedSessionUI();
    applyEventSkin();
    if (!getActiveEvent()) setRandomMarquee();
    refreshLangGlobeUI();
    refreshLangPickerUI();
    // Bila prompt tawaran sedang tampil saat bahasa berubah di tempat lain,
    // tulis ulang teksnya dalam bahasa aktif (atau sembunyikan bila tawaran
    // sudah sama dengan bahasa aktif).
    if (pendingOfferedLang) {
        if (pendingOfferedLang === getLang()) hideLangPrompt(true);
        else {
            const text = document.getElementById('lang-prompt-text');
            if (text) text.textContent = t('lang.prompt.offer', { lang: NATIVE_LANG_NAMES[pendingOfferedLang] || pendingOfferedLang });
        }
    }
    const scb = document.getElementById('syarah-count-badge');
    if (scb) scb.innerText = t('syarah.saved_count', { n: lastSyarahCount });
    if (quizData && els.viewQuiz && els.viewQuiz.style.display !== 'none' && els.badgeLevel) {
        els.badgeLevel.innerText = getLevelLabel(currentDatabase);
    }
});

/// --------- ///
if (document.readyState === 'loading') { 
    document.addEventListener('DOMContentLoaded', initApp); 
} else { 
    initApp(); 
}
