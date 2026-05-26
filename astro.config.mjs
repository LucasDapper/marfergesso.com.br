// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://marfergesso.com.br',
  base: '/',
  vite: {
    plugins: [tailwindcss()]
  }
});
