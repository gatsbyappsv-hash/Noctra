/**
 * NOCTRA â€” ConfiguraciÃ³n central del sitio oficial y Beta Tester Hub
 * Edita este archivo para actualizar versiÃ³n, enlaces de descarga, trÃ¡iler y formulario.
 */
window.NOCTRA_CONFIG = {
  version: "Beta 0.1",
  versionCode: 1,
  releaseDate: "Diciembre 2026",
  releaseDateEn: "December 2026",
  apkSize: "~25 MB",
  androidMin: "Android 8.0+",

  // Enlace directo al APK (ej. GitHub Releases)
  apkDownloadUrl: "https://github.com/gatsbyappsv-hash/Noctra/releases/latest/download/noctra-beta.apk",

  // Video vertical 9:16:
  // - Si rellenas `youtubeTrailerId` (ej. "dQw4w9WgXcQ"), se incrusta YouTube en formato vertical 9:16.
  // - Si estÃ¡ vacÃ­o, se intenta cargar `trailerLocalPath`.
  // - Si tampoco existe el archivo local, se muestra el marco pixel art "TRÃILER PRÃ“XIMAMENTE".
  trailerLocalPath: "assets/trailer.mp4",
  youtubeTrailerId: "",

  // Feedback (Web3Forms):
  // - ObtÃ©n una clave gratuita en https://web3forms.com/ y pÃ©gala aquÃ­.
  // - Si queda vacÃ­a, el formulario ofrece copiar el reporte formateado o abrir correo (mailto:).
  web3formsAccessKey: "",
  contactEmail: "contacto@noctragame.com",

  // Capturas de pantalla opcionales dentro de assets/
  screenshots: [
    {
      id: "combat",
      src: "assets/screen-1.png",
      titleEs: "Combate Nocturno",
      titleEn: "Night Combat",
      subtitleEs: "Protege la fogata de oleadas en la oscuridad",
      subtitleEn: "Defend the campfire from waves in the dark"
    },
    {
      id: "cards",
      src: "assets/screen-2.png",
      titleEs: "Cartas de Habilidades",
      titleEn: "Skill Cards",
      subtitleEs: "Elige mejoras pixel art al subir de nivel",
      subtitleEn: "Pick pixel-art upgrades as you level up"
    },
    {
      id: "boss",
      src: "assets/screen-3.png",
      titleEs: "Jefe Final",
      titleEn: "Final Boss",
      subtitleEs: "Enfrenta al Jefe Ãcido y logra el rescate",
      subtitleEn: "Face the Acid Boss and complete the rescue"
    }
  ],

  // Novedades de esta versiÃ³n Beta (4 cambios actuales en ES y EN)
  changelog: [
    {
      es: "Defensa nocturna junto a la fogata: protege la llama central mientras resistes oleadas cada vez mÃ¡s intensas.",
      en: "Campfire night defense: guard the central flame while surviving increasingly intense waves."
    },
    {
      es: "Habilidades y cartas de subida de nivel: combina mejoras activas y pasivas para armar tu estrategia en cada partida.",
      en: "Level-up skills and ability cards: combine active and passive upgrades to shape your build each run."
    },
    {
      es: "Jefe Ãcido y secuencia de rescate: nuevo enfrentamiento final con patrones de ataque y misiÃ³n de rescate.",
      en: "Acid Boss & rescue sequence: new boss encounter with unique attack patterns and a rescue objective."
    },
    {
      es: "Controles tÃ¡ctiles verticales optimizados para jugar con una sola mano en pantallas Android.",
      en: "Vertical touch controls tuned for responsive one-handed gameplay on Android screens."
    }
  ]
};

