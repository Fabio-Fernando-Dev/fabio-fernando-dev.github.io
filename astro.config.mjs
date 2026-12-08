import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://example.com', // TODO: seu domínio (ou https://SEU-USUARIO.github.io) quando publicar
  i18n: {
    locales: ['pt', 'en', 'es'],
    defaultLocale: 'pt',
    // a raiz "/" é nossa: src/pages/index.astro detecta o idioma do navegador
    routing: { prefixDefaultLocale: true, redirectToDefaultLocale: false },
  },
});
