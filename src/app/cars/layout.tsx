import Link from 'next/link';
import {CarFront} from 'lucide-react';
import Sidebar from '@/components/BrandSidebar';
import {getBrands} from '@/lib/database';
export const dynamic='force-dynamic';
export const runtime='nodejs';
export default async function Layout({children}:{children:React.ReactNode}){const brands=await getBrands();return <><header className="topbar"><Link href="/cars" className="logo"><CarFront size={28}/> SKU OUTLET <span>CAR</span></Link><span className="muted">Danh mục ô tô</span></header><div className="shell"><Sidebar brands={brands}/><main className="content">{children}</main></div></>}
