import { createFileRoute,redirect } from '@tanstack/react-router';
export const Route=createFileRoute('/configuracion-de-cookies')({beforeLoad:()=>{throw redirect({to:'/$lang/$slug',params:{lang:'es',slug:'configuracion-de-cookies'}})}});
