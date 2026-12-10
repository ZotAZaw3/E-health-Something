# Sinh bảng Excel phân công kiểm thử và xác thực: python3 build_phan_cong.py . ../../results/06-kiem-chung/PhanCong-KiemThu-XacThuc.xlsx
import sys, re
sys.path.insert(0, sys.argv[1]); from cases import ALL
from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.worksheet.datavalidation import DataValidation
from openpyxl.formatting.rule import CellIsRule
from openpyxl.utils import get_column_letter as L
OUT = sys.argv[2]
F = 'Arial'
HFILL = PatternFill('solid', fgColor='1F4E78'); INFILL = PatternFill('solid', fgColor='FFF2CC')
MCOL = {'TV1': 'DDEBF7', 'TV2': 'E2EFDA', 'TV3': 'FCE4D6', 'Cả nhóm': 'EDE7F6'}
thin = Side(style='thin', color='BFBFBF'); BOX = Border(left=thin, right=thin, top=thin, bottom=thin)
WR = Alignment(wrap_text=True, vertical='top')
wb = Workbook()

def table(ws, r0, headers, rows, widths, input_cols=(), color_col=None):
    for j, h in enumerate(headers, 1):
        c = ws.cell(r0, j, h); c.font = Font(name=F, bold=True, color='FFFFFF'); c.fill = HFILL
        c.alignment = Alignment(wrap_text=True, vertical='center', horizontal='center'); c.border = BOX
    for i, row in enumerate(rows, r0 + 1):
        for j, v in enumerate(row, 1):
            c = ws.cell(i, j, v); c.font = Font(name=F, size=10); c.alignment = WR; c.border = BOX
            if j in input_cols: c.fill = INFILL
            elif color_col and row[color_col - 1] in MCOL: c.fill = PatternFill('solid', fgColor=MCOL[row[color_col - 1]])
    for j, w in enumerate(widths, 1): ws.column_dimensions[L(j)].width = w
    ws.row_dimensions[r0].height = 32
    ws.freeze_panes = ws.cell(r0 + 1, 1)
    ws.auto_filter.ref = f'A{r0}:{L(len(headers))}{r0 + len(rows)}'
    return r0 + len(rows)

def title(ws, t, sub):
    ws['A1'] = t; ws['A1'].font = Font(name=F, bold=True, size=14, color='1F4E78')
    ws['A2'] = sub; ws['A2'].font = Font(name=F, italic=True, size=10, color='595959')

def status_dv(ws, rng, opts='"Chưa làm,Đang làm,Xong,Có vấn đề"'):
    dv = DataValidation(type='list', formula1=opts, allow_blank=True); ws.add_data_validation(dv); dv.add(rng)

# ---------------- Sheet 1: Hướng dẫn ----------------
ws = wb.active; ws.title = 'Hướng dẫn'
title(ws, 'Phân công kiểm thử và xác thực — BTL Kiến trúc hệ thống thông tin, E-Health ngoại trú',
      'Nhóm 3 thành viên (TV1, TV2, TV3). Khớp bảng phân công mục 1.5 của báo cáo. Lập ngày 10/12/2026.')
