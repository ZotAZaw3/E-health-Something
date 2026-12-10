# 100 câu trắc nghiệm ôn tập BTL E-Health ngoại trú

Bộ câu hỏi giúp cả nhóm hiểu sâu bài làm trước buổi bảo vệ. Câu hỏi bám đúng nội dung trong báo cáo, bốn quyết định kiến trúc (ADR-001 đến ADR-004), lộ trình, sổ rủi ro, tình huống thay đổi, prototype và bộ kiểm thử.

**Cách dùng:** làm hết một phần rồi mới xem đáp án ở cuối file. Mỗi đáp án có một đoạn giải thích ngắn, kèm chỗ tra trong bài để đọc lại. Câu nào sai thì đọc lại chỗ đó, vì giảng viên hay hỏi xoáy vào đúng những chỗ người làm hiểu lơ mơ.

## Bảng giải thích từ viết tắt

| Viết tắt | Nghĩa |
|---|---|
| TOGAF | Bộ phương pháp làm kiến trúc doanh nghiệp, có chu trình các pha A, B, C, D, E, F, G, H |
| ArchiMate | Ngôn ngữ vẽ sơ đồ kiến trúc theo tầng (động cơ, chiến lược, nghiệp vụ, ứng dụng, công nghệ, dịch chuyển) |
| BPMN | Ký pháp vẽ quy trình nghiệp vụ (pool, lane, task, gateway, sự kiện) |
| ADR | Bản ghi quyết định kiến trúc: so sánh phương án, chấm điểm, chọn, nêu đánh đổi |
| RBAC / ABAC | Phân quyền theo vai trò / phân quyền theo thuộc tính và ngữ cảnh |
| PDP / PEP | Bộ ra quyết định phân quyền / điểm chặn và thực thi quyết định đó |
| FHIR | Chuẩn trao đổi dữ liệu y tế HL7 FHIR (bản R4) |
| MPI | Danh mục định danh bệnh nhân dùng chung, ghép một người có nhiều mã |
| WORM | Kiểu lưu trữ ghi một lần, chỉ đọc, không sửa không xóa được |
| KMS | Dịch vụ quản lý khóa mã hóa và khóa ký số |
| SIEM | Hệ thống gom nhật ký để phát hiện bất thường an ninh |
| DPO | Người phụ trách bảo vệ dữ liệu cá nhân |
| MFA / OTP | Đăng nhập nhiều lớp / mã dùng một lần |
| RPO / RTO | Lượng dữ liệu tối đa được phép mất / thời gian tối đa để khôi phục |
| BN, BS, BHYT, CCCD | Bệnh nhân, bác sĩ, bảo hiểm y tế, căn cước công dân |
| CS1, CS2 | Cơ sở 1 Cầu Giấy, cơ sở 2 Long Biên |
| TV1, TV2, TV3 | Thành viên 1, 2, 3 của nhóm |

Mã phần tử trong bài: G mục tiêu, OC kết quả đo được, DRV động cơ, ASM đánh giá hiện trạng, PR nguyên tắc, FR yêu cầu chức năng, NFR yêu cầu phi chức năng, CON ràng buộc, ASSUMP giả định, CAP năng lực, COA lộ trình hành động, BP quy trình, BF chức năng nghiệp vụ, BS dịch vụ nghiệp vụ, AC thành phần ứng dụng, AS dịch vụ ứng dụng, DO đối tượng dữ liệu, ND nút hạ tầng, TS dịch vụ công nghệ, WP gói công việc, PLT bình cảnh (giai đoạn ổn định), GAP khoảng trống, RSK rủi ro, POL chính sách phân quyền.

---

# Phần I. Câu hỏi

## 1. Bối cảnh, giả định và biến thể (câu 1–10)

**Câu 1.** Phòng khám trong bài là tổ chức nào?
- A. Bệnh viện Bạch Mai, có nội trú
- B. Phòng khám Đa khoa An Tâm, tổ chức hư cấu, tư nhân, có hợp đồng khám chữa bệnh bảo hiểm y tế
- C. Trạm y tế phường, thuộc nhà nước
- D. Chuỗi nhà thuốc có 8 cửa hàng

**Câu 2.** Lượng khám mỗi ngày của hai cơ sở theo giả định là bao nhiêu?
- A. CS1 khoảng 200, CS2 khoảng 300
- B. Mỗi cơ sở khoảng 500
- C. CS1 khoảng 300, CS2 khoảng 200, tổng khoảng 500
- D. Tổng khoảng 1.000

**Câu 3.** Khung giờ cao điểm chiếm bao nhiêu phần lượt khám trong ngày?
- A. 7h–10h, khoảng 45%
- B. 13h–16h, khoảng 30%
- C. 7h–10h, khoảng 70%
- D. Không có giờ cao điểm

**Câu 4.** Phần mềm hiện tại của hai cơ sở là gì?
- A. Cả hai dùng chung HIS-Lite
- B. Cả hai chưa có phần mềm nào
- C. CS1 dùng ClinicSoft, CS2 dùng Google Sheet
- D. CS1 dùng HIS-Lite, CS2 dùng ClinicSoft, khác cấu trúc dữ liệu và khác mã bệnh nhân

**Câu 5.** Việc nào nằm **ngoài** phạm vi thiết kế của bài?
- A. Kê đơn điện tử
- B. Thu ngân, giám định bảo hiểm y tế, cận lâm sàng, nội trú, kho dược
- C. Kết nối nhà thuốc
- D. Phân quyền và lưu vết

**Câu 6.** Vì sao nhóm giữ giả định **2 cơ sở** thay vì 3 cơ sở như file hướng dẫn tham khảo?
- A. Vì 2 cơ sở thì vẽ sơ đồ ít hơn
- B. Vì đề bài cấm có hơn 2 cơ sở
- C. Để không làm mất ràng buộc của biến thể A: hai nguồn dữ liệu bệnh nhân có cấu trúc khác nhau
- D. Vì giảng viên đã giao sẵn con số đó

**Câu 7.** Giả định ASSUMP-10 nói gì?
- A. Mỗi đơn tại một thời điểm chỉ giao cho một nhà thuốc; muốn đổi nơi mua thì trả đơn khi chưa cấp
- B. Mọi nhà thuốc đều nhận cùng một đơn
- C. Bệnh nhân chỉ được mua thuốc ở nhà thuốc nội bộ
- D. Đơn thuốc hết hạn sau 24 giờ

**Câu 8.** ASSUMP-10 giúp được điều gì cho bài?
- A. Giảm số view phải vẽ
- B. Bỏ được nhu cầu ký số
- C. Không cần kết nối Hệ thống đơn thuốc quốc gia nữa
- D. Làm cho bài toán cấp trùng (biến thể B) và thu hồi đơn (biến thể C) có lời giải rõ ràng, vì xung đột chỉ xảy ra trong một nhà thuốc

**Câu 9.** Trọng tâm của biến thể B là gì?
- A. Ghép định danh bệnh nhân hai cơ sở
- B. Nhà thuốc mất kết nối: đối chiếu đơn, tránh cấp trùng khi đồng bộ lại
- C. Bác sĩ sửa hoặc thu hồi đơn sau khi phát hành
- D. Thêm dịch vụ khám từ xa

**Câu 10.** Số liệu hiện trạng như "chờ trung bình 70 phút", "3% đơn phải sửa" đến từ đâu?
- A. Khảo sát thực tế tại một phòng khám ở Hà Nội
- B. Số liệu của Bộ Y tế
- C. Giả định có chủ đích (ASSUMP-09) để đặt được mục tiêu đo được
- D. Lấy từ bài giảng chương 9

## 2. Tầm nhìn và tầng động cơ (câu 11–20)

**Câu 11.** Tầm nhìn kiến trúc của bài, nói gọn, là gì?
- A. Thay toàn bộ phần mềm cũ, kể cả thu ngân, trong 6 tháng
- B. Sau 12 tháng, mọi lượt khám ở hai cơ sở đi qua một hồ sơ điện tử duy nhất, từ lịch hẹn đến đơn thuốc được nhà thuốc xác nhận cấp, mọi truy cập đều được phân quyền và lưu vết
- C. Mở thêm 3 cơ sở mới
- D. Đưa toàn bộ dữ liệu lên đám mây nước ngoài

**Câu 12.** Mục tiêu (Goal) và kết quả đo được (Outcome) khác nhau thế nào?
- A. Goal là phát biểu định hướng, Outcome là kết quả đo được có con số và thời hạn
- B. Hai khái niệm giống nhau, chỉ khác tên
- C. Goal có con số, Outcome thì không
- D. Outcome thuộc tầng công nghệ

