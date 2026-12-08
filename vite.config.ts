import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';
import { fileURLToPath } from 'node:url';

// The source entry is vite.html; the build emits a fully self-contained
// dist/index.html (and scripts/finalize.mjs copies it to the repo root) so the
// app also works when opened directly from disk or hosted as a static file.
export default defineConfig({
  plugins: [
    react(),
    viteSingleFile(),
    {
      name: 'serve-vite-entry',
      configureServer(server) {
        server.middlewares.use((req, _res, next) => {
          if (req.url === '/' || req.url === '/index.html') req.url = '/vite.html';
          next();
        });
      }
    }
  ],
  server: { host: true, port: 5173 },
  build: {
    outDir: 'dist',
    assetsInlineLimit: 100000000,
    rollupOptions: {
      input: fileURLToPath(new URL('./vite.html', import.meta.url))
    }
  }
});
