const pptxgen = require("pptxgenjs");
const { applyTheme } = require("/root/.claude/skills/synced/2f6dc8ba-0d3d-4608-b6e9-c2d5b6bdb4d7_a855f2eb-7e82-41c8-b97c-901087516b69/pptx/scripts/apply_theme.js");
const sizeOf = (p) => { const b = require("fs").readFileSync(p); return { w: b.readUInt32BE(16), h: b.readUInt32BE(20) }; };

const ROOT = "/mnt/project-files/ehealth-ea/";
const EXP = ROOT + "02-models/exports/";
const SHOT = ROOT + "04-prototype/screenshots/";
const OUT = process.argv[2] || "/tmp/build/v2/Slides-BTL-EHealth-HUST-4x3.pptx";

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

const HDR = { bold: true, color: "FFFFFF", fill: { color: RED }, fontSize: 13 };
const cl = (t, o = {}) => ({ text: t, options: { fontSize: 13, color: TXT, valign: "middle", ...o } });
const BORDER = { type: "solid", pt: 0.5, color: "D9D9D9" };

// 1. Title
pres.addSection({ title: "Mở đầu" });
{
  const s = pres.addSlide({ masterName: "HUST Title", sectionTitle: "Mở đầu" });
  s.addText("Y tế điện tử cho phòng khám ngoại trú", { placeholder: "title", fontSize: 34 });
  s.addText([
    { text: "Thiết kế hệ thống cho Phòng khám Đa khoa An Tâm: đặt lịch, tiếp đón, khám, kê đơn điện tử, gửi đơn tới nhà thuốc, phân quyền và ghi nhật ký truy cập", options: { breakLine: true, paraSpaceAfter: 14 } },
    { text: "Bài tập lớn 2026 · Học phần Kiến trúc hệ thống thông tin và ứng dụng", options: { fontSize: 14, color: "F3C9CD", breakLine: true } },
    { text: "Biến thể [A / B / C] · Nhóm [__] · Giảng viên hướng dẫn: [__]", options: { fontSize: 14, color: "F3C9CD", breakLine: true } },
    { text: "[Họ tên – MSSV] · [Họ tên – MSSV] · [Họ tên – MSSV]", options: { fontSize: 14, color: "F3C9CD" } },
  ], { placeholder: "body" });
  s.addNotes("Em chào thầy cô. Nhóm em gồm ba bạn [đọc tên]. Đề tài của nhóm là thiết kế hệ thống y tế điện tử cho một phòng khám ngoại trú, tức là phòng khám chỉ khám rồi cho về, không nằm viện. Nhóm được giao biến thể [A/B/C].");
}

// 2. Team + AI
{
  const s = content("Mở đầu", "Ai làm phần nào, nhóm dùng AI ra sao");
  s.addTable([
    [{ text: "Thành viên", options: HDR }, { text: "Phụ trách", options: HDR }, { text: "Trình bày", options: HDR }],
    [cl("[Thành viên 1]", { bold: true }), cl("Bối cảnh, mục tiêu, quy trình khám bệnh"), cl("Slide 3–5")],
    [cl("[Thành viên 2]", { bold: true }), cl("Phần mềm và dữ liệu, cách gửi đơn tới nhà thuốc, cách lưu đơn"), cl("Slide 6, 8, 10")],
    [cl("[Thành viên 3]", { bold: true }), cl("Máy chủ, phân quyền, nhật ký, kế hoạch triển khai, rủi ro, bản chạy thử"), cl("Slide 7, 9, 11, 12")],
    [cl("Cả nhóm", { bold: true }), cl("Ghép mô hình, viết báo cáo, chạy chéo 63 bài kiểm thử"), cl("Hỏi đáp")],
  ], { x: 0.5, y: 1.25, w: 9.0, colW: [1.9, 5.4, 1.7], rowH: 0.48, border: BORDER, fill: { color: "FFFFFF" }, objectName: "Bảng phân công" });
  card(s, 0.5, 4.05, 9.0, 2.3, TINT, "Khối công cụ AI");
  s.addText("Công cụ AI duy nhất: Claude (của công ty Anthropic)", { isTextBox: true, x: 0.75, y: 4.2, w: 8.5, h: 0.4, fontSize: 15, bold: true, color: DARK, margin: 0 });
  s.addText(bullets([
    [{ text: "AI làm: ", options: { bold: true } }, { text: "tóm tắt đề, viết nháp tài liệu, viết chương trình vẽ sơ đồ, làm bản chạy thử và bài kiểm thử" }],
    [{ text: "Nhóm làm: ", options: { bold: true } }, { text: "chọn giả định, chốt mọi quyết định thiết kế và thứ tự triển khai, kiểm tra sơ đồ" }],
    [{ text: "Kiểm tra lại: ", options: { bold: true } }, { text: "so điều luật và cách vẽ sơ đồ với nguồn chính thức, bài giảng" }],
  ], { fontSize: 14, color: TXT }), { isTextBox: true, x: 0.75, y: 4.65, w: 8.5, h: 1.6, valign: "top", margin: 0 });
  caption(s, "Chi tiết ở báo cáo mục 1.5 và 1.6");
  s.addNotes("Nhóm chia việc theo ba phần. Bạn thứ nhất lo bối cảnh, mục tiêu và quy trình khám. Bạn thứ hai lo phần mềm, dữ liệu và cách gửi đơn thuốc. Bạn thứ ba lo máy chủ, bảo mật, kế hoạch triển khai và bản chạy thử. Về AI, nhóm chỉ dùng Claude. AI giúp viết nháp và viết chương trình; còn quyết định chọn phương án nào là do nhóm bàn và chốt, và nhóm kiểm tra lại những chỗ AI có thể sai như số hiệu văn bản luật.");
}

