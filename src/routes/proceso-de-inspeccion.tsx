import { createFileRoute, redirect } from '@tanstack/react-router';
export const Route = createFileRoute('/proceso-de-inspeccion')({ staticData: { sitemap: false }, beforeLoad: () => { throw redirect({ to: '/$lang/$slug', params: { lang: 'es', slug: 'proceso-de-inspeccion' } }); } });
