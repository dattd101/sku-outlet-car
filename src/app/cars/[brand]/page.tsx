import {notFound} from 'next/navigation';
import type {Metadata} from 'next';
import {getBrandBySlug} from '@/lib/database';
import CarList from '@/components/CarList';
type Props={params:Promise<{brand:string}>};
export async function generateMetadata({params}:Props):Promise<Metadata>{const b=await getBrandBySlug((await params).brand);return {title:b?`${b.name} | SKU OUTLET CAR`:'Không tìm thấy hãng xe'}}
export default async function Page({params}:Props){const b=await getBrandBySlug((await params).brand);if(!b)notFound();return <><p className="crumb">{b.country} / {b.name}</p><h1>Xe ô tô {b.name}</h1><p className="muted intro">Khám phá {b.total} mẫu xe, thông số kỹ thuật và giá tham khảo.</p><CarList key={b.slug} cars={b.products}/><p className="note">* Giá và thông số mẫu chỉ mang tính minh họa.</p></>}
