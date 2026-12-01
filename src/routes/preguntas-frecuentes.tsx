import { createFileRoute,redirect } from '@tanstack/react-router';
export const Route=createFileRoute('/preguntas-frecuentes')({beforeLoad:()=>{throw redirect({to:'/$lang/$slug',params:{lang:'es',slug:'preguntas-frecuentes'}})}});
