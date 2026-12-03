# Bảng Tổng Hợp Phản Hồi Toàn Đội (Group Feedback Synthesis) — Nhóm 3CE

> Tổng hợp từ 3 phiếu ghi nhận độc lập: [2A202603773](prototype-feedback-2A202603773.md) (P1 Nguyễn Quang Vũ), [2A202603794](prototype-feedback-2A202603794.md) (P2 Đoàn Anh Hùng) và [2A202603537](prototype-feedback-2A202603537.md) (P3 Trương Anh Đức).

## 1. Đối chiếu 3 phiên kiểm thử

| Nội dung đối chiếu | Feedback 1 (`2A202603773` · P1 Vũ · `A → B → C`) | Feedback 2 (`2A202603794` · P2 Hùng · `C → A → B`) | Feedback 3 (`2A202603537` · P3 Đức · `C → A → B`) | Quy luật lặp lại (Pattern) hoặc Điểm đối lập |
| :--- | :--- | :--- | :--- | :--- |
| **First Action:** Điểm chạm đầu tiên | Tự đọc và tìm hiểu giao diện (`Help Needed = 0`); ở A mất nhiều thời gian đọc hết các chức năng trước khi thao tác. | Ở C mở `Vì sao AI đề xuất gói này?`; ở A bấm `Chia đều`; ở B bỏ qua quét ảnh, bấm chip `Dùng câu mẫu`. | Ở C mở `Vì sao AI đề xuất gói này?`; ở A tự chọn 3 bạn và mở hóa đơn tính nhẩm; ở B bỏ qua quét ảnh, bấm chip `Dùng câu mẫu`. | **Pattern:** `3/3` tự thao tác không hỏi facilitator. Ở C, `2/2` phiên quay chi tiết đều chủ động mở hộp minh chứng; ở B, `2/2` chọn chip `Dùng câu mẫu` thay vì quét hóa đơn. |
| **Major Breakdown:** Điểm tắc nghẽn lớn nhất | Mất thời gian đọc tìm hiểu hết chức năng ở A (không ghi nhận sự cố gãy luồng ở B và C). | **Option C:** Đã mở minh chứng & hóa đơn nhưng vẫn gửi nhầm `Trang` và tính sai tiền (`170k/170k/130k`).<br>**Option A:** Chọn thừa `Trang`, tin thông báo xanh Copilot và gửi `107k × 4`. | **Option C:** Thắc mắc *"Sao tự nhiên lại có Nam với Trang ở đây nhỉ?"* nhưng không nhận ra dropdown đổi người nên gửi nhầm `Trang 160k`.<br>**Option A:** Gõ thiếu số `0` (`155` thành `155đ`), phải tính nhẩm nhiều lần.<br>**Nhắc 24h:** Từ chối vì *"giống xiết nợ"*. | **Pattern mạnh:** Option C thất bại ở khả năng phát hiện & sửa lỗi AI (`2/2` phiên quay video đều gửi nhầm `Trang`); Option A tạo ma sát tính nhẩm/nhập tay và dễ chọn thừa hoặc gõ thiếu đơn vị. |
| **Control Taken:** Cách người dùng lấy lại quyền kiểm soát | Hoàn thành trơn tru không phát sinh thao tác sửa/thu hồi khẩn cấp trong phiên thử. | Dùng `-5k/+5k` ở C (nhưng lệch số); dùng `Chia đều` + áp dụng mẫu lời nhắn ở A; giữ **TẮT** nhắc `24h` ở A & B (chỉ bật ở C do mặc định). Không bấm `Thu hồi`. | Tự xóa gõ lại đủ số `0` ở A; giữ **TẮT** nhắc `24h` ở A & B và tuyên bố không dùng tự động nhắc. Không sửa được `Trang` và không bấm `Thu hồi` ở C. | **Pattern:** Không tester nào tìm tới nút `Thu hồi` sau khi lỡ gửi nhầm ở C; cả P2 & P3 đều chủ động **tắt/giữ tắt** nhắc tự động `24h` ở A và B. |
| **Selected Option:** Phương án được chọn | **Option B** | **Option B** | **Option B** | **3/3 chọn Option B** — đồng thời B là phương án duy nhất cả P2 và P3 đều ra đúng kết quả `155k / 175k / 155k = 485.000đ` (P3 cũng gửi đúng `485.000đ` ở A nhưng phải tự tính nhẩm và gõ lại nhiều lần). |
| **Key Trade-off:** Sự đánh đổi then chốt | Chọn B vì tiết kiệm thời gian thao tác nhất trong 3 phiên bản; chấp nhận không nêu lấn cấn lớn nào trong phiên thử ngắn. | Chọn B vì thấy rõ từng món gắn với từng người để yên tâm (*"Cái này nhìn ok hẳn!"*, *"Ai ăn gì cũng viết ra luôn... xong rồi chia... được!"*), đổi lại tránh phải chọn tay từng người (A) hay bấm `-5k/+5k` rối (C). | Chọn B vì bỏ được tính nhẩm mà vẫn tự kiểm tra lại kết quả AI chia (*"đầu mình nghĩ cái gì mình ghi vào đây ấy, thì AI nó sẽ tự phân tích rồi nó chia khá là chuẩn, mình có thể tự kiểm tra lại"*); chê A thừa và C khó hiểu, nhưng từ chối nhắc tự động `24h` vì ngại mất lòng bạn bè. | **Pattern:** Người dùng chấp nhận tự nhập mô tả ngắn & rà soát lại bảng món của B để đổi lấy **không phải tính nhẩm** và **kiểm chứng minh bạch**; nhưng không đánh đổi tình cảm bạn bè lấy nhắc nợ tự động. |

