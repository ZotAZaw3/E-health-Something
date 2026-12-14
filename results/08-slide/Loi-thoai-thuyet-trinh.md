# Lời thoại thuyết trình

Đọc kèm slide, mỗi slide khoảng 50 giây, cả bài khoảng 10 phút.

## Slide 1. Trang bìa

Kính chào thầy cô. Nhóm gồm ba thành viên: Bùi Minh Long, Trần Minh Quân, Nguyễn Khánh Lâm. Đề tài: thiết kế hệ thống y tế điện tử cho phòng khám ngoại trú. Phần riêng của nhóm là sửa và thu hồi đơn thuốc sau khi đã gửi.

## Slide 2. Phân công thực hiện

Mỗi thành viên phụ trách một phần và trình bày phần đó. Long: hiện trạng, mục tiêu, quy trình nghiệp vụ. Quân: ứng dụng, dữ liệu, liên thông nhà thuốc, sửa và thu hồi đơn. Lâm: hạ tầng, bảo mật, lộ trình và bản mô phỏng. Nhóm sử dụng Claude để soạn nháp tài liệu và viết mã mô phỏng; các quyết định kiến trúc do nhóm thảo luận và thống nhất, căn cứ pháp lý được đối chiếu lại với văn bản gốc.

## Slide 3. Hiện trạng và mục tiêu

Phòng khám An Tâm là tình huống giả định: hai cơ sở, khoảng 500 lượt khám mỗi ngày, mỗi cơ sở dùng một phần mềm riêng, bệnh án giấy. Hiện nay giờ cao điểm chờ khoảng 70 phút, mục tiêu không quá 45 phút. 3% đơn thuốc phải điều chỉnh, mục tiêu dưới 0,5%. Chưa có nhật ký truy cập hồ sơ, mục tiêu mọi lần mở hồ sơ đều được ghi lại. Việc gấp nhất là pháp lý: kê đơn điện tử bắt buộc từ 01/01/2026 theo Thông tư 26/2025 của Bộ Y tế, trong khi cơ sở 2 chưa đáp ứng.

## Slide 4. Quy trình khám ngoại trú

Quy trình khám ngoại trú được mô hình hóa bằng BPMN, gồm năm bước: đặt lịch, tiếp đón, khám, kê đơn, nhận thuốc. Điểm then chốt nằm ở bước kê đơn: hệ thống kiểm tra dị ứng và tương tác thuốc; nếu có cảnh báo, bác sĩ điều chỉnh đơn trước khi phát hành. Trường hợp đơn đã gửi mà cần sửa hoặc thu hồi được trình bày ở trang sau.

## Slide 5. Sửa và thu hồi đơn thuốc

Đây là phần riêng của nhóm. Khi đơn đã gửi mà bác sĩ cần sửa hoặc thu hồi, hệ thống xem đơn đã được cấp đến đâu. Chưa cấp: thu hồi, hoặc tạo bản mới thay bản cũ. Đã cấp một phần: dừng phần còn lại, bản mới chỉ gồm phần chưa cấp. Đã cấp hết: không thu hồi được, bác sĩ kê đơn mới nếu cần. Đơn cũ không bị xóa; mỗi lần sửa phải ghi lý do và ký số. Nhà thuốc phải xác nhận đã nhận thay đổi; quá 30 phút chưa xác nhận thì phòng khám gọi điện trực tiếp. Bản mô phỏng có chạy thử cả ba trường hợp.

## Slide 6. Kiến trúc ứng dụng: một cổng liên thông

Hệ thống mục tiêu gồm 11 ứng dụng mới; hai phần mềm cũ chỉ giữ lại chức năng thu ngân và bảo hiểm y tế. Nguyên tắc quan trọng nhất: mọi đơn thuốc ra bên ngoài, đến nhà thuốc hay hệ thống đơn thuốc quốc gia, đều đi qua một cổng liên thông. Cách làm này giúp kiểm soát tập trung và cho phép bổ sung nhà thuốc mà không thay đổi hệ thống lõi. Sơ đồ ArchiMate chi tiết có trong báo cáo.

## Slide 7. Hạ tầng: đám mây riêng tại Việt Nam

