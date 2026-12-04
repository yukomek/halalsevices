import { createFileRoute,redirect } from '@tanstack/react-router';
export const Route=createFileRoute('/accesibilidad')({ staticData: { sitemap: false }, beforeLoad:()=>{throw redirect({to:'/$lang/$slug',params:{lang:'es',slug:'accesibilidad'}})}});