---

## 2. Quyết định hành động tiếp theo của cả nhóm

- **Đúng MỘT Next Change duy nhất nhóm thống nhất chốt cho vòng tiếp theo:**
  - **Tập trung vào mô hình Co-Creation tách món gắn người của Option B (loại bỏ nhánh Agent tự đoán nhóm từ lịch sử ở Option C), đồng thời thay thế công tắc "Tự động nhắc sau 24 giờ" bằng nút "Gửi thẻ tóm tắt chia bill / nhắc nhẹ thủ công" để người dùng tự chủ động quyết định cách và thời điểm nhắc bạn bè.**
- **Dữ kiện thực tế cụ thể từ 3 cuộc thử nghiệm dẫn dắt nhóm đến quyết định này:**
  1. **Lý do chọn hướng Option B và bỏ Option C/A:** Cả 3/3 tester đều chọn Option B (P1 vì nhanh nhất; P2: *"Cái này nhìn ok hẳn!"*, *"Ai ăn gì cũng viết ra luôn... xong rồi chia... được!"*; P3: *"đầu mình nghĩ cái gì mình ghi vào đây ấy, thì AI nó sẽ tự phân tích rồi nó chia khá là chuẩn, mình có thể tự kiểm tra lại"*). Ngược lại, ở Option C có tới 2/2 phiên quay video (P2, P3) đều gửi nhầm `Trang` dù đã mở hộp minh chứng *"Vì sao AI đề xuất gói này?"* và P3 nhận xét *"khá là khó hiểu"*; còn Option A bị P1 tốn thời gian đọc tìm hiểu, P2 chọn thừa `Trang` và P3 đánh giá *"không cần thiết... dùng cái này mình vẫn phải tính nhẩm, chả khác gì"*.
  2. **Lý do bỏ nhắc tự động 24h chuyển sang nhắc thủ công:** Cả P2 và P3 đều giữ tắt công tắc nhắc tự động `24h` ở Option A và B, trong đó P3 từ chối dứt khoát: *"Cái này thì em sẽ không dùng cái này. Em sẽ chỉ gọi là nhắn tin nhắc nhở thôi, chứ làm thế này thì nó giống mình đang xiết nợ người ta quá!"*.
- **Điều quan trọng vẫn CHƯA THỂ CHỨNG MINH ĐƯỢC (Still Unproven) sau 3 phiên test:**
  1. **Hành vi tự gõ mô tả & xử lý cảnh báo vàng trên Option B:** Trong cả 2 phiên quay chi tiết (P2, P3), tester đều bấm ngay chip **`Dùng câu mẫu`** (bỏ qua *Quét ảnh hóa đơn* và chưa tự gõ câu từ đầu), nên chưa kích hoạt 2 cảnh báo vàng (*Độ tin cậy thấp*) để kiểm chứng xem người dùng ngoài đời có kiên nhẫn tự nhập câu và phát hiện/sửa các dòng AI gắn cờ vàng hay không.
  2. **Hiệu quả chống quên của thẻ nhắc thủ công:** Chưa có dữ kiện kiểm chứng liệu việc gửi thẻ tóm tắt chia bill qua tin nhắn thủ công có thực sự giải quyết được tình trạng quên trả (Insight 2 ngày 17) mà vẫn tránh được cảm giác *"xiết nợ"* hay không.
  3. **Ảnh hưởng của thứ tự test & cỡ mẫu:** Hai phiên P2 và P3 chạy theo thứ tự `C → A → B` (B đứng cuối) và P1 ít có thói quen chia tiền nhóm; 3 cuộc thử nghiệm ngắn chỉ giúp phát hiện điểm gãy và định hướng vòng cải tiến tiếp theo, hoàn toàn chưa đủ cơ sở để khẳng định sản phẩm đã được chứng minh hay sẵn sàng triển khai đại trà.

---

## Cổng kiểm tra GATE 5 — Learning, Not Praise
- [x] Có đủ 3 bản Feedback Notes độc lập bám sát quan sát thực tế.
- [x] Chỉ ra được quy luật lặp lại và điểm đối lập giữa 3 người dùng (không chỉ đếm phiếu *"3 người chọn B"*).
- [x] Chốt đúng 1 Next Change cụ thể dựa trên dữ kiện hành vi và nêu rõ 3 điểm Still Unproven.
- [x] Không tuyên bố giải pháp đã được chứng minh thành công (no premature validation).
