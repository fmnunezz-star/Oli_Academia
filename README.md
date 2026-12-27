# ✨ Oli Academia — Plataforma Modular de Aprendizaje para iPad

Una app PWA 100% gratuita, sin anuncios ni suscripciones, diseñada especialmente para que **Olivia** aprenda jugando desde su **iPad**: al abrir **Oli Academia** elige qué aula quiere explorar hoy, y está pensada para ir sumando materias nuevas a medida que aparezcan nuevos intereses (Matemáticas, Espacio/Astronomía, Inglés, etc.).

## 🧩 Aulas disponibles

### 🎹 Piano (*Simply Olivia*)
- **🎙️ Escucha por micrófono** con análisis de frecuencias (FFT) y detección de pulsaciones. En las lecciones, la partitura ayuda a distinguir los acordes de los armónicos de una sola tecla.
- **🎼 Partitura interactiva + Notas que caen + Teclado táctil** con modos *Espera*, *Ritmo* y *Demo*.
- **📚 6 niveles completos** + clases de teoría interactivas + importación de cualquier archivo `.mid` (MIDI).
- **🎯 Mini-juego "¿Dónde está la nota?"** y **🎹 Piano Libre en Vivo**.

### ✏️ Oli Dibuja (*Academia de dibujo realista en papel por niveles*)
- **📄 100% en papel real** (nada de dibujar en la pantalla): apoyás el iPad frente a la hoja con lápices `HB` / `2B` / `4B–6B`, difumino y goma moldeable, y seguís cada paso animado.
- **📚 5 niveles progresivos (20 clases de realismo)**:
  1. *Estructura y Base Tonal* (escala tonal HB→6B con luz reflejada, Loomis frontal, bloque anatómico de mano y masas de cabello)
  2. *Rasgos Realistas con Volumen* (ojo anatómico con fibras/párpados/brillos, nariz por planos de luz sin contornos duros, labios en 5 volúmenes y oreja anatómica)
  3. *Ángulos de Cabeza y Claroscuro* (Método Loomis en **3/4** y **perfil**, luz Rembrandt y sonrisa realista)
  4. *Cabello Realista: Luz y Profundidad* (banda especular de brillo, ondas con sombra de oclusión, rulos 3D con sombra de núcleo y trenza con tensión)
  5. *Manos en Escorzo y Retrato Final* (mano relajada en 3/4, **escorzo hacia la cámara**, mano sosteniendo objeto con sombra de contacto y proyecto final de retrato realista en 3/4)
- **💡 Herramientas de estudio**: líneas de encaje en celeste punteado, trazos animados con *Ver trazo de nuevo*, modo *Ampliar lámina*, *Espiar final* y modo *Espejo*.
- **📸 Mi Carpeta en papel**: sacale foto con el iPad a tus dibujos reales de cuaderno para guardar tu progreso + medallas por nivel.

### 🚀 Próximas aventuras (arquitectura extensible)
- **🔢 Matemáticas** (en camino)
- **🪐 Espacio y Astronomía** (en camino)

## 🏗️ Arquitectura modular (cómo agregar una nueva materia)

```text
src/
├── app/
│   └── AcademyHub.tsx       # Pantalla principal con selector de materias y perfil
├── core/
│   ├── types.ts             # Contrato común de módulos (ModuleProps, AcademyModule)
│   └── academyProfile.ts    # Perfil global (nombre, avatar, última materia)
└── modules/
    ├── registry.ts          # 👈 Registro central de materias (enchufar nuevas aulas acá)
    ├── piano/               # Módulo Simply Olivia (carga diferida)
    └── dibujo/              # Módulo Oli Dibuja (carga diferida)
```

Para abrir un nuevo módulo (por ejemplo `espacio`):
1. Creá `src/modules/espacio/EspacioModule.tsx` recibiendo `ModuleProps` (`onBackToAcademy`, `studentName`).
2. Registralo en `src/modules/registry.ts` con `status: 'active'` y `load: () => import('./espacio/EspacioModule')`.
3. Listo: aparece en el Hub con su tarjeta, navegación `#/espacio` y carga diferida automática.

## 📱 Cómo usarlo en el iPad

Para probar el micrófono, abrí el panel del micrófono en Piano y tocá **Do4**. Después tocá **Do4 y Mi4 juntas**, dejando una tecla blanca entre las dos. El panel confirma cuando escucha ambas. Las notas de prueba no suman puntos en la lección.

### Opción A — Desde GitHub Pages (HTTPS oficial sin PC encendida)
Cada push a `main` publica automáticamente en GitHub Pages con HTTPS oficial y actualización automática del Service Worker. En Safari del iPad, tocá **Compartir → Agregar a pantalla de inicio** para tener el ícono de **Oli Academia**.

### Opción B — 100% Local en tu Wi-Fi
1. Hacé doble clic en **`Iniciar Simply Olivia.bat`** (o corré `npm run build && npm start`).
2. Escaneá el código QR desde la cámara del iPad y abrilo en **Safari**.

## 🛠️ Desarrollo y pruebas

```bash
npm install
npm test        # Pruebas unitarias (YIN, MIDI, Flood Fill y registro de módulos)
npm run dev     # Servidor de desarrollo Vite
npm run build   # Chequeo TypeScript + build modular de producción
npm start       # Servidor HTTPS local + página QR para iPad
```
