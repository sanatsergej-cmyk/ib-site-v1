// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://sanatsergej-cmyk.github.io',
  base: '/ib-site-v1',
  vite: {
    plugins: [tailwindcss()]
  }
});
