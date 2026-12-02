import { createFileRoute, redirect } from '@tanstack/react-router';
export const Route = createFileRoute('/servicios-halal')({ beforeLoad: () => { throw redirect({ to: '/$lang/$slug', params: { lang: 'es', slug: 'servicios-halal' } }); } });
