/**
 * NOCTRA — Configuración central del sitio oficial y Updates Hub (v1.2.3)
 * Edita este archivo para actualizar versión, enlaces de descarga, video Hero y formulario.
 */
window.NOCTRA_CONFIG = {
  version: "v1.2.3",
  versionCode: 5,
  releaseDate: "29 Diciembre 2026",
  releaseDateEn: "December 29, 2026",
  apkSize: "31.4 MB",
  androidMin: "Android 8.0+",

  // Enlace directo al APK v1.2.3 compilado dentro del sitio
  apkDownloadUrl: "./downloads/NOCTRA-v1.2.3.apk",
  apkFileName: "NOCTRA-v1.2.3.apk",
  newsApiUrl: "./api/news.json",

  // Animación vertical 9:16 protagonista del Hero
  heroVideoPath: "./assets/Animate_retro_pixel-art_ending_s…_6bb526f3_1080p.mp4",
  trailerLocalPath: "./assets/Animate_retro_pixel-art_ending_s…_6bb526f3_1080p.mp4",
  youtubeTrailerId: "",

  web3formsAccessKey: "",
  contactEmail: "contacto@noctragame.com",

  screenshots: [
    {
      id: "combat",
      src: "./assets/screen-1.jpg",
      titleEs: "DEFIENDE LA HOGUERA",
      titleEn: "DEFEND THE CAMPFIRE",
      subtitleEs: "Aguanta oleadas infinitas y protege la luz en la oscuridad",
      subtitleEn: "Survive endless waves and protect the light in the dark"
    },
    {
      id: "cards",
      src: "./assets/screen-2.jpg",
      titleEs: "CARTAS DE HABILIDADES",
      titleEn: "SKILL CARDS",
      subtitleEs: "Elige mejoras pixel art y armas al subir de nivel",
      subtitleEn: "Pick pixel-art upgrades and weapons as you level up"
    },
    {
      id: "boss",
      src: "./assets/screen-3.jpg",
      titleEs: "COMBOS Y CAOS NOCTURNO",
      titleEn: "COMBOS & NIGHT CHAOS",
      subtitleEs: "Desata habilidades, combos masivos y sobrevive a la horda",
      subtitleEn: "Unleash skills, massive combos, and survive the horde"
    }
  ],

  changelog: [
    {
      es: "Economía rebalanceada con techo escalable por nivel y personajes desde 6,000 monedas.",
      en: "Rebalanced economy with scalable per-level coin caps and heroes starting at 6,000 coins."
    },
    {
      es: "Nuevas Fichas de Gachapon: caen de enemigos cada 200–400 bajas (Historia y Survival).",
      en: "New Gachapon Tokens dropped by enemies every 200–400 kills (Story & Survival)."
    },
    {
      es: "Cartas de héroes 16-bit en la manta roja con zoom interactivo y giro 3D.",
      en: "16-bit hero cards on the merchant's red cloth with smooth zoom and 3D flip inspection."
    },
    {
      es: "Cofre diario renovado (2 cofres gratis cada 24h, sin avisos de anuncios), sobres ajustados, actualizaciones in-app y pantallas de carga aleatorias.",
      en: "Daily Chest overhaul (2 free chests every 24h, mock ads removed), rebalanced packs, seamless in-app OTA updates & randomized loading screens."
    }
  ]
};