// 3. Context
pres.addSection({ title: "Vấn đề và mục tiêu" });
{
  const s = content("Vấn đề và mục tiêu", "Phòng khám hôm nay: giấy tờ và phần mềm rời rạc");
  const stats = [
    ["500", "lượt khám mỗi ngày ở 2 cơ sở; gần một nửa dồn vào 7–10 giờ sáng"],
    ["70′", "bệnh nhân chờ trung bình giờ cao điểm; 60% đến không hẹn trước"],
    ["3%", "đơn thuốc phải sửa; chưa có máy cảnh báo dị ứng, thuốc kỵ nhau"],
    ["0", "dòng ghi lại ai đã xem hồ sơ; nhân viên dùng chung tài khoản"],
  ];
  stats.forEach(([big, lab], i) => {
    const x = 0.5 + (i % 2) * 4.6, y = 1.3 + Math.floor(i / 2) * 1.75;
    card(s, x, y, 4.4, 1.55, TINT, "Thẻ số liệu " + (i + 1));
    s.addText(big, { isTextBox: true, x: x + 0.25, y: y + 0.15, w: 1.6, h: 1.25, fontSize: 44, bold: true, color: RED, valign: "middle", margin: 0 });
    s.addText(lab, { isTextBox: true, x: x + 1.85, y: y + 0.15, w: 2.4, h: 1.25, fontSize: 14, color: TXT, valign: "middle", margin: 0 });
  });
  s.addText([
    { text: "Vì sao phải làm ngay: ", options: { bold: true, color: DARK } },
    { text: "từ 01/01/2026 Bộ Y tế bắt buộc kê đơn điện tử, mà cơ sở 2 vẫn kê đơn bằng tay. Hồ sơ sức khỏe là dữ liệu nhạy cảm, luật bắt buộc phải bảo vệ." },
  ], { isTextBox: true, x: 0.5, y: 4.95, w: 9.0, h: 1.2, fontSize: 15, color: TXT, valign: "top", margin: 0 });
  caption(s, "Phòng khám là giả định của nhóm · 2 cơ sở dùng 2 phần mềm khác nhau · 2 nhà thuốc riêng + 6 nhà thuốc đối tác");
  s.addNotes("Phòng khám An Tâm là phòng khám giả định, có hai cơ sở, mỗi cơ sở dùng một phần mềm khác nhau. Lịch hẹn ghi trên bảng tính, bệnh án vẫn là giấy. Bốn con số trên slide là bốn nỗi đau: đông, chờ lâu, đơn thuốc hay sai, và không biết ai đã xem hồ sơ bệnh nhân. Điều quan trọng nhất là luật: từ đầu năm 2026 bắt buộc kê đơn điện tử, mà cơ sở 2 chưa làm, tức là đang vi phạm. Vì vậy việc này phải làm trước.");
}

