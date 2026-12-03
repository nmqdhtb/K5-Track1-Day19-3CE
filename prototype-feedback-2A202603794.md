# Phiếu Ghi Nhận Phản Hồi Kiểm Thử — `2A202603794`

- **Họ tên người phỏng vấn (Facilitator):** Nguyễn Minh Quân (`2A202603794`)
- **Tester / Bối cảnh:** P2 — Đoàn Anh Hùng (`2A202603880`) · Sinh viên đã phỏng vấn ngày 17 (chuyển khoản chia tiền đi chơi với bạn bè rất thường xuyên, 50–100k/lần; từng quên trả và chuyển thiếu).
- **Thứ tự trải nghiệm thực tế:** `C → A → B`

---

## 1. Ghi chép hành vi thực tế (Fact-First)

| Tiêu điểm quan sát hành vi | Ghi chép chi tiết hành vi thực tế (Fact-First) |
| :--- | :--- |
| **First Action (Hành động đầu tiên):** Tester bấm vào đâu, nhìn vào đâu đầu tiên? | - **Option C:** Cuộn đọc biên lai `-640.000đ` và thẻ *Đề xuất tự động*, bấm **`Xem & Duyệt gói đề xuất`**, rồi mở ngay **`Vì sao AI đề xuất gói này?`**.<br>- **Option A:** Bấm **`Tạo yêu cầu chia tiền`**, thốt lên *"Này phải chọn từng người à?"*, chọn lần lượt các chip bạn bè rồi bấm **`Chia đều theo số người`**.<br>- **Option B:** Bấm **`Chia bill nhanh với Trợ lý`**, mở nhanh `Xem chi tiết hóa đơn`, bỏ qua nút *Quét ảnh hóa đơn*, chạm vào ô nhập câu mô tả (*"Cái này... mô tả chia bill à"*), bấm chọn chip **`Dùng câu mẫu`** và bấm **`Phân tích câu mô tả`**. |
| **Hesitation (Điểm do dự, dừng lại hoặc hiểu sai):** Chỗ nào khiến tester lúng túng hoặc hiểu lầm? | - Ở **Option C**: loay hoay bấm `-5k` / `+5k` điều chỉnh tiền cho từng người (giảm Trang xuống `130k`, tăng Minh và Huy lên `170k`), dừng lại vài giây nhìn công tắc *Tự động gửi lời nhắc sau 24 giờ*, rồi phải cuộn lên mở lại `Xem chi tiết hóa đơn` để đối chiếu nhưng vẫn không sửa đúng số tiền hay tên người.<br>- Ở **Option A**: sau khi gửi xong bị nhầm lẫn nhẹ mình đang ở phương án nào (*"Đây là B đúng không? À đâu, phần A mà"*). |
| **Evidence Checking (Minh chứng được đọc hay bỏ qua):** Tester có kiểm tra nguồn trích dẫn / cảnh báo không? | - **Option C:** **Có mở** `Vì sao AI đề xuất gói này?` và **có mở** `Xem chi tiết hóa đơn`, **nhưng vẫn bỏ sót lỗi AI chọn nhầm `Trang` thay vì `Lan`** (dù nút `+ Lan` nằm ngay bên dưới) và gửi đi bộ số tiền sai (`Minh 170k, Huy 170k, Trang 130k`).<br>- **Option A:** Có bấm **`Kiểm tra & Gợi ý lời nhắn`**, đọc thông báo xanh *"Tổng tiền hợp lệ so với mốc 640.000đ"* rồi tin tưởng áp dụng mẫu lời nhắn *"Thân thiện"* và gửi luôn — dù thực tế đang chọn thừa `Trang` (4 người × `107.000đ` = `428.000đ`, phần của Bạn `212.000đ`).<br>- **Option B:** Cuộn lên xuống đọc kỹ từng dòng món AI tách ra (`Combo Lẩu Thái`, `Bia Sài Gòn`, `Trà đào cam sả`, `Khăn lạnh`) và đối chiếu bảng tổng hợp (`Minh 155k, Lan 175k, Huy 155k`) trước khi xác nhận gửi. |
| **Control & Recovery (Cách sửa sai hoặc lấy lại quyền kiểm soát):** Tester dùng nút nào để khắc phục khi thấy kết quả chưa ưng ý? | - **Option C:** Dùng nút `-5k` / `+5k` để sửa số tiền (nhưng tính nhầm), giữ nguyên công tắc **Tự động nhắc 24h = BẬT**, không đổi `Trang` → `Lan`, không dùng `Hoàn tác`, không dùng `Thu hồi` ở Màn 3.<br>- **Option A:** Dùng `Chia đều theo số người` và bấm `Áp dụng` mẫu lời nhắn từ Copilot, để công tắc nhắc 24h **TẮT**, không bấm `Thu hồi`.<br>- **Option B:** Không cần sửa tay vì câu mẫu cho ra kết quả khớp đúng 100%, để công tắc nhắc 24h **TẮT**. *(Chưa thử nút `Dừng` hay `Tự chia thủ công`.)* |
| **Selected Option (Phương án được tester lựa chọn):** | **Option B** *(phản ứng tích cực rõ nhất trong buổi test và là phương án duy nhất hoàn thành đúng 100% bài toán `155k / 175k / 155k = 485.000đ`; lưu ý phần phỏng vấn so sánh sau test chưa có trong bản ghi)* |
| **Trade-offs (Lý do chọn và sự đánh đổi chấp nhận):** Tester sẵn sàng hy sinh điều gì để chọn phương án này? | Ở **Option B**, P2 hài lòng vì nhìn rõ từng món ăn được tách minh bạch cho từng người rồi mới chia (*"Cái này nhìn ok hẳn!"*; *"Ai ăn gì cũng viết ra luôn... xong rồi chia... được!"*), không phải tự chọn tay nhiều người như A (*"Này phải chọn từng người à?"*) hay tự cộng trừ `-5k/+5k` rối như C. *(Chưa ghi hình đoạn hỏi sâu về điểm lấn cấn khi tự gõ câu mô tả dài không có câu mẫu — đưa vào `Still Unproven`.)* |
| **Counter-evidence (Dữ kiện đi ngược lại kỳ vọng ban đầu của nhóm):** Có phát hiện nào bất ngờ làm nhóm ‘vỡ mộng’? | 1. **Ngược kỳ vọng ở Option C:** Dù P2 đã chủ động bấm đọc hộp minh chứng *"Vì sao AI đề xuất gói này?"* VÀ mở lại hóa đơn gốc, **automation bias / neo nhận thức** vẫn khiến P2 không phát hiện AI đoán nhầm `Trang` và tính sai số tiền (`170k/170k/130k`), đồng thời không thu hồi sau khi gửi.<br>2. **Lỗ hổng thiết kế ở Option A:** Nút `Kiểm tra` báo xanh *"Tổng tiền hợp lệ so với mốc 640.000đ"* tạo cảm giác an tâm giả (false reassurance) khiến P2 gửi yêu cầu sai cho cả 4 người gồm `Trang` (`107k` × 4).<br>3. **Ở Option B:** P2 không chọn quét hóa đơn mà bấm ngay chip `Dùng câu mẫu`, nên chưa kích hoạt 2 cảnh báo vàng để kiểm chứng hành vi sửa lỗi trên B. Ngoài ra ở cuối phiên, P2 chạm vào nút `Ghi chú Facilitator` trên thanh công cụ ngoài khung điện thoại. |

