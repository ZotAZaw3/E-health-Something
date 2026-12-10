const pptxgen = require("pptxgenjs");
const { applyTheme } = require("/root/.claude/skills/synced/2f6dc8ba-0d3d-4608-b6e9-c2d5b6bdb4d7_a855f2eb-7e82-41c8-b97c-901087516b69/pptx/scripts/apply_theme.js");
const sizeOf = (p) => { const b = require("fs").readFileSync(p); return { w: b.readUInt32BE(16), h: b.readUInt32BE(20) }; };

const ROOT = "/mnt/project-files/ehealth-ea/";
const EXP = ROOT + "02-models/exports/";
const SHOT = ROOT + "04-prototype/screenshots/";
const OUT = process.argv[2] || "/tmp/build/v4/Slides-BTL-EHealth-HUST-4x3.pptx";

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
    { text: { text: "ĐẠI HỌC BÁCH KHOA HÀ NỘI · Kiến trúc hệ thống thông tin 2026", options: { x: 0.5, y: 7.0, w: 6.5, h: 0.3, fontSize: 10, color: GREY, margin: 0 } } },
    { text: { text: "ONE LOVE. ONE FUTURE.", options: { x: 6.2, y: 7.0, w: 2.7, h: 0.3, fontSize: 10, bold: true, color: RED, align: "right", margin: 0 } } },
    { placeholder: { options: { name: "title", type: "title", x: 1.25, y: 0.28, w: 8.25, h: 0.95, fontSize: 22, bold: true, color: DARK, valign: "middle", align: "left", margin: 0 }, text: "" } },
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

const say = (s, text, x, y, w, h, o = {}) => s.addText(text, { isTextBox: true, x, y, w, h, fontSize: 16, color: TXT, margin: 0, valign: "top", ...o });
const dot = (s, x, y, d, fill, label, fc = "FFFFFF") => {
  s.addShape(pres.shapes.OVAL, { x, y, w: d, h: d, fill: { color: fill }, line: { color: fill }, objectName: "Chấm " + label });
  s.addText(label, { isTextBox: true, x, y, w: d, h: d, fontSize: 16, bold: true, color: fc, align: "center", valign: "middle", margin: 0 });
};
const box = (s, x, y, w, h, text, fill, fc, name, fs = 15) => {
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w, h, rectRadius: 0.06, fill: { color: fill }, line: { color: fill === "FFFFFF" ? "BFBFBF" : fill }, objectName: name });
  s.addText(text, { isTextBox: true, x: x + 0.1, y, w: w - 0.2, h, fontSize: fs, bold: true, color: fc, align: "center", valign: "middle", margin: 0 });
};
const arrow = (s, x1, y1, x2, y2, color = GREY) => s.addShape(pres.shapes.LINE, { x: Math.min(x1, x2), y: Math.min(y1, y2), w: Math.abs(x2 - x1) || 0.001, h: Math.abs(y2 - y1) || 0.001, flipV: y2 < y1, line: { color, width: 2, endArrowType: "triangle" }, objectName: "Mũi tên" });

// 1
pres.addSection({ title: "Mở đầu" });
{
  const s = pres.addSlide({ masterName: "HUST Title", sectionTitle: "Mở đầu" });
  s.addText("Y tế điện tử cho phòng khám ngoại trú", { placeholder: "title", fontSize: 34 });
  s.addText([
    { text: "Bài tập lớn học phần Kiến trúc hệ thống thông tin và ứng dụng", options: { breakLine: true, paraSpaceAfter: 18 } },
    { text: "Nhóm [__], biến thể [A/B/C]", options: { fontSize: 14, color: "F3C9CD", breakLine: true } },
    { text: "[Họ tên 1]   [Họ tên 2]   [Họ tên 3]", options: { fontSize: 14, color: "F3C9CD", breakLine: true } },
    { text: "Giảng viên hướng dẫn: [__]", options: { fontSize: 14, color: "F3C9CD" } },
  ], { placeholder: "body" });
  s.addNotes("Kính chào thầy cô. Nhóm gồm ba thành viên [đọc tên]. Đề tài: thiết kế hệ thống y tế điện tử cho phòng khám ngoại trú. Biến thể được giao: [A/B/C].");
}

