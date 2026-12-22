import { useEffect } from 'react';
import type { SeoPageData } from '../data/seoData';
import { SITE_CONFIG } from '../data/siteConfig';
import { getJsonLd, getSeoMetadata } from '../utils/seo';

function setMeta(attribute: 'name' | 'property', key: string, content: string): void {
  let element = document.head.querySelector<HTMLMetaElement>(
    `meta[${attribute}="${key}"]`,
  );
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.content = content;
}

export function SeoHead({ page }: { page: SeoPageData }) {
  useEffect(() => {
    const origin = window.location.origin;
    const metadata = getSeoMetadata(page, origin);

    document.title = metadata.title;
    setMeta('name', 'description', metadata.description);
    setMeta('name', 'robots', metadata.robots);
    setMeta('property', 'og:title', metadata.title);
    setMeta('property', 'og:description', metadata.description);
    setMeta('property', 'og:image', metadata.imageUrl);
    setMeta('property', 'og:url', metadata.canonicalUrl);
    setMeta('property', 'og:type', metadata.ogType);
    setMeta('name', 'twitter:title', metadata.title);
    setMeta('name', 'twitter:description', metadata.description);
    setMeta('name', 'twitter:image', metadata.imageUrl);
    if (SITE_CONFIG.tracking.gscVerification) {
      setMeta(
        'name',
        'google-site-verification',
        SITE_CONFIG.tracking.gscVerification,
      );
    }

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = metadata.canonicalUrl;

    let jsonLd = document.querySelector<HTMLScriptElement>('script#seo-jsonld');
    if (!jsonLd) {
      jsonLd = document.createElement('script');
      jsonLd.id = 'seo-jsonld';
      jsonLd.type = 'application/ld+json';
      document.head.appendChild(jsonLd);
    }
    jsonLd.textContent = JSON.stringify(getJsonLd(page, origin));
  }, [page]);

  return null;
}