---

## 2. Bóc tách 4 Tầng Tư Duy (The 4 Cognitive Layers)

1. **OBSERVED (Quan sát khách quan thuần túy — trích nguyên văn / thao tác thực tế):**
   - Thứ tự thao tác thực tế: `C → A → B`.
   - **Option C:** Mở `Vì sao AI đề xuất gói này?` và `Xem chi tiết hóa đơn`; dùng `-5k`/`+5k` sửa thành `Minh 170.000đ, Huy 170.000đ, Trang 130.000đ` (tổng thu `470.000đ`), không đổi `Trang` → `Lan`, giữ bật nhắc tự động `24h`, bấm gửi và không thu hồi.
   - **Option A:** Nói *"Này phải chọn từng người à?"*; bấm chọn thừa người (`Minh, Lan, Huy, Trang` — có lúc chọn cả `Nam`), bấm `Chia đều theo số người` ra `107.000đ`/người (`428.000đ` cho 4 bạn, phần của Bạn `212.000đ`), bấm `Kiểm tra & Gợi ý lời nhắn`, áp dụng mẫu *"Thân thiện"*, tắt nhắc 24h và gửi. Hỏi nhẹ *"Đây là B đúng không? À đâu, phần A mà"*.
   - **Option B:** Nói *"Cái này... mô tả chia bill à"*, chọn chip `Dùng câu mẫu` và bấm `Phân tích câu mô tả`; xem từng dòng món và bảng tổng hợp ra đúng `Minh 155.000đ, Lan 175.000đ, Huy 155.000đ` (tổng thu `485.000đ`). Nói *"Cái này nhìn ok hẳn!"*, *"Ai ăn gì cũng viết ra luôn... xong rồi chia... được!"*, tắt nhắc 24h và gửi. Cuối phiên chạm vào nút `Ghi chú Facilitator`.
