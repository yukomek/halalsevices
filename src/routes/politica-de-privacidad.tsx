import { createFileRoute,redirect } from '@tanstack/react-router';
export const Route=createFileRoute('/politica-de-privacidad')({ staticData: { sitemap: false }, beforeLoad:()=>{throw redirect({to:'/$lang/$slug',params:{lang:'es',slug:'politica-de-privacidad'}})}});
