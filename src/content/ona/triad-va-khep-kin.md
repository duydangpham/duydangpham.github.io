---
title: "Triad là gì? Từ bộ ba mở đến tam giác khép kín"
description: "Cách nhận ra khi ba người phải phối hợp qua một người ở giữa, và khi nào nên mở thêm một đường liên hệ trực tiếp."
level: subgroup
order: 4
published: 2026-12-01
image: /images/ona-series/07-triad.webp
---

**Triad** là một nhóm ba người trong mạng lưới, xét cùng các mối quan hệ giữa họ. Bộ ba giúp trả lời một câu hỏi rất thực tế: khi ba người cần phối hợp, họ trao đổi trực tiếp với nhau hay phải đi qua một người ở giữa?

Có hai dạng thường gặp:

- **Bộ ba mở:** A làm việc với B, B làm việc với C, nhưng A và C chưa trao đổi trực tiếp. B đứng ở giữa.
- **Bộ ba khép kín (tam giác):** cả ba cặp đều có liên hệ trực tiếp.

Khi A và C bắt đầu liên hệ trực tiếp, bộ ba mở chuyển thành tam giác. Quá trình này được gọi là **khép kín bộ ba (triadic closure)**. Trong tổ chức, nó thường diễn ra khi hai người có chung một đồng nghiệp và dần quen biết, làm việc trực tiếp với nhau.

Khi đọc dữ liệu, lưu ý rằng một lần khảo sát chỉ cho biết tam giác có tồn tại hay không. Muốn biết liên kết nào hình thành trước, liên kết nào hình thành sau, cần khảo sát nhiều lần theo thời gian.

## Ai đang làm trung gian cho hai người còn lại?

Trong nhóm triển khai hệ thống ticket, Mai ghi nhận yêu cầu của khách, Huy điều phối, còn An kiểm tra xem Vận hành có đủ năng lực xử lý hay không. Mai làm việc với Huy, Huy làm việc với An, nhưng Mai và An chưa có kênh trao đổi trực tiếp. Khi ticket thiếu thông tin, câu hỏi phải đi từ An qua Huy rồi mới đến Mai, và câu trả lời đi ngược lại theo cùng đường đó. Huy trở thành trạm trung chuyển, và mỗi vòng hỏi lại kéo dài thêm thời gian xử lý.

<figure class="ona-series-figure">
  <img src="/images/ona-series/07-triad.webp" alt="Mai và An chưa trao đổi trực tiếp. Huy ngồi giữa và chuyển tiếp câu hỏi về ticket." width="960" height="1200" loading="lazy" decoding="async">
</figure>

Nhóm có thể thử một cách chia việc: với những loại ticket có quy tắc rõ ràng, Mai và An trao đổi trực tiếp; với những trường hợp cần cân nhắc ưu tiên hoặc điều phối nguồn lực, vẫn đi qua Huy. Nếu Mai và An thực sự bắt đầu làm việc với nhau, bộ ba đã khép kín trong loại quan hệ đang đo. Để biết thay đổi có giúp ích không, theo dõi số vòng hỏi lại và thời gian xử lý ticket trước và sau.

<figure class="ona-series-figure">
  <img src="/images/ona-series/08-triad.webp" alt="Mai đưa trực tiếp cho An một ticket có quy tắc rõ. Huy vẫn xử lý ticket cần điều phối." width="960" height="1200" loading="lazy" decoding="async">
</figure>

## Chiều của mối quan hệ làm thay đổi ý nghĩa

Khi khảo sát hỏi "bạn hỏi ý kiến ai", mỗi quan hệ có chiều, giống một mũi tên từ người hỏi đến người được hỏi. Cùng ba người, các mũi tên có thể xếp theo nhiều cách:

- **Chuỗi:** Mai hỏi Huy, Huy hỏi An. Câu hỏi đi theo một hàng.
- **Bắc cầu:** thêm Mai hỏi thẳng An. Mai vừa có đường trực tiếp đến An, vừa có đường đi qua Huy.
- **Vòng tròn:** nếu thay vào đó An hỏi Mai, câu hỏi đi một vòng khép kín qua cả ba người.

Mẫu bắc cầu và mẫu vòng tròn đều nối cả ba người, nhưng cho thấy cách hỏi đáp rất khác nhau. Với quan hệ có chiều, phương pháp *triad census* phân loại mọi bộ ba thành 16 kiểu, kể cả kiểu không có quan hệ nào. [Tham khảo 16 kiểu triad](https://networkx.org/documentation/stable/reference/algorithms/generated/networkx.algorithms.triads.triadic_census.html)

## Khi nào nên mở thêm một đường liên hệ trực tiếp?

Một đường liên hệ mới đáng thử khi nó giúp đạt ít nhất một trong ba điều:

- Giảm thời gian chờ đợi.
- Làm rõ ai chịu trách nhiệm việc gì.
- Tạo đường dự phòng khi người ở giữa vắng mặt.

Mở thêm kênh trao đổi không có nghĩa là chia lại quyền quyết định. Với khâu cần phê duyệt, hai người có thể trao đổi thông tin trực tiếp, trong khi quyền phê duyệt vẫn thuộc về người được giao vai trò đó.

Khi nhiều bộ ba trong cùng một nhóm đều khép kín, nhóm đó bắt đầu có cấu trúc gắn kết chặt. Xem tiếp [clique và community](/khai-niem/ona/clique-va-community/) để hiểu các nhóm lớn hơn.
