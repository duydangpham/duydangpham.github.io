---
title: "Centralization là gì? Mức độ tập trung của mạng lưới"
description: "Hai nhóm có thể có cùng số kết nối nhưng mức phụ thuộc vào một đầu mối rất khác nhau. Tìm hiểu cách tính và cách đọc chỉ số centralization."
level: network
order: 2
published: 2026-12-01
image: /images/ona-series/03-tap-trung.webp
---

**Mức độ tập trung (centralization)** cho biết các kết nối trong một nhóm đang được chia tương đối đều, hay đang dồn về một vài người. Centralization cao cho thấy độ trung tâm chênh lệch nhiều giữa người đứng đầu và các thành viên còn lại. Nếu mạng đo quan hệ bàn giao, đây là dấu hiệu nên kiểm tra xem nhóm có phụ thuộc vào một đầu mối hay không. Centralization thấp nghĩa là các kết nối được phân bổ đều hơn giữa các thành viên.

Chỉ số này bổ sung cho [mật độ mạng lưới](/khai-niem/ona/mat-do-mang-luoi/). Mật độ cho biết nhóm có bao nhiêu kết nối. Centralization cho biết những kết nối đó tập trung vào ai. Về mặt kỹ thuật, centralization tổng hợp mức chênh lệch về [độ trung tâm (centrality)](/khai-niem/ona/do-trung-tam/) giữa người có điểm cao nhất và những người còn lại.

## Cùng mật độ, khác cấu trúc

Quay lại nhóm 6 người đang chuyển việc xử lý yêu cầu khách hàng sang hệ thống ticket, với 7 mối quan hệ phối hợp. Hãy so sánh hai cách sắp xếp:

- **Cách A – Hai nhóm nhỏ có một cầu nối.** Ba người Chăm sóc khách hàng làm việc với nhau, ba người Vận hành làm việc với nhau, và cặp Huy – An nối hai phòng.
- **Cách B – Một đầu mối trung tâm.** Một người làm việc trực tiếp với cả năm người còn lại. Ngoài ra chỉ có thêm hai mối quan hệ giữa ba người trong số đó.

<div class="ona-series-figure-pair">
<figure class="ona-series-figure">
  <img src="/images/ona-series/03-tap-trung.webp" alt="Trong cách A, hai nhóm ba người phối hợp nội bộ và nối nhau qua cặp Huy và An." width="960" height="1200" loading="lazy" decoding="async">
</figure>
<figure class="ona-series-figure">
  <img src="/images/ona-series/04-tap-trung.webp" alt="Trong cách B, các yêu cầu dồn về Huy. Hai cách bố trí vẫn có cùng bảy mối quan hệ phối hợp." width="960" height="1200" loading="lazy" decoding="async">
</figure>
</div>

Cả hai cách đều có 7 liên kết và mật độ 46,7%. Nhưng ở cách B, khi đầu mối bận hoặc vắng mặt, gần như cả nhóm bị ảnh hưởng.

| Cách sắp xếp | Số kết nối trực tiếp của sáu người (từ cao đến thấp) | Degree centralization |
| --- | --- | ---: |
| A – Hai nhóm nhỏ có một cầu nối | 3, 3, 2, 2, 2, 2 | 20% |
| B – Một đầu mối trung tâm | 5, 3, 2, 2, 1, 1 | 80% |

## Cách tính degree centralization

Dạng phổ biến nhất là *degree centralization*, dựa trên số kết nối trực tiếp của mỗi người. Số này được gọi là **bậc (degree)**.

1. Tìm người có nhiều kết nối nhất.
2. Với từng người, lấy bậc của người cao nhất trừ bậc của người đó, rồi cộng tất cả các chênh lệch lại.
3. Chia tổng này cho mức chênh lệch lớn nhất có thể có ở một nhóm cùng quy mô. Mức lớn nhất xuất hiện ở cấu trúc **hình sao**: một người nối với tất cả, những người còn lại không nối với nhau. Với nhóm 6 người, tổng chênh lệch tối đa là 20.

Áp dụng vào hai cách sắp xếp:

- **Cách A:** bậc cao nhất là 3. Tổng chênh lệch: 0 + 0 + 1 + 1 + 1 + 1 = 4. Chia cho 20 được **20%**.
- **Cách B:** bậc cao nhất là 5. Tổng chênh lệch: 0 + 2 + 3 + 3 + 4 + 4 = 16. Chia cho 20 được **80%**.

Centralization cũng có thể được tính theo các chỉ số khác, như số lần được người khác tìm đến (*in-degree*), số lần chủ động tìm người khác (*out-degree*) hoặc vai trò cầu nối (*betweenness*). Mỗi chỉ số có cách chuẩn hóa riêng, tùy theo quan hệ có phân biệt chiều hay không. [Tham khảo cách chuẩn hóa centralization](https://r.igraph.org/reference/centr_degree.html)

## Khi nào nên giữ một đầu mối, khi nào nên phân tán?

Tập trung cao không phải lúc nào cũng xấu. Trong tuần đầu chuyển sang hệ thống mới, một đầu mối duy nhất giúp cả nhóm xử lý lỗi theo cùng một cách, tránh tình trạng mỗi người làm một kiểu. Khi quy trình đã ổn định, chính đầu mối đó dễ trở thành điểm nghẽn, vì câu hỏi phải xếp hàng chờ một người trả lời.

Lúc này, quản lý có thể chuyển các câu hỏi thường gặp về cho người hỗ trợ trong từng nhóm, và giữ đầu mối chính cho những trường hợp ngoại lệ. Để biết điều chỉnh có hiệu quả hay không, theo dõi lượng yêu cầu dồn về đầu mối và thời gian chờ phản hồi trước và sau thay đổi.

## Centralization thấp chưa chắc đã an toàn

Cách A có centralization chỉ 20%, nhưng toàn bộ phối hợp giữa hai phòng vẫn đi qua cặp Huy – An. Nếu hai người này mất liên lạc, hai phòng bị tách rời hoàn toàn. Chỉ số tập trung của cả mạng không cho thấy rủi ro này. Vì vậy, nên đọc thêm [betweenness](/khai-niem/do-trung-tam-trung-gian/) để tìm những người đang giữ vai trò cầu nối, và kiểm tra trực tiếp các đường bàn giao quan trọng.