// 4. Goals
{
  const s = content("Vấn đề và mục tiêu", "Năm mục tiêu, mỗi mục tiêu đều đo được");
  s.addTable([
    [{ text: "Mục tiêu", options: HDR }, { text: "Đo bằng gì sau khi làm xong", options: HDR }],
    [cl("Bớt phải chờ", { bold: true }), cl("Chờ không quá 45 phút; ít nhất 60% lượt khám có hẹn")],
    [cl("Kê đơn an toàn", { bold: true }), cl("Mọi đơn được máy kiểm tra; đơn phải sửa dưới 0,5%")],
    [cl("Bảo mật hồ sơ", { bold: true }), cl("Mọi lần xem hồ sơ đều được ghi lại; hết tài khoản dùng chung")],
    [cl("Gửi đơn tới nhà thuốc", { bold: true }), cl("95% đơn tới nhà thuốc trong vòng 5 phút")],
    [cl("Một hồ sơ duy nhất", { bold: true }), cl("Mỗi bệnh nhân một hồ sơ, dùng chung cho cả 2 cơ sở")],
  ], { x: 0.5, y: 1.25, w: 9.0, colW: [2.8, 6.2], rowH: 0.4, border: BORDER, objectName: "Bảng mục tiêu" });
  s.addText("Thứ tự xây: làm đúng luật và an toàn trước, làm nhanh tiện sau", { isTextBox: true, x: 0.5, y: 3.9, w: 9, h: 0.35, fontSize: 15, bold: true, color: DARK, margin: 0 });
  const caps = [["1", "Kê đơn an toàn"], ["2", "Phân quyền và ghi nhật ký"], ["3", "Đặt lịch hẹn"], ["4", "Gửi đơn tới nhà thuốc"]];
  caps.forEach(([k, name], i) => {
    const x = 0.5 + i * 2.3, y = 4.4;
    card(s, x, y, 2.1, 1.75, TINT, "Bước " + k);
    s.addShape(pres.shapes.OVAL, { x: x + 0.2, y: y + 0.2, w: 0.5, h: 0.5, fill: { color: RED }, line: { color: RED }, objectName: "Số thứ tự " + k });
    s.addText(k, { isTextBox: true, x: x + 0.2, y: y + 0.2, w: 0.5, h: 0.5, fontSize: 16, bold: true, color: "FFFFFF", align: "center", valign: "middle", margin: 0 });
    s.addText(name, { isTextBox: true, x: x + 0.2, y: y + 0.8, w: 1.75, h: 0.85, fontSize: 15, bold: true, color: TXT, valign: "top", margin: 0 });
  });
  caption(s, "Nguyên tắc số một: an toàn người bệnh trên hết · mọi lần truy cập đều để lại dấu vết · không bao giờ ghi đè dữ liệu khám chữa bệnh");
  s.addNotes("Nhóm đặt năm mục tiêu, và mục tiêu nào cũng có con số để đo, ví dụ chờ không quá 45 phút. Phía dưới là thứ tự xây. Nhóm làm kê đơn an toàn và bảo mật trước, vì đó là yêu cầu của luật và là rủi ro lớn nhất. Đặt lịch hẹn tuy là thứ bệnh nhân thấy rõ nhất, nhưng cần dữ liệu bệnh nhân sạch trước, nên để sau.");
}

// 5. Process
{
  const s = content("Vấn đề và mục tiêu", "Quy trình: từ đặt lịch đến nhận thuốc");
  fit(s, EXP + "BPMN-01-kham-ngoai-tru.png", 0.5, 1.2, 9.0, 3.6, "Sơ đồ quy trình khám ngoại trú");
  const steps = ["Đặt lịch", "Tiếp đón", "Khám", "Kê đơn", "Nhận thuốc"];
  steps.forEach((t, i) => {
    const x = 0.5 + i * 1.84;
    s.addShape(pres.shapes.CHEVRON, { x, y: 5.0, w: 1.78, h: 0.6, fill: { color: i === 3 ? RED : TINT }, line: { color: i === 3 ? RED : TINT }, objectName: "Bước " + t });
    s.addText(t, { isTextBox: true, x: x + 0.2, y: 5.0, w: 1.45, h: 0.6, fontSize: 13, bold: true, color: i === 3 ? "FFFFFF" : DARK, align: "center", valign: "middle", margin: 0 });
  });
  s.addText("Ở bước kê đơn, máy tự kiểm tra dị ứng và thuốc kỵ nhau. Nếu có cảnh báo, bác sĩ phải sửa đơn rồi mới phát hành được.", { isTextBox: true, x: 0.5, y: 5.75, w: 9, h: 0.65, fontSize: 14, color: TXT, valign: "top", margin: 0 });
  caption(s, "Sơ đồ vẽ theo chuẩn BPMN · có thêm sơ đồ riêng cho tình huống bất thường của biến thể");
  s.addNotes("Đây là quy trình khám một lượt, gồm năm bước: đặt lịch, tiếp đón, khám, kê đơn, nhận thuốc. Mỗi làn ngang trên sơ đồ là một người hoặc một bộ phận. Chỗ quan trọng là bước kê đơn: máy kiểm tra bệnh nhân có dị ứng không, các thuốc có kỵ nhau không. Nếu có vấn đề thì quay lại sửa đơn. Nhóm cũng vẽ thêm một sơ đồ cho tình huống bất thường của biến thể được giao.");
}

