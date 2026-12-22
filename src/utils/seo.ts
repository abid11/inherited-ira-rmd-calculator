export const SITE_URL = 'https://inherited-ira-rmd-calculator.vercel.app';
export const SITE_NAME = 'Inherited IRA RMD Calculator';

export interface RouteSeoMeta {
  title: string;
  description: string;
  path: string;
  type?: 'website' | 'article';
  jsonLd: Record<string, unknown>;
}

function setMetaTag(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function setCanonical(url: string) {
  let link = document.head.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', url);
}

function setJsonLd(data: Record<string, unknown>) {
  let script = document.getElementById('route-jsonld');
  if (!script) {
    script = document.createElement('script');
    script.id = 'route-jsonld';
    script.setAttribute('type', 'application/ld+json');
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(data);
}

export function applyRouteSeo(meta: RouteSeoMeta) {
  const canonicalUrl = `${SITE_URL}${meta.path === '/' ? '/' : meta.path}`;
  document.title = meta.title;
  setMetaTag('name', 'description', meta.description);
  setMetaTag('property', 'og:title', meta.title);
  setMetaTag('property', 'og:description', meta.description);
  setMetaTag('property', 'og:type', meta.type ?? 'website');
  setMetaTag('property', 'og:url', canonicalUrl);
  setMetaTag('property', 'og:site_name', SITE_NAME);
  setMetaTag('name', 'twitter:title', meta.title);
  setMetaTag('name', 'twitter:description', meta.description);
  setCanonical(canonicalUrl);
  setJsonLd(meta.jsonLd);
}
