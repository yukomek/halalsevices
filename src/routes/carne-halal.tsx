import { createFileRoute,redirect } from '@tanstack/react-router';
export const Route=createFileRoute('/carne-halal')({beforeLoad:()=>{throw redirect({to:'/$lang/$slug',params:{lang:'es',slug:'carne-halal'}})}});
