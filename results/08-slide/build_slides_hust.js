const pptxgen = require("pptxgenjs");
const { applyTheme } = require("/root/.claude/skills/synced/2f6dc8ba-0d3d-4608-b6e9-c2d5b6bdb4d7_a855f2eb-7e82-41c8-b97c-901087516b69/pptx/scripts/apply_theme.js");
const sizeOf = (p) => { const b = require("fs").readFileSync(p); return { w: b.readUInt32BE(16), h: b.readUInt32BE(20) }; };

const ROOT = "/mnt/project-files/ehealth-ea/";
const EXP = ROOT + "02-models/exports/";
const SHOT = ROOT + "04-prototype/screenshots/";
const OUT = process.argv[2] || "/tmp/build/Slides-BTL-EHealth-HUST-4x3.pptx";

const THEME = {
  name: "HUST Red",
  headFontFace: "Arial",
  bodyFontFace: "Arial",
  colors: {
    dk1: "1F1F1F", lt1: "FFFFFF", dk2: "8B0F17", lt2: "F6E9EA",
    accent1: "BE1E2D", accent2: "8B0F17", accent3: "5F6368", accent4: "D9A441",
    accent5: "2E7D32", accent6: "1F4E79", hlink: "BE1E2D", folHlink: "8B0F17",
  },
};
const RED = "BE1E2D", DARK = "8B0F17", TINT = "F6E9EA", GREY = "5F6368", TXT = "1F1F1F";

const pres = new pptxgen();
pres.layout = "LAYOUT_4x3"; // 10 x 7.5 in
pres.theme = { headFontFace: THEME.headFontFace, bodyFontFace: THEME.bodyFontFace };
pres.title = "BTL Kiến trúc HTTT 2026 — E-Health ngoại trú";
pres.author = "Nhóm BTL E-Health";
const C = pres.SchemeColor;

// ---------- Layouts (HUST look) ----------
const logo = (x, y, s, onRed) => ([
  { rect: { x, y, w: s, h: s, fill: { color: onRed ? "FFFFFF" : RED } } },
  { text: { text: "HUST", options: { x, y, w: s, h: s, align: "center", valign: "middle", bold: true,
      fontSize: Math.round(s * 17), color: onRed ? RED : "FFFFFF", margin: 0 } } },
]);

pres.defineSlideMaster({
  title: "HUST Title",
  background: { color: RED },
  objects: [
    ...logo(0.6, 0.55, 0.9, true),
    { text: { text: "ĐẠI HỌC BÁCH KHOA HÀ NỘI", options: { x: 1.7, y: 0.55, w: 7.7, h: 0.5, fontSize: 18, bold: true, color: "FFFFFF", margin: 0 } } },
    { text: { text: "HANOI UNIVERSITY OF SCIENCE AND TECHNOLOGY", options: { x: 1.7, y: 1.02, w: 7.7, h: 0.4, fontSize: 11, color: "F3C9CD", margin: 0 } } },
    { text: { text: "ONE LOVE. ONE FUTURE.", options: { x: 0.6, y: 6.85, w: 8.8, h: 0.35, fontSize: 11, bold: true, color: "FFFFFF", charSpacing: 2, margin: 0 } } },
    { placeholder: { options: { name: "title", type: "title", x: 0.6, y: 2.35, w: 8.8, h: 1.3, fontSize: 40, bold: true, color: "FFFFFF", valign: "bottom", margin: 0 }, text: "" } },
    { placeholder: { options: { name: "body", type: "body", x: 0.6, y: 3.8, w: 8.8, h: 2.7, fontSize: 16, color: "FFFFFF", valign: "top", margin: 0 }, text: "" } },
  ],
});

pres.defineSlideMaster({
  title: "HUST Content",
  background: { color: "FFFFFF" },
  margin: [1.2, 0.5, 0.8, 0.5],
  objects: [
    ...logo(0.5, 0.35, 0.55, false),
    { line: { x: 0.5, y: 6.95, w: 9.0, h: 0, line: { color: RED, width: 1 } } },
    { text: { text: "ĐẠI HỌC BÁCH KHOA HÀ NỘI · BTL Kiến trúc HTTT 2026", options: { x: 0.5, y: 7.0, w: 6.5, h: 0.3, fontSize: 10, color: GREY, margin: 0 } } },
    { text: { text: "ONE LOVE. ONE FUTURE.", options: { x: 6.2, y: 7.0, w: 2.7, h: 0.3, fontSize: 10, bold: true, color: RED, align: "right", margin: 0 } } },
    { placeholder: { options: { name: "title", type: "title", x: 1.2, y: 0.3, w: 8.3, h: 0.7, fontSize: 24, bold: true, color: DARK, valign: "middle", align: "left", margin: 0 }, text: "" } },
  ],
  slideNumber: { x: 9.0, y: 7.0, w: 0.5, h: 0.3, fontSize: 10, color: GREY, align: "right" },
});

