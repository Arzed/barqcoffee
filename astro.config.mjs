// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// Ganti `site` dengan domain produksi BarQ Coffee sebelum deploy
export default defineConfig({
  site: 'https://barqcoffee.id',
  integrations: [react(), sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});
