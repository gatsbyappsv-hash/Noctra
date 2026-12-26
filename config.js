/**
 * NOCTRA — Configuración central del sitio oficial y Beta Tester Hub
 * Edita este archivo para actualizar versión, enlaces de descarga, video Hero y formulario.
 */
window.NOCTRA_CONFIG = {
  version: "Beta 0.1",
  versionCode: 1,
  releaseDate: "Diciembre 2026",
  releaseDateEn: "December 2026",
  apkSize: "~25 MB",
  androidMin: "Android 8.0+",

  // Enlace directo al APK (ej. GitHub Releases)
  apkDownloadUrl: "https://github.com/TU_USUARIO/noctra-web/releases/latest/download/noctra-beta.apk",

  // Animación vertical 9:16 protagonista del Hero (ruta relativa exacta para GitHub Pages)
  heroVideoPath: "./assets/Animate_retro_pixel-art_ending_s…_6bb526f3_1080p.mp4",
  trailerLocalPath: "./assets/Animate_retro_pixel-art_ending_s…_6bb526f3_1080p.mp4",
  youtubeTrailerId: "",

  // Feedback (Web3Forms):
  // - Obtén una clave gratuita en https://web3forms.com/ y pégala aquí.
  // - Si queda vacía, el formulario ofrece copiar el reporte formateado o abrir correo (mailto:).
  web3formsAccessKey: "",
  contactEmail: "contacto@noctragame.com",

  // Capturas reales del juego dentro de assets/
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

  // Novedades de esta versión Beta (4 cambios actuales en ES y EN)
  changelog: [
    {
      es: "Defensa nocturna junto a la fogata: protege la llama central mientras resistes oleadas cada vez más intensas.",
      en: "Campfire night defense: guard the central flame while surviving increasingly intense waves."
    },
    {
      es: "Habilidades y cartas de subida de nivel: combina mejoras activas y pasivas para armar tu estrategia en cada partida.",
      en: "Level-up skills and ability cards: combine active and passive upgrades to shape your build each run."
    },
    {
      es: "Jefe Ácido y secuencia de rescate: nuevo enfrentamiento final con patrones de ataque y misión de rescate.",
      en: "Acid Boss & rescue sequence: new boss encounter with unique attack patterns and a rescue objective."
    },
    {
      es: "Controles táctiles verticales optimizados para jugar con una sola mano en pantallas Android.",
      en: "Vertical touch controls tuned for responsive one-handed gameplay on Android screens."
    }
  ]
};
