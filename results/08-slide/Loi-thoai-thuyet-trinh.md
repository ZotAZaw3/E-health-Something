# Lời thoại thuyết trình (đọc kèm slide)

Khoảng 50 giây mỗi slide, tổng khoảng 10 phút. Chỗ trong ngoặc vuông là phần tự điền.

## Slide 1. 

Em chào thầy cô. Nhóm em gồm ba bạn [đọc tên]. Đề tài của nhóm là thiết kế hệ thống y tế điện tử cho một phòng khám ngoại trú, tức là phòng khám chỉ khám rồi cho về, không nằm viện. Nhóm được giao biến thể [A/B/C].

## Slide 2. 

Nhóm chia việc theo ba phần. Bạn thứ nhất lo bối cảnh, mục tiêu và quy trình khám. Bạn thứ hai lo phần mềm, dữ liệu và cách gửi đơn thuốc. Bạn thứ ba lo máy chủ, bảo mật, kế hoạch triển khai và bản chạy thử. Về AI, nhóm chỉ dùng Claude. AI giúp viết nháp và viết chương trình; còn quyết định chọn phương án nào là do nhóm bàn và chốt, và nhóm kiểm tra lại những chỗ AI có thể sai như số hiệu văn bản luật.

## Slide 3. 

Phòng khám An Tâm là phòng khám giả định, có hai cơ sở, mỗi cơ sở dùng một phần mềm khác nhau. Lịch hẹn ghi trên bảng tính, bệnh án vẫn là giấy. Bốn con số trên slide là bốn nỗi đau: đông, chờ lâu, đơn thuốc hay sai, và không biết ai đã xem hồ sơ bệnh nhân. Điều quan trọng nhất là luật: từ đầu năm 2026 bắt buộc kê đơn điện tử, mà cơ sở 2 chưa làm, tức là đang vi phạm. Vì vậy việc này phải làm trước.

## Slide 4. 

Nhóm đặt năm mục tiêu, và mục tiêu nào cũng có con số để đo, ví dụ chờ không quá 45 phút. Phía dưới là thứ tự xây. Nhóm làm kê đơn an toàn và bảo mật trước, vì đó là yêu cầu của luật và là rủi ro lớn nhất. Đặt lịch hẹn tuy là thứ bệnh nhân thấy rõ nhất, nhưng cần dữ liệu bệnh nhân sạch trước, nên để sau.

## Slide 5. 

Đây là quy trình khám một lượt, gồm năm bước: đặt lịch, tiếp đón, khám, kê đơn, nhận thuốc. Mỗi làn ngang trên sơ đồ là một người hoặc một bộ phận. Chỗ quan trọng là bước kê đơn: máy kiểm tra bệnh nhân có dị ứng không, các thuốc có kỵ nhau không. Nếu có vấn đề thì quay lại sửa đơn. Nhóm cũng vẽ thêm một sơ đồ cho tình huống bất thường của biến thể được giao.

## Slide 6. 

Slide này cho thấy các phần mềm nói chuyện với nhau thế nào. Có 11 phần mềm mới. Hai phần mềm cũ không bỏ hẳn, chỉ giữ lại để thu tiền và làm bảo hiểm. Điểm chính là: mọi đơn thuốc đi ra ngoài, tới nhà thuốc hay lên hệ thống quốc gia, đều phải qua một cổng duy nhất. Như vậy dễ kiểm soát, và thêm nhà thuốc mới thì chỉ cần nối vào cổng, không phải sửa phần mềm bên trong. Mỗi loại dữ liệu chỉ có một nơi gốc, để không có hai bản khác nhau.

## Slide 7. 

Toàn bộ phần mềm chạy trên đám mây riêng thuê tại Việt Nam. Bên trong chia thành các vùng, giống chia phòng trong một tòa nhà: vùng ngoài để chặn kẻ xấu, vùng ứng dụng chạy phần mềm, vùng dữ liệu, vùng bảo mật. Có thêm một trung tâm dự phòng ở nơi khác. Bảng dưới là ba lựa chọn nơi đặt máy chủ; nhóm chấm điểm và chọn đám mây trong nước vì luật yêu cầu dữ liệu sức khỏe ở trong nước và có dự phòng.