**Câu 13.** Câu nào là một Outcome đúng ký pháp?
- A. G-01 Giảm thời gian chờ
- B. "Phòng khám muốn tốt hơn"
- C. OC-01 Thời gian chờ trung bình không quá 45 phút sau 6 tháng, ít nhất 60% lượt khám có hẹn
- D. PR-01 An toàn người bệnh trên hết

**Câu 14.** Stakeholder nào được xếp quyền lực cao, quan tâm cao, phải "quản lý chặt"?
- A. Bệnh nhân
- B. Nhà cung cấp HIS-Lite, ClinicSoft
- C. Sở, Bộ Y tế
- D. Ban Giám đốc, Bác sĩ, Phòng Công nghệ thông tin

**Câu 15.** Động cơ DRV-03 "Quy định kê đơn điện tử" gắn với hiện trạng nào?
- A. CS2 chưa kê đơn điện tử và chưa liên thông, tức là đang trái quy định từ 01/01/2026
- B. CS1 chưa có máy chủ
- C. Nhà thuốc không có Internet
- D. Bệnh nhân không có điện thoại

**Câu 16.** Nguyên tắc PR-01 "An toàn người bệnh trên hết" dẫn tới hệ quả kiến trúc nào?
- A. Mọi lỗi đều phải chặn khám để an toàn
- B. Kiểm tra an toàn đơn là bắt buộc; mất kết nối chỉ cấp có giới hạn; sự cố bên ngoài không được chặn việc khám chữa bệnh
- C. Không cho bác sĩ xem tiền sử
- D. Bỏ đăng nhập để bác sĩ làm nhanh hơn

**Câu 17.** Nguyên tắc PR-02 "Dữ liệu có chủ sở hữu, một nguồn chuẩn" có nghĩa là gì?
- A. Mỗi bệnh nhân chỉ có một bác sĩ
- B. Dữ liệu chỉ lưu ở một máy chủ
- C. Mỗi đối tượng dữ liệu có đúng một thành phần ứng dụng được ghi
- D. Chỉ Ban Giám đốc được xem dữ liệu

**Câu 18.** Nguyên tắc PR-05 "Không ghi đè dữ liệu lâm sàng" thể hiện ở đâu?
- A. Đơn có trạng thái và phiên bản; sổ cái cấp thuốc chỉ thêm, không sửa
- B. Bệnh án được in ra giấy hằng ngày
- C. Dữ liệu được xóa sau 1 năm
- D. Mỗi lần sửa đơn thì ghi đè lên dòng cũ cho gọn

**Câu 19.** Nguyên tắc PR-08 "Kết nối lỏng qua giao diện" cấm điều gì?
- A. Dùng hàng đợi tin nhắn
- B. Các hệ thống truy cập thẳng vào cơ sở dữ liệu của nhau
- C. Dùng chuẩn FHIR
- D. Gửi tin nhắn cho bệnh nhân

**Câu 20.** Trong file hướng dẫn tham khảo, lỗi "đặt con số phần trăm vào Goal" được nhóm sửa thế nào?
- A. Bỏ hết con số
- B. Chuyển con số sang Principle
- C. Chuyển con số sang Requirement
- D. Giữ Goal là phát biểu định hướng, đưa con số sang Outcome

## 3. Yêu cầu và ràng buộc (câu 21–27)

**Câu 21.** Yêu cầu FR-05 là gì?
- A. Đặt lịch trực tuyến
- B. Check-in bằng QR hoặc căn cước
- C. Kê đơn điện tử có kiểm tra dị ứng, tương tác, trùng hoạt chất, liều; ký số và phát hành mã đơn
- D. Báo cáo vận hành

**Câu 22.** Yêu cầu hiệu năng NFR-PRF-01 đặt ngưỡng nào?
- A. 95% lời gọi hệ thống trả về trong 2 giây vào giờ cao điểm với 300 người dùng cùng lúc; tra đơn ở nhà thuốc trong 3 giây
- B. Mọi lời gọi dưới 100 mili giây
- C. Trang web tải dưới 10 giây
- D. Không có yêu cầu hiệu năng

**Câu 23.** Yêu cầu sẵn sàng NFR-AVL-01 nói gì?
- A. Chạy 100% thời gian, 24/7
- B. Sẵn sàng 99,5% trong 6h–21h; mất dữ liệu tối đa 15 phút; khôi phục trong 4 giờ
- C. Sẵn sàng 90%, khôi phục trong 1 ngày
- D. Chỉ cần chạy giờ hành chính

**Câu 24.** NFR-DAT-01 yêu cầu gì, và kỹ thuật nào đáp ứng nó?
- A. Mã hóa dữ liệu, đáp ứng bằng AES-256
- B. Đăng nhập nhiều lớp, đáp ứng bằng MFA
- C. Lưu nhật ký 10 năm, đáp ứng bằng WORM
- D. Không mất, không trùng đơn và bản ghi cấp thuốc; đáp ứng bằng khóa chống trùng (idempotency) và ràng buộc duy nhất

**Câu 25.** Ràng buộc CON-04 về thuốc kiểm soát đặc biệt (gây nghiện, hướng thần, tiền chất) nói gì?
- A. Không cấp khi mất kết nối và không cấp qua nhà thuốc đối tác thông thường
- B. Chỉ bác sĩ trưởng khoa được kê
- C. Cấm hoàn toàn trong phòng khám
- D. Được cấp ở mọi nhà thuốc nếu có mã đơn

**Câu 26.** Ràng buộc CON-06 nói gì?
- A. Mọi nhà thuốc phải đổi sang phần mềm của phòng khám
- B. CS2 phải bỏ ClinicSoft ngay
- C. Không bắt buộc nhà thuốc đối tác và CS2 đổi phần mềm
- D. Chỉ được làm việc với 2 nhà thuốc

**Câu 27.** Hệ quả quan trọng nhất của ràng buộc pháp lý về kê đơn điện tử là gì?
- A. Phải mua phần mềm nước ngoài
- B. Ở thời điểm 11/2026, việc CS2 chưa kê đơn điện tử là vi phạm hiện hành, nên kê đơn điện tử phải đứng đầu lộ trình
- C. Phải bỏ bảo hiểm y tế
- D. Phải làm đặt lịch trước

## 4. Kiến trúc chiến lược (câu 28–32)

**Câu 28.** Tầng chiến lược đóng vai trò gì trong bài?
- A. Thay thế tầng nghiệp vụ
- B. Mô tả máy chủ
- C. Ghi lại ngân sách
- D. Cầu nối giữa tầng động cơ và tầng nghiệp vụ: mục tiêu được hiện thực qua năng lực và tài nguyên chứ không trực tiếp qua quy trình

**Câu 29.** Năng lực (Capability) khác chức năng nghiệp vụ (Business Function) thế nào?
- A. Năng lực là "làm được gì" để hoạch định, ví dụ CAP-04 Kê đơn an toàn; chức năng là phần việc thực tế theo tổ chức
- B. Hai thứ là một
- C. Năng lực thuộc tầng công nghệ
- D. Chức năng dùng để hoạch định, năng lực là việc hằng ngày

**Câu 30.** Năng lực nào được đánh giá mức "Giữ" (không đổi)?
- A. CAP-04 Kê đơn an toàn
- B. CAP-09 Thanh toán và giám định bảo hiểm y tế
- C. CAP-06 Kiểm soát truy cập và lưu vết
- D. CAP-01 Quản lý lịch hẹn

**Câu 31.** Lộ trình hành động COA-01 có tên là gì?
- A. Số hóa đầu vào để giảm chờ
- B. Một hồ sơ người bệnh dùng chung
- C. Tuân thủ trước, tối ưu sau
- D. Liên thông qua cổng chuẩn

**Câu 32.** Luồng giá trị VS-01 gồm những công đoạn nào?
- A. Hẹn khám → Tiếp đón → Khám và chẩn đoán → Kê đơn an toàn → Nhận thuốc
- B. Thanh toán → Khám → Về nhà
- C. Nhập viện → Phẫu thuật → Xuất viện
- D. Đặt lịch → Xét nghiệm → Chụp chiếu

## 5. Nghiệp vụ và quy trình BPMN (câu 33–42)

**Câu 33.** Quy trình hiện trạng nào được **giữ lại** (Retain) trong phân tích khoảng trống nghiệp vụ?
- A. BP0-01 Đặt lịch qua hotline và Zalo
- B. BP0-04 Kê đơn viết tay
- C. BP0-06 Mua thuốc bằng đơn giấy
- D. BP0-05 Thanh toán và giám định bảo hiểm y tế

