"""Build the defense deck on the official HUST 4:3 template (python-pptx)."""
import sys, copy
from pptx import Presentation
from pptx.util import Inches, Pt, Emu
from pptx.dml.color import RGBColor
from pptx.enum.shapes import MSO_SHAPE, MSO_CONNECTOR
from pptx.enum.text import PP_ALIGN, MSO_ANCHOR
from pptx.chart.data import CategoryChartData
from pptx.enum.chart import XL_CHART_TYPE, XL_LABEL_POSITION
from PIL import Image

TPL, OUT = sys.argv[1], sys.argv[2]
ROOT = "/mnt/project-files/ehealth-ea/"
EXP, SHOT = ROOT + "02-models/exports/", ROOT + "04-prototype/screenshots/"
RED, DARK, GOLD = RGBColor(0xC0, 0, 0), RGBColor(0x8B, 0, 0), RGBColor(0xE3, 0x9E, 0x0B)
TXT, GREY, TINT, LINE = RGBColor(0x1F, 0x1F, 0x1F), RGBColor(0x59, 0x59, 0x59), RGBColor(0xF8, 0xE5, 0xE5), RGBColor(0xBF, 0xBF, 0xBF)
WHITE = RGBColor(0xFF, 0xFF, 0xFF)
FONT = "Lato"

prs = Presentation(TPL)
L_CONTENT = prs.slide_layouts[3]   # red band + thin gold line + HUST footer
L_PANEL = prs.slide_layouts[7]     # red left panel
cover, thanks = prs.slides[2], prs.slides[12]

def drop_placeholders(s, keep=(0,)):
    for ph in list(s.placeholders):
        if ph.placeholder_format.idx not in keep:
            ph._element.getparent().remove(ph._element)

def text(s, t, x, y, w, h, size=16, bold=False, color=TXT, align=PP_ALIGN.LEFT, anchor=MSO_ANCHOR.TOP, name=None):
    tb = s.shapes.add_textbox(Inches(x), Inches(y), Inches(w), Inches(h))
    if name: tb.name = name
    tf = tb.text_frame; tf.word_wrap = True
    tf.margin_left = tf.margin_right = tf.margin_top = tf.margin_bottom = 0
    tf.vertical_anchor = anchor
    lines = t if isinstance(t, list) else [t]
    for i, ln in enumerate(lines):
        p = tf.paragraphs[0] if i == 0 else tf.add_paragraph()
        p.alignment = align
        r = p.add_run(); r.text = ln
        f = r.font; f.size = Pt(size); f.bold = bold; f.color.rgb = color; f.name = FONT
    return tb

def shape(s, kind, x, y, w, h, fill, line=None, name=None):
    sh = s.shapes.add_shape(kind, Inches(x), Inches(y), Inches(w), Inches(h))
    if name: sh.name = name
    sh.shadow.inherit = False
    if fill is None: sh.fill.background()
    else: sh.fill.solid(); sh.fill.fore_color.rgb = fill
    if line is None: sh.line.fill.background()
    else: sh.line.color.rgb = line; sh.line.width = Pt(2)
    return sh

def box(s, x, y, w, h, t, fill, fc, size=15, name=None):
    sh = shape(s, MSO_SHAPE.RECTANGLE, x, y, w, h, fill, LINE if fill == WHITE else None, name)
    tf = sh.text_frame; tf.word_wrap = True; tf.vertical_anchor = MSO_ANCHOR.MIDDLE
    tf.margin_left = tf.margin_right = Inches(0.1)
    for i, ln in enumerate(t.split("\n")):
        p = tf.paragraphs[0] if i == 0 else tf.add_paragraph(); p.alignment = PP_ALIGN.CENTER
        r = p.add_run(); r.text = ln; r.font.size = Pt(size); r.font.bold = True; r.font.color.rgb = fc; r.font.name = FONT
    return sh

def dot(s, x, y, d, label, filled=True):
    sh = shape(s, MSO_SHAPE.OVAL, x, y, d, d, RED if filled else WHITE, None if filled else RED, "Chấm " + label)
    tf = sh.text_frame; tf.margin_left = tf.margin_right = tf.margin_top = tf.margin_bottom = 0; tf.vertical_anchor = MSO_ANCHOR.MIDDLE
    p = tf.paragraphs[0]; p.alignment = PP_ALIGN.CENTER
    r = p.add_run(); r.text = label; r.font.size = Pt(16); r.font.bold = True; r.font.color.rgb = WHITE if filled else RED; r.font.name = FONT

