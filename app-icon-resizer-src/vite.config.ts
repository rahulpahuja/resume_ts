import react from '@vitejs/plugin-react';
import {defineConfig} from 'vite';

export default defineConfig({
  plugins: [react()],
  base: '/app-icon-resizer/',
  build: {outDir: '../app-icon-resizer', emptyOutDir: true},
});