2. **INTERPRETED (Diễn giải nhận định của người làm sản phẩm):**
   - Việc chỉ hiển thị hộp chữ *"Vì sao AI đề xuất?"* ở Option C không đủ mạnh để phá vỡ hiệu ứng neo (anchoring) — người dùng vẫn bỏ sót tên người nhận bị AI đoán sai (`Trang`) và gặp ma sát tính nhẩm cao khi phải bấm `-5k/+5k` từng người.
   - Ở Option A, thao tác chọn thủ công từng người dễ gây chọn nhầm/chọn thừa, và thông báo xanh *"Tổng tiền hợp lệ"* của Copilot gây tin tưởng sai khi tổng phần bạn bè < `640.000đ` nhưng thực tế chia sai người/sai món.
   - Ở Option B, cấu trúc **hiển thị tách bạch từng món gắn trực tiếp với từng người ăn** giải quyết trúng điểm yếu tính nhẩm của A và C, tạo cảm giác minh bạch và tin tưởng cao hơn rõ rệt.
   - Thanh công cụ `Ghi chú Facilitator` đặt sát khung điện thoại dễ làm tester bấm nhầm khi thao tác trên màn hình cảm ứng.
3. **DECIDED — NEXT CHANGE (Đề xuất hành động cụ thể cho vòng sau từ phiên này):**
   - Ưu tiên mô hình **tách món gắn người trực quan như Option B**, đồng thời khắc phục 2 lỗ hổng vừa lộ ra: (a) bổ sung bước kiểm tra/highlight đối chiếu danh sách người nhận và cảnh báo khi danh sách người chọn khác số người trên hóa đơn (tránh lỗi gửi nhầm `Trang` ở A & C); (b) ẩn hoặc tách nút `Ghi chú Facilitator` khỏi giao diện test của tester.
4. **STILL UNPROVEN (Điều vẫn chưa thể chứng minh sau phiên này):**
   - Vì P2 bấm ngay chip **`Dùng câu mẫu`** ở Option B (nên không xuất hiện cờ vàng bất định), phiên này **chưa kiểm chứng được** việc người dùng có kiên nhẫn tự gõ 1 câu mô tả từ đầu hay có chú ý sửa các món gắn cảnh báo vàng khi quét hóa đơn thật hay không.
   - Bản ghi chưa có phần phỏng vấn so sánh 3 câu hỏi sau test nên chưa rõ lý do P2 giữ bật nhắc `24h` ở C nhưng để tắt ở A và B (do mặc định giao diện hay do tâm lý ngại nhắc nợ bạn bè).
   - Phiên 2 chỉ đại diện cho 1 người dùng (thứ tự `C → A → B`), cần đối chiếu với P1 và P3 trước khi chốt Next Change chung.
