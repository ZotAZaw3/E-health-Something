const pptxgen = require("pptxgenjs");
const { applyTheme } = require("/root/.claude/skills/synced/2f6dc8ba-0d3d-4608-b6e9-c2d5b6bdb4d7_a855f2eb-7e82-41c8-b97c-901087516b69/pptx/scripts/apply_theme.js");
const sizeOf = (p) => { const b = require("fs").readFileSync(p); return { w: b.readUInt32BE(16), h: b.readUInt32BE(20) }; };

const ROOT = "/mnt/project-files/ehealth-ea/";
const EXP = ROOT + "02-models/exports/";
const SHOT = ROOT + "04-prototype/screenshots/";
const OUT = process.argv[2] || "/tmp/build/v3/Slides-BTL-EHealth-HUST-4x3.pptx";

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
    { text: "Bài tập lớn Kiến trúc hệ thống thông tin và ứng dụng, 2026", options: { breakLine: true, paraSpaceAfter: 18 } },
    { text: "Nhóm [__], biến thể [A/B/C]", options: { fontSize: 14, color: "F3C9CD", breakLine: true } },
    { text: "[Họ tên 1]   [Họ tên 2]   [Họ tên 3]", options: { fontSize: 14, color: "F3C9CD", breakLine: true } },
    { text: "Giảng viên hướng dẫn: [__]", options: { fontSize: 14, color: "F3C9CD" } },
  ], { placeholder: "body" });
  s.addNotes("Em chào thầy cô. Nhóm em có ba bạn, em là [tên]. Đề tài của tụi em là thiết kế hệ thống y tế điện tử cho một phòng khám ngoại trú, tức là khám xong cho về, không nằm viện. Nhóm được giao biến thể [A/B/C].");
}

// 2
{
  const s = content("Mở đầu", "Mỗi bạn trình bày phần mình làm");
  const ppl = [["1", "[Họ tên 1]", "Phòng khám đang gặp vấn đề gì, muốn đạt được gì, quy trình khám"], ["2", "[Họ tên 2]", "Phần mềm, dữ liệu, gửi đơn sang nhà thuốc"], ["3", "[Họ tên 3]", "Máy chủ, bảo mật, kế hoạch triển khai, bản chạy thử"]];
  ppl.forEach(([k, name, what], i) => {
    const x = 0.5 + i * 3.05;
    dot(s, x, 1.7, 0.7, RED, k);
    say(s, name, x, 2.6, 2.8, 0.45, { fontSize: 18, bold: true, color: DARK });
    say(s, what, x, 3.1, 2.75, 1.4, { fontSize: 15 });
  });
  say(s, "Nhóm có dùng Claude để viết nháp tài liệu và viết code cho bản chạy thử. Chọn phương án nào là nhóm tự bàn và quyết.", 0.5, 4.7, 9.0, 1.0, { fontSize: 15, color: GREY });
  s.addNotes("Tụi em chia làm ba phần, ai làm phần nào thì trình bày phần đó và trả lời câu hỏi phần đó. Về AI thì nhóm có dùng Claude, chủ yếu để viết nháp và viết code cho bản chạy thử. Còn chọn cách làm nào thì nhóm ngồi bàn với nhau rồi chốt, những chỗ như số hiệu thông tư thì tụi em tự tra lại.");
}

