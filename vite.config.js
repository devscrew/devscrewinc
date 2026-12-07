import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { copyFileSync } from 'node:fs';
import { resolve } from 'node:path';
import siteConfig from './src/config/siteConfig.js';

// Fills %SITE_*% placeholders in index.html from src/config/siteConfig.js
const escapeHtml = (value) =>
  String(value).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const siteConfigHtml = () => ({
  name: 'site-config-html',
  transformIndexHtml: {
    order: 'pre', // run before Vite resolves URLs like the favicon href
    handler: (html) => html
      .replaceAll('%SITE_TITLE%', escapeHtml(siteConfig.title))
      .replaceAll('%SITE_DESCRIPTION%', escapeHtml(siteConfig.description))
      .replaceAll('%SITE_FAVICON%', escapeHtml(siteConfig.faviconUrl))
      .replaceAll('%SITE_APPLE_TOUCH_ICON%', escapeHtml(siteConfig.appleTouchIconUrl)),
  },
});

// GitHub Pages has no server-side routing: opening /netsuite directly would 404.
// It serves 404.html for unknown paths, so a copy of index.html lets React Router take over.
const spaFallback404 = () => {
  let outDir;
  return {
    name: 'spa-fallback-404',
    apply: 'build',
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir);
    },
    closeBundle() {
      copyFileSync(resolve(outDir, 'index.html'), resolve(outDir, '404.html'));
    },
  };
};

export default defineConfig({
  plugins: [react(), siteConfigHtml(), spaFallback404()],
  server: {
    port: 3000,
  },
  build: {
    outDir: 'dist',
  },
});
