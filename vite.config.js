import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Base '/' es ideal para Vercel, Cloudflare Pages y dominios propios.
// Si en algún momento se despliega en GitHub Pages bajo subruta /repo/, cambia base a '/nombre-repo/'.
export default defineConfig({
  plugins: [react()],
  base: '/',
  server: {
    port: 5173,
    open: true
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
    chunkSizeWarningLimit: 700
  }
});
