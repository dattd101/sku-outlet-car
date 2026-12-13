import 'server-only';
import ExcelJS from 'exceljs';
import { cache } from 'react';
import path from 'node:path';
import { readFile } from 'node:fs/promises';
import type { Category } from './types';
export const databaseDir = path.resolve(process.env.DATABASE_DIR || path.join(process.cwd(),'database'));
export const imageDir = path.join(databaseDir,'path-imgs');
const fields = ['sku','name','category','price','engine','power','transmission','seats','fuel','image'] as const;
export const getDatabase = cache(async ():Promise<Category[]> => {
 const workbook = new ExcelJS.Workbook();
 await workbook.xlsx.load(await readFile(path.join(databaseDir,'database.xlsx')) as unknown as Parameters<typeof workbook.xlsx.load>[0]);
 const result:Category[]=[]; const skus=new Set<string>(); const slugs=new Set<string>();
 workbook.eachSheet(sheet=>{
  const slug=sheet.name.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d').replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
  if(!slug || slugs.has(slug)) throw new Error(`Tên sheet không hợp lệ hoặc trùng: ${sheet.name}`); slugs.add(slug);
  const columns=new Map<string,number>(); sheet.getRow(1).eachCell((cell,i)=>columns.set(cell.text.trim().toLowerCase(),i));
  for(const field of fields) if(!columns.has(field)) throw new Error(`Sheet ${sheet.name} thiếu cột ${field}`);
  const products:Category['products']=[];
  sheet.eachRow((row,index)=>{
   if(index===1)return;
   const text=(key:typeof fields[number])=>row.getCell(columns.get(key)!).text.trim();
   if(fields.every(f=>!text(f)))return;
   const fail=(message:string):never=>{throw new Error(`${sheet.name}, dòng ${index}: ${message}`)};
   const sku=text('sku'),name=text('name'); if(!sku||!name)fail('Thiếu SKU hoặc tên');
   if(skus.has(sku.toUpperCase()))fail(`SKU trùng: ${sku}`); skus.add(sku.toUpperCase());
   const num=(key:'price'|'seats')=>{const n=Number(text(key)); if(!text(key)||!Number.isSafeInteger(n)||n<(key==='seats'?1:0))fail(`${key} không hợp lệ`);return n};
   const img=text('image').replace(/\\/g,'/'); const parts=img.split('/');
   if(img && parts.some(p=>!p||p==='.'||p==='..'||p.includes('\0')))fail('Đường dẫn ảnh không hợp lệ');
   products.push({sku,name,category:text('category'),price:num('price'),engine:text('engine'),power:text('power'),transmission:text('transmission'),seats:num('seats'),fuel:text('fuel'),image:img?'/api/images/'+parts.map(encodeURIComponent).join('/'):''});
  }); result.push({name:sheet.name,slug,total:products.length,products});
 }); return result;
});
export async function getBrands(){return (await getDatabase()).map(({name,slug,total})=>({name,slug,total}));}
export async function getBrandBySlug(slug:string){return (await getDatabase()).find(b=>b.slug===slug);}