**Câu 34.** "Tài khoản dùng chung theo quầy" được xếp loại khoảng trống nào?
- A. Retain (giữ)
- B. Replace (thay)
- C. Eliminate (loại bỏ), thay bằng tài khoản cá nhân theo vai trò
- D. New (mới)

**Câu 35.** Năm quy trình lõi của Target theo đúng thứ tự là gì?
- A. BP-01 Đặt lịch → BP-02 Tiếp đón → BP-03 Khám → BP-04 Kê đơn điện tử → BP-05 Cấp thuốc
- B. BP-01 Khám → BP-02 Đặt lịch → BP-03 Cấp thuốc → BP-04 Tiếp đón → BP-05 Kê đơn
- C. BP-01 Thanh toán → BP-02 Khám → BP-03 Kê đơn → BP-04 Cấp thuốc → BP-05 Báo cáo
- D. BP-01 Tiếp đón → BP-02 Khám → BP-03 Kê đơn → BP-04 Thanh toán → BP-05 Cấp thuốc

**Câu 36.** Hai chức năng xuyên suốt BF-01 và BF-02 là gì?
- A. Đặt lịch và Tiếp đón
- B. BF-01 Kiểm soát truy cập và lưu vết; BF-02 Quản lý vận hành và báo cáo
- C. Thu ngân và Bảo hiểm
- D. Khám và Kê đơn

**Câu 37.** Trong BPMN-01, vì sao Bảo hiểm xã hội và Hệ thống đơn thuốc quốc gia vẽ thành **pool đóng**?
- A. Vì chưa có thời gian vẽ
- B. Vì BPMN không cho vẽ lane trong pool đó
- C. Vì chúng là hệ thống nội bộ
- D. Vì là tổ chức khác: tách pool riêng, nối bằng message flow, không mô hình hóa bên trong

**Câu 38.** Trong BPMN-01, vòng lặp "Có cảnh báo?" quay về đâu?
- A. Quay về BP-04.1 Lập đơn, để bác sĩ sửa đơn khi kiểm tra an toàn báo lỗi
- B. Quay về đặt lịch
- C. Quay về tiếp đón
- D. Kết thúc quy trình

**Câu 39.** Parallel gateway (cổng song song) trong BPMN-01 dùng để làm gì?
- A. Chọn một trong hai nhánh
- B. Chờ hết giờ
- C. Tách việc bệnh nhân đi nhà thuốc và việc hệ thống chờ xác nhận cấp, để hai việc chạy đồng thời
- D. Gộp hai bệnh nhân làm một

**Câu 40.** Trong BPMN-02B (nhà thuốc mất kết nối), nhà thuốc được cấp offline khi nào?
- A. Bất cứ khi nào bệnh nhân yêu cầu
- B. Chỉ khi đơn còn hạn và không phải thuốc kiểm soát đặc biệt
- C. Chỉ khi có bác sĩ gọi điện xác nhận
- D. Không bao giờ được cấp offline

**Câu 41.** Trong BPMN-02C, đơn **đã cấp** mà bác sĩ muốn điều chỉnh thì xử lý thế nào?
- A. Xóa đơn cũ, kê đơn mới
- B. Ghi đè số lượng trong đơn cũ
- C. Lập đơn điều chỉnh, không xóa phần đã cấp
- D. Bắt bệnh nhân trả lại thuốc

**Câu 42.** Trong BPMN-02C, nếu nhà thuốc không xác nhận đã nhận thông báo đổi đơn thì sao?
- A. Hệ thống tự hủy đơn
- B. Bỏ qua
- C. Gửi email cho Bộ Y tế
- D. Event-based gateway chờ; quá 30 phút thì liên hệ trực tiếp nhà thuốc

## 6. Ứng dụng và dữ liệu (câu 43–52)

**Câu 43.** Target có bao nhiêu thành phần ứng dụng nội bộ, hệ thống cũ giữ lại và hệ thống ngoài?
- A. 11 thành phần nội bộ, 2 hệ thống cũ giữ lại, 4 hệ thống ngoài
- B. 5 nội bộ, 0 giữ lại, 2 ngoài
- C. 20 nội bộ, 3 giữ lại, 6 ngoài
- D. 1 hệ thống lớn duy nhất

**Câu 44.** Thành phần nào là **cửa duy nhất** cho mọi trao đổi đơn thuốc ra bên ngoài?
- A. AC-EMR
- B. AC-PharmacyGateway
- C. AC-Booking
- D. AC-Reporting

**Câu 45.** Quan hệ **flow** và **serving** giữa hai thành phần ứng dụng khác nhau thế nào?
- A. Flow là gọi dịch vụ; serving là dữ liệu chảy theo sự kiện
- B. Không khác gì
- C. Flow là dữ liệu chảy theo sự kiện; serving là một bên gọi dịch vụ của bên kia
- D. Flow chỉ dùng ở tầng công nghệ

**Câu 46.** Task BPMN nào **không** có dịch vụ ứng dụng phục vụ, và vì sao?
- A. BP-05.2 Tư vấn, vì đó là việc thủ công của dược sĩ
- B. BP-04.2 Kiểm tra an toàn đơn, vì làm bằng tay
- C. BP-01.1 Đặt lịch
- D. BP-02.2 Xác minh bảo hiểm

**Câu 47.** Ai là **nguồn chuẩn** (thành phần duy nhất được ghi) của đơn thuốc DO-Prescription?
- A. AC-EMR
- B. AC-MasterData
- C. AC-Reporting
- D. AC-ePrescription (cùng AC-PharmacyGateway cho bản ghi cấp)

**Câu 48.** Vì sao nhật ký, thông báo, sự kiện outbox tham chiếu thực thể qua cặp (`entityType`, `entityId`)?
- A. Để tiết kiệm dung lượng
- B. Để không khóa cấu trúc dữ liệu nghiệp vụ vào cấu trúc lưu vết
- C. Vì chuẩn FHIR bắt buộc
- D. Để mã hóa dữ liệu

**Câu 49.** Vòng đời đơn thuốc dùng chung mọi biến thể là gì?
- A. NEW → PAID → CLOSED
- B. ISSUED → DRAFT → DISPENSED
- C. DRAFT → ISSUED → PARTIALLY_DISPENSED → DISPENSED; quá hạn thì EXPIRED
- D. DRAFT → DELETED

**Câu 50.** Điều gì **không bao giờ** xảy ra trong vòng đời đơn thuốc?
- A. Đơn chuyển sang EXPIRED
- B. Đơn được cấp một phần
- C. Đơn được ký số
- D. Trạng thái đi ngược lại hoặc số lượng đã cấp bị xóa

**Câu 51.** OC-04 (thời gian liên thông đơn) được tính từ dữ liệu nào?
- A. OutboxEvent.publishedAt trừ Prescription.issuedAt
- B. Thời gian bệnh nhân chờ ở quầy
- C. Số đơn bị sửa chia tổng số đơn
- D. Số lần đăng nhập

**Câu 52.** Biến thể A thêm những thành phần nào?
- A. AC-PharmacyAgent, AC-Reconciliation
- B. AC-IntegrationHub, AC-FhirAdapter cho CS1 và CS2, AC-MPI, AC-Consent
- C. Chức năng quản lý phiên bản đơn trong AC-ePrescription
- D. Không thêm gì

## 7. Kiến trúc công nghệ (câu 53–60)

**Câu 53.** Phương án đặt hạ tầng nào được chọn, với bao nhiêu điểm?
- A. Máy chủ tại CS1, 3,20 điểm
- B. Đám mây công cộng nước ngoài, 3,35 điểm
- C. Đám mây riêng thuê tại Việt Nam, 2 vùng, 4,30 điểm
- D. Mỗi cơ sở tự đặt máy chủ, 4,50 điểm

**Câu 54.** Tiêu chí nào có trọng số cao nhất khi chọn nơi đặt hạ tầng?
- A. Chi phí 12 tháng
- B. Độ trễ
- C. Năng lực vận hành
- D. Lưu trữ dữ liệu sức khỏe trong nước (30%)

**Câu 55.** Đánh đổi của việc đưa hạ tầng lên đám mây là gì, và xử lý ra sao?
- A. Phụ thuộc Internet tại cơ sở, xử lý bằng 2 nhà mạng cộng 4G và chế độ suy giảm; cộng chi phí thuê định kỳ
- B. Không có đánh đổi nào
- C. Mất toàn bộ dữ liệu cũ
- D. Phải đổi hết máy trạm

