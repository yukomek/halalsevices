import { copy, pagePath, type Lang, type PageKey } from './nour-content';

const BASE_URL = 'https://www.halalservices.es';

const homeTitles: Record<Lang, string> = {
  es: 'HALAL SERVICES — Inspección, control y certificación Halal',
  fr: 'HALAL SERVICES — Inspection, contrôle et certification Halal',
  en: 'HALAL SERVICES — Halal Inspection, Control and Certification',
};

export function pageHead(lang: Lang, page?: PageKey, isRoot = false) {
  const t = copy[lang];
  const title = page ? `${t.titles[page]} | HALAL SERVICES` : homeTitles[lang];
  const description = (page ? t.intros[page] : undefined) ?? t.intro;
  const canonicalPath = isRoot && !page ? '/' : pagePath(lang, page);
  const canonicalUrl = `${BASE_URL}${canonicalPath}`;
  return {
    meta: [
      { title },
      { name: 'description', content: description },
      { property: 'og:title', content: title },
      { property: 'og:description', content: description },
      { property: 'og:url', content: canonicalUrl },
      { property: 'og:type', content: 'website' },
      { name: 'twitter:card', content: 'summary_large_image' },
    ],
    links: [
      { rel: 'canonical', href: canonicalUrl },
      ...(['es', 'fr', 'en'] as Lang[]).map((l) => ({
        rel: 'alternate',
        hrefLang: l,
        href: `${BASE_URL}${pagePath(l, page)}`,
      })),
    ],
  };
}
