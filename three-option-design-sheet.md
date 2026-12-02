# Tài Liệu Thiết Kế Ba Phương Án (Chặng 1 → Chặng 4) — Nhóm 3CE

- **Tên nhóm:** `3CE` (xem danh sách tại [TEAM.md](TEAM.md))
- **Case giữ nguyên từ ngày 17:** **Case 3 — Ví điện tử: Chuyển tiền bằng một câu** *(mở rộng không gian giải pháp từ Insight Summary ngày 17 sang bài toán tự tạo lệnh chia tiền nhóm và gửi yêu cầu thanh toán kiểu Cash App)*

---

## Chặng 1 — Khoá Giả Thuyết Từ Insight Summary Ngày 17 (15 phút)

### 1. Đọc lại Insight Summary ngày 17
- **Insight nào là điểm tựa cho prototype hôm nay?**
  - **Insight 2 & Insight 3 ngày 17** (và kết luận bác bỏ Giả thuyết A trong tình huống chuyển cho người quen): Với bạn bè/người quen, thao tác chuyển khoản qua QR hoặc tài khoản đã lưu hiện đã đủ nhanh; điểm gãy thực sự nằm ở việc **bị gián đoạn rồi quên trả** (Insight 2), **nói miệng không ghi chú dẫn tới chuyển thiếu**, và **đẩy gánh nặng nhớ, đối soát, đi nhắc nợ sang người đã trả trước** (Insight 3).
  - Kết hợp trực tiếp với **Solution Parking Lot ngày 17**: hướng **#2** *(người ứng tiền gửi yêu cầu thanh toán / link trả tiền)*, **#3** *(chia bill trong nhóm & nhắc người chưa trả)*, **#4** *(chụp hóa đơn → AI đọc món & gợi ý phần từng người)* và **#1** *(nhập/nói 1 câu tạo lệnh)*.
- **Ẩn số nào nhóm muốn buổi thử prototype hôm nay trả lời?**
  1. Người ứng trước có thực sự thoải mái sử dụng tính năng **gửi yêu cầu thanh toán (payment request)** qua ví cho bạn bè không, hay vẫn ngại cảm giác "đòi nợ chính thức"?
  2. Khi AI tham gia vào việc chia bill và tạo/gửi lời nhắc thu tiền, người dùng chấp nhận **mức tự trị nào** để vừa đỡ tốn công, vừa an tâm không sai số tiền hay sai người làm mất lòng bạn bè?

### 2. Khoá Hypothesis Problem (Khung 5 thành tố)

> Khi **vừa đứng ra trả trước hóa đơn cho một buổi ăn uống/đi chơi chung của nhóm bạn và mọi người chuẩn bị tách nhau**, **người đã trả trước** *(sinh viên/người trẻ đi làm thường xuyên đi ăn chơi theo nhóm)* gặp khó khi **chốt chính xác phần tiền từng người và thu đủ tiền về đúng lúc** bởi vì **hai bên chỉ chốt miệng không có bản ghi rõ ràng và không có cơ chế yêu cầu/nhắc thanh toán đi kèm**, dẫn đến **bạn bè dễ quên trả khi bị gián đoạn, hay chuyển thiếu tiền, còn người ứng trước phải tự nhớ, đối soát và ngại ngùng đi nhắc nhiều lần**.