**Câu 56.** Vùng mạng nào **không có đường đi từ Internet**?
- A. DMZ
- B. Vùng Data (cụm cơ sở dữ liệu, hàng đợi tin nhắn, kho object có khóa WORM)
- C. Wi-Fi khách
- D. Vùng nhà thuốc đối tác

**Câu 57.** API Gateway trong kiến trúc đóng vai trò gì về phân quyền?
- A. Là bộ ra quyết định chính sách
- B. Là nơi lưu nhật ký
- C. Là điểm thực thi chính sách (chặn hoặc cho qua theo quyết định của bộ ra quyết định)
- D. Không liên quan phân quyền

**Câu 58.** Nhà thuốc đối tác kết nối vào phòng khám qua kênh nào?
- A. Qua kênh đối tác có xác thực hai chiều bằng chứng thư (mTLS)
- B. Qua Zalo
- C. Đọc thẳng cơ sở dữ liệu
- D. Qua VPN chung với nhân viên

**Câu 59.** Ước tính lượng nhật ký truy cập mỗi ngày và mỗi năm là bao nhiêu?
- A. 1.000 bản ghi một ngày, 1 GB một năm
- B. 30.000 bản ghi một ngày, khoảng 11 GB một năm, khoảng 110 GB sau 10 năm
- C. 1 triệu bản ghi một ngày, 1 TB một năm
- D. Không ước tính

**Câu 60.** Khi kho nhật ký (audit store) bị lỗi, hệ thống xử lý thế nào?
- A. Vẫn cho đọc bình thường, ghi nhật ký sau
- B. Tắt toàn bộ hệ thống
- C. Xóa nhật ký cũ để có chỗ
- D. Đọc thông thường bị chặn (fail-closed); truy cập khẩn cấp vẫn được và nhật ký được ghi đệm

## 8. Bốn quyết định kiến trúc (câu 61–80)

### ADR-001 Kiểu tích hợp đơn thuốc

**Câu 61.** ADR-001 chọn phương án nào?
- A. Gọi API đồng bộ điểm–điểm
- B. Cơ sở dữ liệu dùng chung
- C. Trao đổi file theo lô 15 phút
- D. Cổng tích hợp cộng hàng đợi bền cộng outbox cộng khóa chống trùng, 4,35 điểm

**Câu 62.** "Transactional outbox" đảm bảo điều gì?
- A. Ghi đơn thành công thì sự kiện gửi đi chắc chắn sẽ được phát, vì đơn và bản ghi outbox nằm trong cùng một giao dịch
- B. Sự kiện được gửi đúng một lần ở tầng mạng
- C. Không cần cơ sở dữ liệu
- D. Bệnh nhân nhận đơn ngay lập tức

**Câu 63.** "Gửi ít nhất một lần" cộng với khóa chống trùng (idempotency) cho ra kết quả gì?
- A. Gửi đúng một lần ở tầng mạng
- B. Không gửi lần nào
- C. Hiệu quả đúng một lần: gửi lặp không tạo bản ghi mới
- D. Gửi hai lần cố định

**Câu 64.** Vì sao phương án gọi API đồng bộ (A) bị loại?
- A. Vì chậm nhất
- B. Vì một nhà thuốc mất mạng làm bác sĩ không phát hành được đơn, lỗi đối tác chặn nghiệp vụ lõi; gọi lại sau timeout dễ tạo bản ghi trùng
- C. Vì quá đắt
- D. Vì không dùng được chuẩn FHIR

**Câu 65.** Điều kiện nào khiến ADR-001 phải xem xét lại?
- A. Thêm 1 nhà thuốc
- B. Mở cơ sở 3
- C. Bác sĩ đổi ca trực
- D. Số đối tác vượt khoảng 50 hoặc yêu cầu đẩy dưới 1 giây; hoặc Bộ Y tế bắt nhà thuốc chỉ nhận đơn qua hệ thống quốc gia

### ADR-002 Phân quyền

**Câu 66.** ADR-002 chọn gì?
- A. Phân quyền theo vai trò làm nền cộng phân quyền theo thuộc tính qua một bộ ra quyết định tập trung, 4,50 điểm
- B. Chỉ phân quyền theo vai trò
- C. Chỉ phân quyền theo thuộc tính
- D. Không phân quyền, chỉ ghi nhật ký

**Câu 67.** Vì sao phân quyền thuần theo vai trò không đủ?
- A. Vì quá chậm
- B. Vì không diễn đạt được "chỉ bệnh nhân đang khám của tôi"; mọi bác sĩ sẽ xem được mọi hồ sơ
- C. Vì không có vai trò bác sĩ
- D. Vì luật cấm

**Câu 68.** Chính sách POL-01 "Quan hệ điều trị" cho phép bác sĩ đọc hồ sơ của ai?
- A. Mọi bệnh nhân trong cơ sở
- B. Chỉ bệnh nhân mình đã khám trong 1 năm
- C. Bệnh nhân có lượt khám đang mở được phân cho mình, hoặc lượt khám mình đã thực hiện trong 90 ngày
- D. Bệnh nhân cùng chuyên khoa

**Câu 69.** Ngoài ca trực, bác sĩ bị xử lý thế nào theo POL-03?
- A. Bị chặn hoàn toàn
- B. Chỉ được đọc, không ký đơn; không chặn cứng vì có thể cản cấp cứu
- C. Được làm mọi việc như trong ca
- D. Phải xin phép Giám đốc

**Câu 70.** Truy cập khẩn cấp (break-glass, POL-07) có điều kiện gì?
- A. Ai cũng dùng được, không giới hạn thời gian
- B. Chỉ Giám đốc được dùng
- C. Bác sĩ hoặc điều dưỡng, nhập lý do, phiên tối đa 4 giờ, có cờ đánh dấu, DPO rà soát trong 24 giờ
- D. Dùng được nhưng không ghi nhật ký

**Câu 71.** Trong prototype, bác sĩ dùng truy cập khẩn cấp thì **không** làm được việc gì?
- A. Xem hồ sơ
- B. Xem dị ứng
- C. Đăng nhập
- D. Kê đơn

### ADR-003 Kho lưu vết

**Câu 72.** ADR-003 chọn phương án nào?
- A. Bảng lịch sử ghi bằng trigger
- B. Dùng SIEM làm kho nhật ký chính
- C. Blockchain giữa phòng khám và nhà thuốc
- D. Dịch vụ nhật ký riêng chỉ cho thêm, chuỗi băm, điểm niêm phong ký số mỗi giờ, lưu WORM; SIEM chỉ nhận bản sao

**Câu 73.** Vì sao bảng lịch sử bằng trigger (phương án A) không đủ?
- A. Trigger chỉ bắt thay đổi, không bắt việc đọc; người quản trị cơ sở dữ liệu sửa được bảng lịch sử; nhật ký mất cùng lúc khi cơ sở dữ liệu hỏng
- B. Vì trigger quá nhanh
- C. Vì trigger tốn tiền bản quyền
- D. Vì trigger không chạy trên PostgreSQL

**Câu 74.** Vì sao không chọn blockchain (phương án D)?
- A. Vì blockchain không chống sửa được
- B. Vì blockchain không lưu được văn bản
- C. Nhà thuốc nhỏ không vận hành nổi một nút mạng, độ trễ đồng thuận cao, chi phí lớn; phòng khám là bên chịu trách nhiệm giữ hồ sơ nên không cần cơ chế nhiều bên không tin nhau
- D. Vì luật cấm blockchain

**Câu 75.** Cách tính băm của một bản ghi nhật ký là gì?
- A. Băm riêng nội dung bản ghi
- B. Băm của bản ghi trước nối với nội dung đã chuẩn hóa của bản ghi này, dùng SHA-256
- C. Băm tên người dùng
- D. Không dùng băm, chỉ mã hóa

**Câu 76.** Một bản ghi nhật ký truy cập **không** chứa thông tin nào?
- A. Thời điểm
- B. Quyết định cho phép hay từ chối kèm mã chính sách
- C. Nội dung y tế (chẩn đoán, thuốc) và tên người dùng
- D. Mã liên kết các bước của một giao dịch

### ADR-004 Mô hình lưu đơn thuốc

**Câu 77.** ADR-004 chọn gì?
- A. Đơn bất biến theo phiên bản cộng sổ cái cấp thuốc chỉ thêm, 4,30 điểm
- B. Sửa thẳng dòng đơn và ghi lịch sử bằng trigger
- C. Lưu toàn bộ đơn dưới dạng chuỗi sự kiện, dựng lại trạng thái bằng cách phát lại
- D. Lưu đơn dạng file PDF