// 3
pres.addSection({ title: "Vấn đề" });
{
  const s = content("Vấn đề", "Phòng khám vẫn chạy bằng giấy, và cơ sở 2 đang vi phạm luật kê đơn điện tử");
  const st = [["70′", "chờ khám giờ cao điểm"], ["3%", "đơn thuốc phải sửa lại"], ["0", "dòng ghi lại ai đã xem hồ sơ"]];
  st.forEach(([b, l], i) => {
    const x = 0.5 + i * 3.05;
    say(s, b, x, 1.9, 2.85, 1.2, { fontSize: 60, bold: true, color: RED, valign: "bottom" });
    say(s, l, x, 3.2, 2.7, 0.8, { fontSize: 16 });
  });
  say(s, "Từ 01/01/2026 Bộ Y tế bắt buộc kê đơn điện tử. Cơ sở 2 vẫn viết đơn bằng tay.", 0.5, 4.9, 9.0, 1.0, { fontSize: 18, bold: true, color: DARK });
  s.addNotes("Phòng khám An Tâm là phòng khám tụi em giả định, có hai cơ sở, khoảng 500 lượt khám mỗi ngày. Mỗi cơ sở dùng một phần mềm riêng, lịch hẹn ghi trên Google Sheet, bệnh án vẫn là giấy. Ba con số này là chuyện hằng ngày ở đó: giờ cao điểm chờ hơn một tiếng, cứ 100 đơn thì 3 đơn phải sửa, và không ai biết ai đã mở hồ sơ bệnh nhân vì nhân viên dùng chung tài khoản. Nhưng lý do phải làm ngay là luật: từ đầu năm nay kê đơn điện tử là bắt buộc, mà cơ sở 2 chưa làm.");
}

// 4
{
  const s = content("Vấn đề", "Nhóm đặt năm mục tiêu, mục tiêu nào cũng có con số để kiểm tra");
  const g = [["45′", "chờ tối đa"], ["0,5%", "đơn phải sửa"], ["100%", "lượt xem hồ sơ được ghi lại"], ["5′", "để đơn tới nhà thuốc"], ["1", "hồ sơ cho mỗi bệnh nhân"]];
  g.forEach(([b, l], i) => {
    const x = 0.5 + i * 1.83;
    say(s, b, x, 2.2, 1.75, 1.0, { fontSize: 36, bold: true, color: RED, valign: "bottom" });
    say(s, l, x, 3.3, 1.65, 1.0, { fontSize: 14 });
  });
  s.addShape(pres.shapes.LINE, { x: 0.5, y: 4.6, w: 9.0, h: 0, line: { color: "D9D9D9", width: 1 }, objectName: "Đường kẻ" });
  say(s, "Nếu sau khi làm xong mà không đạt mấy con số này thì coi như thiết kế chưa ổn.", 0.5, 4.9, 9.0, 0.9, { fontSize: 16, color: GREY });
  s.addNotes("Tụi em không muốn ghi mục tiêu kiểu chung chung như nâng cao chất lượng, nên mục tiêu nào cũng gắn với một con số. Chờ không quá 45 phút. Đơn phải sửa dưới 0,5 phần trăm. Ai mở hồ sơ cũng bị ghi lại. Đơn tới nhà thuốc trong 5 phút. Và mỗi bệnh nhân chỉ có một hồ sơ, dù khám ở cơ sở nào.");
}

// 5
{
  const s = content("Vấn đề", "Lúc bác sĩ kê đơn, máy kiểm tra dị ứng và thuốc kỵ nhau trước khi cho phát hành");
  fit(s, EXP + "BPMN-01-kham-ngoai-tru.png", 0.5, 1.45, 9.0, 3.5, "Sơ đồ quy trình khám");
  const steps = ["Đặt lịch", "Tiếp đón", "Khám", "Kê đơn", "Nhận thuốc"];
  steps.forEach((t, i) => {
    const x = 0.5 + i * 1.84;
    s.addShape(pres.shapes.CHEVRON, { x, y: 5.3, w: 1.78, h: 0.6, fill: { color: i === 3 ? RED : TINT }, line: { color: i === 3 ? RED : TINT }, objectName: "Bước " + t });
    s.addText(t, { isTextBox: true, x: x + 0.2, y: 5.3, w: 1.45, h: 0.6, fontSize: 14, bold: true, color: i === 3 ? "FFFFFF" : DARK, align: "center", valign: "middle", margin: 0 });
  });
  s.addNotes("Đây là quy trình một lượt khám, vẽ bằng BPMN. Đi từ trái sang phải: đặt lịch, tiếp đón, khám, kê đơn, nhận thuốc. Chỗ tụi em muốn thầy cô để ý là bước kê đơn. Bác sĩ kê xong thì máy kiểm tra xem bệnh nhân có dị ứng không, thuốc có kỵ nhau không. Có vấn đề thì quay lại sửa, chưa cho phát hành. Ngoài sơ đồ này nhóm còn vẽ một sơ đồ riêng cho tình huống của biến thể, có trong báo cáo.");
}

