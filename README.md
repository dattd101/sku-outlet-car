# AutoHub – Next.js 15

## Chạy dự án
Yêu cầu Node.js 20 trở lên, npm và kết nối Internet để cài thư viện.

```bash
npm install
npm run dev
```
Mở http://localhost:3000. Kiểm tra kiểu dữ liệu bằng `npm run typecheck`, build bằng `npm run build`, chạy production bằng `npm start`.

## Database
`database/database.xlsx` là workbook Excel chuẩn. Mở và chỉnh sửa trực tiếp bằng Excel, sau đó lưu lại. Mỗi sheet là một hãng; hàng đầu tiên chứa các cột `sku,name,category,price,engine,power,transmission,seats,fuel,image`. SKU duy nhất toàn workbook, nên định dạng Text. Giá là số nguyên VNĐ, seats là số nguyên dương. Tên sheet phải tạo được slug ASCII duy nhất. Không merge ô. Thêm sheet mới có đủ tiêu đề để tạo menu mới. Tải lại trang sau khi lưu. Không chỉnh sửa file khi server đang đọc; nên lưu bản tạm rồi thay thế file.

Ảnh đặt trong `database/path-imgs`, cột image ghi đường dẫn tương đối như `toyota/camry.png`. API phục vụ PNG/JPEG/WebP/AVIF/GIF. Nếu thiếu ảnh, giao diện hiển thị placeholder. Các thư mục ảnh mẫu chưa có ảnh thật. Dữ liệu giá và thông số chỉ minh họa.

## Triển khai
Chạy Node.js trên máy local/VPS/Docker có ổ đĩa lưu trữ lâu dài. Có thể đặt biến môi trường DATABASE_DIR trỏ tới thư mục database tuyệt đối. Không sử dụng static export. Ứng dụng chỉ đọc Excel, chưa có CRUD, xác thực hay upload. Không đưa dữ liệu bí mật vào workbook. Sidebar được cập nhật khi tải lại trang; chuyển route client có thể giữ layout cũ cho tới khi refresh.

## Kiểm thử
Workbook mẫu được đóng gói từ file trước đó. Môi trường tạo ZIP không có sẵn dependency npm nên chưa chạy build/typecheck hoặc kiểm thử trình duyệt. Sau khi cài dependency, chạy các lệnh kiểm tra ở trên.


### Sửa lỗi đọc sheets
Workbook mẫu đã được chuẩn hóa XML; ExcelJS chạy trực tiếp trên Node.js. Xóa .next và khởi động lại sau khi cập nhật.