Ba phương án đặt hạ tầng được đánh giá theo các tiêu chí có trọng số: lưu trữ dữ liệu trong nước, khả năng dự phòng, chi phí và năng lực vận hành. Đám mây riêng đặt tại Việt Nam đạt 4,30 điểm. Đám mây nước ngoài không đáp ứng yêu cầu lưu trữ dữ liệu y tế trong nước. Máy chủ tại cơ sở 1 có chi phí thấp nhưng là điểm lỗi duy nhất. Hạ tầng chia vùng bảo mật và có trung tâm dự phòng, thời gian khôi phục tối đa 4 giờ.

## Slide 8. Bốn quyết định kiến trúc

Bốn quyết định kiến trúc được ghi lại dưới dạng ADR. Mỗi quyết định so sánh hai đến bốn phương án theo năm đến sáu tiêu chí có trọng số. Liên thông đơn thuốc: dùng cổng và hàng đợi bền, mỗi đơn mang mã định danh riêng nên gửi lại không gây cấp trùng. Phân quyền: kết hợp vai trò và ngữ cảnh; trường hợp cấp cứu có cơ chế truy cập khẩn cấp trong 4 giờ, bắt buộc ghi lý do và được rà soát sau. Nhật ký: chỉ ghi thêm, các bản ghi liên kết thành chuỗi nên mọi chỉnh sửa đều bị phát hiện. Đơn thuốc: không ghi đè, mỗi lần điều chỉnh tạo phiên bản mới. Đánh đổi chung là hệ thống phức tạp hơn và đơn đến nhà thuốc chậm vài giây.

## Slide 9. Lộ trình triển khai 12 tháng

Lộ trình 12 tháng gồm ba giai đoạn, mỗi giai đoạn kết thúc với một kết quả sử dụng được. Giai đoạn 1 ưu tiên bảo mật và kê đơn điện tử vì đây là yêu cầu pháp lý. Giai đoạn 2 triển khai đặt lịch và hợp nhất hồ sơ; đặt lịch đứng sau vì cần dữ liệu bệnh nhân đã hợp nhất, tránh trùng hồ sơ. Giai đoạn 3 liên thông tám nhà thuốc, đưa vào chức năng sửa và thu hồi đơn có nhà thuốc xác nhận, rồi ngừng hệ thống cũ.

## Slide 10. Kiểm chứng: gián đoạn hệ thống quốc gia

Kịch bản kiểm chứng: hệ thống đơn thuốc quốc gia gián đoạn hai giờ. Trong thời gian này đơn vẫn được phát hành và nằm trong hàng đợi; khi kết nối phục hồi, mỗi đơn được gửi bù đúng một lần. Cả bảy bước kiểm tra đều đạt. Với tình huống thay đổi giả định, thêm cơ sở 3 và 10 nhà thuốc, các quyết định kiến trúc giữ nguyên, chỉ bổ sung một gói công việc. Ma trận truy vết từ mục tiêu đến hạ tầng có trong báo cáo.

## Slide 11. Bản mô phỏng

Bản mô phỏng minh họa luồng chính và các ngoại lệ. [Có thể chạy demo.] Bên trái: kê Amoxicillin cho bệnh nhân dị ứng penicillin, hệ thống chặn và yêu cầu đổi thuốc. Bên phải: yêu cầu cấp thuốc lần hai cho cùng một đơn bị từ chối. Bản mô phỏng còn chạy thử sửa và thu hồi đơn, các tình huống từ chối truy cập, truy cập khẩn cấp và phát hiện chỉnh sửa nhật ký. Dữ liệu trong mô phỏng là dữ liệu giả.

## Slide 12. Kết luận

Kết quả sau 12 tháng: mỗi bệnh nhân có một hồ sơ dùng chung, mọi đơn thuốc được kiểm tra trước khi phát hành, mọi truy cập hồ sơ được ghi nhật ký. Rủi ro lớn nhất là lộ hồ sơ do lạm quyền, vì vậy bảo mật được triển khai ngay giai đoạn 1. Hạn chế: số liệu hiện trạng là giả định, hệ thống bên ngoài mới ở mức mô phỏng, chưa ước tính chi phí chi tiết. Xin cảm ơn thầy cô, nhóm sẵn sàng trả lời câu hỏi.

## Slide 13. Kết thúc

Xin cảm ơn thầy cô đã lắng nghe. Nhóm sẵn sàng trả lời câu hỏi.
