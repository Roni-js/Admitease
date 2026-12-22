import type { SeoPageData } from '../data/seoData';

export interface SeoMetadata {
  title: string;
  description: string;
  canonicalUrl: string;
  imageUrl: string;
  robots: string;
  ogType: 'website' | 'article';
}

export function getSeoMetadata(page: SeoPageData, origin: string): SeoMetadata {
  const base = origin.replace(/\/+$/, '');
  const image = page.image?.startsWith('http')
    ? page.image
    : `${base}${page.image ?? '/assets/admitease-logo-transparent.webp'}`;
  return {
    title: page.title,
    description: page.description,
    canonicalUrl: `${base}${page.path}`,
    imageUrl: image,
    robots: page.noindex ? 'noindex, nofollow' : 'index, follow',
    ogType: page.kind === 'blog' ? 'article' : 'website',
  };
}

function absoluteUrl(origin: string, path: string): string {
  if (/^https?:\/\//i.test(path)) return path;
  return `${origin.replace(/\/+$/, '')}${path.startsWith('/') ? path : `/${path}`}`;
}

export function getJsonLd(page: SeoPageData, origin: string): object {
  const metadata = getSeoMetadata(page, origin);
  const graph: object[] = [
    {
      '@type': 'Organization',
      '@id': `${origin.replace(/\/+$/, '')}/#organization`,
      name: 'AdmitEase',
      url: origin,
      logo: {
        '@type': 'ImageObject',
        url: absoluteUrl(origin, '/assets/admitease-logo-transparent.webp'),
      },
    },
    {
      '@type': 'WebSite',
      '@id': `${origin.replace(/\/+$/, '')}/#website`,
      url: origin,
      name: 'AdmitEase',
      publisher: { '@id': `${origin.replace(/\/+$/, '')}/#organization` },
      inLanguage: 'en-IN',
    },
    {
      '@type': 'WebPage',
      '@id': `${metadata.canonicalUrl}#webpage`,
      url: metadata.canonicalUrl,
      name: page.title,
      description: page.description,
      isPartOf: { '@id': `${origin.replace(/\/+$/, '')}/#website` },
      inLanguage: 'en-IN',
      dateModified: page.updatedAt,
    },
  ];

  if (page.breadcrumbs.length > 0) {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: page.breadcrumbs.map((item, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: item.label,
        item: absoluteUrl(origin, item.href),
      })),
    });
  }

  if (page.faqs.length > 0) {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: page.faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    });
  }

  if (page.kind === 'blog') {
    graph.push({
      '@type': 'Article',
      headline: page.h1,
      description: page.description,
      author: {
        '@type': 'Organization',
        name: page.author ?? 'AdmitEase Editorial Team',
      },
      publisher: { '@id': `${origin.replace(/\/+$/, '')}/#organization` },
      dateModified: page.updatedAt,
      datePublished: page.updatedAt,
      mainEntityOfPage: metadata.canonicalUrl,
      image: metadata.imageUrl,
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function renderInitialSeoContent(page: SeoPageData): string {
  const sections = page.sections
    .map(
      (section) =>
        `<section><h2>${escapeHtml(section.heading)}</h2>${section.paragraphs
          .map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`)
          .join('')}</section>`,
    )
    .join('');
  const faqs = page.faqs
    .map(
      (faq) =>
        `<section><h2>${escapeHtml(faq.question)}</h2><p>${escapeHtml(faq.answer)}</p></section>`,
    )
    .join('');
  const listItems = (page.listItems ?? [])
    .map(
      (item) =>
        `<li><a href="${escapeHtml(item.href)}">${escapeHtml(item.label)}</a>${item.description ? `<p>${escapeHtml(item.description)}</p>` : ''}</li>`,
    )
    .join('');

  return `<noscript><main id="seo-content"><h1>${escapeHtml(page.h1)}</h1><p>${escapeHtml(page.intro)}</p>${sections}${listItems ? `<ul>${listItems}</ul>` : ''}${faqs}</main></noscript>`;
}

function replaceMeta(html: string, attribute: 'name' | 'property', key: string, content: string): string {
  const escapedKey = key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const regex = new RegExp(
    `<meta\\s+${attribute}="${escapedKey}"\\s+content="[^"]*"\\s*/?>`,
    'i',
  );
  const tag = `<meta ${attribute}="${key}" content="${escapeHtml(content)}" />`;
  return regex.test(html) ? html.replace(regex, tag) : html.replace('</head>', `${tag}\n</head>`);
}

export function injectSeoHtml(
  html: string,
  page: SeoPageData,
  origin: string,
  gscVerification?: string,
): string {
  const metadata = getSeoMetadata(page, origin);
  let output = html.replace(/<title>[^<]*<\/title>/i, `<title>${escapeHtml(metadata.title)}</title>`);
  output = replaceMeta(output, 'name', 'description', metadata.description);
  output = replaceMeta(output, 'property', 'og:title', metadata.title);
  output = replaceMeta(output, 'property', 'og:description', metadata.description);
  output = replaceMeta(output, 'property', 'og:image', metadata.imageUrl);
  output = replaceMeta(output, 'property', 'og:url', metadata.canonicalUrl);
  output = replaceMeta(output, 'property', 'og:type', metadata.ogType);
  output = replaceMeta(output, 'name', 'twitter:title', metadata.title);
  output = replaceMeta(output, 'name', 'twitter:description', metadata.description);
  output = replaceMeta(output, 'name', 'twitter:image', metadata.imageUrl);
  output = replaceMeta(output, 'name', 'robots', metadata.robots);
  if (gscVerification) {
    output = replaceMeta(
      output,
      'name',
      'google-site-verification',
      gscVerification,
    );
  }

  const canonical = `<link rel="canonical" href="${escapeHtml(metadata.canonicalUrl)}" />`;
  output = output.replace(/<link rel="canonical"[^>]*>/i, canonical);
  if (!/<link rel="canonical"/i.test(output)) {
    output = output.replace('</head>', `${canonical}\n</head>`);
  }

  const jsonLd = JSON.stringify(getJsonLd(page, origin)).replace(/</g, '\\u003c');
  const jsonLdScript = `<script type="application/ld+json">${jsonLd}</script>`;
  output = output.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/i, jsonLdScript);
  if (!output.includes(jsonLdScript)) {
    output = output.replace('</head>', `${jsonLdScript}\n</head>`);
  }

  output = output.replace(
    '</body>',
    `${renderInitialSeoContent(page)}\n</body>`,
  );
  return output;
}