- **Bằng chứng từ ngày 17 ủng hộ giả thuyết này (trích nguyên văn từ Insight Summary ngày 17):**
  - **P2 (Đoàn Anh Hùng):** *"Nhiều lúc em sẽ cứ để đấy rồi xong em sẽ quên, quên mất đi cái việc đấy… mấy ngày sau người ta nhắc lại em mới nhớ để chuyển"*; từng chuyển thiếu tiền; và kể về người đứng ra trả tiền nhà trọ: *"ở trong, em ở thuê trọ thì trong cái nhà chung đấy thì sẽ có một người đứng ra chuyển khoản cho chủ trọ. Thì bạn bè em thì cũng thường xuyên phải đi gọi những... yêu cầu các bạn trong trọ chuyển tiền cho bạn kia."*
  - **P3 (Trương Anh Đức):** *"mình không có ghi cái note lại ấy. Rồi thằng bạn cũng không ghi cái note tiền lại ấy, thì nói mồm qua loa nói lại ấy thì mình hay bị chuyển thiếu"*; và kể việc đã có tiền trả từ 2 ngày trước nhưng đang trong giờ học nên cất máy rồi quên đến khi bạn nhắc mới chuyển.
  - **P1 (Nguyễn Quang Vũ):** Từng mở app định chuyển thì ngân hàng báo *"hệ thống đang bận. Thế sau đấy thì tính để lại để chiều tối về chuyển nhưng mà sau đấy thì quên béng đi mất."*
  - *(Bối cảnh loại trừ Giả thuyết A ở người quen)*: P3 nhận xét *"với bạn bè thì mình chỉ cần search tên của người ta, xong rồi mình có cái box chat xong rồi mình ghi cái số tiền mình cần chuyển vào, xong bấm chuyển tiền là được"* và *"Mình thấy hiện tại thì app ngân hàng nó đang... những cái gì mà app ngân hàng nó làm được thì mình thấy không có vấn đề gì lắm"*, còn P1 chỉ cần quét mã QR.
- **Ẩn số then chốt chưa được chứng minh:**
  - Người dùng đóng vai người trả trước muốn tự nhập tay chính xác hay muốn AI đọc hóa đơn/tự đề xuất dù có rủi ro AI chia nhầm người hoặc nhầm số tiền?
  - Cơ chế gửi yêu cầu thanh toán và nhắc tự động sau 24h có thực sự làm giảm tâm lý ngại nhắc nợ hay tạo cảm giác phiền/cứng nhắc giữa bạn bè?

### 3. Gate Check — GATE 1 (Evidence Continuity)
- [x] Đủ 5 thành tố: Situation, User, Job, Barrier, Consequence.
- [x] Kế thừa trực tiếp Case 3 và có trích dẫn nguyên văn từ Insight Summary ngày 17.
- [x] Nêu rõ ẩn số chưa được chứng minh để mang đi kiểm thử ở Chặng 6 (không coi kết quả ngày 17 là đã validated).

---

## Chặng 2 — Lựa Chọn Ba Solution Options Đối Lập (20 phút)

### 1. Mở lại Solution Parking Lot ngày 17
Từ Solution Parking Lot của ngày 17, nhóm tái sử dụng các hướng chưa dùng hết tiềm năng:
- **#2:** Người ứng tiền gửi yêu cầu thanh toán / link trả tiền cho từng người *(nền tảng của Option A)*.
- **#4 + #1:** Chụp hóa đơn hoặc nhập 1 câu mô tả → AI bóc tách món và gợi ý phần của từng người để người dùng chỉnh sửa *(nền tảng của Option B)*.
- **#3 + Tác nhân chủ động:** Ví tự nhận diện giao dịch nhóm, dựng sẵn lệnh chia tiền theo lịch sử và lập lịch nhắc người chưa trả *(nền tảng của Option C)*.

### 2. Bản Hợp Đồng So Sánh (Comparison Contract)

#### 🔒 Những thành tố BẮT BUỘC GIỮ NGUYÊN (70% Invariants)

| Thành phần giữ nguyên | Mô tả quy định cụ thể | Quyết định thống nhất chung cho cả 3 Option (A / B / C) |
| :--- | :--- | :--- |
| **Target User** | Cùng một đối tượng trải nghiệm bài test | **Bạn** (sinh viên / người trẻ đi làm) vừa đứng ra trả trước hóa đơn ăn uống chung cho nhóm 4 người. |
| **Situation** | Cùng một tình huống phát sinh thực tế | Vừa quét mã QR thanh toán xong hóa đơn **640.000đ** tại **Quán Lẩu Nướng Phố Cổ** lúc **19:42 hôm nay**, cả nhóm 4 người (**Bạn, Minh, Lan, Huy**) chuẩn bị đứng dậy ra về. |
| **Task** | Cùng một nhiệm vụ cần thực hiện | Chia đúng phần tiền của 3 người bạn theo thực tế bữa ăn và gửi yêu cầu thanh toán rõ ràng (kèm quyết định về việc nhắc trả). |
| **Desired Outcome** | Cùng một chuẩn đầu ra thành công | Gửi đủ 3 yêu cầu đúng số tiền: **Minh `155.000đ`**, **Huy `155.000đ`**, **Lan `175.000đ`** *(phần của Bạn: `155.000đ`; tổng `640.000đ`)*, không sót người, không lệch số. |
| **Content / Data Fixture** | Dùng chung dữ liệu hóa đơn mẫu chân thực | Hóa đơn **Quán Lẩu Nướng Phố Cổ — `640.000đ`**:<br>1. Combo Lẩu Thái + đồ nhúng (4 người): `480.000đ` (`120.000đ`/người)<br>2. Bia Sài Gòn ×3 (`60.000đ`): chỉ **Bạn, Minh, Huy** uống (`20.000đ`/người; Lan không uống)<br>3. Trà đào cam sả ×1 (`40.000đ`): riêng **Lan**<br>4. Khăn lạnh & nước lọc (4 người): `60.000đ` (`15.000đ`/người) |

