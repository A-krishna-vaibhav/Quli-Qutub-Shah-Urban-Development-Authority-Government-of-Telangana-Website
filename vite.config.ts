import { defineConfig } from 'vite';
import type { Plugin } from 'vite';
import react from '@vitejs/plugin-react';

// Content-Security-Policy for the static site (no backend). The government server
// SHOULD also send an equivalent CSP response header — that is authoritative and can
// add `frame-ancestors` (which a <meta> tag cannot set). See docs/DEPLOY.md.
//   • script-src 'self'           — no inline scripts (modulepreload polyfill off).
//   • style-src  'unsafe-inline'  — GSAP animates via inline styles; Google Fonts CSS.
//   • img-src    data:/blob:      — inline SVG masks + local image previews.
//   • frame-src  openstreetmap    — the contact-section map embed.
const CSP = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' https://fonts.gstatic.com",
  "img-src 'self' data: blob:",
  "connect-src 'self'",
  "frame-src https://www.openstreetmap.org",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join('; ');

// Inject the CSP <meta> into the BUILT index.html only — dev relies on Vite's own
// inline scripts / HMR websocket, which a strict CSP would block.
function cspMeta(): Plugin {
  return {
    name: 'qqsuda-csp-meta',
    apply: 'build',
    transformIndexHtml() {
      return [
        {
          tag: 'meta',
          attrs: { 'http-equiv': 'Content-Security-Policy', content: CSP },
          injectTo: 'head-prepend',
        },
      ];
    },
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), cspMeta()],
  build: {
    // No inline modulepreload polyfill → keeps script-src 'self' (no 'unsafe-inline').
    modulePreload: { polyfill: false },
  },
});
