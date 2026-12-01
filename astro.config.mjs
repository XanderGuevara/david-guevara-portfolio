// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://xanderguevara.github.io',
  base: process.env.ASTRO_BASE ?? '/',
  compressHTML: true,
});
