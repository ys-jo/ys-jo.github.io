import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwind from '@tailwindcss/vite';
import { brand } from './src/config/brand';
import { defaultLocale, supportedLocales } from './src/i18n/locales';

export default defineConfig({
  site: brand.siteUrl,
  output: 'static',
  trailingSlash: 'always',
  devToolbar: { enabled: false },
  vite: { plugins: [tailwind()] },
  integrations: [
    sitemap({
      i18n: {
        defaultLocale,
        locales: Object.fromEntries(supportedLocales.map((locale) => [locale, locale])),
      },
    }),
  ],
});