**Câu 78.** Vì sao không chọn lưu toàn bộ dạng chuỗi sự kiện (event sourcing)?
- A. Vì không truy vết được
- B. Vì không chống cấp trùng được
- C. Vì luật không cho
- D. Vì đòi hỏi projection, phát lại, xử lý thay đổi cấu trúc sự kiện: quá sức nhóm 3 người trong 5 tuần và khó giải thích khi bảo vệ

**Câu 79.** Lớp chặn cuối cùng chống cấp vượt số lượng kê là gì?
- A. Ràng buộc trong cơ sở dữ liệu: số đã cấp không vượt số kê theo từng dòng thuốc, vi phạm thì trả lỗi 409
- B. Dược sĩ tự kiểm tra bằng mắt
- C. Bác sĩ gọi điện cho nhà thuốc
- D. Báo cáo cuối tháng

**Câu 80.** Các quyết định khớp nhau thế nào?
- A. Bốn quyết định độc lập, không liên quan
- B. ADR-002 thay thế ADR-003
- C. Outbox của ADR-001 cũng là đường vào nhật ký của ADR-003; POL-05 của ADR-002 dựa vào trạng thái đơn của ADR-004
- D. ADR-004 bỏ outbox của ADR-001

## 9. Khoảng trống và lộ trình (câu 81–86)

**Câu 81.** Lộ trình có mấy bình cảnh đích và mốc thời gian?
- A. 2 bình cảnh, tháng 6 và tháng 12
- B. 3 bình cảnh: PLT-1 cuối tháng 4, PLT-2 cuối tháng 8, PLT-3 cuối tháng 12
- C. 4 bình cảnh, mỗi quý một
- D. 1 lần chuyển đổi duy nhất

**Câu 82.** PLT-1 gồm những gì?
- A. Nền tảng an toàn (đăng nhập nhiều lớp, phân quyền, nhật ký bất biến) và kê đơn điện tử liên thông ở cả hai cơ sở
- B. Đặt lịch trực tuyến
- C. Kết nối 8 nhà thuốc
- D. Thu hồi máy chủ cũ

**Câu 83.** Vì sao đặt lịch, dù là điểm đau dễ thấy nhất, lại nằm ở PLT-2?
- A. Vì đặt lịch không quan trọng
- B. Vì bệnh nhân không cần đặt lịch
- C. Vì cần dữ liệu bệnh nhân sạch (đã gộp hai cơ sở) trước
- D. Vì đặt lịch đắt nhất

**Câu 84.** Kết nối nhà thuốc đối tác nằm ở PLT-3 vì sao?
- A. Vì cần thời gian đàm phán hợp đồng với đối tác
- B. Vì nhà thuốc không quan trọng
- C. Vì luật chưa cho phép
- D. Vì chưa có Internet

**Câu 85.** Gói công việc WP-07 được tách thành 7a, 7b, 7c vì sao?
- A. Vì quá nhiều người làm
- B. Vì việc chuyển dữ liệu cũ trải qua cả ba giai đoạn: nạp dữ liệu cần thiết ở PLT-1, gộp trùng bệnh nhân ở PLT-2, thu hồi máy chủ cũ ở PLT-3
- C. Vì nhà cung cấp yêu cầu
- D. Không có lý do

**Câu 86.** Tiêu chí để qua cổng PLT-1 là gì?
- A. 40% lượt khám có hẹn
- B. 90% đơn ở nhà thuốc đối tác nhận điện tử
- C. Check-in dưới 60 giây
- D. 100% đơn điện tử ở 2 cơ sở, không còn tài khoản dùng chung, kiểm tra chuỗi nhật ký không lỗi 14 ngày liên tiếp

## 10. Rủi ro (câu 87–91)

**Câu 87.** Mức rủi ro được tính thế nào, và ngưỡng "cao" là bao nhiêu?
- A. Xác suất cộng tác động, từ 10 trở lên là cao
- B. Xác suất nhân tác động (thang 1–5), từ 15 trở lên là cao
- C. Chỉ dùng tác động
- D. Do Giám đốc tự đặt

**Câu 88.** Rủi ro có mức cao nhất là gì?
- A. RSK-06 Quá tải giờ cao điểm
- B. RSK-07 Hệ thống cũ khó tích hợp
- C. RSK-03 Mất kết nối
- D. RSK-01 Tài khoản bị chiếm hoặc lạm quyền dẫn tới lộ hồ sơ sức khỏe, mức 15

**Câu 89.** Rủi ro bác sĩ, dược sĩ không chấp nhận hệ thống (RSK-08) có đối sách đặc biệt nào về phân quyền?
- A. Bỏ phân quyền theo thuộc tính
- B. Cho phân quyền theo thuộc tính chạy ở chế độ quan sát 2 tuần trước khi chặn thật, cùng đăng nhập một lần và thẻ, đào tạo, chạy thử
- C. Phạt người không dùng
- D. Không có đối sách

**Câu 90.** RSK-05 (ghép sai hoặc trùng định danh bệnh nhân khi gộp) được đóng ở giai đoạn nào?
- A. PLT-1
- B. PLT-3
- C. PLT-2, khi dữ liệu bệnh nhân hai cơ sở được gộp
- D. Không bao giờ

**Câu 91.** Theo biến thể, rủi ro nào trở thành trọng tâm khi giảng viên giao biến thể B?
- A. RSK-03 Mất kết nối và RSK-04 Cấp trùng hoặc cấp theo đơn cũ
- B. RSK-05 Ghép sai định danh
- C. RSK-08 Người dùng không chấp nhận
- D. RSK-06 Quá tải

## 11. Kiểm chứng, prototype, tình huống thay đổi và kiểm thử (câu 92–100)

**Câu 92.** Đề yêu cầu truy vết ít nhất bao nhiêu yêu cầu xuyên mô hình, và bài làm bao nhiêu?
- A. Ít nhất 1, bài làm 1
- B. Ít nhất 5, bài làm 10
- C. Ít nhất 3, bài làm 4 dòng chính (G-01, G-02, G-04, G-03) cộng 1 dòng theo biến thể và 2 view phân tầng
- D. Không yêu cầu

**Câu 93.** View V-LAY-1 thể hiện chuỗi truy vết nào?
- A. Phân quyền và lưu vết
- B. Kê đơn điện tử: G-02 → FR-05 → CAP-04 → BP-04.x → dịch vụ ứng dụng → AC-ePrescription → gói triển khai → cụm máy chủ ứng dụng, dịch vụ ký số → CON-03
- C. Đặt lịch
- D. Thanh toán bảo hiểm

**Câu 94.** Trong kịch bản end-to-end, khi bác sĩ kê Amoxicillin cho bệnh nhân dị ứng penicillin, hệ thống trả gì?
- A. Lỗi 422, chặn đơn; bác sĩ đổi sang Cefuroxim rồi mới phát hành được
- B. Cho qua với cảnh báo nhỏ
- C. Lỗi 500
- D. Tự đổi thuốc cho bác sĩ

**Câu 95.** Dược sĩ nhà thuốc đối tác tra đơn bằng gì, và thấy những gì?
- A. Bằng tên bệnh nhân, thấy toàn bộ hồ sơ
- B. Bằng số điện thoại, thấy chẩn đoán
- C. Không tra được, phải gọi phòng khám
- D. Bằng mã đơn cộng 4 số cuối điện thoại bệnh nhân, chỉ thấy phần đơn tối thiểu, không có chẩn đoán

**Câu 96.** Dược sĩ bấm "xác nhận cấp" lần thứ hai với cùng mã cấp thì sao?
- A. Tạo thêm một bản ghi cấp
- B. Trả lại kết quả cũ (200), không tạo bản ghi mới
- C. Báo lỗi và khóa tài khoản
- D. Cấp gấp đôi số thuốc

**Câu 97.** Tình huống bất thường nào đã được chạy thử thật trên prototype, và kết quả ra sao?
- A. Mất điện toàn phòng khám, 3/7 bước đạt
- B. Bị tấn công mạng, không chạy thử
- C. Hệ thống đơn thuốc quốc gia ngừng 2 giờ lúc cao điểm: đơn vẫn phát hành, outbox gửi bù, không gửi trùng, chuỗi nhật ký hợp lệ, 7/7 bước đạt
- D. Nhà thuốc đóng cửa, 5/7 bước đạt

**Câu 98.** Sau thử nghiệm sự cố, nhóm điều chỉnh gì?
- A. Bỏ outbox
- B. Chuyển sang gọi API đồng bộ
- C. Không điều chỉnh gì
- D. Đo OC-04 tách phần do phòng khám kiểm soát; cảnh báo khi outbox tồn quá 20 đơn hoặc quá 15 phút; bổ sung vào RSK-03 và quy trình vận hành

