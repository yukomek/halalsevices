import { createFileRoute,redirect } from '@tanstack/react-router';
export const Route=createFileRoute('/condiciones-de-uso')({beforeLoad:()=>{throw redirect({to:'/$lang/$slug',params:{lang:'es',slug:'condiciones-de-uso'}})}});
