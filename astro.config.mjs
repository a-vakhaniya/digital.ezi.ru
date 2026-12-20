// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://digital.ezi.ru',
  // Страницы-переадресации (снятые кейсы) в карту сайта не включаем.
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/cases/ezi-education/') && !page.includes('/cases/rehabilitation/'),
    }),
  ],
  vite: {
    plugins: [tailwindcss()]
  }
});