// ---------- helpers ----------
let n = 0;
const fit = (s, path, bx, by, bw, bh, name, align = "center") => {
  const { w, h } = sizeOf(path);
  const r = Math.min(bw / w, bh / h);
  const iw = w * r, ih = h * r;
  const x = align === "left" ? bx : bx + (bw - iw) / 2;
  s.addImage({ path, x, y: by + (bh - ih) / 2, w: iw, h: ih, objectName: name, altText: name });
  return { x, y: by + (bh - ih) / 2, w: iw, h: ih };
};
const caption = (s, text, y = 6.5) => s.addText(text, { isTextBox: true, x: 0.5, y, w: 9, h: 0.35, fontSize: 10, italic: true, color: GREY, margin: 0, objectName: "Caption" });
const content = (sec, title) => { const s = pres.addSlide({ masterName: "HUST Content", sectionTitle: sec }); s.addText(title, { placeholder: "title" }); return s; };
const card = (s, x, y, w, h, fill, name) => s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w, h, rectRadius: 0.08, fill: { color: fill }, line: { color: fill }, objectName: name });
const bullets = (items, opt = {}) => items.map((t, i) => {
  const runs = Array.isArray(t) ? t : [{ text: t }];
  return runs.map((r, j) => ({ text: r.text, options: { ...(r.options || {}), bullet: j === 0 ? { indent: 14 } : undefined, breakLine: j === runs.length - 1 && i < items.length - 1, paraSpaceAfter: 6, ...opt } }));
}).flat();

// ---------- 1. Title ----------
pres.addSection({ title: "Mở đầu" });
{
  const s = pres.addSlide({ masterName: "HUST Title", sectionTitle: "Mở đầu" });
  s.addText("E-Health ngoại trú", { placeholder: "title" });
  s.addText([
    { text: "Kiến trúc hệ thống thông tin cho Phòng khám Đa khoa An Tâm: đặt lịch, tiếp đón, khám, kê đơn điện tử, kết nối nhà thuốc, phân quyền và lưu vết", options: { breakLine: true, paraSpaceAfter: 14 } },
    { text: "Bài tập lớn 2026 · Học phần Kiến trúc hệ thống thông tin và ứng dụng", options: { fontSize: 14, color: "F3C9CD", breakLine: true } },
    { text: "Biến thể [A / B / C] · Nhóm [__] · GVHD: [__]", options: { fontSize: 14, color: "F3C9CD", breakLine: true } },
    { text: "TV1 [Họ tên – MSSV] · TV2 [Họ tên – MSSV] · TV3 [Họ tên – MSSV]", options: { fontSize: 14, color: "F3C9CD" } },
  ], { placeholder: "body" });
  s.addNotes("Mở đầu (TV1, ~20 giây). Giới thiệu nhóm, đề tài III E-Health ngoại trú và biến thể được giao.");
}

