import { createFileRoute,redirect } from '@tanstack/react-router';
export const Route=createFileRoute('/solicitar-informacion')({beforeLoad:()=>{throw redirect({to:'/$lang/$slug',params:{lang:'es',slug:'solicitar-informacion'}})}});
