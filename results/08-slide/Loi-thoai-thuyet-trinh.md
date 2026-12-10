# Lời thoại thuyết trình

Đọc kèm slide, mỗi slide chừng 50 giây, cả bài khoảng 10 phút. Chỗ trong ngoặc vuông là phần bạn tự điền.

## Slide 1. 

Em chào thầy cô. Nhóm em có ba bạn, em là [tên]. Đề tài của tụi em là thiết kế hệ thống y tế điện tử cho một phòng khám ngoại trú, tức là khám xong cho về, không nằm viện. Nhóm được giao biến thể [A/B/C].

## Slide 2. 

Tụi em chia làm ba phần, ai làm phần nào thì trình bày phần đó và trả lời câu hỏi phần đó. Về AI thì nhóm có dùng Claude, chủ yếu để viết nháp và viết code cho bản chạy thử. Còn chọn cách làm nào thì nhóm ngồi bàn với nhau rồi chốt, những chỗ như số hiệu thông tư thì tụi em tự tra lại.

## Slide 3. 

Phòng khám An Tâm là phòng khám tụi em giả định, có hai cơ sở, khoảng 500 lượt khám mỗi ngày. Mỗi cơ sở dùng một phần mềm riêng, lịch hẹn ghi trên Google Sheet, bệnh án vẫn là giấy. Ba con số này là chuyện hằng ngày ở đó: giờ cao điểm chờ hơn một tiếng, cứ 100 đơn thì 3 đơn phải sửa, và không ai biết ai đã mở hồ sơ bệnh nhân vì nhân viên dùng chung tài khoản. Nhưng lý do phải làm ngay là luật: từ đầu năm nay kê đơn điện tử là bắt buộc, mà cơ sở 2 chưa làm.

## Slide 4. 

Tụi em không muốn ghi mục tiêu kiểu chung chung như nâng cao chất lượng, nên mục tiêu nào cũng gắn với một con số. Chờ không quá 45 phút. Đơn phải sửa dưới 0,5 phần trăm. Ai mở hồ sơ cũng bị ghi lại. Đơn tới nhà thuốc trong 5 phút. Và mỗi bệnh nhân chỉ có một hồ sơ, dù khám ở cơ sở nào.

## Slide 5. 

Đây là quy trình một lượt khám, vẽ bằng BPMN. Đi từ trái sang phải: đặt lịch, tiếp đón, khám, kê đơn, nhận thuốc. Chỗ tụi em muốn thầy cô để ý là bước kê đơn. Bác sĩ kê xong thì máy kiểm tra xem bệnh nhân có dị ứng không, thuốc có kỵ nhau không. Có vấn đề thì quay lại sửa, chưa cho phát hành. Ngoài sơ đồ này nhóm còn vẽ một sơ đồ riêng cho tình huống của biến thể, có trong báo cáo.

## Slide 6. 

Bên trong phòng khám có 11 phần mềm mới, ví dụ đặt lịch, bệnh án, kê đơn. Hai phần mềm cũ không bỏ mà chỉ giữ lại để thu tiền và làm bảo hiểm. Điều quan trọng nhất ở phần này là: đơn thuốc muốn ra ngoài, dù tới nhà thuốc hay lên hệ thống quốc gia, đều phải đi qua một cổng. Nhờ vậy kiểm soát được ai nhận gì, và sau này thêm nhà thuốc thì chỉ việc nối vào cổng. Sơ đồ ArchiMate đầy đủ có trong báo cáo.

## Slide 7. 

Tụi em cân nhắc ba chỗ đặt máy chủ và chấm điểm theo vài tiêu chí như dữ liệu có nằm trong nước không, có dự phòng không, chi phí bao nhiêu. Đám mây riêng thuê ở Việt Nam được 4,3 điểm, cao nhất. Đám mây nước ngoài vướng luật vì dữ liệu sức khỏe phải ở trong nước. Tự đặt máy ở cơ sở 1 thì rẻ, nhưng máy hỏng là cả phòng khám dừng, mà phòng khám lại ít người kỹ thuật. Bên trong đám mây chia vùng, có trung tâm dự phòng; nếu sập thì trong 4 tiếng chạy lại được.