// 6. Software & data
pres.addSection({ title: "Thiết kế" });
{
  const s = content("Thiết kế", "Phần mềm và dữ liệu: chỉ một cửa ra ngoài");
  fit(s, EXP + "V-APP-1.png", 0.5, 1.2, 9.0, 3.6, "Sơ đồ các phần mềm làm việc với nhau");
  const pts = [["11", "phần mềm mới; 2 phần mềm cũ chỉ còn làm thu tiền và bảo hiểm"], ["1", "cổng duy nhất gửi đơn ra nhà thuốc và lên hệ thống quốc gia"], ["1", "nơi gốc cho mỗi loại dữ liệu; trao đổi theo chuẩn y tế quốc tế"]];
  pts.forEach(([b, t], i) => {
    const x = 0.5 + i * 3.05;
    card(s, x, 5.0, 2.85, 1.35, TINT, "Ý chính " + (i + 1));
    s.addText([{ text: b + " ", options: { fontSize: 24, bold: true, color: RED } }, { text: t, options: { fontSize: 13, color: TXT } }], { isTextBox: true, x: x + 0.15, y: 5.08, w: 2.6, h: 1.2, valign: "middle", margin: 0 });
  });
  caption(s, "Mỗi hộp xanh là một phần mềm, mũi tên là dữ liệu đi từ đâu tới đâu", 6.5);
  s.addNotes("Slide này cho thấy các phần mềm nói chuyện với nhau thế nào. Có 11 phần mềm mới. Hai phần mềm cũ không bỏ hẳn, chỉ giữ lại để thu tiền và làm bảo hiểm. Điểm chính là: mọi đơn thuốc đi ra ngoài, tới nhà thuốc hay lên hệ thống quốc gia, đều phải qua một cổng duy nhất. Như vậy dễ kiểm soát, và thêm nhà thuốc mới thì chỉ cần nối vào cổng, không phải sửa phần mềm bên trong. Mỗi loại dữ liệu chỉ có một nơi gốc, để không có hai bản khác nhau.");
}

