# 🎹 Simply Olivia — Piano Interactivo Local para iPad

Una app local estilo **Simply Piano**, 100% gratuita y sin suscripciones, diseñada especialmente para que **Olivia** aprenda a tocar el piano desde el **navegador Safari del iPad escuchando su piano real por micrófono**.

## ✨ Qué incluye

- **🎙️ Escucha real por micrófono (optimizada para iPad Safari)**:
  - Motor DSP **YIN** con interpolación parabólica y detección de ataque (*onset*) para notas repetidas (como *Do → Do → Sol → Sol* en *Estrellita*).
  - Verificación polifónica de acordes mediante filtros **Goertzel** (para acordes como Do Mayor y canciones a dos manos).
  - Asistente de calibración de ruido ambiente, afinador en vivo y modo flexible de octava.
  - Desactiva automáticamente `echoCancellation`, `noiseSuppression` y `autoGainControl` para no apagar los armónicos del piano.
- **🎼 Partitura interactiva + Notas que caen + Teclado táctil**:
  - **Modo Espera**: la partitura espera suavemente hasta que Olivia toca la nota correcta.
  - **Modo Ritmo**: cuenta regresiva 1-2-3-4, metrónomo y control de velocidad (60%, 80%, 100%).
  - **Modo Demo**: escuchá primero cómo suena la canción con las teclas iluminadas.
  - Vistas combinadas: *Partitura + Notas que caen*, *Solo Partitura* o *Solo Notas que caen*.
- **📚 6 Niveles completos (23 lecciones y canciones)**:
  - Desde *Encontrá el Do Central* y *María Tenía un Corderito* hasta *Oda a la Alegría*, *Los Pollitos Dicen*, *Estrellita*, *Cumpleaños Feliz*, *Jingle Bells*, *Martinillo*, mano izquierda en Clave de Fa, acordes, canciones a dos manos y clásicos (*Para Elisa*, *Canción de Cuna de Brahms*, *Canon en Do*, *Minueto de Bach*).
- **🎶 Importar cualquier canción `.mid` (MIDI)**:
  - Cargá gratis cualquier canción MIDI (Disney, películas, pop) desde la app Archivos del iPad.
- **🎯 Mini-juego "¿Dónde está la nota?" y 🎹 Piano Libre en Vivo**.
- **⭐ Gamificación para Olivia**: estrellas, racha diaria, medallas y progreso guardado localmente.

## 📱 Cómo usarlo en el iPad

### Opción A — 100% Local en tu Wi-Fi (sin depender de internet)
1. Hacé doble clic en **`Iniciar Simply Olivia.bat`** (o corré `npm run build && npm start`).
2. Se abrirá una página en tu PC con un **código QR** y la dirección `https://<IP-de-tu-PC>:8443`.
3. Escaneá el QR con la cámara del iPad y abrilo en **Safari**.
4. La primera vez Safari avisará que es un certificado local: tocá **Mostrar detalles → visitar este sitio web** (necesario porque Safari exige HTTPS para el micrófono).
5. Tocá **Conectar Micrófono → Permitir** y apoyá el iPad en el atril del piano.
6. *Tip*: Tocá **Compartir → Agregar a pantalla de inicio** para tener el ícono de **Simply Olivia** como una app nativa.

### Opción B — Desde GitHub Pages (HTTPS oficial sin PC encendida)
Si activás **GitHub Pages (Source: GitHub Actions)** en la configuración del repo, la app se publica automáticamente en `https://<tu-usuario>.github.io/Oli_piano/` con HTTPS oficial (sin avisos en Safari y sin tener que encender la PC).

## 🛠️ Desarrollo y pruebas

```bash
npm install
npm test        # Pruebas unitarias del detector YIN, acordes y parser MIDI
npm run dev     # Servidor de desarrollo Vite
npm run build   # Compilación de producción
npm start       # Servidor HTTPS local + página QR para iPad
```
