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

  // Capturas de pantalla opcionales dentro de assets/
  // Cuando agregues screen-1.png, screen-2.png o screen-3.png en assets/,
  // coloca su ruta aquí (ej. "./assets/screen-1.png") para mostrarlas automáticamente.
  screenshots: [
    {
      id: "combat",
      src: "",
      titleEs: "Combate Nocturno",
      titleEn: "Night Combat",
      subtitleEs: "Protege la fogata de oleadas en la oscuridad",
      subtitleEn: "Defend the campfire from waves in the dark"
    },
    {
      id: "cards",
      src: "",
      titleEs: "Cartas de Habilidades",
      titleEn: "Skill Cards",
      subtitleEs: "Elige mejoras pixel art al subir de nivel",
      subtitleEn: "Pick pixel-art upgrades as you level up"
    },
    {
      id: "boss",
      src: "",
      titleEs: "Jefe Final",
      titleEn: "Final Boss",
      subtitleEs: "Enfrenta al Jefe Ácido y logra el rescate",
      subtitleEn: "Face the Acid Boss and complete the rescue"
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
