import { defineConfig } from 'astro/config';
import { loadEnv } from 'vite';
const env = loadEnv(process.env.NODE_ENV ?? 'production', process.cwd(), '');
export default defineConfig({
  site: env.SITE_URL || undefined,
  base: env.SITE_URL ? new URL(env.SITE_URL).pathname : '/', // the site may stand in a folder, as on GitHub Pages
  devToolbar: { enabled: false },
  build: { inlineStylesheets: 'always' },
});
