import { createFileRoute,redirect } from '@tanstack/react-router';
export const Route=createFileRoute('/quienes-somos')({beforeLoad:()=>{throw redirect({to:'/$lang/$slug',params:{lang:'es',slug:'quienes-somos'}})}});
