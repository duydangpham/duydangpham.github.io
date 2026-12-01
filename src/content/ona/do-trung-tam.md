---
title: "Centrality là gì? Bốn cách đọc vị trí của một người"
description: "Phân biệt degree, betweenness, closeness và eigenvector centrality để chọn đúng người hỗ trợ một chương trình thay đổi."
level: node
order: 6
published: 2026-12-01
image: /images/ona-series/11-centrality.webp
---

**Centrality (độ trung tâm)** là nhóm chỉ số cho biết một người đang đứng ở vị trí nào trong mạng lưới quan hệ của tổ chức. Mỗi chỉ số trả lời một câu hỏi khác nhau, nên không có chỉ số nào "quan trọng nhất" cho mọi trường hợp. Trước khi chọn chỉ số, hãy xác định mình đang tìm ai:

- người được nhiều đồng nghiệp tìm đến trực tiếp,
- người nối các nhóm với nhau,
- hay người có thể tiếp cận nhiều người chỉ qua ít bước trung gian.

## Bốn chỉ số thường dùng

<div class="ona-centrality-table" role="region" aria-label="Bảng so sánh bốn chỉ số trung tâm" tabindex="0">

| Chỉ số | Đo điều gì | Câu hỏi khi triển khai hệ thống mới |
| --- | --- | --- |
| **Degree** | Số người có quan hệ trực tiếp với người này. Khi quan hệ có chiều, tách thành *in-degree* (số người tìm đến mình) và *out-degree* (số người mình tìm đến). | Ai được nhiều đồng nghiệp tìm đến để nhờ hỗ trợ nhất? |
| **Betweenness** | Mức độ người này nằm trên những con đường ngắn nhất nối các cặp người khác. Điểm cao gợi ý vai trò cầu nối trong mạng đang đo. | Ai đang nối nơi tiếp nhận vấn đề với nơi xử lý? |
| **Closeness** | Khoảng cách từ người này tới những người khác (hoặc từ người khác tới họ), tính bằng số bước trung gian. | Với các mối quan hệ hiện có, ai có thể tiếp cận nhiều người qua ít bước nhất? |
| **Eigenvector** | Điểm cao khi người này kết nối với những người cũng có điểm cao. Chỉ số này coi trọng việc gắn với những người có vị trí mạnh hơn là số lượng quan hệ. Với quan hệ có chiều, cần kiểm tra chiều nào được dùng để tính. | Ai gắn với nhóm đầu mối đang kết nối chặt với nhau? |

</div>

## Cùng số kết nối, vai trò khác nhau

Quay lại công ty đang chuyển việc xử lý yêu cầu khách hàng sang hệ thống ticket. Huy (Chăm sóc khách hàng) và An (Vận hành) là cặp duy nhất nối hai phòng. Huy có ba kết nối trực tiếp: hai đồng nghiệp cùng phòng và An.

Giả sử Vận hành bổ sung một nhân viên dự phòng, và người này chỉ làm việc với Bình, một thành viên khác của Vận hành. Bình lúc này cũng có ba kết nối trực tiếp: hai đồng nghiệp cùng phòng và người mới. Xét theo degree, Huy và Bình ngang nhau.

<figure class="ona-series-figure">
  <img src="/images/ona-series/11-centrality.webp" alt="Huy và Bình trao đổi với đồng nghiệp. Mỗi người có ba kết nối trực tiếp trong ví dụ." width="960" height="1200" loading="lazy" decoding="async">
</figure>

Tuy nhiên, khi một người ở Chăm sóc khách hàng cần chuyển việc sang Vận hành, con đường ngắn nhất vẫn đi qua Huy. Huy vì vậy có betweenness cao hơn Bình. Nếu chỉ nhìn số kết nối, quản lý sẽ bỏ sót vai trò cầu nối của Huy.

<figure class="ona-series-figure">
  <img src="/images/ona-series/12-centrality.webp" alt="Huy chuyển ticket giữa hai phòng, còn Bình hỗ trợ đồng nghiệp trong Vận hành." width="960" height="1200" loading="lazy" decoding="async">
</figure>

## Với closeness, ghi rõ chiều đo

Khi dùng closeness, cần ghi rõ đang đo khoảng cách từ một người đến những người khác, hay từ những người khác đến người đó. Với quan hệ có chiều, hai cách đo có thể cho kết quả khác nhau, và các công cụ phân tích không phải lúc nào cũng dùng cùng một cách mặc định. Nếu mạng bị chia thành những phần không nối được với nhau, cũng cần ghi rõ cách xử lý các cặp không có đường đi. [Tham khảo các chỉ số trung tâm](https://faculty.ucr.edu/~hanneman/nettext/C10_Centrality.html) · [Tham khảo quy ước tính closeness](https://networkx.org/documentation/stable/reference/algorithms/generated/networkx.algorithms.centrality.closeness_centrality.html)

## Chọn người dẫn dắt thay đổi bắt đầu từ câu hỏi công việc

- **Cần người hướng dẫn thao tác mới trong từng nhóm?** Xem *in-degree* trong mạng hỏi đáp để tìm người được đồng nghiệp tìm đến nhiều nhất. Sau đó xác nhận họ có năng lực hướng dẫn, có thời gian và sẵn sàng nhận vai trò.
- **Cần người điều phối giữa các phòng?** Xem *betweenness* trong mạng phối hợp, rồi hỏi họ hiện đang bàn giao những loại việc nào giữa các bên.

Một người có thể phù hợp với cả hai vai trò. Nếu giao cả hai cho một người, hãy kiểm tra khối lượng việc hiện tại của họ; tổ chức cũng có thể chia hai vai trò cho hai người để giảm tải.

Đọc thêm [Betweenness Centrality](/khai-niem/do-trung-tam-trung-gian/) để hiểu sâu hơn về vị trí cầu nối, và [Centralization](/khai-niem/ona/muc-do-tap-trung-mang-luoi/) để xem các điểm trung tâm phân bố ra sao trong toàn mạng lưới.
