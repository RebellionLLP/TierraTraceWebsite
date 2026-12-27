import { useEffect } from 'react';

export const SITE_URL = 'https://www.tierratrace.in';

export type PageMeta = {
  title: string;
  description: string;
  path: string;
  image?: string;
  noindex?: boolean;
  jsonLd?: object;
};

/** Search results cut descriptions at about 160 characters, so long ones end at a whole word instead. */
export const clip = (text: string, max = 160) =>
  text.length <= max ? text : `${text.slice(0, max - 1).replace(/[\s,;:—-]+\S*$/, '')}…`;

export const pageUrl = (path: string) => SITE_URL + path;

let recorded: PageMeta | null = null;
/** Prerender only: the metadata of the page that was just rendered. */
export function takePageMeta() {
  const meta = recorded;
  recorded = null;
  return meta;
}
function record(meta: PageMeta) {
  if (import.meta.env.SSR) recorded = meta;
}

function setMeta(attr: 'name' | 'property', key: string, value: string | null) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (value === null) return el?.remove();
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.content = value;
}

/**
 * Title, description, canonical, Open Graph and optional JSON-LD for a page. Every page must call it:
 * the build writes these values into that page's HTML (scripts/prerender.mjs), and in the browser they
 * change when the visitor moves to another page.
 */
export function usePageMeta(meta: PageMeta) {
  record(meta);
  const { title, description, path, image, noindex, jsonLd } = meta;
  useEffect(() => {
    const short = clip(description);
    const url = pageUrl(path);
    document.title = title;
    setMeta('name', 'description', short);
    setMeta('name', 'robots', noindex ? 'noindex' : null);
    setMeta('property', 'og:title', title);
    setMeta('property', 'og:description', short);
    setMeta('property', 'og:url', url);
    setMeta('property', 'og:type', jsonLd ? 'article' : 'website');
    setMeta('property', 'og:image', SITE_URL + (image ?? '/og-image.png'));

    document.head.querySelector('link[rel="canonical"]')?.remove();
    if (!noindex) {
      const link = document.createElement('link');
      link.rel = 'canonical';
      link.href = url;
      document.head.appendChild(link);
    }

    // Structured data that belongs to one page only, whether it came from the build or from here.
    document.head.querySelectorAll('script[data-page-ld]').forEach((el) => {
      if (el.getAttribute('data-page-ld') !== path) el.remove();
    });
    if (jsonLd && !document.head.querySelector('script[data-page-ld]')) {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.dataset.pageLd = path;
      script.textContent = JSON.stringify(jsonLd);
      document.head.appendChild(script);
    }
  }, [title, description, path, image, noindex, jsonLd]);
}