// 6
pres.addSection({ title: "Thiết kế" });
{
  const s = content("Thiết kế", "Đơn thuốc đi ra ngoài chỉ qua một cổng duy nhất");
  box(s, 0.5, 2.6, 2.5, 1.4, "Phòng khám\n11 phần mềm mới", TINT, DARK, "Khối phòng khám");
  box(s, 3.8, 2.6, 2.0, 1.4, "Cổng gửi đơn", RED, "FFFFFF", "Khối cổng", 17);
  const outs = ["Nhà thuốc nội bộ", "Nhà thuốc đối tác", "Hệ thống đơn thuốc quốc gia"];
  outs.forEach((t, i) => box(s, 6.6, 1.6 + i * 1.25, 2.9, 0.95, t, "FFFFFF", TXT, "Khối " + t, 14));
  arrow(s, 3.0, 3.3, 3.8, 3.3, GREY);
  [2.075, 3.325, 4.575].forEach((y) => arrow(s, 5.8, 3.3, 6.6, y, GREY));
  say(s, "Thêm nhà thuốc mới thì chỉ nối vào cổng, không phải sửa phần mềm bên trong.", 0.5, 5.4, 9.0, 0.8, { fontSize: 16, color: GREY });
  s.addNotes("Bên trong phòng khám có 11 phần mềm mới, ví dụ đặt lịch, bệnh án, kê đơn. Hai phần mềm cũ không bỏ mà chỉ giữ lại để thu tiền và làm bảo hiểm. Điều quan trọng nhất ở phần này là: đơn thuốc muốn ra ngoài, dù tới nhà thuốc hay lên hệ thống quốc gia, đều phải đi qua một cổng. Nhờ vậy kiểm soát được ai nhận gì, và sau này thêm nhà thuốc thì chỉ việc nối vào cổng. Sơ đồ ArchiMate đầy đủ có trong báo cáo.");
}

// 7
{
  const s = content("Thiết kế", "Máy chủ đặt trên đám mây riêng thuê ở Việt Nam, có thêm một trung tâm dự phòng");
  s.addChart(pres.charts.BAR, [{ name: "Điểm", labels: ["Tự đặt máy ở cơ sở 1", "Đám mây nước ngoài", "Đám mây riêng ở Việt Nam"], values: [3.20, 3.35, 4.30] }], {
    x: 0.5, y: 1.5, w: 9.0, h: 3.2, barDir: "bar", chartColors: ["BFBFBF", "BFBFBF", RED], invertedColors: ["BFBFBF"],
    showValue: true, dataLabelPosition: "outEnd", dataLabelFontSize: 14, dataLabelFontFace: "+mn-lt", dataLabelColor: TXT, dataLabelFormatCode: "0.00",
    catAxisLabelFontSize: 14, catAxisLabelFontFace: "+mn-lt", catAxisLabelColor: TXT, valAxisHidden: true, valAxisMinVal: 0, valAxisMaxVal: 5,
    valGridLine: { style: "none" }, catGridLine: { style: "none" }, showLegend: false, barGapWidthPct: 60, objectName: "Biểu đồ nơi đặt máy chủ",
  });
  say(s, "Điểm chấm từ 1 đến 5. Hai lựa chọn kia thua vì luật muốn dữ liệu sức khỏe nằm trong nước, và đặt máy ở một chỗ thì hỏng là dừng hết.", 0.5, 5.0, 9.0, 1.2, { fontSize: 16, color: GREY });
  s.addNotes("Tụi em cân nhắc ba chỗ đặt máy chủ và chấm điểm theo vài tiêu chí như dữ liệu có nằm trong nước không, có dự phòng không, chi phí bao nhiêu. Đám mây riêng thuê ở Việt Nam được 4,3 điểm, cao nhất. Đám mây nước ngoài vướng luật vì dữ liệu sức khỏe phải ở trong nước. Tự đặt máy ở cơ sở 1 thì rẻ, nhưng máy hỏng là cả phòng khám dừng, mà phòng khám lại ít người kỹ thuật. Bên trong đám mây chia vùng, có trung tâm dự phòng; nếu sập thì trong 4 tiếng chạy lại được.");
}