// ---------- 2. Team & AI ----------
{
  const s = content("Mở đầu", "Phân công nhóm và công cụ AI đã dùng");
  const hdr = { bold: true, color: "FFFFFF", fill: { color: RED }, fontSize: 13 };
  const cell = (t, o = {}) => ({ text: t, options: { fontSize: 13, color: TXT, valign: "middle", ...o } });
  const rows = [
    [{ text: "Thành viên", options: hdr }, { text: "Phụ trách chính", options: hdr }, { text: "Trình bày", options: hdr }],
    [cell("TV1 [__]", { bold: true }), cell("Bối cảnh, Motivation, Chiến lược, Nghiệp vụ, BPMN"), cell("Slide 3–5")],
    [cell("TV2 [__]", { bold: true }), cell("Ứng dụng & Dữ liệu, ADR-001, ADR-004, ma trận truy vết"), cell("Slide 6, 8, 10")],
    [cell("TV3 [__]", { bold: true }), cell("Công nghệ, ADR-002, ADR-003, lộ trình, rủi ro, prototype"), cell("Slide 7, 9, 11, 12")],
    [cell("Cả nhóm", { bold: true }), cell("Mô hình Archi tổng hợp, tình huống thay đổi, báo cáo, 63 ca kiểm thử chạy chéo"), cell("Hỏi đáp")],
  ];
  s.addTable(rows, { x: 0.5, y: 1.25, w: 9.0, colW: [1.5, 5.8, 1.7], rowH: 0.48, border: { type: "solid", pt: 0.5, color: "D9D9D9" }, fill: { color: "FFFFFF" }, objectName: "Bảng phân công" });

  card(s, 0.5, 4.05, 9.0, 2.3, TINT, "Khối công cụ AI");
  s.addText("Công cụ AI: Claude (Anthropic), qua Claude Code và dự án claude.ai", { isTextBox: true, x: 0.75, y: 4.2, w: 8.5, h: 0.4, fontSize: 15, bold: true, color: DARK, margin: 0 });
  s.addText(bullets([
    [{ text: "AI làm: ", options: { bold: true } }, { text: "tóm tắt đề, soạn nháp catalog và ADR, sinh script mô hình Archi/BPMN, mock server, 63 ca kiểm thử, ghép báo cáo" }],
    [{ text: "Nhóm làm: ", options: { bold: true } }, { text: "chốt giả định, trọng số và quyết định ADR, thứ tự lộ trình; nhập mô hình vào Archi và kiểm tra quan hệ" }],
    [{ text: "Kiểm soát: ", options: { bold: true } }, { text: "đối chiếu căn cứ pháp lý, ký pháp ArchiMate với bài giảng; mỗi người giải thích được phần mình" }],
  ], { fontSize: 14, color: TXT }), { isTextBox: true, x: 0.75, y: 4.65, w: 8.5, h: 1.6, valign: "top", margin: 0 });
  caption(s, "Chi tiết ở báo cáo mục 1.5 (phân công) và 1.6 (công cụ AI)");
  s.addNotes("TV1 (~40 giây). Giới thiệu ai phụ trách phần nào và ai trình bày slide nào. Nói rõ: nhóm chỉ dùng Claude; AI soạn nháp và sinh mã, nhóm chốt mọi quyết định kiến trúc và đối chiếu nguồn.");
}

// ---------- 3. Context ----------
pres.addSection({ title: "Tầm nhìn & Nghiệp vụ" });
{
  const s = content("Tầm nhìn & Nghiệp vụ", "Bối cảnh: hai cơ sở, chuỗi giấy, phần mềm rời rạc");
  const stats = [
    ["500", "lượt khám/ngày ở 2 cơ sở, 45% dồn vào 7h–10h"],
    ["70′", "chờ trung bình giờ cao điểm; 60% đến không hẹn"],
    ["3%", "đơn phải sửa; chưa có cảnh báo dị ứng, tương tác"],
    ["0", "nhật ký truy cập hồ sơ; tài khoản dùng chung theo quầy"],
  ];
  stats.forEach(([big, lab], i) => {
    const x = 0.5 + (i % 2) * 4.6, y = 1.3 + Math.floor(i / 2) * 1.75;
    card(s, x, y, 4.4, 1.55, TINT, "Thẻ số liệu " + (i + 1));
    s.addText(big, { isTextBox: true, x: x + 0.25, y: y + 0.15, w: 1.6, h: 1.25, fontSize: 44, bold: true, color: RED, valign: "middle", margin: 0 });
    s.addText(lab, { isTextBox: true, x: x + 1.85, y: y + 0.15, w: 2.4, h: 1.25, fontSize: 14, color: TXT, valign: "middle", margin: 0 });
  });
  s.addText([
    { text: "Ràng buộc quyết định: ", options: { bold: true, color: DARK } },
    { text: "kê đơn điện tử bắt buộc từ 01/01/2026 (TT 26/2025/TT-BYT) nên CS2 đang vi phạm; dữ liệu sức khỏe là dữ liệu nhạy cảm theo Luật Bảo vệ dữ liệu cá nhân 2025." },
  ], { isTextBox: true, x: 0.5, y: 4.95, w: 9.0, h: 1.2, fontSize: 15, color: TXT, valign: "top", margin: 0 });
  caption(s, "CS1 dùng HIS-Lite, CS2 dùng ClinicSoft · 2 nhà thuốc nội bộ + 6 đối tác · số liệu hiện trạng là giả định có chủ đích (ASSUMP-09)");
  s.addNotes("TV1 (~50 giây). Phòng khám hư cấu An Tâm, hai cơ sở với hai phần mềm khác nhau, lịch hẹn trên Google Sheet, bệnh án giấy. Bốn con số là điểm đau. Ràng buộc pháp lý khiến kê đơn điện tử phải đi đầu.");
}

