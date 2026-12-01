import { createFileRoute,redirect } from '@tanstack/react-router';
export const Route=createFileRoute('/calidad-y-trazabilidad')({beforeLoad:()=>{throw redirect({to:'/$lang/$slug',params:{lang:'es',slug:'calidad-y-trazabilidad'}})}});
