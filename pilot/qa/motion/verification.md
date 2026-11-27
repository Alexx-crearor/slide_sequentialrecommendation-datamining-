# Kiểm thử Pilot Motion

Đã mở HTML qua `file://` trong Microsoft Edge Chromium 158.0.4370.33 với mạng tắt. Sáu demo chạy qua các trạng thái dự kiến. Trình duyệt ghi nhận 0 lỗi JavaScript hoặc console và 0 yêu cầu HTTP/HTTPS.

| Slide | Hành vi đã kiểm tra trong trình duyệt |
| --- | --- |
| 02 | Tâm sản phẩm bám theo vị trí con trỏ ở cả hai trục. Sản phẩm bên cạnh trượt nhường chỗ trước khi thả. Top-3 giữ thứ tự cũ trong pha Scoring rồi các nút ảnh, tên và hạng di chuyển cùng nhau. Kiểm tra cả kéo thả, đổi chỗ bằng click và chạy tự động. |
| 06 | Tín hiệu đi từ ba input qua embedding, sáu cạnh causal hợp lệ, FFN và prediction. Khi tạm dừng, tọa độ tín hiệu giữ nguyên. Các phím đi bước, tiếp tục, hotspot và zoom nội suy đều hoạt động. |
| 12 | Ghi nhận nhiều tọa độ của từng token trong thứ tự 7, 1, 4, 0. Dock giữ đủ bốn token sau khi chạy. Hotspot riêng và reset trả đúng trạng thái. |
| 16 | Năm khung hình trung gian có tổng xác suất bằng 1 và các tỷ lệ hiển thị cộng thành 100%. γ = 0,5 cho 4/7, 2/7, 1/7. Thanh và giá trị số tiếp tục nội suy khi đổi γ giữa chừng. |
| 19 | Sáu nút poster gợi ý vẫn nằm trong DOM. Poster cũ dịch ra ngoài và poster mới đi vào các hạng tương ứng. Nội dung và tọa độ của ba poster lịch sử giữ nguyên. Đã đổi chế độ theo cả hai chiều. |
| 21 | Demo bắt đầu với mask toàn 1. Quan sát được các ô trong cùng hàng lần lượt đổi sau khi dải mask đi qua. Thử quét cột riêng. Trọng số gốc giữ nguyên và demo kết thúc tại 4/6 gate, 4/9 phần tử. |

Đã kiểm tra dừng và tiếp tục bằng **P**, đi bước bằng **.**, đặt lại bằng **R**, thoát demo đang chạy bằng phím điều hướng, toàn màn hình, tổng quan, ghi chú và nguồn. Phép kéo thả và vị trí hotspot được kiểm tra tại 1280 × 720, 1366 × 768 và 390 × 844. Với `prefers-reduced-motion`, cả sáu demo đi đến trạng thái cuối ngay.

Kiểm tra sáu ảnh cuối ở 1920 × 1080 và các khung hình trích từ sáu video quay trực tiếp ở 1280 × 720. SHA-256 của tệp HTML pilot ban đầu trùng trước và sau khi build bản motion.

[Danh sách video và ảnh](../../MOTION.md)
