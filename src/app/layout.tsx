import type {Metadata} from 'next';
import './globals.css';
export const metadata:Metadata={title:'AutoHub | Danh mục ô tô',description:'Tra cứu hình ảnh, thông số và giá xe.'};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="vi"><body>{children}</body></html>}
