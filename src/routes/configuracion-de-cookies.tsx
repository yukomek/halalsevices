import { createFileRoute,redirect } from '@tanstack/react-router';
export const Route=createFileRoute('/configuracion-de-cookies')({ staticData: { sitemap: false }, beforeLoad:()=>{throw redirect({to:'/$lang/$slug',params:{lang:'es',slug:'configuracion-de-cookies'}})}});