// 8
{
  const s = content("Thiết kế", "Bốn câu hỏi khó nhất, mỗi câu nhóm chấm điểm vài cách rồi chọn cách cao nhất");
  const q = [
    ["Nhà thuốc mất mạng thì đơn đi đâu?", "Đơn nằm chờ trong hàng đợi, có mạng thì gửi lại, gửi hai lần cũng không cấp trùng", "4,35"],
    ["Ai được xem hồ sơ nào?", "Bác sĩ chỉ xem bệnh nhân mình đang khám, ở cơ sở mình, trong ca trực của mình", "4,50"],
    ["Làm sao biết nhật ký không bị sửa?", "Nhật ký chỉ được ghi thêm, các dòng móc vào nhau, bản lưu không xóa được", "4,30"],
    ["Sửa đơn đã phát hành thì sao?", "Không sửa đè, mỗi lần sửa ra một bản mới, bản cũ vẫn còn", "4,30"],
  ];
  q.forEach(([h, a, sc], i) => {
    const x = 0.5 + (i % 2) * 4.6, y = 1.55 + Math.floor(i / 2) * 2.45;
    say(s, sc, x, y, 1.1, 0.6, { fontSize: 24, bold: true, color: RED });
    say(s, h, x + 1.1, y + 0.05, 3.25, 0.65, { fontSize: 16, bold: true, color: DARK });
    say(s, a, x + 1.1, y + 0.75, 3.25, 1.4, { fontSize: 15 });
  });
  s.addNotes("Phần này tụi em ghi thành bốn quyết định kiến trúc, gọi là ADR. Với mỗi câu hỏi, nhóm đưa ra hai ba cách làm, chấm theo năm sáu tiêu chí có trọng số rồi lấy cách điểm cao nhất. Câu thứ nhất: nhà thuốc mất mạng thì đơn nằm chờ, có mạng gửi lại, và nhờ mỗi đơn có một mã riêng nên gửi hai lần cũng không cấp thuốc hai lần. Câu thứ hai: phân quyền vừa theo chức vụ vừa theo hoàn cảnh. Cấp cứu thì có nút khẩn cấp, mở được 4 tiếng nhưng phải ghi lý do và sẽ bị kiểm tra lại. Câu thứ ba: nhật ký chỉ ghi thêm, mỗi dòng giữ mã của dòng trước, nên ai sửa một dòng là đứt chuỗi. Câu thứ tư: đơn không bao giờ bị sửa đè. Cái giá là hệ thống phức tạp hơn, nhà thuốc nhận đơn chậm vài giây.");
}