def arrow(s, x1, y1, x2, y2):
    c = s.shapes.add_connector(MSO_CONNECTOR.STRAIGHT, Inches(x1), Inches(y1), Inches(x2), Inches(y2))
    c.line.color.rgb = GREY; c.line.width = Pt(2)
    ln = c.line._get_or_add_ln()
    from lxml import etree
    tail = etree.SubElement(ln, "{http://schemas.openxmlformats.org/drawingml/2006/main}tailEnd"); tail.set("type", "triangle")

def hline(s, x, y, w, color=LINE, wt=1):
    c = s.shapes.add_connector(MSO_CONNECTOR.STRAIGHT, Inches(x), Inches(y), Inches(x + w), Inches(y))
    c.line.color.rgb = color; c.line.width = Pt(wt)

def fit(s, path, bx, by, bw, bh, name, align="center"):
    w, h = Image.open(path).size
    r = min(bw / w, bh / h); iw, ih = w * r, h * r
    x = bx if align == "left" else bx + (bw - iw) / 2
    y = by + (bh - ih) / 2
    pic = s.shapes.add_picture(path, Inches(x), Inches(y), Inches(iw), Inches(ih)); pic.name = name
    return x, y, iw, ih

from lxml import etree
A = "{http://schemas.openxmlformats.org/drawingml/2006/main}"
def slidenum(s):
    for ph in s.placeholders:
        if ph.placeholder_format.idx == 12:
            p = ph.text_frame.paragraphs[0]._p
            f = etree.SubElement(p, A + "fld"); f.set("id", "{B6F15528-21DE-4FAA-801E-634DDDAF4B2B}"); f.set("type", "slidenum")
            etree.SubElement(f, A + "t").text = "‹#›"
def content(title, notes):
    s = prs.slides.add_slide(L_CONTENT)
    drop_placeholders(s, keep=(0, 12))
    slidenum(s)
    s.shapes.title.text = title
    s.notes_slide.notes_text_frame.text = notes
    return s

# ---------- cover (template slide 3) ----------
boxes = [sh for sh in cover.shapes if sh.has_text_frame]
def set_runs(tb, lines, size=None):
    tf = tb.text_frame
    p0 = tf.paragraphs[0]; r0 = p0.runs[0]
    rpr = copy.deepcopy(r0._r.find("{http://schemas.openxmlformats.org/drawingml/2006/main}rPr"))
    for p in list(tf.paragraphs)[1:]: p._p.getparent().remove(p._p)
    for r in list(p0.runs)[1:]: r._r.getparent().remove(r._r)
    r0.text = lines[0]
    if size: r0.font.size = Pt(size)
    for ln in lines[1:]:
        p = tf.add_paragraph(); p._p.insert(0, copy.deepcopy(p0._p.find("{http://schemas.openxmlformats.org/drawingml/2006/main}pPr"))) if p0._p.find("{http://schemas.openxmlformats.org/drawingml/2006/main}pPr") is not None else None
        r = p.add_run(); r.text = ln
        if rpr is not None: r._r.insert(0, copy.deepcopy(rpr))
        if size: r.font.size = Pt(size)
title_tb, sub_tb = boxes[0], boxes[1]
set_runs(title_tb, ["Y TẾ ĐIỆN TỬ CHO", "PHÒNG KHÁM NGOẠI TRÚ"], 28)
title_tb.top = Inches(2.1); title_tb.height = Inches(1.3)
set_runs(sub_tb, ["Bài tập lớn Kiến trúc hệ thống thông tin và ứng dụng", "Nhóm [__] · Biến thể C: sửa và thu hồi đơn thuốc", "Bùi Minh Long · Trần Minh Quân · Nguyễn Khánh Lâm", "GVHD: [__]"], 14)
sub_tb.top = Inches(3.65); sub_tb.height = Inches(1.8)
for i, p in enumerate(sub_tb.text_frame.paragraphs): p.space_before = Pt(0 if i == 0 else 6)
cover.notes_slide.notes_text_frame.text = "Kính chào thầy cô. Nhóm gồm ba thành viên: Bùi Minh Long, Trần Minh Quân, Nguyễn Khánh Lâm. Đề tài: thiết kế hệ thống y tế điện tử cho phòng khám ngoại trú. Phần riêng của nhóm là sửa và thu hồi đơn thuốc sau khi đã gửi."

