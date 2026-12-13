import path from 'node:path';
import {readFile,realpath,stat} from 'node:fs/promises';
import {imageDir} from '@/lib/database';
export const runtime='nodejs';
export const dynamic='force-dynamic';
const mime:Record<string,string>={'.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.webp':'image/webp','.avif':'image/avif','.gif':'image/gif'};
export async function GET(_:Request,{params}:{params:Promise<{path:string[]}>}){
 try{const {path:parts}=await params;
 if(parts.some(p=>!p||p==='.'||p==='..'||/[\\/\0]/.test(p)))return new Response('Invalid path',{status:400});
 const root=await realpath(imageDir), file=await realpath(path.resolve(root,...parts)), rel=path.relative(root,file);
 if(rel==='..'||rel.startsWith('..'+path.sep)||path.isAbsolute(rel))return new Response('Forbidden',{status:403});
 const type=mime[path.extname(file).toLowerCase()]; if(!type)return new Response('Unsupported format',{status:415});
 if(!(await stat(file)).isFile())return new Response('Not found',{status:404});
 return new Response(new Uint8Array(await readFile(file)),{headers:{'Content-Type':type,'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'}});
 }catch{return new Response('Not found',{status:404});}
}