// 7. Infra
{
  const s = content("Thiết kế", "Máy chủ: thuê đám mây riêng trong nước");
  fit(s, EXP + "V-TECH-1.png", 0.5, 1.2, 5.6, 3.6, "Sơ đồ máy chủ", "left");
  s.addText(bullets([
    [{ text: "Vùng ngoài: ", options: { bold: true } }, { text: "tường lửa, cổng kiểm soát mọi yêu cầu" }],
    [{ text: "Vùng ứng dụng: ", options: { bold: true } }, { text: "3 máy ảo, đông thì thêm máy" }],
    [{ text: "Vùng dữ liệu: ", options: { bold: true } }, { text: "có bản sao, kho không xóa được" }],
    [{ text: "Vùng bảo mật: ", options: { bold: true } }, { text: "đăng nhập 2 lớp, kiểm tra quyền, chữ ký số" }],
    [{ text: "Dự phòng: ", options: { bold: true } }, { text: "trung tâm thứ hai, sập thì chạy lại trong 4 giờ" }],
  ], { fontSize: 14, color: TXT }), { isTextBox: true, x: 6.3, y: 1.25, w: 3.2, h: 3.5, valign: "top", margin: 0 });
  s.addTable([
    [{ text: "Đặt máy chủ ở đâu", options: HDR }, { text: "Điểm", options: HDR }, { text: "Lý do", options: HDR }],
    [cl("Thuê đám mây riêng tại Việt Nam", { bold: true, color: DARK }), cl("4,30 ✔", { bold: true, color: DARK }), cl("Dữ liệu ở trong nước, có dự phòng")],
    [cl("Thuê đám mây nước ngoài"), cl("3,35"), cl("Luật yêu cầu dữ liệu ở trong nước")],
    [cl("Tự đặt máy tại cơ sở 1"), cl("3,20"), cl("Một chỗ hỏng là dừng; ít người kỹ thuật")],
  ], { x: 0.5, y: 4.95, w: 9.0, colW: [3.9, 1.1, 4.0], rowH: 0.36, border: BORDER, objectName: "Bảng nơi đặt máy chủ" });
  caption(s, "Hai cơ sở chỉ cần máy tính, máy đặt lịch tự động, đầu đọc căn cước · nhà thuốc kết nối qua đường mã hóa");
  s.addNotes("Toàn bộ phần mềm chạy trên đám mây riêng thuê tại Việt Nam. Bên trong chia thành các vùng, giống chia phòng trong một tòa nhà: vùng ngoài để chặn kẻ xấu, vùng ứng dụng chạy phần mềm, vùng dữ liệu, vùng bảo mật. Có thêm một trung tâm dự phòng ở nơi khác. Bảng dưới là ba lựa chọn nơi đặt máy chủ; nhóm chấm điểm và chọn đám mây trong nước vì luật yêu cầu dữ liệu sức khỏe ở trong nước và có dự phòng.");
}

// 8. Decisions
{
  const s = content("Thiết kế", "Bốn quyết định quan trọng nhất");
  s.addTable([
    [{ text: "Câu hỏi", options: HDR }, { text: "Nhóm chọn (điểm)", options: HDR }, { text: "Phương án bị loại", options: HDR }],
    [cl("Gửi đơn tới nhà thuốc thế nào?", { bold: true }), cl("Qua một cổng chung có hàng chờ: nhà thuốc mất mạng thì đơn chờ, có mạng gửi lại, không bao giờ cấp trùng (4,35)"), cl("Gọi thẳng từng nhà thuốc 2,55 · Cho nhà thuốc đọc chung kho dữ liệu 2,90")],
    [cl("Ai được xem gì?", { bold: true }), cl("Theo chức vụ và theo hoàn cảnh: đúng bệnh nhân của mình, đúng cơ sở, đúng ca trực (4,50)"), cl("Chỉ theo chức vụ 2,70 · Chỉ theo hoàn cảnh 3,80")],
    [cl("Ghi nhật ký thế nào?", { bold: true }), cl("Chỉ được thêm, không được sửa; các dòng móc xích nhau; bản lưu không xóa được (4,30)"), cl("Ghi thẳng trong kho dữ liệu 2,75 · Phần mềm giám sát 3,50 · Blockchain 3,10")],
    [cl("Sửa đơn thuốc thế nào?", { bold: true }), cl("Không sửa đè: mỗi lần sửa tạo bản mới, có sổ ghi từng lần cấp thuốc (4,30)"), cl("Sửa đè lên đơn cũ 3,20 · Lưu từng thao tác rồi tính lại 3,75")],
  ], { x: 0.5, y: 1.2, w: 9.0, colW: [2.0, 4.3, 2.7], rowH: 0.78, border: BORDER, objectName: "Bảng bốn quyết định" });
  card(s, 0.5, 5.25, 9.0, 1.1, TINT, "Khối khẩn cấp");
  s.addText([
    { text: "Trường hợp khẩn cấp: ", options: { bold: true, color: DARK } },
    { text: "bác sĩ được mở hồ sơ ngoài quyền trong 4 giờ nếu ghi rõ lý do; người phụ trách bảo vệ dữ liệu kiểm tra lại trong 24 giờ." },
  ], { isTextBox: true, x: 0.75, y: 5.3, w: 8.5, h: 1.0, fontSize: 14, color: TXT, valign: "middle", margin: 0 });
  caption(s, "Điểm: chấm mỗi phương án từ 1 đến 5 theo 5–6 tiêu chí, nhân với mức quan trọng của tiêu chí rồi cộng lại");
  s.addNotes("Đây là bốn câu hỏi khó nhất. Với mỗi câu, nhóm đưa ra vài cách làm, chấm từng cách từ 1 đến 5 theo nhiều tiêu chí, nhân với mức quan trọng rồi cộng lại; cách nào điểm cao nhất thì chọn. Câu một: gửi đơn qua một cổng có hàng chờ, nên nhà thuốc mất mạng thì đơn chỉ chờ chứ không mất, và gửi lại cũng không bị cấp thuốc hai lần. Câu hai: phân quyền vừa theo chức vụ vừa theo hoàn cảnh, ví dụ bác sĩ chỉ xem được bệnh nhân mình đang khám. Câu ba: nhật ký chỉ được thêm, không sửa được, các dòng móc xích nên sửa một dòng là lộ. Câu bốn: không sửa đè đơn thuốc, mỗi lần sửa tạo bản mới. Cái giá phải trả là hệ thống phức tạp hơn và nhà thuốc nhận đơn chậm vài giây. Riêng lúc cấp cứu, bác sĩ có nút khẩn cấp, nhưng phải ghi lý do và sẽ bị kiểm tra lại.");
}

