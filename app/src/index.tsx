/* @refresh reload */
import { hydrate, render } from 'solid-js/web';
import 'solid-devtools';

import './styles/global.css';
import App from './App';
import { sitePageIdFromPathname } from './data/site';

const root = document.getElementById('root');

if (import.meta.env.DEV && !(root instanceof HTMLElement)) {
  throw new Error(
    'Root element not found. Did you forget to add it to your index.html? Or maybe the id attribute got misspelled?',
  );
}

// Production builds are prerendered (scripts/prerender.mjs), so #root already
// holds the markup and its hydration markers — adopt it instead of rebuilding,
// which keeps the prerendered paint on screen rather than flashing it away.
// The dev server serves index.html unprocessed, leaving #root empty, and
// hydrate() on an empty container has no markers to adopt and renders nothing.
//
// Each page (index.html, join.html, ...) was prerendered for its own address,
// so hydrate the same page the address names; a different one would match no
// hydration keys.
const sitePageId = sitePageIdFromPathname(window.location.pathname);

if (import.meta.env.DEV) {
  render(() => <App sitePageId={sitePageId} />, root!);
} else {
  hydrate(() => <App sitePageId={sitePageId} />, root!);
}

// Old addresses that still circulate in posts, bookmarks and flyers:
// - Before the site dropped its hash router: "#/membership",
//   "#/about-us/board". The section to show was always the last part, so they
//   become "#membership" / "#board" ("#/" becomes "#home").
// - The Membership section is now the Join page, so "#membership" (old or new
//   style) opens /join. "#join", "#renew" and "#donate" open those pages too.
//
// location.replace() rather than history.replaceState(): it is a real
// navigation, so the browser scrolls to the section itself (with the header
// offset from scroll-margin-top), or loads the page, and the old address
// leaves no entry in Back. Runs after render/hydrate so the section exists in
// dev too, and again on hashchange, because typing a "#/..." address into a
// tab that already shows the site changes only the fragment and doesn't
// reload.
const pageForOldSectionId: Record<string, string> = {
  membership: '/join',
  join: '/join',
  renew: '/renew',
  donate: '/donate',
};

function redirectOldAddress() {
  const oldRouterHash = window.location.hash.match(/^#\/(.*)$/);
  const sectionId = oldRouterHash
    ? (oldRouterHash[1].split('/').filter(Boolean).pop() ?? 'home')
    : window.location.hash.replace(/^#/, '');

  const pagePath = pageForOldSectionId[sectionId];
  if (pagePath) {
    window.location.replace(pagePath);
  } else if (oldRouterHash) {
    window.location.replace(`#${sectionId}`);
  }
}

redirectOldAddress();
window.addEventListener('hashchange', redirectOldAddress);
