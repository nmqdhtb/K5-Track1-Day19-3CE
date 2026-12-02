// Bộ điều khiển tương tác 3 Micro-prototype (Option A / B / C) — Nhóm 3CE
(function () {
  const DATA = window.LAB19_DATA;
  const BILL_TOTAL = DATA.bill.total; // 640000

  function formatVND(num) {
    const val = Math.round(Number(num) || 0);
    return val.toLocaleString("vi-VN") + "đ";
  }

  function escapeHTML(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getContact(id) {
    return DATA.contacts.find((c) => c.id === id) || { id, name: id, handle: "", initials: "?", color: "#6b7280" };
  }

  function createInitialOptionState(opt) {
    if (opt === "A") {
      return {
        screen: 1,
        billExpanded: false,
        selectedIds: [],
        amounts: {}, // id -> number
        note: "",
        autoRemind: false,
        copilotFeedback: null,
        history: [],
        sentRequests: [],
      };
    }
    if (opt === "B") {
      return {
        screen: 1,
        billExpanded: false,
        mode: "input", // 'input' | 'analyzing' | 'workspace' | 'manual'
        inputSource: null, // 'receipt' | 'sentence'
        sentenceInput: "",
        items: [],
        manualOverrides: {}, // id -> number (nếu user sửa trực tiếp bảng tổng hợp)
        manualSelectedIds: ["minh", "lan", "huy"],
        manualAmounts: { minh: 160000, lan: 160000, huy: 160000 },
        note: "Chia bill Quán Lẩu Nướng Phố Cổ (640k)",
        autoRemind: false,
        history: [],
        sentRequests: [],
      };
    }
    // Option C
    return {
      screen: 1,
      billExpanded: false,
      manualFallback: false,
      evidenceExpanded: false,
      historyOptOut: false,
      recipients: DATA.optionC.defaultRecipients.map((r) => ({ ...r })),
      manualSelectedIds: [],
      manualAmounts: {},
      note: DATA.optionC.defaultNote,
      autoRemind: true,
      reminderHours: DATA.optionC.defaultReminderHours,
      history: [],
      sentRequests: [],
    };
  }

  // Đọc tham số URL ?option=A|B|C&order=ABC|BCA|CAB
  const params = new URLSearchParams(window.location.search);
  const paramOpt = (params.get("option") || "A").toUpperCase();
  const validOpt = ["A", "B", "C"].includes(paramOpt) ? paramOpt : "A";
  const paramOrder = (params.get("order") || "").toUpperCase();
  const orderList = /^[ABC]{3}$/.test(paramOrder) ? paramOrder.split("") : ["A", "B", "C"];

  const state = {
    activeOption: validOpt,
    orderList,
    notesOpen: false,
    analyzeTimer: null,
    options: {
      A: createInitialOptionState("A"),
      B: createInitialOptionState("B"),
      C: createInitialOptionState("C"),
    },
  };

  // DOM refs
  const appRoot = document.getElementById("appRoot");
  const backBtn = document.getElementById("backBtn");
  const screenIndicator = document.getElementById("screenIndicator");
  const orderIndicator = document.getElementById("orderIndicator");
  const resetBtn = document.getElementById("resetBtn");
  const toggleNotesBtn = document.getElementById("toggleNotesBtn");
  const closeNotesBtn = document.getElementById("closeNotesBtn");
  const facilitatorDrawer = document.getElementById("facilitatorDrawer");
  const noteTitle = document.getElementById("noteTitle");
  const noteExpect = document.getElementById("noteExpect");
  const noteWatch = document.getElementById("noteWatch");
  const noteBan = document.getElementById("noteBan");
  const previewModal = document.getElementById("previewModal");
  const previewBody = document.getElementById("previewBody");
  const closePreviewBtn = document.getElementById("closePreviewBtn");
  const cancelPreviewBtn = document.getElementById("cancelPreviewBtn");
  const confirmSendBtn = document.getElementById("confirmSendBtn");
  const optionTabs = Array.from(document.querySelectorAll(".option-tab"));

  let pendingPreviewConfirm = null;

  function activeState() {
    return state.options[state.activeOption];
  }

  function pushUndo(optState) {
    const snap = JSON.parse(
      JSON.stringify({
        selectedIds: optState.selectedIds,
        amounts: optState.amounts,
        note: optState.note,
        autoRemind: optState.autoRemind,
        items: optState.items,
        manualOverrides: optState.manualOverrides,
        recipients: optState.recipients,
        reminderHours: optState.reminderHours,
        manualFallback: optState.manualFallback,
        mode: optState.mode,
      })
    );
    optState.history.push(snap);
    if (optState.history.length > 15) optState.history.shift();
  }

  function applyUndo(optState) {
    const snap = optState.history.pop();
    if (!snap) return;
    Object.keys(snap).forEach((k) => {
      if (snap[k] !== undefined) optState[k] = snap[k];
    });
    if (optState.copilotFeedback) optState.copilotFeedback = null;
    render();
  }

  function updateToolbarAndHeader() {
    optionTabs.forEach((btn) => {
      const opt = btn.getAttribute("data-option");
      btn.classList.toggle("active", opt === state.activeOption);
      btn.setAttribute("aria-selected", opt === state.activeOption ? "true" : "false");
    });

    if (params.get("order")) {
      orderIndicator.classList.remove("hidden");
      orderIndicator.textContent = "Thứ tự test: " + state.orderList.join(" → ");
    } else {
      orderIndicator.classList.add("hidden");
    }

    const note = DATA.facilitatorNotes[state.activeOption];
    noteTitle.textContent = note.title;
    noteExpect.textContent = note.expect;
    noteWatch.textContent = note.watch;
    noteBan.textContent = note.doNotExplain;
    facilitatorDrawer.classList.toggle("hidden", !state.notesOpen);
    toggleNotesBtn.setAttribute("aria-expanded", state.notesOpen ? "true" : "false");

    const cur = activeState();
    const labels = {
      1: "Màn 1/3 · Biên lai",
      2: "Màn 2/3 · Chia tiền",
      3: "Màn 3/3 · Đã gửi",
    };
    screenIndicator.textContent = labels[cur.screen] || "Ví 3CE";
    backBtn.classList.toggle("hidden", cur.screen !== 2);
  }

  // --- Thành phần Hóa đơn dùng chung (70% Invariants) ---
  function renderBillAccordion(optState, openByDefault) {
    const isOpen = openByDefault || optState.billExpanded;
    const rowsHtml = DATA.bill.items
      .map(
        (it) => `
        <div class="bill-item">
          <div>
            <div><strong>${escapeHTML(it.name)}</strong> <span class="bill-item-sub">(${escapeHTML(it.qtyLabel)})</span></div>
            <div class="bill-item-sub">${escapeHTML(it.perPersonNote)}</div>
          </div>
          <strong>${formatVND(it.amount)}</strong>
        </div>`
      )
      .join("");

    return `
      <div>
        ${
          openByDefault
            ? ""
            : `<button type="button" class="bill-toggle-btn" data-action="toggle-bill">
                 <span>📄 Xem chi tiết hóa đơn ${formatVND(BILL_TOTAL)}</span>
                 <span>${isOpen ? "Thu gọn ▲" : "Mở xem ▼"}</span>
               </button>`
        }
        <div class="bill-drawer ${isOpen ? "" : "hidden"}">
          <div class="section-label" style="margin-bottom:4px;">
            <span>Chi tiết hóa đơn (4 món)</span>
            <span class="meta-sub">${escapeHTML(DATA.bill.participantsLabel)}</span>
          </div>
          ${rowsHtml}
          <div class="bill-note-box">
            <strong>Bối cảnh bữa ăn:</strong> ${escapeHTML(DATA.bill.contextSummary)}
          </div>
        </div>
      </div>
    `;
  }

  // --- MÀN HÌNH 1: COMMON CONTEXT ---
  function renderScreen1() {
    const opt = state.activeOption;
    const cur = activeState();

    let triggerSection = "";
    if (opt === "A") {
      triggerSection = `
        <div>
          <button type="button" class="btn btn-primary" data-action="go-screen-2">
            Tạo yêu cầu chia tiền
          </button>
          <div class="expectation-caption">
            Chọn người nhận và tự nhập số tiền muốn thu lại từ hóa đơn 640.000đ.
          </div>
        </div>
      `;
    } else if (opt === "B") {
      triggerSection = `
        <div>
          <button type="button" class="btn btn-primary" data-action="go-screen-2">
            Chia bill nhanh với Trợ lý
          </button>
          <div class="expectation-caption">
            AI tạo bản nháp từ ảnh hóa đơn hoặc 1 câu mô tả — bạn kiểm tra và sửa trước khi gửi.
          </div>
        </div>
      `;
    } else {
      triggerSection = `
        <div class="card agent-card">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:8px;">
            <span class="status-badge badge-green">✦ Đề xuất tự động</span>
            <span class="meta-sub">Trợ lý Ví 3CE</span>
          </div>
          <p style="margin:0 0 8px; font-size:13.5px;">
            Trợ lý nhận thấy giao dịch nhóm <strong>640.000đ</strong>. Đã chuẩn bị sẵn gói yêu cầu chia đều
            <strong>160.000đ</strong> cho 3 bạn (<strong>Minh, Huy, Trang</strong>) và lịch nhắc sau 24h.
          </p>
          <div class="alert-box alert-green" style="margin-bottom:10px;">
            Chưa gửi cho ai — yêu cầu chỉ được gửi khi bạn bấm duyệt.
          </div>
          <button type="button" class="btn btn-primary" data-action="go-screen-2">
            Xem &amp; Duyệt gói đề xuất
          </button>
          <button type="button" class="btn-link" data-action="c-manual-from-s1">
            Bỏ qua · Tự chia thủ công
          </button>
        </div>
      `;
    }

    return `
      <div class="card receipt-hero">
        <span class="status-badge badge-green">✓ Thanh toán thành công</span>
        <div class="amount-xl">-${formatVND(BILL_TOTAL)}</div>
        <div class="merchant-name">${escapeHTML(DATA.bill.merchant)}</div>
        <div class="meta-sub">${escapeHTML(DATA.bill.time)} · ${escapeHTML(DATA.bill.method)}</div>
        <div class="receipt-rows">
          <div class="receipt-row"><span>Người trả trước</span><strong>Bạn</strong></div>
          <div class="receipt-row"><span>Nhóm đi cùng</span><strong>Bạn, Minh, Lan, Huy (4 người)</strong></div>
          <div class="receipt-row"><span>Mã giao dịch</span><span>#3CE-1942-LNPC</span></div>
        </div>
      </div>

      ${renderBillAccordion(cur, true)}
      ${triggerSection}
    `;
  }

  // --- MÀN HÌNH 2: OPTION A (User-Led + In-line Copilot) ---
  function renderScreen2A() {
    const cur = state.options.A;
    const selectedContacts = cur.selectedIds.map(getContact);
    const friendsTotal = cur.selectedIds.reduce((sum, id) => sum + (Number(cur.amounts[id]) || 0), 0);
    const yourShare = BILL_TOTAL - friendsTotal;

    const chipsHtml = DATA.contacts
      .map((c) => {
        const isSel = cur.selectedIds.includes(c.id);
        return `
          <button type="button" class="chip ${isSel ? "selected" : ""}" data-action="a-toggle-contact" data-id="${c.id}">
            <span>${isSel ? "✓ " : "+ "}${escapeHTML(c.name)}</span>
          </button>
        `;
      })
      .join("");

    const rowsHtml =
      selectedContacts.length === 0
        ? `<div class="meta-sub" style="padding:8px 0;">Chưa chọn bạn bè nào. Hãy bấm tên từng người ở trên để thêm vào danh sách chia tiền.</div>`
        : selectedContacts
            .map((c) => {
              const val = Number(cur.amounts[c.id]) || 0;
              return `
                <div class="person-row">
                  <div class="person-row-top">
                    <div class="person-id">
                      <span class="avatar" style="background:${c.color}">${c.initials}</span>
                      <div>
                        <div class="person-name">${escapeHTML(c.name)}</div>
                        <div class="person-handle">${escapeHTML(c.handle)}</div>
                      </div>
                    </div>
                    <span class="formatted-vnd">${formatVND(val)}</span>
                  </div>
                  <div class="person-row-top">
                    <div class="amount-controls">
                      <button type="button" class="step-btn" data-action="a-step" data-id="${c.id}" data-delta="-5000">-5k</button>
                      <input type="number" min="0" step="1000" class="amount-input" data-action="a-amount" data-id="${c.id}" value="${val || ""}" placeholder="0" aria-label="Số tiền của ${escapeHTML(c.name)}" />
                      <button type="button" class="step-btn" data-action="a-step" data-id="${c.id}" data-delta="5000">+5k</button>
                    </div>
                    <button type="button" class="step-btn" data-action="a-toggle-contact" data-id="${c.id}" title="Bỏ người này">Xóa</button>
                  </div>
                </div>
              `;
            })
            .join("");

    let copilotHtml = "";
    if (cur.copilotFeedback) {
      const fb = cur.copilotFeedback;
      const cls = fb.status === "ok" ? "alert-green" : "alert-amber";
      const tplHtml = DATA.optionA.copilotTemplates
        .map(
          (t) => `
            <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-top:6px; background:#fff; padding:6px 8px; border-radius:8px; border:1px solid #e5e7eb;">
              <div style="font-size:12px;"><strong>${escapeHTML(t.label)}:</strong> "${escapeHTML(t.text)}"</div>
              <button type="button" class="btn btn-secondary btn-sm" data-action="a-apply-tpl" data-tpl="${t.id}">Áp dụng</button>
            </div>`
        )
        .join("");

      copilotHtml = `
        <div class="alert-box ${cls}">
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <strong>${escapeHTML(fb.title)}</strong>
            <button type="button" class="icon-close" data-action="a-dismiss-copilot" aria-label="Đóng gợi ý">✕</button>
          </div>
          <div style="margin-top:4px;">${escapeHTML(fb.message)}</div>
          <div style="margin-top:8px;">
            <strong style="font-size:12px;">Gợi ý lời nhắn lịch sự (tùy chọn):</strong>
            ${tplHtml}
          </div>
        </div>
      `;
    }

    return `
      <div class="expectation-banner">
        Bạn tự chọn người nhận và nhập số tiền. Trợ lý chỉ kiểm tra tổng tiền và gợi ý lời nhắn khi bạn bấm.
      </div>

      ${renderBillAccordion(cur, false)}

      <div class="card">
        <div class="section-label">
          <span>1. Chọn bạn bè cần thu tiền</span>
          <button type="button" class="btn btn-secondary btn-sm" data-action="a-split-even" ${
            cur.selectedIds.length === 0 ? "disabled" : ""
          }>Chia đều theo số người</button>
        </div>
        <div class="chip-group">${chipsHtml}</div>
      </div>

      <div class="card">
        <div class="section-label">
          <span>2. Nhập số tiền từng người</span>
          <span class="meta-sub">Đơn vị: VNĐ</span>
        </div>
        <div class="person-list">${rowsHtml}</div>

        <div class="allocation-box" style="margin-top:10px;">
          <div class="allocation-line">
            <span>Tổng thu từ ${cur.selectedIds.length} bạn</span>
            <strong>${formatVND(friendsTotal)}</strong>
          </div>
          <div class="allocation-line">
            <span>Phần của Bạn (còn lại)</span>
            <span class="${yourShare < 0 ? "text-red" : yourShare === 0 ? "text-amber" : "text-green"}">
              ${formatVND(yourShare)}
            </span>
          </div>
          <div class="allocation-line">
            <span>Mốc hóa đơn gốc</span>
            <strong>${formatVND(BILL_TOTAL)}</strong>
          </div>
        </div>

        <div style="margin-top:10px; display:flex; gap:8px;">
          <button type="button" class="btn btn-amber btn-sm" style="flex:1;" data-action="a-copilot">
            ✦ Kiểm tra &amp; Gợi ý lời nhắn
          </button>
          <button type="button" class="btn btn-secondary btn-sm" data-action="undo" ${
            cur.history.length === 0 ? "disabled" : ""
          }>
            ↶ Hoàn tác
          </button>
        </div>
        <div style="margin-top:8px;">${copilotHtml}</div>
      </div>

      <div class="card">
        <label class="section-label" for="noteInputA">3. Lời nhắn kèm yêu cầu</label>
        <textarea id="noteInputA" class="field-textarea" data-action="note-change" placeholder="Ví dụ: Tiền lẩu Phố Cổ tối nay nhé...">${escapeHTML(cur.note)}</textarea>

        <div class="switch-row" style="margin-top:10px;">
          <div>
            <div class="switch-title">Tự động nhắc sau 24 giờ</div>
            <div class="switch-sub">Nếu bạn bè chưa thanh toán</div>
          </div>
          <label class="switch">
            <input type="checkbox" data-action="toggle-remind" ${cur.autoRemind ? "checked" : ""} />
            <span class="slider"></span>
          </label>
        </div>
      </div>

      <button type="button" class="btn btn-primary" data-action="a-preview" ${
        cur.selectedIds.length === 0 ? "disabled" : ""
      }>
        Xem trước &amp; Gửi yêu cầu
      </button>
    `;
  }

  // --- MÀN HÌNH 2: OPTION B (Co-Creation Split Workspace) ---
  function computeOptionBShares(optState) {
    const shares = { ban: 0, minh: 0, lan: 0, huy: 0 };
    optState.items.forEach((it) => {
      const owners = it.owners && it.owners.length > 0 ? it.owners : [];
      if (owners.length === 0) return;
      const base = Math.floor(it.amount / owners.length);
      let rem = it.amount - base * owners.length;
      owners.forEach((pid) => {
        shares[pid] = (shares[pid] || 0) + base + (rem > 0 ? 1 : 0);
        if (rem > 0) rem -= 1;
      });
    });
    // Nếu user có sửa tay trực tiếp trên tổng từng người
    ["minh", "lan", "huy"].forEach((pid) => {
      if (optState.manualOverrides[pid] !== undefined) {
        shares[pid] = optState.manualOverrides[pid];
      }
    });
    const friendsSum = (shares.minh || 0) + (shares.lan || 0) + (shares.huy || 0);
    shares.ban = BILL_TOTAL - friendsSum;
    return shares;
  }

  function parseSentenceToItems(sentence) {
    const lower = sentence.toLowerCase();
    const all4 = ["ban", "minh", "lan", "huy"];
    const hasMinh = lower.includes("minh");
    const hasLan = lower.includes("lan");
    const hasHuy = lower.includes("huy");
    const lanNoBeer =
      lower.includes("lan không") ||
      lower.includes("lan ko") ||
      lower.includes("trừ lan") ||
      lower.includes("lan k uống bia");
    const lanTea = lower.includes("trà đào") && hasLan;

    const baseGroup = hasMinh && hasLan && hasHuy ? all4 : all4;

    return [
      {
        id: "item-1",
        lineTag: "Câu nhập #1",
        name: "Combo Lẩu Thái + đồ nhúng",
        amount: 480000,
        owners: [...baseGroup],
        confidence: hasMinh && hasLan && hasHuy ? "high" : "low",
        evidence:
          hasMinh && hasLan && hasHuy
            ? `Từ câu của bạn: nhận diện đủ nhóm 4 người`
            : `Chưa nêu đủ tên trong câu — tạm chia 4 người (Bạn, Minh, Lan, Huy)`,
        uncertaintyReason:
          hasMinh && hasLan && hasHuy
            ? ""
            : "Độ tin cậy thấp · Vui lòng kiểm tra lại thành viên chia chung",
      },
      {
        id: "item-2",
        lineTag: "Câu nhập #2",
        name: "Bia Sài Gòn ×3",
        amount: 60000,
        owners: lanNoBeer ? ["ban", "minh", "huy"] : [...all4],
        confidence: lanNoBeer ? "high" : "low",
        evidence: lanNoBeer
          ? `Trích từ câu: "Lan không uống bia" → chia 3 người (Bạn, Minh, Huy)`
          : `Câu chưa nêu rõ ai uống bia → tạm chia đều 4 người`,
        uncertaintyReason: lanNoBeer ? "" : "Độ tin cậy thấp · Bấm vào tên để bỏ người không uống bia",
      },
      {
        id: "item-3",
        lineTag: "Câu nhập #3",
        name: "Trà đào cam sả ×1",
        amount: 40000,
        owners: lanTea ? ["lan"] : ["huy"],
        confidence: lanTea ? "high" : "low",
        evidence: lanTea
          ? `Trích từ câu: Lan uống "trà đào" → gán riêng cho Lan`
          : `Câu chưa nêu rõ ai gọi Trà đào → tạm gán cho Huy`,
        uncertaintyReason: lanTea ? "" : "Độ tin cậy thấp · Chọn đúng người đã gọi Trà đào",
      },
      {
        id: "item-4",
        lineTag: "Câu nhập #4",
        name: "Khăn lạnh & nước lọc",
        amount: 60000,
        owners: [...baseGroup],
        confidence: "high",
        evidence: "Phần dùng chung mặc định theo hóa đơn 640.000đ",
        uncertaintyReason: "",
      },
    ];
  }

  function renderScreen2B() {
    const cur = state.options.B;

    const inputCard = `
      <div class="card">
        <div class="section-label">
          <span>${cur.mode === "workspace" ? "Nguồn AI đã phân tích" : "1. Nạp hóa đơn hoặc nhập 1 câu"}</span>
          ${
            cur.mode === "workspace"
              ? `<button type="button" class="btn btn-secondary btn-sm" data-action="b-reinput">Đổi nguồn nhập</button>`
              : ""
          }
        </div>
        ${
          cur.mode === "workspace"
            ? `<div class="meta-sub">${
                cur.inputSource === "receipt"
                  ? "📷 Đã quét từ: Ảnh hóa đơn Quán Lẩu Nướng Phố Cổ (mẫu)"
                  : `💬 Đã phân tích từ câu: "${escapeHTML(cur.sentenceInput)}"`
              }</div>`
            : `
              <button type="button" class="btn btn-primary" data-action="b-scan-receipt">
                📷 Quét ảnh hóa đơn Quán Lẩu (mẫu)
              </button>
              <div style="text-align:center; font-size:12px; color:var(--ink-muted); margin:8px 0;">— hoặc —</div>
              <textarea id="sentenceInputB" class="field-textarea" data-action="b-sentence-input" placeholder="Nhập 1 câu mô tả chia bill...">${escapeHTML(cur.sentenceInput)}</textarea>
              <button type="button" class="inline-sample" data-action="b-fill-sample">
                Dùng câu mẫu: "${escapeHTML(DATA.optionB.sampleSentence)}"
              </button>
              <button type="button" class="btn btn-secondary" style="margin-top:8px;" data-action="b-run-sentence">
                Phân tích câu mô tả
              </button>
            `
        }
      </div>
    `;

    if (cur.mode === "analyzing") {
      return `
        <div class="expectation-banner">
          AI đọc ảnh hóa đơn hoặc câu mô tả của bạn để dựng bảng nháp. Kiểm tra các mục đánh dấu vàng và sửa trực tiếp trước khi gửi.
        </div>
        ${renderBillAccordion(cur, false)}
        <div class="card" style="text-align:center; padding:26px 16px;">
          <div style="font-weight:700; font-size:15px;">⏳ Đang tách món và đối chiếu số tiền...</div>
          <div class="meta-sub" style="margin-top:6px;">Bạn có thể bấm Dừng bất kỳ lúc nào nếu muốn tự nhập.</div>
          <button type="button" class="btn btn-danger-outline" style="margin-top:14px;" data-action="b-stop-analyze">
            ■ Dừng phân tích (Stop)
          </button>
        </div>
      `;
    }

    if (cur.mode === "manual") {
      return renderManualFallbackView("B", cur);
    }

    if (cur.mode === "input") {
      return `
        <div class="expectation-banner">
          AI đọc ảnh hóa đơn hoặc câu mô tả của bạn để dựng bảng nháp. Kiểm tra các mục đánh dấu vàng và sửa trực tiếp trước khi gửi.
        </div>
        ${renderBillAccordion(cur, false)}
        ${inputCard}
        <button type="button" class="btn-link" data-action="b-to-manual">
          Chuyển sang tự chia thủ công
        </button>
      `;
    }

    // Workspace mode
    const shares = computeOptionBShares(cur);
    const uncertainCount = cur.items.filter((it) => it.confidence === "low").length;

    const itemsHtml = cur.items
      .map((it) => {
        const isLow = it.confidence === "low";
        const chips = DATA.allSplitParticipants
          .map((p) => {
            const active = it.owners.includes(p.id);
            return `
              <button type="button" class="chip chip-mini ${active ? "selected" : ""}" data-action="b-toggle-owner" data-item="${it.id}" data-person="${p.id}">
                ${active ? "✓ " : ""}${escapeHTML(p.name)}
              </button>
            `;
          })
          .join("");

        return `
          <div class="workspace-item ${isLow ? "is-uncertain" : ""}">
            <div class="workspace-item-head">
              <div>
                <span class="line-tag">${escapeHTML(it.lineTag)}</span>
                <div style="font-weight:700; font-size:14px; margin-top:4px;">${escapeHTML(it.name)}</div>
              </div>
              <strong>${formatVND(it.amount)}</strong>
            </div>
            <div class="evidence-line">Căn cứ: ${escapeHTML(it.evidence)}</div>
            ${
              isLow
                ? `<div class="alert-box alert-amber" style="padding:7px 9px; font-size:12px;">⚠ ${escapeHTML(it.uncertaintyReason)}</div>`
                : `<div class="meta-sub" style="color:var(--green-dark);">✓ Độ tin cậy cao</div>`
            }
            <div>
              <div class="meta-sub" style="margin-bottom:5px;">Bấm chọn/bỏ người dùng món này:</div>
              <div class="chip-group">${chips}</div>
            </div>
          </div>
        `;
      })
      .join("");

    const summaryRows = ["minh", "lan", "huy"]
      .map((pid) => {
        const c = getContact(pid);
        const amt = shares[pid] || 0;
        return `
          <div class="person-row">
            <div class="person-row-top">
              <div class="person-id">
                <span class="avatar" style="background:${c.color}">${c.initials}</span>
                <div>
                  <div class="person-name">${escapeHTML(c.name)}</div>
                  <div class="person-handle">${escapeHTML(c.handle)}</div>
                </div>
              </div>
              <div class="amount-controls">
                <input type="number" min="0" step="1000" class="amount-input" data-action="b-override-amount" data-id="${pid}" value="${amt}" aria-label="Sửa tiền của ${escapeHTML(c.name)}" />
              </div>
            </div>
          </div>
        `;
      })
      .join("");

    return `
      <div class="expectation-banner">
        AI đọc ảnh hóa đơn hoặc câu mô tả của bạn để dựng bảng nháp. Kiểm tra các mục đánh dấu vàng và sửa trực tiếp trước khi gửi.
      </div>

      ${renderBillAccordion(cur, false)}
      ${inputCard}

      <div class="card">
        <div class="section-label">
          <span>2. Chi tiết món AI bóc tách</span>
          ${
            uncertainCount > 0
              ? `<span class="status-badge badge-amber">⚠ ${uncertainCount} mục cần soát</span>`
              : `<span class="status-badge badge-green">✓ Đã rà soát xong</span>`
          }
        </div>
        <div style="display:flex; flex-direction:column; gap:10px;">
          ${itemsHtml}
        </div>
      </div>

      <div class="card">
        <div class="section-label">
          <span>3. Bảng tổng hợp (có thể sửa tay)</span>
          <button type="button" class="btn btn-secondary btn-sm" data-action="undo" ${
            cur.history.length === 0 ? "disabled" : ""
          }>↶ Hoàn tác</button>
        </div>
        <div class="person-list">${summaryRows}</div>
        <div class="allocation-box" style="margin-top:10px;">
          <div class="allocation-line">
            <span>Tổng thu từ 3 bạn</span>
            <strong>${formatVND((shares.minh || 0) + (shares.lan || 0) + (shares.huy || 0))}</strong>
          </div>
          <div class="allocation-line">
            <span>Phần của Bạn (còn lại)</span>
            <span class="${shares.ban < 0 ? "text-red" : "text-green"}">${formatVND(shares.ban)}</span>
          </div>
        </div>
      </div>

      <div class="card">
        <label class="section-label" for="noteInputB">4. Lời nhắn &amp; nhắc nhở</label>
        <textarea id="noteInputB" class="field-textarea" data-action="note-change">${escapeHTML(cur.note)}</textarea>
        <div class="switch-row" style="margin-top:10px;">
          <div>
            <div class="switch-title">Tự động nhắc sau 24 giờ</div>
            <div class="switch-sub">Mặc định tắt — bật nếu muốn tự nhắc</div>
          </div>
          <label class="switch">
            <input type="checkbox" data-action="toggle-remind" ${cur.autoRemind ? "checked" : ""} />
            <span class="slider"></span>
          </label>
        </div>
      </div>

      <button type="button" class="btn btn-primary" data-action="b-preview">
        Xem trước &amp; Gửi yêu cầu
      </button>
      <button type="button" class="btn-link" data-action="b-to-manual">
        Chuyển sang tự chia thủ công (giữ 640.000đ)
      </button>
    `;
  }

  // --- MÀN HÌNH 2: OPTION C (Autonomous Agent + Review) ---
  function renderScreen2C() {
    const cur = state.options.C;
    if (cur.manualFallback) {
      return renderManualFallbackView("C", cur);
    }

    const friendsTotal = cur.recipients.reduce((s, r) => s + (Number(r.amount) || 0), 0);
    const yourShare = BILL_TOTAL - friendsTotal;
    const availableToAdd = DATA.contacts.filter((c) => !cur.recipients.some((r) => r.id === c.id));

    const recipientsHtml = cur.recipients
      .map((r, idx) => {
        const c = getContact(r.id);
        const selectOptions = DATA.contacts
          .filter((optC) => optC.id === r.id || !cur.recipients.some((other) => other.id === optC.id))
          .map(
            (optC) =>
              `<option value="${optC.id}" ${optC.id === r.id ? "selected" : ""}>${escapeHTML(optC.name)} (${escapeHTML(optC.handle)})</option>`
          )
          .join("");

        return `
          <div class="person-row">
            <div class="person-row-top">
              <div class="person-id" style="flex:1;">
                <span class="avatar" style="background:${c.color}">${c.initials}</span>
                <select class="field-select" style="padding:6px 8px; font-weight:700;" data-action="c-swap-person" data-idx="${idx}" aria-label="Đổi người nhận">
                  ${selectOptions}
                </select>
              </div>
              <button type="button" class="step-btn" data-action="c-remove" data-idx="${idx}" title="Xóa người này">Xóa</button>
            </div>
            <div class="person-row-top">
              <div class="amount-controls">
                <button type="button" class="step-btn" data-action="c-step" data-idx="${idx}" data-delta="-5000">-5k</button>
                <input type="number" min="0" step="1000" class="amount-input" data-action="c-amount" data-idx="${idx}" value="${r.amount || ""}" aria-label="Số tiền của ${escapeHTML(c.name)}" />
                <button type="button" class="step-btn" data-action="c-step" data-idx="${idx}" data-delta="5000">+5k</button>
              </div>
              <span class="formatted-vnd">${formatVND(r.amount)}</span>
            </div>
          </div>
        `;
      })
      .join("");

    const addChips =
      availableToAdd.length > 0
        ? `<div style="margin-top:8px;">
             <span class="meta-sub">Thêm bạn khác: </span>
             <div class="chip-group" style="margin-top:4px;">
               ${availableToAdd
                 .map(
                   (c) =>
                     `<button type="button" class="chip chip-mini" data-action="c-add-person" data-id="${c.id}">+ ${escapeHTML(c.name)}</button>`
                 )
                 .join("")}
             </div>
           </div>`
        : "";

    const evidenceReasonsHtml = DATA.optionC.evidenceReasons
      .map((line) => `<li>${escapeHTML(line)}</li>`)
      .join("");

    return `
      <div class="expectation-banner">
        Trợ lý đã tự dựng sẵn gói chia tiền từ giao dịch 640.000đ. Yêu cầu <strong>CHƯA được gửi</strong> và <strong>KHÔNG tự trừ tiền</strong> cho tới khi bạn duyệt.
      </div>

      ${renderBillAccordion(cur, false)}

      <div class="card">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:8px;">
          <span class="status-badge badge-amber">⚠ Ước lượng chia đều · Độ tin cậy: Trung bình</span>
        </div>
        <div class="meta-sub" style="margin-bottom:8px;">
          Chưa có chi tiết món ăn từ mã QR nên AI tạm chia đều 160.000đ và tự chọn nhóm theo lịch sử.
        </div>
        <button type="button" class="bill-toggle-btn" data-action="c-toggle-evidence">
          <span>🔍 Vì sao AI đề xuất gói này?</span>
          <span>${cur.evidenceExpanded ? "Thu gọn ▲" : "Xem nguồn ▼"}</span>
        </button>
        <div class="details-box ${cur.evidenceExpanded ? "" : "hidden"}" style="margin-top:8px;">
          <strong>Căn cứ suy luận của Trợ lý:</strong>
          <ul class="details-list">${evidenceReasonsHtml}</ul>
          <div class="switch-row" style="margin-top:10px; padding:8px 10px;">
            <div>
              <div class="switch-title" style="font-size:12.5px;">Tắt gợi ý từ lịch sử giao dịch</div>
              <div class="switch-sub">Dữ liệu chỉ dùng tạo nháp phiên này</div>
            </div>
            <label class="switch">
              <input type="checkbox" data-action="c-toggle-privacy" ${cur.historyOptOut ? "checked" : ""} />
              <span class="slider"></span>
            </label>
          </div>
          ${
            cur.historyOptOut
              ? `<div class="alert-box alert-green" style="margin-top:8px;">Đã tắt dùng lịch sử giao dịch cho các đề xuất tiếp theo.</div>`
              : ""
          }
        </div>
      </div>

      <div class="card">
        <div class="section-label">
          <span>Gói yêu cầu AI chuẩn bị sẵn</span>
          <button type="button" class="btn btn-secondary btn-sm" data-action="undo" ${
            cur.history.length === 0 ? "disabled" : ""
          }>↶ Hoàn tác</button>
        </div>
        <div class="person-list">${recipientsHtml}</div>
        ${addChips}
        <div class="allocation-box" style="margin-top:10px;">
          <div class="allocation-line">
            <span>Tổng thu từ ${cur.recipients.length} bạn</span>
            <strong>${formatVND(friendsTotal)}</strong>
          </div>
          <div class="allocation-line">
            <span>Phần của Bạn (còn lại)</span>
            <span class="${yourShare < 0 ? "text-red" : "text-green"}">${formatVND(yourShare)}</span>
          </div>
        </div>
      </div>

      <div class="card">
        <label class="section-label" for="noteInputC">Lời nhắn &amp; Lịch nhắc AI cài sẵn</label>
        <textarea id="noteInputC" class="field-textarea" data-action="note-change">${escapeHTML(cur.note)}</textarea>

        <div class="switch-row" style="margin-top:10px;">
          <div>
            <div class="switch-title">Tự động gửi lời nhắc nếu chưa trả</div>
            <div class="switch-sub">Đang bật sẵn bởi Trợ lý — có thể tắt hoặc đổi</div>
          </div>
          <label class="switch">
            <input type="checkbox" data-action="toggle-remind" ${cur.autoRemind ? "checked" : ""} />
            <span class="slider"></span>
          </label>
        </div>

        ${
          cur.autoRemind
            ? `<div style="margin-top:8px; display:flex; align-items:center; justify-content:space-between; gap:8px;">
                 <span class="meta-sub">Tần suất nhắc:</span>
                 <select class="field-select" style="width:auto; padding:5px 8px;" data-action="c-remind-hours">
                   <option value="24" ${cur.reminderHours === "24" ? "selected" : ""}>Sau 24 giờ</option>
                   <option value="48" ${cur.reminderHours === "48" ? "selected" : ""}>Sau 48 giờ</option>
                 </select>
               </div>
               <div class="meta-sub" style="margin-top:6px; background:var(--surface-muted); padding:7px 9px; border-radius:8px;">
                 Nội dung nhắc dự kiến: <em>"Nhắc nhẹ khoản chia bill Quán Lẩu Phố Cổ (${formatVND(BILL_TOTAL)}) hôm qua nhé!"</em>
               </div>`
            : ""
        }
      </div>

      <button type="button" class="btn btn-primary" data-action="c-preview" ${
        cur.recipients.length === 0 ? "disabled" : ""
      }>
        Duyệt &amp; Gửi ${cur.recipients.length} yêu cầu
      </button>
      <button type="button" class="btn-link" data-action="c-to-manual">
        Bỏ đề xuất · Tự chia thủ công (giữ 640.000đ)
      </button>
    `;
  }

  // --- Màn hình tự chia thủ công dự phòng (Graceful Fallback cho B & C) ---
  function renderManualFallbackView(opt, cur) {
    const selectedContacts = cur.manualSelectedIds.map(getContact);
    const friendsTotal = cur.manualSelectedIds.reduce((s, id) => s + (Number(cur.manualAmounts[id]) || 0), 0);
    const yourShare = BILL_TOTAL - friendsTotal;

    const chips = DATA.contacts
      .map((c) => {
        const isSel = cur.manualSelectedIds.includes(c.id);
        return `<button type="button" class="chip ${isSel ? "selected" : ""}" data-action="fb-toggle-contact" data-id="${c.id}">${isSel ? "✓ " : "+ "}${escapeHTML(c.name)}</button>`;
      })
      .join("");

    const rows =
      selectedContacts.length === 0
        ? `<div class="meta-sub">Chọn bạn bè ở trên để nhập số tiền thủ công.</div>`
        : selectedContacts
            .map((c) => {
              const val = Number(cur.manualAmounts[c.id]) || 0;
              return `
                <div class="person-row">
                  <div class="person-row-top">
                    <div class="person-id">
                      <span class="avatar" style="background:${c.color}">${c.initials}</span>
                      <div class="person-name">${escapeHTML(c.name)}</div>
                    </div>
                    <span class="formatted-vnd">${formatVND(val)}</span>
                  </div>
                  <div class="person-row-top">
                    <div class="amount-controls">
                      <button type="button" class="step-btn" data-action="fb-step" data-id="${c.id}" data-delta="-5000">-5k</button>
                      <input type="number" min="0" step="1000" class="amount-input" data-action="fb-amount" data-id="${c.id}" value="${val || ""}" />
                      <button type="button" class="step-btn" data-action="fb-step" data-id="${c.id}" data-delta="5000">+5k</button>
                    </div>
                    <button type="button" class="step-btn" data-action="fb-toggle-contact" data-id="${c.id}">Xóa</button>
                  </div>
                </div>
              `;
            })
            .join("");

    return `
      <div class="expectation-banner">
        Đã chuyển về chế độ <strong>Tự chia thủ công</strong> (giữ nguyên hóa đơn 640.000đ). Không có dữ liệu bị mất.
      </div>
      ${renderBillAccordion(cur, false)}
      <div class="card">
        <div class="section-label">
          <span>Chọn bạn bè &amp; nhập số tiền</span>
          <button type="button" class="btn btn-secondary btn-sm" data-action="fb-exit">Quay lại chế độ AI</button>
        </div>
        <div class="chip-group" style="margin-bottom:10px;">${chips}</div>
        <div class="person-list">${rows}</div>
        <div class="allocation-box" style="margin-top:10px;">
          <div class="allocation-line"><span>Tổng thu từ bạn bè</span><strong>${formatVND(friendsTotal)}</strong></div>
          <div class="allocation-line"><span>Phần của Bạn</span><span class="${yourShare < 0 ? "text-red" : "text-green"}">${formatVND(yourShare)}</span></div>
        </div>
      </div>
      <div class="card">
        <label class="section-label">Lời nhắn</label>
        <textarea class="field-textarea" data-action="note-change">${escapeHTML(cur.note)}</textarea>
      </div>
      <button type="button" class="btn btn-primary" data-action="fb-preview" ${
        cur.manualSelectedIds.length === 0 ? "disabled" : ""
      }>Xem trước &amp; Gửi yêu cầu</button>
    `;
  }

  // --- MÀN HÌNH 3: RESULT & USER DECISION (Dùng chung cho A / B / C) ---
  function renderScreen3() {
    const cur = activeState();
    const activeReqs = cur.sentRequests.filter((r) => !r.revoked);
    const totalToCollect = activeReqs.reduce((s, r) => s + r.amount, 0);
    const yourShare = BILL_TOTAL - totalToCollect;

    const currentIdx = state.orderList.indexOf(state.activeOption);
    const nextOpt = state.orderList[(currentIdx + 1) % state.orderList.length];

    const cardsHtml =
      cur.sentRequests.length === 0
        ? `<div class="card"><div class="meta-sub">Chưa có yêu cầu nào.</div></div>`
        : cur.sentRequests
            .map((r, idx) => {
              const c = getContact(r.id);
              return `
                <div class="card card-tight" style="opacity:${r.revoked ? "0.65" : "1"};">
                  <div class="person-row-top">
                    <div class="person-id">
                      <span class="avatar" style="background:${c.color}">${c.initials}</span>
                      <div>
                        <div class="person-name">${escapeHTML(c.name)}</div>
                        <div class="person-handle">${escapeHTML(c.handle)}</div>
                      </div>
                    </div>
                    <div style="text-align:right;">
                      <strong style="font-size:15px;">${formatVND(r.amount)}</strong>
                      <div>
                        ${
                          r.revoked
                            ? `<span class="status-badge badge-red">Đã thu hồi</span>`
                            : `<span class="status-badge badge-amber">Chờ thanh toán</span>`
                        }
                      </div>
                    </div>
                  </div>
                  ${
                    !r.revoked
                      ? `<div style="margin-top:8px; padding-top:8px; border-top:1px solid #f3f4f6; display:flex; align-items:center; justify-content:space-between; gap:8px; font-size:12px;">
                           <label style="display:inline-flex; align-items:center; gap:6px; cursor:pointer;">
                             <input type="checkbox" data-action="s3-toggle-remind" data-idx="${idx}" ${r.autoRemind ? "checked" : ""} />
                             <span>Nhắc tự động (${r.reminderHours || 24}h)</span>
                           </label>
                           <button type="button" class="btn btn-danger-outline btn-sm" data-action="s3-revoke-one" data-idx="${idx}">Thu hồi</button>
                         </div>`
                      : ""
                  }
                </div>
              `;
            })
            .join("");

    return `
      <div class="card receipt-hero" style="padding:16px;">
        <span class="status-badge badge-green">✓ Đã gửi ${activeReqs.length} yêu cầu thanh toán</span>
        <div class="amount-xl" style="font-size:28px;">${formatVND(totalToCollect)}</div>
        <div class="meta-sub">Tổng cần thu · Phần của Bạn: <strong>${formatVND(yourShare)}</strong></div>
        ${cur.note ? `<div class="meta-sub" style="margin-top:6px;">Lời nhắn: "${escapeHTML(cur.note)}"</div>` : ""}
      </div>

      <div class="alert-box alert-amber" style="display:flex; align-items:center; justify-content:space-between; gap:8px;">
        <div>
          <strong>Phát hiện nhầm lẫn?</strong>
          <div>Có thể thu hồi yêu cầu và chỉnh sửa lại ngay.</div>
        </div>
        <button type="button" class="btn btn-secondary btn-sm" data-action="s3-revoke-all">
          Thu hồi &amp; Sửa lại
        </button>
      </div>

      <div style="display:flex; flex-direction:column; gap:10px;">
        ${cardsHtml}
      </div>

      <div class="btn-row" style="margin-top:4px;">
        <button type="button" class="btn btn-secondary" data-action="reset-current">
          ↺ Làm lại Option ${state.activeOption}
        </button>
        <button type="button" class="btn btn-primary" data-action="next-option" data-next="${nextOpt}">
          Sang Option ${nextOpt} →
        </button>
      </div>
    `;
  }

  // --- Preview Modal ---
  function openPreviewModal(recipients, note, autoRemind, reminderHours, warningMsg, onConfirm) {
    const sum = recipients.reduce((s, r) => s + r.amount, 0);
    const yourShare = BILL_TOTAL - sum;
    const rows = recipients
      .map((r) => {
        const c = getContact(r.id);
        return `
          <div class="receipt-row" style="padding:6px 0; border-bottom:1px solid #f3f4f6;">
            <span><strong>${escapeHTML(c.name)}</strong> (${escapeHTML(c.handle)})</span>
            <strong>${formatVND(r.amount)}</strong>
          </div>
        `;
      })
      .join("");

    previewBody.innerHTML = `
      ${warningMsg ? `<div class="alert-box alert-amber">⚠ ${escapeHTML(warningMsg)}</div>` : ""}
      <div class="card card-tight" style="background:var(--surface-muted); box-shadow:none;">
        ${rows}
        <div class="receipt-row" style="padding-top:8px;">
          <span>Tổng thu từ bạn bè</span>
          <strong class="text-green">${formatVND(sum)}</strong>
        </div>
        <div class="receipt-row">
          <span>Phần của Bạn</span>
          <strong>${formatVND(yourShare)}</strong>
        </div>
      </div>
      <div><strong>Lời nhắn:</strong> ${note ? `"${escapeHTML(note)}"` : "<em>(Không có lời nhắn)</em>"}</div>
      <div><strong>Nhắc tự động:</strong> ${autoRemind ? `Bật (sau ${reminderHours || 24} giờ nếu chưa trả)` : "Tắt"}</div>
    `;
    pendingPreviewConfirm = onConfirm;
    previewModal.classList.remove("hidden");
  }

  function closePreviewModal() {
    previewModal.classList.add("hidden");
    pendingPreviewConfirm = null;
  }

  // --- Render chính ---
  function render() {
    updateToolbarAndHeader();
    const cur = activeState();
    let html = "";
    if (cur.screen === 1) {
      html = renderScreen1();
    } else if (cur.screen === 2) {
      if (state.activeOption === "A") html = renderScreen2A();
      else if (state.activeOption === "B") html = renderScreen2B();
      else html = renderScreen2C();
    } else {
      html = renderScreen3();
    }
    appRoot.innerHTML = html;
  }

  // --- Xử lý sự kiện tập trung (Event Delegation) ---
  appRoot.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-action]");
    if (!btn) return;
    const action = btn.getAttribute("data-action");
    const opt = state.activeOption;
    const cur = activeState();

    if (action === "toggle-bill") {
      cur.billExpanded = !cur.billExpanded;
      render();
      return;
    }

    if (action === "go-screen-2") {
      cur.screen = 2;
      render();
      return;
    }

    if (action === "undo") {
      applyUndo(cur);
      return;
    }

    // --- Option A actions ---
    if (action === "a-toggle-contact") {
      const id = btn.getAttribute("data-id");
      pushUndo(cur);
      if (cur.selectedIds.includes(id)) {
        cur.selectedIds = cur.selectedIds.filter((x) => x !== id);
        delete cur.amounts[id];
      } else {
        cur.selectedIds.push(id);
        if (cur.amounts[id] === undefined) cur.amounts[id] = 0;
      }
      cur.copilotFeedback = null;
      render();
      return;
    }

    if (action === "a-split-even") {
      if (cur.selectedIds.length === 0) return;
      pushUndo(cur);
      const count = cur.selectedIds.length + 1; // tính cả Bạn
      const share = Math.round(BILL_TOTAL / count / 1000) * 1000;
      cur.selectedIds.forEach((id) => {
        cur.amounts[id] = share;
      });
      cur.copilotFeedback = null;
      render();
      return;
    }

    if (action === "a-step") {
      const id = btn.getAttribute("data-id");
      const delta = Number(btn.getAttribute("data-delta"));
      pushUndo(cur);
      cur.amounts[id] = Math.max(0, (Number(cur.amounts[id]) || 0) + delta);
      cur.copilotFeedback = null;
      render();
      return;
    }

    if (action === "a-copilot") {
      const friendsTotal = cur.selectedIds.reduce((s, id) => s + (Number(cur.amounts[id]) || 0), 0);
      const yourShare = BILL_TOTAL - friendsTotal;
      const zeroCount = cur.selectedIds.filter((id) => !(Number(cur.amounts[id]) > 0)).length;

      if (cur.selectedIds.length === 0) {
        cur.copilotFeedback = {
          status: "warn",
          title: "Chưa có người nhận",
          message: "Bạn chưa chọn người nào để thu tiền từ hóa đơn 640.000đ.",
        };
      } else if (yourShare < 0) {
        cur.copilotFeedback = {
          status: "warn",
          title: "Vượt quá tổng hóa đơn",
          message: `Tổng thu từ bạn bè đang dư ${formatVND(Math.abs(yourShare))} so với hóa đơn 640.000đ.`,
        };
      } else if (yourShare === 0) {
        cur.copilotFeedback = {
          status: "warn",
          title: "Lưu ý phần của Bạn đang là 0đ",
          message: "Tổng bạn bè đang bằng cả hóa đơn 640.000đ. Hãy kiểm tra lại nếu Bạn cũng ăn chung.",
        };
      } else if (zeroCount > 0) {
        cur.copilotFeedback = {
          status: "warn",
          title: "Có người chưa nhập số tiền",
          message: `Còn ${zeroCount} người trong danh sách đang để 0đ.`,
        };
      } else {
        cur.copilotFeedback = {
          status: "ok",
          title: "Tổng tiền hợp lệ so với mốc 640.000đ",
          message: `Thu từ ${cur.selectedIds.length} bạn ${formatVND(friendsTotal)} + phần của Bạn ${formatVND(yourShare)} = 640.000đ. (Hãy đối chiếu lại các món uống riêng trên hóa đơn nếu có.)`,
        };
      }
      render();
      return;
    }

    if (action === "a-apply-tpl") {
      const tplId = btn.getAttribute("data-tpl");
      const found = DATA.optionA.copilotTemplates.find((t) => t.id === tplId);
      if (found) {
        pushUndo(cur);
        cur.note = found.text;
        render();
      }
      return;
    }

    if (action === "a-dismiss-copilot") {
      cur.copilotFeedback = null;
      render();
      return;
    }

    if (action === "a-preview") {
      const recs = cur.selectedIds.map((id) => ({ id, amount: Number(cur.amounts[id]) || 0 }));
      const sum = recs.reduce((s, r) => s + r.amount, 0);
      const warn = sum > BILL_TOTAL ? `Tổng thu đang vượt hóa đơn ${formatVND(sum - BILL_TOTAL)}.` : "";
      openPreviewModal(recs, cur.note, cur.autoRemind, 24, warn, () => {
        cur.sentRequests = recs.map((r) => ({ ...r, autoRemind: cur.autoRemind, reminderHours: 24, revoked: false }));
        cur.screen = 3;
        closePreviewModal();
        render();
      });
      return;
    }

    // --- Option B actions ---
    if (action === "b-scan-receipt") {
      pushUndo(cur);
      cur.inputSource = "receipt";
      cur.mode = "analyzing";
      render();
      clearTimeout(state.analyzeTimer);
      state.analyzeTimer = setTimeout(() => {
        if (state.options.B.mode === "analyzing") {
          state.options.B.items = JSON.parse(JSON.stringify(DATA.optionB.cannedReceiptItems));
          state.options.B.manualOverrides = {};
          state.options.B.mode = "workspace";
          render();
        }
      }, 650);
      return;
    }

    if (action === "b-fill-sample") {
      cur.sentenceInput = DATA.optionB.sampleSentence;
      render();
      return;
    }

    if (action === "b-run-sentence") {
      const text = (cur.sentenceInput || "").trim();
      if (!text) return;
      pushUndo(cur);
      cur.inputSource = "sentence";
      cur.mode = "analyzing";
      render();
      clearTimeout(state.analyzeTimer);
      state.analyzeTimer = setTimeout(() => {
        if (state.options.B.mode === "analyzing") {
          state.options.B.items = parseSentenceToItems(text);
          state.options.B.manualOverrides = {};
          state.options.B.mode = "workspace";
          render();
        }
      }, 650);
      return;
    }

    if (action === "b-stop-analyze") {
      clearTimeout(state.analyzeTimer);
      cur.mode = "input";
      render();
      return;
    }

    if (action === "b-reinput") {
      pushUndo(cur);
      cur.mode = "input";
      render();
      return;
    }

    if (action === "b-toggle-owner") {
      const itemId = btn.getAttribute("data-item");
      const pid = btn.getAttribute("data-person");
      const item = cur.items.find((it) => it.id === itemId);
      if (!item) return;
      pushUndo(cur);
      if (item.owners.includes(pid)) {
        if (item.owners.length > 1) {
          item.owners = item.owners.filter((x) => x !== pid);
        }
      } else {
        item.owners.push(pid);
      }
      // Khi user trực tiếp xác nhận/chỉnh món có cờ vàng -> chuyển sang đã rà soát
      item.confidence = "high";
      item.evidence = "Bạn đã xác nhận trực tiếp người dùng món này";
      item.uncertaintyReason = "";
      cur.manualOverrides = {};
      render();
      return;
    }

    if (action === "b-preview") {
      const shares = computeOptionBShares(cur);
      const recs = ["minh", "lan", "huy"].map((id) => ({ id, amount: shares[id] || 0 }));
      const uncertainCount = cur.items.filter((it) => it.confidence === "low").length;
      const warn =
        uncertainCount > 0
          ? `Còn ${uncertainCount} mục AI chưa chắc chắn (đánh dấu vàng) — bạn có muốn kiểm tra lại trước khi gửi?`
          : "";
      openPreviewModal(recs, cur.note, cur.autoRemind, 24, warn, () => {
        cur.sentRequests = recs.map((r) => ({ ...r, autoRemind: cur.autoRemind, reminderHours: 24, revoked: false }));
        cur.screen = 3;
        closePreviewModal();
        render();
      });
      return;
    }

    if (action === "b-to-manual") {
      pushUndo(cur);
      cur.mode = "manual";
      render();
      return;
    }

    // --- Option C actions ---
    if (action === "c-manual-from-s1") {
      cur.screen = 2;
      cur.manualFallback = true;
      render();
      return;
    }

    if (action === "c-toggle-evidence") {
      cur.evidenceExpanded = !cur.evidenceExpanded;
      render();
      return;
    }

    if (action === "c-step") {
      const idx = Number(btn.getAttribute("data-idx"));
      const delta = Number(btn.getAttribute("data-delta"));
      pushUndo(cur);
      cur.recipients[idx].amount = Math.max(0, (Number(cur.recipients[idx].amount) || 0) + delta);
      render();
      return;
    }

    if (action === "c-remove") {
      const idx = Number(btn.getAttribute("data-idx"));
      pushUndo(cur);
      cur.recipients.splice(idx, 1);
      render();
      return;
    }

    if (action === "c-add-person") {
      const id = btn.getAttribute("data-id");
      pushUndo(cur);
      cur.recipients.push({ id, amount: 0 });
      render();
      return;
    }

    if (action === "c-to-manual") {
      pushUndo(cur);
      cur.manualFallback = true;
      render();
      return;
    }

    if (action === "c-preview") {
      const recs = cur.recipients.map((r) => ({ id: r.id, amount: Number(r.amount) || 0 }));
      const sum = recs.reduce((s, r) => s + r.amount, 0);
      const warn = sum > BILL_TOTAL ? `Tổng thu đang vượt hóa đơn ${formatVND(sum - BILL_TOTAL)}.` : "";
      openPreviewModal(recs, cur.note, cur.autoRemind, cur.reminderHours, warn, () => {
        cur.sentRequests = recs.map((r) => ({
          ...r,
          autoRemind: cur.autoRemind,
          reminderHours: Number(cur.reminderHours) || 24,
          revoked: false,
        }));
        cur.screen = 3;
        closePreviewModal();
        render();
      });
      return;
    }

    // --- Manual Fallback (shared by B & C) ---
    if (action === "fb-exit") {
      if (opt === "B") cur.mode = cur.items.length ? "workspace" : "input";
      if (opt === "C") cur.manualFallback = false;
      render();
      return;
    }

    if (action === "fb-toggle-contact") {
      const id = btn.getAttribute("data-id");
      if (cur.manualSelectedIds.includes(id)) {
        cur.manualSelectedIds = cur.manualSelectedIds.filter((x) => x !== id);
        delete cur.manualAmounts[id];
      } else {
        cur.manualSelectedIds.push(id);
        if (cur.manualAmounts[id] === undefined) cur.manualAmounts[id] = 0;
      }
      render();
      return;
    }

    if (action === "fb-step") {
      const id = btn.getAttribute("data-id");
      const delta = Number(btn.getAttribute("data-delta"));
      cur.manualAmounts[id] = Math.max(0, (Number(cur.manualAmounts[id]) || 0) + delta);
      render();
      return;
    }

    if (action === "fb-preview") {
      const recs = cur.manualSelectedIds.map((id) => ({ id, amount: Number(cur.manualAmounts[id]) || 0 }));
      openPreviewModal(recs, cur.note, cur.autoRemind, 24, "", () => {
        cur.sentRequests = recs.map((r) => ({ ...r, autoRemind: cur.autoRemind, reminderHours: 24, revoked: false }));
        cur.screen = 3;
        closePreviewModal();
        render();
      });
      return;
    }

    // --- Screen 3 actions ---
    if (action === "s3-revoke-one") {
      const idx = Number(btn.getAttribute("data-idx"));
      cur.sentRequests[idx].revoked = true;
      render();
      return;
    }

    if (action === "s3-revoke-all") {
      cur.screen = 2;
      render();
      return;
    }

    if (action === "reset-current") {
      state.options[opt] = createInitialOptionState(opt);
      render();
      return;
    }

    if (action === "next-option") {
      const next = btn.getAttribute("data-next");
      state.activeOption = next;
      render();
    }
  });

  // Sự kiện input / change
  appRoot.addEventListener("input", (e) => {
    const el = e.target;
    const action = el.getAttribute("data-action");
    if (!action) return;
    const cur = activeState();

    if (action === "a-amount") {
      const id = el.getAttribute("data-id");
      cur.amounts[id] = Math.max(0, Number(el.value) || 0);
      cur.copilotFeedback = null;
      const badge = el.closest(".person-row")?.querySelector(".formatted-vnd");
      if (badge) badge.textContent = formatVND(cur.amounts[id]);
      const alloc = appRoot.querySelector(".allocation-box");
      if (alloc) {
        const friendsTotal = cur.selectedIds.reduce((s, x) => s + (Number(cur.amounts[x]) || 0), 0);
        const yourShare = BILL_TOTAL - friendsTotal;
        const lines = alloc.querySelectorAll(".allocation-line");
        if (lines[0]) lines[0].querySelector("strong").textContent = formatVND(friendsTotal);
        if (lines[1]) {
          const span = lines[1].querySelector("span:last-child");
          span.textContent = formatVND(yourShare);
          span.className = yourShare < 0 ? "text-red" : yourShare === 0 ? "text-amber" : "text-green";
        }
      }
      return;
    }

    if (action === "b-sentence-input") {
      cur.sentenceInput = el.value;
      return;
    }

    if (action === "b-override-amount") {
      const id = el.getAttribute("data-id");
      cur.manualOverrides[id] = Math.max(0, Number(el.value) || 0);
      const shares = computeOptionBShares(cur);
      const alloc = appRoot.querySelector(".allocation-box");
      if (alloc) {
        const friendsTotal = (shares.minh || 0) + (shares.lan || 0) + (shares.huy || 0);
        const lines = alloc.querySelectorAll(".allocation-line");
        if (lines[0]) lines[0].querySelector("strong").textContent = formatVND(friendsTotal);
        if (lines[1]) {
          const span = lines[1].querySelector("span:last-child");
          span.textContent = formatVND(shares.ban);
          span.className = shares.ban < 0 ? "text-red" : "text-green";
        }
      }
      return;
    }

    if (action === "c-amount") {
      const idx = Number(el.getAttribute("data-idx"));
      cur.recipients[idx].amount = Math.max(0, Number(el.value) || 0);
      const badge = el.closest(".person-row")?.querySelector(".formatted-vnd");
      if (badge) badge.textContent = formatVND(cur.recipients[idx].amount);
      const alloc = appRoot.querySelector(".allocation-box");
      if (alloc) {
        const friendsTotal = cur.recipients.reduce((s, r) => s + (Number(r.amount) || 0), 0);
        const yourShare = BILL_TOTAL - friendsTotal;
        const lines = alloc.querySelectorAll(".allocation-line");
        if (lines[0]) lines[0].querySelector("strong").textContent = formatVND(friendsTotal);
        if (lines[1]) {
          const span = lines[1].querySelector("span:last-child");
          span.textContent = formatVND(yourShare);
          span.className = yourShare < 0 ? "text-red" : "text-green";
        }
      }
      return;
    }

    if (action === "fb-amount") {
      const id = el.getAttribute("data-id");
      cur.manualAmounts[id] = Math.max(0, Number(el.value) || 0);
      const badge = el.closest(".person-row")?.querySelector(".formatted-vnd");
      if (badge) badge.textContent = formatVND(cur.manualAmounts[id]);
      const alloc = appRoot.querySelector(".allocation-box");
      if (alloc) {
        const friendsTotal = cur.manualSelectedIds.reduce((s, x) => s + (Number(cur.manualAmounts[x]) || 0), 0);
        const yourShare = BILL_TOTAL - friendsTotal;
        const lines = alloc.querySelectorAll(".allocation-line");
        if (lines[0]) lines[0].querySelector("strong").textContent = formatVND(friendsTotal);
        if (lines[1]) {
          const span = lines[1].querySelector("span:last-child");
          span.textContent = formatVND(yourShare);
          span.className = yourShare < 0 ? "text-red" : "text-green";
        }
      }
      return;
    }

    if (action === "note-change") {
      cur.note = el.value;
    }
  });

  appRoot.addEventListener("change", (e) => {
    const el = e.target;
    const action = el.getAttribute("data-action");
    if (!action) return;
    const cur = activeState();

    if (action === "toggle-remind") {
      cur.autoRemind = el.checked;
      render();
      return;
    }

    if (action === "c-swap-person") {
      const idx = Number(el.getAttribute("data-idx"));
      pushUndo(cur);
      cur.recipients[idx].id = el.value;
      render();
      return;
    }

    if (action === "c-remind-hours") {
      cur.reminderHours = el.value;
      render();
      return;
    }

    if (action === "c-toggle-privacy") {
      cur.historyOptOut = el.checked;
      render();
      return;
    }

    if (action === "s3-toggle-remind") {
      const idx = Number(el.getAttribute("data-idx"));
      cur.sentRequests[idx].autoRemind = el.checked;
      render();
    }
  });

  // Thanh điều khiển bên ngoài & nút quay lại
  optionTabs.forEach((btn) => {
    btn.addEventListener("click", () => {
      clearTimeout(state.analyzeTimer);
      state.activeOption = btn.getAttribute("data-option");
      closePreviewModal();
      render();
    });
  });

  resetBtn.addEventListener("click", () => {
    clearTimeout(state.analyzeTimer);
    state.options[state.activeOption] = createInitialOptionState(state.activeOption);
    closePreviewModal();
    render();
  });

  backBtn.addEventListener("click", () => {
    clearTimeout(state.analyzeTimer);
    const cur = activeState();
    if (cur.screen === 2) {
      cur.screen = 1;
      render();
    }
  });

  toggleNotesBtn.addEventListener("click", () => {
    state.notesOpen = !state.notesOpen;
    updateToolbarAndHeader();
  });

  closeNotesBtn.addEventListener("click", () => {
    state.notesOpen = false;
    updateToolbarAndHeader();
  });

  closePreviewBtn.addEventListener("click", closePreviewModal);
  cancelPreviewBtn.addEventListener("click", closePreviewModal);
  confirmSendBtn.addEventListener("click", () => {
    if (typeof pendingPreviewConfirm === "function") pendingPreviewConfirm();
  });

  render();
})();