// 9. Roadmap
pres.addSection({ title: "Triển khai và kiểm chứng" });
{
  const s = content("Triển khai và kiểm chứng", "Kế hoạch 12 tháng: đúng luật trước, tiện lợi sau");
  const pl = [
    ["Giai đoạn 1 · tháng 1–4", "Bảo mật và kê đơn điện tử", "Đăng nhập 2 lớp, phân quyền, nhật ký không sửa được; bác sĩ 2 cơ sở kê đơn điện tử có chữ ký số"],
    ["Giai đoạn 2 · tháng 5–8", "Đặt lịch, tiếp đón, gộp hồ sơ", "Đặt lịch qua mạng và tổng đài, quét mã QR hoặc căn cước khi đến, gộp hồ sơ bệnh nhân 2 cơ sở"],
    ["Giai đoạn 3 · tháng 9–12", "Kết nối nhà thuốc", "8 nhà thuốc nhận đơn điện tử, làm phần riêng của biến thể, tắt phần mềm cũ"],
  ];
  pl.forEach(([when, head, body], i) => {
    const x = 0.5 + i * 3.05;
    card(s, x, 1.3, 2.85, 3.7, i === 0 ? RED : TINT, "Giai đoạn " + (i + 1));
    const fg = i === 0 ? "FFFFFF" : TXT, hc = i === 0 ? "FFFFFF" : RED;
    s.addText(when, { isTextBox: true, x: x + 0.2, y: 1.45, w: 2.45, h: 0.35, fontSize: 13, bold: true, color: i === 0 ? "F3C9CD" : GREY, margin: 0 });
    s.addText(head, { isTextBox: true, x: x + 0.2, y: 1.85, w: 2.45, h: 0.95, fontSize: 17, bold: true, color: hc, valign: "top", margin: 0 });
    s.addText(body, { isTextBox: true, x: x + 0.2, y: 2.85, w: 2.45, h: 2.0, fontSize: 14, color: fg, valign: "top", margin: 0 });
  });
  s.addText("Kê đơn điện tử là luật bắt buộc nên làm đầu tiên. Đặt lịch là việc bệnh nhân thấy rõ nhất, nhưng cần hồ sơ bệnh nhân sạch trước, nên làm sau.", { isTextBox: true, x: 0.5, y: 5.25, w: 9, h: 1.0, fontSize: 15, color: TXT, valign: "top", margin: 0 });
  caption(s, "Chia thành 8 gói công việc · cuối mỗi giai đoạn phòng khám đã dùng được phần vừa làm");
  s.addNotes("Kế hoạch kéo dài 12 tháng, chia ba giai đoạn, cuối mỗi giai đoạn phòng khám đã dùng được ngay. Giai đoạn 1 làm bảo mật và kê đơn điện tử, vì đó là luật. Giai đoạn 2 làm đặt lịch, tiếp đón và gộp hồ sơ của hai cơ sở. Giai đoạn 3 nối với các nhà thuốc và tắt phần mềm cũ. Nếu thầy cô hỏi vì sao không làm đặt lịch trước: vì phải gộp hồ sơ bệnh nhân cho sạch thì đặt lịch mới không bị trùng người.");
}