# ---------- 2 team (red panel layout) ----------
s = prs.slides.add_slide(L_PANEL)
drop_placeholders(s, keep=(0,))
s.shapes.title.text = "Phân công thực hiện"
ppl = [("1", "Bùi Minh Long · 20235140", "Hiện trạng, mục tiêu, quy trình nghiệp vụ"), ("2", "Trần Minh Quân · 20235201", "Ứng dụng, dữ liệu, liên thông nhà thuốc, sửa và thu hồi đơn"), ("3", "Nguyễn Khánh Lâm · 20235133", "Hạ tầng, bảo mật, lộ trình, bản mô phỏng")]
for i, (k, n, w) in enumerate(ppl):
    y = 1.35 + i * 1.3
    dot(s, 3.85, y, 0.6, k)
    text(s, n, 4.65, y - 0.02, 5.0, 0.4, 17, True, DARK)
    text(s, w, 4.65, y + 0.4, 5.0, 0.6, 14, False, TXT)
hline(s, 3.85, 5.3, 5.85)
text(s, "Công cụ AI: Claude (Anthropic), hỗ trợ soạn nháp tài liệu và viết mã cho bản mô phỏng. Các quyết định kiến trúc do nhóm thống nhất.", 3.85, 5.5, 5.85, 1.1, 13, False, GREY)
s.notes_slide.notes_text_frame.text = "Mỗi thành viên phụ trách một phần và trình bày phần đó. Long: hiện trạng, mục tiêu, quy trình nghiệp vụ. Quân: ứng dụng, dữ liệu, liên thông nhà thuốc, sửa và thu hồi đơn. Lâm: hạ tầng, bảo mật, lộ trình và bản mô phỏng. Nhóm sử dụng Claude để soạn nháp tài liệu và viết mã mô phỏng; các quyết định kiến trúc do nhóm thảo luận và thống nhất, căn cứ pháp lý được đối chiếu lại với văn bản gốc."

# ---------- 3 ----------
s = content("Hiện trạng và mục tiêu", "Phòng khám An Tâm là tình huống giả định: hai cơ sở, khoảng 500 lượt khám mỗi ngày, mỗi cơ sở dùng một phần mềm riêng, bệnh án giấy. Hiện nay giờ cao điểm chờ khoảng 70 phút, mục tiêu không quá 45 phút. 3% đơn thuốc phải điều chỉnh, mục tiêu dưới 0,5%. Chưa có nhật ký truy cập hồ sơ, mục tiêu mọi lần mở hồ sơ đều được ghi lại. Việc gấp nhất là pháp lý: kê đơn điện tử bắt buộc từ 01/01/2026 theo Thông tư 26/2025 của Bộ Y tế, trong khi cơ sở 2 chưa đáp ứng.")
text(s, "2 cơ sở · 500 lượt khám/ngày · 2 phần mềm riêng · bệnh án giấy", 0.5, 1.1, 9.0, 0.4, 14, False, GREY)
text(s, "Hiện nay", 0.5, 1.6, 4.0, 0.4, 13, True, GREY)
text(s, "Mục tiêu", 0.5, 2.55, 4.0, 0.4, 13, True, RED)
for i, (now, goal, l) in enumerate([("70′", "≤45′", "thời gian chờ giờ cao điểm"), ("3%", "≤0,5%", "đơn thuốc phải điều chỉnh"), ("0", "100%", "lần mở hồ sơ được ghi lại")]):
    x = 0.5 + i * 3.05
    text(s, now, x, 1.85, 2.85, 0.75, 36, True, GREY)
    text(s, goal, x, 2.8, 2.85, 0.8, 40, True, RED)
    text(s, l, x, 3.65, 2.7, 0.7, 15)
shape(s, MSO_SHAPE.RECTANGLE, 0.5, 4.7, 9.0, 1.2, TINT, name="Khối ràng buộc")
text(s, "Kê đơn điện tử bắt buộc từ 01/01/2026, cơ sở 2 chưa đáp ứng.", 0.75, 4.7, 8.5, 1.2, 18, True, DARK, anchor=MSO_ANCHOR.MIDDLE)