**Câu 99.** Với thay đổi giả định "mở thêm cơ sở 3 và 10 nhà thuốc đối tác trong 6 tháng", kết luận về các ADR là gì?
- A. Không phải mở lại ADR nào: thêm nhà thuốc chỉ là cấu hình, chứng thư và adapter; POL-02 chỉ thêm giá trị cơ sở CS3; thêm WP-09, tăng 3 lên 4 máy ảo
- B. Phải làm lại cả bốn ADR
- C. Phải đổi sang cơ sở dữ liệu dùng chung
- D. Phải bỏ đám mây, quay về máy chủ tại chỗ

**Câu 100.** Bộ kiểm thử prototype có bao nhiêu ca, chia cho ba thành viên thế nào?
- A. 30 ca, mỗi người 10
- B. 63 ca: TV1 19 ca (đặt lịch, tiếp đón, biến thể A), TV2 26 ca (kê đơn, cấp thuốc, biến thể B, C), TV3 18 ca (phân quyền, khẩn cấp, nhật ký, sự cố hệ thống quốc gia)
- C. 100 ca, chỉ TV3 làm
- D. Không có kiểm thử

---

# Phần II. Đáp án và giải thích

**Bảng đáp án nhanh**

| Câu | 1–10 | 11–20 | 21–30 | 31–40 | 41–50 | 51–60 | 61–70 | 71–80 | 81–90 | 91–100 |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | B | B | C | C | C | A | D | D | B | A |
| 2 | C | A | A | A | D | B | A | D | A | C |
| 3 | A | C | B | D | A | C | C | A | C | B |
| 4 | D | D | D | C | B | D | B | C | A | A |
| 5 | B | A | A | A | C | A | D | B | B | D |
| 6 | C | B | C | B | A | B | A | C | D | B |
| 7 | A | C | B | D | D | C | B | A | B | C |
| 8 | D | A | D | A | B | A | C | D | D | D |
| 9 | B | B | A | C | C | B | B | A | B | A |
| 10 | C | D | B | B | D | D | C | C | C | B |

Cách đọc bảng: cột "1–10", dòng "3" là câu 3; cột "41–50", dòng "3" là câu 43.

## 1. Bối cảnh, giả định và biến thể

1. **B.** Phòng khám Đa khoa An Tâm là tổ chức hư cấu, tư nhân, có hợp đồng khám chữa bệnh bảo hiểm y tế (ASSUMP-01). Không có nội trú (ASSUMP-03). *Tra: báo cáo mục 1.1.*
2. **C.** CS1 Cầu Giấy khoảng 300, CS2 Long Biên khoảng 200 lượt mỗi ngày (ASSUMP-02). Con số này dùng để ước tính tải và lượng nhật ký. *Tra: mục 1.1, 1.2.*
3. **A.** 7h–10h chiếm khoảng 45%. Tình huống sự cố cũng chọn đúng khung này để thử kiến trúc lúc tải cao nhất. *Tra: ASSUMP-02, change-scenario mục 1.1.*
4. **D.** Hai nhà cung cấp, hai cấu trúc dữ liệu, hai mã bệnh nhân. Đây là gốc của bài toán "một bệnh nhân hai mã" (DRV-06). *Tra: ASSUMP-05.*
5. **B.** Thu ngân và giám định bảo hiểm giữ hệ thống cũ và chỉ kết nối; cận lâm sàng, nội trú, kho dược không thuộc đề. *Tra: mục 1.1.*
6. **C.** Đề cấm đặt giả định làm mất ràng buộc chính. Hai cơ sở với hai phần mềm khác nhau giữ nguyên bài toán dữ liệu khác cấu trúc của biến thể A. *Tra: mục 1.2, Phụ lục D.*
7. **A.** Một đơn chỉ giao một nhà thuốc tại một thời điểm; muốn đổi nơi mua thì trả đơn khi chưa cấp. *Tra: ASSUMP-10.*
8. **D.** Nhờ ASSUMP-10, xung đột cấp thuốc chỉ có thể xảy ra trong nội bộ một nhà thuốc, nên hiếm và dễ đối soát. Nếu bỏ giả định này thì cần cơ chế "giữ chỗ" đơn (xem ADR-004 mục 9). *Tra: mục 1.2, ADR-004.*
9. **B.** A là ghép định danh hai cơ sở, C là sửa và thu hồi đơn. Câu D là một thay đổi giả định giảng viên có thể hỏi, không phải biến thể. *Tra: mục 1.3.*
10. **C.** ASSUMP-09 nói rõ đây là số liệu giả định có chủ đích. Khi bảo vệ nên nói thẳng điều này, vì báo cáo cũng ghi nó là hạn chế ở chương Kết luận.

## 2. Tầm nhìn và tầng động cơ

11. **B.** Tầm nhìn gói trong một câu: một hồ sơ điện tử duy nhất cho mọi lượt khám, đơn điện tử được nhà thuốc xác nhận, mọi truy cập có phân quyền và lưu vết. *Tra: mục 2.1.*
12. **A.** Goal là hướng đi (G-01 Giảm thời gian chờ), Outcome là kết quả đo được (OC-01). Đặt con số vào Goal là lỗi ký pháp. *Tra: defense-qa, phần TV1.*
13. **C.** OC-01 có con số (45 phút, 60%) và thời hạn (6 tháng). A là Goal, D là Principle, B quá chung chung.
14. **D.** Ban Giám đốc, Bác sĩ và Phòng Công nghệ thông tin đều được xếp quyền lực cao, quan tâm cao. Bệnh nhân là quyền lực thấp, quan tâm cao, nên cách quản lý là thông tin đầy đủ. *Tra: bảng stakeholder mục 2.2.*
15. **A.** ASM-03: CS2 chưa kê đơn điện tử, đang trái quy định từ 01/01/2026. Đây là lý do kê đơn điện tử đứng đầu lộ trình. *Tra: mục 2.3.*
16. **B.** "Fail-safe" nghĩa là khi có sự cố thì vẫn giữ an toàn cho bệnh nhân: sự cố bên ngoài không được chặn khám, nhưng việc nguy hiểm (cấp thuốc offline) bị giới hạn. *Tra: bảng nguyên tắc mục 2.4.*
17. **C.** Mỗi Data Object có đúng một thành phần được ghi, ví dụ DO-Appointment chỉ AC-Booking ghi. Chương trình dựng mô hình còn kiểm tra tự động điều này. *Tra: mục 6.4, 10.1.*
18. **A.** Đơn có phiên bản, sổ cái cấp thuốc chỉ thêm. Đây là nền của ADR-004 và của lựa chọn "không ghi đè" ở Kết luận.
19. **B.** Mọi kết nối đi qua cổng, adapter và sự kiện, không ai đọc thẳng cơ sở dữ liệu của bên khác. Đây là lý do phương án C của ADR-001 bị loại. *Tra: PR-08.*
20. **D.** Phụ lục D liệt kê lỗi này trong file hướng dẫn: con số phần trăm là Outcome chứ không phải Goal.

## 3. Yêu cầu và ràng buộc

21. **C.** FR-05 là yêu cầu cốt lõi được dùng làm ví dụ truy vết trong view V-LAY-1. *Tra: mục 3.1.*
22. **A.** "p95 ≤ 2 s" nghĩa là 95% lời gọi trả về trong 2 giây. Ngưỡng tra đơn ở nhà thuốc là 3 giây. *Tra: mục 3.2.*
23. **B.** RPO 15 phút là lượng dữ liệu tối đa được phép mất, RTO 4 giờ là thời gian khôi phục tối đa. Hạ tầng đáp ứng bằng 3 máy ảo, cơ sở dữ liệu có bản sao, vùng dự phòng và diễn tập theo quý. *Tra: mục 3.2, 7.4.*
24. **D.** NFR-DAT-01 đòi không mất, không trùng. Khóa chống trùng (`dispenseId`) và ràng buộc duy nhất trong cơ sở dữ liệu đảm bảo gửi lặp không tạo bản ghi mới. *Tra: mục 3.2, ADR-001, ADR-004.*
25. **A.** CON-04 dẫn tới chính sách POL-06: thuốc kiểm soát chỉ cấp tại nhà thuốc nội bộ và không cấp khi mất kết nối. *Tra: mục 3.3, ADR-002.*
26. **C.** Vì không ép được đối tác đổi phần mềm, nhà thuốc không tích hợp được thì dùng giao diện web của cổng. *Tra: CON-06, ADR-001.*
27. **B.** Đây là câu chốt của chương 3 và là lý do của COA-01 "Tuân thủ trước, tối ưu sau". *Tra: cuối mục 3.3.*

