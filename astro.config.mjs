import { defineConfig } from 'astro/config';
import tailwind from '@tailwindcss/vite';
import { brand } from './src/config/brand';

export default defineConfig({
  site: brand.siteUrl,
  output: 'static',
  trailingSlash: 'always',
  devToolbar: { enabled: false },
  vite: { plugins: [tailwind()] },
});