# ---------- 5 ----------
s = content("Quy trình khám ngoại trú", "Quy trình khám ngoại trú được mô hình hóa bằng BPMN, gồm năm bước: đặt lịch, tiếp đón, khám, kê đơn, nhận thuốc. Điểm then chốt nằm ở bước kê đơn: hệ thống kiểm tra dị ứng và tương tác thuốc; nếu có cảnh báo, bác sĩ điều chỉnh đơn trước khi phát hành. Trường hợp đơn đã gửi mà cần sửa hoặc thu hồi được trình bày ở trang sau.")
fit(s, EXP + "BPMN-01-kham-ngoai-tru.png", 0.5, 1.1, 9.0, 3.5, "Sơ đồ quy trình khám")
for i, t in enumerate(["Đặt lịch", "Tiếp đón", "Khám", "Kê đơn", "Nhận thuốc"]):
    x = 0.5 + i * 1.84
    sh = shape(s, MSO_SHAPE.CHEVRON, x, 4.9, 1.78, 0.6, RED if i == 3 else TINT, name="Bước " + t)
    text(s, t, x + 0.2, 4.9, 1.45, 0.6, 14, True, WHITE if i == 3 else DARK, PP_ALIGN.CENTER, MSO_ANCHOR.MIDDLE)
text(s, "Đơn chỉ được phát hành sau khi qua kiểm tra dị ứng và tương tác thuốc.", 0.5, 5.8, 9.0, 0.6, 16, False, GREY)

# ---------- 5b: biến thể C ----------
s = content("Sửa và thu hồi đơn thuốc", "Đây là phần riêng của nhóm. Khi đơn đã gửi mà bác sĩ cần sửa hoặc thu hồi, hệ thống xem đơn đã được cấp đến đâu. Chưa cấp: thu hồi, hoặc tạo bản mới thay bản cũ. Đã cấp một phần: dừng phần còn lại, bản mới chỉ gồm phần chưa cấp. Đã cấp hết: không thu hồi được, bác sĩ kê đơn mới nếu cần. Đơn cũ không bị xóa; mỗi lần sửa phải ghi lý do và ký số. Nhà thuốc phải xác nhận đã nhận thay đổi; quá 30 phút chưa xác nhận thì phòng khám gọi điện trực tiếp. Bản mô phỏng có chạy thử cả ba trường hợp.")
cs = [("Chưa cấp thuốc", "Thu hồi, hoặc tạo bản mới thay bản cũ"), ("Đã cấp một phần", "Dừng phần còn lại, bản mới chỉ gồm phần chưa cấp"), ("Đã cấp hết", "Không thu hồi, kê đơn mới nếu cần")]
for i, (h, b) in enumerate(cs):
    x = 0.5 + i * 3.05
    box(s, x, 1.3, 2.85, 0.8, h, RED if i == 1 else TINT, WHITE if i == 1 else DARK, 17, "Trường hợp " + h)
    text(s, b, x + 0.05, 2.25, 2.75, 1.2, 15)
hline(s, 0.5, 3.7, 9.0)
for i, t in enumerate(["Đơn cũ không bị xóa, mỗi lần sửa có lý do và chữ ký", "Nhà thuốc phải xác nhận đã nhận thay đổi", "Quá 30 phút chưa xác nhận thì gọi điện cho nhà thuốc"]):
    y = 3.95 + i * 0.7
    dot(s, 0.5, y, 0.45, "✓")
    text(s, t, 1.15, y, 8.3, 0.45, 16, False, TXT, anchor=MSO_ANCHOR.MIDDLE)

# ---------- 6 ----------
s = content("Kiến trúc ứng dụng: một cổng liên thông", "Hệ thống mục tiêu gồm 11 ứng dụng mới; hai phần mềm cũ chỉ giữ lại chức năng thu ngân và bảo hiểm y tế. Nguyên tắc quan trọng nhất: mọi đơn thuốc ra bên ngoài, đến nhà thuốc hay hệ thống đơn thuốc quốc gia, đều đi qua một cổng liên thông. Cách làm này giúp kiểm soát tập trung và cho phép bổ sung nhà thuốc mà không thay đổi hệ thống lõi. Sơ đồ ArchiMate chi tiết có trong báo cáo.")
box(s, 0.5, 2.4, 2.5, 1.4, "Hệ thống phòng khám\n11 ứng dụng mới", TINT, DARK, 15, "Khối phòng khám")
box(s, 3.8, 2.4, 2.0, 1.4, "Cổng liên thông", RED, WHITE, 17, "Khối cổng")
outs = ["Nhà thuốc nội bộ", "Nhà thuốc đối tác", "Hệ thống đơn thuốc quốc gia"]
for i, t in enumerate(outs):
    box(s, 6.6, 1.4 + i * 1.25, 2.9, 0.95, t, WHITE, TXT, 14, "Khối " + t)
