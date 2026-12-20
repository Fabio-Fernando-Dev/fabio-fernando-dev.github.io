import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://fabio-fernando-dev.github.io',
  i18n: {
    locales: ['pt', 'en', 'es'],
    defaultLocale: 'pt',
    // a raiz "/" é nossa: src/pages/index.astro detecta o idioma do navegador
    routing: { prefixDefaultLocale: true, redirectToDefaultLocale: false },
  },
});
