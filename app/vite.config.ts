import {defineConfig} from 'vite';
import react from '@vitejs/plugin-react';

// base './' so preview/static hosting resolve assets.
// fs.allow '..' lets the app import the shared design tokens from ../design.
export default defineConfig({
  plugins: [react()],
  base: './',
  server: {fs: {allow: ['..']}},
});
