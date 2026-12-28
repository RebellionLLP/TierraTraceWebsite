// Runs after both Vite builds. Writes one complete HTML file per page, plus 404.html, sitemap.xml and llms.txt, then
// checks the result: the build fails on a missing or repeated title, a wrong number of H1s or a dead link.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const root = path.resolve(import.meta.dirname, '..');
const dist = path.join(root, 'dist');
const { PAGES, SITE_URL, clip, pageUrl, render } = await import(pathToFileURL(path.join(root, 'dist-ssr/entry-server.js')).href);
const redirects = JSON.parse(fs.readFileSync(path.join(root, 'vercel.json'), 'utf8')).redirects.map((r) => r.source);
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const ld = (data, page) => `<script type="application/ld+json" data-page-ld="${page}">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`;
const nameOf = (title) => title.split(' | ')[0];

const rendered = new Map();
for (const { path: p } of [...PAGES, { path: '/404' }]) {
  const page = await render(p);
  if (!page.meta) throw new Error(`${p}: the page does not call usePageMeta`);
  rendered.set(p, page);
}

/** Home > parent pages that exist > this page. */
function breadcrumb(p) {
  const parts = p.split('/').filter(Boolean);
  const trail = parts.map((_, i) => '/' + parts.slice(0, i + 1).join('/')).filter((x) => rendered.has(x));
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: ['/', ...trail].map((x, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: x === '/' ? 'Home' : nameOf(rendered.get(x).meta.title),
      item: pageUrl(x),
    })),
  };
}

function head(p, meta) {
  const title = esc(meta.title);
  const description = esc(clip(meta.description));
  const tags = [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}" />`,
    meta.noindex ? '<meta name="robots" content="noindex" />' : `<link rel="canonical" href="${pageUrl(p)}" />`,
    `<meta property="og:type" content="${meta.jsonLd ? 'article' : 'website'}" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:url" content="${pageUrl(p)}" />`,
    `<meta property="og:image" content="${SITE_URL}${meta.image ?? '/og-image.png'}" />`,
  ];
  if (meta.jsonLd) tags.push(ld(meta.jsonLd, p));
  if (p !== '/' && !meta.noindex) tags.push(ld(breadcrumb(p), p));
  return tags.map((t) => `    ${t}\n`).join('');
}

// The browser finds these fonts only after the stylesheet, which delays the text and makes it jump.
const assets = fs.readdirSync(path.join(dist, 'assets'));
const fonts = [400, 600, 700].map((w) => {
  const file = assets.find((f) => f.startsWith(`be-vietnam-pro-latin-${w}-normal-`) && f.endsWith('.woff2'));
  if (!file) throw new Error(`font file for weight ${w} not found`);
  return `    <link rel="preload" href="/assets/${file}" as="font" type="font/woff2" crossorigin />\n`;
});

const bare = template
  // Each page is already complete HTML, so its text and main picture load before the script.
  .replace('<script type="module"', '<script type="module" fetchpriority="low"')
  .replace(/(?=\s*<link rel="stylesheet")/, () => `\n${fonts.join('').trimEnd()}`)
  .replace(/\s*<title>[\s\S]*?<\/title>/, '')
  .replace(/\s*<meta name="description"[^>]*>/, '')
  .replace(/\s*<meta property="og:(?:type|title|description|url|image)"[^>]*>/g, '');

const errors = [];
const titles = new Map();
const descriptions = new Map();
for (const [p, { html, meta }] of rendered) {
  // Function replacements, so a "$" in the content is never read as a pattern.
  const out = bare
    .replace('</head>', () => `${head(p, meta)}  </head>`)
    .replace('<div id="root"></div>', () => `<div id="root" data-path="${p}">${html}</div>`);
  const file = path.join(dist, p === '/' ? 'index.html' : `${p}.html`);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, out);

  const fail = (msg) => errors.push(`${p}: ${msg}`);
  const h1 = (html.match(/<h1[\s>]/g) ?? []).length;
  if (h1 !== 1) fail(`${h1} H1 elements`);
  if (!out.includes('data-path=')) fail('page HTML was not inserted');
  if (/<div hidden id="S:/.test(html)) fail('content is hidden until a script runs');
  for (const [, href] of html.matchAll(/<a\b[^>]*?\shref="(\/[^"#?]*)/g))
    if (!rendered.has(href) && !redirects.includes(href)) fail(`dead link ${href}`);
  if (meta.noindex) continue;
  if (meta.title.length > 65) fail(`title is ${meta.title.length} characters`);
  if (titles.has(meta.title)) fail(`same title as ${titles.get(meta.title)}`);
  if (descriptions.has(meta.description)) fail(`same description as ${descriptions.get(meta.description)}`);
  titles.set(meta.title, p);
  descriptions.set(meta.description, p);
}

const listed = PAGES.filter(({ path: p }) => !rendered.get(p).meta.noindex);
fs.writeFileSync(
  path.join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${listed
    .map(({ path: p, lastmod }) => `  <url><loc>${pageUrl(p)}</loc>${lastmod ? `<lastmod>${lastmod}</lastmod>` : ''}</url>`)
    .join('\n')}\n</urlset>\n`,
);

// A plain list of the pages for AI assistants that read it (llmstxt.org). Google does not use it.
const group = { platform: 'Products', industries: 'Industries', insights: 'Rules and guides', help: 'Help', docs: 'Documentation' };
const line = ({ path: p }) => `- [${nameOf(rendered.get(p).meta.title)}](${pageUrl(p)}): ${rendered.get(p).meta.description}`;
fs.writeFileSync(
  path.join(dist, 'llms.txt'),
  `# TierraTrace\n\n> ${rendered.get('/').meta.description}\n\nTierraTrace is made by Rebellion LLP in Tamil Nadu, India. It is built and in testing. It is a different product from TerraTrace.\n` +
    Object.entries(group)
      .map(([dir, name]) => `\n## ${name}\n\n${listed.filter((x) => x.path.split('/')[1] === dir).map(line).join('\n')}\n`)
      .join('') +
    `\n## Contact\n\n${line({ path: '/contact' })}\n`,
);

if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}
console.log(`prerender ok: ${rendered.size} pages, ${listed.length} in the sitemap`);
