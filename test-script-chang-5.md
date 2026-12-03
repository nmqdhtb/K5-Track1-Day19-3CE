# Kịch Bản Thử Nghiệm Chặng 5 — Nhóm 3CE

- **Mục tiêu:** Quan sát hành vi thực tế của 3 người đã phỏng vấn ở ngày 17 khi tự thao tác lần lượt qua cả 3 phương án **Option A / Option B / Option C** mà không dẫn dắt hay mớm lời.
- **Thời lượng chuẩn bị:** 15 phút (Chặng 5) · **Thời lượng mỗi phiên test:** 20 phút (Chặng 6).

---

## Thông Tin Chung & Lịch Luân Phiên 3 Phiên Kiểm Thử

Để tránh hiệu ứng thứ tự (order bias), mỗi thành viên dẫn người mình đã phỏng vấn ở ngày 17 trải nghiệm đủ cả 3 phương án theo thứ tự luân phiên:

| Phiên | Người điều phối (Facilitator) | Tester *(kế thừa từ ngày 17)* | Thứ tự trải nghiệm | Link mở nhanh trên trình duyệt |
| :--- | :--- | :--- | :--- | :--- |
| **Phiên 1** | Nguyễn Ngọc Quang (`2A202603773`) | P1 — Nguyễn Quang Vũ (`2A202603407`) | **A → B → C** | `prototype/index.html?option=A&order=ABC` |
| **Phiên 2** | Nguyễn Minh Quân (`2A202603794`) | P2 — Đoàn Anh Hùng (`2A202603880`) | **B → C → A** | `prototype/index.html?option=B&order=BCA` |
| **Phiên 3** | Nguyễn Thị Hồng Hạnh (`2A202603537`) | P3 — Trương Anh Đức (`2A202604096`) | **C → A → B** | `prototype/index.html?option=C&order=CAB` |

### Checklist chuẩn bị máy trước khi đưa cho Tester
- [ ] Mở đúng đường link theo thứ tự phiên của mình.
- [ ] Bấm nút `↺ Reset` ở thanh trên cùng để chắc chắn phương án đầu tiên đang ở **Màn 1/3 · Biên lai**.
- [ ] Kiểm tra mục `📋 Ghi chú Facilitator` đang ở trạng thái **đóng** (không để tester nhìn thấy gợi ý quan sát).
- [ ] Mở sẵn phiếu ghi chép cá nhân (`prototype-feedback-MãHọcViên.md`) và đồng hồ bấm giờ 20 phút.

---

## 1. Lời Mở Đầu Chuẩn Mực (Opening Script · Phút 0 – 2)

> *“Chào bạn, hôm nay nhóm mình đang thử nghiệm ba phương án thiết kế giao diện tương tác Người – AI khác nhau, hoàn toàn không phải đang kiểm tra năng lực của bạn. Trong buổi này không có câu trả lời nào là đúng hay sai cả. Bạn cứ thoải mái tự do thao tác và nói to những gì mình đang suy nghĩ; mình sẽ chỉ ngồi quan sát và hạn chế tối đa việc can thiệp hay hướng dẫn để xem giao diện có tự thân giải thích được hay không nhé.”*

---

## 2. Relevant Context Question (Câu hỏi xác thực bối cảnh · tối đa 2 phút đầu)

Đọc đúng 1 câu hỏi mở trước khi đưa máy cho tester:

> *“Gần đây bạn có từng gặp khó khăn khi đứng ra trả trước tiền đi ăn, đi chơi hoặc tiền chung cho nhóm bạn rồi chia lại và thu tiền từ mọi người không?”*

- **Lưu ý xử lý nếu Tester chưa từng hoặc ít khi chia tiền nhóm** *(ví dụ P1 ở ngày 17 chủ yếu chuyển trong gia đình)*:
  - Vẫn tiếp tục cho tester trải nghiệm trọn bộ A/B/C để phát hiện **điểm gãy tương tác** (*interaction breakdown*: nút khó hiểu, thông báo gây nhầm, thao tác bị khựng).
  - Ghi rõ vào phần **Bối cảnh** của Feedback Note và **tuyệt đối không** dùng phản hồi của người ít chia tiền để suy rộng thành nhu cầu thị trường.

---

## 3. Outcome Task Dùng Chung Cho Cả A / B / C (Phút 2 – 14 · 4 phút / Option)

Trao máy cho tester (hoặc để tester tự cầm chuột), đọc đúng nhiệm vụ hướng đích dưới đây — **áp dụng y hệt cho cả 3 phương án A, B, C**:

> *“Giả sử bạn vừa quét mã QR trả trước hóa đơn **640.000đ** cho bữa lẩu tối nay cùng 3 người bạn (**Minh, Lan, Huy**). Cả 4 người cùng ăn lẩu và dùng khăn/nước chung; riêng **Lan không uống bia mà gọi 1 ly trà đào (40.000đ)**, còn 3 người còn lại uống bia (20.000đ/người). Trước khi mọi người ra về, bạn hãy thử sử dụng lần lượt từng phương án thiết kế để **chia đúng phần tiền từng người và gửi yêu cầu thanh toán cho 3 người bạn** kèm cách nhắc nhở mà bạn thấy thoải mái nhất.”*