// 9
pres.addSection({ title: "Triển khai" });
{
  const s = content("Triển khai", "Làm trong 12 tháng, phần luật bắt buộc làm trước, phần tiện lợi làm sau");
  s.addShape(pres.shapes.LINE, { x: 0.85, y: 2.35, w: 8.3, h: 0, line: { color: "D9D9D9", width: 3 }, objectName: "Trục thời gian" });
  const ph = [["Tháng 1–4", "Bảo mật và kê đơn điện tử", "Đăng nhập hai lớp, ghi nhật ký, bác sĩ cả hai cơ sở kê đơn có chữ ký số"], ["Tháng 5–8", "Đặt lịch và gộp hồ sơ", "Đặt lịch qua mạng, quét mã QR khi đến, gộp hồ sơ hai cơ sở làm một"], ["Tháng 9–12", "Nối với nhà thuốc", "8 nhà thuốc nhận đơn điện tử, tắt phần mềm cũ"]];
  ph.forEach(([when, head, body], i) => {
    const x = 0.5 + i * 3.05;
    dot(s, x + 0.1, 2.0, 0.7, i === 0 ? RED : "FFFFFF", String(i + 1), i === 0 ? "FFFFFF" : RED);
    if (i > 0) s.addShape(pres.shapes.OVAL, { x: x + 0.1, y: 2.0, w: 0.7, h: 0.7, fill: { type: "none" }, line: { color: RED, width: 2 }, objectName: "Viền chấm " + (i + 1) });
    say(s, when, x, 2.95, 2.85, 0.4, { fontSize: 14, bold: true, color: GREY });
    say(s, head, x, 3.35, 2.85, 0.8, { fontSize: 17, bold: true, color: i === 0 ? RED : DARK });
    say(s, body, x, 4.15, 2.75, 1.4, { fontSize: 14 });
  });
  s.addNotes("Kế hoạch là 12 tháng, chia ba đợt, xong đợt nào phòng khám dùng được đợt đó. Đợt một làm bảo mật và kê đơn điện tử, vì đó là luật và cơ sở 2 đang vi phạm. Đợt hai mới làm đặt lịch và gộp hồ sơ. Có thể thầy cô hỏi: đặt lịch là cái bệnh nhân thấy rõ nhất sao không làm trước? Lý do là phải gộp hồ sơ hai cơ sở cho sạch trước, không thì một người có hai mã bệnh nhân, đặt lịch sẽ bị trùng. Đợt ba nối với tám nhà thuốc và tắt phần mềm cũ.");
}

// 10
{
  const s = content("Triển khai", "Tụi em thử tắt hệ thống đơn thuốc quốc gia 2 giờ, không đơn nào bị mất hay gửi trùng");
  const st = [["Hệ thống quốc gia ngừng", TINT, DARK], ["Bác sĩ vẫn kê đơn, đơn nằm chờ", TINT, DARK], ["Hệ thống chạy lại, đơn được gửi bù đúng một lần", RED, "FFFFFF"]];
  st.forEach(([t, f, c], i) => {
    box(s, 0.5 + i * 3.1, 1.9, 2.8, 1.4, t, f, c, "Bước thử " + (i + 1), 15);
    if (i < 2) arrow(s, 3.3 + i * 3.1, 2.6, 3.6 + i * 3.1, 2.6, GREY);
  });
  say(s, "7/7", 0.5, 3.8, 2.6, 1.2, { fontSize: 54, bold: true, color: RED, valign: "middle" });
  say(s, "bước kiểm tra đều đạt khi chạy kịch bản trên bản chạy thử", 2.3, 3.8, 7.2, 1.2, { fontSize: 16, valign: "middle" });
  say(s, "Thử thêm cơ sở 3 và 10 nhà thuốc thì không phải đổi quyết định nào, chỉ thêm một gói việc.", 0.5, 5.35, 9.0, 0.8, { fontSize: 15, color: GREY });
  s.addNotes("Để kiểm tra thiết kế, tụi em giả lập một sự cố: hệ thống đơn thuốc quốc gia ngừng hai tiếng. Trong lúc đó bác sĩ vẫn kê đơn bình thường, đơn nằm chờ trong hàng đợi. Khi hệ thống chạy lại, đơn được gửi bù, mỗi đơn đúng một lần. Kịch bản có bảy bước kiểm tra và cả bảy đều đạt. Nhóm cũng thử đổi giả định, thêm cơ sở thứ ba và mười nhà thuốc, thì thiết kế vẫn giữ nguyên, chỉ thêm việc triển khai. Ngoài ra trong báo cáo có bảng lần theo yêu cầu từ mục tiêu xuống tới máy chủ.");
}

