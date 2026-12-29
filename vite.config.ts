import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: './',
  plugins: [react()],
  server: {
    host: true,
    port: 5173
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
    chunkSizeWarningLimit: 800,
    rollupOptions: {
      output: {
        manualChunks(id) {
          const norm = id.replace(/\\/g, '/');
          if (
            norm.includes('/node_modules/react/') ||
            norm.includes('/node_modules/react-dom/') ||
            norm.includes('/node_modules/scheduler/')
          ) {
            return 'react-vendor';
          }
          if (norm.includes('/src/modules/piano/music/noteUtils')) {
            return 'academy-shared';
          }
          if (
            norm.includes('/src/modules/piano/data/danseMacabre') ||
            norm.includes('/src/modules/piano/data/paraElisa') ||
            norm.includes('/src/modules/piano/data/riverFlowsInYou') ||
            norm.includes('/src/modules/piano/data/canonInD')
          ) {
            return 'piano-masterworks';
          }
          if (norm.includes('/src/modules/piano/data/songs/cinemaAnime/')) {
            return 'piano-songs-cinema';
          }
          if (norm.includes('/src/modules/piano/data/songs/classical/')) {
            return 'piano-songs-classical';
          }
          if (norm.includes('/src/modules/piano/data/songs/')) {
            return 'piano-songs-fun';
          }
          if (
            /\/src\/modules\/dibujo\/lessons\/roblox\/(b[1-5][a-z]|roblox(Mannequins|Avatars|Faces|Hair|Outfits))/.test(
              norm
            )
          ) {
            return 'dibujo-roblox-core';
          }
          if (norm.includes('/src/modules/dibujo/lessons/roblox')) {
            return 'dibujo-roblox-world';
          }
          if (
            norm.includes('/src/modules/dibujo/lessons/faces/') ||
            norm.includes('/src/modules/dibujo/lessons/expressions/') ||
            norm.includes('/src/modules/dibujo/lessons/hair/') ||
            norm.includes('/src/modules/dibujo/lessons/poses/') ||
            norm.includes('/src/modules/dibujo/lessons/animals/') ||
            norm.includes('/src/modules/dibujo/lessons/animeFaces') ||
            norm.includes('/src/modules/dibujo/lessons/animeHair') ||
            norm.includes('/src/modules/dibujo/lessons/animePoses') ||
            norm.includes('/src/modules/dibujo/lessons/animeAnimals')
          ) {
            return 'dibujo-anime-core';
          }
          if (norm.includes('/src/modules/dibujo/lessons/')) {
            return 'dibujo-anime-world';
          }
          return undefined;
        }
      }
    }
  }
});
