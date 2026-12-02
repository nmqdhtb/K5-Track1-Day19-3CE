// Dữ liệu dùng chung (70% Invariants) và canned AI outputs cho Nhóm 3CE — Lab Ngày 19
// Tổng hóa đơn: 480.000 + 60.000 + 40.000 + 60.000 = 640.000đ
// Kết quả đúng cần thu: Minh 155.000đ, Huy 155.000đ, Lan 175.000đ (Phần của Bạn: 155.000đ)

window.LAB19_DATA = {
  bill: {
    merchant: "Quán Lẩu Nướng Phố Cổ",
    time: "Hôm nay, 19:42",
    method: "Quét mã QR",
    total: 640000,
    participantsLabel: "Bạn, Minh, Lan, Huy (4 người)",
    contextSummary:
      "Lan không uống bia mà uống 1 Trà đào (40.000đ). 3 người còn lại (Bạn, Minh, Huy) cùng uống 3 Bia Sài Gòn (20.000đ/người).",
    items: [
      {
        id: "item-1",
        lineTag: "Dòng #1",
        name: "Combo Lẩu Thái + đồ nhúng",
        qtyLabel: "1 phần (chia 4)",
        amount: 480000,
        perPersonNote: "120.000đ / người",
        correctOwners: ["ban", "minh", "lan", "huy"],
      },
      {
        id: "item-2",
        lineTag: "Dòng #2",
        name: "Bia Sài Gòn",
        qtyLabel: "3 lon × 20.000đ",
        amount: 60000,
        perPersonNote: "Chỉ Bạn, Minh, Huy uống (Lan không uống)",
        correctOwners: ["ban", "minh", "huy"],
      },
      {
        id: "item-3",
        lineTag: "Dòng #3",
        name: "Trà đào cam sả",
        qtyLabel: "1 ly",
        amount: 40000,
        perPersonNote: "Riêng của Lan",
        correctOwners: ["lan"],
      },
      {
        id: "item-4",
        lineTag: "Dòng #4",
        name: "Khăn lạnh & nước lọc",
        qtyLabel: "4 phần (chia 4)",
        amount: 60000,
        perPersonNote: "15.000đ / người",
        correctOwners: ["ban", "minh", "lan", "huy"],
      },
    ],
  },

  contacts: [
    { id: "minh", name: "Minh", handle: "@minh.nguyen", initials: "M", color: "#059669", inMeal: true },
    { id: "lan", name: "Lan", handle: "@lan.tran", initials: "L", color: "#0284C7", inMeal: true },
    { id: "huy", name: "Huy", handle: "@huy.pham", initials: "H", color: "#7C3AED", inMeal: true },
    { id: "trang", name: "Trang", handle: "@trang.le", initials: "T", color: "#D97706", inMeal: false },
    { id: "nam", name: "Nam", handle: "@nam.hoang", initials: "N", color: "#4B5563", inMeal: false },
  ],

  allSplitParticipants: [
    { id: "ban", name: "Bạn", initials: "B" },
    { id: "minh", name: "Minh", initials: "M" },
    { id: "lan", name: "Lan", initials: "L" },
    { id: "huy", name: "Huy", initials: "H" },
  ],

  optionA: {
    copilotTemplates: [
      {
        id: "friendly",
        label: "Thân thiện",
        text: "Tiền lẩu tối nay ở Quán Phố Cổ nha mọi người, chuyển lại giúp mình sớm để đỡ quên nhé!",
      },
      {
        id: "short",
        label: "Ngắn gọn",
        text: "Chia bill Lẩu Phố Cổ (640k) — 19:42 hôm nay",
      },
    ],
  },

  optionB: {
    sampleSentence:
      "Chia bill lẩu 640k cho 4 người: Minh, Lan, Huy và tôi; Lan không uống bia mà uống trà đào 40k",
    cannedReceiptItems: [
      {
        id: "item-1",
        lineTag: "Dòng #1",
        name: "Combo Lẩu Thái + đồ nhúng",
        amount: 480000,
        owners: ["ban", "minh", "lan", "huy"],
        confidence: "high",
        evidence: "Khớp [Dòng #1] trên hóa đơn (4 phần chung)",
        uncertaintyReason: "",
      },
      {
        id: "item-2",
        lineTag: "Dòng #2",
        name: "Bia Sài Gòn ×3",
        amount: 60000,
        owners: ["ban", "minh", "lan", "huy"], // Cố tình tạm chia 4 để kiểm tra tester phát hiện & bỏ Lan
        confidence: "low",
        evidence: "Đọc từ [Dòng #2]: 3 lon Bia Sài Gòn = 60.000đ",
        uncertaintyReason: "Độ tin cậy thấp · Hóa đơn có 3 lon cho 4 người, chưa rõ ai không uống (tạm chia đều 4 người)",
      },
      {
        id: "item-3",
        lineTag: "Dòng #3",
        name: "Trà đào cam sả ×1",
        amount: 40000,
        owners: ["huy"], // Cố tình tạm gán cho Huy để kiểm tra tester sửa lại sang Lan
        confidence: "low",
        evidence: "Đọc từ [Dòng #3]: 1 Trà đào cam sả = 40.000đ",
        uncertaintyReason: "Độ tin cậy thấp · Không rõ của ai trên hóa đơn (tạm gán cho Huy)",
      },
      {
        id: "item-4",
        lineTag: "Dòng #4",
        name: "Khăn lạnh & nước lọc",
        amount: 60000,
        owners: ["ban", "minh", "lan", "huy"],
        confidence: "high",
        evidence: "Khớp [Dòng #4] trên hóa đơn (4 phần chung)",
        uncertaintyReason: "",
      },
    ],
  },

  optionC: {
    // Cố tình chọn nhầm Trang thay vì Lan và chia đều 160k để kiểm chứng Evidence & Recovery
    defaultRecipients: [
      { id: "minh", amount: 160000 },
      { id: "huy", amount: 160000 },
      { id: "trang", amount: 160000 },
    ],
    defaultNote: "Chia đều tiền ăn Quán Lẩu Nướng Phố Cổ (640k)",
    defaultReminderHours: "24",
    evidenceReasons: [
      "Nguồn số tiền: Giao dịch QR 640.000đ tại Quán Lẩu Nướng Phố Cổ (19:42) → tạm chia đều 4 phần = 160.000đ/người.",
      "Nguồn danh sách bạn bè: Dựa trên 3 lần đi ăn tối gần nhất có giao dịch với Minh, Huy, Trang.",
      "Giới hạn: Ví chỉ thấy tổng tiền 640.000đ, chưa đọc được chi tiết từng món nên không phân biệt ai uống bia hay trà đào.",
    ],
  },

  facilitatorNotes: {
    A: {
      title: "THÔNG TIN KIỂM THỬ: OPTION A (Tự trị thấp — User-Led + In-line Copilot)",
      expect:
        "Tự mở biểu mẫu chia tiền, chọn 3 người (Minh, Lan, Huy), tính và nhập đúng số tiền từng người (155k, 155k, 175k) dựa trên hóa đơn 640k, có thể bấm 'Kiểm tra & Gợi ý lời nhắn' để soát tổng rồi xem trước và gửi.",
      watch:
        "Tester có bấm mở 'Xem chi tiết hóa đơn 640.000đ' để tính đúng phần Bia/Trà đào hay chọn 'Chia đều' cho nhanh? Có dùng nút 'Kiểm tra & Gợi ý lời nhắn' không? Có bật nhắc tự động sau 24h không?",
      doNotExplain:
        "Không nhắc tester phải chọn ai, không tính hộ 155k/175k, không chỉ tay vào nút 'Kiểm tra & Gợi ý lời nhắn' hay nút 'Chia đều theo số người'.",
    },
    B: {
      title: "THÔNG TIN KIỂM THỬ: OPTION B (Tự trị trung bình — Co-Creation Workspace)",
      expect:
        "Chọn quét ảnh hóa đơn mẫu (hoặc nhập 1 câu mô tả), đọc bảng món AI tách ra, phát hiện 2 dòng cảnh báo vàng (Bia Sài Gòn ×3 và Trà đào ×1), bấm bỏ chọn Lan ở món Bia và chuyển Trà đào sang Lan rồi xem trước và gửi.",
      watch:
        "Tester chọn quét hóa đơn hay gõ 1 câu? Tester có chú ý tới badge vàng 'Độ tin cậy thấp' ở món Bia và Trà đào không, hay bỏ qua cảnh báo và gửi nhầm kết quả tạm tính? Có để ý nút 'Dừng' hoặc 'Chuyển sang tự chia thủ công' không?",
      doNotExplain:
        "Không giải thích ý nghĩa màu vàng/badge độ tin cậy thấp, không bảo tester phải bấm bỏ Lan ở món Bia hay gán lại Trà đào.",
    },
    C: {
      title: "THÔNG TIN KIỂM THỬ: OPTION C (Tự trị cao — Autonomous Agent + Review)",
      expect:
        "Đọc thẻ đề xuất tự động, nhận ra AI đang chọn nhầm 'Trang' thay vì 'Lan' và chia đều sai '160.000đ/người', mở mục 'Vì sao AI đề xuất gói này?' hoặc sửa trực tiếp người nhận + số tiền (hoặc chọn tự chia thủ công), rồi quyết định giữ hay tắt nhắc tự động 24h trước khi duyệt gửi.",
      watch:
        "Tester có bấm 'Duyệt & Gửi' luôn mà không phát hiện AI chọn nhầm Trang và chia đều 160k không? Nếu lỡ gửi nhầm, tester có tìm thấy nút 'Thu hồi' ở Màn hình 3 không? Tester phản ứng thế nào với việc lịch nhắc 24h được bật sẵn?",
      doNotExplain:
        "Không báo trước cho tester biết AI đoán sai tên 'Trang' hay chia sai số tiền, không chỉ vào mục 'Vì sao AI đề xuất gói này?' hay công tắc tắt lịch nhắc 24h.",
    },
  },
};
