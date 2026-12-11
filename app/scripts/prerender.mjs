/**
 * Prerenders the app to static HTML: the home page into the built index.html,
 * and the Join, Renew and Donate pages into copies of it (join.html,
 * renew.html, donate.html) beside it in dist/.
 *
 * Run after `vite build`. The client build emits a dist/index.html whose #root
 * is empty, so the served document contains none of the page copy — bad for
 * search engines, and worse for link unfurlers (Facebook, Meetup, Slack), which
 * never execute JavaScript at all. This bakes the rendered markup in.
 *
 * Two builds are involved because Solid compiles JSX differently per target:
 * the client build produces DOM-building code, while the SSR build compiles the
 * same components into string concatenation and resolves solid-js/web to its
 * server entry. Only the client build's output ships; this one is scratch.
 */
import { readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

import { build } from 'vite';
import solidPlugin from 'vite-plugin-solid';

const appRoot = path.resolve(fileURLToPath(new URL('.', import.meta.url)), '..');
const ssrOutDir = path.join(appRoot, '.prerender');
const ssrEntryName = 'entry-prerender.mjs';
const distDir = path.join(appRoot, 'dist');
const indexPath = path.join(distDir, 'index.html');

// One entry per page. fileName sits at the top of dist/ so the relative asset
// paths (vite.config.ts base './') resolve on every page; Cloudflare's asset
// server serves /join from join.html. The home page keeps index.html's own
// title and description; the others replace them, along with the canonical
// and Open Graph address, so search results and link previews (Facebook,
// Meetup) name the right page.
const SITE_ORIGIN = 'https://stanislaus-humanists.org';
const pages = [
  { sitePageId: 'home', fileName: 'index.html' },
  {
    sitePageId: 'join',
    fileName: 'join.html',
    urlPath: '/join',
    title: 'Join Stanislaus Humanists — Membership',
    description:
      'Become a member of Stanislaus Humanists in Modesto, CA: $24 a year, or $36 for couples. Members vote for the Board and receive our newsletter.',
  },
  {
    sitePageId: 'renew',
    fileName: 'renew.html',
    urlPath: '/renew',
    title: 'Renew your membership — Stanislaus Humanists',
    description:
      'How to renew your Stanislaus Humanists membership: use the Renew button in the email Zeffy sends you before your membership ends.',
  },
  {
    sitePageId: 'donate',
    fileName: 'donate.html',
    urlPath: '/donate',
    title: 'Donate to Stanislaus Humanists',
    description:
      'Support Stanislaus Humanists in Modesto, CA with a one-time or monthly gift. Donations pay for our events and outreach in the Central Valley.',
  },
];

function escapeHtmlAttribute(text) {
  return text.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');
}

/** Gives a copy of index.html one page's title, description and address. */
function withPageMeta(doc, page) {
  if (!page.urlPath) return doc;
  const pageUrl = SITE_ORIGIN + page.urlPath;
  const title = escapeHtmlAttribute(page.title);
  const description = escapeHtmlAttribute(page.description);
  const replacements = [
    [/<title>[^<]*<\/title>/, `<title>${title}</title>`],
    [/(<link rel="canonical" href=")[^"]*(")/, `$1${pageUrl}$2`],
    [/(<meta property="og:url" content=")[^"]*(")/, `$1${pageUrl}$2`],
    [/(<meta\s+property="og:title"\s+content=")[^"]*(")/, `$1${title}$2`],
    [/(<meta\s+name="twitter:title"\s+content=")[^"]*(")/, `$1${title}$2`],
    [/(<meta\s+name="description"\s+content=")[^"]*(")/, `$1${description}$2`],
    [/(<meta\s+property="og:description"\s+content=")[^"]*(")/, `$1${description}$2`],
    [/(<meta\s+name="twitter:description"\s+content=")[^"]*(")/, `$1${description}$2`],
  ];
  for (const [pattern, replacement] of replacements) {
    if (!pattern.test(doc)) {
      // Loud, like the marker check below: a page silently left with the home
      // page's canonical address would tell search engines it's a duplicate.
      throw new Error(`index.html has nothing matching ${pattern} for ${page.fileName}.`);
    }
    doc = doc.replace(pattern, replacement);
  }
  return doc;
}

const HEAD_MARKER = '<!--app-head-->';
const HTML_MARKER = '<!--app-html-->';

// configFile: false so this build doesn't inherit the client config's base or
// the solid-devtools plugin, neither of which means anything server-side.
// CSS module class names are left at Vite's default in both builds so the two
// agree — a divergence here would surface as hydration mismatch, not an error.
await build({
  configFile: false,
  root: appRoot,
  logLevel: 'warn',
  plugins: [solidPlugin({ ssr: true })],
  resolve: {
    // "solid" picks each package's uncompiled JSX so this build's SSR transform
    // applies to it; "node" resolves solid-js/web to its server entry.
    conditions: ['solid', 'node'],
  },
  ssr: {
    // Must be compiled by the plugin above rather than left to Node, which
    // would load the browser-targeted dist and reach for document.
    noExternal: ['solid-js'],
  },
  build: {
    ssr: path.join(appRoot, 'src', 'entry-prerender.tsx'),
    outDir: ssrOutDir,
    target: 'esnext',
    emptyOutDir: true,
    minify: false,
    rollupOptions: { output: { entryFileNames: ssrEntryName } },
  },
});

try {
  const { renderPage } = await import(
    pathToFileURL(path.join(ssrOutDir, ssrEntryName)).href
  );
  const template = await readFile(indexPath, 'utf8');
  if (!template.includes(HTML_MARKER) || !template.includes(HEAD_MARKER)) {
    // Failing loudly matters: a silently un-injected build ships an empty #root,
    // and the browser entry hydrates against nothing, leaving a blank page.
    throw new Error(
      `index.html is missing ${HEAD_MARKER} or ${HTML_MARKER} — cannot inject prerendered output.`,
    );
  }

  for (const page of pages) {
    const { html, head } = renderPage(page.sitePageId);
    if (!html.trim()) {
      throw new Error(`Prerender produced empty markup for ${page.fileName}.`);
    }
    const doc = withPageMeta(template, page)
      .replace(HEAD_MARKER, head)
      .replace(HTML_MARKER, html);
    await writeFile(path.join(distDir, page.fileName), doc);
    console.log(`prerender: wrote ${html.length} bytes of markup into dist/${page.fileName}`);
  }
} finally {
  await rm(ssrOutDir, { recursive: true, force: true });
}