## Slide 8. 

Phần này tụi em ghi thành bốn quyết định kiến trúc, gọi là ADR. Với mỗi câu hỏi, nhóm đưa ra hai ba cách làm, chấm theo năm sáu tiêu chí có trọng số rồi lấy cách điểm cao nhất. Câu thứ nhất: nhà thuốc mất mạng thì đơn nằm chờ, có mạng gửi lại, và nhờ mỗi đơn có một mã riêng nên gửi hai lần cũng không cấp thuốc hai lần. Câu thứ hai: phân quyền vừa theo chức vụ vừa theo hoàn cảnh. Cấp cứu thì có nút khẩn cấp, mở được 4 tiếng nhưng phải ghi lý do và sẽ bị kiểm tra lại. Câu thứ ba: nhật ký chỉ ghi thêm, mỗi dòng giữ mã của dòng trước, nên ai sửa một dòng là đứt chuỗi. Câu thứ tư: đơn không bao giờ bị sửa đè. Cái giá là hệ thống phức tạp hơn, nhà thuốc nhận đơn chậm vài giây.

## Slide 9. 

Kế hoạch là 12 tháng, chia ba đợt, xong đợt nào phòng khám dùng được đợt đó. Đợt một làm bảo mật và kê đơn điện tử, vì đó là luật và cơ sở 2 đang vi phạm. Đợt hai mới làm đặt lịch và gộp hồ sơ. Có thể thầy cô hỏi: đặt lịch là cái bệnh nhân thấy rõ nhất sao không làm trước? Lý do là phải gộp hồ sơ hai cơ sở cho sạch trước, không thì một người có hai mã bệnh nhân, đặt lịch sẽ bị trùng. Đợt ba nối với tám nhà thuốc và tắt phần mềm cũ.

## Slide 10. 

Để kiểm tra thiết kế, tụi em giả lập một sự cố: hệ thống đơn thuốc quốc gia ngừng hai tiếng. Trong lúc đó bác sĩ vẫn kê đơn bình thường, đơn nằm chờ trong hàng đợi. Khi hệ thống chạy lại, đơn được gửi bù, mỗi đơn đúng một lần. Kịch bản có bảy bước kiểm tra và cả bảy đều đạt. Nhóm cũng thử đổi giả định, thêm cơ sở thứ ba và mười nhà thuốc, thì thiết kế vẫn giữ nguyên, chỉ thêm việc triển khai. Ngoài ra trong báo cáo có bảng lần theo yêu cầu từ mục tiêu xuống tới máy chủ.

## Slide 11. 

Tụi em làm một bản chạy thử để thấy thiết kế chạy được thật. [Nếu được thì mở demo.] Bên trái: bác sĩ kê Amoxicillin cho bệnh nhân dị ứng penicillin, máy chặn lại, bác sĩ đổi thuốc khác rồi mới ký được. Bên phải: dược sĩ bấm cấp thuốc lần thứ hai cho cùng một đơn, hệ thống nhận ra và không cấp thêm. Bản chạy thử còn có cảnh bác sĩ không phụ trách bị từ chối, và cảnh ai đó sửa lén một dòng nhật ký thì bị phát hiện ngay. Dữ liệu trong bản chạy thử là dữ liệu giả.

## Slide 12. 

Tóm lại, sau 12 tháng mỗi bệnh nhân chỉ có một hồ sơ, đơn nào cũng được máy kiểm tra, và ai mở hồ sơ cũng bị ghi lại. Trong tám rủi ro tụi em liệt kê, nặng nhất là lộ hồ sơ do có người lạm quyền, nên phần bảo mật nằm ngay đợt đầu. Bài còn hạn chế: số liệu là giả định, các hệ thống bên ngoài mới chỉ giả lập, và tụi em chưa tính chi phí chi tiết. Em cảm ơn thầy cô, nhóm em xin nghe câu hỏi.
