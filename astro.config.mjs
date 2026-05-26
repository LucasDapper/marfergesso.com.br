// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://lucasdapper.github.io',
  base: '/marfergesso.com.br',
  vite: {
    plugins: [tailwindcss()]
  }
});