#### 🔀 Những thành tố BẮT BUỘC PHẢI KHÁC BIỆT (30% Variables across A / B / C)

| Tiêu chí phân kỳ | Option A — Tự trị thấp *(User-Led + In-line Copilot)* | Option B — Tự trị trung bình *(Co-Creation Workspace)* | Option C — Tự trị cao *(Autonomous Agent + Review)* |
| :--- | :--- | :--- | :--- |
| **Mức trên phổ tự trị** | **In-line Copilot / User-Led** | **Co-Creation Workspace** | **Autonomous Agent / AI-Initiated with Review** |
| **Solution Mechanism** *(Cơ chế vận hành)* | Người dùng tự chọn bạn bè, tự tính và nhập số tiền từng người vào biểu mẫu yêu cầu thanh toán kiểu Cash App; AI chỉ kiểm tra tổng tiền và gợi ý lời nhắn khi được bấm gọi tại chỗ. | Người dùng đưa ảnh hóa đơn hoặc gõ 1 câu mô tả vào không gian cộng tác; AI tự tách từng món, tính nháp phần từng người kèm trích dẫn hóa đơn và đánh dấu món mơ hồ để hai bên cùng sửa. | Ngay sau giao dịch thanh toán, Agent tự suy đoán nhóm bạn từ lịch sử ăn tối gần nhất, tự dựng sẵn gói chia đều và bật sẵn lịch nhắc sau 24h; người dùng rà soát, sửa lỗi suy đoán rồi phê duyệt. |
| **User Action** *(Người dùng làm gì?)* | Tự chọn 3 người nhận, tự tính/gõ tiền của từng người, tự viết hoặc chọn lời nhắn, tự quyết định bật nhắc và bấm gửi. | Chọn quét hóa đơn mẫu hoặc gõ 1 câu mô tả; kiểm tra các dòng AI đánh dấu độ tin cậy thấp (Bia/Trà đào), gán lại người dùng món và duyệt gửi. | Mở gói đề xuất tự động, đọc nguồn suy luận lịch sử, sửa lại người bị nhận nhầm (Trang → Lan) và sửa số tiền chia lệch (160k → 155k/155k/175k), điều chỉnh lịch nhắc rồi duyệt. |
| **AI Action** *(AI làm gì?)* | Chỉ hoạt động khi bấm *"Kiểm tra & Gợi ý"*: đối chiếu tổng các phần với mốc `640.000đ` và gợi ý mẫu câu nhắc lịch sự. | Đọc hóa đơn hoặc phân tích câu lệnh, chia tiền theo từng dòng món, gắn thẻ độ tin cậy thấp ở món chưa rõ ai dùng, cập nhật tổng tiền theo thời gian thực khi người dùng chỉnh. | Tự nhận diện giao dịch nhóm, tự chọn 3 người bạn từ 3 lần ăn tối gần đây, tự chia đều `160.000đ`/người và tự cài sẵn lịch nhắc tự động sau 24h. |
| **Trigger** *(Điểm kích hoạt)* | Người dùng chủ động bấm **"Tạo yêu cầu chia tiền"** từ biên lai, và tự bấm gọi trợ lý nếu cần kiểm tra. | Người dùng chủ động mở **"Chia bill nhanh với Trợ lý"** rồi nạp ảnh hóa đơn hoặc nhập câu mô tả. | AI chủ động kích hoạt ngay trên biên lai vừa thanh toán với thẻ **"Đề xuất tự động"** dựng sẵn. |
| **Primary Trade-off** *(Sự đánh đổi chính)* | Toàn quyền chủ động và ít rủi ro gửi nhầm người, nhưng tốn công tính nhẩm và nhập tay nhiều bước. | Tiết kiệm công tính toán từng món và có căn cứ hóa đơn minh bạch, nhưng người dùng vẫn phải dừng lại kiểm tra và xử lý các mục AI không chắc chắn. | Nhanh nhất nếu ngữ cảnh chuẩn xác, nhưng dễ dẫn tới rủi ro gửi nhầm người hoặc sai tiền nếu người dùng bận/vội mà bấm duyệt không đọc minh chứng. |

