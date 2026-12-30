/**
 * NOCTRA — Configuración central del sitio oficial y Updates Hub (v1.2.5)
 * Edita este archivo para actualizar versión, enlaces de descarga, video Hero y formulario.
 */
window.NOCTRA_CONFIG = {
  version: "v1.2.5",
  versionCode: 7,
  releaseDate: "30 Diciembre 2026",
  releaseDateEn: "December 30, 2026",
  apkSize: "33.2 MB",
  androidMin: "Android 8.0+",

  // Enlace directo al APK v1.2.5 compilado dentro del sitio
  apkDownloadUrl: "./downloads/NOCTRA-v1.2.5.apk",
  apkFileName: "NOCTRA-v1.2.5.apk",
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
      es: "Rediseño visual completo de los 8 enemigos en estilo pixel art chunky.",
      en: "Full chunky 16-bit pixel-art redesign for all 8 enemy types."
    },
    {
      es: "Animaciones de movimiento, sombras de contacto y efectos de impacto pulidos.",
      en: "Polished walk wobble, ground contact shadows, and hit-flash feedback."
    },
    {
      es: "Mayor legibilidad de la horda en oscuridad y rendimiento optimizado.",
      en: "Sharper horde readability in darkness with optimized rendering."
    }
  ]
};
