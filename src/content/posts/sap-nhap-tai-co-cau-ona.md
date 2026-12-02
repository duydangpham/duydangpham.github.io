---
title: "Sáp nhập, tái cơ cấu: dùng ONA để không đánh mất các kết nối chủ chốt"
seoTitle: "Dùng ONA khi sáp nhập và tái cơ cấu"
description: "Sơ đồ tổ chức mới có thể cắt đứt những kết nối giúp công việc chạy. Cách dùng ONA trước, trong và sau sáp nhập để giữ người cầu nối và tri thức ngầm."
routeSlug: "sap-nhap-tai-co-cau-ona"
lang: "vi"
changeManagementOrder: 6
date: 2026-12-02
tags: ["ONA","quản trị thay đổi","tái cơ cấu","sáp nhập"]
cardTags: ["sáp nhập", "tái cơ cấu"]
excerpt: "Một sơ đồ tổ chức mới có thể cắt đứt đúng những kết nối giúp công việc chạy, và thường không ai nhận ra cho đến khi việc bắt đầu tắc. Những gì cần đo trước, trong và sau sáp nhập để giữ người cầu nối."
ogImage: "/images/quan-tri-thay-doi/sap-nhap-tai-co-cau-ona.webp"
imageAlt: "So sánh mạng lưới trước và sau sáp nhập, khi một người cầu nối rời đi"
---

Khi sáp nhập hai phòng ban, hai công ty hoặc tái cơ cấu toàn bộ tổ chức, lãnh đạo thường làm việc với sơ đồ tổ chức: vẽ lại các ô, gộp các khối, xác định ai báo cáo cho ai. Nhưng công việc thật sự còn chạy qua những mối quan hệ không nằm trên sơ đồ, chẳng hạn như người biết cách xử lý một loại hồ sơ khó, người nối phòng kinh doanh với nhà máy, hay người mà cả nhóm thường hỏi ý kiến trước khi làm một việc gì mới. **Nếu sơ đồ mới được vẽ mà không nhìn thấy những mối quan hệ này, nó có thể cắt đứt chúng mà không ai hay biết**, cho đến khi công việc bắt đầu chậm lại.

Bối cảnh này đặc biệt gần gũi với Việt Nam sau làn sóng sắp xếp, tinh gọn bộ máy và hợp nhất đơn vị hành chính năm 2025, cũng như các thương vụ mua bán, sáp nhập doanh nghiệp. Bài này mô tả những rủi ro về mạng lưới mà tổ chức gặp phải khi tái cơ cấu, và cách [phân tích mạng lưới tổ chức](/khai-niem/phan-tich-mang-luoi-to-chuc/) (ONA) giúp nhận diện và đo lường những rủi ro đó trước khi chúng trở thành sự cố.

## Câu chuyện từ InfoCo: mạng lưới phản ứng thế nào khi tái cơ cấu còn chưa rõ ràng

Sameer Srivastava, giáo sư tại Đại học California, Berkeley, đã nghiên cứu điều gì xảy ra với mạng lưới quan hệ của một tổ chức trong lúc một đợt tái cơ cấu lớn đang diễn ra. Kết quả được đăng trên *Organization Science* năm 2015.

Bối cảnh là một công ty dịch vụ thông tin toàn cầu, được đặt tên giả là InfoCo. Công ty đang đối mặt với cạnh tranh gay gắt và tăng trưởng chững lại, nên quyết định tái cơ cấu toàn diện: lập một số đơn vị mới, gộp một số đơn vị cũ, xóa bỏ một số vị trí, đồng thời tập trung hóa và cắt giảm nhân sự. Tổng giám đốc gửi một email báo trước rằng sẽ có những thay đổi về tổ chức, nhưng chi tiết chỉ được giữ trong một nhóm rất nhỏ. Trong khoảng mười tuần tiếp theo, các quyết định được công bố rải rác. Với 114 người thuộc nhóm lãnh đạo mở rộng của công ty, đây là một giai đoạn đầy bất định. Khi mọi thứ kết thúc, 43 người trong số họ có cấp trên mới, 15 người chuyển sang khối khác, và 13 người rời công ty.