// ---------- 4. Goals & strategy ----------
{
  const s = content("Tầm nhìn & Nghiệp vụ", "Năm mục tiêu đo được và năng lực cần xây");
  const hdr = { bold: true, color: "FFFFFF", fill: { color: RED }, fontSize: 13 };
  const c = (t, o = {}) => ({ text: t, options: { fontSize: 13, color: TXT, valign: "middle", ...o } });
  s.addTable([
    [{ text: "Goal", options: hdr }, { text: "Outcome đo sau triển khai", options: hdr }],
    [c("G-01 Giảm thời gian chờ", { bold: true }), c("Chờ ≤ 45 phút; ≥ 60% lượt có hẹn")],
    [c("G-02 An toàn kê đơn", { bold: true }), c("100% đơn có kiểm tra; đơn phải sửa ≤ 0,5%")],
    [c("G-03 Bảo mật, truy vết", { bold: true }), c("100% truy cập có log bất biến; 0 tài khoản chung")],
    [c("G-04 Liên thông đơn", { bold: true }), c("≥ 95% đơn tới nhà thuốc ≤ 5 phút")],
    [c("G-05 Hồ sơ thống nhất", { bold: true }), c("Mỗi bệnh nhân một hồ sơ dùng chung")],
  ], { x: 0.5, y: 1.25, w: 9.0, colW: [3.2, 5.8], rowH: 0.4, border: { type: "solid", pt: 0.5, color: "D9D9D9" }, objectName: "Bảng Goal-Outcome" });

  s.addText("Năng lực mới, theo thứ tự xây (COA-01 “tuân thủ trước, tối ưu sau”)", { isTextBox: true, x: 0.5, y: 3.9, w: 9, h: 0.35, fontSize: 15, bold: true, color: DARK, margin: 0 });
  const caps = [["1", "CAP-04", "Kê đơn an toàn"], ["2", "CAP-06", "Kiểm soát truy cập & lưu vết"], ["3", "CAP-01", "Lịch hẹn & công suất"], ["4", "CAP-05", "Liên thông đơn & cấp thuốc"]];
  caps.forEach(([k, code, name], i) => {
    const x = 0.5 + i * 2.3, y = 4.4;
    card(s, x, y, 2.1, 1.75, TINT, "Năng lực " + code);
    s.addShape(pres.shapes.OVAL, { x: x + 0.2, y: y + 0.2, w: 0.5, h: 0.5, fill: { color: RED }, line: { color: RED }, objectName: "Số thứ tự " + k });
    s.addText(k, { isTextBox: true, x: x + 0.2, y: y + 0.2, w: 0.5, h: 0.5, fontSize: 16, bold: true, color: "FFFFFF", align: "center", valign: "middle", margin: 0 });
    s.addText([{ text: code, options: { bold: true, color: RED, breakLine: true } }, { text: name, options: { color: TXT } }], { isTextBox: true, x: x + 0.2, y: y + 0.8, w: 1.75, h: 0.85, fontSize: 14, valign: "top", margin: 0 });
  });
  caption(s, "V-MOT-1/2, V-STR-1/2/3 · 8 nguyên tắc, nổi bật PR-01 an toàn người bệnh, PR-04 mọi truy cập để lại vết, PR-05 không ghi đè");
  s.addNotes("TV1 (~50 giây). Mỗi Goal có một Outcome đo được (Goal là định hướng, con số đặt ở Outcome). Bản đồ năng lực: kê đơn an toàn và kiểm soát truy cập đi trước vì là nghĩa vụ pháp lý và rủi ro lớn nhất; đặt lịch đứng sau vì cần dữ liệu bệnh nhân sạch.");
}

// ---------- 5. BPMN ----------
{
  const s = content("Tầm nhìn & Nghiệp vụ", "Nghiệp vụ: một luồng từ đặt lịch đến nhận thuốc");
  fit(s, EXP + "BPMN-01-kham-ngoai-tru.png", 0.5, 1.2, 9.0, 3.6, "BPMN-01 khám ngoại trú");
  const steps = ["BP-01 Đặt lịch", "BP-02 Tiếp đón", "BP-03 Khám", "BP-04 Kê đơn ĐT", "BP-05 Cấp thuốc"];
  steps.forEach((t, i) => {
    const x = 0.5 + i * 1.84;
    s.addShape(pres.shapes.CHEVRON, { x, y: 5.0, w: 1.78, h: 0.6, fill: { color: i === 3 ? RED : TINT }, line: { color: i === 3 ? RED : TINT }, objectName: "Bước " + t });
    s.addText(t, { isTextBox: true, x: x + 0.2, y: 5.0, w: 1.45, h: 0.6, fontSize: 11, bold: true, color: i === 3 ? "FFFFFF" : DARK, align: "center", valign: "middle", margin: 0 });
  });
  s.addText("Vòng “Có cảnh báo?” quay lại lập đơn; mỗi task mang mã BP-0x.y trùng với phần tử ArchiMate. Ngoại lệ theo biến thể ở BPMN-02[A/B/C].", { isTextBox: true, x: 0.5, y: 5.75, w: 9, h: 0.65, fontSize: 14, color: TXT, valign: "top", margin: 0 });
  caption(s, "BPMN-01 kham-ngoai-tru · V-BUS-0 Baseline, V-BUS-1 Target");
  s.addNotes("TV1 (~50 giây). Đi theo luồng 5 bước. Nhấn vòng lặp cảnh báo dị ứng/tương tác ở bước kê đơn. Cổng BHXH và hệ thống quốc gia là pool đóng. Nêu BPMN ngoại lệ ứng với biến thể được giao.");
}

