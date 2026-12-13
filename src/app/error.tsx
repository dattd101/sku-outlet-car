'use client';
export default function ErrorPage({reset}:{error:Error;reset:()=>void}){return <main style={{padding:32}}><h1>Không thể tải dữ liệu</h1><p>Kiểm tra file các file Excel trong database, tên cột, SKU và nhật ký server.</p><button onClick={()=>reset()}>Thử lại</button></main>}