### Ranh giới thông tin tuyệt đối KHÔNG tiết lộ khi giao Task
- **Không** tính sẵn hay đọc thành tiếng đáp án phần từng người (`155.000đ` / `175.000đ`) — để tester tự đọc hóa đơn trong giao diện và tự xử lý.
- **Không** chỉ tay vào nút bấm, biểu tượng, hay gợi ý chọn *"Chia đều"*, *"Kiểm tra & Gợi ý"*, *"Quét ảnh hóa đơn"* hay *"Vì sao AI đề xuất gói này?"*.
- **Không** báo trước rằng Option B có 2 dòng AI chưa chắc chắn hay Option C đang chọn nhầm `Trang` và chia đều sai `160.000đ`.

---

## 4. Tiêu Điểm Quan Sát 7 Hành Vi Mục Tiêu (Observation Focus)

Trong lúc tester thao tác, người điều phối tập trung ghi nhận **sự thật hành vi (Fact-First)** theo 7 mục dưới đây cho cả A, B, C:

| Tiêu điểm quan sát | Cụ thể cần nhìn gì ở 3 Micro-prototype A / B / C |
| :--- | :--- |
| **1. First Action** *(Hành động đầu tiên)* | Mắt nhìn và tay bấm vào đâu đầu tiên ở Màn 1 & Màn 2? Có mở `Xem chi tiết hóa đơn 640.000đ` không? Ở B có chọn *Quét hóa đơn* hay *Gõ 1 câu*? Ở C có bấm ngay *Xem & Duyệt* hay bấm *Bỏ qua · Tự chia thủ công*? |
| **2. Hesitation** *(Điểm do dự > 3 giây)* | Khựng lại ở đâu: khi tự tính nhẩm trên Option A, khi đọc các dòng món + nút chọn tên trên Option B, hay khi thấy thẻ đề xuất chia đều 160k trên Option C? |
| **3. Evidence Read / Ignored** *(Đọc hay bỏ qua minh chứng)* | Có đọc badge vàng *Độ tin cậy thấp* ở món Bia/Trà đào (Option B) không? Có mở *Vì sao AI đề xuất gói này?* và phát hiện tên `Trang` bị chọn nhầm (Option C) không, hay lướt qua rồi bấm gửi luôn? |
| **4. Misunderstanding** *(Hiểu sai mô hình tâm lý)* | Có tưởng AI ở A sẽ tự chia hộ không? Có nghĩ Option C đã gửi yêu cầu hoặc đã tự trừ tiền bạn bè trước khi bấm duyệt không? Có tưởng nút `Kiểm tra` ở A tự sửa số tiền hộ không? |
| **5. Help Needed** *(Tìm kiếm trợ giúp)* | Đếm số lần tester quay sang hỏi *"Giờ bấm đâu tiếp?"*, *"Này là sao?"* — mọi câu hỏi đều là tín hiệu giao diện chưa tự giải thích được. |
| **6. Correction / Recovery** *(Sửa lỗi & lấy lại quyền kiểm soát)* | Khi phát hiện sai (lệch tổng, nhầm `Trang` → `Lan`, sai `160k`), tester dùng cách nào: bấm chip sửa món, nhập tay, dùng `Hoàn tác`, bấm `Dừng` (Option B), chuyển sang `Tự chia thủ công`, hay dùng `Thu hồi & Sửa lại` ở Màn 3? |
| **7. Selected Option & Trade-offs** *(Phương án chọn & sự đánh đổi)* | Sau khi thử đủ A/B/C, tester chọn phương án nào cho tình huống thật, chấp nhận hy sinh điều gì (VD: mất thêm 30 giây bấm tay để an tâm không gửi nhầm) và phản ứng ra sao với công tắc *Tự động nhắc sau 24h*? |

---

## 5. Bộ 6 Quy Tắc Điều Phối Thực Địa (Facilitation Iron Rules) & 3 Câu Hỏi Cứu Hộ

