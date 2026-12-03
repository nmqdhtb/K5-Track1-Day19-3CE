# Lab Ngày 19 — Nhóm 3CE

> **Trạng thái hiện tại:** Đã hoàn thành thiết kế, dựng micro-prototype và soạn kịch bản thử nghiệm cho **Chặng 1 → Chặng 5**. Các phần liên quan đến Chặng 6 (dữ liệu kiểm thử thực địa, tổng hợp nhóm, Next Change và phần đóng góp cá nhân cuối buổi) để trống khung để nhóm tự hoàn thiện trung thực sau khi thực hiện 3 phiên kiểm thử.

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
| **Option A** | Thấp *(User-Led + In-line Copilot)* | Người dùng tự chọn bạn bè và tự nhập tiền từng người kiểu Cash App; AI chỉ kiểm tra lệch tổng `640.000đ` và gợi ý lời nhắn khi được bấm gọi. | [prototype/index.html?option=A](prototype/index.html?option=A) |
| **Option B** | Trung bình *(Co-Creation Workspace)* | Người dùng quét hóa đơn mẫu hoặc gõ 1 câu mô tả → AI tách món kèm trích dẫn dòng hóa đơn và gắn cờ vàng các mục chưa rõ ai dùng để người chỉnh sửa trước khi gửi. | [prototype/index.html?option=B](prototype/index.html?option=B) |
| **Option C** | Cao *(Autonomous Agent + Review)* | Ví tự phát hiện giao dịch `640.000đ`, tự suy đoán nhóm bạn từ 3 lần ăn gần nhất, chia đều tạm `160k`/người và cài sẵn lịch nhắc 24h để người dùng rà soát, sửa lỗi rồi duyệt gửi. | [prototype/index.html?option=C](prototype/index.html?option=C) |

Hướng dẫn mở prototype và lịch luân phiên thứ tự test: xem [prototype-link.md](prototype-link.md).

---

## 4. Đóng góp của từng thành viên
> *(Mỗi thành viên tự rà soát và điền chính xác phần việc mình trực tiếp thực hiện theo quy tắc liêm chính học thuật.)*

- **Nguyễn Ngọc Quang (`2A202603773`):**
  - *Option phụ trách & thiết kế:* `[Tự điền: ví dụ Option A, phần đóng góp vào Human–AI Decision Table]`
  - *Phiên kiểm thử & hỗ trợ đồng đội:* `[Tự điền sau Chặng 6]`
- **Nguyễn Minh Quân (`2A202603794`):**
  - *Option phụ trách & thiết kế:* `[Tự điền: ví dụ Option B, phần đóng góp vào Human–AI Decision Table]`
  - *Phiên kiểm thử & hỗ trợ đồng đội:* `[Tự điền sau Chặng 6]`
- **Nguyễn Thị Hồng Hạnh (`2A202603537`):**
  - *Option phụ trách & thiết kế:* `[Tự điền: ví dụ Option C, phần đóng góp vào Human–AI Decision Table]`
  - *Phiên kiểm thử & hỗ trợ đồng đội:* `[Tự điền sau Chặng 6]`

---

## 5. Dữ liệu kiểm thử & Bài học *(Chặng 5 đã xong · Chờ Chặng 6)*
- **Kịch bản thử nghiệm Chặng 5 (Context Question, Outcome Task, 7 tiêu điểm quan sát & quy tắc chống dẫn dắt):** [test-script-chang-5.md](test-script-chang-5.md)
- **Phiếu ghi nhận từng phiên kiểm thử độc lập:**
  - Phiên 1 (`2A202603773` — P1 Nguyễn Quang Vũ): [prototype-feedback-2A202603773.md](prototype-feedback-2A202603773.md) *(chờ điền sau khi test)*
  - Phiên 2 (`2A202603794` — P2 Đoàn Anh Hùng): [prototype-feedback-2A202603794.md](prototype-feedback-2A202603794.md) *(chờ điền sau khi test)*
  - Phiên 3 (`2A202603537` — P3 Trương Anh Đức): [prototype-feedback-2A202603537.md](prototype-feedback-2A202603537.md) *(chờ điền sau khi test)*
- **Tổng hợp 3 phiên, Group Next Change & Still Unproven:** [group-feedback-synthesis.md](group-feedback-synthesis.md) *(chờ điền sau 20 phút tổng hợp Chặng 6)*.

---

## 6. AI Support Log
Nhóm sử dụng công cụ AI để hỗ trợ cấu trúc tài liệu thiết kế Chặng 1–4, sinh dữ liệu hóa đơn mẫu, câu trả lời giả lập (canned AI outputs) và mã nguồn HTML/CSS/JS cho 3 micro-prototype; tuyệt đối không dùng AI để bịa dữ liệu kiểm thử hoặc viết hộ phần đóng góp/phản tư cá nhân. Chi tiết xem tại [ai-support-log.md](ai-support-log.md).
