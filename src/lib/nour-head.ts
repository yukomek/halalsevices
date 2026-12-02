import { copy, pagePath, type Lang, type PageKey } from './nour-content';

export function pageHead(lang: Lang, page?: PageKey) {
  const t = copy[lang];
  const title = `${page ? t.titles[page] : t.slogan} | NOUR HALAL FOODS`;
  const description = (page ? t.intros[page] : undefined) ?? t.intro;
  return {
    meta: [
      { title },
      { name: 'description', content: description },
      { property: 'og:title', content: title },
      { property: 'og:description', content: description },
      { property: 'og:type', content: 'website' },
      { name: 'twitter:card', content: 'summary_large_image' },
    ],
    links: (['es', 'fr', 'en'] as Lang[]).map((l) => ({
      rel: 'alternate',
      hrefLang: l,
      href: pagePath(l, page),
    })),
  };
}
