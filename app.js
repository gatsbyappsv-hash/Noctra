/**
 * NOCTRA — App Controller (Vanilla ES6, zero build steps)
 * Maneja i18n (ES/EN), carga dinámica desde config.js, video Hero 9:16 con control de sonido,
 * galería con placeholders pixel art, envío de feedback y fondo nocturno ligero.
 */
(function () {
  'use strict';

  const CONFIG = window.NOCTRA_CONFIG || {
    version: 'Beta 0.1',
    versionCode: 1,
    releaseDate: 'Diciembre 2026',
    releaseDateEn: 'December 2026',
    apkSize: '8.1 MB',
    androidMin: 'Android 8.0+',
    apkDownloadUrl: './downloads/noctra-beta.apk',
    heroVideoPath: './assets/trailer.mp4',
    trailerLocalPath: './assets/trailer.mp4',
    youtubeTrailerId: '',
    web3formsAccessKey: '',
    contactEmail: 'contacto@noctragame.com',
    screenshots: [],
    changelog: []
  };

  const STORAGE_LANG_KEY = 'noctra_lang';

  const I18N = {
    es: {
      pageTitleHome: 'NOCTRA v1.2.0 — Oficial Android',
      pageTitlePrivacy: 'NOCTRA Política de Privacidad',
      navUpdates: 'UPDATES / NEWS',
      heroKeyartCaption: '3 NIVELES DE HISTORIA • SUPERVIVENCIA INFINITA • 9 HÉROES',
      updatesSectionTitle: 'UPDATES / NEWS',
      updatesHistoryTitle: 'HISTORIAL DE ACTUALIZACIONES',
      patchNotesLabel: 'NOTAS DEL PARCHE',
      downloadApkShort: 'DESCARGAR APK',
      downloadCta: 'DESCARGAR APK v1.2.0 (ANDROID)',
      feedbackCta: 'Enviar Feedback',
      howToInstallCta: 'Cómo instalar',
      heroNotice: 'Actualizaciones OTA automáticas dentro de la app • Android APK oficial',
      soundOff: '🔇 ACTIVAR SONIDO',
      soundOn: '🔊 SONIDO',
      mediaBadge: 'VERTICAL 9:16',
      shotsTitle: 'Capturas de pantalla',
      shotsSwipeHint: 'DESLIZA →',
      installTitle: 'Cómo instalar en 3 pasos',
      installBadge: 'ANDROID APK',
      installDesc: 'Como es una Beta fuera de Play Store, Android te pedirá un permiso extra la primera vez. Toma menos de 1 minuto:',
      step1Title: 'Descarga el APK',
      step1Body: 'Toca el botón dorado. Si Chrome muestra <em>"Es posible que el archivo sea dañino"</em>, toca <strong>Descargar de todos modos</strong> (es normal en betas fuera de Play Store).',
      step2Title: 'Permite la instalación',
      step2Body: 'Abre el archivo descargado; si Android lo solicita, activa <strong>Instalar apps desconocidas</strong> para tu navegador.',
      step3Title: 'Instala y juega',
      step3Body: 'Toca <strong>Instalar</strong> y listo. Las futuras actualizaciones se instalarán encima sin borrar tu progreso.',
      changelogTitle: 'Novedades de esta Beta',
      feedbackTitle: 'Enviar Feedback',
      feedbackBadge: 'SIN REGISTRO',
      feedbackDesc: 'Tu opinión ayuda a balancear el juego y corregir errores antes del lanzamiento oficial.',
      fieldNameLabel: 'Tu nombre o apodo',
      fieldOptional: '(opcional)',
      fieldNamePlaceholder: 'Ej. Alex, Player1...',
      fieldDeviceLabel: 'Modelo de celular',
      fieldDevicePlaceholder: 'Ej. Samsung A54, Redmi Note 12, Moto G',
      fieldDifficultyLabel: 'Dificultad',
      diffEasy: 'Muy fácil',
      diffFair: 'Justa',
      diffHard: 'Muy difícil',
      fieldPerformanceLabel: 'Rendimiento / Fluidez',
      perfSmooth: 'Fluido',
      perfLag: 'Lag leve',
      perfCrash: 'Se traba / Cierra',
      fieldBugsLabel: '¿Encontraste algún error o bug?',
      fieldBugsPlaceholder: 'Cuéntanos qué pasó y en qué momento de la partida...',
      fieldIdeasLabel: '¿Qué mejorarías o agregarías?',
      fieldIdeasPlaceholder: 'Cartas, enemigos, controles, sonido, ritmo...',
      submitBtn: 'ENVIAR REPORTE DE BETA',
      submittingBtn: 'ENVIANDO REPORTE...',
      privacyLink: 'Política de Privacidad',
      footerHomeLink: 'Inicio',
      closeBtn: 'CERRAR',
      shotPreviewTag: 'VISTA PREVIA 16-BIT',
      // Feedback messages
      fbEmptyTitle: 'FALTAN DATOS EN TU REPORTE',
      fbEmptyText: 'Selecciona al menos la dificultad, el rendimiento o escribe un comentario antes de enviar.',
      fbSuccessTitle: '¡REPORTE ENVIADO! GRACIAS POR PROBAR NOCTRA',
      fbSuccessText: 'Recibimos tu feedback correctamente. Lo revisaremos para la próxima actualización.',
      fbFallbackTitle: 'REPORTE LISTO PARA COMPARTIR',
      fbFallbackText: 'El envío directo aún no tiene clave configurada. Puedes copiar tu reporte y pegarlo en WhatsApp, o enviarlo por correo:',
      fbErrorFallbackTitle: 'NO SE PUDO CONECTAR AL SERVIDOR',
      fbErrorFallbackText: 'No pasa nada: aquí tienes tu reporte formateado para copiarlo o enviarlo por correo:',
      copyReportBtn: 'COPIAR REPORTE',
      mailtoBtn: 'ABRIR CORREO',
      copiedToast: '✓ ¡Reporte copiado al portapapeles!',
      copyFailedToast: 'No se pudo copiar automáticamente; selecciona el texto de arriba.',
      // Privacy page
      backHome: '← VOLVER AL INICIO',
      privacyBadge: 'GOOGLE PLAY • DOCUMENTO OFICIAL',
      privacyTitle: 'Política de Privacidad',
      privacyAppLabel: 'Aplicación:',
      privacyDevLabel: 'Responsable:',
      privacyUpdatedLabel: 'Última actualización:',
      privSec1Title: '1. Información general',
      privSec1Body: 'Esta Política de Privacidad describe cómo <strong>NOCTRA Games</strong> maneja la información relacionada con el videojuego móvil <strong>NOCTRA</strong> (paquete <code>com.noctragame.app</code>) y su sitio web oficial de pruebas Beta.',
      privSec2Title: '2. Datos almacenados localmente',
      privSec2Body: 'Todo tu progreso dentro del juego —como puntuaciones, desbloqueos, ajustes de sonido o idioma— se guarda <strong>únicamente de forma local en tu dispositivo</strong> mediante almacenamiento local (<code>localStorage</code>). Estos datos no se suben ni se venden a servidores externos.',
      privSec3Title: '3. Datos que NO recopilamos',
      privSec3Intro: 'Durante la fase Beta, la aplicación NOCTRA funciona sin cuentas ni rastreo personal invasivo:',
      privSec3Item1: 'No requiere registro, inicio de sesión ni creación de cuentas.',
      privSec3Item2: 'No recopila ubicación precisa ni aproximada (GPS).',
      privSec3Item3: 'No accede a tus contactos, cámara, micrófono, fotos ni mensajes.',
      privSec3Item4: 'No recopila información financiera ni datos personales sensibles.',
      privSec4Title: '4. Formulario de feedback web',
      privSec4Body: 'El formulario de feedback disponible en este sitio web es completamente voluntario y no requiere registro. La información que decidas enviarnos (apodo opcional, modelo de celular, reporte de errores o sugerencias) se utiliza exclusivamente para corregir fallos, mejorar el rendimiento y balancear el juego.',
      privSec5Title: '5. Servicios de terceros futuros',
      privSec5Body: '<strong>Nota sobre el lanzamiento final en Google Play:</strong> En la versión final publicada en Google Play Store podrán integrarse servicios de terceros de publicidad o analítica (como <strong>Google AdMob</strong> o herramientas de diagnóstico de fallos) para sostener el desarrollo gratuito del juego. Antes de activar cualquiera de estos servicios, esta Política de Privacidad será actualizada detallando los proveedores y opciones de privacidad correspondientes.',
      privSec6Title: '6. Contacto',
      privSec6Intro: 'Si tienes preguntas sobre esta Política de Privacidad, sobre la eliminación de datos de un reporte enviado o sobre la Beta de NOCTRA, puedes escribirnos directamente a:',
      privContactEmailLabel: 'Correo electrónico:'
    },
    en: {
      pageTitleHome: 'NOCTRA v1.2.0 — Official Android',
      pageTitlePrivacy: 'NOCTRA Privacy Policy',
      navUpdates: 'UPDATES / NEWS',
      heroKeyartCaption: '3 STORY LEVELS • ENDLESS SURVIVAL • 9 HEROES',
      updatesSectionTitle: 'UPDATES / NEWS',
      updatesHistoryTitle: 'UPDATE HISTORY',
      patchNotesLabel: 'PATCH NOTES',
      downloadApkShort: 'DOWNLOAD APK',
      downloadCta: 'DOWNLOAD APK v1.2.0 (ANDROID)',
      feedbackCta: 'Send Feedback',
      howToInstallCta: 'How to install',
      heroNotice: 'Automatic in-app OTA updates • Official Android APK',
      soundOff: '🔇 UNMUTE SOUND',
      soundOn: '🔊 SOUND',
      mediaBadge: 'VERTICAL 9:16',
      shotsTitle: 'Screenshots',
      shotsSwipeHint: 'SWIPE →',
      installTitle: 'Install in 3 easy steps',
      installBadge: 'ANDROID APK',
      installDesc: 'Since this Beta is outside Google Play, Android asks for one quick permission the first time. Takes under a minute:',
      step1Title: 'Download the APK',
      step1Body: 'Tap the gold button. If Chrome warns <em>"File might be harmful"</em>, tap <strong>Download anyway</strong> (this is normal for betas outside Play Store).',
      step2Title: 'Allow installation',
      step2Body: 'Open the downloaded file; if Android prompts you, enable <strong>Install unknown apps</strong> for your browser.',
      step3Title: 'Install & play',
      step3Body: 'Tap <strong>Install</strong> and you are in. Future beta updates will install right on top without wiping your progress.',
      changelogTitle: "What's New in this Beta",
      feedbackTitle: 'Send Feedback',
      feedbackBadge: 'NO SIGN-UP',
      feedbackDesc: 'Your feedback helps us balance the game and squash bugs before the full release.',
      fieldNameLabel: 'Your name or nickname',
      fieldOptional: '(optional)',
      fieldNamePlaceholder: 'e.g. Alex, Player1...',
      fieldDeviceLabel: 'Phone model',
      fieldDevicePlaceholder: 'e.g. Samsung A54, Redmi Note 12, Moto G',
      fieldDifficultyLabel: 'Difficulty',
      diffEasy: 'Too Easy',
      diffFair: 'Just Right',
      diffHard: 'Too Hard',
      fieldPerformanceLabel: 'Performance / Smoothness',
      perfSmooth: 'Smooth',
      perfLag: 'Slight Lag',
      perfCrash: 'Freezes / Crashes',
      fieldBugsLabel: 'Did you find any bugs or issues?',
      fieldBugsPlaceholder: 'Tell us what happened and when during your run...',
      fieldIdeasLabel: 'What would you improve or add?',
      fieldIdeasPlaceholder: 'Cards, enemies, controls, audio, pacing...',
      submitBtn: 'SEND BETA REPORT',
      submittingBtn: 'SENDING REPORT...',
      privacyLink: 'Privacy Policy',
      footerHomeLink: 'Home',
      closeBtn: 'CLOSE',
      shotPreviewTag: '16-BIT PREVIEW',
      // Feedback messages
      fbEmptyTitle: 'ADD A BIT MORE INFO',
      fbEmptyText: 'Please pick at least a difficulty, performance rating, or write a quick note before sending.',
      fbSuccessTitle: 'REPORT SENT! THANKS FOR TESTING NOCTRA',
      fbSuccessText: 'We received your feedback and will use it to improve the next update.',
      fbFallbackTitle: 'REPORT READY TO SHARE',
      fbFallbackText: 'Direct submission is not configured yet. Copy your formatted report to paste in WhatsApp, or send it via email:',
      fbErrorFallbackTitle: 'COULD NOT REACH SERVER',
      fbErrorFallbackText: 'No worries — here is your formatted report ready to copy or send by email:',
      copyReportBtn: 'COPY REPORT',
      mailtoBtn: 'OPEN EMAIL',
      copiedToast: '✓ Report copied to clipboard!',
      copyFailedToast: 'Auto-copy unavailable; please copy the text box above.',
      // Privacy page
      backHome: '← BACK TO HOME',
      privacyBadge: 'GOOGLE PLAY • OFFICIAL POLICY',
      privacyTitle: 'Privacy Policy',
      privacyAppLabel: 'App:',
      privacyDevLabel: 'Developer:',
      privacyUpdatedLabel: 'Last updated:',
      privSec1Title: '1. Overview',
      privSec1Body: 'This Privacy Policy explains how <strong>NOCTRA Games</strong> handles information related to the mobile game <strong>NOCTRA</strong> (package <code>com.noctragame.app</code>) and its official Beta Hub website.',
      privSec2Title: '2. Locally Stored Data',
      privSec2Body: 'All in-game progress —such as scores, unlocks, audio settings, and language preferences— is stored <strong>strictly locally on your device</strong> using local storage (<code>localStorage</code>). This data is never uploaded or sold to external servers.',
      privSec3Title: '3. Data We Do NOT Collect',
      privSec3Intro: 'During the Beta phase, the NOCTRA app runs without accounts or invasive personal tracking:',
      privSec3Item1: 'No account registration, sign-in, or user profiles required.',
      privSec3Item2: 'No precise or approximate location (GPS) collected.',
      privSec3Item3: 'No access to your contacts, camera, microphone, photos, or messages.',
      privSec3Item4: 'No financial details or sensitive personal data collected.',
      privSec4Title: '4. Web Feedback Form',
      privSec4Body: 'The feedback form on this website is completely optional and requires no sign-up. Any details you submit (optional nickname, phone model, bug reports, or ideas) are used solely to fix bugs, improve performance, and balance the game.',
      privSec5Title: '5. Future Third-Party Services',
      privSec5Body: '<strong>Google Play Launch Notice:</strong> The final Google Play Store release may integrate third-party advertising or analytics services (such as <strong>Google AdMob</strong> or crash diagnostics) to support ongoing free development. Before activating any such service, this Privacy Policy will be updated with full details and privacy controls.',
      privSec6Title: '6. Contact',
      privSec6Intro: 'If you have questions about this Privacy Policy, requesting deletion of a submitted feedback report, or the NOCTRA Beta, reach us directly at:',
      privContactEmailLabel: 'Email:'
    }
  };

  let currentLang = getSavedLang();
  let isHeroSoundOn = false;

  function getSavedLang() {
    try {
      const saved = localStorage.getItem(STORAGE_LANG_KEY);
      if (saved === 'en' || saved === 'es') return saved;
    } catch (_) {
      // Ignore storage restrictions
    }
    return 'es';
  }

  function saveLang(lang) {
    try {
      localStorage.setItem(STORAGE_LANG_KEY, lang);
    } catch (_) {
      // Ignore storage restrictions
    }
  }

  function t(key) {
    return (I18N[currentLang] && I18N[currentLang][key]) || I18N.es[key] || '';
  }

  function getReleaseDate() {
    if (currentLang === 'en' && CONFIG.releaseDateEn) {
      return CONFIG.releaseDateEn;
    }
    return CONFIG.releaseDate || 'Diciembre 2026';
  }

  /* ------------------------------------------------------------------------
     1. Language & Static Config Hydration
     ------------------------------------------------------------------------ */
  function applyTranslations() {
    const page = document.body.getAttribute('data-page');
    document.documentElement.lang = currentLang;
    document.title = page === 'privacy' ? t('pageTitlePrivacy') : t('pageTitleHome');

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (key && t(key)) {
        el.textContent = t(key);
      }
    });

    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.getAttribute('data-i18n-html');
      if (key && t(key)) {
        el.innerHTML = t(key);
      }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (key && t(key)) {
        el.setAttribute('placeholder', t(key));
      }
    });

    document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
      const isMatch = btn.getAttribute('data-lang-btn') === currentLang;
      btn.classList.toggle('is-active', isMatch);
      btn.setAttribute('aria-pressed', isMatch ? 'true' : 'false');
    });

    hydrateConfigBindings();

    if (page === 'home') {
      updateAudioToggleLabel();
      renderChangelog();
      renderUpdatesSection();
      updateGalleryText();
    }
  }

  function hydrateConfigBindings() {
    const versionText = CONFIG.version || 'v1.2.0';
    document.querySelectorAll('[data-config="version"]').forEach((el) => {
      el.textContent = versionText;
    });

    const apkBtn = document.getElementById('apk-download-btn');
    if (apkBtn) {
      apkBtn.href = CONFIG.apkDownloadUrl || './downloads/NOCTRA-v1.2.0.apk';
      apkBtn.setAttribute('download', CONFIG.apkFileName || 'NOCTRA-v1.2.0.apk');
      apkBtn.removeAttribute('target');
    }

    const heroMeta = document.getElementById('hero-meta');
    if (heroMeta) {
      const parts = [CONFIG.version, CONFIG.apkSize, CONFIG.androidMin].filter(Boolean);
      heroMeta.textContent = parts.join(' • ');
    }

    const changelogDate = document.getElementById('changelog-date');
    if (changelogDate) {
      changelogDate.textContent = getReleaseDate();
    }

    const privacyDate = document.getElementById('privacy-updated-date');
    if (privacyDate) {
      privacyDate.textContent = getReleaseDate();
    }

    const privacyEmail = document.getElementById('privacy-contact-email');
    if (privacyEmail) {
      const email = CONFIG.contactEmail || 'contacto@noctragame.com';
      privacyEmail.textContent = email;
      privacyEmail.href = 'mailto:' + email;
    }
  }

  function initLanguageToggle() {
    document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextLang = btn.getAttribute('data-lang-btn');
        if (nextLang !== currentLang && (nextLang === 'es' || nextLang === 'en')) {
          currentLang = nextLang;
          saveLang(currentLang);
          applyTranslations();
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     2. Hero Animation 9:16 (Autoplay Muted Loop + Retro Audio Toggle)
     ------------------------------------------------------------------------ */
  function updateAudioToggleLabel() {
    const btn = document.getElementById('hero-audio-toggle');
    if (!btn) return;
    btn.textContent = isHeroSoundOn ? t('soundOn') : t('soundOff');
    btn.setAttribute('aria-pressed', isHeroSoundOn ? 'true' : 'false');
  }

  function initHeroVideo() {
    const frame = document.getElementById('hero-video-frame');
    const video = document.getElementById('hero-video');
    const audioBtn = document.getElementById('hero-audio-toggle');
    if (!frame || !video) return;

    const rawPath = (CONFIG.heroVideoPath || CONFIG.trailerLocalPath || '').trim();
    if (!rawPath) {
      renderHeroVideoFallback(frame);
      return;
    }

    // Asegurar propiedades críticas para autoplay inmediato en Android Chrome e iOS Safari
    video.muted = true;
    video.defaultMuted = true;
    video.loop = true;
    video.autoplay = true;
    video.playsInline = true;
    video.setAttribute('muted', '');
    video.setAttribute('autoplay', '');
    video.setAttribute('loop', '');
    video.setAttribute('playsinline', '');
    video.setAttribute('preload', 'auto');

    const tryPlay = () => {
      const p = video.play();
      if (p && typeof p.catch === 'function') {
        p.catch(() => {
          // Si el navegador exige gesto previo, se reintentará al activar sonido o tocar el video
        });
      }
    };

    video.addEventListener('loadeddata', tryPlay, { once: true });
    video.addEventListener('canplay', tryPlay, { once: true });

    video.addEventListener('error', () => {
      renderHeroVideoFallback(frame);
    });

    // Codificar caracteres especiales Unicode (como '…') manteniendo rutas relativas limpias
    video.src = encodeURI(rawPath);
    video.load();
    tryPlay();

    if (audioBtn) {
      audioBtn.addEventListener('click', () => {
        isHeroSoundOn = !isHeroSoundOn;
        video.muted = !isHeroSoundOn;
        if (isHeroSoundOn) {
          video.volume = 1;
        }
        tryPlay();
        updateAudioToggleLabel();
      });
    }
  }

  function renderHeroVideoFallback(frame) {
    frame.innerHTML = `
      <div class="hero-video-fallback">
        <svg width="72" height="72" viewBox="0 0 24 24" shape-rendering="crispEdges" aria-hidden="true">
          <rect x="11" y="2" width="2" height="2" fill="#FFD36B" />
          <rect x="10" y="5" width="4" height="3" fill="#F0435A" />
          <rect x="8" y="8" width="8" height="4" fill="#F0435A" />
          <rect x="7" y="12" width="10" height="4" fill="#F0435A" />
          <rect x="9" y="9" width="6" height="7" fill="#FFD36B" />
          <rect x="10" y="12" width="4" height="4" fill="#FFF0B8" />
          <rect x="5" y="17" width="14" height="2" fill="#455D96" />
        </svg>
        <p class="hero-video-fallback__title">NOCTRA</p>
        <span class="pixel-badge pixel-badge--gold">${CONFIG.version || 'BETA 0.1'}</span>
      </div>
    `;
  }

  /* ------------------------------------------------------------------------
     3. Screenshots Gallery with 16-Bit Pixel Art Fallbacks & Lightbox
     ------------------------------------------------------------------------ */
  const SCREENSHOT_SVGS = {
    combat: `
      <svg class="shot-placeholder__svg" viewBox="0 0 48 64" shape-rendering="crispEdges" aria-hidden="true">
        <rect width="48" height="64" fill="#0B0F1A" />
        <rect x="6" y="6" width="2" height="2" fill="#9FE8FF" />
        <rect x="38" y="9" width="2" height="2" fill="#FFD36B" />
        <rect x="20" y="5" width="1" height="1" fill="#E8EBEF" />
        <rect x="8" y="34" width="32" height="20" fill="#12192B" />
        <rect x="12" y="32" width="24" height="24" fill="#19233C" />
        <rect x="22" y="37" width="4" height="3" fill="#F0435A" />
        <rect x="21" y="40" width="6" height="5" fill="#F0435A" />
        <rect x="22" y="41" width="4" height="4" fill="#FFD36B" />
        <rect x="20" y="45" width="8" height="2" fill="#455D96" />
        <rect x="16" y="42" width="3" height="5" fill="#E8EBEF" />
        <rect x="16" y="40" width="3" height="2" fill="#9FE8FF" />
        <rect x="14" y="30" width="2" height="4" fill="#9FE8FF" />
        <rect x="14" y="22" width="2" height="4" fill="#9FE8FF" />
        <rect x="11" y="14" width="6" height="5" fill="#F0435A" />
        <rect x="12" y="16" width="1" height="1" fill="#FFD36B" />
        <rect x="15" y="16" width="1" height="1" fill="#FFD36B" />
        <rect x="29" y="18" width="6" height="5" fill="#F0435A" />
        <rect x="30" y="20" width="1" height="1" fill="#FFD36B" />
        <rect x="33" y="20" width="1" height="1" fill="#FFD36B" />
        <rect x="21" y="12" width="6" height="5" fill="#F0435A" />
      </svg>
    `,
    cards: `
      <svg class="shot-placeholder__svg" viewBox="0 0 48 64" shape-rendering="crispEdges" aria-hidden="true">
        <rect width="48" height="64" fill="#0B0F1A" />
        <rect x="10" y="7" width="28" height="5" fill="#FFD36B" />
        <rect x="12" y="9" width="24" height="1" fill="#0B0F1A" />
        <rect x="4" y="18" width="12" height="26" fill="#19233C" />
        <rect x="4" y="18" width="12" height="2" fill="#9FE8FF" />
        <rect x="4" y="42" width="12" height="2" fill="#9FE8FF" />
        <rect x="8" y="24" width="4" height="6" fill="#9FE8FF" />
        <rect x="6" y="34" width="8" height="2" fill="#E8EBEF" />
        <rect x="18" y="15" width="12" height="30" fill="#223052" />
        <rect x="18" y="15" width="12" height="2" fill="#FFD36B" />
        <rect x="18" y="43" width="12" height="2" fill="#FFD36B" />
        <rect x="22" y="22" width="4" height="7" fill="#FFD36B" />
        <rect x="21" y="25" width="6" height="4" fill="#F0435A" />
        <rect x="20" y="34" width="8" height="2" fill="#FFF0B8" />
        <rect x="21" y="38" width="6" height="2" fill="#FFD36B" />
        <rect x="32" y="18" width="12" height="26" fill="#19233C" />
        <rect x="32" y="18" width="12" height="2" fill="#F0435A" />
        <rect x="32" y="42" width="12" height="2" fill="#F0435A" />
        <rect x="36" y="24" width="4" height="6" fill="#F0435A" />
        <rect x="34" y="34" width="8" height="2" fill="#E8EBEF" />
        <rect x="8" y="52" width="32" height="4" fill="#12192B" />
        <rect x="9" y="53" width="22" height="2" fill="#9FE8FF" />
      </svg>
    `,
    boss: `
      <svg class="shot-placeholder__svg" viewBox="0 0 48 64" shape-rendering="crispEdges" aria-hidden="true">
        <rect width="48" height="64" fill="#0B0F1A" />
        <rect x="6" y="6" width="36" height="5" fill="#19233C" />
        <rect x="7" y="7" width="26" height="3" fill="#F0435A" />
        <rect x="14" y="16" width="20" height="14" fill="#69F0AE" />
        <rect x="12" y="20" width="24" height="10" fill="#1F7A4D" />
        <rect x="15" y="18" width="18" height="10" fill="#69F0AE" />
        <rect x="17" y="21" width="4" height="3" fill="#0B0F1A" />
        <rect x="27" y="21" width="4" height="3" fill="#0B0F1A" />
        <rect x="18" y="22" width="2" height="1" fill="#F0435A" />
        <rect x="28" y="22" width="2" height="1" fill="#F0435A" />
        <rect x="19" y="26" width="10" height="2" fill="#0B0F1A" />
        <rect x="14" y="34" width="3" height="4" fill="#69F0AE" />
        <rect x="24" y="37" width="3" height="4" fill="#69F0AE" />
        <rect x="33" y="33" width="3" height="4" fill="#69F0AE" />
        <rect x="22" y="49" width="4" height="6" fill="#E8EBEF" />
        <rect x="22" y="47" width="4" height="2" fill="#FFD36B" />
        <rect x="8" y="57" width="32" height="3" fill="#19233C" />
      </svg>
    `
  };

  function getScreenshotsList() {
    if (Array.isArray(CONFIG.screenshots) && CONFIG.screenshots.length > 0) {
      return CONFIG.screenshots;
    }
    return [
      {
        id: 'combat',
        src: './assets/screen-1.jpg',
        titleEs: 'DEFIENDE LA HOGUERA',
        titleEn: 'DEFEND THE CAMPFIRE',
        subtitleEs: 'Aguanta oleadas infinitas y protege la luz en la oscuridad',
        subtitleEn: 'Survive endless waves and protect the light in the dark'
      },
      {
        id: 'cards',
        src: './assets/screen-2.jpg',
        titleEs: 'CARTAS DE HABILIDADES',
        titleEn: 'SKILL CARDS',
        subtitleEs: 'Elige mejoras pixel art y armas al subir de nivel',
        subtitleEn: 'Pick pixel-art upgrades and weapons as you level up'
      },
      {
        id: 'boss',
        src: './assets/screen-3.jpg',
        titleEs: 'COMBOS Y CAOS NOCTURNO',
        titleEn: 'COMBOS & NIGHT CHAOS',
        subtitleEs: 'Desata habilidades, combos masivos y sobrevive a la horda',
        subtitleEn: 'Unleash skills, massive combos, and survive the horde'
      }
    ];
  }

  function renderScreenshotFallback(media, item) {
    const svgMarkup = SCREENSHOT_SVGS[item.id] || SCREENSHOT_SVGS.combat;
    media.innerHTML = `<div class="shot-placeholder">${svgMarkup}</div>`;
  }

  function initScreenshotsGallery() {
    const track = document.getElementById('screenshots-gallery');
    if (!track) return;

    const items = getScreenshotsList();
    track.innerHTML = '';

    items.forEach((item, idx) => {
      const card = document.createElement('article');
      card.className = 'shot-card';
      card.dataset.shotIndex = String(idx);

      const media = document.createElement('div');
      media.className = 'shot-card__media';

      const src = (item.src || '').trim();
      if (src) {
        const trigger = document.createElement('button');
        trigger.type = 'button';
        trigger.className = 'shot-card__trigger';
        trigger.setAttribute('aria-label', currentLang === 'en' ? item.titleEn : item.titleEs);

        const img = document.createElement('img');
        img.className = 'shot-card__img';
        img.src = encodeURI(src);
        img.alt = currentLang === 'en' ? item.titleEn : item.titleEs;
        img.loading = 'lazy';
        img.decoding = 'async';

        img.addEventListener('error', () => {
          renderScreenshotFallback(media, item);
        });

        trigger.addEventListener('click', () => {
          openLightbox(
            encodeURI(src),
            currentLang === 'en' ? item.titleEn : item.titleEs
          );
        });

        trigger.appendChild(img);
        media.appendChild(trigger);
      } else {
        renderScreenshotFallback(media, item);
      }

      const caption = document.createElement('div');
      caption.className = 'shot-card__caption';
      caption.innerHTML = `
        <h3 class="shot-card__title" data-shot-title></h3>
        <p class="shot-card__sub" data-shot-sub></p>
      `;

      card.appendChild(media);
      card.appendChild(caption);
      track.appendChild(card);
    });

    updateGalleryText();
  }

  function updateGalleryText() {
    const items = getScreenshotsList();
    document.querySelectorAll('.shot-card').forEach((card) => {
      const idx = Number(card.dataset.shotIndex);
      const item = items[idx];
      if (!item) return;

      const titleEl = card.querySelector('[data-shot-title]');
      const subEl = card.querySelector('[data-shot-sub]');
      const imgEl = card.querySelector('.shot-card__img');
      const triggerEl = card.querySelector('.shot-card__trigger');

      const title = currentLang === 'en' ? item.titleEn : item.titleEs;
      const sub = currentLang === 'en' ? item.subtitleEn : item.subtitleEs;

      if (titleEl) titleEl.textContent = title;
      if (subEl) subEl.textContent = sub;
      if (imgEl) imgEl.alt = title;
      if (triggerEl) triggerEl.setAttribute('aria-label', title);
    });
  }

  /* Lightbox */
  function openLightbox(src, caption) {
    const box = document.getElementById('lightbox');
    const img = document.getElementById('lightbox-img');
    const cap = document.getElementById('lightbox-caption');
    if (!box || !img || !cap) return;

    img.src = src;
    img.alt = caption;
    cap.textContent = caption;
    box.hidden = false;
  }

  function initLightbox() {
    const box = document.getElementById('lightbox');
    const closeBtn = document.getElementById('lightbox-close');
    if (!box) return;

    const close = () => {
      box.hidden = true;
    };

    if (closeBtn) closeBtn.addEventListener('click', close);
    box.addEventListener('click', (e) => {
      if (e.target === box) close();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !box.hidden) close();
    });
  }

  /* ------------------------------------------------------------------------
     4. Changelog List (Dynamic from config.js)
     ------------------------------------------------------------------------ */
  function renderChangelog() {
    const list = document.getElementById('changelog-list');
    if (!list) return;

    const entries = Array.isArray(CONFIG.changelog) ? CONFIG.changelog : [];
    list.innerHTML = '';

    entries.forEach((entry) => {
      const text =
        typeof entry === 'string'
          ? entry
          : entry[currentLang] || entry.es || entry.en || '';
      if (!text) return;

      const li = document.createElement('li');
      li.className = 'changelog-list__item';

      const bullet = document.createElement('span');
      bullet.className = 'changelog-list__bullet';
      bullet.setAttribute('aria-hidden', 'true');

      const span = document.createElement('span');
      span.textContent = text;

      li.appendChild(bullet);
      li.appendChild(span);
      list.appendChild(li);
    });
  }

  /* ------------------------------------------------------------------------
     5. Feedback Form (Web3Forms + Automatic Copy / Mailto Fallback)
     ------------------------------------------------------------------------ */
  function getChoiceLabel(group, value) {
    const map = {
      difficulty: {
        easy: t('diffEasy'),
        fair: t('diffFair'),
        hard: t('diffHard')
      },
      performance: {
        smooth: t('perfSmooth'),
        'slight-lag': t('perfLag'),
        crash: t('perfCrash')
      }
    };
    return (map[group] && map[group][value]) || (currentLang === 'en' ? 'Not specified' : 'No especificado');
  }

  function buildFormattedReport(data) {
    const isEn = currentLang === 'en';
    const lines = [
      `=== NOCTRA FEEDBACK (${CONFIG.version || 'Beta 0.1'}) ===`,
      `Tester: ${data.name || (isEn ? 'Anonymous' : 'Anónimo')}`,
      `${isEn ? 'Device' : 'Celular'}: ${data.device || (isEn ? 'Not specified' : 'No especificado')}`,
      `${isEn ? 'Difficulty' : 'Dificultad'}: ${data.difficultyLabel}`,
      `${isEn ? 'Performance' : 'Rendimiento'}: ${data.performanceLabel}`,
      '',
      `${isEn ? 'Bugs / Issues' : 'Errores o bugs'}:`,
      data.bugs || (isEn ? 'None reported' : 'Ninguno reportado'),
      '',
      `${isEn ? 'Ideas / Improvements' : 'Mejoras o sugerencias'}:`,
      data.ideas || (isEn ? 'None' : 'Ninguna')
    ];
    return lines.join('\n');
  }

  function copyTextToClipboard(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).then(() => true).catch(() => legacyCopy(text));
    }
    return Promise.resolve(legacyCopy(text));
  }

  function legacyCopy(text) {
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.focus();
      ta.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(ta);
      return ok;
    } catch (_) {
      return false;
    }
  }

  function renderFeedbackStatus(type, title, text, reportText) {
    const box = document.getElementById('feedback-status');
    if (!box) return;

    box.className = 'feedback-status feedback-status--' + type;
    box.innerHTML = '';

    const h3 = document.createElement('h3');
    h3.className = 'feedback-status__title';
    h3.textContent = title;
    box.appendChild(h3);

    const p = document.createElement('p');
    p.className = 'feedback-status__text';
    p.textContent = text;
    box.appendChild(p);

    if (reportText) {
      const pre = document.createElement('pre');
      pre.className = 'feedback-preview';
      pre.textContent = reportText;
      box.appendChild(pre);

      const actions = document.createElement('div');
      actions.className = 'feedback-fallback-actions';

      const copyBtn = document.createElement('button');
      copyBtn.type = 'button';
      copyBtn.className = 'btn btn--gold btn--sm';
      copyBtn.textContent = t('copyReportBtn');

      const mailLink = document.createElement('a');
      mailLink.className = 'btn btn--cyan btn--sm';
      mailLink.textContent = t('mailtoBtn');
      const subject = encodeURIComponent(`NOCTRA Feedback (${CONFIG.version || 'Beta 0.1'})`);
      const body = encodeURIComponent(reportText);
      mailLink.href = `mailto:${CONFIG.contactEmail || 'contacto@noctragame.com'}?subject=${subject}&body=${body}`;

      const toast = document.createElement('div');
      toast.className = 'copy-toast';
      toast.hidden = true;

      copyBtn.addEventListener('click', () => {
        copyTextToClipboard(reportText).then((ok) => {
          toast.hidden = false;
          toast.textContent = ok ? t('copiedToast') : t('copyFailedToast');
        });
      });

      actions.appendChild(copyBtn);
      actions.appendChild(mailLink);
      box.appendChild(actions);
      box.appendChild(toast);
    }

    box.hidden = false;
    box.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  function initFeedbackForm() {
    const form = document.getElementById('feedback-form');
    if (!form) return;

    form.querySelectorAll('[data-choice-group]').forEach((groupEl) => {
      const groupName = groupEl.getAttribute('data-choice-group');
      const hiddenInput = document.getElementById('fb-' + groupName);
      const buttons = groupEl.querySelectorAll('[data-choice-value]');

      buttons.forEach((btn) => {
        btn.addEventListener('click', () => {
          const val = btn.getAttribute('data-choice-value');
          const wasPressed = btn.getAttribute('aria-pressed') === 'true';

          buttons.forEach((b) => b.setAttribute('aria-pressed', 'false'));

          if (wasPressed) {
            if (hiddenInput) hiddenInput.value = '';
          } else {
            btn.setAttribute('aria-pressed', 'true');
            if (hiddenInput) hiddenInput.value = val;
          }
        });
      });
    });

    form.addEventListener('submit', async (e) => {
      e.preventDefault();

      const name = (document.getElementById('fb-name').value || '').trim();
      const device = (document.getElementById('fb-device').value || '').trim();
      const difficulty = (document.getElementById('fb-difficulty').value || '').trim();
      const performance = (document.getElementById('fb-performance').value || '').trim();
      const bugs = (document.getElementById('fb-bugs').value || '').trim();
      const ideas = (document.getElementById('fb-ideas').value || '').trim();

      if (!difficulty && !performance && !bugs && !ideas) {
        renderFeedbackStatus('error', t('fbEmptyTitle'), t('fbEmptyText'));
        return;
      }

      const payloadData = {
        name,
        device,
        difficulty,
        performance,
        difficultyLabel: getChoiceLabel('difficulty', difficulty),
        performanceLabel: getChoiceLabel('performance', performance),
        bugs,
        ideas
      };

      const formattedReport = buildFormattedReport(payloadData);
      const accessKey = (CONFIG.web3formsAccessKey || '').trim();

      if (!accessKey) {
        renderFeedbackStatus(
          'fallback',
          t('fbFallbackTitle'),
          t('fbFallbackText'),
          formattedReport
        );
        return;
      }

      const submitBtn = document.getElementById('fb-submit-btn');
      const submitLabel = submitBtn.querySelector('span');
      submitBtn.disabled = true;
      if (submitLabel) submitLabel.textContent = t('submittingBtn');

      try {
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json'
          },
          body: JSON.stringify({
            access_key: accessKey,
            subject: `NOCTRA Beta Feedback (${CONFIG.version || 'Beta 0.1'})`,
            from_name: name || 'NOCTRA Beta Tester',
            version: CONFIG.version || 'Beta 0.1',
            device: device || 'Not specified',
            difficulty: payloadData.difficultyLabel,
            performance: payloadData.performanceLabel,
            bugs: bugs || 'None',
            ideas: ideas || 'None',
            message: formattedReport
          })
        });

        const result = await res.json();
        if (res.ok && result.success) {
          form.reset();
          form.querySelectorAll('.choice-btn').forEach((b) => b.setAttribute('aria-pressed', 'false'));
          document.getElementById('fb-difficulty').value = '';
          document.getElementById('fb-performance').value = '';
          renderFeedbackStatus('success', t('fbSuccessTitle'), t('fbSuccessText'));
        } else {
          renderFeedbackStatus(
            'fallback',
            t('fbErrorFallbackTitle'),
            t('fbErrorFallbackText'),
            formattedReport
          );
        }
      } catch (_) {
        renderFeedbackStatus(
          'fallback',
          t('fbErrorFallbackTitle'),
          t('fbErrorFallbackText'),
          formattedReport
        );
      } finally {
        submitBtn.disabled = false;
        if (submitLabel) submitLabel.textContent = t('submitBtn');
      }
    });
  }

  /* ------------------------------------------------------------------------
     6. Lightweight 16-Bit Nocturnal Sky Canvas (Stars + Rising Campfire Embers)
     ------------------------------------------------------------------------ */
  function initNightSky() {
    const canvas = document.getElementById('sky-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = 0;
    let height = 0;
    const stars = [];
    const embers = [];

    function resize() {
      const scale = 2;
      width = Math.max(160, Math.floor(window.innerWidth / scale));
      height = Math.max(240, Math.floor(window.innerHeight / scale));
      canvas.width = width;
      canvas.height = height;

      stars.length = 0;
      const starCount = Math.min(64, Math.floor((width * height) / 2800));
      for (let i = 0; i < starCount; i++) {
        stars.push({
          x: Math.floor(Math.random() * width),
          y: Math.floor(Math.random() * (height * 0.78)),
          size: Math.random() > 0.82 ? 2 : 1,
          phase: Math.random() * Math.PI * 2,
          speed: 0.02 + Math.random() * 0.04,
          color: Math.random() > 0.72 ? '#9FE8FF' : '#E8EBEF'
        });
      }

      embers.length = 0;
      const emberCount = Math.min(18, Math.max(8, Math.floor(width / 42)));
      for (let i = 0; i < emberCount; i++) {
        embers.push(createEmber(true));
      }
    }

    function createEmber(randomY) {
      return {
        x: Math.random() * width,
        y: randomY ? height * (0.55 + Math.random() * 0.45) : height + Math.random() * 12,
        vy: 0.18 + Math.random() * 0.28,
        drift: (Math.random() - 0.5) * 0.15,
        size: Math.random() > 0.7 ? 2 : 1,
        color: Math.random() > 0.45 ? '#FFD36B' : '#F0435A',
        life: 0.4 + Math.random() * 0.6
      };
    }

    function drawFrame() {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        s.phase += s.speed;
        const alpha = 0.25 + (Math.sin(s.phase) > 0 ? 0.55 : 0.12);
        ctx.globalAlpha = alpha;
        ctx.fillStyle = s.color;
        ctx.fillRect(s.x, s.y, s.size, s.size);
      }

      for (let i = 0; i < embers.length; i++) {
        const em = embers[i];
        if (!reducedMotion) {
          em.y -= em.vy;
          em.x += em.drift;
          if (em.y < height * 0.35) {
            embers[i] = createEmber(false);
            continue;
          }
        }
        const fade = Math.max(0, Math.min(0.75, (em.y - height * 0.35) / (height * 0.45)));
        ctx.globalAlpha = fade * em.life;
        ctx.fillStyle = em.color;
        ctx.fillRect(Math.floor(em.x), Math.floor(em.y), em.size, em.size);
      }

      ctx.globalAlpha = 1;
    }

    resize();
    drawFrame();

    window.addEventListener('resize', () => {
      resize();
      drawFrame();
    });

    if (!reducedMotion) {
      let lastTime = 0;
      const frameInterval = 1000 / 20;
      function loop(now) {
        if (!document.hidden && now - lastTime >= frameInterval) {
          lastTime = now;
          drawFrame();
        }
        window.requestAnimationFrame(loop);
      }
      window.requestAnimationFrame(loop);
    }
  }

  /* ------------------------------------------------------------------------
     Dynamic UPDATES / NEWS Section (consumes ./api/news.json + local fallback)
     ------------------------------------------------------------------------ */
  let cachedNewsItems = [
    {
      id: 'v1-2-0-hospital-escape',
      version: 'v1.2.0',
      date: '2026-12-27',
      tag: 'MAJOR UPDATE',
      localImage: './assets/branding/news-strainzero.png',
      image: './assets/branding/news-strainzero.png',
      titleEs: 'Escape del Hospital & Strain Zero',
      titleEn: 'Hospital Escape & Strain Zero',
      summaryEs:
        'Descenso de 10 pisos sin linterna, arquitectura real de hospital con barricadas y camillas, puzzle de códigos (// ENTER CODE \\\\), cámara destrozada de Strain Zero, huida en el Parking Lot y sistema de actualizaciones dentro del juego.',
      summaryEn:
        '10-floor descent with no flashlight, real hospital architecture with barricades and gurneys, security code puzzle (// ENTER CODE \\\\), shattered Strain Zero containment lab, Parking Lot escape, and live in-game updates.',
      highlightsEs: [
        'Nivel 3 completo: 8 planos arquitectónicos únicos (8F–1F) con habitaciones, quirófanos, urgencias, UCI y cuartos de servidores.',
        'Puzzle de código aleatorio de 4 dígitos (// ENTER CODE \\\\) en 4 terminales y teclado pixel art 16-bit en el Piso 1F.',
        'Laboratorio B1 de Strain Zero con tanque destrozado, rastro verde mutágeno y diálogo dinámico del héroe.',
        'Estacionamiento subterráneo B2 con horda intensa y huida en la camioneta de escape.',
        'Logo oficial de NOCTRA, pantalla de carga animada y actualizaciones OTA dentro del juego.'
      ],
      highlightsEn: [
        'Full Level 3: 8 unique hospital floorplans (8F–1F) with patient wards, operating rooms, ER, ICU, and server bays.',
        'Randomized 4-digit security code puzzle (// ENTER CODE \\\\) across 4 terminals and a 16-bit pixel keypad on Floor 1F.',
        'B1 Strain Zero Laboratory with the shattered containment tank, glowing green ooze trail, and dynamic hero dialogue.',
        'B2 Underground Parking climax horde and escape pickup truck extraction.',
        'Official NOCTRA logo, animated loading screen, and in-game OTA update system.'
      ]
    },
    {
      id: 'v1-1-0-hospital-rooftop',
      version: 'v1.1.0',
      date: '2026-12-25',
      tag: 'NEW LEVEL',
      localImage: './assets/branding/news-rooftop.png',
      image: './assets/branding/news-rooftop.png',
      titleEs: 'Apagón en la Azotea + Cinemática Aérea',
      titleEn: 'Rooftop Blackout + Aerial Cutscene',
      summaryEs:
        'Cinemática del helicóptero con retratos dinámicos de los 9 héroes, choque en la azotea del hospital, oscuridad total bajo el faro rojo de la antena gigante, 3 generadores con gasolina 1:1 y mecánica anti-camper de 5 segundos.',
      summaryEn:
        'Helicopter aerial cutscene with dynamic portraits for all 9 heroes, hospital rooftop crash landing, total darkness under the giant red antenna beacon, 3 generators with strict 1:1 fuel logic, and the 5-second anti-camper mechanic.',
      highlightsEs: [
        'Cinemática aérea animada a 60 FPS al completar Nivel 1 con diálogos RPG de los 9 personajes jugables.',
        'Nivel 2: Azotea del Hospital en forma de Π, linterna rota y pulso global rojo de la antena.',
        'Sistema estricto 1 bidón = 1 generador (60 s acumulables) y nuevo final entrando por la puerta de la caseta.',
        'Dificultad elevada con Corredores, Brutos resistentes y horda anti-camper al quedarse 5 segundos quieto.'
      ],
      highlightsEn: [
        '60 FPS animated helicopter cutscene after Level 1 with dynamic RPG dialogues for all 9 playable heroes.',
        'Level 2: Π-shaped Hospital Rooftop with broken flashlight and full-map red antenna alarm pulse.',
        'Strict 1 jerrycan = 1 generator logic (60s cumulative fueling) and stairwell door unlock escape ending.',
        'Raised difficulty featuring Sprinters, knockback-resistant Brutes, and 5-second anti-camper ambush hordes.'
      ]
    },
    {
      id: 'v1-0-0-outbreak-launch',
      version: 'v1.0.0',
      date: '2026-12-20',
      tag: 'LAUNCH',
      localImage: './assets/branding/banner-hero.png',
      image: './assets/branding/banner-hero.png',
      titleEs: 'El Brote & Tienda del Mercader',
      titleEn: 'The Outbreak & Merchant Shop',
      summaryEs: 'Lanzamiento inicial con Nivel 1, modo Survival, 9 héroes jugables, sistema de armas y máquina Gachapon.',
      summaryEn: 'Initial launch with Level 1, endless Survival mode, 9 playable heroes, Armory weapon system, and Gachapon machine.',
      highlightsEs: [
        'Nivel 1 ("El Brote"): mantén viva la fogata 3:30 minutos hasta el rescate en helicóptero.',
        'Modo Supervivencia infinito con oleadas progresivas y jefes cada 20 niveles.',
        '9 héroes desbloqueables con ultimates exclusivas, Armería en pared de madera, Sobres de armas y Gachapon.'
      ],
      highlightsEn: [
        'Level 1 ("The Outbreak"): keep the campfire burning for 3:30 until helicopter extraction.',
        'Endless Survival mode with escalating waves and bosses every 20 player levels.',
        '9 unlockable heroes with unique ultimates, Wooden Wall Armory, Weapon Packs, and Gachapon.'
      ]
    }
  ];

  function escapeNewsHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function resolveNewsImg(item) {
    return item.localImage || item.image || './assets/branding/banner-hero.png';
  }

  function renderUpdatesSection() {
    const featuredSlot = document.getElementById('featured-update-slot');
    const historyGrid = document.getElementById('updates-history-grid');
    if (!featuredSlot || !historyGrid || !cachedNewsItems.length) return;

    const isEn = currentLang === 'en';
    const featured = cachedNewsItems[0];
    const history = cachedNewsItems.slice(1);
    const apkHref = CONFIG.apkDownloadUrl || './downloads/NOCTRA-v1.2.0.apk';
    const apkFile = CONFIG.apkFileName || 'NOCTRA-v1.2.0.apk';

    const fTitle = isEn ? featured.titleEn : featured.titleEs;
    const fSummary = isEn ? featured.summaryEn : featured.summaryEs;
    const fHighlights = (isEn ? featured.highlightsEn : featured.highlightsEs) || [];

    featuredSlot.innerHTML = `
      <article class="pixel-panel featured-update">
        <div class="featured-update__media">
          <img
            class="featured-update__img"
            src="${escapeNewsHtml(resolveNewsImg(featured))}"
            alt="${escapeNewsHtml(fTitle)}"
          />
          <span class="pixel-badge pixel-badge--gold featured-update__badge">${escapeNewsHtml(featured.tag)}</span>
        </div>
        <div class="featured-update__content">
          <div class="featured-update__meta">
            <span class="pixel-badge">${escapeNewsHtml(featured.version)}</span>
            <span class="updates-date">${escapeNewsHtml(featured.date)}</span>
          </div>
          <h3 class="featured-update__title">${escapeNewsHtml(fTitle)}</h3>
          <p class="featured-update__summary">${escapeNewsHtml(fSummary)}</p>
          <div class="featured-update__notes-label">${escapeNewsHtml(t('patchNotesLabel'))}</div>
          <ul class="featured-update__list">
            ${fHighlights.map((h) => `<li>${escapeNewsHtml(h)}</li>`).join('')}
          </ul>
          <div class="featured-update__cta">
            <a class="btn btn--gold" href="${escapeNewsHtml(apkHref)}" download="${escapeNewsHtml(apkFile)}">
              ${escapeNewsHtml(t('downloadApkShort'))} ${escapeNewsHtml(CONFIG.version || featured.version)} (${escapeNewsHtml(CONFIG.apkSize || '')})
            </a>
          </div>
        </div>
      </article>
    `;

    historyGrid.innerHTML = history
      .map((item) => {
        const title = isEn ? item.titleEn : item.titleEs;
        const summary = isEn ? item.summaryEn : item.summaryEs;
        const highlights = (isEn ? item.highlightsEn : item.highlightsEs) || [];
        return `
          <article class="pixel-card update-card">
            <div class="update-card__media">
              <img
                class="update-card__img"
                src="${escapeNewsHtml(resolveNewsImg(item))}"
                alt="${escapeNewsHtml(title)}"
              />
            </div>
            <div class="update-card__body">
              <div class="update-card__meta">
                <span class="pixel-badge pixel-badge--danger">${escapeNewsHtml(item.tag)}</span>
                <span class="pixel-badge">${escapeNewsHtml(item.version)}</span>
                <span class="updates-date">${escapeNewsHtml(item.date)}</span>
              </div>
              <h4 class="update-card__title">${escapeNewsHtml(title)}</h4>
              <p class="update-card__summary">${escapeNewsHtml(summary)}</p>
              <details class="update-card__details">
                <summary>${escapeNewsHtml(t('patchNotesLabel'))}</summary>
                <ul class="update-card__list">
                  ${highlights.map((h) => `<li>${escapeNewsHtml(h)}</li>`).join('')}
                </ul>
              </details>
            </div>
          </article>
        `;
      })
      .join('');
  }

  function initUpdatesSection() {
    renderUpdatesSection();
    const url = (CONFIG.newsApiUrl || './api/news.json') + '?t=' + Date.now();
    fetch(url, { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          cachedNewsItems = data;
          renderUpdatesSection();
        }
      })
      .catch(() => {
        // Keep clean embedded fallback if served offline/file://
      });
  }

  /* ------------------------------------------------------------------------
     Bootstrap
     ------------------------------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', () => {
    const page = document.body.getAttribute('data-page');

    initLanguageToggle();
    initNightSky();

    if (page === 'home') {
      initHeroVideo();
      initUpdatesSection();
      initScreenshotsGallery();
      initLightbox();
      initFeedbackForm();
    }

    applyTranslations();
  });
})();