// 2
{
  const s = content("Mở đầu", "Phân công thực hiện");
  const ppl = [["1", "[Họ tên 1]", "Hiện trạng, mục tiêu, quy trình nghiệp vụ"], ["2", "[Họ tên 2]", "Ứng dụng, dữ liệu, liên thông nhà thuốc"], ["3", "[Họ tên 3]", "Hạ tầng, bảo mật, lộ trình, bản mô phỏng"]];
  ppl.forEach(([k, name, what], i) => {
    const x = 0.5 + i * 3.05;
    dot(s, x, 1.7, 0.7, RED, k);
    say(s, name, x, 2.6, 2.8, 0.45, { fontSize: 18, bold: true, color: DARK });
    say(s, what, x, 3.1, 2.75, 1.4, { fontSize: 15 });
  });
  say(s, "Công cụ AI: Claude (Anthropic), hỗ trợ soạn nháp tài liệu và viết mã cho bản mô phỏng. Các quyết định kiến trúc do nhóm thống nhất.", 0.5, 4.7, 9.0, 1.0, { fontSize: 15, color: GREY });
  s.addNotes("Mỗi thành viên phụ trách một phần và trình bày phần đó. Thành viên 1: hiện trạng, mục tiêu, quy trình nghiệp vụ. Thành viên 2: ứng dụng, dữ liệu, liên thông nhà thuốc. Thành viên 3: hạ tầng, bảo mật, lộ trình và bản mô phỏng. Nhóm sử dụng Claude để soạn nháp tài liệu và viết mã mô phỏng; các quyết định kiến trúc do nhóm thảo luận và thống nhất, căn cứ pháp lý được đối chiếu lại với văn bản gốc.");
}

// 3
pres.addSection({ title: "Vấn đề" });
{
  const s = content("Vấn đề", "Hiện trạng và vấn đề");
  const st = [["70′", "thời gian chờ giờ cao điểm"], ["3%", "đơn thuốc phải điều chỉnh"], ["0", "nhật ký truy cập hồ sơ"]];
  st.forEach(([b, l], i) => {
    const x = 0.5 + i * 3.05;
    say(s, b, x, 1.9, 2.85, 1.2, { fontSize: 60, bold: true, color: RED, valign: "bottom" });
    say(s, l, x, 3.2, 2.7, 0.8, { fontSize: 16 });
  });
  say(s, "Kê đơn điện tử bắt buộc từ 01/01/2026, cơ sở 2 chưa đáp ứng.", 0.5, 4.9, 9.0, 1.0, { fontSize: 18, bold: true, color: DARK });
  s.addNotes("Phòng khám An Tâm là tình huống giả định: hai cơ sở, khoảng 500 lượt khám mỗi ngày, mỗi cơ sở dùng một phần mềm riêng, lịch hẹn quản lý bằng bảng tính, bệnh án giấy. Ba vấn đề chính: thời gian chờ giờ cao điểm khoảng 70 phút, 3% đơn thuốc phải điều chỉnh, và không có nhật ký truy cập do dùng chung tài khoản. Vấn đề cấp bách nhất là pháp lý: kê đơn điện tử bắt buộc từ 01/01/2026 theo Thông tư 26/2025 của Bộ Y tế, trong khi cơ sở 2 chưa đáp ứng.");
}