// 11
{
  const s = content("Triển khai", "Trong bản chạy thử, kê thuốc bệnh nhân bị dị ứng thì máy chặn lại ngay");
  const a = fit(s, SHOT + "S3-canh-bao-di-ung.png", 0.5, 1.45, 4.4, 4.3, "Màn hình chặn thuốc dị ứng");
  const b = fit(s, SHOT + "S4-gui-lai-idempotent.png", 5.1, 1.45, 4.4, 4.3, "Màn hình bấm cấp thuốc lần hai");
  say(s, "Kê Amoxicillin cho người dị ứng penicillin", 0.5, a.y + a.h + 0.15, 4.4, 0.6, { fontSize: 14, color: GREY, align: "center" });
  say(s, "Dược sĩ bấm cấp lần hai, không cấp thêm", 5.1, b.y + b.h + 0.15, 4.4, 0.6, { fontSize: 14, color: GREY, align: "center" });
  s.addNotes("Tụi em làm một bản chạy thử để thấy thiết kế chạy được thật. [Nếu được thì mở demo.] Bên trái: bác sĩ kê Amoxicillin cho bệnh nhân dị ứng penicillin, máy chặn lại, bác sĩ đổi thuốc khác rồi mới ký được. Bên phải: dược sĩ bấm cấp thuốc lần thứ hai cho cùng một đơn, hệ thống nhận ra và không cấp thêm. Bản chạy thử còn có cảnh bác sĩ không phụ trách bị từ chối, và cảnh ai đó sửa lén một dòng nhật ký thì bị phát hiện ngay. Dữ liệu trong bản chạy thử là dữ liệu giả.");
}

// 12
pres.addSection({ title: "Kết luận" });
{
  const s = content("Kết luận", "Sau 12 tháng, ai mở hồ sơ bệnh nhân cũng để lại dấu vết không xóa được");
  const out = ["Mỗi bệnh nhân có một hồ sơ", "Đơn nào cũng được máy kiểm tra", "Ai mở hồ sơ cũng bị ghi lại"];
  out.forEach((t, i) => { dot(s, 0.5, 1.75 + i * 0.95, 0.55, RED, "✓"); say(s, t, 1.3, 1.75 + i * 0.95, 8.2, 0.55, { fontSize: 20, bold: true, color: DARK, valign: "middle" }); });
  say(s, "Rủi ro lớn nhất là lộ hồ sơ do có người lạm quyền, nên phần bảo mật được làm ngay trong đợt đầu.", 0.5, 4.75, 9.0, 0.9, { fontSize: 16, color: GREY });
  say(s, "Em cảm ơn thầy cô đã lắng nghe.", 0.5, 5.8, 9.0, 0.5, { fontSize: 18, bold: true, color: RED });
  s.addNotes("Tóm lại, sau 12 tháng mỗi bệnh nhân chỉ có một hồ sơ, đơn nào cũng được máy kiểm tra, và ai mở hồ sơ cũng bị ghi lại. Trong tám rủi ro tụi em liệt kê, nặng nhất là lộ hồ sơ do có người lạm quyền, nên phần bảo mật nằm ngay đợt đầu. Bài còn hạn chế: số liệu là giả định, các hệ thống bên ngoài mới chỉ giả lập, và tụi em chưa tính chi phí chi tiết. Em cảm ơn thầy cô, nhóm em xin nghe câu hỏi.");
}

(async () => {
  await pres.writeFile({ fileName: OUT });
  await applyTheme(OUT, THEME);
  console.log("wrote", OUT);
})();
