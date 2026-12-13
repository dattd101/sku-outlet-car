'use client';
import Link from 'next/link';
import {usePathname,useRouter} from 'next/navigation';
import {CarFront,ChevronRight} from 'lucide-react';
import type {Brand} from '@/lib/types';
export default function Sidebar({brands}:{brands:Brand[]}){const pathname=usePathname(),router=useRouter();return <><aside className="sidebar"><h2>HÃNG XE</h2><nav>{brands.map(b=>{const active=pathname==='/cars/'+b.slug;return <Link key={b.slug} href={'/cars/'+b.slug} prefetch={false} aria-current={active?'page':undefined} className={'brand '+(active?'active':'')}><CarFront size={19}/><span>{b.name}</span><small>{b.total}</small>{active&&<ChevronRight size={15}/>}</Link>})}</nav></aside><div className="mobile"><label htmlFor="brand">Chọn hãng xe</label><select id="brand" value={brands.find(b=>pathname==='/cars/'+b.slug)?.slug||''} onChange={e=>router.push('/cars/'+e.target.value)}><option value="" disabled>Chọn hãng xe</option>{brands.map(b=><option key={b.slug} value={b.slug}>{b.name} ({b.total})</option>)}</select></div></>}
