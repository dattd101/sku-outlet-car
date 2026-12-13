import 'server-only';
import ExcelJS from 'exceljs';
import {cache} from 'react';
import path from 'node:path';
import {readdir} from 'node:fs/promises';
import type {Category,Car} from './types';
export const databaseDir=path.resolve(process.env.DATABASE_DIR||path.join(process.cwd(),'database'));
export const imageDir=path.join(databaseDir,'path-imgs');
const countries:Record<string,string>={'nhatban.xlsx':'Nhật Bản','hanquoc.xlsx':'Hàn Quốc','duc.xlsx':'Đức','my.xlsx':'Mỹ','anh.xlsx':'Anh','phap.xlsx':'Pháp','thuydien.xlsx':'Thụy Điển','sec.xlsx':'Cộng hòa Séc','y.xlsx':'Ý','vietnam.xlsx':'Việt Nam','trungquoc.xlsx':'Trung Quốc'};
const slugify=(s:string)=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d').replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
export const getDatabase=cache(async():Promise<Category[]>=>{
 const countryDir=path.join(databaseDir,'quoc-gia');
 const brandDir=path.join(databaseDir,'thuong-hieu');
 const list=async(dir:string)=>(await readdir(dir,{withFileTypes:true})).filter(f=>f.isFile()&&f.name.toLowerCase().endsWith('.xlsx')&&!f.name.startsWith('~$')).map(f=>f.name).sort();
 const files=await list(countryDir);
 const ordered=[...Object.keys(countries).filter(f=>files.includes(f)),...files.filter(f=>!countries[f])];
 const sources=[...ordered.map(file=>({file,dir:countryDir,detail:false})),...(await list(brandDir)).map(file=>({file,dir:brandDir,detail:true}))];
 const brands=new Map<string,Category>(); const skus=new Set<string>(); const detailed=new Set<string>();
 for(const {file,dir,detail} of sources){
  const workbook=new ExcelJS.Workbook(); await workbook.xlsx.readFile(path.join(dir,file));
  workbook.eachSheet(sheet=>{
   if(slugify(sheet.name)==='ghi-chu')return;
   const slug=slugify(sheet.name); const columns=new Map<string,number>();
   sheet.getRow(1).eachCell((c,i)=>columns.set(c.text.trim().normalize('NFC'),i));
   const full=columns.has('Tên sản phẩm');
   if(detail && (!full || slugify(path.parse(file).name)!==slug))throw new Error(`${file}/${sheet.name}: file thương hiệu phải có sheet chi tiết cùng tên`);
   if(!detail && full)throw new Error(`${file}/${sheet.name}: dữ liệu chi tiết phải nằm trong thuong-hieu`);
   if(!full && (columns.size!==1||slugify(sheet.getCell('A1').text)!==slug))throw new Error(`${file}/${sheet.name}: cấu trúc không hợp lệ`);
   if(full && detailed.has(slug))throw new Error(`Trùng sheet chi tiết: ${sheet.name}`);
   if(full)detailed.add(slug);
   const existing=brands.get(slug); if(detail&&!existing)throw new Error(`${file}: thương hiệu chưa có trong quoc-gia`); if(!full&&existing)throw new Error(`Trùng thương hiệu: ${sheet.name}`);
   const products:Car[]=[];
   sheet.eachRow((row,i)=>{
    if(i===1)return;
    const text=(key:string)=>columns.has(key)?row.getCell(columns.get(key)!).text.trim():'';
    const name=full?text('Tên sản phẩm'):row.getCell(1).text.trim(); if(!name)return;
    const sku=text('SKU');
    if(sku){if(skus.has(sku.toUpperCase()))throw new Error(`SKU trùng: ${sku}`);skus.add(sku.toUpperCase());}
    const num=(key:string)=>{const v=text(key);if(!v)return null;const n=Number(v);if(!Number.isFinite(n)||n<0)throw new Error(`${file}/${sheet.name}/${i}: ${key} không hợp lệ`);return n;};
    const img=text('Hình ảnh').replace(/\\/g,'/');const parts=img.split('/');
    if(img&&parts.some(p=>!p||p==='.'||p==='..'||p.includes(':')))throw new Error(`Đường dẫn ảnh không hợp lệ: ${img}`);
    const power=text('Công suất (HP)');
    products.push({id:`${slug}-${i}`,sku,name,category:text('Loại xe'),price:num('Giá tham khảo (VNĐ)'),engine:text('Động cơ'),power:power?`${power} HP`:'',transmission:text('Hộp số'),seats:num('Số chỗ'),fuel:text('Nhiên liệu'),image:img?'/api/images/'+parts.map(encodeURIComponent).join('/'):''});
   });
   brands.set(slug,{name:sheet.name,slug,country:existing?.country||countries[file]||'Quốc gia khác',total:products.length,products});
  });
 }
 return [...brands.values()];
});
export async function getBrands(){return (await getDatabase()).map(({name,slug,total,country})=>({name,slug,total,country}));}
export async function getBrandBySlug(slug:string){return (await getDatabase()).find(b=>b.slug===slug);}
