/* @refresh reload */
import { hydrate, render } from 'solid-js/web';
import 'solid-devtools';

import './styles/global.css';
import App from './App';
import { isPaymentPagePath } from './data/site';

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
// The prerendered markup is always the scrolling home page. Opened directly at
// #/join, #/renew or #/donate, the app renders a different page, so there is
// nothing to adopt: clear #root and render from scratch instead.
const openedOnPaymentPage = isPaymentPagePath(window.location.hash.replace(/^#/, ''));

if (import.meta.env.DEV) {
  render(() => <App />, root!);
} else if (openedOnPaymentPage) {
  root!.textContent = '';
  render(() => <App />, root!);
} else {
  hydrate(() => <App />, root!);
}