// 10. Verification
{
  const s = content("Triển khai và kiểm chứng", "Kiểm chứng: lần theo yêu cầu và thử sự cố");
  fit(s, EXP + "V-LAY-1.png", 0.5, 1.2, 5.6, 3.4, "Sơ đồ phân tầng", "left");
  card(s, 6.3, 1.25, 3.2, 1.6, RED, "Khối kết quả 7 trên 7");
  s.addText([{ text: "7 / 7", options: { fontSize: 40, bold: true, color: "FFFFFF", breakLine: true } }, { text: "bước đạt khi tắt hệ thống đơn thuốc quốc gia 2 giờ", options: { fontSize: 13, color: "FFFFFF" } }], { isTextBox: true, x: 6.5, y: 1.3, w: 2.85, h: 1.5, valign: "middle", margin: 0 });
  s.addText("Bác sĩ vẫn kê đơn bình thường, đơn nằm chờ; khi hệ thống bật lại, mỗi đơn được gửi bù đúng một lần.", { isTextBox: true, x: 6.3, y: 3.0, w: 3.2, h: 1.6, fontSize: 14, color: TXT, valign: "top", margin: 0 });
  card(s, 0.5, 4.8, 9.0, 1.55, TINT, "Khối lần theo yêu cầu");
  s.addText([
    { text: "Lần theo một yêu cầu: ", options: { bold: true, color: DARK } },
    { text: "mục tiêu “kê đơn an toàn” → chức năng kiểm tra dị ứng → bước kê đơn → phần mềm kê đơn → máy chủ chạy nó.", options: { breakLine: true } },
    { text: "Nếu thêm cơ sở 3 và 10 nhà thuốc: ", options: { bold: true, color: DARK } },
    { text: "không phải đổi quyết định nào, chỉ thêm một gói công việc." },
  ], { isTextBox: true, x: 0.75, y: 4.9, w: 8.5, h: 1.35, fontSize: 14, color: TXT, valign: "middle", margin: 0 });
  caption(s, "Sơ đồ nối từ mục tiêu ở trên cùng xuống máy chủ ở dưới cùng");
  s.addNotes("Làm sao biết thiết kế đúng? Nhóm làm hai việc. Một là lần theo yêu cầu: lấy mục tiêu kê đơn an toàn, đi xuống chức năng kiểm tra dị ứng, xuống bước kê đơn, xuống phần mềm và máy chủ chạy nó; sơ đồ này nối liền từ trên xuống dưới. Hai là thử sự cố: tắt hệ thống đơn thuốc quốc gia hai tiếng. Kết quả bảy trên bảy bước đạt: bác sĩ vẫn kê đơn, đơn nằm chờ, khi hệ thống bật lại thì gửi bù, không đơn nào bị gửi hai lần. Nhóm cũng thử đổi giả định, thêm cơ sở 3 và 10 nhà thuốc, thì không phải đổi quyết định nào.");
}

// 11. Demo
{
  const s = content("Triển khai và kiểm chứng", "Bản chạy thử: một lượt khám trọn vẹn");
  fit(s, SHOT + "S3-canh-bao-di-ung.png", 0.5, 1.2, 3.0, 2.95, "Màn hình cảnh báo dị ứng");
  fit(s, SHOT + "S4-gui-lai-idempotent.png", 0.5, 4.3, 3.0, 2.0, "Màn hình bấm cấp thuốc lần hai");
  s.addText(bullets([
    "Bệnh nhân đặt lịch, nhận mã QR",
    "Lễ tân quét mã QR và căn cước, mở lượt khám",
    "Bác sĩ kê Amoxicillin, máy chặn vì bệnh nhân dị ứng penicillin; đổi thuốc khác, ký số, gửi đi",
    "Dược sĩ cấp thuốc; bấm lần hai cũng không cấp thêm",
    "Người phụ trách bảo vệ dữ liệu xem được ai đã mở hồ sơ",
  ], { fontSize: 14, color: TXT }), { isTextBox: true, x: 3.8, y: 1.25, w: 5.7, h: 3.1, valign: "top", margin: 0 });
  card(s, 3.8, 4.5, 5.7, 1.8, TINT, "Khối tình huống bất thường");
  s.addText([
    { text: "Tình huống bất thường: ", options: { bold: true, color: DARK } },
    { text: "bác sĩ không phụ trách bệnh nhân bị từ chối; bấm khẩn cấp thì xem được nhưng không kê đơn được. Thử sửa lén một dòng nhật ký, hệ thống phát hiện ngay." },
  ], { isTextBox: true, x: 4.0, y: 4.6, w: 5.3, h: 1.6, fontSize: 14, color: TXT, valign: "middle", margin: 0 });
  caption(s, "Bản chạy thử dùng dữ liệu giả và hệ thống bên ngoài giả lập");
  s.addNotes("Nhóm làm một bản chạy thử để thấy thiết kế chạy được. [Có thể mở demo.] Bệnh nhân đặt lịch, nhận mã QR. Lễ tân quét mã. Bác sĩ kê Amoxicillin thì máy chặn lại vì bệnh nhân dị ứng penicillin, bác sĩ đổi thuốc rồi ký. Dược sĩ cấp thuốc, bấm lần hai cũng không cấp thêm. Cuối cùng người phụ trách bảo vệ dữ liệu xem được ai đã mở hồ sơ. Hai tình huống bất thường: bác sĩ không phụ trách thì bị từ chối, và ai sửa lén nhật ký thì bị phát hiện ngay.");
}

