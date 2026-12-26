============================================================
NOCTRA — Guía rápida de archivos multimedia en assets/
============================================================

Coloca aquí los archivos multimedia del juego para que el sitio
los muestre automáticamente sin tocar el código HTML ni JS:

1. trailer.mp4
   - Video vertical del gameplay (relación de aspecto 9:16).
   - Recomendado: 720x1280 o 1080x1920, formato MP4 (H.264 + AAC),
     peso ligero (< 15 MB) para cargar rápido en móviles.
   - Nota: Si prefieres usar YouTube Shorts, deja su ID en
     `youtubeTrailerId` dentro de `config.js`.

2. screen-1.png
   - Captura 1: Combate Nocturno (formato vertical 9:16 recomendado).

3. screen-2.png
   - Captura 2: Cartas de Habilidades (formato vertical 9:16 recomendado).

4. screen-3.png
   - Captura 3: Jefe Final (formato vertical 9:16 recomendado).

5. icon.png
   - Ícono oficial de NOCTRA (cuadrado, recomendado 192x192 o 512x512 PNG).
   - Se utiliza como favicon y emblema en la barra superior si existe.

------------------------------------------------------------
Mientras estos archivos no existan, el sitio mostrará
automáticamente marcos y escenas pixel art de respaldo sin
errores visuales ni íconos de imagen rota.
============================================================
