import { createFileRoute, redirect } from '@tanstack/react-router';
export const Route = createFileRoute('/certificacion-carne-halal')({ staticData: { sitemap: false }, beforeLoad: () => { throw redirect({ to: '/$lang/$slug', params: { lang: 'es', slug: 'certificacion-carne-halal' } }); } });
