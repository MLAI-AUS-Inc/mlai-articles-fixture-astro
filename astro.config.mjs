import { defineConfig } from 'astro/config';

export default defineConfig({
  output: 'static',
  site: 'https://mlai-aus-inc.github.io',
  base: process.env.PAGES_BASE_PATH || '/',
});
