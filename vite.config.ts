import { defineConfig } from 'vite';
import preact from '@preact/preset-vite';
import { VitePWA } from 'vite-plugin-pwa';

// base relativa: funciona en GitHub Pages (/<repo>/) y en cualquier hosting estático.
export default defineConfig({
  base: './',
  plugins: [
    preact(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['icons/favicon-64.png', 'icons/apple-touch-icon.png', 'icons/logo-320.webp'],
      includeManifestIcons: false,
      manifest: {
        name: 'Sagas',
        short_name: 'Sagas',
        description: 'A personal guide to my favorite sagas',
        lang: 'en',
        start_url: './',
        scope: './',
        display: 'standalone',
        background_color: '#050a12',
        theme_color: '#050a12',
        icons: [
          { src: 'icons/icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png' },
          { src: 'icons/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,woff2}'],
      },
    }),
  ],
});
