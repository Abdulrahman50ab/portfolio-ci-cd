import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Project GitHub Pages URL is https://USERNAME.github.io/portfolio-ci-cd/
export default defineConfig({
  plugins: [react()],
  base: '/portfolio-ci-cd/',
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
});
