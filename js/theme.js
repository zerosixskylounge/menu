/* ==========================================================
   File    : js/theme.js
   Project : Zero Six Sky Lounge - Reservasi & Menu
   Author  : Jimmy
   Version : 1.0.0
   Depends : css/style.css, index.html (#greeting, .bg-stars)
   History : 1.0.0 (2026-12-26) Tema otomatis menurut jam WIB
   ========================================================== */
(function () {
  "use strict";

  /* === CONSTANTS & CONFIGURATION === */
  const LOG_TAG = "[THEME]";
  const CONFIG = {
    TIME_ZONE: "Asia/Jakarta",
    WIB_OFFSET_HOURS: 7,
    CHECK_INTERVAL_MS: 60000,
    PETAL_MIN_SECONDS: 8,
    PETAL_RANGE_SECONDS: 8
  };
  const THEMES = {
    pagi:  { start: 5,  end: 12, greeting: "Ohayō, selamat pagi",    petals: 8 },
    siang: { start: 12, end: 18, greeting: "Konnichiwa, selamat siang", petals: 18 },
    malam: { start: 18, end: 5,  greeting: "Konbanwa, selamat malam", petals: 12 }
  };
  const DEFAULT_THEME = "malam";
  let activeTheme = "";

  /* Mengambil jam (0-23) di zona waktu lounge. */
  function getHour() {
    try {
      return Number(new Intl.DateTimeFormat("en-GB", {
        hour: "2-digit", hourCycle: "h23", timeZone: CONFIG.TIME_ZONE
      }).format(new Date()));
    } catch (err) {
      console.warn(LOG_TAG, "Zona waktu gagal, pakai UTC+7", err);
      return (new Date().getUTCHours() + CONFIG.WIB_OFFSET_HOURS) % 24;
    }
  }

  /* Menentukan nama tema dari jam. Malam = sisa jam. */
  function pickTheme(hour) {
    const found = ["pagi", "siang"].find(
      name => hour >= THEMES[name].start && hour < THEMES[name].end
    );
    return found || DEFAULT_THEME;
  }

  /* Membuat ulang kelopak sesuai jumlah tema. */
  function renderPetals(count) {
    const layer = document.querySelector(".bg-stars");
    if (!layer) return;
    layer.innerHTML = "";
    for (let i = 0; i < count; i++) {
      const petal = document.createElement("span");
      const duration = CONFIG.PETAL_MIN_SECONDS + Math.random() * CONFIG.PETAL_RANGE_SECONDS;
      petal.className = "petal";
      petal.style.left = Math.random() * 100 + "%";
      petal.style.animationDuration = duration + "s";
      petal.style.animationDelay = -Math.random() * duration + "s";
      layer.appendChild(petal);
    }
  }

  /* Memasang tema; halaman tidak di-refresh sehingga keranjang aman. */
  function applyTheme() {
    const name = pickTheme(getHour());
    document.documentElement.dataset.theme = name;
    const greeting = document.getElementById("greeting");
    if (!greeting || name === activeTheme) return;
    activeTheme = name;
    greeting.textContent = THEMES[name].greeting;
    renderPetals(THEMES[name].petals);
    console.info(LOG_TAG, "Tema aktif:", name);
  }

  /* === INIT === */
  applyTheme();
  document.addEventListener("DOMContentLoaded", applyTheme);
  document.addEventListener("visibilitychange", applyTheme);
  setInterval(applyTheme, CONFIG.CHECK_INTERVAL_MS);
})();