// 4
{
  const s = content("Vấn đề", "Mục tiêu và chỉ số đánh giá");
  const g = [["≤45′", "thời gian chờ"], ["≤0,5%", "đơn phải điều chỉnh"], ["100%", "truy cập được ghi nhật ký"], ["≤5′", "đơn đến nhà thuốc"], ["1", "hồ sơ cho mỗi bệnh nhân"]];
  g.forEach(([b, l], i) => {
    const x = 0.5 + i * 1.83;
    say(s, b, x, 2.2, 1.75, 1.0, { fontSize: 36, bold: true, color: RED, valign: "bottom" });
    say(s, l, x, 3.3, 1.65, 1.0, { fontSize: 14 });
  });
  s.addShape(pres.shapes.LINE, { x: 0.5, y: 4.6, w: 9.0, h: 0, line: { color: "D9D9D9", width: 1 }, objectName: "Đường kẻ" });
  say(s, "Mỗi mục tiêu gắn với một chỉ số để đánh giá sau triển khai.", 0.5, 4.9, 9.0, 0.9, { fontSize: 16, color: GREY });
  s.addNotes("Nhóm đặt năm mục tiêu, mỗi mục tiêu gắn một chỉ số đo được: thời gian chờ không quá 45 phút, tỷ lệ đơn phải điều chỉnh dưới 0,5%, toàn bộ truy cập hồ sơ được ghi nhật ký, đơn đến nhà thuốc trong 5 phút, và mỗi bệnh nhân có một hồ sơ duy nhất dùng chung cho hai cơ sở.");
}

// 5
{
  const s = content("Vấn đề", "Quy trình khám ngoại trú");
  fit(s, EXP + "BPMN-01-kham-ngoai-tru.png", 0.5, 1.45, 9.0, 3.5, "Sơ đồ quy trình khám");
  const steps = ["Đặt lịch", "Tiếp đón", "Khám", "Kê đơn", "Nhận thuốc"];
  steps.forEach((t, i) => {
    const x = 0.5 + i * 1.84;
    s.addShape(pres.shapes.CHEVRON, { x, y: 5.3, w: 1.78, h: 0.6, fill: { color: i === 3 ? RED : TINT }, line: { color: i === 3 ? RED : TINT }, objectName: "Bước " + t });
    s.addText(t, { isTextBox: true, x: x + 0.2, y: 5.3, w: 1.45, h: 0.6, fontSize: 14, bold: true, color: i === 3 ? "FFFFFF" : DARK, align: "center", valign: "middle", margin: 0 });
  });
  s.addNotes("Quy trình khám ngoại trú được mô hình hóa bằng BPMN, gồm năm bước: đặt lịch, tiếp đón, khám, kê đơn, nhận thuốc. Điểm then chốt nằm ở bước kê đơn: hệ thống kiểm tra dị ứng và tương tác thuốc; nếu có cảnh báo, bác sĩ điều chỉnh đơn trước khi phát hành. Quy trình ngoại lệ cho biến thể được trình bày trong báo cáo.");
}

// 6
pres.addSection({ title: "Thiết kế" });
{
  const s = content("Thiết kế", "Kiến trúc ứng dụng: một cổng liên thông duy nhất");
  box(s, 0.5, 2.6, 2.5, 1.4, "Hệ thống phòng khám\n11 ứng dụng mới", TINT, DARK, "Khối phòng khám");
  box(s, 3.8, 2.6, 2.0, 1.4, "Cổng liên thông", RED, "FFFFFF", "Khối cổng", 17);
  const outs = ["Nhà thuốc nội bộ", "Nhà thuốc đối tác", "Hệ thống đơn thuốc quốc gia"];
  outs.forEach((t, i) => box(s, 6.6, 1.6 + i * 1.25, 2.9, 0.95, t, "FFFFFF", TXT, "Khối " + t, 14));
  arrow(s, 3.0, 3.3, 3.8, 3.3, GREY);
  [2.075, 3.325, 4.575].forEach((y) => arrow(s, 5.8, 3.3, 6.6, y, GREY));
  say(s, "Bổ sung nhà thuốc chỉ cần kết nối vào cổng, không thay đổi hệ thống lõi.", 0.5, 5.4, 9.0, 0.8, { fontSize: 16, color: GREY });
  s.addNotes("Hệ thống mục tiêu gồm 11 ứng dụng mới; hai phần mềm cũ chỉ giữ lại chức năng thu ngân và bảo hiểm y tế. Nguyên tắc quan trọng nhất: mọi đơn thuốc ra bên ngoài, đến nhà thuốc hay hệ thống đơn thuốc quốc gia, đều đi qua một cổng liên thông. Cách làm này giúp kiểm soát tập trung và cho phép bổ sung nhà thuốc mà không thay đổi hệ thống lõi. Sơ đồ ArchiMate chi tiết có trong báo cáo.");
}

