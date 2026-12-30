/**
 * NOCTRA — App Controller (v1.2.6 • Vanilla ES6, zero build steps)
 * Maneja video Hero 9:16 con control de sonido, i18n (ES/EN), carrusel limpio 1-por-vista,
 * feed dinámico ./api/news.json con respaldo embebido, modal de feedback y cielo sutil.
 */
(function () {
  'use strict';

  const ASSET_VERSION = '1.2.6';

  const CONFIG = window.NOCTRA_CONFIG || {
    version: 'v1.2.6',
    versionCode: 8,
    releaseDate: '30 Diciembre 2026',
    releaseDateEn: 'December 30, 2026',
    apkSize: '37.4 MB',
    androidMin: 'Android 8.0+',
    apkDownloadUrl: './downloads/NOCTRA-v1.2.6.apk',
    apkFileName: 'NOCTRA-v1.2.6.apk',
    newsApiUrl: './api/news.json?v=1.2.6',
    updateBannerUrl: './assets/banner-update.gif?v=1.2.6',
    heroVideoPath: './assets/Animate_retro_pixel-art_ending_s…_6bb526f3_1080p.mp4',
    trailerLocalPath: './assets/Animate_retro_pixel-art_ending_s…_6bb526f3_1080p.mp4',
    web3formsAccessKey: '',
    contactEmail: 'contacto@noctragame.com',
    screenshots: []
  };

  const STORAGE_LANG_KEY = 'noctra_lang';

  const I18N = {
    es: {
      pageTitleHome: 'NOCTRA',
      pageTitlePrivacy: 'NOCTRA',
      navGameplay: 'CAPTURAS',
      navUpdates: 'UPDATES',
      navInstall: 'INSTALAR',
      heroBadge: 'ANDROID BETA · v1.2.6',
      heroHook: 'Sobrevive a la noche. 9 héroes, oscuridad total y terror pixel art 16-bit para Android.',
      downloadPrefix: 'DESCARGAR APK',
      heroSubmeta: 'Android 8.0+ · Actualizaciones automáticas dentro del juego',
      soundOff: '🔇 ACTIVAR SONIDO',
      soundOn: '🔊 SILENCIAR',
      gameplayTitle: 'CAPTURAS',
      gameplaySub: 'Gameplay real capturado en Android. Toca cualquier captura para ampliarla.',
      prevSlideLabel: 'Captura anterior',
      nextSlideLabel: 'Siguiente captura',
      updatesSectionTitle: 'UPDATES / NEWS',
      updatesSub: 'Novedades oficiales y notas de parche cargadas en vivo.',
      updatesHistoryTitle: 'HISTORIAL DE ACTUALIZACIONES',
      installTitle: 'CÓMO INSTALAR EN 3 PASOS',
      installSub: 'Instala el APK en menos de un minuto en cualquier celular Android.',
      step1Title: 'Descarga el APK',
      step1Body: 'Toca el botón dorado arriba y elige <strong>Descargar de todos modos</strong> si Chrome muestra un aviso estándar.',
      step2Title: 'Permite apps desconocidas',
      step2Body: 'Abre el archivo descargado y activa <strong>Instalar apps desconocidas</strong> para tu navegador la primera vez.',
      step3Title: 'Instala y juega',
      step3Body: 'Toca <strong>Instalar</strong> y listo. Las futuras actualizaciones se descargan automáticamente dentro del juego.',
      communityTitle: '¿Encontraste un bug o tienes sugerencias?',
      communityDesc: 'Envíanos tu reporte sin registro en menos de 30 segundos.',
      openFeedbackBtn: 'REPORTAR BUG / FEEDBACK',
      feedbackModalTitle: 'REPORTAR BUG / FEEDBACK',
      footerDownloadLink: 'Descargar APK',
      privacyLink: 'Política de Privacidad',
      footerHomeLink: 'Inicio',
      closeLabel: 'Cerrar',
      // Form fields
      fieldNameLabel: 'Tu nombre o apodo',
      fieldOptional: '(opcional)',
      fieldNamePlaceholder: 'Ej. Alex, Player1...',
      fieldDeviceLabel: 'Modelo de celular',
      fieldDevicePlaceholder: 'Ej. Samsung A54, Redmi Note 12...',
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
      submitBtn: 'ENVIAR REPORTE',
      submittingBtn: 'ENVIANDO...',
      // Feedback status messages
      fbEmptyTitle: 'FALTAN DATOS EN TU REPORTE',
      fbEmptyText: 'Selecciona al menos la dificultad, el rendimiento o escribe un comentario antes de enviar.',
      fbSuccessTitle: '¡REPORTE ENVIADO! GRACIAS POR PROBAR NOCTRA',
      fbSuccessText: 'Recibimos tu feedback correctamente. Lo revisaremos para la próxima actualización.',
      fbFallbackTitle: 'REPORTE LISTO PARA COMPARTIR',
      fbFallbackText: 'Puedes copiar tu reporte formateado o enviarlo por correo:',
      fbErrorFallbackTitle: 'NO SE PUDO CONECTAR AL SERVIDOR',
      fbErrorFallbackText: 'Aquí tienes tu reporte listo para copiar o enviar por correo:',
      copyReportBtn: 'COPIAR REPORTE',
      mailtoBtn: 'ABRIR CORREO',
      copiedToast: '✓ ¡Reporte copiado al portapapeles!',
      copyFailedToast: 'No se pudo copiar automáticamente; selecciona el texto de arriba.',
      // Privacy page
      backHome: '← VOLVER AL INICIO',
      privacyBadge: 'GOOGLE PLAY · DOCUMENTO OFICIAL',
      privacyTitle: 'Política de Privacidad',
      privacyAppLabel: 'Aplicación:',
      privacyDevLabel: 'Responsable:',
      privacyUpdatedLabel: 'Última actualización:',
      privSec1Title: '1. Información general',
      privSec1Body: 'Esta Política de Privacidad describe cómo <strong>NOCTRA Games</strong> maneja la información relacionada con el videojuego móvil <strong>NOCTRA</strong> (paquete <code>com.noctragame.app</code>) y su sitio web oficial.',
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
      privSec6Intro: 'Si tienes preguntas sobre esta Política de Privacidad, sobre la eliminación de datos de un reporte enviado o sobre NOCTRA, puedes escribirnos directamente a:',
      privContactEmailLabel: 'Correo electrónico:'
    },
    en: {
      pageTitleHome: 'NOCTRA',
      pageTitlePrivacy: 'NOCTRA',
      navGameplay: 'GAMEPLAY',
      navUpdates: 'UPDATES',
      navInstall: 'INSTALL',
      heroBadge: 'ANDROID BETA · v1.2.6',
      heroHook: 'Survive the night. 9 heroes, pitch-black survival horror in 16-bit pixel art for Android.',
      downloadPrefix: 'DOWNLOAD APK',
      heroSubmeta: 'Android 8.0+ · Automatic in-app updates',
      soundOff: '🔇 ENABLE SOUND',
      soundOn: '🔊 MUTE',
      gameplayTitle: 'GAMEPLAY',
      gameplaySub: 'Real Android gameplay screenshots. Tap any image to view fullscreen.',
      prevSlideLabel: 'Previous screenshot',
      nextSlideLabel: 'Next screenshot',
      updatesSectionTitle: 'UPDATES / NEWS',
      updatesSub: 'Official releases and live patch notes.',
      updatesHistoryTitle: 'UPDATE HISTORY',
      installTitle: 'INSTALL IN 3 STEPS',
      installSub: 'Install the APK in under a minute on any Android phone.',
      step1Title: 'Download the APK',
      step1Body: 'Tap the gold button above and choose <strong>Download anyway</strong> if Chrome shows a standard warning.',
      step2Title: 'Allow unknown apps',
      step2Body: 'Open the downloaded file and enable <strong>Install unknown apps</strong> for your browser the first time.',
      step3Title: 'Install & play',
      step3Body: 'Tap <strong>Install</strong> and play. Future updates download automatically inside the game.',
      communityTitle: 'Found a bug or have an idea?',
      communityDesc: 'Send us your report with no sign-up in under 30 seconds.',
      openFeedbackBtn: 'REPORT BUG / FEEDBACK',
      feedbackModalTitle: 'REPORT BUG / FEEDBACK',
      footerDownloadLink: 'Download APK',
      privacyLink: 'Privacy Policy',
      footerHomeLink: 'Home',
      closeLabel: 'Close',
      // Form fields
      fieldNameLabel: 'Your name or nickname',
      fieldOptional: '(optional)',
      fieldNamePlaceholder: 'e.g. Alex, Player1...',
      fieldDeviceLabel: 'Phone model',
      fieldDevicePlaceholder: 'e.g. Samsung A54, Redmi Note 12...',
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
      submitBtn: 'SEND REPORT',
      submittingBtn: 'SENDING...',
      // Feedback status messages
      fbEmptyTitle: 'ADD A BIT MORE INFO',
      fbEmptyText: 'Please pick at least a difficulty, performance rating, or write a quick note before sending.',
      fbSuccessTitle: 'REPORT SENT! THANKS FOR TESTING NOCTRA',
      fbSuccessText: 'We received your feedback and will use it to improve the next update.',
      fbFallbackTitle: 'REPORT READY TO SHARE',
      fbFallbackText: 'Copy your formatted report or send it via email:',
      fbErrorFallbackTitle: 'COULD NOT REACH SERVER',
      fbErrorFallbackText: 'Here is your formatted report ready to copy or send by email:',
      copyReportBtn: 'COPY REPORT',
      mailtoBtn: 'OPEN EMAIL',
      copiedToast: '✓ Report copied to clipboard!',
      copyFailedToast: 'Auto-copy unavailable; please copy the text box above.',
      // Privacy page
      backHome: '← BACK TO HOME',
      privacyBadge: 'GOOGLE PLAY · OFFICIAL POLICY',
      privacyTitle: 'Privacy Policy',
      privacyAppLabel: 'App:',
      privacyDevLabel: 'Developer:',
      privacyUpdatedLabel: 'Last updated:',
      privSec1Title: '1. Overview',
      privSec1Body: 'This Privacy Policy explains how <strong>NOCTRA Games</strong> handles information related to the mobile game <strong>NOCTRA</strong> (package <code>com.noctragame.app</code>) and its official website.',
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
      privSec6Intro: 'If you have questions about this Privacy Policy, requesting deletion of a submitted feedback report, or NOCTRA, reach us directly at:',
      privContactEmailLabel: 'Email:'
    }
  };

  let currentLang = getSavedLang();
  let isHeroSoundOn = false;
  let activeSlideIndex = 0;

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
    return CONFIG.releaseDate || '27 Diciembre 2026';
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /* ------------------------------------------------------------------------
     1. Language & Config Hydration
     ------------------------------------------------------------------------ */
  function updateAudioToggleLabel() {
    const btn = document.getElementById('hero-audio-toggle');
    if (!btn) return;
    btn.textContent = isHeroSoundOn ? t('soundOn') : t('soundOff');
    btn.setAttribute('aria-pressed', isHeroSoundOn ? 'true' : 'false');
  }

  function hydrateConfigBindings() {
    const versionText = CONFIG.version || 'v1.2.6';
    const sizeText = CONFIG.apkSize || '37.4 MB';
    const apkHref = CONFIG.apkDownloadUrl || './downloads/NOCTRA-v1.2.6.apk';
    const apkFile = CONFIG.apkFileName || 'NOCTRA-v1.2.6.apk';

    document.querySelectorAll('[data-config="version"]').forEach((el) => {
      el.textContent = versionText;
    });

    const heroBadge = document.getElementById('hero-badge');
    if (heroBadge) {
      heroBadge.textContent = `ANDROID BETA · ${versionText}`;
    }

    const apkBtn = document.getElementById('apk-download-btn');
    if (apkBtn) {
      apkBtn.href = apkHref;
      apkBtn.setAttribute('download', apkFile);
      apkBtn.removeAttribute('target');
    }

    const apkLabel = document.getElementById('apk-download-label');
    if (apkLabel) {
      apkLabel.textContent = `${t('downloadPrefix')} · ${versionText} (${sizeText})`;
    }

    const footerApk = document.getElementById('footer-apk-link');
    if (footerApk) {
      footerApk.href = apkHref;
      footerApk.setAttribute('download', apkFile);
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

    const prevBtn = document.getElementById('carousel-prev');
    const nextBtn = document.getElementById('carousel-next');
    if (prevBtn) prevBtn.setAttribute('aria-label', t('prevSlideLabel'));
    if (nextBtn) nextBtn.setAttribute('aria-label', t('nextSlideLabel'));

    document.querySelectorAll('.modal__close').forEach((btn) => {
      btn.setAttribute('aria-label', t('closeLabel'));
    });
  }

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
      renderUpdatesSection();
      updateGalleryText();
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
     2. Hero Video 9:16 FIRST (Autoplay Muted Loop + Sound Toggle)
     ------------------------------------------------------------------------ */
  function initHeroVideo() {
    const frame = document.getElementById('hero-video-frame');
    const video = document.getElementById('hero-video');
    const audioBtn = document.getElementById('hero-audio-toggle');
    if (!frame || !video) return;

    const rawPath = (
      CONFIG.heroVideoPath ||
      CONFIG.trailerLocalPath ||
      './assets/Animate_retro_pixel-art_ending_s…_6bb526f3_1080p.mp4'
    ).trim();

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
          // Reintentará al interactuar con el botón de sonido
        });
      }
    };

    video.addEventListener('loadeddata', tryPlay, { once: true });
    video.addEventListener('canplay', tryPlay, { once: true });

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

  /* ------------------------------------------------------------------------
     3. Screenshots Carousel (100% Width Slide on Mobile, Zero Clipped Cards)
     ------------------------------------------------------------------------ */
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

  function updateCarouselDots(index) {
    activeSlideIndex = index;
    document.querySelectorAll('#carousel-dots .carousel-dot').forEach((dot, i) => {
      const isActive = i === index;
      dot.classList.toggle('is-active', isActive);
      dot.setAttribute('aria-selected', isActive ? 'true' : 'false');
    });
  }

  function scrollToSlide(index) {
    const track = document.getElementById('screenshots-gallery');
    if (!track) return;
    const slides = track.querySelectorAll('.shot-slide');
    if (!slides.length) return;
    const clamped = (index + slides.length) % slides.length;
    const target = slides[clamped];
    track.scrollTo({ left: target.offsetLeft, behavior: 'smooth' });
    updateCarouselDots(clamped);
  }

  function initScreenshotsGallery() {
    const track = document.getElementById('screenshots-gallery');
    const dotsWrap = document.getElementById('carousel-dots');
    const prevBtn = document.getElementById('carousel-prev');
    const nextBtn = document.getElementById('carousel-next');
    if (!track) return;

    const items = getScreenshotsList();
    track.innerHTML = '';
    if (dotsWrap) dotsWrap.innerHTML = '';

    items.forEach((item, idx) => {
      const slide = document.createElement('div');
      slide.className = 'shot-slide';

      const card = document.createElement('article');
      card.className = 'shot-card';
      card.dataset.shotIndex = String(idx);

      const media = document.createElement('div');
      media.className = 'shot-card__media';

      const src = encodeURI((item.src || '').trim());
      const trigger = document.createElement('button');
      trigger.type = 'button';
      trigger.className = 'shot-card__trigger';

      const img = document.createElement('img');
      img.className = 'shot-card__img pixel-art';
      img.src = src;
      img.alt = currentLang === 'en' ? item.titleEn : item.titleEs;
      img.loading = idx === 0 ? 'eager' : 'lazy';
      img.decoding = 'async';

      trigger.addEventListener('click', () => {
        openLightbox(src, currentLang === 'en' ? item.titleEn : item.titleEs);
      });

      trigger.appendChild(img);
      media.appendChild(trigger);

      const caption = document.createElement('div');
      caption.className = 'shot-card__caption';
      caption.innerHTML = `
        <h3 class="shot-card__title" data-shot-title></h3>
        <p class="shot-card__sub" data-shot-sub></p>
      `;

      card.appendChild(media);
      card.appendChild(caption);
      slide.appendChild(card);
      track.appendChild(slide);

      if (dotsWrap) {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'carousel-dot' + (idx === 0 ? ' is-active' : '');
        dot.setAttribute('role', 'tab');
        dot.setAttribute('aria-selected', idx === 0 ? 'true' : 'false');
        dot.setAttribute('aria-label', `${idx + 1}/${items.length}`);
        dot.addEventListener('click', () => scrollToSlide(idx));
        dotsWrap.appendChild(dot);
      }
    });

    if (prevBtn) {
      prevBtn.addEventListener('click', () => scrollToSlide(activeSlideIndex - 1));
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', () => scrollToSlide(activeSlideIndex + 1));
    }

    let scrollTimer = null;
    track.addEventListener(
      'scroll',
      () => {
        if (scrollTimer) window.clearTimeout(scrollTimer);
        scrollTimer = window.setTimeout(() => {
          const width = track.clientWidth;
          if (width > 0) {
            const idx = Math.max(0, Math.min(items.length - 1, Math.round(track.scrollLeft / width)));
            updateCarouselDots(idx);
          }
        }, 60);
      },
      { passive: true }
    );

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

  /* ------------------------------------------------------------------------
     4. Dynamic UPDATES / NEWS (./api/news.json?v=1.2.3 + Guaranteed Fallback)
     ------------------------------------------------------------------------ */
  let cachedNewsItems = [
    {
      id: 'v1-2-6-visual-arsenal-heroes-highway',
      version: 'v1.2.6',
      date: '2026-12-30',
      tag: 'MAJOR UPDATE',
      localImage: './assets/banner-update.gif?v=1.2.6',
      image: './assets/banner-update.gif?v=1.2.6',
      titleEs: 'Arsenal Visual 360°, Héroes Animados y Autopista Congelada',
      titleEn: '360° Visual Arsenal, Animated Heroes & Frozen Highway',
      summaryEs: 'Las armas cobran vida en las manos de cada héroe, el Molotov arde como fuego real y el Nivel 4 acelera bajo la tormenta.',
      summaryEn: 'Weapons come alive in each hero\'s hands, Molotov pools burn with living pixel fire, and Level 4 races through the storm.',
      highlightsEs: [
        'Arsenal Visual en Combate (Sistema de 2 Capas): las armas de la Armería del Mercader y las clásicas ahora se empuñan en vivo con apuntado 360°, retroceso, fogonazos y animación mecánica real al disparar.',
        'Identidad Pixel Art Renovada: héroes con animaciones fluidas fieles al estilo chunky original de NOCTRA y rediseño completo del fuego del Molotov.',
        'Nivel 4 — Autopista Congelada: atmósfera invernal viva, velocímetro analógico y pista musical exclusiva (bgm-highway.mp3).'
      ],
      highlightsEn: [
        '2-Layer Visual Combat Arsenal: Merchant Armory and classic weapons are held live with 360° aiming, recoil, muzzle flashes, and mechanical firing animations.',
        'Renewed Pixel Art Identity: fluid hero animations faithful to NOCTRA\'s chunky 16-bit style plus a complete living fire redesign for Molotov puddles.',
        'Level 4 — Frozen Highway: vivid winter storm atmosphere, analog speedometer HUD, and exclusive soundtrack (bgm-highway.mp3).'
      ]
    },
    {
      id: 'v1-2-4-remastered-horde-enemies',
      version: 'v1.2.4',
      date: '2026-12-29',
      tag: 'MAJOR UPDATE',
      localImage: './assets/branding/banner-enemigos-v2.png',
      image: './assets/branding/banner-enemigos-v2.png',
      titleEs: 'Horda Remasterizada: Nuevos Enemigos 16-Bit',
      titleEn: 'Remastered Horde: New 16-Bit Enemies',
      summaryEs: '',
      summaryEn: '',
      highlightsEs: [
        'Rediseño visual completo de los 8 enemigos en estilo pixel art chunky.',
        'Animaciones de movimiento, sombras de contacto y efectos de impacto pulidos.',
        'Mayor legibilidad de la horda en oscuridad y rendimiento optimizado.'
      ],
      highlightsEn: [
        'Full chunky 16-bit pixel-art redesign for all 8 enemy types.',
        'Polished walk wobble, ground contact shadows, and hit-flash feedback.',
        'Sharper horde readability in darkness with optimized rendering.'
      ]
    },
    {
      id: 'v1-2-3-remaster-skills-economy-ota',
      version: 'v1.2.3',
      date: '2026-12-29',
      tag: 'MAJOR UPDATE',
      localImage: './assets/branding/banner-hero.png',
      image: './assets/branding/banner-hero.png',
      titleEs: 'Nivel 1 Remaster, 10 Habilidades y Parches In-App',
      titleEn: 'Level 1 Remaster, 10 New Skills & In-App Updates',
      summaryEs: '',
      summaryEn: '',
      highlightsEs: [
        'Nivel 1 remasterizado con nuevos gráficos 16-bit.',
        '10 habilidades universales nuevas y 20 íconos rediseñados.',
        'Fichas Gachapon, cofre diario 2/24h y cartas en tienda.',
        'Parches automáticos in-app y botón OBJ con pausa.'
      ],
      highlightsEn: [
        'Level 1 visual remaster with new 16-bit art.',
        '10 new universal skills and 20 redesigned icons.',
        'Gachapon Tokens, 2/24h daily chest & shop hero cards.',
        'In-app OTA updates and auto-pause OBJ tracker.'
      ]
    },
    {
      id: 'v1-2-2-audio-shop-hospital',
      version: 'v1.2.2',
      date: '2026-12-28',
      tag: 'MAJOR UPDATE',
      localImage: './assets/branding/banner-hero.png',
      image: './assets/branding/banner-hero.png',
      titleEs: 'Audio 16-bit, Tienda y Hospital',
      titleEn: '16-Bit Audio, Shop & Hospital',
      summaryEs: '',
      summaryEn: '',
      highlightsEs: [
        'Banda sonora 16-bit dinámica con botón de silencio.',
        'Tienda del Mercader con cartas en la manta y tour guiado.',
        'Pista en sangre en 4F y fix definitivo de Nora sin armas.'
      ],
      highlightsEn: [
        'Dynamic 16-bit soundtrack with quick mute toggle.',
        'Merchant Shop cards on the cloth + guided tour.',
        'Hospital 4F blood clue and Nora no-weapons fix.'
      ]
    },
    {
      id: 'v1-2-0-hospital-escape',
      version: 'v1.2.0',
      date: '2026-12-27',
      tag: 'MAJOR UPDATE',
      localImage: './assets/branding/news-strainzero.png',
      image: './assets/branding/news-strainzero.png',
      titleEs: 'Escape del Hospital & Strain Zero',
      titleEn: 'Hospital Escape & Strain Zero',
      summaryEs: '',
      summaryEn: '',
      highlightsEs: [
        'Nivel 3: 10 pisos del Hospital a oscuras sin linterna.',
        'Puzzle de código de 4 dígitos en terminales 4F–1F.',
        'Laboratorio B1 de Strain Zero y escape en Parking B2.'
      ],
      highlightsEn: [
        'Level 3: 10 pitch-dark Hospital floors with no flashlight.',
        '4-digit security code puzzle across 4F–1F terminals.',
        'B1 Strain Zero lab and B2 Parking Lot escape.'
      ]
    },
    {
      id: 'v1-1-0-hospital-rooftop',
      version: 'v1.1.0',
      date: '2026-12-25',
      tag: 'NEW LEVEL',
      localImage: './assets/branding/news-rooftop.png',
      image: './assets/branding/news-rooftop.png',
      titleEs: 'Azotea del Hospital + Cinemática Aérea',
      titleEn: 'Hospital Rooftop + Aerial Cutscene',
      summaryEs: '',
      summaryEn: '',
      highlightsEs: [
        'Cinemática aérea del helicóptero con los 9 héroes.',
        'Nivel 2: Azotea del Hospital bajo el faro rojo.',
        '3 generadores (1 bidón = 1 generador) y horda anti-camper.'
      ],
      highlightsEn: [
        'Helicopter aerial cutscene with all 9 playable heroes.',
        'Level 2: Hospital Rooftop under the red antenna beacon.',
        '3 generators (1 jerrycan each) and anti-camper horde.'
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
      summaryEs: '',
      summaryEn: '',
      highlightsEs: [
        'Nivel 1 ("El Brote") con defensa de fogata y rescate.',
        'Modo Supervivencia infinito con jefes cada 20 niveles.',
        '9 héroes, Armería, Sobres de armas y Gachapon.'
      ],
      highlightsEn: [
        'Level 1 ("The Outbreak") bonfire defense & rescue.',
        'Endless Survival mode with bosses every 20 levels.',
        '9 heroes, Armory, Weapon Packs & Gachapon.'
      ]
    }
  ];

  function resolveNewsImg(item) {
    if (item.localImage) return item.localImage;
    if (item.image) {
      // Convertir cualquier URL absoluta a ruta relativa local para compatibilidad /Noctra/ y local
      const match = String(item.image).match(/assets\/[^?#]+(?:\?[^#]+)?$/i);
      if (match) return './' + match[0];
      return item.image;
    }
    return './assets/banner-update.gif?v=' + ASSET_VERSION;
  }

  function renderUpdatesSection() {
    const featuredSlot = document.getElementById('featured-update-slot');
    const historyList = document.getElementById('updates-history-list');
    const historyWrap = document.getElementById('updates-history-wrap');
    if (!featuredSlot || !historyList || !cachedNewsItems.length) return;

    const isEn = currentLang === 'en';
    const featured = cachedNewsItems[0];
    const history = cachedNewsItems.slice(1);

    const fTitle = isEn ? featured.titleEn : featured.titleEs;
    const fSummary = isEn ? featured.summaryEn : featured.summaryEs;
    const fHighlights = ((isEn ? featured.highlightsEn : featured.highlightsEs) || []).slice(0, 4);
    const fImg = resolveNewsImg(featured);
    const versionText = CONFIG.version || 'v1.2.6';
    const sizeText = CONFIG.apkSize || '37.4 MB';
    const apkHref = CONFIG.apkDownloadUrl || './downloads/NOCTRA-v1.2.6.apk';
    const apkFile = CONFIG.apkFileName || 'NOCTRA-v1.2.6.apk';

    featuredSlot.innerHTML = `
      <article class="featured-update">
        <div class="featured-update__media">
          <img
            id="featured-update-banner"
            class="featured-update__img pixel-art"
            src="${escapeHtml(fImg)}"
            alt="${escapeHtml(fTitle)}"
          />
          <div class="featured-update__scrim" aria-hidden="true"></div>
          <div class="featured-update__overlay">
            <span class="badge badge--gold">${escapeHtml(featured.version)} · ${escapeHtml(featured.tag)}</span>
            <a
              class="featured-update__cta"
              href="${escapeHtml(apkHref)}"
              download="${escapeHtml(apkFile)}"
            >⬇ APK ${escapeHtml(versionText)} (${escapeHtml(sizeText)})</a>
          </div>
        </div>
        <div class="featured-update__body">
          <div class="featured-update__meta">
            <span class="badge badge--gold">${escapeHtml(featured.version)} · ${escapeHtml(featured.tag)}</span>
            <span class="update-date">${escapeHtml(featured.date)}</span>
          </div>
          <h3 class="featured-update__title">${escapeHtml(fTitle)}</h3>
          ${fSummary ? `<p class="featured-update__summary">${escapeHtml(fSummary)}</p>` : ''}
          <ul class="patch-list">
            ${fHighlights.map((h) => `<li>${escapeHtml(h)}</li>`).join('')}
          </ul>
        </div>
      </article>
    `;

    if (historyWrap) {
      historyWrap.hidden = history.length === 0;
    }

    const openIds = new Set();
    historyList.querySelectorAll('details[open][data-update-id]').forEach((d) => {
      openIds.add(d.getAttribute('data-update-id'));
    });

    historyList.innerHTML = history
      .map((item) => {
        const title = isEn ? item.titleEn : item.titleEs;
        const highlights = ((isEn ? item.highlightsEn : item.highlightsEs) || []).slice(0, 4);
        const imgSrc = resolveNewsImg(item);
        const isOpen = openIds.has(item.id) ? ' open' : '';

        return `
          <details class="history-item" data-update-id="${escapeHtml(item.id)}"${isOpen}>
            <summary class="history-item__summary">
              <span class="history-item__left">
                <span class="badge badge--cyan">${escapeHtml(item.version)}</span>
                <span class="history-item__title">${escapeHtml(title)}</span>
              </span>
              <span class="history-item__right">
                <span class="update-date">${escapeHtml(item.date)}</span>
                <span class="history-item__chevron" aria-hidden="true">▾</span>
              </span>
            </summary>
            <div class="history-item__content history-item__content--with-thumb">
              <div class="history-item__thumb">
                <img class="pixel-art" src="${escapeHtml(imgSrc)}" alt="${escapeHtml(title)}" loading="lazy" />
              </div>
              <div class="history-item__text">
                <ul class="patch-list">
                  ${highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join('')}
                </ul>
              </div>
            </div>
          </details>
        `;
      })
      .join('');
  }

  function initUpdatesSection() {
    // Render inmediato desde respaldo embebido: la sección JAMÁS queda vacía
    renderUpdatesSection();
    const baseApi = (CONFIG.newsApiUrl || './api/news.json').replace(/^\//, './');
    const url = baseApi.includes('?') ? baseApi : `${baseApi}?v=${ASSET_VERSION}`;
    fetch(url, { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          cachedNewsItems = data;
          renderUpdatesSection();
        }
      })
      .catch(() => {
        // Mantiene respaldo embebido
      });
  }

  /* ------------------------------------------------------------------------
     5. Modals (Lightbox & Feedback Modal)
     ------------------------------------------------------------------------ */
  function syncBodyModalLock() {
    const anyOpen = Array.from(document.querySelectorAll('.modal')).some((m) => !m.hidden);
    document.body.classList.toggle('is-modal-open', anyOpen);
  }

  function openLightbox(src, caption) {
    const box = document.getElementById('lightbox');
    const img = document.getElementById('lightbox-img');
    const cap = document.getElementById('lightbox-caption');
    if (!box || !img || !cap) return;

    img.src = src;
    img.alt = caption;
    cap.textContent = caption;
    box.hidden = false;
    syncBodyModalLock();
  }

  function closeModal(modalEl) {
    if (!modalEl || modalEl.hidden) return;
    modalEl.hidden = true;
    syncBodyModalLock();
  }

  function initModals() {
    const lightbox = document.getElementById('lightbox');
    const lightboxClose = document.getElementById('lightbox-close');
    const feedbackModal = document.getElementById('feedback-modal');
    const openFeedbackBtn = document.getElementById('open-feedback-btn');
    const feedbackClose = document.getElementById('feedback-modal-close');

    if (lightbox && lightboxClose) {
      lightboxClose.addEventListener('click', () => closeModal(lightbox));
      lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) closeModal(lightbox);
      });
    }

    if (feedbackModal) {
      if (openFeedbackBtn) {
        openFeedbackBtn.addEventListener('click', () => {
          feedbackModal.hidden = false;
          syncBodyModalLock();
          const firstField = document.getElementById('fb-name');
          if (firstField) firstField.focus();
        });
      }
      if (feedbackClose) {
        feedbackClose.addEventListener('click', () => closeModal(feedbackModal));
      }
      feedbackModal.addEventListener('click', (e) => {
        if (e.target === feedbackModal) closeModal(feedbackModal);
      });
    }

    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape') return;
      if (lightbox && !lightbox.hidden) closeModal(lightbox);
      if (feedbackModal && !feedbackModal.hidden) closeModal(feedbackModal);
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
    return [
      `=== NOCTRA FEEDBACK (${CONFIG.version || 'v1.2.0'}) ===`,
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
    ].join('\n');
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
      copyBtn.className = 'btn btn--primary btn--sm';
      copyBtn.textContent = t('copyReportBtn');

      const mailLink = document.createElement('a');
      mailLink.className = 'btn btn--secondary btn--sm';
      mailLink.textContent = t('mailtoBtn');
      const subject = encodeURIComponent(`NOCTRA Feedback (${CONFIG.version || 'v1.2.0'})`);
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
        renderFeedbackStatus('fallback', t('fbFallbackTitle'), t('fbFallbackText'), formattedReport);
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
            subject: `NOCTRA Beta Feedback (${CONFIG.version || 'v1.2.0'})`,
            from_name: name || 'NOCTRA Beta Tester',
            version: CONFIG.version || 'v1.2.0',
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
          renderFeedbackStatus('fallback', t('fbErrorFallbackTitle'), t('fbErrorFallbackText'), formattedReport);
        }
      } catch (_) {
        renderFeedbackStatus('fallback', t('fbErrorFallbackTitle'), t('fbErrorFallbackText'), formattedReport);
      } finally {
        submitBtn.disabled = false;
        if (submitLabel) submitLabel.textContent = t('submitBtn');
      }
    });
  }

  /* ------------------------------------------------------------------------
     7. Subtle Nocturnal Starfield Canvas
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

    function resize() {
      const scale = 2;
      width = Math.max(160, Math.floor(window.innerWidth / scale));
      height = Math.max(240, Math.floor(window.innerHeight / scale));
      canvas.width = width;
      canvas.height = height;

      stars.length = 0;
      const starCount = Math.min(48, Math.floor((width * height) / 3600));
      for (let i = 0; i < starCount; i++) {
        stars.push({
          x: Math.floor(Math.random() * width),
          y: Math.floor(Math.random() * height),
          size: Math.random() > 0.85 ? 2 : 1,
          phase: Math.random() * Math.PI * 2,
          speed: 0.015 + Math.random() * 0.03,
          color: Math.random() > 0.75 ? '#9FE8FF' : '#E8EBEF'
        });
      }
    }

    function drawFrame() {
      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        s.phase += s.speed;
        ctx.globalAlpha = 0.2 + (Math.sin(s.phase) > 0 ? 0.5 : 0.1);
        ctx.fillStyle = s.color;
        ctx.fillRect(s.x, s.y, s.size, s.size);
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
      const frameInterval = 1000 / 16;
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
    initNightSky();

    if (page === 'home') {
      initHeroVideo();
      initUpdatesSection();
      initScreenshotsGallery();
      initModals();
      initFeedbackForm();
    }

    applyTranslations();
  });
})();
