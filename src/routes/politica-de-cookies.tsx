import { createFileRoute,redirect } from '@tanstack/react-router';
export const Route=createFileRoute('/politica-de-cookies')({beforeLoad:()=>{throw redirect({to:'/$lang/$slug',params:{lang:'es',slug:'politica-de-cookies'}})}});
