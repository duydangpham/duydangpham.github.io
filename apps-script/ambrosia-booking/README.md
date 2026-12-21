# Form đặt lịch Ambrosia: Google Sheet + Apps Script

Form "Hỏi lịch sự kiện" trên /ambrosia/ gửi tới một web app Google Apps Script. Mỗi yêu cầu được:

1. ghi thành một dòng trong Google Sheet (lưu lâu dài, tìm và lọc được), và
2. gửi email tới `booking@ambrosia.vn`, tiêu đề `[Duy] Booking DUY-YYMMDD-XXXX · Tên khách`, Reply-To là email của khách.

Nếu email lỗi (ví dụ hết hạn mức trong ngày), dòng trong Sheet vẫn được lưu, cột "Email đã gửi" ghi lỗi.

## Cài đặt (khoảng 5 phút, làm một lần)

1. Tạo một Google Sheet mới, ví dụ "Ambrosia – Booking từ website".
2. Trong Sheet: **Tiện ích mở rộng → Apps Script**. Xoá nội dung mặc định, dán toàn bộ `Code.gs`, bấm Lưu.
3. Chọn hàm `setup` ở thanh công cụ, bấm **Chạy**, rồi cấp quyền (Sheets + gửi email). Tab "Bookings" sẽ xuất hiện với dòng tiêu đề.
4. **Triển khai → Triển khai mới → Loại: Ứng dụng web.** Thực thi với tư cách: *Tôi*. Ai có quyền truy cập: *Bất kỳ ai*. Bấm Triển khai.
5. Sao chép URL dạng `https://script.google.com/macros/s/.../exec` và dán vào `appsScriptUrl` trong `src/components/AmbrosiaBookingDialogV2.astro`.

Khi sửa `Code.gs` sau này: **Triển khai → Quản lý triển khai → sửa (bút chì) → Phiên bản: Phiên bản mới**, để giữ nguyên URL.

## Chống spam

- Bắt buộc: tên, số điện thoại hợp lệ (số Việt Nam bắt đầu bằng 0, hoặc số quốc tế có dấu +), và yêu cầu dài ít nhất 10 ký tự. Website và script đều kiểm tra.
- Ô bẫy ẩn (honeypot) và thời gian điền tối thiểu 3 giây: bot bị loại mà không biết mình bị chặn.
- Yêu cầu chứa hơn 2 đường link bị bỏ qua.
- Mỗi số điện thoại chỉ gửi được 1 yêu cầu trong 10 phút; mỗi trình duyệt phải đợi 2 phút giữa hai lần gửi.
- Tối đa 20 yêu cầu mỗi giờ cho toàn bộ form, để không ai làm cạn hạn mức email trong ngày.

Các ngưỡng nằm ở đầu `Code.gs` (`MIN_FILL_MS`, `PHONE_COOLDOWN_S`, `MAX_PER_HOUR`, `MAX_LINKS`).

## Hạn mức

Email gửi bằng Apps Script: 100 người nhận/ngày với tài khoản Gmail cá nhân, 1.500/ngày với Google Workspace.