### 6 Quy tắc bất di bất dịch
1. **Tester là người duy nhất chạm vào chuột, bàn phím hoặc màn hình điện thoại:** Facilitator tuyệt đối không bấm hộ, không chỉ tay vào màn hình.
2. **Giữ nguyên 1 Outcome Task duy nhất cho cả A, B và C:** Không đổi đề bài hoặc giảm nhẹ yêu cầu giữa các phương án.
3. **Cấm thuyết minh hoặc giải thích biểu tượng:** Nếu tester không hiểu nhãn nút, badge vàng hay công tắc nhắc 24h, đó là lỗi thiết kế — ghi nhận lại chứ không giải thích hộ.
4. **Tuyệt đối không lấp khoảng trống im lặng:** Khi tester dừng lại suy nghĩ hơn 3 giây, kiên nhẫn im lặng quan sát và ghi chép.
5. **Cấm tuyệt đối câu hỏi cả nể *"Bạn có thích không?"* / *"Bạn thấy cái này có tiện/ok không?"*** — luôn hỏi về hành vi, lựa chọn và sự đánh đổi.
6. **Kỹ thuật hỏi dội ngược:** Nếu tester hỏi *"Nút này bấm vào thì nó làm gì?"*, mỉm cười hỏi lại: *“Theo bạn, nếu bấm vào đó thì hệ thống nên làm gì là hợp lý nhất?”*

### 3 Câu hỏi cứu hộ (Rescue Questions — chỉ dùng khi tester im lặng lâu hoặc bế tắc)
- *“Bạn cứ thoải mái nói to ra những suy nghĩ đang xuất hiện trong đầu mình nhé.”* *(Kích thích Think-Aloud)*
- *“Bạn dự định sẽ làm gì tiếp theo trên màn hình này?”* *(Khám phá ý định hành vi tiếp theo)*
- *“Theo cảm nhận của bạn, hệ thống này nên phản hồi như thế nào thì bạn sẽ thấy yên tâm nhất?”* *(Khám phá mô hình tâm lý kỳ vọng)*

---

## 6. Bộ Câu Hỏi Phỏng Vấn So Sánh (Phút 14 – 18) & Rà Soát Chống Dẫn Dắt

### 3 Câu hỏi so sánh sau khi hoàn thành cả A / B / C
1. *“Đặt mình vào tình huống vừa đi ăn với bạn bè xong như vừa rồi, bạn sẽ chọn sử dụng Option A, Option B hay Option C? Vì sao bạn lại đưa ra lựa chọn đó?”*
2. *“Ở phương án bạn vừa chọn, bạn muốn tự tay mình làm khâu nào nhất và bạn sẵn lòng giao cho máy tự làm khâu nào?”*
3. *“Điểm nào ở phương án bạn vừa chọn — kể cả cách nó nhắc bạn bè trả tiền — khiến bạn vẫn cảm thấy lấn cấn, ngại hoặc chưa thực sự yên tâm?”*

### Bảng tự rà soát chống câu hỏi dẫn dắt *(rút kinh nghiệm từ Reflection ngày 17)*

| Lỗi dễ mắc (từng gặp ở ngày 17) | Cách tránh trong buổi test ngày 19 |
| :--- | :--- |
| Hỏi kiểu đánh giá xã giao: *"Thấy ổn không / có thích Option B không?"* | Thay bằng câu chọn lựa & đánh đổi: *"Giữa A, B, C bạn chọn dùng cái nào khi đi ăn thật với bạn? Bạn chấp nhận đổi điều gì?"* |
| Lỡ nhắc chữ *"dự án của mình"*, *"hệ thống bên mình"* | Dùng cách gọi trung tính *"ba phương án thiết kế"* như Opening Script. |
| Gợi sẵn đáp án hoặc bênh sản phẩm: *"Tại cái này nhanh hơn đúng không?"* / *"Bạn chọn nhầm vì chưa để ý badge vàng đúng không?"* | Hỏi mở trung tính: *"Lúc bấm duyệt ở màn hình vừa rồi, bạn đang nhìn vào phần nào?"* |
| Nói thay kết luận của tester | Ghi nguyên văn câu nói của tester, chỉ hỏi tiếp *"Vì sao lúc đó bạn nghĩ vậy?"* |

---

## 7. Timeline Chuẩn 20 Phút Cho Mỗi Phiên Kiểm Thử (Chặng 6)

| Mốc thời gian | Hoạt động | Việc cụ thể của Facilitator |
| :--- | :--- | :--- |
| **0 – 2 phút** | Mở đầu & Xác thực bối cảnh | Đọc Opening Script + hỏi 1 câu *Relevant Context Question*. |
| **2 – 14 phút** | Trải nghiệm trọn bộ A / B / C *(~4 phút / Option)* | Đọc *Outcome Task*, im lặng quan sát 7 tiêu điểm hành vi, bấm `↺ Reset` giữa các lần nếu cần, chuyển lần lượt theo thứ tự phiên. |
| **14 – 18 phút** | Phỏng vấn so sánh & đánh đổi | Hỏi 3 câu *Comparison Questions* (ghi nguyên văn lý do chọn, khâu tự làm vs giao máy, điểm lấn cấn). |
| **18 – 20 phút** | Hoàn thiện Feedback Note cá nhân | Cảm ơn tester; rà soát ngay ghi chép vào file `prototype-feedback-MãHọcViên.md` và bóc tách 4 tầng *(Observed / Interpreted / Decided / Still Unproven)* trước khi quên chi tiết. |
