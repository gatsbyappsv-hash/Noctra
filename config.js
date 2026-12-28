/**
 * NOCTRA — Configuración central del sitio oficial y Updates Hub (v1.2.2)
 * Edita este archivo para actualizar versión, enlaces de descarga, video Hero y formulario.
 */
window.NOCTRA_CONFIG = {
  version: "v1.2.2",
  versionCode: 4,
  releaseDate: "28 Diciembre 2026",
  releaseDateEn: "December 28, 2026",
  apkSize: "29.4 MB",
  androidMin: "Android 8.0+",

  // Enlace directo al APK v1.2.2 compilado dentro del sitio
  apkDownloadUrl: "./downloads/NOCTRA-v1.2.2.apk",
  apkFileName: "NOCTRA-v1.2.2.apk",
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
      es: "Banda sonora industrial 16-bit dinámica con crossfade suave, botón mute en lobby/pausa y pausa automática en segundo plano.",
      en: "Dynamic 16-bit industrial soundtrack with smooth crossfades, lobby/pause mute button, and automatic background pause."
    },
    {
      es: "Nueva pantalla de carga 100% propia de la radio de emergencia + safe-area superior optimizado para Android.",
      en: "New 100% original emergency radio loading screen + Android upper safe-area layout fix."
    },
    {
      es: "Tienda del Mercader renovada: cartas orgánicas dentro de la manta borgoña con zoom interior y tour guiado de 6 pasos.",
      en: "Overhauled Merchant Shop: organic hero cards fitted inside the burgundy cloth mat with in-mat zoom and 6-step guided tour."
    },
    {
      es: "Hospital Nivel 3 (pista en sangre en 4F, bloqueo de escaleras y teclado con '?') y fix definitivo de Nora sin armas.",
      en: "Hospital Level 3 (Floor 4F blood clue, terminal stairwell locks & '?' keypad hints) and definitive Nora no-weapons fix."
    }
  ]
};
