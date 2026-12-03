import { createFileRoute, redirect } from '@tanstack/react-router';
export const Route = createFileRoute('/consultar-certificado')({
  beforeLoad: () => {
    throw redirect({ to: '/$lang/$slug', params: { lang: 'es', slug: 'consultar-certificado' } });
  },
});