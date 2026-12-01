import { createFileRoute,redirect } from '@tanstack/react-router';
export const Route=createFileRoute('/productos-halal')({beforeLoad:()=>{throw redirect({to:'/$lang/$slug',params:{lang:'es',slug:'productos-halal'}})}});
