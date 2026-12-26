/**
 * NOCTRA — App Controller (Vanilla ES6, zero build steps)
 * Maneja i18n (ES/EN), carga dinámica desde config.js, tráiler 9:16 con fallback,
 * galería con placeholders pixel art, envío de feedback y fondo nocturno ligero.
 */
(function () {
  'use strict';

  const CONFIG = window.NOCTRA_CONFIG || {
    version: 'Beta 0.1',
    versionCode: 1,
    releaseDate: 'Diciembre 2026',
    releaseDateEn: 'December 2026',
    apkSize: '~25 MB',
    androidMin: 'Android 8.0+',
    apkDownloadUrl: '#',
    trailerLocalPath: 'assets/trailer.mp4',
    youtubeTrailerId: '',
    web3formsAccessKey: '',
    contactEmail: 'contacto@noctragame.com',
    screenshots: [],
    changelog: []
  };

  const STORAGE_LANG_KEY = 'noctra_lang';

  const I18N = {
    es: {
      pageTitleHome: 'NOCTRA — Beta Oficial Android',
      pageTitlePrivacy: 'Política de Privacidad — NOCTRA',
      heroKicker: 'ARCADE PIXEL ART 16-BIT • ANDROID',
      heroSubtitle: 'La noche no perdona. Protege la fogata, elige cartas de poder y sobrevive hasta el rescate.',
      downloadCta: 'DESCARGAR APK (ANDROID)',
      feedbackCta: 'Enviar Feedback',
      howToInstallCta: 'Cómo instalar',
      heroNotice: 'Versión de prueba cerrada para amigos y testers',
      mediaTitle: 'Gameplay y Capturas',
      mediaBadge: 'VERTICAL 9:16',
      shotsTitle: 'Capturas de pantalla',
      shotsSwipeHint: 'DESLIZA →',
      trailerComingSoon: 'TRÁILER PRÓXIMAMENTE',
      trailerComingSub: 'Estamos grabando gameplay nocturno en 16-bit. ¡Muy pronto aquí!',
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
      pageTitleHome: 'NOCTRA — Official Android Beta',
      pageTitlePrivacy: 'Privacy Policy — NOCTRA',
      heroKicker: '16-BIT PIXEL ART ARCADE • ANDROID',
      heroSubtitle: 'The night shows no mercy. Guard the campfire, draft skill cards, and survive until rescue.',
      downloadCta: 'DOWNLOAD APK (ANDROID)',
      feedbackCta: 'Send Feedback',
      howToInstallCta: 'How to install',
      heroNotice: 'Closed beta test build for friends & testers',
      mediaTitle: 'Gameplay & Screenshots',
      mediaBadge: 'VERTICAL 9:16',
      shotsTitle: 'Screenshots',
      shotsSwipeHint: 'SWIPE →',
      trailerComingSoon: 'TRAILER COMING SOON',
      trailerComingSub: 'Capturing crisp 16-bit night survival footage. Dropping very soon!',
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
  let trailerResolvedState = 'pending'; // 'youtube' | 'local' | 'fallback'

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

    // Update dynamic config-bound labels
    hydrateConfigBindings();

    if (page === 'home') {
      renderChangelog();
      updateTrailerFallbackCopy();
      updateGalleryText();
    }
  }

  function hydrateConfigBindings() {
    const versionText = CONFIG.version || 'Beta 0.1';
    document.querySelectorAll('[data-config="version"]').forEach((el) => {
      el.textContent = versionText;
    });

    const apkBtn = document.getElementById('apk-download-btn');
    if (apkBtn) {
      apkBtn.href = CONFIG.apkDownloadUrl || '#';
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
     2. Optional Brand Icon Upgrade (assets/icon.png if available)
     ------------------------------------------------------------------------ */
  function probeOptionalIcon() {
    const img = new Image();
    img.onload = () => {
      const slot = document.getElementById('brand-icon-slot');
      if (slot) {
        slot.innerHTML = '';
        const iconEl = document.createElement('img');
        iconEl.src = 'assets/icon.png';
        iconEl.alt = 'NOCTRA';
        slot.appendChild(iconEl);
      }
      const fav = document.getElementById('site-favicon');
      if (fav) {
        fav.type = 'image/png';
        fav.href = 'assets/icon.png';
      }
    };
    img.src = 'assets/icon.png';
  }

  /* ------------------------------------------------------------------------
     3. Vertical 9:16 Trailer Player (YouTube / Local MP4 / Pixel Fallback)
     ------------------------------------------------------------------------ */
  function renderTrailerFallback(container) {
    trailerResolvedState = 'fallback';
    container.innerHTML = `
      <div class="trailer-fallback">
        <svg class="trailer-fallback__art" viewBox="0 0 32 32" shape-rendering="crispEdges" aria-hidden="true">
          <!-- Estrellas -->
          <rect x="4" y="4" width="2" height="2" fill="#9FE8FF" />
          <rect x="25" y="5" width="2" height="2" fill="#FFD36B" />
          <rect x="14" y="3" width="1" height="1" fill="#E8EBEF" />
          <rect x="27" y="13" width="1" height="1" fill="#9FE8FF" />
          <!-- Luna -->
          <rect x="22" y="6" width="4" height="1" fill="#9FE8FF" />
          <rect x="21" y="7" width="3" height="4" fill="#9FE8FF" />
          <rect x="22" y="11" width="4" height="1" fill="#9FE8FF" />
          <!-- Suelo -->
          <rect x="2" y="25" width="28" height="4" fill="#19233C" />
          <rect x="2" y="25" width="28" height="1" fill="#2B3B63" />
          <!-- Fogata -->
          <rect x="15" y="11" width="2" height="2" fill="#FFD36B" />
          <rect x="14" y="13" width="4" height="3" fill="#F0435A" />
          <rect x="12" y="16" width="8" height="5" fill="#F0435A" />
          <rect x="13" y="17" width="6" height="4" fill="#FFD36B" />
          <rect x="15" y="19" width="2" height="2" fill="#FFF0B8" />
          <rect x="10" y="22" width="12" height="2" fill="#455D96" />
          <rect x="11" y="24" width="10" height="1" fill="#2B3B63" />
          <!-- Silueta héroe -->
          <rect x="6" y="19" width="3" height="3" fill="#9FE8FF" />
          <rect x="6" y="22" width="3" height="3" fill="#E8EBEF" />
          <!-- Ojos enemigos en la noche -->
          <rect x="23" y="20" width="2" height="1" fill="#F0435A" />
          <rect x="26" y="20" width="2" height="1" fill="#F0435A" />
        </svg>
        <div class="trailer-fallback__tag" id="trailer-fallback-tag">${t('trailerComingSoon')}</div>
        <p class="trailer-fallback__sub" id="trailer-fallback-sub">${t('trailerComingSub')}</p>
      </div>
    `;
  }

  function updateTrailerFallbackCopy() {
    if (trailerResolvedState !== 'fallback') return;
    const tag = document.getElementById('trailer-fallback-tag');
    const sub = document.getElementById('trailer-fallback-sub');
    if (tag) tag.textContent = t('trailerComingSoon');
    if (sub) sub.textContent = t('trailerComingSub');
  }

  function initTrailer() {
    const container = document.getElementById('trailer-container');
    if (!container) return;

    const ytId = (CONFIG.youtubeTrailerId || '').trim();
    if (ytId) {
      trailerResolvedState = 'youtube';
      const iframe = document.createElement('iframe');
      iframe.src =
        'https://www.youtube-nocookie.com/embed/' +
        encodeURIComponent(ytId) +
        '?rel=0&modestbranding=1&playsinline=1';
      iframe.title = 'NOCTRA Gameplay Trailer';
      iframe.allow =
        'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
      iframe.allowFullscreen = true;
      iframe.loading = 'lazy';
      container.innerHTML = '';
      container.appendChild(iframe);
      return;
    }

    // Mostrar fallback limpio primero para evitar parpadeos o errores si aún no existe el mp4
    renderTrailerFallback(container);

    const localPath = (CONFIG.trailerLocalPath || '').trim();
    if (!localPath) return;

    const probeVideo = document.createElement('video');
    probeVideo.controls = true;
    probeVideo.playsInline = true;
    probeVideo.setAttribute('playsinline', '');
    probeVideo.preload = 'metadata';
    probeVideo.style.position = 'absolute';
    probeVideo.style.width = '1px';
    probeVideo.style.height = '1px';
    probeVideo.style.opacity = '0';
    probeVideo.style.pointerEvents = 'none';
    probeVideo.setAttribute('aria-hidden', 'true');

    let settled = false;
    const activateVideo = () => {
      if (settled) return;
      settled = true;
      trailerResolvedState = 'local';
      probeVideo.removeAttribute('style');
      probeVideo.removeAttribute('aria-hidden');
      container.innerHTML = '';
      container.appendChild(probeVideo);
    };

    probeVideo.addEventListener('loadedmetadata', activateVideo);
    probeVideo.addEventListener('canplay', activateVideo);
    probeVideo.addEventListener('error', () => {
      if (settled) return;
      settled = true;
      probeVideo.remove();
    });

    container.appendChild(probeVideo);
    probeVideo.src = localPath;
  }

  /* ------------------------------------------------------------------------
     4. Screenshots Gallery with 16-Bit Pixel Art Fallbacks & Lightbox
     ------------------------------------------------------------------------ */
  const SCREENSHOT_SVGS = {
    combat: `
      <svg class="shot-placeholder__svg" viewBox="0 0 48 64" shape-rendering="crispEdges" aria-hidden="true">
        <rect width="48" height="64" fill="#0B0F1A" />
        <rect x="6" y="6" width="2" height="2" fill="#9FE8FF" />
        <rect x="38" y="9" width="2" height="2" fill="#FFD36B" />
        <rect x="20" y="5" width="1" height="1" fill="#E8EBEF" />
        <!-- Arena circular pixelada -->
        <rect x="8" y="34" width="32" height="20" fill="#12192B" />
        <rect x="12" y="32" width="24" height="24" fill="#19233C" />
        <!-- Fogata central -->
        <rect x="22" y="37" width="4" height="3" fill="#F0435A" />
        <rect x="21" y="40" width="6" height="5" fill="#F0435A" />
        <rect x="22" y="41" width="4" height="4" fill="#FFD36B" />
        <rect x="20" y="45" width="8" height="2" fill="#455D96" />
        <!-- Héroe + disparo cian -->
        <rect x="16" y="42" width="3" height="5" fill="#E8EBEF" />
        <rect x="16" y="40" width="3" height="2" fill="#9FE8FF" />
        <rect x="14" y="30" width="2" height="4" fill="#9FE8FF" />
        <rect x="14" y="22" width="2" height="4" fill="#9FE8FF" />
        <!-- Oleada enemigos arriba -->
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
        <!-- Título LEVEL UP -->
        <rect x="10" y="7" width="28" height="5" fill="#FFD36B" />
        <rect x="12" y="9" width="24" height="1" fill="#0B0F1A" />
        <!-- Carta 1 -->
        <rect x="4" y="18" width="12" height="26" fill="#19233C" />
        <rect x="4" y="18" width="12" height="2" fill="#9FE8FF" />
        <rect x="4" y="42" width="12" height="2" fill="#9FE8FF" />
        <rect x="8" y="24" width="4" height="6" fill="#9FE8FF" />
        <rect x="6" y="34" width="8" height="2" fill="#E8EBEF" />
        <!-- Carta 2 (Destacada dorada) -->
        <rect x="18" y="15" width="12" height="30" fill="#223052" />
        <rect x="18" y="15" width="12" height="2" fill="#FFD36B" />
        <rect x="18" y="43" width="12" height="2" fill="#FFD36B" />
        <rect x="22" y="22" width="4" height="7" fill="#FFD36B" />
        <rect x="21" y="25" width="6" height="4" fill="#F0435A" />
        <rect x="20" y="34" width="8" height="2" fill="#FFF0B8" />
        <rect x="21" y="38" width="6" height="2" fill="#FFD36B" />
        <!-- Carta 3 -->
        <rect x="32" y="18" width="12" height="26" fill="#19233C" />
        <rect x="32" y="18" width="12" height="2" fill="#F0435A" />
        <rect x="32" y="42" width="12" height="2" fill="#F0435A" />
        <rect x="36" y="24" width="4" height="6" fill="#F0435A" />
        <rect x="34" y="34" width="8" height="2" fill="#E8EBEF" />
        <!-- Barra inferior -->
        <rect x="8" y="52" width="32" height="4" fill="#12192B" />
        <rect x="9" y="53" width="22" height="2" fill="#9FE8FF" />
      </svg>
    `,
    boss: `
      <svg class="shot-placeholder__svg" viewBox="0 0 48 64" shape-rendering="crispEdges" aria-hidden="true">
        <rect width="48" height="64" fill="#0B0F1A" />
        <!-- Barra de vida jefe -->
        <rect x="6" y="6" width="36" height="5" fill="#19233C" />
        <rect x="7" y="7" width="26" height="3" fill="#F0435A" />
        <!-- Jefe Ácido -->
        <rect x="14" y="16" width="20" height="14" fill="#69F0AE" />
        <rect x="12" y="20" width="24" height="10" fill="#1F7A4D" />
        <rect x="15" y="18" width="18" height="10" fill="#69F0AE" />
        <rect x="17" y="21" width="4" height="3" fill="#0B0F1A" />
        <rect x="27" y="21" width="4" height="3" fill="#0B0F1A" />
        <rect x="18" y="22" width="2" height="1" fill="#F0435A" />
        <rect x="28" y="22" width="2" height="1" fill="#F0435A" />
        <rect x="19" y="26" width="10" height="2" fill="#0B0F1A" />
        <!-- Gotas ácidas -->
        <rect x="14" y="34" width="3" height="4" fill="#69F0AE" />
        <rect x="24" y="37" width="3" height="4" fill="#69F0AE" />
        <rect x="33" y="33" width="3" height="4" fill="#69F0AE" />
        <!-- Héroe abajo -->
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
        src: 'assets/screen-1.png',
        titleEs: 'Combate Nocturno',
        titleEn: 'Night Combat',
        subtitleEs: 'Protege la fogata de oleadas en la oscuridad',
        subtitleEn: 'Defend the campfire from waves in the dark'
      },
      {
        id: 'cards',
        src: 'assets/screen-2.png',
        titleEs: 'Cartas de Habilidades',
        titleEn: 'Skill Cards',
        subtitleEs: 'Elige mejoras pixel art al subir de nivel',
        subtitleEn: 'Pick pixel-art upgrades as you level up'
      },
      {
        id: 'boss',
        src: 'assets/screen-3.png',
        titleEs: 'Jefe Final',
        titleEn: 'Final Boss',
        subtitleEs: 'Enfrenta al Jefe Ácido y logra el rescate',
        subtitleEn: 'Face the Acid Boss and complete the rescue'
      }
    ];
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

      const svgMarkup = SCREENSHOT_SVGS[item.id] || SCREENSHOT_SVGS.combat;
      media.innerHTML = `
        <div class="shot-placeholder">
          <div class="shot-placeholder__hud">
            <span>NOCTRA</span>
            <span>0${idx + 1}/0${items.length}</span>
          </div>
          ${svgMarkup}
          <span class="shot-placeholder__tag" data-shot-tag>${t('shotPreviewTag')}</span>
        </div>
      `;

      const caption = document.createElement('div');
      caption.className = 'shot-card__caption';
      caption.innerHTML = `
        <h4 class="shot-card__title" data-shot-title></h4>
        <p class="shot-card__sub" data-shot-sub></p>
      `;

      card.appendChild(media);
      card.appendChild(caption);
      track.appendChild(card);

      // Sondear si la captura real ya existe en assets/
      if (item.src) {
        const probe = new Image();
        probe.onload = () => {
          const img = document.createElement('img');
          img.className = 'shot-card__img';
          img.src = item.src;
          img.alt = currentLang === 'en' ? item.titleEn : item.titleEs;
          img.loading = 'lazy';
          img.addEventListener('click', () => {
            openLightbox(
              item.src,
              currentLang === 'en' ? item.titleEn : item.titleEs
            );
          });
          media.innerHTML = '';
          media.appendChild(img);
        };
        probe.src = item.src;
      }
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
      const tagEl = card.querySelector('[data-shot-tag]');
      const imgEl = card.querySelector('.shot-card__img');

      const title = currentLang === 'en' ? item.titleEn : item.titleEs;
      const sub = currentLang === 'en' ? item.subtitleEn : item.subtitleEs;

      if (titleEl) titleEl.textContent = title;
      if (subEl) subEl.textContent = sub;
      if (tagEl) tagEl.textContent = t('shotPreviewTag');
      if (imgEl) imgEl.alt = title;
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
     5. Changelog List (Dynamic from config.js)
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
     6. Feedback Form (Web3Forms + Automatic Copy / Mailto Fallback)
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
      `${isEn ? 'Tester' : 'Tester'}: ${data.name || (isEn ? 'Anonymous' : 'Anónimo')}`,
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
      const subject = encodeURIComponent(`NOCTRA Feedback — ${CONFIG.version || 'Beta 0.1'}`);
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

    // Selectable pixel buttons for Difficulty and Performance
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

      // Si no hay Web3Forms access key, mostrar respaldo automático de copiar + mailto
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
     7. Lightweight 16-Bit Nocturnal Sky Canvas (Stars + Rising Campfire Embers)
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
      // Escala pixelada 1:2 para look retro nítido y consumo mínimo de CPU/GPU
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
      const frameInterval = 1000 / 20; // 20 FPS estilo 16-bit súper liviano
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
     Bootstrap
     ------------------------------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', () => {
    const page = document.body.getAttribute('data-page');

    initLanguageToggle();
    probeOptionalIcon();
    initNightSky();

    if (page === 'home') {
      initTrailer();
      initScreenshotsGallery();
      initLightbox();
      initFeedbackForm();
    }

    applyTranslations();
  });
})();
