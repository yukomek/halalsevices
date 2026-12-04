import { createFileRoute, redirect } from '@tanstack/react-router';
export const Route = createFileRoute('/proceso-de-certificacion')({ staticData: { sitemap: false }, beforeLoad: () => {
    throw redirect({ to: '/$lang/$slug', params: { lang: 'es', slug: 'proceso-de-certificacion' } });
  },
});