// ---------- 6. App & data ----------
pres.addSection({ title: "Ứng dụng, Dữ liệu, Công nghệ" });
{
  const s = content("Ứng dụng, Dữ liệu, Công nghệ", "Ứng dụng và dữ liệu: một cửa ra ngoài");
  fit(s, EXP + "V-APP-1.png", 0.5, 1.2, 9.0, 3.6, "V-APP-1 hợp tác ứng dụng");
  const pts = [["11", "thành phần mới; HIS-Lite và ClinicSoft chỉ giữ thu ngân, BHYT"], ["1", "cổng AC-PharmacyGateway cho mọi đơn ra nhà thuốc và hệ thống quốc gia"], ["FHIR", "R4 để trao đổi; mỗi Data Object có một nguồn chuẩn"]];
  pts.forEach(([b, t], i) => {
    const x = 0.5 + i * 3.05;
    card(s, x, 5.0, 2.85, 1.35, TINT, "Ý chính " + (i + 1));
    s.addText([{ text: b + " ", options: { fontSize: 22, bold: true, color: RED } }, { text: t, options: { fontSize: 13, color: TXT } }], { isTextBox: true, x: x + 0.15, y: 5.08, w: 2.6, h: 1.2, valign: "middle", margin: 0 });
  });
  caption(s, "V-APP-1 hợp tác ứng dụng · V-APP-2 sử dụng ứng dụng · V-DATA-1/2 dữ liệu", 6.5);
  s.addNotes("TV2 (~50 giây). Giải thích Flow (đơn chảy theo sự kiện từ AC-ePrescription sang gateway) và Serving (gọi dịch vụ). Nhà thuốc không đọc CSDL chung, chỉ đi qua gateway. Dữ liệu một nguồn chuẩn, FHIR R4.");
}

// ---------- 7. Tech ----------
{
  const s = content("Ứng dụng, Dữ liệu, Công nghệ", "Công nghệ: đám mây riêng trong nước, chia vùng");
  fit(s, EXP + "V-TECH-1.png", 0.5, 1.2, 5.6, 3.6, "V-TECH-1 hạ tầng mục tiêu", "left");
  s.addText(bullets([
    [{ text: "DMZ: ", options: { bold: true } }, { text: "WAF, API Gateway thực thi chính sách" }],
    [{ text: "App: ", options: { bold: true } }, { text: "cụm 3 VM container, scale ngang" }],
    [{ text: "Data: ", options: { bold: true } }, { text: "CSDL bản sao, hàng đợi bền, kho WORM" }],
    [{ text: "Security: ", options: { bold: true } }, { text: "IdP + MFA, PDP, KMS ký số" }],
    [{ text: "DR: ", options: { bold: true } }, { text: "vùng 2, RPO ≤ 15′, RTO ≤ 4h" }],
  ], { fontSize: 14, color: TXT }), { isTextBox: true, x: 6.3, y: 1.25, w: 3.2, h: 3.5, valign: "top", margin: 0 });
  const hdr = { bold: true, color: "FFFFFF", fill: { color: RED }, fontSize: 13 };
  const c = (t, o = {}) => ({ text: t, options: { fontSize: 13, color: TXT, valign: "middle", ...o } });
  s.addTable([
    [{ text: "Nơi đặt hạ tầng", options: hdr }, { text: "Điểm", options: hdr }, { text: "Lý do chính", options: hdr }],
    [c("Đám mây riêng thuê tại VN, 2 vùng", { bold: true, color: DARK }), c("4,30 ✔", { bold: true, color: DARK }), c("Dữ liệu trong nước, có DR")],
    [c("Đám mây công cộng nước ngoài"), c("3,35"), c("Vướng lưu trữ trong nước")],
    [c("On-prem tại CS1"), c("3,20"), c("Một địa điểm, CNTT nhỏ")],
  ], { x: 0.5, y: 4.95, w: 9.0, colW: [3.9, 1.1, 4.0], rowH: 0.36, border: { type: "solid", pt: 0.5, color: "D9D9D9" }, objectName: "Bảng nơi đặt hạ tầng" });
  caption(s, "V-TECH-0..3 · hai cơ sở chỉ giữ máy trạm, kiosk, đầu đọc CCCD, VPN · nhà thuốc vào qua mTLS");
  s.addNotes("TV3 (~50 giây). Năm vùng hạ tầng. Lựa chọn nơi đặt hạ tầng chấm điểm có trọng số: đám mây riêng trong nước thắng vì yêu cầu lưu trữ dữ liệu trong nước và cần DR.");
}