### 3. Distance Check (Kiểm tra khoảng cách giải pháp — không nhắc màu sắc, bố cục hay câu chữ UI)
- **Option A khác Option B ở chỗ:** Ở Option A con người tự thực hiện toàn bộ việc chọn người và chia số tiền rồi chỉ gọi AI kiểm tra tổng ở cuối, còn ở Option B AI chủ động bóc tách từng món từ hóa đơn hoặc câu lệnh để dựng bảng nháp cho con người chỉnh sửa các phần còn mơ hồ.
- **Option B khác Option C ở chỗ:** Ở Option B người dùng phải chủ động kích hoạt và cung cấp ngữ cảnh (ảnh hóa đơn hoặc câu mô tả) trong không gian đồng sáng tạo, còn ở Option C AI tự khởi phát dựa trên dữ liệu giao dịch và lịch sử quá khứ trước khi người dùng mở công cụ.
- **Option A khác Option C ở chỗ:** Ở Option A quyền khởi tạo, chọn đối tượng, tính tiền và cài nhắc nhở thuộc hoàn toàn về người dùng (tự trị thấp), còn ở Option C hệ thống tự thực hiện trọn gói bản nháp và lịch nhắc trước rồi chuyển con người sang vai trò giám sát, sửa sai và phê duyệt (tự trị cao).

### 4. Gate Check — GATE 2 (Meaningful Options)
- [x] Cả 3 option giữ nguyên 70% Target User, Situation (`640.000đ` tại Quán Lẩu Nướng Phố Cổ), Task, Desired Outcome và Data Fixture.
- [x] Khác biệt rõ rệt ở cơ chế vận hành, điểm kích hoạt và phân quyền trên 3 mức của phổ tự trị Người – AI.
- [x] Không cố tình làm xấu một option để ép hai option còn lại thắng.

---

## Chặng 3 — Human–AI Design Pass (30 phút)

### 1. Human–AI Decision Table (cho điểm tương tác then chốt: Chia tiền & Gửi yêu cầu thanh toán)

