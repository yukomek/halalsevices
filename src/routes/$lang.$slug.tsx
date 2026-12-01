import { createFileRoute,notFound } from '@tanstack/react-router';
import { Page } from '@/components/nour/site';
import { isLang,keyFromSlug } from '@/lib/nour-content';
import { publicContentOptions } from '@/lib/nour-query';
import { pageHead } from '@/lib/nour-head';
export const Route=createFileRoute('/$lang/$slug')({validateSearch:(s:Record<string,unknown>):{category?:string}=>typeof s['category']==='string'?{category:s['category']}:{},beforeLoad:({params})=>{if(!isLang(params.lang)||!keyFromSlug(params.lang,params.slug))throw notFound()},loader:({context})=>context.queryClient.ensureQueryData(publicContentOptions),head:({params})=>pageHead(isLang(params.lang)?params.lang:'es',isLang(params.lang)?keyFromSlug(params.lang,params.slug):undefined),component:ContentPage});
function ContentPage(){const {lang,slug}=Route.useParams();const {category}=Route.useSearch();if(!isLang(lang))return null;const page=keyFromSlug(lang,slug);return page?<Page lang={lang} page={page} {...(category?{category}:{})}/>:null}
