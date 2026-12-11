import type { Component } from 'solid-js';
import { Match, Switch } from 'solid-js';

import Header from './components/layout/Header';
import Sections from './components/layout/Sections';
import Footer from './components/layout/Footer';
import JoinPage from './components/pages/JoinPage';
import RenewPage from './components/pages/RenewPage';
import DonatePage from './components/pages/DonatePage';
import type { SitePageId } from './data/site';

// No router. The home page is one long page: every link to a section is a
// plain "#section-id" fragment, so the browser does the scrolling itself
// (smooth scrolling from scroll-behavior in global.css, the sticky header
// offset from scroll-margin-top).
//
// Join, Renew and Donate are separate pages: separate HTML files, each
// prerendered with its own sitePageId (scripts/prerender.mjs), and hydrated
// with the same one in the browser (src/index.tsx). Moving between pages is an
// ordinary link and a full page load.
const App: Component<{ sitePageId: SitePageId }> = (props) => {
  return (
    <>
      <Header sitePageId={props.sitePageId} />
      <main>
        <Switch fallback={<Sections />}>
          <Match when={props.sitePageId === 'join'}>
            <JoinPage />
          </Match>
          <Match when={props.sitePageId === 'renew'}>
            <RenewPage />
          </Match>
          <Match when={props.sitePageId === 'donate'}>
            <DonatePage />
          </Match>
        </Switch>
      </main>
      <Footer />
    </>
  );
};

export default App;
