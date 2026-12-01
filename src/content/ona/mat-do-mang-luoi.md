---
title: "Mật độ mạng lưới (Network Density) là gì?"
description: "Mật độ mạng lưới cho biết các thành viên trong nhóm đang kết nối với nhau đến mức nào, và giúp phát hiện chỗ đứt gãy giữa các phòng ban khi triển khai quy trình mới."
level: network
order: 1
published: 2026-12-01
image: /images/ona-series/01-mat-do.webp
---

**Mật độ mạng lưới (network density)** cho biết trong tất cả các cặp người có thể làm việc với nhau, bao nhiêu cặp thực sự đang phối hợp. Một nhóm 6 người có 15 cặp có thể kết nối. Nếu khảo sát cho thấy 7 cặp đang phối hợp, mật độ là **7/15, khoảng 46,7%**.

Con số này trả lời một câu hỏi quản lý rất cụ thể: trong nhóm, thông tin và hỗ trợ đang đi qua nhiều đường hay chỉ qua vài đường? Mật độ cao nghĩa là nhiều người làm việc trực tiếp với nhau. Mật độ thấp cho thấy ít cặp phối hợp trực tiếp. Để biết công việc có phải đi qua người trung gian hay có người chưa kết nối với ai, cần xem cấu trúc mạng và cách công việc diễn ra.

## Cách tính

Đếm số mối quan hệ đang có, rồi chia cho số mối quan hệ có thể có.

- **Khi chỉ hỏi "hai người có phối hợp với nhau không"** (gọi là mạng vô hướng), mỗi cặp được tính một lần. Nhóm n người có n(n − 1)/2 cặp. Với 6 người: 6 × 5 / 2 = 15.
- **Khi phân biệt chiều của quan hệ**, ví dụ "A tìm đến B để hỏi" khác với "B tìm đến A" (gọi là mạng có hướng), mỗi cặp có hai chiều, nên mẫu số là n(n − 1). Với 6 người: 30.

Trong cả hai cách, không tính quan hệ của một người với chính họ. [Tham khảo công thức tính mật độ](https://networkx.org/documentation/stable/reference/generated/networkx.classes.function.density.html)

Trước khi đọc kết quả, hãy ghi rõ hai điều: thế nào thì được tính là "có liên kết" (ví dụ: trao đổi công việc ít nhất một lần mỗi tuần), và khảo sát bao gồm những ai. Chỉ cần đổi một trong hai, con số sẽ đổi theo.

## Một con số chung có thể che khuất điều gì?

Hãy hình dung một công ty đang chuyển việc xử lý yêu cầu khách hàng từ email sang hệ thống ticket. Nhóm triển khai có 6 người: ba người ở Chăm sóc khách hàng và ba người ở Vận hành.

- Ba người Chăm sóc khách hàng đều làm việc với nhau: 3 liên kết.
- Ba người Vận hành cũng vậy: 3 liên kết.
- Giữa hai phòng, chỉ có Huy (Chăm sóc khách hàng) và An (Vận hành) phối hợp trực tiếp: 1 liên kết.

Tổng cộng 7 liên kết, mật độ 46,7%. Nhìn riêng con số này, nhóm có vẻ kết nối ở mức trung bình. Khi tách theo phạm vi, bức tranh khác hẳn:

| Phạm vi đo | Liên kết đang có | Liên kết có thể có | Mật độ |
| --- | ---: | ---: | ---: |
| Toàn bộ nhóm triển khai | 7 | 15 | 46,7% |
| Bên trong mỗi phòng ban | 3 | 3 | 100% |
| Giữa hai phòng ban | 1 | 9 | 11,1% |

Mỗi phòng phối hợp rất chặt bên trong, còn giữa hai phòng chỉ có một đường duy nhất. Mọi ticket chuyển phòng đều phụ thuộc vào cặp Huy – An. Khi một trong hai người nghỉ phép hoặc quá tải, việc bàn giao dễ bị tắc.

<figure class="ona-series-figure">
  <img src="/images/ona-series/01-mat-do.webp" alt="Ba người ở mỗi phòng làm việc cùng nhau. Huy đưa ticket cho An qua điểm bàn giao duy nhất giữa hai phòng." width="960" height="1200" loading="lazy" decoding="async">
</figure>

## Dùng kết quả để cải thiện quy trình

Giả sử ticket chuyển từ Chăm sóc khách hàng sang Vận hành thường bị trả lại vì thiếu thông tin. Nhóm có thể xử lý theo ba bước:

1. **Xem lại điểm bàn giao hiện có.** Hỏi Huy và An ticket thường thiếu thông tin gì, rồi thống nhất tiêu chí để một ticket đủ điều kiện chuyển sang Vận hành.
2. **Thêm một cặp đầu mối dự phòng** giữa hai phòng, để công việc không dừng lại khi Huy hoặc An vắng mặt.
3. **Theo dõi kết quả công việc cùng với mật độ:** thời gian bàn giao, tỷ lệ ticket bị trả lại và mật độ giữa hai phòng.

<figure class="ona-series-figure">
  <img src="/images/ona-series/02-mat-do.webp" alt="Mai và Bình thử bàn giao ticket để có thêm một cặp đầu mối dự phòng." width="960" height="1200" loading="lazy" decoding="async">
</figure>

Mục tiêu là tăng những kết nối giúp công việc trôi chảy hơn. Mật độ tăng chỉ có ý nghĩa khi đi kèm thời gian xử lý ngắn hơn hoặc ít lỗi hơn.

## Lưu ý khi so sánh trước và sau

- Dùng cùng định nghĩa liên kết, cùng khoảng thời gian và cùng nhóm người ở cả hai lần đo, nếu có thể.
- Ghi lại tỷ lệ phản hồi khảo sát và các thay đổi nhân sự. Một mối quan hệ không xuất hiện trong dữ liệu có thể chỉ vì người đó chưa trả lời khảo sát.
- Mật độ cho biết có bao nhiêu kết nối, nhưng chưa cho biết các kết nối đó dồn về ai. Câu hỏi đó thuộc về [mức độ tập trung (centralization)](/khai-niem/ona/muc-do-tap-trung-mang-luoi/).