Srivastava phân tích metadata của email trao đổi giữa 114 người này trong 40 tuần, tức là chỉ xem ai gửi thư cho ai và vào lúc nào, không đọc nội dung thư. Ông chia các mối quan hệ của mỗi người thành ba loại: quan hệ chính thức với những người cùng phòng ban, quan hệ "bán chính thức" với những người cùng tham gia các nhóm thư chung, và quan hệ phi chính thức với những người họ vẫn trao đổi trước đó. Kết quả cho thấy trong giai đoạn bất định, các nhà quản lý **giảm liên lạc với những người cùng phòng ban chính thức**, và **tăng liên lạc với những người thuộc các nhóm bán chính thức và phi chính thức**. Theo cách hiểu của tác giả, khi không ai biết rõ chuyện gì sắp xảy ra, người ta tìm đến những người mình tin tưởng ở bên ngoài cấu trúc chính thức để hiểu tình hình và tìm chỗ dựa.

Phát hiện này có hai ý nghĩa quan trọng cho lãnh đạo. Thứ nhất, mạng lưới không đứng yên chờ sơ đồ mới. Nó dịch chuyển ngay trong lúc tái cơ cấu, và những dịch chuyển đó quyết định thông tin, tin đồn và cảm xúc lan đi theo đường nào. Thứ hai, những lãnh đạo chỉ dựa vào kênh chính thức để truyền thông về tái cơ cấu đang đi ngược dòng chảy thật của thông tin. Như vậy, việc biết trước ai là những người được tin tưởng ở ngoài cấu trúc chính thức, và có thể đo được điều này bằng ONA, là một lợi thế rất lớn trong giai đoạn nhạy cảm này.

## Năm rủi ro mạng lưới khi tái cơ cấu

**1. Mất người cầu nối.** Người có [độ trung tâm trung gian](/khai-niem/do-trung-tam-trung-gian/) cao thường không có chức danh tương xứng. Vì vậy, trong cơ cấu mới, họ dễ bị xếp vào một vị trí không còn tiếp xúc với những nhóm mà họ từng nối, hoặc họ tự rời đi vì thấy vai trò thật của mình không được ghi nhận. Khi họ biến mất khỏi mạng lưới, hai nhóm từng được họ nối có thể gần như mất liên lạc.

**2. Mất tri thức ngầm.** Nhiều hiểu biết quan trọng chỉ nằm trong đầu một vài người và được chia sẻ qua các mối quan hệ, chẳng hạn như khách hàng nào cần được xử lý đặc biệt, quy trình cũ nào vẫn đang được áp dụng ngầm, hay ai ở cơ quan đối tác có thể giải quyết việc nhanh. Những tri thức này không có trong tài liệu bàn giao. Khi người nắm giữ chúng rời đi hoặc chuyển sang vị trí khác, cả nhóm người xung quanh mất đi nguồn để hỏi.

**3. Hai đơn vị đã gộp trên giấy nhưng vẫn tách biệt trong thực tế.** Sau sáp nhập, nhân viên thường tiếp tục chỉ làm việc với những đồng nghiệp cũ của mình. Họ ngồi chung phòng họp và nhận chung email, nhưng khi cần hỏi ý kiến thì vẫn tìm đến người từ đơn vị cũ. Vì vậy, [mật độ mạng lưới](/khai-niem/ona/mat-do-mang-luoi/) (density) giữa hai nhóm cũ có thể duy trì ở mức thấp trong nhiều tháng, thậm chí nhiều năm.

Nghiên cứu của Joan Allatta và Harbir Singh, đăng trên *Strategic Management Journal* năm 2011, theo dõi dữ liệu liên lạc của nhân viên trong ba năm đầu sau một thương vụ mua lại. Họ nhận thấy lượng trao đổi giữa nhân viên hai công ty tăng lên trong giai đoạn đầu, khi mọi người phải điều chỉnh cách làm việc, rồi đạt đỉnh và giảm dần khi hai bên đã có hiểu biết chung. Trao đổi giữa hai bên nhiều hơn rõ rệt ở những nơi công việc của họ phụ thuộc vào nhau. Hai tác giả cũng kết luận rằng những thói quen liên lạc mới hình thành chậm và không hoàn toàn bền vững. Nói cách khác, sự hội nhập không tự diễn ra theo quyết định trên giấy, và nếu không được đo và hỗ trợ, các nhóm dễ quay về cách làm việc cũ.