## 4. Kiến trúc chiến lược

28. **D.** Mục tiêu không hiện thực trực tiếp qua quy trình mà qua năng lực và tài nguyên (bài giảng chương 7). *Tra: đầu chương 4.*
29. **A.** Năng lực dùng để hoạch định ("làm được gì"); quy trình BP-04 hiện thực năng lực CAP-04. *Tra: defense-qa phần TV1, view V-STR-1, V-STR-2.*
30. **B.** CAP-09 giữ nguyên vì thu ngân và bảo hiểm nằm ngoài phạm vi (ASSUMP-06). *Tra: bảng năng lực mục 4.1.*
31. **C.** COA-01 nối G-02, G-03 với CAP-04, CAP-06. A là COA-02, D là COA-03, B là COA-04. *Tra: mục 4.2.*
32. **A.** Năm công đoạn mang giá trị VAL-01 "được khám đúng hẹn, nhận thuốc đúng và an toàn". CAP-06 phục vụ toàn bộ luồng. *Tra: mục 4.2.*

## 5. Nghiệp vụ và quy trình BPMN

33. **D.** Thanh toán và bảo hiểm chạy ổn nên giữ, chỉ kết nối từ BP-02. *Tra: bảng khoảng trống nghiệp vụ mục 5.6.*
34. **C.** Tài khoản dùng chung bị loại bỏ hẳn, vì không có nó thì không biết ai đã xem hồ sơ (ASM-04).
35. **A.** Năm quy trình nối nhau bằng 4 sự kiện nghiệp vụ. *Tra: mục 5.2.*
36. **B.** BF-01 phục vụ mọi quy trình và gắn với FR-08, FR-09; BF-02 dùng để đo các Outcome.
37. **D.** Quy tắc BPMN: tổ chức khác thì tách pool, nối bằng message flow. Không vẽ bên trong vì nhóm không biết và không kiểm soát quy trình của họ. *Tra: mục 5.3, defense-qa.*
38. **A.** Khi kiểm tra an toàn báo lỗi (ví dụ dị ứng), bác sĩ quay lại lập đơn. Prototype thể hiện đúng vòng này ở màn hình S3.
39. **C.** Cổng song song cho hai nhánh chạy cùng lúc. Cổng chọn một trong hai nhánh là cổng loại trừ (exclusive), như "Cần kê đơn?".
40. **B.** Chỉ cấp khi đơn còn hạn và không phải thuốc kiểm soát (CON-04, PR-01). Bản ghi cấp offline mang `dispenseId` để khi đồng bộ không bị trùng. *Tra: mục 5.4.*
41. **C.** Không xóa phần đã cấp (PR-05). Phần còn lại đóng lại, cần thì kê đơn mới. *Tra: mục 5.4, ADR-004 mục 8.*
42. **D.** Event-based gateway chờ sự kiện đến trước: nhà thuốc xác nhận, hoặc hết 30 phút thì chuyển sang liên hệ trực tiếp.

## 6. Ứng dụng và dữ liệu

43. **A.** 11 thành phần nội bộ chia nhóm kênh, nghiệp vụ lõi, tích hợp và thông báo, nền dùng chung; 2 hệ thống cũ chỉ còn lo thu ngân và bảo hiểm; 4 hệ thống ngoài được mô phỏng. *Tra: mục 6.2.*
44. **B.** AC-PharmacyGateway là cửa duy nhất tới nhà thuốc và hệ thống quốc gia. Nhờ đó thêm nhà thuốc không sửa lõi (NFR-INT-02).
45. **C.** Flow: dữ liệu chảy theo sự kiện (AC-ePrescription sang AC-PharmacyGateway). Serving: gọi dịch vụ (AC-EMR gọi AC-ePrescription). Câu A đảo ngược hai khái niệm, rất dễ nhầm khi bị hỏi nhanh. *Tra: mục 6.2, defense-qa phần TV2.*
46. **A.** Tư vấn của dược sĩ là việc của con người, không cần phần mềm. Chương trình kiểm tra mô hình cho phép đúng một ngoại lệ này. *Tra: mục 6.3, 10.1.*
47. **D.** Đơn do AC-ePrescription ghi, bản ghi cấp và sự kiện gửi đi qua AC-PharmacyGateway, theo cơ chế outbox và hàng đợi. *Tra: bảng nguồn chuẩn mục 6.4.*
48. **B.** Nhờ cặp tham chiếu chung, đổi cấu trúc bảng nghiệp vụ không kéo theo phải đổi bảng nhật ký. *Tra: mục 6.4.*
49. **C.** Biến thể C thêm nhánh SUPERSEDED, REVOKED, CLOSED_BY_REVOCATION. *Tra: mục 6.4.*
50. **D.** Không trạng thái nào đi ngược, số đã cấp không bao giờ bị xóa. Đây là hệ quả của PR-05.
51. **A.** Thời gian từ lúc phát hành đơn đến lúc sự kiện được phát đi. Vì vậy outbox vừa là cơ chế kỹ thuật vừa là nguồn đo Outcome. *Tra: "Chuỗi giá trị thông tin" mục 6.4.*
52. **B.** Biến thể A dùng mô hình trục nan hoa: một hub cộng mỗi cơ sở một adapter FHIR, cộng MPI và quản lý đồng ý. A là của biến thể B, C là của biến thể C. *Tra: mục 6.5.*

## 7. Kiến trúc công nghệ

53. **C.** Đám mây riêng trong nước, vùng chính cộng vùng dự phòng. Máy chủ tại chỗ 3,20 điểm, đám mây nước ngoài 3,35 điểm. *Tra: mục 7.2.*
54. **D.** Dữ liệu sức khỏe là dữ liệu cá nhân nhạy cảm và phải lưu trong nước (CON-02, CON-07), nên tiêu chí này chiếm 30%. Đám mây nước ngoài chỉ được 2 điểm ở tiêu chí này.
55. **A.** Đây là đánh đổi được nêu rõ trong báo cáo. Chế độ suy giảm khi mất Internet: chuyển sang 4G, dùng mẫu đơn giấy đánh số. *Tra: mục 7.2, 7.4.*
56. **B.** Vùng Data không có đường từ Internet. Mọi truy cập vào phải qua DMZ (cổng, tường lửa ứng dụng web) rồi vùng App. *Tra: mục 7.3.*
57. **C.** API Gateway là điểm thực thi (PEP), bộ ra quyết định (PDP) nằm ở vùng Security. *Tra: mục 7.3, ADR-002.*
58. **A.** Kênh đối tác dùng mTLS: hai bên cùng trình chứng thư. Nhân viên các cơ sở dùng VPN riêng (NW-SiteVPN). *Tra: mục 7.3.*
59. **B.** 500 lượt × khoảng 60 sự kiện truy cập mỗi lượt ≈ 30.000 sự kiện một ngày. Tải tăng 5 lần vẫn trong khả năng mở rộng ngang. *Tra: mục 7.4.*
60. **D.** Không ghi được nhật ký thì không cho đọc (fail-closed), vì PR-04 đòi mọi truy cập đều để lại vết. Riêng truy cập khẩn cấp vẫn cho phép vì PR-01 đứng trên. *Tra: "Chế độ suy giảm" mục 7.4.*

## 8. Bốn quyết định kiến trúc

