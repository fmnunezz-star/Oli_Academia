# Videos tutoriales de Oli Dibuja

Esta carpeta replica la estructura de `public/images/dibujo/` para mantener ordenados los clips de video por línea de estilo y lección.

## Convención de carpetas y nombres

```text
public/videos/dibujo/<linea>/<slug>-fase-<n>.mp4
```

- `<linea>`: `anime`, `princesas`, `roblox`, `realismo`
- `<slug>`: el mismo slug usado en `public/images/dibujo/<linea>/<slug>-paso-*.webp`
- `<n>`: número de fase (`1` = Guías celestes, `2` = Boceto lápiz, `3` = Tinta y goma, `4` = Color final)

## Ejemplo (A1a · Rostro Anime Frontal)

- `anime/rostro-frontal-fase-1.mp4`
- `anime/rostro-frontal-fase-2.mp4`
- `anime/rostro-frontal-fase-3.mp4`
- `anime/rostro-frontal-fase-4.mp4`

Para conectarlos en una lección, agregá `phaseVideos: animePhaseVideos('<slug>')` (o el array de rutas `./videos/dibujo/...`) en la definición de la lección dentro de `src/modules/dibujo/lessons/`.
