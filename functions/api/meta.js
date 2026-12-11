import { 화면 } from '../_config.js';
export function onRequestGet(){return Response.json(화면,{headers:{'Cache-Control':'no-store'}})}