lines = [
 ('Mục đích', 'Chỉ rõ mỗi thành viên phải kiểm thử (chạy thử bản mẫu) và xác thực (rà soát mô hình, tài liệu) những gì, trên file nào, và thế nào thì được coi là đạt.'),
 ('Kiểm thử là gì', 'Chạy thử bản mẫu (prototype) theo từng ca kiểm thử, so kết quả thật với kết quả mong đợi. Có 63 ca: TV1 19 ca, TV2 26 ca, TV3 18 ca.'),
 ('Xác thực là gì', 'Rà soát sản phẩm thiết kế (catalog mã, mô hình Archi, sơ đồ quy trình, quyết định kiến trúc, ma trận truy vết, sổ rủi ro) xem có đúng, đủ và khớp nhau không.'),
 ('Thứ tự làm', 'Đợt 1: mỗi người tự kiểm phần mình. Đợt 2: kiểm tra chéo (TV1 kiểm phần TV2, TV2 kiểm phần TV3, TV3 kiểm phần TV1) và chạy chéo ca kiểm thử. Đợt 3: cả nhóm cùng kiểm tra toàn bộ trước khi nộp.'),
 ('Các tab', '• Phân công tổng quan: mỗi người làm gì, bao nhiêu việc.\n• Công việc chi tiết: từng việc kiểm thử và xác thực, file cần kiểm, cách làm, tiêu chí đạt.\n• Kiểm thử TV1, TV2, TV3: 63 ca kiểm thử chi tiết.\n• Sự cố và rủi ro: 7 bước thử tình huống hệ thống đơn thuốc quốc gia ngừng; 8 rủi ro và ca kiểm thử chứng minh đối sách.\n• Truy vết yêu cầu: mỗi yêu cầu được ca kiểm thử nào kiểm, ai kiểm.\n• Tổng hợp: số ca đạt, không đạt, chưa chạy (tự tính).\n• Giải thích từ ngữ: nghĩa của các từ viết tắt và thuật ngữ.'),
 ('Ô cần điền', 'Ô nền vàng nhạt là ô để điền: Người thực hiện, Trạng thái, Kết quả thực tế, Đạt/Không đạt, Ngày chạy, Ghi chú. Các ô khác là nội dung có sẵn, không cần sửa.'),
 ('Ví dụ điền', 'Ca TV1-02: Kết quả thực tế = "Trả mã 201, mã QR AN1-7F3K, SMS đã xếp hàng gửi tới ***678"; Đạt/Không đạt = "Đạt"; Ngày chạy = 12/12/2026.'),
 ('Chuẩn bị chạy bản mẫu', 'Cài Node.js bản 18 trở lên. Trong thư mục 07-prototype chạy: node mock-server/server.js, rồi mở http://localhost:4010 và chọn vai trò ở ô góc trên. Mỗi người chạy một bản riêng trên máy mình; ca đầu tiên của mỗi tab là ca làm mới dữ liệu.'),
 ('Chạy tự động', 'Để kiểm tra nhanh cả 63 ca: bật bản mẫu, rồi trong thư mục 05-verification/kiem-thu chạy: python3 run.py (lần chạy ngày 11/11/2026: 63/63 đạt). Chạy tự động không thay việc mỗi người tự bấm và ghi kết quả.'),
 ('Mã HTTP trong kết quả', 'Mỗi lần hệ thống trả lời đều kèm một con số: 200 thành công, 201 tạo mới thành công, 401 chưa đăng nhập, 403 bị từ chối vì không có quyền, 404 không tìm thấy, 409 xung đột (ví dụ trùng giờ), 422 dữ liệu không hợp lệ. Xem thêm tab Giải thích từ ngữ.'),
]
for i, (k, v) in enumerate(lines, 4):
    ws.cell(i, 1, k).font = Font(name=F, bold=True, size=10); ws.cell(i, 1).alignment = WR
    ws.cell(i, 2, v).font = Font(name=F, size=10); ws.cell(i, 2).alignment = WR
    ws.row_dimensions[i].height = max(30, 15 * (v.count('\n') + 1 + len(v) // 110))
ws.column_dimensions['A'].width = 24; ws.column_dimensions['B'].width = 120

# ---------------- Công việc chi tiết ----------------
R = {'TV1': 'TV2', 'TV2': 'TV3', 'TV3': 'TV1', 'Cả nhóm': 'Cả nhóm'}
T = [
 # id, member, đợt, loại, việc, file, cách làm, tiêu chí đạt, liên quan
 ('V1-01','TV1',1,'Xác thực tài liệu','Rà danh mục mã phần Động cơ (Motivation) và Nghiệp vụ','results/02-phan-tich-togaf/catalog.md; báo cáo chương 2–5; rtm.md',
  'Lấy từng mã mục tiêu (G), yêu cầu chức năng (FR), yêu cầu phi chức năng (NFR), quy trình (BP) xuất hiện trong báo cáo và ma trận truy vết, tìm trong catalog.md (Ctrl+F) và so tên.',
  'Không có mã nào được dùng mà chưa định nghĩa; không có hai mã cùng nghĩa; tên trong báo cáo đúng như catalog.','G-01..05, FR, NFR, BP'),
 ('V1-02','TV1',1,'Xác thực mô hình','Kiểm tra 8 sơ đồ Archi phần Động cơ, Chiến lược, Nghiệp vụ','results/03-so-do-nguon/archimate/ehealth-full-model.archimate; view V-MOT-1/2, V-STR-1..3, V-BUS-0..2',
  'Mở file bằng Archi, mở từng view; đối chiếu phần tử với catalog.md; chạy Tools › Validate Model.',
  'Mọi phần tử trong view có trong catalog; ký hiệu và quan hệ đúng bài giảng chương 3, 6, 7; công cụ kiểm tra không báo lỗi (cảnh báo phải giải thích được).','Chương 2, 4, 5 báo cáo'),
 ('V1-03','TV1',1,'Xác thực mô hình','Kiểm tra 4 sơ đồ quy trình BPMN (1 luồng chính, 3 luồng ngoại lệ)','results/03-so-do-nguon/bpmn/*.bpmn; ảnh ở results/04-anh-so-do/bpmn/',
  'Mở từng file bằng Camunda Modeler hoặc trang bpmn.io; xem từng bước, từng nhánh rẽ.',
  'File mở không lỗi; mỗi bước có mã BP-0x.y khớp catalog; mỗi nhánh rẽ có nhãn điều kiện; có điểm bắt đầu và kết thúc; ảnh trong báo cáo giống file gốc.','BP-01..05, BP-06A/B/C'),
 ('V1-04','TV1',1,'Kiểm thử bản mẫu','Chạy 19 ca kiểm thử: đặt lịch, tiếp đón (check-in), biến thể A','Tab "Kiểm thử TV1"; results/07-prototype/',
  'Bật bản mẫu, làm theo cột "Các bước" của từng ca theo thứ tự TV1-01 → TV1-19, ghi kết quả thực tế.',
  '19/19 ca đạt; ca nào không đạt thì ghi rõ hiện tượng vào cột Ghi chú và báo TV3 (người giữ bản mẫu).','FR-01, FR-02, FR-03, FR-A1'),
 ('V1-05','TV1',1,'Kiểm thử bản mẫu','Bấm giờ thời gian check-in một bệnh nhân có hẹn (ca TV1-19)','Tab "Kiểm thử TV1"',
  'Bấm giờ 3 lần, tính từ lúc quét mã QR tới lúc có số thứ tự; lấy trung bình.','Trung bình ≤ 60 giây.','NFR-USB-01'),
 ('V1-06','TV1',1,'Xác thực tài liệu','Kiểm tra căn cứ pháp lý trong báo cáo','Báo cáo mục 3.3',
  'Tra số hiệu, ngày ban hành, tình trạng hiệu lực của từng văn bản trên trang văn bản pháp luật chính thức.','Số hiệu và ngày đúng, văn bản còn hiệu lực; sửa ngay nếu sai.','CON-01..07'),
 ('V2-01','TV2',1,'Xác thực mô hình','Kiểm tra 8 sơ đồ Archi phần Ứng dụng, Dữ liệu, Biến thể','ehealth-full-model.archimate; view V-APP-0..2, V-DATA-1/2, V-VAR-A/B/C; app-catalog.md',
  'Mở từng view trong Archi, đối chiếu thành phần ứng dụng (AC), dịch vụ ứng dụng (AS), đối tượng dữ liệu (DO) với app-catalog.md.',
  'Mọi phần tử có trong catalog; mỗi dịch vụ ứng dụng phục vụ ít nhất một bước nghiệp vụ; không có phần tử đứng một mình không quan hệ.','Chương 6 báo cáo'),
 ('V2-02','TV2',1,'Xác thực truy vết','Rà ma trận truy vết yêu cầu','results/06-kiem-chung/rtm.md; tab "Truy vết yêu cầu"',
  'Với mỗi dòng: tìm từng mã (mục tiêu → yêu cầu → bước quy trình → ứng dụng → hạ tầng → quyết định kiến trúc) trong mô hình Archi; kiểm tra cột "Kiểm chứng" trỏ tới ca kiểm thử có thật.',
  'Ít nhất 3 yêu cầu đi đủ từ mục tiêu tới hạ tầng (đề bắt buộc); 100% mã trong bảng có trong mô hình; mỗi dòng có ca kiểm thử chứng minh.','G-01..05'),
 ('V2-03','TV2',1,'Xác thực tài liệu','Rà quyết định kiến trúc ADR-001 (kiểu tích hợp) và ADR-004 (dữ liệu đơn thuốc)','results/05-adr/ADR-001, ADR-004',
  'Đọc lại từng ADR theo khung: bối cảnh, ít nhất 2 phương án, tiêu chí so sánh, lựa chọn, đánh đổi. Kiểm tra lựa chọn có xuất hiện trong mô hình (ví dụ ND-MessageBroker, DO-OutboxEvent).',
  'Mỗi ADR đủ khung và có ≥ 2 phương án; quyết định khớp mô hình và khớp kết quả kiểm thử TV2-13..17.','ADR-001, ADR-004'),
 ('V2-04','TV2',1,'Kiểm thử bản mẫu','Chạy 26 ca kiểm thử: kê đơn, cấp thuốc, biến thể B và C','Tab "Kiểm thử TV2"',
  'Bật bản mẫu, làm theo thứ tự TV2-01 → TV2-26, ghi kết quả thực tế.','26/26 ca đạt.','FR-04..07, FR-B, FR-C, NFR-DAT-01'),
 ('V2-05','TV2',1,'Kiểm thử bản mẫu','Bấm giờ thời gian kê một đơn 5 thuốc (ca TV2-26)','Tab "Kiểm thử TV2"',
  'Bấm giờ 3 lần từ lúc mở màn kê đơn tới lúc phát hành đơn; lấy trung bình.','Trung bình ≤ 90 giây.','NFR-USB-01'),
 ('V2-06','TV2',1,'Xác thực mô hình','Đối chiếu luồng ngoại lệ biến thể B, C trên bản mẫu với sơ đồ BPMN-02B, 02C','BPMN-02B, BPMN-02C; ca TV2-20..25',
  'Đi từng bước trong sơ đồ, tìm bước tương ứng trên bản mẫu (cùng TV1, người vẽ sơ đồ).','Mỗi bước trong sơ đồ có bước tương ứng trên bản mẫu, cùng thứ tự và cùng kết quả.','BP-06B, BP-06C'),
 ('V3-01','TV3',1,'Xác thực mô hình','Kiểm tra 7 sơ đồ Archi phần Công nghệ và Chuyển đổi','ehealth-full-model.archimate; view V-TECH-0..3, V-MIG-1..3; tech-catalog.md',
  'Mở từng view, đối chiếu nút hạ tầng (ND), dịch vụ hạ tầng (TS), mạng (NW), gói công việc (WP), giai đoạn (PLT) với tech-catalog.md.',
  'Mọi phần tử có trong catalog; mỗi thành phần ứng dụng chạy trên ít nhất một nút hạ tầng; mỗi gói công việc nằm trong một giai đoạn.','Chương 7, 9 báo cáo'),
 ('V3-02','TV3',1,'Xác thực tài liệu','Rà ADR-002 (phân quyền) và ADR-003 (kho lưu vết)','results/05-adr/ADR-002, ADR-003',
  'Đọc theo khung bối cảnh, ≥ 2 phương án, tiêu chí, lựa chọn, đánh đổi; đối chiếu với ca kiểm thử TV3-04..08 (phân quyền) và TV3-16, 17 (chuỗi băm nhật ký).',
  'Mỗi ADR đủ khung; hành vi bản mẫu đúng như ADR mô tả.','ADR-002, ADR-003'),
 ('V3-03','TV3',1,'Chuẩn bị kiểm thử','Giữ bản mẫu chạy được và hướng dẫn TV1, TV2 cài đặt','results/07-prototype/ (README.md, demo.sh, api-trace.txt)',
  'Chạy thử trên máy sạch; chạy bash demo.sh all và so với api-trace.txt; gửi hướng dẫn cho TV1, TV2; sửa bản mẫu khi có ca không đạt.',
  'Cả 3 máy bật được bản mẫu; kết quả demo.sh giống api-trace.txt.','Chương 10 báo cáo'),
 ('V3-04','TV3',1,'Kiểm thử bản mẫu','Chạy 18 ca kiểm thử: phân quyền, truy cập khẩn cấp, nhật ký, sự cố','Tab "Kiểm thử TV3"',
  'Bật bản mẫu, làm theo thứ tự TV3-01 → TV3-18, ghi kết quả thực tế.','18/18 ca đạt.','NFR-SEC-01..03, FR-08, FR-09'),
 ('V3-05','TV3',1,'Kiểm thử tình huống','Chạy lại tình huống bất thường: hệ thống đơn thuốc quốc gia ngừng 2 giờ','results/06-kiem-chung/scenario-outage.sh, scenario-outage-trace.txt; tab "Sự cố và rủi ro"',
  'Bật bản mẫu, chạy bash scenario-outage.sh; so từng bước với kết quả đã lưu.','7/7 bước đạt như bảng ở tab "Sự cố và rủi ro".','PR-01, NFR-AVL-01, ADR-001'),
 ('V3-06','TV3',1,'Xác thực tài liệu','Rà sổ rủi ro','results/06-kiem-chung/risk-register.md; tab "Sự cố và rủi ro"',
  'Kiểm tra từng rủi ro: điểm = xác suất × tác động tính đúng; có đối sách; có liên kết ADR và gói công việc; có người chịu trách nhiệm; có ca kiểm thử chứng minh đối sách.',
  'Đủ 6–8 rủi ro (đề bắt buộc), mỗi rủi ro có đối sách và liên kết; điểm tính đúng.','RSK-01..08'),
 ('V3-07','TV3',1,'Xác thực tài liệu','Rà phân tích khoảng trống và lộ trình','results/02-phan-tich-togaf/gap-roadmap.md; view V-MIG-1..3',
  'Mỗi dòng trong bảng hiện trạng → mục tiêu phải có gói công việc (WP); mỗi gói công việc có trong sơ đồ chuyển đổi.','Không có khoảng trống nào thiếu gói công việc; thứ tự giai đoạn khớp báo cáo chương 9.','WP-01..08, PLT-1..3'),
 ('V3-08','TV3',1,'Kiểm thử bản mẫu','Đo hiệu năng sơ bộ (ca TV3-18)','Tab "Kiểm thử TV3"',
  'Gửi 300 yêu cầu cùng lúc tới bản mẫu, đo thời gian trả lời.','95% yêu cầu trả lời trong ≤ 2 giây.','NFR-PRF-01'),
 ('X-01','TV1',2,'Kiểm tra chéo','TV1 kiểm tra lại phần của TV2 (V2-01..V2-06)','Như các việc V2','Đọc kết quả TV2 ghi, mở lại 3–5 chỗ bất kỳ để tự xem.','Đồng ý với kết luận của TV2, hoặc ghi rõ chỗ không đồng ý.','—'),
 ('X-02','TV2',2,'Kiểm tra chéo','TV2 kiểm tra lại phần của TV3 (V3-01..V3-08)','Như các việc V3','Như X-01.','Như X-01.','—'),
 ('X-03','TV3',2,'Kiểm tra chéo','TV3 kiểm tra lại phần của TV1 (V1-01..V1-06)','Như các việc V1','Như X-01.','Như X-01.','—'),
 ('X-04','Cả nhóm',2,'Kiểm thử bản mẫu','Chạy chéo toàn bộ 63 ca: TV1 chạy tab TV2, TV2 chạy tab TV3, TV3 chạy tab TV1; sau đó chạy tự động python3 run.py','Các tab Kiểm thử; results/../05-verification/kiem-thu/run.py',
  'Mỗi người chạy tab của người khác trên máy mình, ghi vào cột "Người chạy chéo".','63/63 ca đạt ở cả lần chạy tay và lần chạy tự động.','Tất cả yêu cầu'),
 ('N-01','Cả nhóm',3,'Xác thực mô hình','Kiểm tra mô hình Archi tổng hợp','ehealth-full-model.archimate',
  'Mở trong Archi, xem số phần tử, số quan hệ, số view; chạy Validate Model.','385 phần tử, 724 quan hệ, 25 view; không có lỗi; không có phần tử trùng tên.','Phụ lục B, C'),
 ('N-02','Cả nhóm',3,'Xác thực truy vết','Đi theo một yêu cầu từ trên xuống dưới trên view phân tầng','View V-LAY-1, V-LAY-2',
  'Chọn G-02 → FR-05 → bước kê đơn → dịch vụ kiểm tra an toàn thuốc → ứng dụng kê đơn → máy chủ; mỗi người nói phần tầng của mình.','Đi liền mạch không đứt quãng; cả 3 người nói được trong 1 phút.','Mục 10.1'),
 ('N-03','Cả nhóm',3,'Xác thực tình huống','Thảo luận tình huống thay đổi giả định: mở thêm cơ sở 3 và 10 nhà thuốc','results/06-kiem-chung/change-scenario.md mục 2, 3',
  'TV1 nói phần nghiệp vụ, TV2 phần ứng dụng và tích hợp, TV3 phần hạ tầng, lộ trình, rủi ro.','Mỗi người trả lời được theo khung: yêu cầu nào bị chạm → phần tử nào → ADR nào → đánh đổi.','Mục 10.3'),
 ('N-04','Cả nhóm',3,'Xác thực tài liệu','Đối chiếu sản phẩm nộp với yêu cầu của đề','results/README.md; De_BTL_Kien_truc_HTTT_2026.pdf',
  'Đi từng dòng bảng "Đối chiếu với đề".','Đủ 12/12 yêu cầu của đề.','—'),
 ('N-05','Cả nhóm',3,'Xác thực tài liệu','Hoàn thiện báo cáo trước khi xuất PDF','results/01-bao-cao/BaoCao-BTL-EHealth.docx',
  'Sửa các chỗ đánh dấu ⟦BIẾN THỂ⟧ theo biến thể được giao; điền tên, mã số sinh viên; mở Word bấm F9 cập nhật mục lục; xuất PDF.','Không còn chỗ đánh dấu ⟦BIẾN THỂ⟧; có mục lục; 25–35 trang.','—'),
 ('N-06','Cả nhóm',3,'Chuẩn bị bảo vệ','Tập trả lời câu hỏi bảo vệ','results/09-bao-ve/defense-qa.md',
  'Mỗi người tập phần câu hỏi của mình và 4 câu chung; hỏi chéo nhau.','Mỗi câu trả lời ≤ 30 giây, có dẫn tới phần tử hoặc ADR cụ thể.','—'),
]
ws = wb.create_sheet('Công việc chi tiết')
title(ws, 'Công việc kiểm thử và xác thực chi tiết theo thành viên', 'Đợt 1: tự kiểm phần mình · Đợt 2: kiểm tra chéo · Đợt 3: cả nhóm. Ô vàng là ô cần điền.')
hdr = ['Mã việc','Thành viên','Đợt','Loại việc','Công việc','File, sơ đồ cần kiểm','Cách làm','Tiêu chí đạt (kết quả mong đợi)','Liên quan','Người kiểm tra chéo','Hạn','Trạng thái','Ghi chú']
rows = [list(t[:9]) + [R[t[1]], None, 'Chưa làm', None] for t in T]
last = table(ws, 4, hdr, rows, [8,10,6,16,34,34,46,42,18,12,11,12,26], input_cols=(11,12,13), color_col=2)
status_dv(ws, f'L5:L{last}')
for r in range(5, last + 1): ws.cell(r, 11).number_format = 'DD/MM/YYYY'
TASK_LAST = last

# ---------------- Kiểm thử tabs ----------------
HTTP = {'200':'thành công','201':'tạo mới thành công','401':'chưa đăng nhập hoặc mã đăng nhập sai','403':'bị từ chối vì không có quyền',
        '404':'không tìm thấy','409':'xung đột (trùng, vượt hoặc sai trạng thái)','422':'dữ liệu gửi lên không hợp lệ','400':'yêu cầu sai định dạng','503':'hệ thống bên ngoài tạm ngừng'}
def plain(exp):
    codes = []
    for c in re.findall(r'\b(\d{3})\b', exp):
        if c in HTTP and c not in codes: codes.append(c)
    return '; '.join(f'{c} = {HTTP[c]}' for c in codes)
CROSS = {'TV1':'TV3','TV2':'TV1','TV3':'TV2'}
case_sheets = {}
for tv, cs in ALL.items():
    ws = wb.create_sheet(f'Kiểm thử {tv}'); case_sheets[tv] = ws.title
    title(ws, f'Ca kiểm thử của {tv} ({len(cs)} ca)', f'Chạy lần lượt từ trên xuống (ca sau dùng dữ liệu ca trước). Người chạy chéo ở đợt 2: {CROSS[tv]}. Ô vàng là ô cần điền.')
    hdr = ['Mã ca','Tên ca kiểm thử','Màn hình / chức năng','Yêu cầu được kiểm','Mức ưu tiên','Loại ca','Điều kiện trước','Các bước trên giao diện','Dữ liệu thử','Kết quả mong đợi','Ý nghĩa mã trả về','Cách chạy',
           'Người thực hiện','Kết quả thực tế','Đạt / Không đạt','Ngày chạy','Người chạy chéo','Kết quả chạy chéo','Ghi chú']
    rows = [[c['id'], c['title'], c['module'], c['req'], c['prio'], c['kind'], c['pre'], c['ui'], c['data'], c['expected'], plain(c['expected']),
             'Tự bấm và đo tay' if c['manual'] else 'Bấm trên giao diện hoặc chạy tự động', tv, None, None, None, CROSS[tv], None, None] for c in cs]
    last = table(ws, 4, hdr, rows, [8,30,16,16,10,11,22,40,24,44,22,16,10,30,12,11,10,12,24], input_cols=(13,14,15,16,17,18,19))
    dv = DataValidation(type='list', formula1='"Đạt,Không đạt,Bỏ qua"', allow_blank=True); ws.add_data_validation(dv)
    dv.add(f'O5:O{last}'); dv.add(f'R5:R{last}')
    for r in range(5, last + 1): ws.cell(r, 16).number_format = 'DD/MM/YYYY'
    for col in ('O', 'R'):
        ws.conditional_formatting.add(f'{col}5:{col}{last}', CellIsRule(operator='equal', formula=['"Đạt"'], fill=PatternFill('solid', fgColor='C6EFCE')))
        ws.conditional_formatting.add(f'{col}5:{col}{last}', CellIsRule(operator='equal', formula=['"Không đạt"'], fill=PatternFill('solid', fgColor='FFC7CE')))

# ---------------- Sự cố và rủi ro ----------------
ws = wb.create_sheet('Sự cố và rủi ro')
title(ws, 'Kiểm thử tình huống bất thường và kiểm chứng đối sách rủi ro', 'Người phụ trách: TV3. Nguồn: change-scenario.md mục 1.3 và risk-register.md.')
ws['A3'] = 'Phần 1. Hệ thống đơn thuốc quốc gia ngừng 2 giờ trong giờ cao điểm (chạy bash scenario-outage.sh)'; ws['A3'].font = Font(name=F, bold=True, size=11)
steps = [
 (1,'Hệ thống quốc gia ngừng','Phòng khám không bị ảnh hưởng ngay','nationalRxUp: false'),
 (2,'Bác sĩ ký và phát hành đơn','Vẫn phát hành được, bác sĩ không phải chờ; đơn và lệnh gửi đi được lưu cùng lúc','Mã 200, đơn ISSUED (đã phát hành), lệnh gửi QUEUED (đang chờ gửi), bệnh nhân vẫn nhận SMS mã đơn'),
 (3,'Nhà thuốc đối tác tra đơn và cấp thuốc','Tra qua cổng của phòng khám, không cần hệ thống quốc gia','Mã 200 khi tra đơn; mã 201 khi ghi cấp; đơn DISPENSED (đã cấp)'),
 (4,'Theo dõi','Thấy số đơn còn tồn chưa gửi được để cảnh báo','outboxPending: 1 (1 đơn đang chờ gửi)'),
 (5,'Hệ thống quốc gia hoạt động lại','Tự gửi bù, có ghi nhật ký','Đơn SUBMITTED (đã gửi), attempts: 2 (lần thử thứ 2), nhật ký ghi lý do OUTBOX_RETRY'),
 (6,'Việc gửi bù chạy lặp lại','Không gửi trùng','Lần 2: không gửi gì thêm, outboxPending: 0'),
 (7,'Kiểm tra chuỗi nhật ký','Nhật ký còn nguyên, không bị sửa','valid: true (hợp lệ)'),
]
hdr = ['Bước','Việc xảy ra','Kết quả mong đợi theo kiến trúc','Kết quả đã ghi trước (11/2026)','Kết quả lần chạy này','Đạt / Không đạt','Ghi chú']
r0 = 4
for j, h in enumerate(hdr, 1):
    c = ws.cell(r0, j, h); c.font = Font(name=F, bold=True, color='FFFFFF'); c.fill = HFILL; c.alignment = Alignment(wrap_text=True, horizontal='center'); c.border = BOX
for i, s in enumerate(steps, r0 + 1):
    for j, v in enumerate(list(s) + [None, None, None], 1):
        c = ws.cell(i, j, v); c.font = Font(name=F, size=10); c.alignment = WR; c.border = BOX
        if j >= 5: c.fill = INFILL
dv = DataValidation(type='list', formula1='"Đạt,Không đạt"', allow_blank=True); ws.add_data_validation(dv); dv.add(f'F5:F11')
r = 13
ws.cell(r, 1, 'Phần 2. Rủi ro và cách chứng minh đối sách hoạt động (điểm = xác suất × tác động, thang 1–5)').font = Font(name=F, bold=True, size=11)
risks = [
 ('RSK-01','Tài khoản bị chiếm hoặc nhân viên lạm quyền → lộ hồ sơ sức khỏe',15,10,'Xác thực đa yếu tố, phân quyền theo vai trò và ngữ cảnh, cảnh báo','TV3-02, TV3-04, TV3-05, TV3-07, TV3-08, TV3-09, TV1-09','TV3'),
 ('RSK-02','Nhật ký bị sửa, xóa hoặc mất → mất giá trị bằng chứng',10,5,'Chuỗi băm, điểm chốt ký số, lưu trữ không xóa được','TV3-12, TV3-16, TV3-17','TV3'),
 ('RSK-03','Mất kết nối (Internet, đối tác, hệ thống quốc gia)',12,6,'Hàng đợi bền, gửi bù, mã đơn/QR, quy trình giấy dự phòng','TV3-14, TV3-15, phần 1 ở trên, TV2-25 (biến thể B)','TV3'),
 ('RSK-04','Đồng bộ lặp hoặc đơn đã đổi → cấp trùng hoặc cấp theo đơn cũ',10,5,'Khóa chống gửi trùng, chặn cấp vượt, sự kiện đổi đơn có xác nhận','TV2-13, TV2-15, TV2-16, TV2-17, TV2-20, TV2-23, TV2-24','TV2'),
 ('RSK-05','Ghép sai hoặc trùng định danh bệnh nhân khi gộp dữ liệu 2 cơ sở',12,8,'Đối chiếu số căn cước; dưới ngưỡng tin cậy thì người xác minh','TV1-10, TV1-16, TV1-17, TV1-18','TV1'),
 ('RSK-06','Quá tải giờ cao điểm hoặc sự cố trung tâm dữ liệu',8,4,'Mở rộng thêm máy, giới hạn tốc độ, kiểm thử tải','TV3-18','TV3'),
 ('RSK-07','Hệ thống cũ khó tích hợp, nhà cung cấp không hợp tác',12,6,'Chỉ kết nối tối thiểu qua bộ chuyển đổi, điều khoản hợp đồng','Không kiểm thử được trên bản mẫu: xác thực bằng rà soát (việc V3-07)','TV3'),
 ('RSK-08','Bác sĩ, dược sĩ không chấp nhận (phiền, bị chặn nhầm)',12,6,'Thiết kế cùng bác sĩ, đăng nhập một lần, chạy thử 2 tuần','TV1-19, TV2-26 (đo thời gian thao tác)','TV1, TV2'),
]
hdr = ['Mã rủi ro','Rủi ro','Điểm trước đối sách','Điểm còn lại','Đối sách chính','Ca kiểm thử chứng minh','Ai kiểm','Đã chứng minh?','Ghi chú']
r0 = 14
for j, h in enumerate(hdr, 1):
    c = ws.cell(r0, j, h); c.font = Font(name=F, bold=True, color='FFFFFF'); c.fill = HFILL; c.alignment = Alignment(wrap_text=True, horizontal='center'); c.border = BOX
for i, s in enumerate(risks, r0 + 1):
    for j, v in enumerate(list(s) + [None, None], 1):
        c = ws.cell(i, j, v); c.font = Font(name=F, size=10); c.alignment = WR; c.border = BOX
        if j >= 8: c.fill = INFILL
dv2 = DataValidation(type='list', formula1='"Có,Chưa,Một phần"', allow_blank=True); ws.add_data_validation(dv2); dv2.add(f'H15:H22')
for j, w in enumerate([10,34,36,36,30,16,10,14,22], 1): ws.column_dimensions[L(j)].width = w

# ---------------- Truy vết yêu cầu ----------------
ws = wb.create_sheet('Truy vết yêu cầu')
title(ws, 'Mỗi yêu cầu được ca kiểm thử nào kiểm, ai kiểm', 'Lấy từ cột "Yêu cầu được kiểm" của 63 ca. Cột "Số ca đạt" tự tính từ các tab Kiểm thử.')
req = {}
for tv, cs in ALL.items():
    for c in cs:
        for code in [x.strip() for x in c['req'].split(',')]:
            if code and code != '—': req.setdefault(code, []).append((tv, c['id']))
DESC = {'FR-01':'Đặt lịch, xác nhận ngay','FR-02':'Đổi, hủy lịch hẹn','FR-03':'Tiếp đón, check-in, xác minh bảo hiểm y tế','FR-04':'Xem hồ sơ, cảnh báo dị ứng','FR-05':'Kê đơn có kiểm tra an toàn, ký số','FR-06':'Liên thông đơn thuốc quốc gia','FR-07':'Nhà thuốc tra và cấp thuốc','FR-08':'Phân quyền theo vai trò, ngữ cảnh; truy cập khẩn cấp','FR-09':'Xem nhật ký truy cập','FR-10':'Gửi thông báo cho bệnh nhân','FR-A1':'Biến thể A: ghép định danh 2 cơ sở','FR-B1':'Biến thể B: nhà thuốc làm việc khi mất mạng','FR-B2':'Biến thể B: đồng bộ khi có mạng lại','FR-B3':'Biến thể B: chặn cấp trùng khi đồng bộ','FR-C1':'Biến thể C: điều chỉnh đơn có lý do','FR-C2':'Biến thể C: thu hồi đơn theo trạng thái cấp','FR-C3':'Biến thể C: báo nhà thuốc khi đơn thay đổi',
        'NFR-SEC-01':'Xác thực người dùng','NFR-SEC-02':'Chỉ xem được dữ liệu được phép','NFR-SEC-03':'100% truy cập có nhật ký không sửa được','NFR-DAT-01':'Không mất, không trùng dữ liệu cấp thuốc','NFR-AVL-01':'Vẫn hoạt động khi bên ngoài gặp sự cố','NFR-PRF-01':'Tốc độ giờ cao điểm','NFR-USB-01':'Thao tác nhanh, dễ dùng','NFR-INT-01':'Giao tiếp theo chuẩn, báo lỗi rõ',
        'CON-02':'Ràng buộc: chia sẻ dữ liệu tối thiểu','CON-04':'Ràng buộc: thuốc kiểm soát chỉ cấp tại nhà thuốc nội bộ','POL-06':'Chính sách: thuốc kiểm soát','POL-07':'Chính sách: truy cập khẩn cấp','PR-01':'Nguyên tắc: an toàn người bệnh trước tiên','ASSUMP-10':'Giả định: một đơn giao cho một nhà thuốc','ADR-001':'Quyết định: kiểu tích hợp','ADR-003':'Quyết định: kho lưu vết'}
def k(x):
    order = ['FR','NFR','CON','POL','PR','ASSUMP','ADR']
    return (order.index(x.split('-')[0]) if x.split('-')[0] in order else 9, x)
hdr = ['Mã yêu cầu','Nội dung (nói ngắn)','Số ca kiểm','Ca của TV1','Ca của TV2','Ca của TV3','Số ca đạt','Đủ chưa']
rows = []
for code in sorted(req, key=k):
    ids = req[code]; by = {t: ', '.join(i for tt, i in ids if tt == t) for t in ('TV1','TV2','TV3')}
    rows.append([code, DESC.get(code, ''), len(ids), by['TV1'], by['TV2'], by['TV3'], None, None])
last = table(ws, 4, hdr, rows, [14,40,10,26,30,30,10,14])
for r in range(5, last + 1):
    parts = []
    for tv in ('TV1','TV2','TV3'):
        sh = case_sheets[tv]
        parts.append(f"SUMPRODUCT(ISNUMBER(SEARCH(\", \"&$A{r}&\",\",\", \"&'{sh}'!$D$5:$D$40&\",\"))*('{sh}'!$O$5:$O$40=\"Đạt\"))")
    ws.cell(r, 7, '=' + '+'.join(parts))
    ws.cell(r, 8, f'=IF(G{r}=C{r},"Đủ",IF(G{r}=0,"Chưa chạy","Còn thiếu"))')
    ws.cell(r, 3).alignment = Alignment(horizontal='center', vertical='top'); ws.cell(r, 7).alignment = Alignment(horizontal='center', vertical='top')

# ---------------- Tổng hợp ----------------
ws = wb.create_sheet('Tổng hợp', 1)
title(ws, 'Tổng hợp tiến độ (tự tính, không cần sửa)', 'Số liệu cập nhật khi các tab Kiểm thử và Công việc chi tiết được điền.')
hdr = ['Thành viên','Phụ trách (theo mục 1.5 báo cáo)','Số ca kiểm thử','Đạt','Không đạt','Chưa chạy','Tỉ lệ đạt','Số việc được giao','Việc đã xong','Việc có vấn đề']
FOCUS = {'TV1':'Bối cảnh, Động cơ, Chiến lược, Nghiệp vụ, BPMN. Kiểm thử: đặt lịch, tiếp đón, biến thể A',
         'TV2':'Ứng dụng, Dữ liệu, ADR-001, ADR-004, ma trận truy vết. Kiểm thử: kê đơn, cấp thuốc, biến thể B, C',
         'TV3':'Công nghệ, ADR-002, ADR-003, lộ trình, rủi ro, bản mẫu. Kiểm thử: phân quyền, truy cập khẩn cấp, nhật ký, sự cố',
         'Cả nhóm':'Mô hình tổng hợp, view phân tầng, tình huống thay đổi, chạy chéo 63 ca, báo cáo, bảo vệ'}
TL = f"'Công việc chi tiết'!$B$5:$B${TASK_LAST}"; TS = f"'Công việc chi tiết'!$L$5:$L${TASK_LAST}"
rows = []
for m in ('TV1','TV2','TV3','Cả nhóm'):
    rows.append([m, FOCUS[m], None, None, None, None, None, None, None, None])
last = table(ws, 4, hdr, rows + [['Tổng cộng', '', None, None, None, None, None, None, None, None]], [12,60,12,8,11,11,10,14,12,13], color_col=1)
for i, m in enumerate(('TV1','TV2','TV3'), 5):
    sh = case_sheets[m]
    ws.cell(i, 3, f"=COUNTA('{sh}'!$A$5:$A$40)")
    ws.cell(i, 4, f"=COUNTIF('{sh}'!$O$5:$O$40,\"Đạt\")")
    ws.cell(i, 5, f"=COUNTIF('{sh}'!$O$5:$O$40,\"Không đạt\")")
    ws.cell(i, 6, f"=C{i}-D{i}-E{i}")
for i, m in enumerate(('TV1','TV2','TV3','Cả nhóm'), 5):
    if m == 'Cả nhóm':
        ws.cell(i, 3, '=C5+C6+C7'); ws.cell(i, 4, "=COUNTIF('Kiểm thử TV1'!$R$5:$R$40,\"Đạt\")+COUNTIF('Kiểm thử TV2'!$R$5:$R$40,\"Đạt\")+COUNTIF('Kiểm thử TV3'!$R$5:$R$40,\"Đạt\")")
        ws.cell(i, 5, "=COUNTIF('Kiểm thử TV1'!$R$5:$R$40,\"Không đạt\")+COUNTIF('Kiểm thử TV2'!$R$5:$R$40,\"Không đạt\")+COUNTIF('Kiểm thử TV3'!$R$5:$R$40,\"Không đạt\")")
        ws.cell(i, 6, f'=C{i}-D{i}-E{i}')
    ws.cell(i, 7, f'=IF(C{i}=0,0,D{i}/C{i})')
    ws.cell(i, 8, f'=COUNTIF({TL},A{i})'); ws.cell(i, 9, f'=COUNTIFS({TL},A{i},{TS},"Xong")'); ws.cell(i, 10, f'=COUNTIFS({TL},A{i},{TS},"Có vấn đề")')
t = 9
for col in 'CDEF': ws[f'{col}{t}'] = f'=SUM({col}5:{col}7)'
ws[f'G{t}'] = f'=IF(C{t}=0,0,D{t}/C{t})'
for col in 'HIJ': ws[f'{col}{t}'] = f'=SUM({col}5:{col}8)'
for r in range(5, t + 1):
    ws.cell(r, 7).number_format = '0%'
    for c in range(3, 11): ws.cell(r, c).alignment = Alignment(horizontal='center', vertical='top')
for c in range(1, 11): ws.cell(t, c).font = Font(name=F, bold=True, size=10)
ws['A11'] = 'Ghi chú: dòng "Cả nhóm" đếm kết quả lần chạy chéo (cột "Kết quả chạy chéo" ở 3 tab Kiểm thử), không cộng vào dòng Tổng cộng số ca. Tổng 63 ca = 19 + 26 + 18, khớp mục 1.5 của báo cáo.'
ws['A11'].font = Font(name=F, italic=True, size=9, color='595959')
ws.auto_filter.ref = None

# ---------------- Phân công tổng quan ----------------
ws = wb.create_sheet('Phân công tổng quan', 1)
title(ws, 'Mỗi thành viên kiểm thử và xác thực những gì', 'Khớp bảng phân công mục 1.5 báo cáo. Điền họ tên, mã số sinh viên vào cột B.')
hdr = ['Thành viên','Họ tên, MSSV','Phần thiết kế phụ trách','Kiểm thử bản mẫu (số ca, nội dung)','Xác thực mô hình và tài liệu','Kiểm thử tình huống, rủi ro','Kiểm tra chéo phần của','Mã việc']
rows = [
 ['TV1', None, 'Bối cảnh, giả định, các bên liên quan, Động cơ (Pha A), Chiến lược, Nghiệp vụ (Pha B), sơ đồ quy trình BPMN',
  '19 ca (TV1-01..19): đặt lịch, đổi/hủy lịch, check-in, xác minh bảo hiểm, biến thể A ghép định danh; bấm giờ check-in ≤ 60 giây',
  'Catalog mã Động cơ và Nghiệp vụ; 8 view V-MOT, V-STR, V-BUS; 4 sơ đồ BPMN; căn cứ pháp lý mục 3.3',
  'Rủi ro RSK-05 (ghép sai định danh), RSK-08 (người dùng không chấp nhận)','TV2','V1-01..06, X-01'],
 ['TV2', None, 'Ứng dụng và Dữ liệu (Pha C), ADR-001, ADR-004, ma trận truy vết',
  '26 ca (TV2-01..26): hồ sơ, kê đơn có kiểm tra dị ứng, ký số, liên thông, nhà thuốc cấp thuốc, chống cấp trùng, thuốc kiểm soát, biến thể B và C; bấm giờ kê đơn ≤ 90 giây',
  '8 view V-APP, V-DATA, V-VAR; ma trận truy vết; ADR-001, ADR-004; khớp biến thể B, C với BPMN',
  'Rủi ro RSK-04 (cấp trùng, cấp theo đơn cũ)','TV3','V2-01..06, X-02'],
 ['TV3', None, 'Công nghệ (Pha D), ADR-002, ADR-003, khoảng trống và lộ trình (Pha E–F), rủi ro, bản mẫu',
  '18 ca (TV3-01..18): đăng nhập, phân quyền theo vai trò và ngữ cảnh, truy cập khẩn cấp, nhật ký và chuỗi băm, sự cố hệ thống đơn thuốc quốc gia, hiệu năng',
  '7 view V-TECH, V-MIG; ADR-002, ADR-003; khoảng trống và lộ trình; giữ bản mẫu chạy được',
  'Tình huống hệ thống quốc gia ngừng (7 bước); sổ rủi ro 8 mục; RSK-01, 02, 03, 06, 07','TV1','V3-01..08, X-03'],
 ['Cả nhóm', None, 'Ghép mô hình Archi tổng hợp, view phân tầng, tình huống thay đổi, báo cáo, slide, bảo vệ',
  'Chạy chéo toàn bộ 63 ca, rồi chạy tự động run.py','Mô hình tổng hợp 385 phần tử, 25 view; view phân tầng V-LAY; đối chiếu yêu cầu đề; hoàn thiện báo cáo',
  'Tình huống thay đổi giả định: mở cơ sở 3 và 10 nhà thuốc','—','X-04, N-01..06'],
]
table(ws, 4, hdr, rows, [11,20,34,46,40,32,14,16], input_cols=(2,), color_col=1)
ws.auto_filter.ref = None

# ---------------- Giải thích từ ngữ ----------------
ws = wb.create_sheet('Giải thích từ ngữ')
title(ws, 'Giải thích từ viết tắt và thuật ngữ', 'Dùng khi trình bày; nên đọc tên đầy đủ thay cho chữ viết tắt.')
G = [
 ('TV1, TV2, TV3','Thành viên 1, 2, 3 của nhóm'),('MSSV','Mã số sinh viên'),
 ('Bản mẫu (prototype, mock)','Phần mềm chạy thử giả lập hệ thống, dùng để minh họa và kiểm thử; không phải hệ thống thật'),
 ('Ca kiểm thử','Một tình huống thử: điều kiện trước, các bước làm, dữ liệu thử, kết quả mong đợi'),
 ('Kiểm thử / xác thực','Kiểm thử: chạy thử phần mềm. Xác thực: rà soát thiết kế, tài liệu xem đúng, đủ, khớp nhau'),
 ('Archi, view','Archi là phần mềm vẽ mô hình kiến trúc theo chuẩn ArchiMate; view là một sơ đồ trong mô hình'),
 ('BPMN','Ký hiệu chuẩn để vẽ sơ đồ quy trình nghiệp vụ'),('TOGAF','Khung phương pháp xây dựng kiến trúc doanh nghiệp, chia thành các pha A, B, C, D, E, F'),
 ('ADR','Bản ghi quyết định kiến trúc: so sánh các phương án, chọn một, nêu lý do và đánh đổi'),
 ('Ma trận truy vết (RTM)','Bảng nối mỗi yêu cầu với phần tử ở từng tầng (nghiệp vụ, ứng dụng, hạ tầng) và cách kiểm chứng'),
 ('G-, FR-, NFR-','Mã mục tiêu (Goal); yêu cầu chức năng (hệ thống phải làm gì); yêu cầu phi chức năng (làm tốt tới mức nào: bảo mật SEC, dữ liệu DAT, sẵn sàng AVL, hiệu năng PRF, dễ dùng USB, tích hợp INT)'),
 ('CON-, PR-, POL-, ASSUMP-','Mã ràng buộc; nguyên tắc; chính sách phân quyền; giả định'),
 ('BP-, AC-, AS-, DO-','Mã quy trình nghiệp vụ; thành phần ứng dụng; dịch vụ ứng dụng; đối tượng dữ liệu'),
 ('ND-, TS-, NW-','Mã nút hạ tầng (máy chủ, cụm máy); dịch vụ hạ tầng; mạng'),
 ('GAP-, WP-, PLT-','Mã khoảng trống giữa hiện trạng và mục tiêu; gói công việc; giai đoạn chuyển đổi'),
 ('RSK-','Mã rủi ro. Điểm = xác suất × tác động (mỗi thứ 1–5); ≥ 15 cao, 8–14 trung bình'),
 ('API','Cổng để các phần mềm gọi nhau; mỗi lần gọi trả về một mã kết quả'),
 ('Mã HTTP 200 / 201','Thành công / tạo mới thành công'),('Mã HTTP 401 / 403','Chưa đăng nhập / đã đăng nhập nhưng không có quyền'),
 ('Mã HTTP 404 / 409 / 422','Không tìm thấy / xung đột (trùng giờ, cấp vượt, sai trạng thái) / dữ liệu gửi lên không hợp lệ'),
 ('Token','Mã đăng nhập gửi kèm mỗi lần gọi để hệ thống biết ai đang dùng'),
 ('JSON, endpoint','JSON: định dạng dữ liệu gửi qua API; endpoint: một địa chỉ API cụ thể'),
 ('Idempotency-Key','Khóa chống gửi trùng: gửi lại cùng một yêu cầu nhiều lần thì chỉ ghi nhận một lần'),
 ('Phân quyền theo vai trò (RBAC)','Quyền dựa vào chức danh: lễ tân, bác sĩ, dược sĩ…'),
 ('Phân quyền theo ngữ cảnh (ABAC)','Quyền dựa thêm vào hoàn cảnh: bác sĩ chỉ mở hồ sơ bệnh nhân mình đang khám, đúng cơ sở'),
 ('Truy cập khẩn cấp (break-glass)','Cho phép xem hồ sơ khi cấp cứu dù không đủ quyền, bắt buộc ghi lý do, bị đánh dấu và rà soát sau'),
 ('Nhật ký, chuỗi băm','Nhật ký ghi lại mọi lần truy cập; chuỗi băm nối các bản ghi bằng mã tính toán để sửa một bản ghi là phát hiện được'),
 ('DPO','Người phụ trách bảo vệ dữ liệu cá nhân của phòng khám'),
 ('Outbox, hàng đợi','Danh sách việc chờ gửi: khi bên ngoài ngừng thì giữ lại và tự gửi bù sau'),
 ('p95','95% số lần trả lời nhanh hơn con số này'),
 ('QR, CCCD, BHYT, SMS','Mã vạch hai chiều; căn cước công dân; bảo hiểm y tế; tin nhắn điện thoại'),
 ('ICD-10','Bảng mã bệnh quốc tế'),('BN, BS, NT, CS','Bệnh nhân, bác sĩ, nhà thuốc, cơ sở'),
 ('Biến thể A / B / C','Ba tình huống đề có thể giao: A ghép dữ liệu 2 cơ sở; B nhà thuốc mất mạng; C điều chỉnh, thu hồi đơn'),
 ('Trạng thái BOOKED, WAITING, ISSUED, DISPENSED…','Đã đặt; đang chờ khám; đã phát hành đơn; đã cấp thuốc (tên trạng thái trong bản mẫu)'),
]
table(ws, 4, ['Từ / mã','Nghĩa'], [list(g) for g in G], [34, 100])
ws.auto_filter.ref = None

for s in wb.worksheets:
    s.sheet_view.zoomScale = 90
    s.page_setup.orientation = 'landscape'; s.page_setup.fitToWidth = 1; s.page_setup.fitToHeight = 0
    s.sheet_properties.pageSetUpPr.fitToPage = True
wb.save(OUT)
print('ok')