// ---------- 8. ADRs ----------
pres.addSection({ title: "Quyết định & Lộ trình" });
{
  const s = content("Quyết định & Lộ trình", "Bốn quyết định kiến trúc, chấm điểm có trọng số");
  const hdr = { bold: true, color: "FFFFFF", fill: { color: RED }, fontSize: 13 };
  const c = (t, o = {}) => ({ text: t, options: { fontSize: 12, color: TXT, valign: "middle", ...o } });
  s.addTable([
    [{ text: "ADR", options: hdr }, { text: "Chọn (điểm)", options: hdr }, { text: "Phương án loại", options: hdr }, { text: "Đánh đổi", options: hdr }],
    [c("001 Tích hợp đơn", { bold: true }), c("Gateway + hàng đợi bền + outbox + idempotency (4,35)"), c("Điểm–điểm 2,55 · CSDL chung 2,90"), c("Nhất quán sau vài giây")],
    [c("002 Truy cập", { bold: true }), c("RBAC nền + ABAC qua PDP tập trung (4,50)"), c("RBAC thuần 2,70 · ABAC thuần 3,80"), c("Chính sách phức tạp hơn")],
    [c("003 Lưu vết", { bold: true }), c("Audit append-only, chuỗi băm, WORM (4,30)"), c("Trigger 2,75 · SIEM 3,50 · Blockchain 3,10"), c("Thêm một dịch vụ vận hành")],
    [c("004 Dữ liệu đơn", { bold: true }), c("Đơn bất biến theo phiên bản + sổ cái cấp thuốc (4,30)"), c("CRUD ghi đè 3,20 · Event sourcing 3,75"), c("Truy vấn phức tạp hơn CRUD")],
  ], { x: 0.5, y: 1.25, w: 9.0, colW: [1.5, 3.2, 2.4, 1.9], rowH: 0.7, border: { type: "solid", pt: 0.5, color: "D9D9D9" }, objectName: "Bảng ADR" });
  card(s, 0.5, 5.0, 9.0, 1.35, TINT, "Khối liên kết ADR");
  s.addText([
    { text: "Bốn quyết định khóa vào nhau: ", options: { bold: true, color: DARK } },
    { text: "outbox của 001 là đường vào audit 003; chính sách POL-05 của 002 đọc trạng thái đơn của 004. Break-glass (POL-07) mở 4 giờ, có lý do, DPO rà soát trong 24 giờ." },
  ], { isTextBox: true, x: 0.75, y: 5.1, w: 8.5, h: 1.15, fontSize: 14, color: TXT, valign: "middle", margin: 0 });
  caption(s, "Tiêu chí gắn mã NFR / CON / PR · đầy đủ ở Phụ lục A và thư mục 05-adr");
  s.addNotes("TV2 trình bày ADR-001 và 004, TV3 trình bày ADR-002 và 003 (~70 giây). Mỗi ADR: yêu cầu nào dẫn tới, phương án thắng, vì sao loại phương án còn lại, đánh đổi chấp nhận.");
}

