import { createFileRoute, notFound } from '@tanstack/react-router';
import { Home } from '@/components/nour/site';
import { isLang } from '@/lib/nour-content';
import { publicContentOptions } from '@/lib/nour-query';
import { pageHead } from '@/lib/nour-head';
export const Route=createFileRoute('/$lang/')({staticData:{sitemap:true},beforeLoad:({params})=>{if(!isLang(params.lang))throw notFound()},loader:({context})=>context.queryClient.ensureQueryData(publicContentOptions),head:({params})=>pageHead(isLang(params.lang)?params.lang:'es'),component:LangHome});
function LangHome(){const {lang}=Route.useParams();return isLang(lang)?<Home lang={lang}/>:null}
