import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter, HashRouter } from 'react-router-dom';
import '@fontsource/anton/latin-400.css';
import '@fontsource/be-vietnam-pro/latin-400.css';
import '@fontsource/be-vietnam-pro/latin-500.css';
import '@fontsource/be-vietnam-pro/latin-600.css';
import '@fontsource/be-vietnam-pro/latin-700.css';
import '@fontsource/be-vietnam-pro/latin-800.css';
import './index.css';
import './styles/motion.css';
import App from './App';

// Real addresses on the website; the one-file preview (preview/index.html) has no server, so it keeps `#/`.
const Router = import.meta.env.MODE === 'singlefile' ? HashRouter : BrowserRouter;
const root = document.getElementById('root')!;
const app = (
  <StrictMode>
    <Router>
      <App />
    </Router>
  </StrictMode>
);

// The build stores the page's HTML in #root. Take it over only when it is this exact page: the 404 file is
// served for any unknown address, and `?category=` changes what the support form shows first.
const path = window.location.pathname.replace(/(.)\/$/, '$1');
const sameHtml = root.dataset.path === path && !new URLSearchParams(window.location.search).has('category');
if (sameHtml) {
  // Starting the app takes long enough on a phone to hold back the first picture, and the HTML is already
  // complete, so wait until the browser has drawn it. The timer covers hidden tabs, which draw nothing.
  let started = false;
  const start = () => {
    if (started) return;
    started = true;
    hydrateRoot(root, app);
  };
  setTimeout(start, 1500);
  new PerformanceObserver((list) => {
    if (list.getEntriesByName('first-contentful-paint').length) setTimeout(start);
  }).observe({ type: 'paint', buffered: true });
} else createRoot(root).render(app);
