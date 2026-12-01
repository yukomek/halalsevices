import { createFileRoute,redirect } from '@tanstack/react-router';
export const Route=createFileRoute('/certificacion-halal')({beforeLoad:()=>{throw redirect({to:'/$lang/$slug',params:{lang:'es',slug:'certificacion-halal'}})}});