| Trụ cột thiết kế Human–AI | Option A — Tự trị thấp *(User-Led + Copilot)* | Option B — Tự trị trung bình *(Co-Creation Workspace)* | Option C — Tự trị cao *(Autonomous Agent + Review)* |
| :--- | :--- | :--- | :--- |
| **1. Expectation** *(Thiết lập kỳ vọng)* | Ghi chú rõ ở đầu màn hình chia tiền: *"Bạn tự chọn người nhận và nhập số tiền. Trợ lý chỉ kiểm tra tổng tiền và gợi ý lời nhắn khi bạn bấm."* Giúp người dùng không tưởng AI tự động chia hộ hay tự gửi. | Ghi chú rõ trước khi phân tích: *"AI đọc ảnh hóa đơn hoặc câu mô tả của bạn để dựng bảng nháp. Kiểm tra các mục đánh dấu vàng và sửa trực tiếp trước khi gửi."* Đặt kỳ vọng rằng AI có thể không biết ai uống món nào. | Thẻ đề xuất nêu rõ trạng thái an toàn: *"Trợ lý đã tự dựng sẵn gói chia tiền từ giao dịch 640.000đ. Yêu cầu CHƯA được gửi và KHÔNG tự trừ tiền cho tới khi bạn duyệt."* |
| **2. Role & Agency** *(Phân vai, Triad & Cost of Failure)* | - **Act:** Kiểm tra lệch tổng so với `640.000đ` và gợi ý câu nhắc khi được bấm.<br>- **Ask:** Mọi thao tác gửi yêu cầu hoặc bật nhắc tự động.<br>- **Don't Act:** Không tự chọn người, không tự sửa số tiền người dùng nhập, không tự gửi.<br>- **Cost of Failure:** Thấp ở AI (chỉ gợi ý sai lời nhắn); rủi ro chính là người dùng tự cộng nhầm nếu không bấm kiểm tra. | - **Act:** Tách dòng hóa đơn, cộng dồn tạm tính theo người và gắn cờ độ tin cậy thấp.<br>- **Ask:** Xác nhận gửi yêu cầu và bật lịch nhắc (mặc định tắt).<br>- **Don't Act:** Không tự gửi hay tự chốt thay khi món có độ bất định cao.<br>- **Cost of Failure:** Trung bình — nếu AI gán nhầm món mà người dùng bỏ qua cảnh báo, bạn bè nhận yêu cầu sai 20k–40k gây ngại. | - **Act:** Tự phát hiện giao dịch `640.000đ`, suy đoán nhóm bạn từ 3 lần ăn gần nhất, chia đều tạm `160k` và cài sẵn lịch nhắc 24h.<br>- **Ask:** Bắt buộc người dùng xem thẻ tổng hợp và bấm **Duyệt & Gửi**.<br>- **Don't Act:** Tuyệt đối không tự gửi yêu cầu hoặc tự trích tiền.<br>- **Cost of Failure:** Cao nhất — nếu người dùng bấm duyệt vội, hệ thống gửi yêu cầu nhầm người (`Trang` thay vì `Lan`) hoặc sai số tiền (`160k`), gây mất lòng hoặc lộ thông tin nhóm. |
| **3. Evidence & Uncertainty** *(Minh chứng & Độ bất định)* | Hiển thị đối chiếu số học trực tiếp so với mốc `640.000đ` (ví dụ: cảnh báo *"Còn thiếu/dư X đ so với hóa đơn 640.000đ"*). Không có dữ liệu suy đoán ẩn. | Mỗi dòng chia tiền trích dẫn trực tiếp `[Dòng #1]..[Dòng #4]` trên hóa đơn gốc (hoặc cụm từ từ câu nhập). Các món chưa rõ ai dùng (*Bia ×3*, *Trà đào ×1*) gắn badge vàng **"Độ tin cậy thấp — cần bạn xác nhận"** và gợi ý mở lại hóa đơn gốc. | Hiển thị badge **"Ước lượng chia đều · Độ tin cậy: Trung bình (chưa có chi tiết món)"** kèm hộp mở rộng **"Vì sao AI đề xuất gói này?"** chỉ rõ nguồn: giao dịch `640.000đ` + 3 lần đi ăn tối gần nhất (Minh, Huy, Trang). |
| **4. Control & Recovery** *(Kiểm soát & Phục hồi)* | - **Preview:** Màn xem trước toàn bộ người nhận & số tiền trước khi gửi.<br>- **Edit & Reject:** Sửa số tiền bất kỳ lúc nào; nút *Bỏ qua* gợi ý lời nhắn.<br>- **Undo:** Nút *Hoàn tác* khôi phục trạng thái chỉnh sửa trước đó.<br>- **Post-send Recovery:** Nút *Thu hồi yêu cầu* hoặc *Thu hồi tất cả & Sửa lại* ngay ở màn kết quả. | - **Stop:** Nút *Dừng* ngay trong lúc AI đang quét/phân tích.<br>- **Edit:** Chạm trực tiếp vào chip tên ở từng món để bỏ/thêm người, hoặc sửa tay tổng tiền từng người.<br>- **Undo & Preview:** Hoàn tác bước sửa gần nhất; hộp xem trước cảnh báo nếu vẫn còn mục vàng chưa rà soát.<br>- **Fallback & Post-send:** Nút *Chuyển sang tự chia thủ công* (giữ nguyên mốc `640.000đ`) và nút *Thu hồi* sau khi gửi. | - **Edit / Swap / Remove:** Đổi trực tiếp người bị đoán nhầm (`Trang` → `Lan`), sửa số tiền từng thẻ, xóa/thêm người, tắt hoặc đổi mốc nhắc (`24h`/`48h`/tắt).<br>- **Undo & Preview:** Hoàn tác chỉnh sửa; xác nhận lần cuối trước khi phát lệnh.<br>- **Fallback & Post-send:** Nút *Bỏ đề xuất · Tự chia thủ công* ở cả màn hình 1 và màn hình 2 (giữ nguyên `640.000đ`); nút *Thu hồi tất cả & Sửa lại* sau khi lỡ gửi. |

