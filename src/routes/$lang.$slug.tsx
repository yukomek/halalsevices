import { createFileRoute, notFound, redirect } from '@tanstack/react-router';
import { Page } from '@/components/nour/site';
import { isLang, keyFromSlug, legacySlugs, slugs } from '@/lib/nour-content';
import { publicContentOptions } from '@/lib/nour-query';
import { pageHead } from '@/lib/nour-head';

export const Route = createFileRoute('/$lang/$slug')({
  staticData: { sitemap: true },
  beforeLoad: ({ params }) => {
    if (!isLang(params.lang)) throw notFound();
    const moved = legacySlugs[params.lang][params.slug];
    if (moved) throw redirect({ to: '/$lang/$slug', params: { lang: params.lang, slug: slugs[params.lang][moved] } });
    if (!keyFromSlug(params.lang, params.slug)) throw notFound();
  },
  loader: ({ context }) => context.queryClient.ensureQueryData(publicContentOptions),
  head: ({ params }) =>
    pageHead(isLang(params.lang) ? params.lang : 'es', isLang(params.lang) ? keyFromSlug(params.lang, params.slug) : undefined),
  component: ContentPage,
});

function ContentPage() {
  const { lang, slug } = Route.useParams();
  if (!isLang(lang)) return null;
  const page = keyFromSlug(lang, slug);
  return page ? <Page lang={lang} page={page} /> : null;
}
