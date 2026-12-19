// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// ── GitHub Pages: configuración automática ───────────────────
// En GitHub Actions se usa la variable GITHUB_REPOSITORY ("usuario/repo"):
//   repo "usuario.github.io" → https://usuario.github.io/
//   repo "contable-js"       → https://usuario.github.io/contable-js/
// Dominio propio: define SITE_URL (ej. https://contablejs.cl) en deploy.yml y crea public/CNAME.
const [owner, repo] = (process.env.GITHUB_REPOSITORY ?? '').split('/');
const customUrl = process.env.SITE_URL;
const isUserPage = repo?.toLowerCase().endsWith('.github.io');

const site = customUrl || (owner ? `https://${owner}.github.io` : 'http://localhost:4321');
const base = customUrl || !repo || isUserPage ? '/' : `/${repo}`;

export default defineConfig({
  site,
  base,
  trailingSlash: 'ignore',
  compressHTML: true,
  integrations: [sitemap()],
  build: {
    // CSS y JS siempre en archivos externos: permite una CSP estricta (sin 'unsafe-inline').
    inlineStylesheets: 'never',
    assets: 'assets',
  },
  vite: {
    build: { assetsInlineLimit: 0 },
  },
});
