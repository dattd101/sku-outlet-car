# SKU OUTLET CAR – danh mục theo thương hiệu
Node.js 20/22. Chạy npm install, npm run dev, mở http://localhost:3000.

- database/quoc-gia: 11 workbook danh mục gốc; mỗi sheet là thương hiệu, cột A là tên xe.
- database/thuong-hieu: mỗi workbook chi tiết có tên file dạng slug, ví dụ mercedes-benz.xlsx, sheet Mercedes-Benz theo mẫu 11 cột. Sheet Ghi chú bị bỏ qua. Thương hiệu phải có trong quoc-gia trước. Dữ liệu chi tiết thay thế danh sách tên xe của thương hiệu; nếu chưa có file chi tiết thì dùng danh sách gốc, không tự sinh giá/SKU.
- database/path-imgs: ảnh theo đường dẫn tương đối trong cột Hình ảnh, ví dụ mercedes-benz/MB-001.jpg.

Lưu Excel rồi tải lại trang. Dữ liệu mẫu chưa xác minh. Chưa kiểm thử runtime npm.

## Dữ liệu 669 sản phẩm
11 file quốc gia và 57 file thương hiệu được tạo từ bộ dữ liệu mới. SKU và 11 cột được giữ nguyên. File Mercedes-Benz cũ đã được thay thế. Cột Hình ảnh trống theo nguồn; thêm ảnh vào path-imgs và điền đường dẫn tương đối. Xem database/LUU_Y.txt: dữ liệu giả lập, chưa xác minh.

Quốc gia được phân theo xuất xứ thương hiệu, không phải quốc gia của tập đoàn sở hữu hiện tại.

Bổ sung 17 thương hiệu và 156 sản phẩm từ trungquoc.xlsx. MG giữ nhóm Trung Quốc theo dữ liệu nguồn, ngoại lệ với quy tắc xuất xứ.
