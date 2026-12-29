/**
 * NOCTRA — Configuración central del sitio oficial y Updates Hub (v1.2.3)
 * Edita este archivo para actualizar versión, enlaces de descarga, video Hero y formulario.
 */
window.NOCTRA_CONFIG = {
  version: "v1.2.3",
  versionCode: 5,
  releaseDate: "29 Diciembre 2026",
  releaseDateEn: "December 29, 2026",
  apkSize: "32.0 MB",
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
      es: "Remaster visual completo del Nivel 1 (asfalto nevado, edificios, autos, faroles y pinos 16-bit) y sprites in-game pulidos.",
      en: "Full Level 1 visual remaster (snowy asphalt, buildings, cars, streetlamps & pines) plus refreshed in-game weapon sprites."
    },
    {
      es: "10 nuevas habilidades universales con 20 íconos 16-bit rediseñados y selección aleatoria anti-repetición.",
      en: "10 new universal level-up skills with 20 redesigned 16-bit icons and anti-repeat random rolls."
    },
    {
      es: "Nueva economía escalable (héroes desde 6,000, Fichas Gachapon cada 200–400 bajas y 2 cofres diarios gratis sin anuncios).",
      en: "Rebalanced scalable economy (heroes from 6,000, Gachapon Tokens every 200–400 kills, 2 free daily chests with no mock ads)."
    },
    {
      es: "Cartas 16-bit en la Tienda (manta roja con zoom y giro 3D) y en la pestaña Personajes, botón OBJ con pausa y gesto atrás nativo.",
      en: "16-bit hero cards on the red shop cloth (zoom + 3D flip) and Characters tab, OBJ auto-pause modal, and native Android back gesture."
    },
    {
      es: "Actualizaciones automáticas dentro de la app, pantallas de carga aleatorias con consejos y auto-cierre inteligente en segundo plano.",
      en: "Seamless in-app OTA updates, randomized loading screens with tips, and automatic background session cleanup."
    }
  ]
};