// ---------- 9. Roadmap ----------
{
  const s = content("Quyết định & Lộ trình", "Lộ trình 12 tháng: tuân thủ trước, tối ưu sau");
  const pl = [
    ["PLT-1 · cuối T4", "Nền tảng an toàn & kê đơn điện tử", "IAM/MFA, ABAC, audit bất biến; bác sĩ 2 cơ sở kê đơn ký số, liên thông quốc gia"],
    ["PLT-2 · cuối T8", "Đặt lịch, tiếp đón số & hồ sơ thống nhất", "Đặt lịch online/tổng đài, check-in QR/CCCD, gộp dữ liệu bệnh nhân, đo được OC-01"],
    ["PLT-3 · cuối T12", "Liên thông nhà thuốc & biến thể", "8 nhà thuốc nhận đơn điện tử, năng lực theo biến thể, thu hồi hệ thống cũ"],
  ];
  pl.forEach(([when, head, body], i) => {
    const x = 0.5 + i * 3.05;
    card(s, x, 1.3, 2.85, 3.7, i === 0 ? RED : TINT, "Bình cảnh " + (i + 1));
    const fg = i === 0 ? "FFFFFF" : TXT, hc = i === 0 ? "FFFFFF" : RED;
    s.addText(when, { isTextBox: true, x: x + 0.2, y: 1.45, w: 2.45, h: 0.35, fontSize: 13, bold: true, color: i === 0 ? "F3C9CD" : GREY, margin: 0 });
    s.addText(head, { isTextBox: true, x: x + 0.2, y: 1.85, w: 2.45, h: 0.95, fontSize: 16, bold: true, color: hc, valign: "top", margin: 0 });
    s.addText(body, { isTextBox: true, x: x + 0.2, y: 2.85, w: 2.45, h: 2.0, fontSize: 14, color: fg, valign: "top", margin: 0 });
  });
  s.addText("Kê đơn điện tử là nghĩa vụ pháp lý và CS2 đang vi phạm, nên đi đầu. Đặt lịch là điểm đau dễ thấy nhất nhưng cần dữ liệu bệnh nhân sạch, nên đứng sau.", { isTextBox: true, x: 0.5, y: 5.25, w: 9, h: 1.0, fontSize: 15, color: TXT, valign: "top", margin: 0 });
  caption(s, "8 gói công việc WP-01..08 · V-MIG-1..3 · hạn chế PLT-1: dữ liệu bệnh nhân chưa khử trùng (RSK-05, đóng ở PLT-2)");
  s.addNotes("TV3 (~50 giây). Ba bình cảnh, mỗi bình cảnh có kết quả dùng được. Giải thích vì sao kê đơn điện tử và bảo mật đi trước đặt lịch.");
}

// ---------- 10. Verification ----------
pres.addSection({ title: "Kiểm chứng" });
{
  const s = content("Kiểm chứng", "Kiểm chứng: truy vết và thử tình huống bất thường");
  fit(s, EXP + "V-LAY-1.png", 0.5, 1.2, 5.6, 3.4, "V-LAY-1 view phân tầng", "left");
  card(s, 6.3, 1.25, 3.2, 1.6, RED, "Khối kết quả 7 trên 7");
  s.addText([{ text: "7 / 7", options: { fontSize: 40, bold: true, color: "FFFFFF", breakLine: true } }, { text: "bước đạt khi hệ thống đơn quốc gia ngừng 2 giờ", options: { fontSize: 13, color: "FFFFFF" } }], { isTextBox: true, x: 6.5, y: 1.3, w: 2.85, h: 1.5, valign: "middle", margin: 0 });
  s.addText("Đơn vẫn phát hành, nằm trong outbox; khi hệ thống trở lại, gửi bù đúng một lần, audit hợp lệ.", { isTextBox: true, x: 6.3, y: 3.0, w: 3.2, h: 1.6, fontSize: 14, color: TXT, valign: "top", margin: 0 });
  card(s, 0.5, 4.8, 9.0, 1.55, TINT, "Khối truy vết");
  s.addText([
    { text: "Ví dụ truy vết G-02: ", options: { bold: true, color: DARK } },
    { text: "FR-05 → CAP-04 → BP-04.2 → AS-CheckDrugSafety → AC-ePrescription → ART-erx-svc → ND-AppCluster; ký số TS-Signing → CON-03.", options: { breakLine: true } },
    { text: "Thay đổi giả định ", options: { bold: true, color: DARK } },
    { text: "(thêm CS3 + 10 nhà thuốc): không mở lại ADR, chỉ thêm WP-09." },
  ], { isTextBox: true, x: 0.75, y: 4.9, w: 8.5, h: 1.35, fontSize: 14, color: TXT, valign: "middle", margin: 0 });
  caption(s, "V-LAY-1/2 · rtm.md (≥ 3 yêu cầu) · scenario-outage.sh trên mock server · change-scenario.md");
  s.addNotes("TV2 (~50 giây). Đọc một chuỗi truy vết từ Goal tới hạ tầng trên view phân tầng. Kết quả thử tình huống hệ thống quốc gia ngừng: 7/7 bước đạt. Thay đổi giả định chỉ cần thêm một gói công việc.");
}

