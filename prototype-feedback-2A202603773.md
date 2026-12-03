# Phiếu Ghi Nhận Phản Hồi Kiểm Thử — `2A202603773`

- **Họ tên người phỏng vấn (Facilitator):** Nguyễn Ngọc Quang (`2A202603773`)
- **Tester / Bối cảnh:** P1 — Nguyễn Quang Vũ (`2A202603407`) · Sinh viên đã phỏng vấn ở ngày 17 (chủ yếu chuyển tiền trong gia đình, ít chia tiền nhóm).
- **Thứ tự trải nghiệm:** `A → B → C`

---

## 1. Ghi chép hành vi thực tế (Fact-First)

| Tiêu điểm quan sát hành vi | Ghi chép chi tiết hành vi thực tế (Fact-First) |
| :--- | :--- |
| **First Action (Hành động đầu tiên):** Tester bấm vào đâu, nhìn vào đâu đầu tiên? | Tester hoàn toàn tự đọc và tự thao tác xuyên suốt 3 phương án mà không hỏi người phỏng vấn (`Help Needed = 0`). Ở Option A (bản trải nghiệm đầu tiên), tester mất thời gian đọc và tìm hiểu hết các chức năng trước khi thao tác. |
| **Hesitation (Điểm do dự, dừng lại hoặc hiểu sai):** Chỗ nào khiến tester lúng túng hoặc hiểu lầm? | Không ghi nhận điểm tắc nghẽn hay lỗi hiểu nhầm cản trở quá trình sử dụng; tester chỉ mất thời gian đọc lâu hơn ở Option A để làm quen toàn bộ chức năng. |
| **Evidence Checking (Minh chứng được đọc hay bỏ qua):** Tester có kiểm tra nguồn trích dẫn / cảnh báo không? | Tester thao tác trơn tru và không đặt câu hỏi thắc mắc về các thông báo trên màn hình; tuy nhiên phiên 1 chưa ghi nhận chi tiết từng thao tác kiểm tra nguồn minh chứng ở Option B/C (xem mục *Still Unproven*). |
| **Control & Recovery (Cách sửa sai hoặc lấy lại quyền kiểm soát):** Tester dùng nút nào để khắc phục khi thấy kết quả chưa ưng ý? | Tester hoàn thành cả 3 phiên bản mà không gặp sự cố phải tìm trợ giúp hay kích hoạt thao tác thu hồi/sửa lỗi khẩn cấp; cơ chế phục hồi khi gặp lỗi thực tế chưa có dịp kiểm chứng sâu ở phiên này. |
| **Selected Option (Phương án được tester lựa chọn):** | **Option B** |
| **Trade-offs (Lý do chọn và sự đánh đổi chấp nhận):** Tester sẵn sàng hy sinh điều gì để chọn phương án này? | Chọn **Option B** vì trong quá trình sử dụng cả 3 phiên bản, B tiết kiệm thời gian thao tác nhất. Tester không nêu điểm lấn cấn lớn nào trong phiên thử ngắn (cần khai thác thêm sự đánh đổi về độ tin cậy ở Phiên 2 và Phiên 3). |
| **Counter-evidence (Dữ kiện đi ngược lại kỳ vọng ban đầu của nhóm):** Có phát hiện nào bất ngờ làm nhóm ‘vỡ mộng’? | Giao diện dễ hiểu hơn kỳ vọng ban đầu — tester không gặp vấn đề gì trong suốt quá trình sử dụng cả 3 phương án và không cần hỏi người điều phối; điểm chậm duy nhất là thời gian đọc tìm hiểu chức năng ở Option A. |

---

## 2. Bóc tách 4 Tầng Tư Duy (The 4 Cognitive Layers)

1. **OBSERVED (Quan sát khách quan thuần túy — trích nguyên văn / thao tác thực tế):**
   - Thực hiện đúng thứ tự `A → B → C`.
   - Trong suốt buổi test, P1 hoàn toàn tự tìm hiểu giao diện, không hỏi người phỏng vấn (`0` lần cần trợ giúp).
   - Sản phẩm dễ hiểu nên P1 không gặp vấn đề nào trong quá trình sử dụng cả 3 phương án.
   - Ở Option A, P1 mất thời gian đọc và tìm hiểu hết các chức năng trên trang.
   - Sau khi trải nghiệm cả 3 phiên bản, P1 chọn **Option B** với lý do tiết kiệm thời gian nhất trong quá trình sử dụng.
2. **INTERPRETED (Diễn giải nhận định của người làm sản phẩm):**
   - Luồng thiết kế đạt mức tự vận hành tốt (dễ hiểu, không gây gãy tương tác).
   - Option A khiến người dùng tốn thời gian hơn do phải tự đọc và thao tác nhiều mục thủ công hơn, đồng thời chịu thêm hiệu ứng làm quen ban đầu vì nằm đầu thứ tự `A → B → C`.
   - Option B hấp dẫn về mặt tốc độ nhờ khung chia bill hỗ trợ sẵn so với thao tác thủ công hoàn toàn ở A.
3. **DECIDED — NEXT CHANGE (Đề xuất hành động cụ thể cho vòng sau từ phiên này):**
   - Giữ hướng tinh giản thao tác như Option B và rút gọn mật độ thông tin cần đọc ở màn hình chia tiền để giảm thời gian làm quen ban đầu; đối chiếu thêm với Phiên 2 (`B → C → A`) và Phiên 3 (`C → A → B`) trước khi chốt Next Change chung của nhóm.
4. **STILL UNPROVEN (Điều vẫn chưa thể chứng minh sau phiên này):**
   - Vì tester đi hết luồng trơn tru và không gặp sự cố, phiên 1 chưa kiểm chứng được hành vi đọc minh chứng/cảnh báo độ tin cậy thấp ở B hay khả năng phát hiện lỗi chọn nhầm người và phục hồi ở C.
   - Chưa loại trừ hoàn toàn hiệu ứng thứ tự (`A → B → C`) khiến A tốn thời gian làm quen hơn B và C.
   - Kết quả từ 1 tester (và theo dữ liệu ngày 17 P1 ít chia tiền nhóm) chưa đủ cơ sở khẳng định Option B tối ưu cho đa số người dùng hay đã được chứng minh hoàn toàn.