**4. Người hội nhập bị quá tải.** Trong giai đoạn chuyển tiếp, một vài người trở thành đầu mối duy nhất giữa hai bên, vì họ quen biết cả hai phía hoặc vì được giao nhiệm vụ điều phối. [Mức độ tập trung mạng lưới](/khai-niem/ona/muc-do-tap-trung-mang-luoi/) (centralization) tăng cao, và những người này trở thành điểm nghẽn. Họ phải chịu áp lực lớn nhất vào đúng lúc tổ chức cần họ nhất.

**5. Nghỉ việc lan truyền.** Nghiên cứu của Felps và cộng sự (2009) về hiện tượng "lây lan nghỉ việc" cho thấy khi đồng nghiệp tìm việc mới và rời đi, điều đó ảnh hưởng đáng kể đến quyết định nghỉ việc của những người còn lại, ngoài các yếu tố cá nhân như mức độ hài lòng với công việc. Khi một người trung tâm rời đi trong giai đoạn bất ổn, những người gắn bó với họ có nguy cơ rời theo, và mạng lưới có thể mất cả một cụm thay vì một người.

## ONA trước, trong và sau tái cơ cấu

| Giai đoạn | Câu hỏi | ONA giúp gì |
| --- | --- | --- |
| Trước khi vẽ sơ đồ mới | Ai đang giữ những kết nối quan trọng? | Nhận diện người cầu nối, người giữ tri thức và người có ảnh hưởng bằng các chỉ số độ trung tâm |
| Khi thiết kế cơ cấu | Sơ đồ mới cắt đứt luồng phối hợp nào? | Đặt sơ đồ mới lên bản đồ mạng lưới hiện tại, xem luồng nào bị chia tách |
| Khi công bố và chuyển đổi | Ai nên được nói chuyện sớm nhất? | Xác định những người cần gặp riêng và nên tham gia nhóm hội nhập |
| 3–6 tháng sau | Hai bên đã thực sự làm việc với nhau chưa? | Đo lại mật độ giữa các nhóm cũ và tỷ lệ quan hệ vượt ranh giới cũ |

**Trước khi vẽ sơ đồ mới.** Đây là thời điểm ONA mang lại giá trị lớn nhất, vì mọi quyết định còn có thể điều chỉnh. Bản đồ mạng lưới hiện tại cho biết những người nào mà nếu mất đi thì tổ chức sẽ gặp khó khăn nhiều nhất. Danh sách này thường không trùng với danh sách "nhân sự chủ chốt" mà phòng nhân sự lập ra dựa trên chức danh.

**Khi thiết kế cơ cấu.** Đặt sơ đồ mới lên bản đồ mạng lưới hiện tại cũng giống như đặt bản quy hoạch đường mới lên bản đồ giao thông thực tế. Cách làm này cho thấy những luồng phối hợp nào sẽ bị cắt, và những luồng nào sẽ phải đi vòng. Lãnh đạo không nhất thiết phải thay đổi sơ đồ, nhưng ít nhất họ biết mình cần chuẩn bị những gì.

**Khi công bố và chuyển đổi.** Lãnh đạo nên trò chuyện với những người cầu nối và những người có ảnh hưởng trước khi thông báo rộng rãi. Đây là những người mà đồng nghiệp sẽ tìm đến để hỏi "chuyện này là thế nào", và câu trả lời của họ sẽ định hình cảm nhận của nhiều người về toàn bộ quá trình. Câu chuyện của InfoCo ở trên cho thấy điều này đặc biệt quan trọng trong giai đoạn mọi thứ còn chưa rõ ràng.

**Sau 3–6 tháng.** Đo lại mạng lưới cho biết sáp nhập đã thật sự diễn ra trong các mối quan hệ làm việc, hay mới chỉ diễn ra trên giấy. Đây là thông tin mà báo cáo tài chính hay khảo sát mức độ hài lòng không thể cung cấp.