arrow(s, 3.0, 3.1, 3.8, 3.1)
for yy in (1.875, 3.125, 4.375): arrow(s, 5.8, 3.1, 6.6, yy)
text(s, "Bổ sung nhà thuốc chỉ cần kết nối vào cổng, không thay đổi hệ thống lõi.", 0.5, 5.4, 9.0, 0.6, 16, False, GREY)

# ---------- 7 ----------
s = content("Hạ tầng: đám mây riêng tại Việt Nam", "Ba phương án đặt hạ tầng được đánh giá theo các tiêu chí có trọng số: lưu trữ dữ liệu trong nước, khả năng dự phòng, chi phí và năng lực vận hành. Đám mây riêng đặt tại Việt Nam đạt 4,30 điểm. Đám mây nước ngoài không đáp ứng yêu cầu lưu trữ dữ liệu y tế trong nước. Máy chủ tại cơ sở 1 có chi phí thấp nhưng là điểm lỗi duy nhất. Hạ tầng chia vùng bảo mật và có trung tâm dự phòng, thời gian khôi phục tối đa 4 giờ.")
cd = CategoryChartData(); cd.categories = ["Máy chủ tại cơ sở 1", "Đám mây nước ngoài", "Đám mây riêng tại Việt Nam"]; cd.add_series("Điểm", (3.20, 3.35, 4.30))
gf = s.shapes.add_chart(XL_CHART_TYPE.BAR_CLUSTERED, Inches(0.5), Inches(1.2), Inches(9.0), Inches(3.4), cd); gf.name = "Biểu đồ nơi đặt hạ tầng"
ch = gf.chart; ch.has_legend = False; ch.has_title = False; ch.font.name = FONT; ch.font.size = Pt(14); ch.font.color.rgb = TXT
pl = ch.plots[0]; pl.gap_width = 60; pl.has_data_labels = True
dl = pl.data_labels; dl.number_format = '0.00'; dl.number_format_is_linked = False; dl.position = XL_LABEL_POSITION.OUTSIDE_END; dl.font.size = Pt(14)
ser = pl.series[0]
for i in range(3):
    pt = ser.points[i]; pt.format.fill.solid(); pt.format.fill.fore_color.rgb = RED if i == 2 else LINE
va = ch.value_axis; va.visible = False; va.maximum_scale = 5; va.minimum_scale = 0; va.has_major_gridlines = False
ch.category_axis.format.line.fill.background(); ch.category_axis.has_major_gridlines = False
text(s, "Điểm đánh giá theo thang 1–5. Tiêu chí quyết định: dữ liệu y tế lưu trong nước và có trung tâm dự phòng.", 0.5, 4.9, 9.0, 1.0, 16, False, GREY)

# ---------- 8 ----------
s = content("Bốn quyết định kiến trúc", "Bốn quyết định kiến trúc được ghi lại dưới dạng ADR. Mỗi quyết định so sánh hai đến bốn phương án theo năm đến sáu tiêu chí có trọng số. Liên thông đơn thuốc: dùng cổng và hàng đợi bền, mỗi đơn mang mã định danh riêng nên gửi lại không gây cấp trùng. Phân quyền: kết hợp vai trò và ngữ cảnh; trường hợp cấp cứu có cơ chế truy cập khẩn cấp trong 4 giờ, bắt buộc ghi lý do và được rà soát sau. Nhật ký: chỉ ghi thêm, các bản ghi liên kết thành chuỗi nên mọi chỉnh sửa đều bị phát hiện. Đơn thuốc: không ghi đè, mỗi lần điều chỉnh tạo phiên bản mới. Đánh đổi chung là hệ thống phức tạp hơn và đơn đến nhà thuốc chậm vài giây.")
q = [("Liên thông đơn thuốc", "Cổng liên thông và hàng đợi bền. Mất kết nối thì đơn chờ và gửi lại, không cấp trùng", "4,35"),
     ("Phân quyền truy cập", "Theo vai trò và theo ngữ cảnh: đúng bệnh nhân, đúng cơ sở, đúng ca trực", "4,50"),
     ("Nhật ký truy cập", "Chỉ ghi thêm, các bản ghi liên kết thành chuỗi, lưu trữ không thể xóa", "4,30"),
     ("Lưu trữ đơn thuốc", "Không ghi đè. Mỗi lần điều chỉnh tạo một phiên bản mới", "4,30")]