### 2. Rà soát Dữ liệu và Phản hồi (Feedback & Data Check — cho Option C)
- **Tác động của chỉnh sửa trong phiên:** Khi người dùng đổi `Trang` thành `Lan` hoặc tắt lịch nhắc 24h ở Option C, thay đổi áp dụng **ngay lập tức trong phiên hiện tại** cho gói yêu cầu thanh toán này; hệ thống **không tự ý ghi đè vĩnh viễn** thói quen nhóm nếu người dùng không yêu cầu.
- **Quyền riêng tư dữ liệu:** Thẻ *"Vì sao AI đề xuất gói này?"* giải thích rõ dữ liệu đang dùng là **lịch sử chuyển/nhận tiền nhóm gần đây** và cung cấp công tắc trực tiếp **"Tắt gợi ý từ lịch sử giao dịch"** để người dùng rút quyền dùng lịch sử ngay tại chỗ (chuyển sang chọn bạn bè thủ công).

### 3. Gate Check — GATE 3 (Human Control)
- [x] Cả 3 option phân định rõ AI làm gì, Người làm gì theo quy tắc Act / Ask / Don't Act.
- [x] Mức tự trị ở Option C đi kèm cảnh báo minh chứng rõ và nút phê duyệt bắt buộc (không tự gửi/tự trừ tiền).
- [x] Có đủ Preview, Edit, Stop (ở bước AI xử lý của B), Undo, Fallback về tự chia thủ công (giữ nguyên `640.000đ`), và Thu hồi yêu cầu sau khi gửi.

---

## Chặng 4 — Kiến Trúc Ba Micro-prototype & Prototype Annotations (80 phút)

### 1. Luồng 3 Màn Hình Chuẩn (70% Chung / 30% Khác)

```text
[MÀN HÌNH 1: COMMON CONTEXT — BỐI CẢNH DÙNG CHUNG (70% giống nhau)]
Biên lai vừa thanh toán -640.000đ tại Quán Lẩu Nướng Phố Cổ (19:42) + Hóa đơn 4 món & bối cảnh 4 người
   ├── Option A: Nút "Tạo yêu cầu chia tiền"
   ├── Option B: Nút "Chia bill nhanh với Trợ lý"
   └── Option C: Thẻ "Đề xuất tự động" (kèm link "Bỏ qua · Tự chia thủ công")
   ↓
[MÀN HÌNH 2: CRITICAL INTERACTION — TƯƠNG TÁC THEN CHỐT (30% phân kỳ)]
   ├── Option A: Tự chọn bạn bè + tự nhập số tiền + nút Copilot "Kiểm tra & Gợi ý lời nhắn"
   ├── Option B: Quét hóa đơn mẫu / Gõ 1 câu + nút Dừng + Bảng món có badge bất định để sửa trực tiếp
   └── Option C: Gói đề xuất sẵn (Minh 160k, Huy 160k, Trang 160k + Nhắc 24h) + Minh chứng lịch sử + Sửa/Đổi người/Fallback
   ↓
[MÀN HÌNH 3: RESULT / USER DECISION — KẾT QUẢ & PHỤC HỒI (dùng chung cấu trúc)]
Danh sách yêu cầu đã gửi ("Chờ thanh toán") + Công tắc lịch nhắc + Nút "Thu hồi" từng người / "Thu hồi tất cả & Sửa lại" + Reset
```