// ---------- 11. Prototype ----------
{
  const s = content("Kiểm chứng", "Prototype: một luồng trọn vẹn và hai ngoại lệ");
  const a = fit(s, SHOT + "S3-canh-bao-di-ung.png", 0.5, 1.2, 3.0, 2.95, "Màn hình cảnh báo dị ứng");
  const b = fit(s, SHOT + "S4-gui-lai-idempotent.png", 0.5, 4.3, 3.0, 2.0, "Màn hình gửi lại không cấp trùng");
  s.addText(bullets([
    "Bệnh nhân đặt lịch, nhận mã QR",
    "Lễ tân quét QR + CCCD, mở lượt khám",
    "Bác sĩ kê Amoxicillin bị chặn vì dị ứng penicillin; đổi Cefuroxim, ký số, liên thông quốc gia",
    "Dược sĩ cấp thuốc; bấm lần hai không cấp trùng",
    "DPO xem đủ chuỗi truy cập",
  ], { fontSize: 14, color: TXT }), { isTextBox: true, x: 3.8, y: 1.25, w: 5.7, h: 3.1, valign: "top", margin: 0 });
  card(s, 3.8, 4.5, 5.7, 1.8, TINT, "Khối ngoại lệ");
  s.addText([
    { text: "Ngoại lệ: ", options: { bold: true, color: DARK } },
    { text: "bác sĩ không phụ trách bị 403, dùng break-glass được xem nhưng không kê đơn; sửa một bản ghi audit bị phát hiện ngay." },
  ], { isTextBox: true, x: 4.0, y: 4.6, w: 5.3, h: 1.6, fontSize: 14, color: TXT, valign: "middle", margin: 0 });
  caption(s, "Mock server Node.js + OpenAPI · demo.sh, scenario-outage.sh · dữ liệu giả, không ký số thật");
  s.addNotes("TV3 (~60 giây, có thể chuyển sang demo trực tiếp). Đi 5 bước của luồng chính; nhấn hai ngoại lệ: từ chối truy cập/break-glass và phát hiện sửa nhật ký.");
}

// ---------- 12. Risks & conclusion ----------
pres.addSection({ title: "Kết luận" });
{
  const s = content("Kết luận", "Rủi ro lớn nhất và kết luận");
  const rs = [
    ["RSK-01 · 15", "Lạm quyền, lộ hồ sơ sức khỏe", "MFA, ABAC, giám sát break-glass"],
    ["RSK-03 · 12", "Mất kết nối đối tác", "Hàng đợi bền giữ ≥ 72 giờ, gửi bù"],
    ["RSK-07 · 12", "Hệ thống cũ khó tích hợp", "Adapter, chạy song song có hạn"],
    ["RSK-08 · 12", "Bác sĩ phản đối vì bị chặn nhầm", "2 tuần chế độ quan sát, pilot"],
  ];
  rs.forEach(([id, risk, fix], i) => {
    const x = 0.5 + (i % 2) * 4.6, y = 1.25 + Math.floor(i / 2) * 1.45;
    card(s, x, y, 4.4, 1.3, TINT, "Rủi ro " + id);
    s.addText([{ text: id, options: { bold: true, color: RED, breakLine: true } }, { text: risk, options: { bold: true, color: TXT, breakLine: true } }, { text: fix, options: { color: TXT } }], { isTextBox: true, x: x + 0.2, y: y + 0.1, w: 4.0, h: 1.1, fontSize: 14, valign: "middle", margin: 0 });
  });
  card(s, 0.5, 4.3, 9.0, 1.4, RED, "Khối kết luận");
  s.addText("Sau 12 tháng: mỗi bệnh nhân một hồ sơ, mỗi đơn được kiểm tra và liên thông, mỗi lần truy cập đều để lại vết không sửa được.", { isTextBox: true, x: 0.75, y: 4.4, w: 8.5, h: 1.2, fontSize: 17, bold: true, color: "FFFFFF", valign: "middle", margin: 0 });
  s.addText("Cảm ơn thầy cô đã lắng nghe. Mời thầy cô đặt câu hỏi.", { isTextBox: true, x: 0.5, y: 5.85, w: 9, h: 0.5, fontSize: 16, bold: true, color: DARK, align: "center", margin: 0 });
  caption(s, "8 rủi ro đầy đủ ở risk-register.md · Hạn chế: số liệu giả định, hệ thống ngoài ở mức mock, chưa tính chi phí chi tiết");
  s.addNotes("TV3 (~40 giây). Bốn rủi ro điểm cao và đối sách. Kết luận ba lựa chọn then chốt: tuân thủ trước, kết nối lỏng qua gateway, không ghi đè. Mời hỏi đáp.");
}

(async () => {
  await pres.writeFile({ fileName: OUT });
  await applyTheme(OUT, THEME);
  console.log("wrote", OUT);
})();
