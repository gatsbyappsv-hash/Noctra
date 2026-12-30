/**
 * NOCTRA — Configuración central del sitio oficial y Updates Hub (v1.2.6)
 * Edita este archivo para actualizar versión, enlaces de descarga, video Hero y formulario.
 */
window.NOCTRA_CONFIG = {
  version: "v1.2.6",
  versionCode: 8,
  releaseDate: "30 Diciembre 2026",
  releaseDateEn: "December 30, 2026",
  apkSize: "37.4 MB",
  androidMin: "Android 8.0+",

  // Enlace directo al APK v1.2.6 compilado dentro del sitio
  apkDownloadUrl: "./downloads/NOCTRA-v1.2.6.apk",
  apkFileName: "NOCTRA-v1.2.6.apk",
  newsApiUrl: "./api/news.json?v=1.2.6",
  updateBannerUrl: "./assets/banner-update.gif?v=1.2.6",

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
      es: "Arsenal Visual en Combate (Sistema de 2 Capas): armas de la Armería y clásicas empuñadas en vivo con apuntado 360°, retroceso, fogonazos y animación mecánica real al disparar.",
      en: "2-Layer Visual Arsenal in Combat: Armory and classic weapons held live with 360° aiming, physical recoil, muzzle flashes, and real mechanical firing animations."
    },
    {
      es: "Identidad Pixel Art Renovada: héroes con animaciones fluidas fieles al estilo chunky original de NOCTRA y rediseño completo del fuego vivo del Molotov.",
      en: "Renewed Pixel Art Identity: smooth hero animations faithful to NOCTRA's chunky 16-bit style plus a complete living fire redesign for Molotov puddles."
    },
    {
      es: "Nivel 4 — Autopista Congelada: atmósfera invernal viva, velocímetro analógico y pista musical exclusiva (bgm-highway.mp3).",
      en: "Level 4 — Frozen Highway: vivid winter atmosphere, analog speedometer HUD, and exclusive highway soundtrack (bgm-highway.mp3)."
    }
  ]
};
