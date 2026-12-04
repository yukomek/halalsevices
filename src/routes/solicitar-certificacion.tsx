import { createFileRoute, redirect } from '@tanstack/react-router';
export const Route = createFileRoute('/solicitar-certificacion')({ staticData: { sitemap: false }, beforeLoad: () => { throw redirect({ to: '/$lang/$slug', params: { lang: 'es', slug: 'solicitar-certificacion' } }); } });
