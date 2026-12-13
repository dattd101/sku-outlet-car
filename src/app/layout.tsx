import type {Metadata} from 'next';
import './globals.css';
export const metadata:Metadata={title:'SKU OUTLET CAR | Danh mục ô tô',description:'Tra cứu hình ảnh, thông số và giá xe.'};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="vi"><body>{children}</body></html>}
