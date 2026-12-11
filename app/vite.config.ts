import { defineConfig } from 'vite';
import solidPlugin from 'vite-plugin-solid';
import devtools from 'solid-devtools/vite';

export default defineConfig({
  // Relative asset paths, so the same build works wherever it's mounted. The
  // site serves at the root of https://stanislaus-humanists.org, so './' isn't
  // strictly required there, but it keeps `pnpm serve` and any preview URL
  // working from a subpath too.
  // Safe here because every page is a file at the top of dist/ (index.html,
  // join.html, renew.html, donate.html; see scripts/prerender.mjs), so "./"
  // resolves against the same folder on every page. A page in a subfolder
  // (/join/ as join/index.html) would break this — base would have to become
  // '/'. See sh-brief-docs/README.md.
  base: './',
  // ssr: true builds the browser code to hydrate the prerendered markup
  // (src/index.tsx calls hydrate()). Without it the page silently never
  // hydrates and live updates go to detached elements.
  plugins: [devtools(), solidPlugin({ ssr: true })],
  server: {
    port: 3000,
    // Vite doesn't run the Worker, so /api/events and /api/donation-progress
    // would 404 here. Forward them to `pnpm dev:api` (wrangler dev on 8787),
    // which runs src/worker/index.ts with the key from .dev.vars.
    proxy: { '/api': 'http://localhost:8787' },
  },
  build: {
    target: 'esnext',
  },
});
