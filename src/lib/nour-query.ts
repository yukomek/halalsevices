import { queryOptions } from '@tanstack/react-query';
import { getPublicContent } from './nour.functions';
export const publicContentOptions=queryOptions({queryKey:['nour-public'],queryFn:()=>getPublicContent(),staleTime:60000});
