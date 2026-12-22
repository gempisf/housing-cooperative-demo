import { isLocalImage } from '@/utils/images';
import { useEffect } from 'react';
import { siteConfig } from '@/data/siteConfig';

interface SeoProps {
  /** Page title. Leave empty on the home page. */
  title?: string;
  description?: string;
  image?: string;
  noIndex?: boolean;
}

function setMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

/** Lightweight per-page SEO: title, description, Open Graph, canonical and indexing. */
export function Seo({ title, description = siteConfig.description, image, noIndex }: SeoProps) {
  useEffect(() => {
    const fullTitle = title
      ? `${title} | ${siteConfig.shortName}`
      : `${siteConfig.name} | ${siteConfig.tagline}`;
    document.title = fullTitle;
    setMeta('name', 'description', description);
    setMeta('property', 'og:title', fullTitle);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:type', 'website');
    setMeta(
      'property',
      'og:image',
      new URL(image && isLocalImage(image) ? image : '/share.jpg', siteConfig.url).href,
    );
    const pageUrl = siteConfig.url + (window.location.pathname.replace(/\/+$/, '') || '/');
    setMeta('property', 'og:url', pageUrl);

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = pageUrl;

    setMeta('name', 'robots', noIndex ? 'noindex' : 'index,follow');
  }, [title, description, image, noIndex]);

  return null;
}