## Tạo kết nối mới sau sáp nhập

Quan hệ làm việc không tự hình thành chỉ vì hai nhóm được xếp vào cùng một ô trên sơ đồ. Nó hình thành khi người ta có lý do để làm việc cùng nhau, và có những trải nghiệm tích cực khi làm việc cùng nhau.

**Những dự án chung nhỏ, có kết quả nhanh**, với thành viên đến từ cả hai bên, giúp tạo ra những mối quan hệ đầu tiên thông qua một mục tiêu cụ thể. Kết quả nhanh còn tạo ra một câu chuyện thành công chung để cả hai bên cùng kể.

**Ghép cặp** những người có vai trò tương đương ở hai đơn vị cũ giúp tri thức ngầm được chuyển giao theo cả hai chiều. Cách này cũng tạo ra nhiều kết nối song song, thay vì để hai bên phụ thuộc vào một vài đầu mối.

**Giao vai trò hội nhập cho những người cầu nối**, đồng thời giảm bớt công việc khác của họ. Những người này đã có sẵn quan hệ và niềm tin của cả hai bên, điều mà một người được bổ nhiệm từ bên ngoài phải mất nhiều tháng mới xây dựng được.

**Theo dõi [tính tương hỗ](/khai-niem/ona/dyad-va-tinh-tuong-ho/) (reciprocity).** Nếu các mối quan hệ mới chỉ đi theo một chiều, tức là một bên luôn phải hỏi bên kia, đó có thể là dấu hiệu cho thấy bên yếu thế đang cảm thấy mình bị "sáp nhập vào" thay vì được "hợp nhất với". Nếu không được nhận ra sớm, tâm lý này thường dẫn đến tình trạng nghỉ việc lan truyền.

Cách chọn người dẫn dắt thay đổi trong giai đoạn này có trong bài [Chọn change agent](/goc-nhin/chon-change-agent/).

## Bắt đầu từ đâu và NetIQ giúp gì

Với một đợt tái cơ cấu hay sáp nhập sắp diễn ra, điều quan trọng nhất là đưa dữ liệu mạng lưới vào **trước** khi sơ đồ mới được chốt, chứ không phải sau khi vấn đề đã xuất hiện. Một dự án ONA trong bối cảnh này đi theo ba định hướng chung: **nhận diện** những kết nối và con người mà tổ chức không thể để mất, **đánh giá** tác động của cơ cấu mới lên các luồng phối hợp hiện tại, và **theo dõi** quá trình hội nhập bằng các lần đo lại.

Tái cơ cấu là bối cảnh nhạy cảm nhất để làm ONA. Nhân viên lo lắng về vị trí của mình, và mọi khảo sát đều có thể bị hiểu là công cụ để quyết định cắt giảm. Vì vậy, thiết kế khảo sát, truyền thông về mục đích, bảo mật dữ liệu và cách báo cáo kết quả đều cần được cân nhắc kỹ. Nếu không, chính dự án ONA có thể làm tăng thêm bất ổn. Ngoài ra, các chỉ số mạng lưới không phải lúc nào cũng phù hợp như nhau cho mọi loại tái cơ cấu. **NetIQ** có thể thực hiện trọn vẹn quá trình này với vai trò bên độc lập, và mang lại giá trị qua hai điểm chính.

**Thứ nhất, NetIQ cá nhân hóa việc chọn chỉ số theo bối cảnh của từng đợt tái cơ cấu.** Một vài ví dụ:

| Bối cảnh tái cơ cấu | Chỉ số thường quan trọng hơn | Vì sao |
| --- | --- | --- |
| Gộp hai đơn vị có chức năng bổ trợ nhau, như kinh doanh và kho vận | Độ trung tâm trung gian (betweenness centrality) | Cần biết ai đang nối hai bên, để không cắt mất những người này |
| Cắt giảm hoặc chuyển đổi vị trí | Độ trung tâm trực tiếp hướng vào (in-degree centrality) và mô phỏng việc rút một người khỏi mạng lưới | Cần biết sự ra đi của ai để lại khoảng trống lớn nhất về tri thức và hỗ trợ |
| Sáp nhập hai công ty hoặc hai đơn vị ngang cấp | Mật độ mạng lưới giữa hai nhóm cũ và tính tương hỗ (reciprocity) | Cần đo xem hai bên đã thật sự làm việc với nhau và có quan hệ hai chiều hay chưa |
| Giai đoạn chuyển tiếp kéo dài, nhiều bất định | Mức độ tập trung mạng lưới (centralization) và các kết nối ngoài cấu trúc chính thức | Cần biết ai đang quá tải và thông tin đang thực sự đi qua đâu |
| Lo ngại làn sóng nghỉ việc | Phân tích cụm và các quan hệ mạnh quanh những người có nguy cơ rời đi | Nghỉ việc thường lan theo cụm, không xảy ra riêng lẻ |

Trong thực tế, một đợt tái cơ cấu thường có nhiều bối cảnh chồng lên nhau, nên lời giải tốt nhất là kết hợp có trọng số nhiều chỉ số, thay vì dựa vào một con số duy nhất.

**Thứ hai, NetIQ có những chỉ số độc quyền.** Bên cạnh các chỉ số mạng lưới thông thường, NetIQ đã phát triển thuật toán và công thức riêng để kết hợp các chỉ số cơ bản thành những chỉ số độc bản. Trong các dự án với khách hàng trước đây, những chỉ số này đã cho thấy hiệu quả cao hơn hẳn so với các chỉ số mạng lưới thông thường.

Toàn bộ quá trình được tùy chỉnh theo quy mô và tính chất của từng đợt tái cơ cấu, ở cả doanh nghiệp lẫn khu vực công. Tìm hiểu thêm tại trang [Tư vấn ONA](/tu-van/).

## Câu hỏi thường gặp

**Làm ONA trong lúc tái cơ cấu có khiến nhân viên lo lắng hơn không?** Có thể, nếu không truyền thông tốt. Nên nói rõ mục đích là giữ các kết nối quan trọng và hỗ trợ hội nhập, và cam kết dữ liệu không dùng để quyết định cắt giảm nhân sự. Nếu tổ chức không thể cam kết điều này, nên cân nhắc lại việc làm ONA vào thời điểm đó.

**Nếu không kịp làm khảo sát thì sao?** Phỏng vấn nhanh một số quản lý cấp trung với câu hỏi "nếu ai rời đi thì nhóm của bạn sẽ gặp khó khăn nhất" cũng giúp nhận ra một phần rủi ro. Tuy nhiên, ONA cho một bức tranh đầy đủ hơn, định lượng hơn và ít thiên lệch hơn. Ngoài ra, như nghiên cứu tại InfoCo cho thấy, metadata của email cũng có thể là một nguồn dữ liệu nếu tổ chức có quy định phù hợp.

**Có áp dụng được cho cơ quan nhà nước không?** Có. Nguyên tắc ở đây là giống nhau: công việc chạy qua các mối quan hệ, và việc gộp đơn vị không tự động tạo ra sự phối hợp. Cách thu thập và xử lý dữ liệu cần phù hợp với quy định của từng cơ quan.

Đọc bài tổng quan về [ONA trong quản trị thay đổi](/goc-nhin/ona-quan-tri-thay-doi/).

## Tài liệu tham khảo

- Allatta, J. T., & Singh, H. (2011). Evolving communication patterns in response to an acquisition event. *Strategic Management Journal*, 32(10), 1099–1118.
- Burt, R. S. (1992). *Structural Holes: The Social Structure of Competition*. Harvard University Press.
- Felps, W., Mitchell, T. R., Hekman, D. R., Lee, T. W., Holtom, B. C., & Harman, W. S. (2009). Turnover contagion: How coworkers' job embeddedness and job search behaviors influence quitting. *Academy of Management Journal*, 52(3), 545–561.
- Krackhardt, D., & Hanson, J. R. (1993). Informal networks: The company behind the chart. *Harvard Business Review*, 71(4).
- Srivastava, S. B. (2015). Intraorganizational network dynamics in times of ambiguity. *Organization Science*, 26(5), 1365–1380.