// 7
{
  const s = content("Thiết kế", "Hạ tầng: đám mây riêng đặt tại Việt Nam");
  s.addChart(pres.charts.BAR, [{ name: "Điểm", labels: ["Máy chủ tại cơ sở 1", "Đám mây nước ngoài", "Đám mây riêng ở Việt Nam"], values: [3.20, 3.35, 4.30] }], {
    x: 0.5, y: 1.5, w: 9.0, h: 3.2, barDir: "bar", chartColors: ["BFBFBF", "BFBFBF", RED], invertedColors: ["BFBFBF"],
    showValue: true, dataLabelPosition: "outEnd", dataLabelFontSize: 14, dataLabelFontFace: "+mn-lt", dataLabelColor: TXT, dataLabelFormatCode: "0.00",
    catAxisLabelFontSize: 14, catAxisLabelFontFace: "+mn-lt", catAxisLabelColor: TXT, valAxisHidden: true, valAxisMinVal: 0, valAxisMaxVal: 5,
    valGridLine: { style: "none" }, catGridLine: { style: "none" }, showLegend: false, barGapWidthPct: 60, objectName: "Biểu đồ nơi đặt máy chủ",
  });
  say(s, "Điểm đánh giá theo thang 1–5. Tiêu chí quyết định: dữ liệu y tế lưu trong nước và có trung tâm dự phòng.", 0.5, 5.0, 9.0, 1.2, { fontSize: 16, color: GREY });
  s.addNotes("Ba phương án đặt hạ tầng được đánh giá theo các tiêu chí có trọng số: lưu trữ dữ liệu trong nước, khả năng dự phòng, chi phí và năng lực vận hành. Đám mây riêng đặt tại Việt Nam đạt 4,30 điểm. Đám mây nước ngoài không đáp ứng yêu cầu lưu trữ dữ liệu y tế trong nước. Máy chủ tại cơ sở 1 có chi phí thấp nhưng là điểm lỗi duy nhất. Hạ tầng chia vùng bảo mật và có trung tâm dự phòng, thời gian khôi phục tối đa 4 giờ.");
}

// 8
{
  const s = content("Thiết kế", "Bốn quyết định kiến trúc");
  const q = [
    ["Liên thông đơn thuốc", "Cổng liên thông và hàng đợi bền. Mất kết nối thì đơn chờ và gửi lại, không cấp trùng", "4,35"],
    ["Phân quyền truy cập", "Theo vai trò và theo ngữ cảnh: đúng bệnh nhân, đúng cơ sở, đúng ca trực", "4,50"],
    ["Nhật ký truy cập", "Chỉ ghi thêm, các bản ghi liên kết thành chuỗi, lưu trữ không thể xóa", "4,30"],
    ["Lưu trữ đơn thuốc", "Không ghi đè. Mỗi lần điều chỉnh tạo một phiên bản mới", "4,30"],
  ];
  q.forEach(([h, a, sc], i) => {
    const x = 0.5 + (i % 2) * 4.6, y = 1.55 + Math.floor(i / 2) * 2.45;
    say(s, sc, x, y, 1.1, 0.6, { fontSize: 24, bold: true, color: RED });
    say(s, h, x + 1.1, y + 0.05, 3.25, 0.65, { fontSize: 16, bold: true, color: DARK });
    say(s, a, x + 1.1, y + 0.75, 3.25, 1.4, { fontSize: 15 });
  });
  s.addNotes("Bốn quyết định kiến trúc được ghi lại dưới dạng ADR. Mỗi quyết định so sánh hai đến bốn phương án theo năm đến sáu tiêu chí có trọng số. Liên thông đơn thuốc: dùng cổng và hàng đợi bền, mỗi đơn mang mã định danh riêng nên gửi lại không gây cấp trùng. Phân quyền: kết hợp vai trò và ngữ cảnh; trường hợp cấp cứu có cơ chế truy cập khẩn cấp trong 4 giờ, bắt buộc ghi lý do và được rà soát sau. Nhật ký: chỉ ghi thêm, các bản ghi liên kết thành chuỗi nên mọi chỉnh sửa đều bị phát hiện. Đơn thuốc: không ghi đè, mỗi lần điều chỉnh tạo phiên bản mới. Đánh đổi chung là hệ thống phức tạp hơn và đơn đến nhà thuốc chậm vài giây.");
}