## Slide 8. 

Đây là bốn câu hỏi khó nhất. Với mỗi câu, nhóm đưa ra vài cách làm, chấm từng cách từ 1 đến 5 theo nhiều tiêu chí, nhân với mức quan trọng rồi cộng lại; cách nào điểm cao nhất thì chọn. Câu một: gửi đơn qua một cổng có hàng chờ, nên nhà thuốc mất mạng thì đơn chỉ chờ chứ không mất, và gửi lại cũng không bị cấp thuốc hai lần. Câu hai: phân quyền vừa theo chức vụ vừa theo hoàn cảnh, ví dụ bác sĩ chỉ xem được bệnh nhân mình đang khám. Câu ba: nhật ký chỉ được thêm, không sửa được, các dòng móc xích nên sửa một dòng là lộ. Câu bốn: không sửa đè đơn thuốc, mỗi lần sửa tạo bản mới. Cái giá phải trả là hệ thống phức tạp hơn và nhà thuốc nhận đơn chậm vài giây. Riêng lúc cấp cứu, bác sĩ có nút khẩn cấp, nhưng phải ghi lý do và sẽ bị kiểm tra lại.

## Slide 9. 

Kế hoạch kéo dài 12 tháng, chia ba giai đoạn, cuối mỗi giai đoạn phòng khám đã dùng được ngay. Giai đoạn 1 làm bảo mật và kê đơn điện tử, vì đó là luật. Giai đoạn 2 làm đặt lịch, tiếp đón và gộp hồ sơ của hai cơ sở. Giai đoạn 3 nối với các nhà thuốc và tắt phần mềm cũ. Nếu thầy cô hỏi vì sao không làm đặt lịch trước: vì phải gộp hồ sơ bệnh nhân cho sạch thì đặt lịch mới không bị trùng người.

## Slide 10. 

Làm sao biết thiết kế đúng? Nhóm làm hai việc. Một là lần theo yêu cầu: lấy mục tiêu kê đơn an toàn, đi xuống chức năng kiểm tra dị ứng, xuống bước kê đơn, xuống phần mềm và máy chủ chạy nó; sơ đồ này nối liền từ trên xuống dưới. Hai là thử sự cố: tắt hệ thống đơn thuốc quốc gia hai tiếng. Kết quả bảy trên bảy bước đạt: bác sĩ vẫn kê đơn, đơn nằm chờ, khi hệ thống bật lại thì gửi bù, không đơn nào bị gửi hai lần. Nhóm cũng thử đổi giả định, thêm cơ sở 3 và 10 nhà thuốc, thì không phải đổi quyết định nào.

## Slide 11. 

Nhóm làm một bản chạy thử để thấy thiết kế chạy được. [Có thể mở demo.] Bệnh nhân đặt lịch, nhận mã QR. Lễ tân quét mã. Bác sĩ kê Amoxicillin thì máy chặn lại vì bệnh nhân dị ứng penicillin, bác sĩ đổi thuốc rồi ký. Dược sĩ cấp thuốc, bấm lần hai cũng không cấp thêm. Cuối cùng người phụ trách bảo vệ dữ liệu xem được ai đã mở hồ sơ. Hai tình huống bất thường: bác sĩ không phụ trách thì bị từ chối, và ai sửa lén nhật ký thì bị phát hiện ngay.

## Slide 12. 

Bốn rủi ro lớn nhất. Nặng nhất là lộ hồ sơ sức khỏe, nên bảo mật được làm ngay giai đoạn 1. Mất kết nối thì có hàng chờ giữ đơn. Phần mềm cũ khó nối thì chỉ nối phần tối thiểu. Bác sĩ khó chịu vì bị chặn nhầm thì cho chạy thử hai tuần chỉ cảnh báo. Tóm lại, sau 12 tháng mỗi bệnh nhân có một hồ sơ, mỗi đơn được kiểm tra, mỗi lần xem hồ sơ đều có dấu vết. Em cảm ơn thầy cô, mời thầy cô đặt câu hỏi.
