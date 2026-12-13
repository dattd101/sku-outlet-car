import {redirect} from 'next/navigation';
import {getBrands} from '@/lib/database';
export default async function Page(){const brands=await getBrands();if(brands.length)redirect('/cars/'+brands[0].slug);return <div className="panel">Chưa có danh mục.</div>}
