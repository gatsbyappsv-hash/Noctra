/**
 * NOCTRA — Configuración central del sitio oficial y Updates Hub (v1.2.0)
 * Edita este archivo para actualizar versión, enlaces de descarga, video Hero y formulario.
 */
window.NOCTRA_CONFIG = {
  version: "v1.2.0",
  versionCode: 2,
  releaseDate: "27 Diciembre 2026",
  releaseDateEn: "December 27, 2026",
  apkSize: "17.8 MB",
  androidMin: "Android 8.0+",

  // Enlace directo al APK v1.2.0 compilado dentro del sitio
  apkDownloadUrl: "./downloads/NOCTRA-v1.2.0.apk",
  apkFileName: "NOCTRA-v1.2.0.apk",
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
      es: "Nivel 3 completo — Escape del Hospital: 10 pisos a oscuras (8 arquitecturas hospitalarias únicas 8F–1F, Laboratorio Strain Zero B1 y Parking Lot B2).",
      en: "Full Level 3 — Hospital Escape: 10 pitch-dark floors (8 unique hospital layouts 8F–1F, B1 Strain Zero Lab, and B2 Parking Lot)."
    },
    {
      es: "Nivel 2 mejorado: 1 bidón = 1 generador, final con diálogo dinámico al 3/3 y huida por la puerta de la caseta.",
      en: "Level 2 upgraded: strict 1 jerrycan = 1 generator, 3/3 dynamic hero dialogue, and stairwell door escape ending."
    },
    {
      es: "Dificultad real con Corredores rápidos, Brutos resistentes, navegación interior BFS y mecánica anti-camper de 5 segundos.",
      en: "True high difficulty with fast Sprinters, knockback-resistant Brutes, indoor BFS pathfinding, and 5-second anti-camper hordes."
    },
    {
      es: "Identidad oficial (logo N dorado), pantalla de carga animada y sistema de actualizaciones in-game (OTA + Noticias).",
      en: "Official branding (golden N icon), animated loading screen, and live in-game OTA updates + News feed."
    }
  ]
};
