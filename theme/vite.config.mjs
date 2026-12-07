import react from '@vitejs/plugin-react';
// Builds the homepage bundle into ../home with stable names; index.html loads them.
export default {
  plugins: [react()],
  base: '/home/',
  publicDir: false,
  build: {
    outDir: '../home', emptyOutDir: true,
    rollupOptions: {input: 'src/main.tsx', output: {entryFileNames: 'app.js', assetFileNames: '[name][extname]'}},
  },
};
