# Đường Dẫn Trải Nghiệm Micro-Prototype (Option A / B / C) — Nhóm 3CE

## 1. Cách mở Prototype
Bộ 3 micro-prototype A / B / C được xây dựng dưới dạng **HTML/CSS/JS thuần** (không cần cài đặt thư viện hay chạy backend) trong thư mục [`prototype/`](prototype/index.html).

- **Chạy trực tiếp trên máy tính:** Mở tệp [`prototype/index.html`](prototype/index.html) bằng trình duyệt (Chrome, Safari, Edge...).
- **Chạy qua local server (khuyên dùng khi mở trên điện thoại cùng Wi-Fi hoặc quay màn hình):**
  ```bash
  cd prototype && python3 -m http.server 8080
  ```
  Sau đó truy cập `http://localhost:8080`
- **Link public qua GitHub Pages:**
  - Bộ đầy đủ: https://nmqdhtb.github.io/K5-Track1-Day19-3CE/prototype/
  - Mở thẳng **Option A**: https://nmqdhtb.github.io/K5-Track1-Day19-3CE/prototype/?option=A
  - Mở thẳng **Option B**: https://nmqdhtb.github.io/K5-Track1-Day19-3CE/prototype/?option=B
  - Mở thẳng **Option C**: https://nmqdhtb.github.io/K5-Track1-Day19-3CE/prototype/?option=C

---

## 2. Lịch Luân Phiên Thứ Tự Test Chéo (Chặng 6)
Để tránh hiệu ứng thứ tự (order bias) khi mỗi tester trải nghiệm trọn bộ cả 3 phương án:

| Phiên kiểm thử | Người điều phối | Tester *(từ ngày 17)* | Thứ tự trải nghiệm đề xuất | Tham số URL mở nhanh |
| :--- | :--- | :--- | :--- | :--- |
| Phiên 1 | Nguyễn Ngọc Quang (`2A202603773`) | P1 — Nguyễn Quang Vũ | **A → B → C** | `?option=A&order=ABC` |
| Phiên 2 | Nguyễn Minh Quân (`2A202603794`) | P2 — Đoàn Anh Hùng | **B → C → A** | `?option=B&order=BCA` |
| Phiên 3 | Nguyễn Thị Hồng Hạnh (`2A202603537`) | P3 — Trương Anh Đức | **C → A → B** | `?option=C&order=CAB` |

> **Lưu ý cho người điều phối:** Trước khi đưa máy cho tester, bấm nút `↺ Reset` ở thanh trên cùng và đảm bảo bảng `📋 Ghi chú Facilitator` đang ở trạng thái **đóng** để tester không nhìn thấy gợi ý quan sát.
