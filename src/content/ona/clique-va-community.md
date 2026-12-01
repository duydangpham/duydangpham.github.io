---
title: "Clique và community khác nhau thế nào trong ONA?"
description: "Phân biệt nhóm mà ai cũng làm việc với ai và cộng đồng được phát hiện từ dữ liệu, để chọn nhóm pilot và mở rộng triển khai."
level: subgroup
order: 5
published: 2026-12-01
image: /images/ona-series/09-clique.webp
---

Trong phân tích mạng lưới tổ chức (ONA), **clique** là nhóm mà mọi cặp thành viên đều có liên kết trực tiếp. **Community** là nhóm được phát hiện từ mẫu kết nối trong dữ liệu, và có thể gồm những người chưa làm việc trực tiếp với nhau. Sự khác biệt này giúp chọn nhóm để thử nghiệm một quy trình mới và tìm đường mở rộng sang các nhóm khác.

## Clique: nhóm mà ai cũng làm việc với ai

**Clique** là một nhóm người mà mọi cặp trong nhóm đều có quan hệ trực tiếp với nhau. Đây là định nghĩa rất chặt: chỉ cần một cặp chưa liên hệ, nhóm đó không còn là clique.

Hai thuật ngữ liên quan:

- **Maximal clique:** clique không thể thêm ai vào mà vẫn giữ được điều kiện "ai cũng nối với ai".
- **Maximum clique:** clique lớn nhất trong toàn mạng lưới.

Một người có thể cùng lúc thuộc nhiều clique. [Tham khảo khái niệm clique và nhóm con](https://faculty.ucr.edu/~hanneman/nettext/C11_Cliques.html)

## Community: nhóm được phát hiện từ dữ liệu

**Community (cộng đồng)** được tìm ra bằng thuật toán, dựa trên mẫu kết nối của toàn mạng lưới. Nhiều phương pháp tìm những nhóm có kết nối bên trong dày hơn mức có thể xảy ra một cách ngẫu nhiên. Một số phương pháp khác dựa trên việc thông tin lan truyền trong mạng có xu hướng quanh quẩn lâu trong nhóm nào.

Vì vậy, community không đòi hỏi ai cũng phải nối với ai. Hai người cùng một community có thể chưa từng làm việc trực tiếp, miễn là họ cùng nằm trong một cụm kết nối dày. Kết quả cũng có thể thay đổi khi dùng dữ liệu khác hoặc thuật toán khác. Khi báo cáo, cần ghi rõ đang phân tích loại quan hệ nào và dùng phương pháp nào để chia nhóm. [Tham khảo các phương pháp phát hiện community](https://networkx.org/documentation/stable/reference/algorithms/community.html)

| | Clique | Community |
| --- | --- | --- |
| Xác định bằng | Một quy tắc cố định: mọi cặp đều nối với nhau | Thuật toán, dựa trên mẫu kết nối của cả mạng |
| Mức chặt chẽ | Rất chặt; thiếu một liên kết là không còn clique | Linh hoạt; thành viên có thể chưa làm việc trực tiếp với nhau |
| Kết quả có đổi theo phương pháp? | Không, nếu dữ liệu giữ nguyên | Có thể đổi theo thuật toán và dữ liệu |
| Thường hữu ích để | Tìm nhóm nhỏ, gắn kết để thử nghiệm | Nhìn ra các cụm làm việc thực tế trong tổ chức |

## Thử nghiệm trong nhóm gắn kết, mở rộng qua người cầu nối

Trong công ty đang chuyển việc xử lý yêu cầu khách hàng sang hệ thống ticket, ba người Chăm sóc khách hàng tạo thành một clique, vì cả ba cặp đều phối hợp với nhau. Đây có thể là nhóm phù hợp để thử quy tắc phân loại ticket mới. Họ trao đổi đủ thường xuyên để phát hiện và thảo luận nhanh các trường hợp ngoại lệ.

<figure class="ona-series-figure">
  <img src="/images/ona-series/09-clique.webp" alt="Huy, Mai và Linh cùng đối chiếu ticket để thử quy tắc phân loại mới trong nhóm Chăm sóc khách hàng." width="960" height="1200" loading="lazy" decoding="async">
</figure>

Sau giai đoạn thử, cách làm mới cần được đưa sang Vận hành. Lúc này, Huy và An, cặp duy nhất nối hai phòng, là những người phù hợp để chuyển giao kinh nghiệm và cùng Vận hành điều chỉnh quy tắc cho khớp với công việc của phòng nhận.

<figure class="ona-series-figure">
  <img src="/images/ona-series/10-clique.webp" alt="Huy đưa ví dụ cho An. An ghi chú để điều chỉnh cách phân loại cho Vận hành." width="960" height="1200" loading="lazy" decoding="async">
</figure>

## Loại thay đổi quyết định nên dựa vào cấu trúc nào

Cấu trúc mạng lưới có lợi cho người dẫn dắt thay đổi phụ thuộc vào việc thay đổi đó khác cách làm hiện tại đến mức nào:

- Với thay đổi **đi xa khỏi cách làm quen thuộc**, người dẫn dắt có mạng lưới **ít khép kín**, tức kết nối tới nhiều người vốn không quen biết nhau, có lợi thế hơn.
- Với thay đổi **gần với cách làm hiện tại**, mạng lưới **khép kín cao**, nơi những người quen của người dẫn dắt cũng quen biết nhau, lại thuận lợi hơn.

Bằng chứng cho nhận định này đến từ các sáng kiến thay đổi trong ngành y tế, nên hãy dùng nó như một giả thuyết để kiểm tra trong dự án của mình. [Tham khảo nghiên cứu về người dẫn dắt thay đổi và mạng lưới](https://dash.harvard.edu/entities/publication/73120378-a7e4-6bd4-e053-0100007fdf3b)

## Chọn nhóm pilot

Khi chọn nhóm thử nghiệm, hãy xem xét đồng thời hai yếu tố:

- **Mức phối hợp bên trong nhóm:** đủ chặt để phát hiện vấn đề nhanh.
- **Khả năng kết nối ra ngoài:** có người nối được với những nhóm sẽ áp dụng tiếp theo.

Sau khi mở rộng, theo dõi tỷ lệ sử dụng hệ thống mới ở các nhóm ngoài nhóm pilot để biết thay đổi đã lan tới đâu.
