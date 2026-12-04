# Lab Ngày 19 — Nhóm 3CE

> **Trạng thái hiện tại:** Đã hoàn thành đầy đủ **Chặng 1 → Chặng 6** (thiết kế 3 phương án, dựng 3 micro-prototype, kịch bản test, 3 phiên kiểm thử độc lập, tổng hợp Next Change và rà soát Pre-flight Checklist sẵn sàng nộp bài).

---

## 1. Case của nhóm
- **Case giữ nguyên từ ngày 17:** **Case 3 — Ví điện tử: Chuyển tiền bằng một câu**
- **Hướng mở rộng từ Insight ngày 17:** Tính năng tự tạo lệnh chia tiền cho nhóm và gửi yêu cầu những người trong nhóm chuyển tiền cho mình (kiểu Cash App).
- **Danh sách thành viên:** Xem chi tiết tại [TEAM.md](TEAM.md).

---

## 2. Hypothesis Problem (Chặng 1)
> Khi **vừa đứng ra trả trước hóa đơn cho một buổi ăn uống/đi chơi chung của nhóm bạn và mọi người chuẩn bị tách nhau**, **người đã trả trước** *(sinh viên/người trẻ đi làm thường xuyên đi ăn chơi theo nhóm)* gặp khó khi **chốt chính xác phần tiền từng người và thu đủ tiền về đúng lúc** bởi vì **hai bên chỉ chốt miệng không có bản ghi rõ ràng và không có cơ chế yêu cầu/nhắc thanh toán đi kèm**, dẫn đến **bạn bè dễ quên trả khi bị gián đoạn, hay chuyển thiếu tiền, còn người ứng trước phải tự nhớ, đối soát và ngại ngùng đi nhắc nhiều lần**.

- **Bằng chứng kế thừa từ ngày 17:** Cả 3 người tham gia ngày 17 đều cho thấy thao tác chuyển cho người quen đã nhanh nhờ mã QR/danh bạ lưu sẵn (bác bỏ giả thuyết ma sát nhập liệu); vấn đề thực tế nằm ở việc bị gián đoạn rồi quên trả (P1, P2, P3), không ghi chú lại nên chuyển thiếu (P2, P3), và người ứng trước phải thường xuyên đi gọi nhắc từng người (P2).
- **Chi tiết phân tích Chặng 1–4:** Xem [three-option-design-sheet.md](three-option-design-sheet.md).

---

## 3. Three Solution Options (Chặng 2 – Chặng 4)
Cả 3 phương án đều giải quyết cùng **1 bối cảnh bất biến (70%)**: bạn vừa thanh toán hóa đơn `640.000đ` tại *Quán Lẩu Nướng Phố Cổ* cho nhóm 4 người (**Bạn, Minh, Lan, Huy**; Lan không uống bia mà uống trà đào `40.000đ`; kết quả đúng cần thu là **Minh `155.000đ`**, **Huy `155.000đ`**, **Lan `175.000đ`**). Sự khác biệt (30%) nằm ở cơ chế và mức độ tự trị Người – AI:

| Phương án | Mức tự trị | Cơ chế cốt lõi | Đường dẫn trải nghiệm |
| :--- | :--- | :--- | :--- |
| **Option A** | Thấp *(User-Led + In-line Copilot)* | Người dùng tự chọn bạn bè và tự nhập tiền từng người kiểu Cash App; AI chỉ kiểm tra lệch tổng `640.000đ` và gợi ý lời nhắn khi được bấm gọi. | [Mở Option A](https://nmqdhtb.github.io/K5-Track1-Day19-3CE/prototype/?option=A) *(mã nguồn: [prototype/index.html](prototype/index.html))* |
| **Option B** | Trung bình *(Co-Creation Workspace)* | Người dùng quét hóa đơn mẫu hoặc gõ 1 câu mô tả → AI tách món kèm trích dẫn dòng hóa đơn và gắn cờ vàng các mục chưa rõ ai dùng để người chỉnh sửa trước khi gửi. | [Mở Option B](https://nmqdhtb.github.io/K5-Track1-Day19-3CE/prototype/?option=B) *(mã nguồn: [prototype/index.html](prototype/index.html))* |
| **Option C** | Cao *(Autonomous Agent + Review)* | Ví tự phát hiện giao dịch `640.000đ`, tự suy đoán nhóm bạn từ 3 lần ăn gần nhất, chia đều tạm `160k`/người và cài sẵn lịch nhắc 24h để người dùng rà soát, sửa lỗi rồi duyệt gửi. | [Mở Option C](https://nmqdhtb.github.io/K5-Track1-Day19-3CE/prototype/?option=C) *(mã nguồn: [prototype/index.html](prototype/index.html))* |

Hướng dẫn mở prototype và lịch luân phiên thứ tự test: xem [prototype-link.md](prototype-link.md).

---

## 4. Đóng góp của từng thành viên

- **Nguyễn Ngọc Quang (`2A202603773`):** Phụ trách chính **Option A** *(User-Led + In-line Copilot)* và cột Option A trong bảng *Human–AI Decision Table* ([three-option-design-sheet.md](three-option-design-sheet.md)); phụ trách chuẩn bị và rà soát kịch bản kiểm thử Chặng 5 ([test-script-chang-5.md](test-script-chang-5.md)); điều phối **Phiên kiểm thử 1** trọn bộ A/B/C theo thứ tự `A → B → C` với P1 Nguyễn Quang Vũ ([prototype-feedback-2A202603773.md](prototype-feedback-2A202603773.md)) và tham gia tổng hợp nhóm Chặng 6.
- **Nguyễn Minh Quân (`2A202603794`):** Phụ trách chính **Option B** *(Co-Creation Workspace)* và cột Option B trong bảng *Human–AI Decision Table*; chủ trì rà soát dữ liệu đầu vào ngày 17 (`K5-Track1-Day17-3CE`), chốt hướng chia bill nhóm & gửi yêu cầu thanh toán ở Chặng 1–3 ([three-option-design-sheet.md](three-option-design-sheet.md)); quay video và điều phối **Phiên kiểm thử 2** trọn bộ A/B/C với P2 Đoàn Anh Hùng ([prototype-feedback-2A202603794.md](prototype-feedback-2A202603794.md)), tổng hợp 3 phiên vào [group-feedback-synthesis.md](group-feedback-synthesis.md) và hoàn thiện [README.md](README.md).
- **Nguyễn Thị Hồng Hạnh (`2A202603537`):** Phụ trách chính **Option C** *(Autonomous Agent + Review)* và cột Option C trong bảng *Human–AI Decision Table*; phụ trách dựng và kiểm tra bộ 3 micro-prototype Chặng 4 (`prototype/`) chạy thực tế trên điện thoại phục vụ kiểm thử chéo; quay video và điều phối **Phiên kiểm thử 3** trọn bộ A/B/C với P3 Trương Anh Đức, khai thác trực tiếp phỏng vấn so sánh về rào cản xã hội của tính năng nhắc tự động 24h ([prototype-feedback-2A202603537.md](prototype-feedback-2A202603537.md)) và tham gia chốt Next Change cùng nhóm.

---

## 5. Dữ liệu kiểm thử & Bài học *(Chặng 5 & Chặng 6)*
- **Kịch bản thử nghiệm Chặng 5 (Context Question, Outcome Task, 7 tiêu điểm quan sát & quy tắc chống dẫn dắt):** [test-script-chang-5.md](test-script-chang-5.md)
- **Tóm tắt 3 phiên kiểm thử độc lập:**
  - **Phiên 1 (`2A202603773` — Nguyễn Ngọc Quang test P1 Nguyễn Quang Vũ · `A → B → C`):** Tự tìm hiểu toàn bộ không cần hỏi (`Help Needed = 0`), sản phẩm dễ hiểu nhưng mất thời gian đọc tìm hiểu hết chức năng ở Option A; chọn **Option B** vì tiết kiệm thời gian thao tác nhất. Xem [prototype-feedback-2A202603773.md](prototype-feedback-2A202603773.md).
  - **Phiên 2 (`2A202603794` — Nguyễn Minh Quân test P2 Đoàn Anh Hùng · `C → A → B`):** Ở C có mở hộp minh chứng & hóa đơn nhưng vẫn gửi nhầm `Trang` và tính sai tiền (`170k/170k/130k`); ở A chọn thừa `Trang` và tin thông báo xanh Copilot (`107k × 4`); ở B chọn chip `Dùng câu mẫu`, đạt đúng `485.000đ` và phản hồi *"Cái này nhìn ok hẳn!"*, *"Ai ăn gì cũng viết ra luôn... xong rồi chia... được!"*. Chọn **Option B**. Xem [prototype-feedback-2A202603794.md](prototype-feedback-2A202603794.md).
  - **Phiên 3 (`2A202603537` — Nguyễn Thị Hồng Hạnh test P3 Trương Anh Đức · `C → A → B`):** Ở C phát hiện vô lý về tên `Trang` & `Nam` nhưng không nhận ra cách sửa và chê *"khá là khó hiểu"*; ở A tính đúng `485.000đ` nhưng phải tự tính nhẩm và gõ lại vì thiếu số `0`, chê *"không cần thiết"* vì *"vẫn phải tính nhẩm, chả khác gì"*; chọn **Option B** vì AI chia theo mô tả mà vẫn tự kiểm tra lại được; từ chối dứt khoát nhắc tự động `24h` vì *"giống mình đang siết nợ người ta quá!"*. Xem [prototype-feedback-2A202603537.md](prototype-feedback-2A202603537.md).
- **Tổng hợp 3 phiên & Quyết định Next Change:** Xem chi tiết tại [group-feedback-synthesis.md](group-feedback-synthesis.md).
  - **Next Change duy nhất chốt cho vòng sau:** Lấy mô hình **Co-Creation tách món gắn người của Option B** làm luồng chính, bỏ nhánh Agent tự đoán nhóm từ lịch sử của Option C.
  - **Theo dõi thêm (chưa chốt):** Thay công tắc "Tự động nhắc sau 24 giờ" bằng nút "Gửi thẻ tóm tắt chia bill / nhắc nhẹ thủ công". Hiện mới có P3 phản đối rõ ràng (*"giống mình đang siết nợ người ta quá!"*), cần thêm dữ kiện trước khi chốt.
  - **Still Unproven (chưa thể chứng minh sau 3 phiên):** (1) Hành vi người dùng khi tự gõ câu mô tả dài hoặc quét hóa đơn thật gặp 2 cờ vàng bất định (vì P2 và P3 đều bấm `Dùng câu mẫu`); (2) Hiệu quả chống quên trả của thẻ nhắc thủ công; (3) Ảnh hưởng của thứ tự `C → A → B` và cỡ mẫu nhỏ (`3` người — chưa đủ cơ sở khẳng định sản phẩm đã được chứng minh).

---

## 6. AI Support Log
- **Công cụ AI đã sử dụng & người dùng:** Nhóm sử dụng **Antigravity** và **Claude** theo từng chặng: **Nguyễn Minh Quân** dùng **Antigravity** (Chặng 1–3, trích xuất quan sát video Phiên 2 và tổng hợp Chặng 6); **Nguyễn Thị Hồng Hạnh** dùng **Claude** (Chặng 4 dựng prototype và trích xuất quan sát video `IMG_6694.MOV` Phiên 3); **Nguyễn Ngọc Quang** dùng **Claude** (Chặng 5 soạn kịch bản và định dạng ghi chép Phiên 1).
- **Khâu AI hỗ trợ hiệu quả:** Đọc tổng hợp dữ liệu đầu vào ngày 17 (`K5-Track1-Day17-3CE`), cấu trúc tài liệu thiết kế 3 phương án theo 4 trụ cột Human–AI (`three-option-design-sheet.md`), sinh mã nguồn HTML/CSS/JS cho 3 micro-prototype chạy ngay trên điện thoại (`prototype/`), soạn kịch bản chống dẫn dắt (`test-script-chang-5.md`) và hỗ trợ bóc tách hành vi/trích dẫn nguyên văn từ 2 video kiểm thử thực tế sang cấu trúc 4 tầng.
- **Điểm sai sót / hạn chế của AI nhóm đã tự tay phát hiện và chỉnh sửa:**
  - *Sai lệch phân vai trong nhật ký:* AI mặc định ghi nhầm Quân dùng AI ở Chặng 4 và Chặng 5 → nhóm đã rà soát và sửa lại đúng là **Hạnh** (Chặng 4) và **Quang** (Chặng 5) trong [ai-support-log.md](ai-support-log.md).
  - *Báo cáo kiểm thử & định dạng:* Nhóm yêu cầu AI loại bỏ toàn bộ mốc thời gian `MM:SS` thừa trong phiếu ghi Phiên 2–3, bác bỏ việc tự suy diễn hành vi cho các ô chưa phát sinh sự cố ở Phiên 1 của Quang và giữ nguyên văn phản biện của tester vào `Still Unproven`.
  - *Hạn chế UX trong prototype do AI sinh ra (phát hiện khi test thực tế trên điện thoại):* Thanh `Ghi chú Facilitator` đặt sát khung ví khiến tester dễ chạm nhầm; thông báo xanh *"Tổng tiền hợp lệ"* ở Option A gây an tâm giả khi chọn thừa người và thiếu hỗ trợ nhập nhanh đơn vị nghìn (`155` → `155.000đ`); chip `Dùng câu mẫu` ở Option B làm tester bỏ qua bước tự nhập câu/quét hóa đơn; dropdown đổi người ở Option C thiếu tín hiệu trực quan. Nhóm đã ghi nhận toàn bộ các lỗi này để chốt Next Change cho vòng sau.
- **Nhật ký chi tiết từng chặng:** Xem tại [ai-support-log.md](ai-support-log.md).