for i, (h, a, sc) in enumerate(q):
    x, y = 0.5 + (i % 2) * 4.6, 1.3 + (i // 2) * 2.4
    text(s, sc, x, y, 1.1, 0.6, 24, True, RED)
    text(s, h, x + 1.1, y + 0.05, 3.25, 0.5, 17, True, DARK)
    text(s, a, x + 1.1, y + 0.6, 3.25, 1.4, 15)
text(s, "Điểm có trọng số, thang 1–5, phương án cao nhất được chọn.", 0.5, 6.15, 9.0, 0.4, 13, False, GREY)

# ---------- 9 ----------
s = content("Lộ trình triển khai 12 tháng", "Lộ trình 12 tháng gồm ba giai đoạn, mỗi giai đoạn kết thúc với một kết quả sử dụng được. Giai đoạn 1 ưu tiên bảo mật và kê đơn điện tử vì đây là yêu cầu pháp lý. Giai đoạn 2 triển khai đặt lịch và hợp nhất hồ sơ; đặt lịch đứng sau vì cần dữ liệu bệnh nhân đã hợp nhất, tránh trùng hồ sơ. Giai đoạn 3 liên thông tám nhà thuốc, đưa vào chức năng sửa và thu hồi đơn có nhà thuốc xác nhận, rồi ngừng hệ thống cũ.")
hline(s, 0.85, 2.05, 8.3, LINE, 3)
ph = [("Tháng 1–4", "Bảo mật và kê đơn điện tử", "Xác thực hai lớp, nhật ký truy cập, kê đơn điện tử có chữ ký số tại hai cơ sở"),
      ("Tháng 5–8", "Đặt lịch và hợp nhất hồ sơ", "Đặt lịch trực tuyến, tiếp đón bằng mã QR, hợp nhất hồ sơ hai cơ sở"),
      ("Tháng 9–12", "Nhà thuốc, sửa và thu hồi đơn", "8 nhà thuốc nhận đơn điện tử, sửa và thu hồi đơn có xác nhận, ngừng hệ thống cũ")]
for i, (when, head, body) in enumerate(ph):
    x = 0.5 + i * 3.05
    dot(s, x + 0.1, 1.7, 0.7, str(i + 1), filled=(i == 0))
    text(s, when, x, 2.65, 2.85, 0.4, 14, True, GREY)
    text(s, head, x, 3.05, 2.85, 0.8, 17, True, RED if i == 0 else DARK)
    text(s, body, x, 3.85, 2.75, 1.4, 14)
text(s, "Yêu cầu pháp lý triển khai trước, tiện ích cho bệnh nhân triển khai sau.", 0.5, 5.7, 9.0, 0.6, 16, False, GREY)

# ---------- 10 ----------
s = content("Kiểm chứng: gián đoạn hệ thống quốc gia", "Kịch bản kiểm chứng: hệ thống đơn thuốc quốc gia gián đoạn hai giờ. Trong thời gian này đơn vẫn được phát hành và nằm trong hàng đợi; khi kết nối phục hồi, mỗi đơn được gửi bù đúng một lần. Cả bảy bước kiểm tra đều đạt. Với tình huống thay đổi giả định, thêm cơ sở 3 và 10 nhà thuốc, các quyết định kiến trúc giữ nguyên, chỉ bổ sung một gói công việc. Ma trận truy vết từ mục tiêu đến hạ tầng có trong báo cáo.")
st = [("Hệ thống quốc gia gián đoạn 2 giờ", TINT, DARK), ("Đơn vẫn được phát hành và xếp hàng chờ", TINT, DARK), ("Kết nối phục hồi, mỗi đơn được gửi bù đúng một lần", RED, WHITE)]
for i, (t, f, c) in enumerate(st):
    box(s, 0.5 + i * 3.1, 1.5, 2.8, 1.4, t, f, c, 15, "Bước thử %d" % (i + 1))
    if i < 2: arrow(s, 3.3 + i * 3.1, 2.2, 3.6 + i * 3.1, 2.2)
text(s, "7/7", 0.5, 3.4, 2.0, 1.2, 54, True, RED, anchor=MSO_ANCHOR.MIDDLE)
text(s, "bước kiểm tra đạt trên bản mô phỏng", 2.4, 3.4, 7.0, 1.2, 16, anchor=MSO_ANCHOR.MIDDLE)
text(s, "Khi thêm cơ sở 3 và 10 nhà thuốc, các quyết định kiến trúc giữ nguyên, chỉ bổ sung một gói công việc.", 0.5, 5.0, 9.0, 0.9, 16, False, GREY)

# ---------- 11 ----------
s = content("Bản mô phỏng", "Bản mô phỏng minh họa luồng chính và các ngoại lệ. [Có thể chạy demo.] Bên trái: kê Amoxicillin cho bệnh nhân dị ứng penicillin, hệ thống chặn và yêu cầu đổi thuốc. Bên phải: yêu cầu cấp thuốc lần hai cho cùng một đơn bị từ chối. Bản mô phỏng còn chạy thử sửa và thu hồi đơn, các tình huống từ chối truy cập, truy cập khẩn cấp và phát hiện chỉnh sửa nhật ký. Dữ liệu trong mô phỏng là dữ liệu giả.")
a = fit(s, SHOT + "S3-canh-bao-di-ung.png", 0.5, 1.1, 4.4, 4.6, "Màn hình chặn thuốc dị ứng")
b = fit(s, SHOT + "S4-gui-lai-idempotent.png", 5.1, 1.1, 4.4, 4.6, "Màn hình cấp thuốc lần hai")
text(s, "Cảnh báo dị ứng penicillin khi kê Amoxicillin", 0.5, a[1] + a[3] + 0.12, 4.4, 0.6, 14, False, GREY, PP_ALIGN.CENTER)
text(s, "Yêu cầu cấp thuốc lần hai bị từ chối", 5.1, b[1] + b[3] + 0.12, 4.4, 0.6, 14, False, GREY, PP_ALIGN.CENTER)

# ---------- 12 ----------
s = content("Kết luận", "Kết quả sau 12 tháng: mỗi bệnh nhân có một hồ sơ dùng chung, mọi đơn thuốc được kiểm tra trước khi phát hành, mọi truy cập hồ sơ được ghi nhật ký. Rủi ro lớn nhất là lộ hồ sơ do lạm quyền, vì vậy bảo mật được triển khai ngay giai đoạn 1. Hạn chế: số liệu hiện trạng là giả định, hệ thống bên ngoài mới ở mức mô phỏng, chưa ước tính chi phí chi tiết. Xin cảm ơn thầy cô, nhóm sẵn sàng trả lời câu hỏi.")
for i, t in enumerate(["Mỗi bệnh nhân một hồ sơ dùng chung hai cơ sở", "Mọi đơn thuốc được kiểm tra trước khi phát hành", "Mọi truy cập hồ sơ được ghi nhật ký không thể sửa"]):
    y = 1.5 + i * 0.95
    dot(s, 0.5, y, 0.55, "✓")
    text(s, t, 1.3, y, 8.2, 0.55, 20, True, DARK, anchor=MSO_ANCHOR.MIDDLE)
text(s, "Rủi ro lớn nhất là lộ hồ sơ do lạm quyền, được xử lý ngay ở giai đoạn 1.", 0.5, 4.6, 9.0, 0.6, 16, False, GREY)
text(s, "Hạn chế: số liệu hiện trạng là giả định, hệ thống bên ngoài mới ở mức mô phỏng.", 0.5, 5.2, 9.0, 0.6, 16, False, GREY)

# ---------- thank you (template 13) ----------
for sh in thanks.shapes:
    if sh.has_text_frame and "THANK" in sh.text_frame.text:
        set_runs(sh, ["XIN CẢM ƠN!"])
thanks.notes_slide.notes_text_frame.text = "Xin cảm ơn thầy cô đã lắng nghe. Nhóm sẵn sàng trả lời câu hỏi."

# ---------- order: cover, new slides, thanks; drop other template slides ----------
sld = prs.slides._sldIdLst
ids = list(sld)
keep_cover, keep_thanks = ids[2], ids[12]
new = ids[13:]
for e in ids: sld.remove(e)
for e in [keep_cover] + new + [keep_thanks]: sld.append(e)
prs.save(OUT)
print("saved", OUT, len(prs.slides))
