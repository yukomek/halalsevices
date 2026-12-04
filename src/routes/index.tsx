import { createFileRoute } from '@tanstack/react-router';
import { Home } from '@/components/nour/site';
import { publicContentOptions } from '@/lib/nour-query';
import { pageHead } from '@/lib/nour-head';
export const Route=createFileRoute('/')({staticData:{sitemap:true},head:()=>pageHead('es',undefined,true),loader:({context})=>context.queryClient.ensureQueryData(publicContentOptions),component:Index});
function Index(){return <Home lang="es"/>}
