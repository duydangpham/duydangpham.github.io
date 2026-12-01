---
title: "Dyad là gì? Đọc tính tương hỗ trong quan hệ hai người"
description: "Phân biệt quan hệ một chiều và hai chiều giữa hai người để hiểu các điểm bàn giao khi triển khai quy trình số."
level: subgroup
order: 3
published: 2026-12-01
image: /images/ona-series/05-dyad.webp
---

**Dyad** là một cặp hai người trong mạng lưới, xét cùng với mối quan hệ giữa họ. Đây là đơn vị nhỏ nhất trong phân tích mạng lưới tổ chức (ONA), và thường là nơi bắt đầu khi tìm hiểu vì sao một điểm bàn giao chạy trơn tru hay bị tắc.

Khi câu hỏi khảo sát có phân biệt chiều, chẳng hạn "bạn đã hỏi ai", mỗi cặp có thể rơi vào một trong ba trường hợp:

- **Chưa ghi nhận quan hệ:** không ai nêu tên người kia.
- **Quan hệ một chiều:** A tìm đến B, nhưng B không tìm đến A.
- **Quan hệ hai chiều:** cả hai đều tìm đến nhau.

Trường hợp thứ ba được gọi là **tính tương hỗ (reciprocity)**. Tính tương hỗ luôn gắn với câu hỏi khảo sát đang dùng: hai người có thể tương hỗ khi trao đổi chuyên môn, nhưng chỉ một chiều khi xin phê duyệt. [Tham khảo khái niệm dyad và quan hệ hai chiều](https://faculty.ucr.edu/~hanneman/nettext/C8_Embedding.html)

## Quan hệ một chiều không nhất thiết là vấn đề

Ở công ty đang chuyển việc xử lý yêu cầu khách hàng từ email sang hệ thống ticket, Huy (Chăm sóc khách hàng) thường hỏi An (Vận hành) về tiêu chí phân loại ticket. Với câu hỏi khảo sát "Trong hai tuần qua, bạn đã hỏi ai về cách phân loại ticket?", Huy sẽ ghi tên An, tạo một liên kết từ Huy đến An. An không ghi tên Huy, vì An đã có tài liệu hướng dẫn và không cần hỏi lại. Quan hệ một chiều ở đây phản ánh đúng cách công việc đang vận hành.

<figure class="ona-series-figure">
  <img src="/images/ona-series/05-dyad.webp" alt="Huy hỏi An cách phân loại ticket. An chỉ cho Huy mục tương ứng trong tài liệu hướng dẫn." width="960" height="1200" loading="lazy" decoding="async">
</figure>

Đổi câu hỏi thành "Bạn nhờ ai xác nhận bối cảnh của yêu cầu khách hàng?", kết quả có thể đảo ngược: An mới là người tìm đến Huy, vì Huy là người trực tiếp làm việc với khách. Hai câu hỏi đo hai loại quan hệ khác nhau, nên cần được phân tích riêng. Đặt cạnh nhau, chúng cho thấy mỗi bên cần gì từ bên kia tại cùng một điểm bàn giao.

<figure class="ona-series-figure">
  <img src="/images/ona-series/06-dyad.webp" alt="An đưa ticket cho Huy và hỏi về bối cảnh khách hàng. Huy xem lại ghi chép để trả lời." width="960" height="1200" loading="lazy" decoding="async">
</figure>

## Khi quan hệ một chiều báo hiệu điểm nghẽn

Quan hệ một chiều trở thành vấn đề khi cả hai bên đều cần thông tin của nhau, nhưng chỉ một bên có kênh để hỏi. Ví dụ, An cần xác nhận bối cảnh của một yêu cầu nhưng không rõ nên hỏi ai, nên ticket nằm chờ.

Nhóm có thể xử lý theo ba bước:

1. **Phỏng vấn cả hai bên** để xác định ai đang giữ thông tin và ai có quyền chỉnh sửa ticket.
2. **Quy định rõ người nhận và thời hạn phản hồi** tại điểm bàn giao. Ví dụ: câu hỏi về bối cảnh khách hàng gửi cho người tiếp nhận ticket, và người này phản hồi trong một thời hạn cố định.
3. **Đo lại sau một thời gian:** thời gian chờ có giảm không, và quan hệ đã trở thành hai chiều chưa.

## Báo cáo tỷ lệ tương hỗ cho cả nhóm

Khi báo cáo reciprocity cho cả mạng, cần nói rõ đang chia cho cái gì, vì hai cách tính phổ biến cho ra kết quả khác nhau. Ví dụ, một nhóm có 3 mũi tên: A → B, B → A và A → C.

- **Tính theo mũi tên:** 2 trong 3 mũi tên có chiều ngược lại đi kèm, nên tỷ lệ là **2/3**.
- **Tính theo cặp:** có 2 cặp có quan hệ (A–B và A–C), trong đó 1 cặp là hai chiều, nên tỷ lệ là **1/2**.

[Tham khảo cách tính reciprocity](https://networkx.org/documentation/stable/reference/algorithms/generated/networkx.algorithms.reciprocity.reciprocity.html)

## Một chiều hay thiếu dữ liệu?

Nếu B chưa trả lời khảo sát, việc B không ghi tên A không có nghĩa là B không tìm đến A. Trước khi kết luận một quan hệ là một chiều, hãy kiểm tra cả hai người đã trả lời khảo sát hay chưa.

Khi có thêm người thứ ba, câu hỏi chuyển từ "hai người có kết nối không" sang "ba người kết nối với nhau theo hình dạng nào". Xem tiếp bài về [triad](/khai-niem/ona/triad-va-khep-kin/).
