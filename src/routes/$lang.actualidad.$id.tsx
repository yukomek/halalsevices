import { createFileRoute, notFound } from '@tanstack/react-router';
import { Detail } from '@/components/nour/site';
import { isLang } from '@/lib/nour-content';
import { publicContentOptions } from '@/lib/nour-query';

export const Route = createFileRoute('/$lang/actualidad/$id')({
  beforeLoad: ({ params }) => { if (!isLang(params.lang)) throw notFound(); },
  loader: async ({ context, params }) => {
    const data = await context.queryClient.ensureQueryData(publicContentOptions);
    const item = data.articles.find((p) => p.slug === params.id);
    if (!item) throw notFound();
    return item;
  },
  head: ({ loaderData, params }) => {
    const value = loaderData?.translations;
    const tx = value && typeof value === 'object' && !Array.isArray(value) ? value[params.lang] : null;
    const title = tx && typeof tx === 'object' && !Array.isArray(tx) && typeof tx['name'] === 'string' ? tx['name'] : 'NOUR HALAL FOODS';
    const description = tx && typeof tx === 'object' && !Array.isArray(tx) && typeof tx['description'] === 'string' ? tx['description'] : title;
    return {
      meta: [
        { title: `${title} | NOUR HALAL FOODS` },
        { name: 'description', content: description },
        { property: 'og:title', content: title },
        { property: 'og:description', content: description },
        { property: 'og:type', content: 'article' },
        { name: 'twitter:card', content: 'summary_large_image' },
        ...(loaderData?.image_url.startsWith('https://') ? [{ property: 'og:image', content: loaderData.image_url }, { name: 'twitter:image', content: loaderData.image_url }] : []),
      ],
    };
  },
  component: ItemPage,
});

function ItemPage() {
  const { lang, id } = Route.useParams();
  return isLang(lang) ? <Detail lang={lang} id={id} /> : null;
}
