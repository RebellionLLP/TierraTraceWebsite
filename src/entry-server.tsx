import { StrictMode } from 'react';
import { prerender } from 'react-dom/static';
import { StaticRouter } from 'react-router-dom';
import App from './App';
import { INDUSTRY_PAGES } from './data/industryPages';
import { ACTIVE_CATEGORIES, PUBLISHED, articlePath } from './data/insights';
import { GUIDE_CHECKED } from './data/softwareGuides';
import { DOCS } from './data/support/docs';
import { HELP_ARTICLES } from './data/support/help';
import { takePageMeta } from './lib/usePageMeta';

export { SITE_URL, clip, pageUrl } from './lib/usePageMeta';

/** Their rules table was last checked, and the page last changed, on GUIDE_CHECKED. */
const SOFTWARE_PAGES = ['/platform/passport', '/platform/trace'];

/** Every public page, with the date its content last changed when the content records one. */
export const PAGES: { path: string; lastmod?: string }[] = [
  ...[
    '/',
    '/platform/passport',
    '/platform/trace',
    '/platform/carbon',
    '/platform/verify',
    '/platform/atlas',
    '/platform/studio',
    '/platform/insights',
    '/platform/connect',
    '/contact',
    '/insights',
    '/support',
    '/help',
    '/privacy',
    '/terms',
    '/credits',
    '/newsroom',
  ].map((path) => ({ path, lastmod: SOFTWARE_PAGES.includes(path) ? GUIDE_CHECKED : undefined })),
  ...INDUSTRY_PAGES.map((p) => ({ path: `/industries/${p.slug}`, lastmod: p.updated })),
  ...ACTIVE_CATEGORIES.map((c) => ({ path: `/insights/${c.id}` })),
  ...PUBLISHED.map((a) => ({ path: articlePath(a), lastmod: a.updatedAt ?? a.publishedAt })),
  ...HELP_ARTICLES.map((a) => ({ path: `/help/${a.slug}`, lastmod: a.updated })),
  ...DOCS.map((d) => ({ path: d.slug === 'overview' ? '/docs' : `/docs/${d.slug}`, lastmod: d.updated })),
];

/** Waits for the page's lazy code, then returns its complete HTML and metadata. */
export async function render(path: string) {
  const { prelude } = await prerender(
    <StrictMode>
      <StaticRouter location={path}>
        <App />
      </StaticRouter>
    </StrictMode>,
    // Keep the page body in place. By default React moves large sections to the end and needs a script to put them back.
    { progressiveChunkSize: Number.MAX_SAFE_INTEGER },
  );
  return { html: await new Response(prelude).text(), meta: takePageMeta() };
}