// 12. Risks & conclusion
pres.addSection({ title: "Kết luận" });
{
  const s = content("Kết luận", "Rủi ro lớn nhất và kết luận");
  const rs = [
    ["Rủi ro cao nhất", "Lộ hồ sơ sức khỏe do lạm quyền", "Đăng nhập 2 lớp, phân quyền theo hoàn cảnh, theo dõi nút khẩn cấp"],
    ["Rủi ro trung bình", "Mất kết nối với nhà thuốc", "Đơn chờ tới 72 giờ rồi gửi bù"],
    ["Rủi ro trung bình", "Phần mềm cũ khó kết nối", "Chỉ nối phần tối thiểu, chạy song song có hạn"],
    ["Rủi ro trung bình", "Bác sĩ khó chịu vì bị chặn nhầm", "2 tuần chỉ cảnh báo, chưa chặn thật"],
  ];
  rs.forEach(([lvl, risk, fix], i) => {
    const x = 0.5 + (i % 2) * 4.6, y = 1.25 + Math.floor(i / 2) * 1.45;
    card(s, x, y, 4.4, 1.3, TINT, "Rủi ro " + (i + 1));
    s.addText([{ text: lvl, options: { bold: true, color: RED, breakLine: true } }, { text: risk, options: { bold: true, color: TXT, breakLine: true } }, { text: fix, options: { color: TXT } }], { isTextBox: true, x: x + 0.2, y: y + 0.1, w: 4.0, h: 1.1, fontSize: 14, valign: "middle", margin: 0 });
  });
  card(s, 0.5, 4.3, 9.0, 1.4, RED, "Khối kết luận");
  s.addText("Sau 12 tháng: mỗi bệnh nhân một hồ sơ, mỗi đơn thuốc được kiểm tra và gửi đi, mỗi lần xem hồ sơ đều để lại dấu vết không sửa được.", { isTextBox: true, x: 0.75, y: 4.4, w: 8.5, h: 1.2, fontSize: 17, bold: true, color: "FFFFFF", valign: "middle", margin: 0 });
  s.addText("Cảm ơn thầy cô đã lắng nghe. Mời thầy cô đặt câu hỏi.", { isTextBox: true, x: 0.5, y: 5.85, w: 9, h: 0.5, fontSize: 16, bold: true, color: DARK, align: "center", margin: 0 });
  caption(s, "Báo cáo có đủ 8 rủi ro · Hạn chế: số liệu là giả định, hệ thống bên ngoài chỉ giả lập, chưa tính chi phí chi tiết");
  s.addNotes("Bốn rủi ro lớn nhất. Nặng nhất là lộ hồ sơ sức khỏe, nên bảo mật được làm ngay giai đoạn 1. Mất kết nối thì có hàng chờ giữ đơn. Phần mềm cũ khó nối thì chỉ nối phần tối thiểu. Bác sĩ khó chịu vì bị chặn nhầm thì cho chạy thử hai tuần chỉ cảnh báo. Tóm lại, sau 12 tháng mỗi bệnh nhân có một hồ sơ, mỗi đơn được kiểm tra, mỗi lần xem hồ sơ đều có dấu vết. Em cảm ơn thầy cô, mời thầy cô đặt câu hỏi.");
}

(async () => {
  await pres.writeFile({ fileName: OUT });
  await applyTheme(OUT, THEME);
  console.log("wrote", OUT);
})();