// 9
pres.addSection({ title: "Triển khai" });
{
  const s = content("Triển khai", "Lộ trình triển khai 12 tháng");
  s.addShape(pres.shapes.LINE, { x: 0.85, y: 2.35, w: 8.3, h: 0, line: { color: "D9D9D9", width: 3 }, objectName: "Trục thời gian" });
  const ph = [["Tháng 1–4", "Bảo mật và kê đơn điện tử", "Xác thực hai lớp, nhật ký truy cập, kê đơn điện tử có chữ ký số tại hai cơ sở"], ["Tháng 5–8", "Đặt lịch và hợp nhất hồ sơ", "Đặt lịch trực tuyến, tiếp đón bằng mã QR, hợp nhất hồ sơ hai cơ sở"], ["Tháng 9–12", "Liên thông nhà thuốc", "8 nhà thuốc nhận đơn điện tử, ngừng hệ thống cũ"]];
  ph.forEach(([when, head, body], i) => {
    const x = 0.5 + i * 3.05;
    dot(s, x + 0.1, 2.0, 0.7, i === 0 ? RED : "FFFFFF", String(i + 1), i === 0 ? "FFFFFF" : RED);
    if (i > 0) s.addShape(pres.shapes.OVAL, { x: x + 0.1, y: 2.0, w: 0.7, h: 0.7, fill: { type: "none" }, line: { color: RED, width: 2 }, objectName: "Viền chấm " + (i + 1) });
    say(s, when, x, 2.95, 2.85, 0.4, { fontSize: 14, bold: true, color: GREY });
    say(s, head, x, 3.35, 2.85, 0.8, { fontSize: 17, bold: true, color: i === 0 ? RED : DARK });
    say(s, body, x, 4.15, 2.75, 1.4, { fontSize: 14 });
  });
  s.addNotes("Lộ trình 12 tháng gồm ba giai đoạn, mỗi giai đoạn kết thúc với một kết quả sử dụng được. Giai đoạn 1 ưu tiên bảo mật và kê đơn điện tử vì đây là yêu cầu pháp lý. Giai đoạn 2 triển khai đặt lịch và hợp nhất hồ sơ; đặt lịch đứng sau vì cần dữ liệu bệnh nhân đã hợp nhất, tránh trùng hồ sơ. Giai đoạn 3 liên thông tám nhà thuốc và ngừng hệ thống cũ.");
}

// 10
{
  const s = content("Triển khai", "Kiểm chứng: gián đoạn hệ thống đơn thuốc quốc gia");
  const st = [["Hệ thống quốc gia gián đoạn 2 giờ", TINT, DARK], ["Đơn vẫn được phát hành và xếp hàng chờ", TINT, DARK], ["Kết nối phục hồi, mỗi đơn được gửi bù đúng một lần", RED, "FFFFFF"]];
  st.forEach(([t, f, c], i) => {
    box(s, 0.5 + i * 3.1, 1.9, 2.8, 1.4, t, f, c, "Bước thử " + (i + 1), 15);
    if (i < 2) arrow(s, 3.3 + i * 3.1, 2.6, 3.6 + i * 3.1, 2.6, GREY);
  });
  say(s, "7/7", 0.5, 3.8, 2.6, 1.2, { fontSize: 54, bold: true, color: RED, valign: "middle" });
  say(s, "bước kiểm tra đạt trên bản mô phỏng", 2.3, 3.8, 7.2, 1.2, { fontSize: 16, valign: "middle" });
  say(s, "Khi thêm cơ sở 3 và 10 nhà thuốc, các quyết định kiến trúc giữ nguyên, chỉ bổ sung một gói công việc.", 0.5, 5.35, 9.0, 0.8, { fontSize: 15, color: GREY });
  s.addNotes("Kịch bản kiểm chứng: hệ thống đơn thuốc quốc gia gián đoạn hai giờ. Trong thời gian này đơn vẫn được phát hành và nằm trong hàng đợi; khi kết nối phục hồi, mỗi đơn được gửi bù đúng một lần. Cả bảy bước kiểm tra đều đạt. Với tình huống thay đổi giả định, thêm cơ sở 3 và 10 nhà thuốc, các quyết định kiến trúc giữ nguyên, chỉ bổ sung một gói công việc. Ma trận truy vết từ mục tiêu đến hạ tầng có trong báo cáo.");
}