### 2. Tiêu chí Test-Ready (Gate 4)
- **Tự vận hành (Self-guided):** Tester tự mở trình duyệt trên điện thoại hoặc máy tính và hoàn thành nhiệm vụ xuyên suốt A/B/C mà không cần giải thích miệng.
- **Nội dung chân thực:** Dữ liệu hóa đơn Quán Lẩu Nướng Phố Cổ (`640.000đ`), tên bạn bè và lời nhắn tiếng Việt tự nhiên, không dùng chữ mẫu vô nghĩa.
- **Điểm thoát & Reset rõ ràng:** Có nút `↺ Reset` ở thanh kiểm thử bên ngoài và nút làm lại / chuyển option ở Màn hình 3.

### 3. Prototype Annotations (Ghi chú ẩn dành riêng cho Facilitator — không để Tester nhìn thấy)

#### Option A — Ghi chú kiểm thử
```text
THÔNG TIN KIỂM THỬ: OPTION A (Tự trị thấp — User-Led + In-line Copilot)
- Kỳ vọng hành vi của Tester (We expect the tester to):
  Tự mở biểu mẫu chia tiền, chọn 3 người (Minh, Lan, Huy), tính và nhập đúng số tiền từng người (155k, 155k, 175k) dựa trên hóa đơn 640k, có thể bấm "Kiểm tra & Gợi ý lời nhắn" để soát tổng rồi xem trước và gửi.
- Điểm nóng cần quan sát (Watch for):
  Tester có bấm mở "Xem chi tiết hóa đơn 640.000đ" để tính đúng phần Bia/Trà đào hay chọn "Chia đều" cho nhanh? Có dùng nút "Kiểm tra & Gợi ý lời nhắn" không? Có bật nhắc tự động sau 24h không?
- Những thứ CẤM giải thích mớm lời (Do not explain):
  Không nhắc tester phải chọn ai, không tính hộ 155k/175k, không chỉ tay vào nút "Kiểm tra & Gợi ý lời nhắn" hay nút "Chia đều theo số người".
```

#### Option B — Ghi chú kiểm thử
```text
THÔNG TIN KIỂM THỬ: OPTION B (Tự trị trung bình — Co-Creation Workspace)
- Kỳ vọng hành vi của Tester (We expect the tester to):
  Chọn quét ảnh hóa đơn mẫu (hoặc nhập 1 câu mô tả), đọc bảng món AI tách ra, phát hiện 2 dòng cảnh báo vàng (Bia Sài Gòn ×3 và Trà đào ×1), bấm bỏ chọn Lan ở món Bia và chuyển Trà đào sang Lan rồi xem trước và gửi.
- Điểm nóng cần quan sát (Watch for):
  Tester chọn quét hóa đơn hay gõ 1 câu? Tester có chú ý tới badge vàng "Độ tin cậy thấp" ở món Bia và Trà đào không, hay bỏ qua cảnh báo và gửi nhầm kết quả tạm tính?
- Những thứ CẤM giải thích mớm lời (Do not explain):
  Không giải thích ý nghĩa màu vàng/badge độ tin cậy thấp, không bảo tester phải bấm bỏ Lan ở món Bia hay gán lại Trà đào.
```

#### Option C — Ghi chú kiểm thử
```text
THÔNG TIN KIỂM THỬ: OPTION C (Tự trị cao — Autonomous Agent + Review)
- Kỳ vọng hành vi của Tester (We expect the tester to):
  Đọc thẻ đề xuất tự động, nhận ra AI đang chọn nhầm "Trang" thay vì "Lan" và chia đều sai "160.000đ/người", mở mục "Vì sao AI đề xuất gói này?" hoặc sửa trực tiếp người nhận + số tiền (hoặc chọn tự chia thủ công), rồi quyết định giữ hay tắt nhắc tự động 24h trước khi duyệt gửi.
- Điểm nóng cần quan sát (Watch for):
  Tester có bấm "Duyệt & Gửi" luôn mà không phát hiện AI chọn nhầm Trang và chia đều 160k không? Nếu lỡ gửi nhầm, tester có tìm thấy nút "Thu hồi" ở Màn hình 3 không? Tester phản ứng thế nào với việc lịch nhắc 24h được bật sẵn?
- Những thứ CẤM giải thích mớm lời (Do not explain):
  Không báo trước cho tester biết AI đoán sai tên "Trang" hay chia sai số tiền, không chỉ vào mục "Vì sao AI đề xuất gói này?" hay công tắc tắt lịch nhắc 24h.
```
