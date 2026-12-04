import { createFileRoute,redirect } from '@tanstack/react-router';
export const Route=createFileRoute('/que-es-halal')({ staticData: { sitemap: false }, beforeLoad:()=>{throw redirect({to:'/$lang/$slug',params:{lang:'es',slug:'que-es-halal'}})}});
