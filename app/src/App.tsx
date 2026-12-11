import type { Component, ParentComponent } from 'solid-js';
import { HashRouter, Route } from '@solidjs/router';
import type { RouterProps } from '@solidjs/router';

import RootLayout from './routes/RootLayout';
import Sections from './routes/Sections';
import JoinPage from './components/pages/JoinPage';
import RenewPage from './components/pages/RenewPage';
import DonatePage from './components/pages/DonatePage';

// The prerender pass renders this same tree under StaticRouter at "/",
// because HashRouter reads window.location and there is no window in Node.
// Swapping the router is safe for hydration as long as the browser also
// resolves to the catch-all <Sections />, which every section link does. The
// Join, Renew and Donate pages are the exception: their markup is not the
// prerendered markup, so src/index.tsx renders them from scratch instead of
// hydrating. The prerender's router must also sit at the same component depth
// as HashRouter here, or no hydration key matches. See src/entry-prerender.tsx.
export type RouterComponent = ParentComponent<Omit<RouterProps, 'children'>>;

const App: Component<{ router?: RouterComponent }> = (props) => {
  const Router = props.router ?? (HashRouter as RouterComponent);

  return (
    <Router root={RootLayout}>
      <Route path="/join" component={JoinPage} />
      <Route path="/renew" component={RenewPage} />
      <Route path="/donate" component={DonatePage} />
      <Route path="*" component={Sections} />
    </Router>
  );
};

export default App;
