import { createFileRoute, redirect } from '@tanstack/react-router';
export const Route = createFileRoute('/ambitos-de-certificacion')({ beforeLoad: () => { throw redirect({ to: '/$lang/$slug', params: { lang: 'es', slug: 'ambitos-de-certificacion' } }); } });
