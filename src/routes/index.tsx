import { createFileRoute } from '@tanstack/react-router';
import { Home } from '@/components/nour/site';
import { publicContentOptions } from '@/lib/nour-query';
import { pageHead } from '@/lib/nour-head';
export const Route=createFileRoute('/')({head:()=>pageHead('es'),loader:({context})=>context.queryClient.ensureQueryData(publicContentOptions),component:Index});
function Index(){return <Home lang="es"/>}
