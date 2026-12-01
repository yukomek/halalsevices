import { createFileRoute,redirect } from '@tanstack/react-router';
export const Route=createFileRoute('/sectores')({beforeLoad:()=>{throw redirect({to:'/$lang/$slug',params:{lang:'es',slug:'sectores'}})}});
