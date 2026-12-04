import { createFileRoute,redirect } from '@tanstack/react-router';
export const Route=createFileRoute('/actualidad')({ staticData: { sitemap: false }, beforeLoad:()=>{throw redirect({to:'/$lang/$slug',params:{lang:'es',slug:'actualidad'}})}});