61. **D.** Phương án B của ADR-001 được 4,35 điểm, so với API đồng bộ 2,55 và cơ sở dữ liệu dùng chung hoặc file lô 2,90. *Tra: chương 8, ADR-001.*
62. **A.** Đơn và bản ghi outbox ghi trong cùng một giao dịch, nên không có chuyện đơn được lưu mà sự kiện bị mất. *Tra: ADR-001 mục 2, 4.*
63. **C.** Gửi lặp là bình thường khi mạng lỗi. Bên nhận nhận ra khóa đã xử lý thì trả kết quả cũ. Đây là câu giảng viên hay hỏi để kiểm tra người làm có hiểu thật không. *Tra: ADR-001 mục 4.*
64. **B.** Lỗi của đối tác chặn nghiệp vụ lõi là trái PR-08. Tình huống sự cố ở mục 10.3 chứng minh: nếu gọi đồng bộ thì bác sĩ không phát hành được đơn trong 2 giờ.
65. **D.** Đây là mục "Điều kiện xem xét lại". Khi trả lời câu hỏi thay đổi giả định, luôn đối chiếu mục này trước. *Tra: ADR-001 mục 9.*
66. **A.** Phương án B của ADR-002 được 4,50 điểm, so với phân quyền thuần theo vai trò 2,70 và thuần theo thuộc tính 3,80. *Tra: ADR-002 mục 3.*
67. **B.** Vai trò "Bác sĩ" không chứa thông tin "bệnh nhân nào đang khám với tôi". Còn phân quyền thuần theo thuộc tính thì đến quyền đơn giản cũng phải viết thành quy tắc, khó rà soát. *Tra: ADR-002 mục 3.*
68. **C.** POL-01 dùng thuộc tính lượt khám: người được phân, trạng thái, ngày. 90 ngày là để phục vụ tái khám.
69. **B.** File hướng dẫn gợi ý "ngoài giờ trực thì chặn", nhóm đã sửa vì chặn cứng có thể cản cấp cứu (PR-01). *Tra: chương 8, Phụ lục D.*
70. **C.** Phiên 4 giờ, có cờ `breakGlass=true` trong nhật ký, DPO rà soát trong 24 giờ. *Tra: ADR-002 POL-07.*
71. **D.** Prototype màn hình S6: bác sĩ Lê Bình xem được hồ sơ với cờ BREAK-GLASS nhưng không kê đơn được. Truy cập khẩn cấp chỉ mở quyền đọc.
72. **D.** Phương án C của ADR-003 được 4,30 điểm. SIEM chỉ là luồng phụ để phát hiện bất thường, không phải bằng chứng. *Tra: ADR-003 mục 4.*
73. **A.** OC-03 đòi ghi cả việc đọc và việc bị từ chối, trigger không làm được. Ngoài ra nhật ký phải chống được chính người quản trị. *Tra: ADR-003 mục 3.*
74. **C.** Checkpoint ký số cộng lưu WORM đạt cùng mức chống sửa mà rẻ và đơn giản hơn nhiều. *Tra: ADR-003 mục 3.*
75. **B.** Mỗi bản ghi chứa băm của bản trước. Sửa hoặc xóa một bản ghi sẽ làm đứt chuỗi từ đúng chỗ đó, nên lệnh kiểm tra chỉ ra được vị trí bị sửa (prototype màn hình S5). *Tra: ADR-003 mục 4.1.*
76. **C.** Nhật ký chứa dữ liệu cá nhân nên phải tối thiểu hóa (CON-02): người dùng ghi bằng mã, bệnh nhân bằng mã giả danh, không ghi nội dung y tế. *Tra: ADR-003 mục 4.1.*
77. **A.** Phương án B của ADR-004 được 4,30 điểm, so với sửa thẳng 3,20 và chuỗi sự kiện toàn phần 3,75. *Tra: ADR-004 mục 3.*
78. **D.** B lấy phần cốt lõi của chuỗi sự kiện (chỉ thêm, không sửa) cho đúng hai chỗ cần là nội dung đơn và sổ cái cấp, phần còn lại vẫn dùng bảng trạng thái quen thuộc. *Tra: ADR-004 mục 3.*
79. **A.** Ràng buộc trong cơ sở dữ liệu không phụ thuộc vào code ứng dụng, nên kể cả code có lỗi thì vẫn không cấp vượt được. *Tra: ADR-004 mục 4, 6.*
80. **C.** Bốn ADR dùng chung cơ chế và dựa vào nhau. Câu này hay được hỏi dưới dạng "các quyết định của nhóm có mâu thuẫn nhau không?". *Tra: cuối chương 8.*

## 9. Khoảng trống và lộ trình

81. **B.** Ba bình cảnh đích sau PLT-0 hiện trạng, chuyển đổi trong 12 tháng (ASSUMP-08). *Tra: mục 9.2.*
82. **A.** PLT-1 là "Nền tảng an toàn và Kê đơn điện tử liên thông". *Tra: mục 9.2.*
83. **C.** Đặt lịch dựa vào hồ sơ bệnh nhân; nếu chưa gộp dữ liệu hai cơ sở thì một người vẫn có hai mã. *Tra: "Vì sao thứ tự này" mục 9.2.*
84. **A.** Hợp đồng CT-02 với nhà thuốc đối tác cần thời gian đàm phán. *Tra: mục 9.2.*
85. **B.** 7a nạp danh sách bệnh nhân, dị ứng, đơn 90 ngày ở PLT-1 để kiểm tra dị ứng chạy được; 7b gộp trùng và ngừng Sheet, Zalo ở PLT-2; 7c thu hồi máy chủ cũ, giữ dữ liệu cũ chỉ đọc ở PLT-3. *Tra: bảng gói công việc mục 9.2.*
86. **D.** A và C là tiêu chí PLT-2, B là tiêu chí PLT-3. *Tra: mục 9.3.*

## 10. Rủi ro

87. **B.** Mức = Xác suất × Tác động; từ 15 trở lên là cao, 8–14 là trung bình. *Tra: đầu chương 11.*
88. **D.** RSK-01 mức 15, vì vậy WP-02 nằm ngay PLT-1 và không có dữ liệu sức khỏe nào lên hệ thống mới trước khi phân quyền và nhật ký chạy. *Tra: chương 11.*
89. **B.** Chế độ quan sát chỉ ghi lại "lẽ ra bị chặn" mà chưa chặn thật, để tinh chỉnh chính sách trước khi bật, tránh chặn nhầm làm bác sĩ phản đối. *Tra: RSK-08.*
90. **C.** Ở PLT-1 dữ liệu bệnh nhân hai cơ sở chưa khử trùng là hạn chế đã biết; đến PLT-2 (WP-07b) mới gộp. *Tra: "Hạn chế đã biết của PLT-1" mục 9.2.*
91. **A.** Biến thể B xoay quanh mất kết nối và cấp trùng khi đồng bộ. Biến thể A làm RSK-05 tăng, biến thể C làm RSK-04 tăng theo hướng cấp theo đơn đã thu hồi. *Tra: cuối chương 11.*

## 11. Kiểm chứng, prototype, tình huống thay đổi và kiểm thử

92. **C.** Đề yêu cầu ít nhất 3. Bài có 4 dòng truy vết chính, 1 dòng theo biến thể và hai view phân tầng V-LAY-1, V-LAY-2. *Tra: mục 10.1, `rtm.md`.*
93. **B.** V-LAY-1 là chuỗi kê đơn điện tử; V-LAY-2 là chuỗi phân quyền và lưu vết. Nên thuộc lòng một chuỗi để trả lời câu "chọn một yêu cầu, truy vết từ mục tiêu tới hạ tầng". *Tra: mục 10.1, defense-qa.*
94. **A.** Mã 422 nghĩa là yêu cầu hợp lệ về hình thức nhưng bị từ chối về nội dung. Đây là dịch vụ AS-CheckDrugSafety hoạt động. *Tra: mục 10.2, ảnh S3.*
95. **D.** Theo POL-04, dược sĩ chỉ thấy phần tối thiểu để cấp thuốc, không thấy chẩn đoán. Đây là nguyên tắc tối thiểu quyền PR-03. *Tra: README prototype, ảnh S4.*
96. **B.** Đây là khóa chống trùng hoạt động: cùng `dispenseId` thì trả lại kết quả cũ. Nếu cấp vượt số lượng thì mới trả lỗi 409. *Tra: mục 10.1, ảnh S4.*
97. **C.** Chạy bằng `scenario-outage.sh`, kết quả ở `scenario-outage-trace.txt`. Tình huống này thử cùng lúc PR-01, ADR-001 và NFR-DAT-01. *Tra: mục 10.3, `change-scenario.md`.*
98. **D.** Đánh đổi lộ ra là OC-04 tạm không đạt trong lúc sự cố, đúng với ưu tiên PR-01. Nhóm sửa cách đo và thêm ngưỡng cảnh báo, không đổi kiến trúc. *Tra: mục 10.3.*
99. **A.** Đi đúng quy trình 4 bước: yêu cầu bị chạm, dò ma trận truy vết, xem lại ADR, cập nhật lộ trình và rủi ro. Đây là bằng chứng cho PR-08. RSK-06 tăng xác suất từ 2 lên 3, RSK-05 từ 3 lên 4. *Tra: mục 10.3, `change-scenario.md` mục 2.*
100. **B.** Tổng 63 ca, mỗi người chạy ca thuộc phần mình phụ trách, rồi cả nhóm chạy chéo toàn bộ. *Tra: bảng phân công mục 1.5, `06-kiem-chung/PhanCong-KiemThu-XacThuc.xlsx`.*