// 11
{
  const s = content("Triển khai", "Bản mô phỏng");
  const a = fit(s, SHOT + "S3-canh-bao-di-ung.png", 0.5, 1.45, 4.4, 4.3, "Màn hình chặn thuốc dị ứng");
  const b = fit(s, SHOT + "S4-gui-lai-idempotent.png", 5.1, 1.45, 4.4, 4.3, "Màn hình bấm cấp thuốc lần hai");
  say(s, "Cảnh báo dị ứng penicillin khi kê Amoxicillin", 0.5, a.y + a.h + 0.15, 4.4, 0.6, { fontSize: 14, color: GREY, align: "center" });
  say(s, "Yêu cầu cấp thuốc lần hai bị từ chối", 5.1, b.y + b.h + 0.15, 4.4, 0.6, { fontSize: 14, color: GREY, align: "center" });
  s.addNotes("Bản mô phỏng minh họa luồng chính và các ngoại lệ. [Có thể chạy demo.] Bên trái: kê Amoxicillin cho bệnh nhân dị ứng penicillin, hệ thống chặn và yêu cầu đổi thuốc. Bên phải: yêu cầu cấp thuốc lần hai cho cùng một đơn bị từ chối. Bản mô phỏng còn có các tình huống từ chối truy cập, truy cập khẩn cấp và phát hiện chỉnh sửa nhật ký. Dữ liệu trong mô phỏng là dữ liệu giả.");
}

// 12
pres.addSection({ title: "Kết luận" });
{
  const s = content("Kết luận", "Kết luận");
  const out = ["Mỗi bệnh nhân một hồ sơ dùng chung hai cơ sở", "Mọi đơn thuốc được kiểm tra trước khi phát hành", "Mọi truy cập hồ sơ được ghi nhật ký không thể sửa"];
  out.forEach((t, i) => { dot(s, 0.5, 1.75 + i * 0.95, 0.55, RED, "✓"); say(s, t, 1.3, 1.75 + i * 0.95, 8.2, 0.55, { fontSize: 20, bold: true, color: DARK, valign: "middle" }); });
  say(s, "Rủi ro lớn nhất là lộ hồ sơ do lạm quyền, được xử lý ngay ở giai đoạn 1.", 0.5, 4.75, 9.0, 0.9, { fontSize: 16, color: GREY });
  say(s, "Xin cảm ơn thầy cô đã lắng nghe.", 0.5, 5.8, 9.0, 0.5, { fontSize: 18, bold: true, color: RED });
  s.addNotes("Kết quả sau 12 tháng: mỗi bệnh nhân có một hồ sơ dùng chung, mọi đơn thuốc được kiểm tra trước khi phát hành, mọi truy cập hồ sơ được ghi nhật ký. Rủi ro lớn nhất là lộ hồ sơ do lạm quyền, vì vậy bảo mật được triển khai ngay giai đoạn 1. Hạn chế: số liệu hiện trạng là giả định, hệ thống bên ngoài mới ở mức mô phỏng, chưa ước tính chi phí chi tiết. Xin cảm ơn thầy cô, nhóm sẵn sàng trả lời câu hỏi.");
}

(async () => {
  await pres.writeFile({ fileName: OUT });
  await applyTheme(OUT, THEME);
  console.log("wrote", OUT);
})();
