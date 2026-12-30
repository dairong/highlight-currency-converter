# vi

Prepared for the Chrome Web Store dashboard. Refreshed for version 1.4.14 capabilities, menu label, adjacent-currency detection, and changeable shortcut. Paste after 1.4.14 publishes.

## Summary

Bôi đen bất kỳ giá nào, nhấp chuột phải và xem quy đổi trong thẻ nhỏ. Đặt tiền tệ mặc định một lần, đổi bất cứ lúc nào.

## Description

Bạn đang đặt khách sạn giá đô la Canada, vé tàu bằng euro hay chuyến bay bằng yên? Bôi đen giá, nhấp chuột phải và xem bằng tiền tệ của bạn trong một thẻ nhỏ ngay cạnh phần đã chọn.

Không tải lại trang. Không đổi cài đặt tiền tệ của trang web rồi mất vị trí trong quy trình đặt chỗ. Không mở thẻ quy đổi và gõ lại con số.

Cách hoạt động:

- Bôi đen bất kỳ giá nào và nhấp chuột phải. Mục menu đầu tiên quy đổi sang tiền tệ đích mặc định của bạn chỉ với một cú nhấp, đồng thời nhận diện tiền tệ của giá khi giá nêu rõ.
- Menu phụ có các tiền tệ khác ở cả hai chiều, và chính thẻ có danh sách thả xuống cho toàn bộ danh sách, nên đổi tiền tệ không cần nhấp chuột phải lần thứ hai.
- Đặt tiền tệ quy đổi từ và quy đổi sang mặc định một lần, trong cửa sổ bật lên trên thanh công cụ hoặc từ thẻ. Chúng điều khiển menu và phím tắt Ctrl+Shift+Y (có thể thay đổi trong Cài đặt).
- Nếu giá nêu rõ tiền tệ, như C$450 hay €525, tiền tệ đó được dùng tự động. $450 trống dùng mặc định của bạn, vì trên trang Canada nó nghĩa là đô la Canada.
- Chỉ bôi đen con số cũng được: dấu hiệu tiền tệ chạm vào phần đã chọn, được phép có khoảng trắng, sẽ được nhận lấy và phần bôi đen mở rộng để bao gồm nó.
- Bôi đen cả khối giá, như "$120 mỗi đêm, $840 tổng cộng", và mọi con số đều được quy đổi.
- Sao chép kết quả hoặc hoán đổi cặp mà không rời trang.

Tỷ giá là tỷ giá tham chiếu hằng ngày từ các ngân hàng trung ương qua Frankfurter (frankfurter.dev), hiển thị kèm ngày trên mọi thẻ. Chúng lý tưởng để so sánh giá khi đặt chỗ. Tỷ giá của tổ chức phát hành thẻ của bạn sẽ khác một chút.

Quyền riêng tư là trước hết: số tiền bạn bôi đen được quy đổi trên máy tính của chính bạn và không bao giờ được gửi đi đâu. Không tài khoản, không phân tích, không thu thập dữ liệu. Tiện ích không yêu cầu quyền truy cập thường trực vào trang web; nó chỉ có thể vẽ thẻ trên một trang khi bạn gọi nó ở đó.

- Cửa sổ bật lên trên thanh công cụ cũng chuyển đổi số tiền bạn nhập và điền sẵn từ lựa chọn hiện tại nếu có. Cài đặt hiển thị phím tắt Chrome đã gán, và Thay đổi phím tắt cho phép chỉnh sửa hoặc xóa.

- Hỗ trợ 30 loại tiền và đọc định dạng số Bắc Mỹ và châu Âu. Giao diện có 54 ngôn ngữ, gồm tiếng Ả Rập, Ba Tư và Do Thái viết từ phải sang trái, và theo chế độ sáng hoặc tối. Hoạt động trong iframe; trên trang mà tiện ích không thể vẽ, chuyển đổi mở trong cửa sổ bật lên nhỏ.

- Tỷ giá được lưu đệm 20 giờ. Nếu làm mới thất bại, bảng đã lưu gần nhất được dùng và thẻ cho biết đã cũ. Trong Cài đặt bạn có thể đặt máy chủ tỷ giá tùy chỉnh tùy chọn, với Frankfurter dự phòng. Sao chép chẩn đoán trong cửa sổ giúp báo lỗi và không chứa văn bản đã chọn hay số tiền.

Miễn phí và mã nguồn mở theo giấy phép MIT. Toàn bộ mã nguồn ở trên GitHub tại https://github.com/dairong/highlight-currency-converter, nơi bạn có thể đọc chính xác tiện ích làm gì, báo cáo sự cố hoặc đề xuất cải tiến.

Lưu ý về cảnh báo cài đặt của Chrome: nếu bạn dùng tính năng bảo vệ nâng cao, Chrome có thể nói tiện ích này không được Enhanced Safe Browsing tin cậy. Đây là thông báo tiêu chuẩn của Google dành cho nhà phát triển mới trên Chrome Web Store, và Google cho biết việc tạo dựng niềm tin thường mất vài tháng. Đây không phải là kết luận về phần mềm độc hại hay chính sách.
