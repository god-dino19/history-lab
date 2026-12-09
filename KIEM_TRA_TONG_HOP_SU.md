# KIỂM TRA TỔNG HỢP KIẾN THỨC LỊCH SỬ — HISTORY LAB (GDPT 2018)

> Tài liệu này được xuất ngược tự động 100% từ toàn bộ các file dữ liệu trong `src/data/` (`strategy.json`, `glossary.json`, `timeline.json`, `microLessons.json`, `comparisons.json`, `examBank.json`) để kiểm tra độ phủ và đối soát nội dung ôn thi HSG.

---

## MỤC 0: BẢNG ĐỐI SOÁT & ĐÁNH GIÁ ĐỘ ĐỦ KIẾN THỨC ÔN THI HSG (GDPT 2018)

*Nguồn đối chiếu:* Chuẩn đối chiếu từ GEMINI.md (file `./Tài liệu Sử.md` đã được dọn khỏi thư mục gốc).

### 0.1. Đối chiếu tổng thể giữa `src/data/` và khung dữ liệu gốc

| Hạng mục dữ liệu | Chuẩn gốc (`Tài liệu Sử.md`) | Dữ liệu hiện có trong `src/data/` | Trạng thái đối soát |
| :--- | :--- | :--- | :--- |
| Module 1: Chiến thuật & UI/UX Giấy thi | 3 chặng lộ trình, 3 tầng lập luận, 7 quy tắc + 7 lỗi | 3 chặng, 3 tầng, 7 quy tắc + 7 lỗi | Khớp 100% (Không rơi rớt) |
| Module 2: Thuật ngữ cốt lõi | 30 thuật ngữ (Lớp 10, 11, 12) | 30 thuật ngữ | Khớp 100% (Không rơi rớt) |
| Module 3: Niên biểu tương tác | 47 mốc bước ngoặt | 47 mốc bước ngoặt | Khớp 100% (Không rơi rớt) |
| Module 4: Chuyên đề / Micro-lessons | 19 chuyên đề (11, 12, 10 & Nâng cao) | 19 bài học nhỏ (12298 từ) | Khớp 100% (Không rơi rớt) |
| Module 5: Ma trận So sánh | 8 cặp so sánh | 8 cặp (32 hàng tiêu chí) | Khớp 100% (Không rơi rớt) |
| Module 6: Ngân hàng Luyện tập | 18 câu hỏi tự luận (3,0đ/câu) | 18 câu (110 ý barem) | Khớp 100% (Không rơi rớt) |

### 0.2. Đánh giá độ phủ từng Chuyên đề theo Khối lớp (Lớp 11 → Lớp 12 → Lớp 10 & Nâng cao)

| Khối | Mã bài | Tên chuyên đề / Bài học nhỏ | Số từ | Tầng Cấp Trường | Tầng Cấp Cụm | Tầng Cấp Tỉnh/TP | Từ khóa & Bẫy | Đánh giá độ đủ ôn thi HSG |
| :---: | :---: | :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| Lớp 11 | 11.1 | Cách mạng tư sản và sự phát triển của Chủ nghĩa tư bản (Từ cận đại đến hiện đại) | 753 | Đủ 4 ý | Đủ 3 ý | Đủ 2 ý | 8 từ khóa / 2 bẫy | Đủ kiến thức nền Cấp Trường & Đủ nâng cao Cấp Cụm/Tỉnh |
| Lớp 11 | 11.2 | Chủ nghĩa xã hội từ năm 1917 đến nay | 676 | Đủ 4 ý | Đủ 3 ý | Đủ 2 ý | 7 từ khóa / 3 bẫy | Đủ kiến thức nền Cấp Trường & Đủ nâng cao Cấp Cụm/Tỉnh |
| Lớp 11 | 11.3 | Quá trình giành độc lập dân tộc của các nước Đông Nam Á | 659 | Đủ 4 ý | Đủ 3 ý | Đủ 2 ý | 7 từ khóa / 2 bẫy | Đủ kiến thức nền Cấp Trường & Đủ nâng cao Cấp Cụm/Tỉnh |
| Lớp 11 | 11.4 | Chiến tranh bảo vệ Tổ quốc và Chiến tranh giải phóng dân tộc trong lịch sử Việt Nam (Thế kỷ X – XVIII) | 671 | Đủ 4 ý | Đủ 3 ý | Đủ 2 ý | 8 từ khóa / 2 bẫy | Đủ kiến thức nền Cấp Trường & Đủ nâng cao Cấp Cụm/Tỉnh |
| Lớp 11 | 11.5 | Một số cuộc cải cách lớn trong lịch sử Việt Nam (Trước năm 1858) | 669 | Đủ 4 ý | Đủ 3 ý | Đủ 2 ý | 8 từ khóa / 2 bẫy | Đủ kiến thức nền Cấp Trường & Đủ nâng cao Cấp Cụm/Tỉnh |
| Lớp 11 | 11.6 | Lịch sử bảo vệ chủ quyền, các quyền và lợi ích hợp pháp của Việt Nam ở Biển Đông | 642 | Đủ 4 ý | Đủ 3 ý | Đủ 2 ý | 8 từ khóa / 2 bẫy | Đủ kiến thức nền Cấp Trường & Đủ nâng cao Cấp Cụm/Tỉnh |
| Lớp 12 | 12.1 | Liên hợp quốc và Trật tự thế giới trong & sau Chiến tranh lạnh | 673 | Đủ 4 ý | Đủ 3 ý | Đủ 2 ý | 8 từ khóa / 2 bẫy | Đủ kiến thức nền Cấp Trường & Đủ nâng cao Cấp Cụm/Tỉnh |
| Lớp 12 | 12.2 | Hiệp hội các quốc gia Đông Nam Á (ASEAN) và Cộng đồng ASEAN | 608 | Đủ 4 ý | Đủ 3 ý | Đủ 2 ý | 8 từ khóa / 2 bẫy | Đủ kiến thức nền Cấp Trường & Đủ nâng cao Cấp Cụm/Tỉnh |
| Lớp 12 | 12.3 | Cách mạng tháng Tám năm 1945 | 674 | Đủ 4 ý | Đủ 3 ý | Đủ 2 ý | 8 từ khóa / 2 bẫy | Đủ kiến thức nền Cấp Trường & Đủ nâng cao Cấp Cụm/Tỉnh |
| Lớp 12 | 12.4 | Cuộc kháng chiến chống thực dân Pháp (1945–1954) | 644 | Đủ 4 ý | Đủ 3 ý | Đủ 2 ý | 8 từ khóa / 3 bẫy | Đủ kiến thức nền Cấp Trường & Đủ nâng cao Cấp Cụm/Tỉnh |
| Lớp 12 | 12.5 | Cuộc kháng chiến chống Mỹ, cứu nước (1954–1975) | 610 | Đủ 4 ý | Đủ 3 ý | Đủ 2 ý | 8 từ khóa / 3 bẫy | Đủ kiến thức nền Cấp Trường & Đủ nâng cao Cấp Cụm/Tỉnh |
| Lớp 12 | 12.6 | Cuộc đấu tranh bảo vệ Tổ quốc từ sau tháng 4/1975 đến nay | 640 | Đủ 4 ý | Đủ 3 ý | Đủ 2 ý | 8 từ khóa / 2 bẫy | Đủ kiến thức nền Cấp Trường & Đủ nâng cao Cấp Cụm/Tỉnh |
| Lớp 12 | 12.7 | Công cuộc Đổi mới ở Việt Nam từ năm 1986 đến nay | 626 | Đủ 4 ý | Đủ 3 ý | Đủ 2 ý | 8 từ khóa / 2 bẫy | Đủ kiến thức nền Cấp Trường & Đủ nâng cao Cấp Cụm/Tỉnh |
| Lớp 12 | 12.8 | Lịch sử đối ngoại Việt Nam thời cận - hiện đại và Tiến trình hội nhập quốc tế | 661 | Đủ 4 ý | Đủ 3 ý | Đủ 2 ý | 8 từ khóa / 2 bẫy | Đủ kiến thức nền Cấp Trường & Đủ nâng cao Cấp Cụm/Tỉnh |
| Lớp 12 | 12.9 | Hồ Chí Minh trong lịch sử Việt Nam | 646 | Đủ 4 ý | Đủ 3 ý | Đủ 2 ý | 8 từ khóa / 2 bẫy | Đủ kiến thức nền Cấp Trường & Đủ nâng cao Cấp Cụm/Tỉnh |
| Lớp 10 | 10.1 | Văn minh Đại Việt (Và nền tảng Văn minh Cổ trên đất nước Việt Nam) | 665 | Đủ 4 ý | Đủ 3 ý | Đủ 2 ý | 8 từ khóa / 2 bẫy | Đủ kiến thức nền Cấp Trường & Đủ nâng cao Cấp Cụm/Tỉnh |
| Lớp 10 | 10.2 | Cộng đồng các dân tộc Việt Nam và Truyền thống đại đoàn kết | 590 | Đủ 4 ý | Đủ 3 ý | Đủ 2 ý | 7 từ khóa / 2 bẫy | Đủ kiến thức nền Cấp Trường & Đủ nâng cao Cấp Cụm/Tỉnh |
| Lớp 10 | 10.3 | Các cuộc Cách mạng công nghiệp trong lịch sử | 596 | Đủ 4 ý | Đủ 3 ý | Đủ 2 ý | 8 từ khóa / 2 bẫy | Đủ kiến thức nền Cấp Trường & Đủ nâng cao Cấp Cụm/Tỉnh |
| Lớp 10 | NC | Nhà nước, Pháp luật và Danh nhân trong lịch sử Việt Nam | 595 | Đủ 4 ý | Đủ 3 ý | Đủ 2 ý | 8 từ khóa / 2 bẫy | Đủ kiến thức nền Cấp Trường & Đủ nâng cao Cấp Cụm/Tỉnh |

> **Kết luận kiểm định độ phủ:** Toàn bộ 19/19 chuyên đề (6 bài Lớp 11, 9 bài Lớp 12, 3 bài Lớp 10 + 1 Chuyên đề Nâng cao Thông tư 22/2025/TT-BGDĐT) đều đạt trạng thái **Đủ kiến thức nền Cấp Trường & Đủ nâng cao Cấp Cụm/Tỉnh**, kết hợp cùng 47 mốc niên biểu, 8 ma trận so sánh, 30 thuật ngữ và 18 đề thi có barem 0,25đ — đủ cấu trúc để ôn thi HSG THPT (GDPT 2018) từ con số 0 đến cấp Tỉnh/Thành phố.

---

## PHẦN 1: CHIẾN THUẬT ÔN TẬP & UI/UX GIẤY THI

Từ năm học 2024–2025, khi Chương trình GDPT 2018 được triển khai đồng bộ ở cả ba khối lớp THPT, kỳ thi chọn Học sinh giỏi (HSG) môn Lịch sử không còn là cuộc đua học thuộc lòng niên biểu hay viết văn kể lể dài dòng. Giám khảo chấm bài tự luận theo từng ý thành phần (chia lẻ đến 0,25 điểm hoặc 0,125 điểm) dựa trên sự xuất hiện của các cụm từ khóa bản chất và tư duy lập luận biện chứng. Với người học xuất phát từ con số 0, đặc biệt là học sinh khối Tự nhiên hoặc Tin học có quỹ thời gian hạn chế và chữ viết tay chưa đẹp, chiến lược tối ưu là chuyển hóa tư duy hệ thống thành cấu trúc bài làm chuẩn hóa.

### 1.1. Lộ trình ôn tập 3 chặng (12 tuần, 45–60 phút/ngày)

Thay vì đọc dàn trải toàn bộ 19 chủ đề cốt lõi và 9 chuyên đề học tập từ đầu đến cuối, người học nên tập trung theo tỷ trọng khảo thí phổ biến: 70% Lịch sử Việt Nam và 30% Lịch sử Thế giới, ưu tiên trọng số cao nhất cho Lớp 12, tiếp đến là Lớp 11 và Lớp 10. Quỹ thời gian 45–60 phút mỗi ngày trong 12 tuần (tương đương 84 ngày) được chia thành 3 chặng khép kín.

| Chặng / Giai đoạn | Thời lượng | Mục tiêu cốt lõi | Trọng tâm & Kỷ luật | Sản phẩm đầu ra |
| :--- | :--- | :--- | :--- | :--- |
| Chặng 1: Nạp khung nền | Tuần 1–4 (28 ngày) | Nắm chắc trục thời gian, khung sự kiện lõi và bản chất; bỏ qua tiểu tiết vụn vặt. | Tuần 1: Lớp 12 (Liên hợp quốc, Trật tự I-an-ta, Đa cực, ASEAN). Tuần 2: Lớp 12 (Cách mạng tháng Tám, Chống Pháp, Chống Mỹ, Bảo vệ Tổ quốc sau 1975). Tuần 3: Lớp 12 (Đổi mới 1986, Đối ngoại, Hồ Chí Minh). Tuần 4: Lớp 11 (Chiến tranh BVTQ–GPDT, 3 cuộc cải cách, Biển Đông) và Lớp 10 (CMCN, Văn minh Đại Việt, Cộng đồng dân tộc). Mỗi ngày 20 phút lọc từ khóa, 20 phút nén thành bảng 3 cột, 10 phút tự truy xuất. | 12–15 tờ sơ đồ khung (tối đa 1–2 mặt A4/chủ đề). |
| Chặng 2: Ghép ý nâng cao | Tuần 5–8 (28 ngày) | Chuyển từ nhớ sự kiện sang phân tích bản chất, so sánh đa chiều, đọc hiểu tư liệu và nạp Chuyên đề học tập. | Tuần 5: Dạng Phân tích & mở rộng Lớp 11 (CNTB, CNXH). Tuần 6: Dạng So sánh đa chiều (8 cặp kinh điển + 3 nguyên nhân khác biệt). Tuần 7: Dạng Khai thác tư liệu (văn kiện, số liệu, nhận định). Tuần 8: Dạng Liên hệ thực tiễn & Chuyên đề (Nhà nước – Pháp luật, Danh nhân, Hội nhập). Mỗi ngày 15 phút ôn truy xuất cũ, 30 phút lập dàn ý có gắn điểm, 15 phút viết 1 đoạn 3 tầng. | Sổ tay 25–30 khung dàn ý xương sống phủ trọn 4 dạng câu hỏi. |
| Chặng 3: Luyện đề & Phản xạ tư liệu | Tuần 9–12 (28 ngày) | Rèn tốc độ viết tay, quản trị quỹ giờ 150–180 phút, xử lý câu hỏi lạ và chuẩn hóa trình bày giấy thi. | Tuần 9–10: Luyện đề tách câu theo bộ đề Sở/Cụm 2024–2026 (bấm giờ chặt 25–30 phút/câu). Tuần 11: Thi thử toàn phần cuối tuần đúng thời lượng thật trên giấy A3 gập đôi. Tuần 12: Rà soát sổ tay từ khóa, ổn định tốc độ viết tách nét và kiểm tra bút. Ngày thường 30 phút viết tay + 20 phút tự đối chiếu barem. | Tối thiểu 3 bài thi thử hoàn chỉnh và phản xạ phân tích lệnh hỏi trong 60 giây. |

### 1.2. Công thức Khối lập luận 3 tầng ([Chốt từ khóa] -> [Dẫn chứng] -> [Ý nghĩa])

Để khắc phục lối viết kể chuyện dài dòng nhưng thiếu điểm, mỗi đoạn văn triển khai một luận điểm trong bài thi tự luận phải giới hạn gọn trong khoảng 8–12 dòng giấy thi và tổ chức theo mô hình Khối lập luận 3 tầng (tương đương cấu trúc Claim – Evidence – Impact):

- **Tầng 1 — Chốt từ khóa (1–2 câu mở đoạn theo lối diễn dịch):** Đưa thẳng từ khóa bản chất nằm trong barem chấm ra ngay câu đầu tiên, không rào đón vòng vo. Tầng này giúp giám khảo nhận diện ngay luận điểm cần cho điểm.
- **Tầng 2 — Dẫn chứng sự kiện ngắn (2–4 câu thân đoạn):** Chỉ chọn 1–2 sự kiện, mốc thời gian hoặc cứ liệu tiêu biểu, chính xác nhất để chứng minh cho luận điểm vừa nêu. Tuyệt đối tránh kể lan man diễn biến chiến dịch vì vừa tốn thời gian vừa dễ sai chi tiết.
- **Tầng 3 — Ý nghĩa và chốt quy luật (1–2 câu kết đoạn theo lối quy nạp):** Giải thích tác động trực tiếp, bước ngoặt cục diện hoặc quy luật lịch sử rút ra từ dẫn chứng. Đây là tầng tạo ra sự phân hóa điểm số giữa cấp Trường và cấp Tỉnh.

### 1.3. Quy chuẩn "UI/UX giấy thi" cho người chữ xấu

Giám khảo tự luận môn Lịch sử phải chấm số lượng lớn bài thi trong thời gian ngắn nên thường đọc lướt để quét các cụm từ khóa định danh. Một bài viết có chữ tay không đẹp vẫn đạt điểm cao nếu tuân thủ nghiêm ngặt bộ quy tắc trình bày sau:

- **Quy tắc nới khoảng cách chữ và chống dính nét:** Giữ thân chữ đứng thẳng hơn, phóng kích cỡ chữ cao khoảng một nửa đến hai phần ba chiều cao dòng kẻ và chủ động tăng khoảng cách giữa hai từ rộng hơn thói quen thường ngày để tránh các nét chữ dính bết vào nhau.
- **Quy tắc giãn dòng bằng "Dòng trống phân vùng":** Chủ động để trống một dòng trắng hoàn toàn giữa các phần chuyển ý lớn: giữa câu này với câu kia, giữa ý nhỏ a) và b), giữa Mở bài – Thân bài – Kết bài, cũng như trước và sau mỗi bảng so sánh.
- **Quy tắc trần 12 dòng/đoạn và phân cấp 4 tầng:** Không viết khối văn đặc kín trang giấy; mỗi đoạn luận điểm không quá 12 dòng. Sử dụng thống nhất hệ thống ký hiệu phân tầng: Cấp 1 (Câu 1:, Câu 2: sát lề trái) → Cấp 2 (a), b) hoặc 1., 2.) → Cấp 3 (gạch đầu dòng - thụt lề ~1,5 cm) → Cấp 4 (dấu cộng + thụt sâu hơn khi tách sự kiện con).
- **Quy tắc "Tiêu đề hóa luận điểm" bằng chữ thường:** Do quy chế cấm dùng hai màu mực hoặc ký hiệu trang trí riêng, hãy đặt cụm từ khóa định danh ngay đầu đoạn trước dấu hai chấm (ví dụ: 1. Về mặt chính trị và đường lối lãnh đạo: ...) để giám khảo rà dọc lề trái là thu đủ ý.
- **Quy tắc kẻ bảng bằng chính bút mực viết bài:** Mang theo thước kẻ nhựa trong suốt để kẻ bảng so sánh sắc nét bằng chính cây bút mực đang viết (tuyệt đối không kẻ bảng bằng bút chì). Chia cột Tiêu chí chiếm 20–25% bề ngang trang, phần còn lại chia đều cho hai đối tượng và kẻ vạch ngang tách từng hàng tiêu chí.
- **Chọn bút và cỡ ngòi cho giấy thi mỏng (~70 gsm):** Giấy thi tự luận khổ A3 chuẩn Bộ GD&ĐT thường là giấy Fort định lượng khoảng 70 gsm, dễ thấm mực lỏng sang mặt sau. Ưu tiên hàng đầu là bút bi mực dầu lai (Hybrid Ink) cỡ ngòi 0,5 mm (như Uni Jetstream, Pilot Acroball, Pentel Vicuna) hoặc bút bi mực dầu phổ thông cỡ ngòi 0,5 mm (như Thiên Long TL-027, Pro-027, TL-095) vì lướt êm, khô tức thì, nét thanh chống dính chữ. Nếu dùng bút Gel khô nhanh (0,5 mm) phải thử trước trên giấy 70 gsm; tránh tuyệt đối bút bi nước (Rollerball) và bút máy mực lỏng. Luôn mang sẵn 3–4 cây cùng mã, cùng một màu mực (xanh hoặc đen).
- **Quy tắc sửa sai văn minh:** Cấm tuyệt đối bút xóa. Khi viết nhầm, chỉ gạch duy nhất một đường ngang thanh mảnh xuyên giữa chữ sai rồi viết tiếp ngay phía sau; nếu sai cả đoạn nhiều dòng, gạch gọn một đường chéo xuyên qua khối đó.

**7 lỗi trình bày mất điểm oan cần tránh:**

1. Dùng bút xóa hoặc viết hai màu mực khác nhau
2. Tạo ký hiệu lạ, vẽ khung trang trí, gạch chân cầu kỳ dễ bị nghi vấn đánh dấu bài
3. Viết đặc kín trang giấy không tách đoạn
4. Không ghi rõ số câu, số ý hoặc tự ý đảo thứ tự mà quên nhãn
5. Bôi đen ma trận khi sửa sai và viết chen vào khe dòng
6. Viết tắt tùy tiện các thuật ngữ tiếng Việt (như "CMT8", "KCCP", "CNXH", "ko", "đc") — chỉ được viết tắt các tên quốc tế thông dụng trong SGK như ASEAN, WTO, EU, NATO, UNCLOS 1982
7. Bỏ lửng câu kết luận trả lời trực tiếp lệnh hỏi và quên kiểm tra tổng số tờ giấy thi ở cuối giờ

---

## PHẦN 2: TOÀN BỘ BÀI HỌC NHỎ (LỚP 11 → LỚP 12 → LỚP 10 & NÂNG CAO)

### KHỐI LỚP 11 (ƯU TIÊN 1)

#### Chủ đề: Thế giới Cận – Hiện đại & Khu vực Đông Nam Á

##### Bài 11.1: Cách mạng tư sản và sự phát triển của Chủ nghĩa tư bản (Từ cận đại đến hiện đại) (~7 phút đọc | 753 từ)

**1. Tổng quan (Hiểu nhanh 30 giây):**

Từ thế kỷ XVI đến XVIII, các cuộc cách mạng tư sản bùng nổ tại Anh, Bắc Mỹ và Pháp nhằm lật đổ chế độ phong kiến hoặc ách thống trị thực dân đang kìm hãm kinh tế mới. Giai cấp tư sản và đồng minh đã dẫn dắt quần chúng thiết lập nhà nước pháp quyền tư sản, mở đường cho chủ nghĩa tư bản phát triển thành hệ thống toàn cầu. Bước sang giai đoạn hiện đại sau năm 1945, chủ nghĩa tư bản chuyển sang hình thái độc quyền nhà nước với sức sản xuất công nghệ cao nhưng vẫn tồn tại mâu thuẫn phân hóa giàu nghèo nội tại.

**2. Phân tầng Cấp Trường (Nền tảng — Trục sự kiện cốt lõi):**

- **Bối cảnh:** Kinh tế công thương nghiệp tư bản chủ nghĩa phát triển mạnh nhưng bị chế độ quân chủ chuyên chế (Anh, Pháp) hoặc ách cai trị thực dân (13 thuộc địa Bắc Mỹ) kìm hãm; xã hội phân hóa gay gắt (Đẳng cấp thứ ba ở Pháp bị chèn ép); tư tưởng tiến bộ (Thanh giáo, Triết học Ánh sáng) mở đường.
- **Chủ trương:** Lật đổ chế độ phong kiến, thực dân cùng tàn tích của nó, thực hiện hai nhiệm vụ dân tộc và dân chủ để xác lập nền thống trị của giai cấp tư sản và đồng minh (quý tộc mới ở Anh, chủ nô ở Bắc Mỹ).
- **Mốc bước ngoặt:** Cách mạng tư sản Anh (1640–1689) thiết lập quân chủ lập hiến; Chiến tranh giành độc lập Bắc Mỹ (1775–1783) với Tuyên ngôn Độc lập (1776) lập nên Hợp chúng quốc Hoa Kỳ; Cách mạng tư sản Pháp (1789–1799) tấn công ngục Ba-xti (14/7/1789) và ban hành Tuyên ngôn Nhân quyền và Dân quyền.
- **Kết quả:** Xác lập quan hệ sản xuất tư bản chủ nghĩa ở châu Âu, Bắc Mỹ, sau đó mở rộng qua thống nhất Đức, I-ta-li-a, Duy tân Minh Trị (1868) và Cách mạng Tân Hợi (1911).

**3. Phân tầng Cấp Cụm (Vận dụng):**

- **Bản chất:** Động lực quyết định mức độ triệt để của cách mạng tư sản chính là sự tham gia của quần chúng nhân dân; Pháp là cuộc cách mạng triệt để nhất vì xóa bỏ tận gốc phong kiến và giải quyết ruộng đất cho nông dân.
- **Nghệ thuật chỉ đạo:** Giai cấp tư sản sử dụng linh hoạt các ngọn cờ tư tưởng (tôn giáo cải cách ở Anh, Triết học Ánh sáng ở Pháp) và hình thức đấu tranh (nội chiến, chiến tranh giải phóng dân tộc) để tập hợp quần chúng.
- **Ý nghĩa:** Chuyển nhân loại sang thời đại tư bản chủ nghĩa, đặt nền móng cho thể chế dân chủ và quyền con người tư sản, đồng thời thúc đẩy chủ nghĩa đế quốc xâm lược thuộc địa vào cuối thế kỷ XIX – đầu XX.

**4. Phân tầng Cấp Tỉnh/TP (Chuyên sâu & Thực tiễn 2024–2026):**

- **Phân tích chuyên sâu:** Chủ nghĩa tư bản hiện đại vận hành theo cơ chế kết hợp chặt chẽ giữa các tập đoàn độc quyền xuyên quốc gia (TNCs) với bộ máy nhà nước tư sản thông qua điều tiết tài khóa, tiền tệ và an sinh xã hội nhằm tự thích ứng và giảm thiểu khủng hoảng chu kỳ.
- **Liên hệ 2024–2026:** Dù dẫn đầu Cách mạng công nghiệp 4.0 (AI, IoT, dữ liệu lớn, bán dẫn), chủ nghĩa tư bản hiện đại vẫn không khắc phục được mâu thuẫn cơ bản giữa tính chất xã hội hóa của lực lượng sản xuất với chế độ chiếm hữu tư nhân, dẫn đến bất bình đẳng xã hội, thất nghiệp công nghệ và cạnh tranh chiến lược toàn cầu.

**5. Từ khóa Barem & Bẫy sai lầm:**

- **Từ khóa vàng:** Tiền đề kinh tế - chính trị - xã hội - tư tưởng, Quý tộc mới, Triết học Ánh sáng, Nhiệm vụ dân tộc và dân chủ, Cách mạng tư sản triệt để nhất, CNTB độc quyền nhà nước, Khả năng tự điều chỉnh, Mâu thuẫn nội tại bất khả khắc phục.
- **Bẫy 1:** Nhầm lẫn chủ nghĩa tư bản hiện đại đã thay đổi bản chất bóc lột nhờ chính sách an sinh xã hội — thực chất đó chỉ là phương thức kỹ thuật để ổn định hệ thống, mục tiêu tối cao vẫn là lợi nhuận
- **Bẫy 2:** Quên vai trò quyết định của quần chúng nhân dân khi chỉ kể tên giai cấp lãnh đạo tư sản

##### Bài 11.2: Chủ nghĩa xã hội từ năm 1917 đến nay (~6 phút đọc | 676 từ)

**1. Tổng quan (Hiểu nhanh 30 giây):**

Chủ nghĩa xã hội trở thành hiện thực từ Cách mạng tháng Mười Nga năm 1917 và bước đại đoàn kết thành lập Liên bang Xô viết năm 1922. Sau năm 1945, hệ thống xã hội chủ nghĩa mở rộng sang Đông Âu, châu Á và Mỹ Latinh nhưng lâm vào sụp đổ ở Liên Xô và Đông Âu (1989–1991) do mô hình bao cấp xơ cứng. Tuy nhiên, công cuộc Cải cách mở cửa ở Trung Quốc (1978) và Đổi mới ở Việt Nam (1986) đã chứng minh sức sống bền bỉ của con đường xã hội chủ nghĩa trong kỷ nguyên mới.

**2. Phân tầng Cấp Trường (Nền tảng — Trục sự kiện cốt lõi):**

- **Bối cảnh:** Sau Cách mạng tháng Mười (1917), các nước cộng hòa Xô viết non trẻ phát triển không đồng đều về kinh tế và đứng trước nguy cơ bao vây của chủ nghĩa đế quốc, đòi hỏi sự liên minh chặt chẽ để xây dựng và bảo vệ đất nước.
- **Chủ trương:** Thành lập Liên bang Cộng hòa xã hội chủ nghĩa Xô viết trên nguyên tắc tự nguyện, bình đẳng và quyền dân tộc tự quyết theo tư tưởng của V.I. Lê-nin.
- **Mốc bước ngoặt:** Thành lập Liên Xô (30/12/1922) và thông qua Hiến pháp đầu tiên (1924); sau năm 1945 CNXH mở rộng sang Đông Âu, Trung Quốc (1949), Việt Nam, Cu-ba (1959); giai đoạn 1989–1991 mô hình ở Đông Âu và Liên Xô sụp đổ; Trung Quốc cải cách mở cửa (1978) và Việt Nam Đổi mới (1986).
- **Kết quả:** Tạo sức mạnh tổng hợp giúp Liên Xô đánh bại phát xít; đưa Trung Quốc thành nền kinh tế lớn thứ hai thế giới và Việt Nam thoát khủng hoảng, hội nhập sâu rộng.

**3. Phân tầng Cấp Cụm (Vận dụng):**

- **Bản chất:** Sự thành công của Liên Xô thời kỳ đầu chứng minh tính ưu việt của liên minh các dân tộc bình đẳng, trong khi sự sụp đổ giai đoạn 1989–1991 bắt nguồn từ mô hình kế hoạch hóa tập trung quan liêu bao cấp kéo dài, chậm ứng dụng khoa học kỹ thuật và sai lầm chủ quan duy ý chí khi cải tổ.
- **Nghệ thuật chỉ đạo:** Cải cách ở Trung Quốc và Đổi mới ở Việt Nam đều lấy phát triển kinh tế làm trọng tâm, chuyển sang kinh tế thị trường nhưng kiên định vai trò lãnh đạo của Đảng Cộng sản và ổn định chính trị.
- **Ý nghĩa:** Khẳng định chủ nghĩa xã hội không bị triệt tiêu mà biết tự đổi mới để thích ứng với quy luật phát triển kinh tế hiện đại.

**4. Phân tầng Cấp Tỉnh/TP (Chuyên sâu & Thực tiễn 2024–2026):**

- **Phân tích chuyên sâu:** Cần phân biệt rạch ròi sự sụp đổ của một mô hình thể chế cụ thể ở Liên Xô – Đông Âu với bản chất khoa học của học thuyết Mác – Lê-nin. Thực tiễn Trung Quốc, Việt Nam, Cu-ba, Lào giai đoạn 2024–2026 chứng minh tính đa dạng của các mô hình đi lên chủ nghĩa xã hội.
- **Liên hệ 2024–2026:** Bài học từ sự sụp đổ của Liên Xô đòi hỏi Việt Nam hiện nay phải phòng chống suy thoái tư tưởng chính trị, giữ vững vai trò lãnh đạo của Đảng, phát triển kinh tế thị trường định hướng xã hội chủ nghĩa gắn với đột phá công nghệ và an sinh xã hội.

**5. Từ khóa Barem & Bẫy sai lầm:**

- **Từ khóa vàng:** Tự nguyện - Bình đẳng - Dân tộc tự quyết, Liên bang Xô viết (1922), Hệ thống thế giới, Mô hình tập trung quan liêu bao cấp, Chủ nghĩa xã hội mang đặc sắc Trung Quốc, Kinh tế thị trường định hướng XHCN, Kiên định sự lãnh đạo của Đảng Cộng sản.
- **Bẫy 1:** Đánh đồng sự sụp đổ của Liên Xô
- **Bẫy 2:** là sự phá sản của toàn bộ lý luận chủ nghĩa xã hội
- **Bẫy 3:** Nhầm lẫn Trung Quốc và Việt Nam chấp nhận đa nguyên chính trị, đa đảng khi chuyển sang kinh tế thị trường

##### Bài 11.3: Quá trình giành độc lập dân tộc của các nước Đông Nam Á (~6 phút đọc | 659 từ)

**1. Tổng quan (Hiểu nhanh 30 giây):**

Sở hữu vị trí địa – chiến lược huyết mạch và tài nguyên phong phú, hầu hết các quốc gia Đông Nam Á bị thực dân phương Tây xâm lược và biến thành thuộc địa từ thế kỷ XVI đến XIX. Chỉ duy nhất Vương quốc Xiêm giữ được độc lập tương đối nhờ cải cách toàn diện và ngoại giao khôn khéo. Nhân dân khu vực đã kiên cường đấu tranh qua nhiều xu hướng tư tưởng từ phong kiến, tư sản đến vô sản để giành lại độc lập hoàn toàn sau Chiến tranh thế giới thứ hai.

**2. Phân tầng Cấp Trường (Nền tảng — Trục sự kiện cốt lõi):**

- **Bối cảnh:** Chủ nghĩa tư bản phương Tây cần nguyên liệu, nhân công và thị trường, trong khi chế độ phong kiến Đông Nam Á lâm vào khủng hoảng. Sau khi thôn tính, thực dân áp dụng chính sách "chia để trị", bóc lột kinh tế và ngu dân.
- **Chủ trương:** Nhân dân các nước đứng lên đấu tranh giành độc lập qua 4 giai đoạn: phong trào yêu nước theo hệ tư tưởng phong kiến (cuối XIX – đầu XX), xu hướng dân chủ tư sản (1900–1920), xu hướng vô sản và chống phát xít Nhật (1920–1945), và hoàn thành giải phóng dân tộc (1945–1975).
- **Mốc bước ngoặt:** Cải cách của Rama IV (1851) và Rama V (1868) ở Xiêm; sự ra đời của các Đảng Cộng sản (1920–1930); "khoảng trống quyền lực" tháng 8/1945 khi Nhật đầu hàng Đồng minh giúp In-đô-nê-xi-a, Việt Nam, Lào tuyên bố độc lập.
- **Kết quả:** Toàn bộ các nước Đông Nam Á giành được độc lập bằng con đường kháng chiến vũ trang hoặc đàm phán hòa bình, bước vào công cuộc tái thiết quốc gia.

**3. Phân tầng Cấp Cụm (Vận dụng):**

- **Bản chất:** Cuộc đấu tranh giải phóng dân tộc ở Đông Nam Á là quá trình chuyển dịch từ tự phát sang tự giác, từ bế tắc của hệ tư tưởng phong kiến – tư sản sang sự lãnh đạo quyết định của giai cấp vô sản ở nhiều quốc gia.
- **Nghệ thuật chỉ đạo:** Trường hợp Xiêm thể hiện nghệ thuật kết hợp cải cách nội trị (xóa nô lệ, hiện đại hóa hành chính – giáo dục) với ngoại giao "nước đệm" giữa Anh và Pháp, chấp nhận nhượng địa vùng ven để giữ chủ quyền cốt lõi.
- **Ý nghĩa:** Góp phần làm sụp đổ hoàn toàn hệ thống thuộc địa của chủ nghĩa thực dân cũ trên toàn thế giới, mở ra kỷ nguyên độc lập và liên kết khu vực.

**4. Phân tầng Cấp Tỉnh/TP (Chuyên sâu & Thực tiễn 2024–2026):**

- **Phân tích chuyên sâu:** Cần lý giải sâu sắc tính đa dạng trong phương thức giành độc lập (kháng chiến vũ trang quyết liệt ở Việt Nam, Lào, In-đô-nê-xi-a so với thương lượng hòa bình từng bước ở Phi-líp-pin, Mã Lai, Xin-ga-po) xuất phát từ thái độ của nước chính quốc và tương quan lực lượng nội tại.
- **Liên hệ 2024–2026:** Bài học về đường lối cải cách tự cường và ngoại giao khôn khéo giữa các cường quốc của Xiêm là kinh nghiệm thực tiễn quý báu cho các nước vừa và nhỏ Đông Nam Á trong việc giữ vững tự chủ chiến lược trước cạnh tranh nước lớn hiện nay.

**5. Từ khóa Barem & Bẫy sai lầm:**

- **Từ khóa vàng:** Vị trí địa - chiến lược, Chính sách "chia để trị", Cải cách Rama V, Ngoại giao nước đệm, Chuyển dịch xu hướng cứu nước, Khoảng trống quyền lực (8/1945), Kháng chiến vũ trang và Đàm phán hòa bình.
- **Bẫy 1:** Quy nguyên nhân giữ độc lập của Xiêm hoàn toàn do vị trí địa lý tự nhiên mà bỏ qua nhân tố chủ quan quyết định là cải cách và ngoại giao
- **Bẫy 2:** Khái quát sai rằng mọi nước Đông Nam Á đều giành độc lập bằng đấu tranh vũ trang

#### Chủ đề: Bảo vệ Tổ quốc, Cải cách & Chủ quyền Biển Đông

##### Bài 11.4: Chiến tranh bảo vệ Tổ quốc và Chiến tranh giải phóng dân tộc trong lịch sử Việt Nam (Thế kỷ X – XVIII) (~6 phút đọc | 671 từ)

**1. Tổng quan (Hiểu nhanh 30 giây):**

Từ thế kỷ X đến cuối thế kỷ XVIII, dân tộc Việt Nam liên tục đứng trước thử thách sinh tử từ các đại đế quốc xâm lược (Tống, Mông – Nguyên, Minh, Thanh) và ách đô hộ ngoại bang. Dưới sự lãnh đạo của các triều đại Ngô, Lý, Trần và các anh hùng dân tộc Lê Lợi, Nguyễn Trãi, Quang Trung, nhân dân ta đã giành thắng lợi vang dội. Sức mạnh chiến thắng bắt nguồn từ lòng yêu nước, khối đại đoàn kết toàn dân và nghệ thuật quân sự độc đáo "lấy ít địch nhiều".

**2. Phân tầng Cấp Trường (Nền tảng — Trục sự kiện cốt lõi):**

- **Bối cảnh:** Sau chiến thắng Bạch Đằng (938), quốc gia Đại Việt độc lập thường xuyên đối mặt với tham vọng bành trướng của phong kiến phương Bắc và tập đoàn Xiêm – Thanh thế kỷ XVIII.
- **Chủ trương:** Kiên quyết huy động sức mạnh toàn dân bảo vệ chủ quyền (khi có độc lập) hoặc tiến hành khởi nghĩa giải phóng dân tộc (khi bị đô hộ như thời thuộc Minh 1407–1427).
- **Mốc bước ngoặt:** Kháng chiến chống Tống thời Lý (1075–1077) với phòng tuyến Như Nguyệt; Ba lần chống Mông – Nguyên thời Trần (1258, 1285, 1287–1288) với chiến thắng Bạch Đằng; Khởi nghĩa Lam Sơn (1418–1427) với thắng lợi Chi Lăng – Xương Giang; Phong trào Tây Sơn đánh tan quân Xiêm tại Rạch Gầm – Xoài Mút (1785) và quân Thanh tại Ngọc Hồi – Đống Đa (1789).
- **Kết quả:** Bảo vệ vững chắc nền độc lập, chủ quyền lãnh thổ Đại Việt và đập tan mọi mưu đồ đồng hóa, xâm lược.

**3. Phân tầng Cấp Cụm (Vận dụng):**

- **Bản chất:** Sự kết hợp chặt chẽ giữa tính chính nghĩa của chiến tranh nhân dân với nghệ thuật quân sự sáng tạo: "tiên phát chế nhân" (thời Lý), "vườn không nhà trống" và "tránh thế mạnh, đánh thế yếu" (thời Trần), "vây thành diệt viện" và "tâm công" (Lam Sơn), "thần tốc, táo bạo, bất ngờ" (Tây Sơn).
- **Nghệ thuật chỉ đạo:** Biết kết thúc chiến tranh đúng lúc bằng biện pháp ngoại giao hòa hiếu (chủ động giảng hòa thời Lý, Hội thề Đông Quan thời Lê Lợi) để giữ thể diện nước lớn và bảo đảm hòa bình lâu dài.
- **Ý nghĩa:** Hun đúc truyền thống yêu nước, bản lĩnh kiên cường và để lại kho tàng nghệ thuật quân sự kinh điển cho các thế hệ sau.

**4. Phân tầng Cấp Tỉnh/TP (Chuyên sâu & Thực tiễn 2024–2026):**

- **Phân tích chuyên sâu:** Tư tưởng xuyên suốt tạo nên sức mạnh bền vững chính là triết lý "Khoan thư sức dân để làm kế sâu rễ bền gốc" (Trần Hưng Đạo) và tư tưởng nhân nghĩa "Lấy đại nghĩa thắng hung tàn" (Nguyễn Trãi). Khi nào triều đình xa rời lòng dân (như nhà Hồ năm 1407), cuộc kháng chiến sẽ thất bại.
- **Liên hệ 2024–2026:** Bài học "giữ nước từ khi nước chưa nguy", xây dựng thế trận lòng dân và kết hợp sức mạnh quốc phòng với ngoại giao hòa bình tiếp tục là kim chỉ nam trong chiến lược bảo vệ Tổ quốc từ sớm, từ xa hiện nay.

**5. Từ khóa Barem & Bẫy sai lầm:**

- **Từ khóa vàng:** Tiên phát chế nhân, Vườn không nhà trống, Vây thành diệt viện, Hội thề Đông Quan, Thần tốc - Táo bạo - Bất ngờ, Phục kích thủy bộ, Khoan thư sức dân, Đại đoàn kết toàn dân.
- **Bẫy 1:** Nhầm lẫn giữa "chiến tranh bảo vệ Tổ quốc" (khi đang có độc lập: Lý, Trần, Tây Sơn) với "chiến tranh giải phóng dân tộc" (khi đã mất nước: Khởi nghĩa Lam Sơn)
- **Bẫy 2:** Đồng nhất cơ chế trận thủy chiến Bạch Đằng 1288 (lợi dụng thủy triều và bãi cọc chặn đường rút của địch) với Rạch Gầm – Xoài Mút 1785 (phục kích thủy bộ bằng hỏa lực khi địch đang tiến quân)

##### Bài 11.5: Một số cuộc cải cách lớn trong lịch sử Việt Nam (Trước năm 1858) (~6 phút đọc | 669 từ)

**1. Tổng quan (Hiểu nhanh 30 giây):**

Lịch sử phong kiến Việt Nam ghi nhận ba cuộc cải cách thể chế tiêu biểu của Hồ Quý Ly (cuối XIV – đầu XV), Lê Thánh Tông (thế kỷ XV) và Minh Mạng (nửa đầu XIX). Các cuộc cải cách này ra đời nhằm giải quyết khủng hoảng xã hội hoặc hoàn thiện bộ máy quản trị quốc gia thống nhất trên các mặt hành chính, kinh tế, pháp luật và giáo dục. Thành công hay thất bại của từng cuộc cải cách để lại những bài học quản trị nhà nước vô giá cho công cuộc Đổi mới hiện đại.

**2. Phân tầng Cấp Trường (Nền tảng — Trục sự kiện cốt lõi):**

- **Bối cảnh:** Hồ Quý Ly cải cách khi nhà Trần suy thoái, kinh tế kiệt quệ, nguy cơ giặc Minh; Lê Thánh Tông cải cách khi đất nước thịnh trị nhưng bộ máy cồng kềnh; Minh Mạng cải cách khi lãnh thổ thống nhất nhưng hành chính bị phân quyền (Bắc Thành, Gia Định Thành).
- **Chủ trương:** Hồ Quý Ly hạn chế thế lực quý tộc Trần và tăng tiềm lực quốc phòng; Lê Thánh Tông tập trung quyền lực tối cao về tay vua và đề cao Nho giáo; Minh Mạng xóa bỏ tổng trấn, thống nhất hành chính toàn quốc.
- **Mốc bước ngoặt:** Hồ Quý Ly ban hành Hạn điền, Hạn nô, tiền giấy Thông bảo hội sao; Lê Thánh Tông lập 6 Bộ – 6 Khoa, chia 13 Đạo thừa tuyên, ban hành Quốc triều hình luật (1483); Minh Mạng lập Nội các, Cơ mật viện và chia cả nước thành 30 tỉnh cùng phủ Thừa Thiên (1831–1832).
- **Kết quả:** Hồ Quý Ly thất bại trước quân Minh (1407); Lê Thánh Tông đưa Đại Việt lên đỉnh cao quân chủ chuyên chế; Minh Mạng tạo dựng khung địa giới các tỉnh kéo dài tới ngày nay.

**3. Phân tầng Cấp Cụm (Vận dụng):**

- **Bản chất:** Đây là quá trình vận động hoàn thiện thể chế quân chủ tập quyền Việt Nam, chuyển từ mô hình thân dân quý tộc Lý – Trần sang chuyên chế tập quyền quan liêu Nho giáo.
- **Nghệ thuật chỉ đạo:** Lê Thánh Tông thiết lập cơ chế giám sát chéo giữa 6 Bộ và 6 Khoa cùng Đô ty – Thừa ty – Hiến ty tại địa phương để chống lạm quyền; Minh Mạng áp dụng quy chế "Hồi tỵ" ngăn chặn tham nhũng, bè phái.
- **Ý nghĩa:** Khẳng định tư duy quản trị quốc gia độc lập, sáng tạo và tinh thần thượng tôn pháp luật (tiêu biểu là Luật Hồng Đức bảo vệ quyền lợi phụ nữ và dân thường).

**4. Phân tầng Cấp Tỉnh/TP (Chuyên sâu & Thực tiễn 2024–2026):**

- **Phân tích chuyên sâu:** Cần đánh giá khách quan cải cách Hồ Quý Ly theo nguyên tắc lịch sử tính: tư tưởng cải cách rất táo bạo, tiến bộ (đề cao chữ Nôm, cải tổ thi cử) nhưng thất bại do thực hiện quá vội vã, gây xáo trộn thị trường tiền tệ và đánh mất lòng dân.
- **Liên hệ 2024–2026:** Bài học áp dụng vào công cuộc tinh gọn bộ máy hành chính, chuyển đổi số quản trị công, phòng chống tham nhũng (từ quy chế Hồi tỵ và giám sát chéo) và lấy dân làm gốc trong mọi quyết sách cải cách hiện nay.

**5. Từ khóa Barem & Bẫy sai lầm:**

- **Từ khóa vàng:** Hạn điền - Hạn nô, Thông bảo hội sao, 13 Đạo thừa tuyên, Quốc triều hình luật (Luật Hồng Đức), Nội các và Cơ mật viện, 30 tỉnh và phủ Thừa Thiên, Quy chế Hồi tỵ, Trung ương tập quyền cao độ.
- **Bẫy 1:** Phủ nhận sạch trơn giá trị tiến bộ của cải cách Hồ Quý Ly chỉ vì triều Hồ thất bại năm 1407
- **Bẫy 2:** Nhầm lẫn mục tiêu cải cách của Lê Thánh Tông (hoàn thiện mô hình tập quyền thời thịnh trị) với Minh Mạng (xóa bỏ phân quyền tổng trấn sau thống nhất lãnh thổ)

##### Bài 11.6: Lịch sử bảo vệ chủ quyền, các quyền và lợi ích hợp pháp của Việt Nam ở Biển Đông (~6 phút đọc | 642 từ)

**1. Tổng quan (Hiểu nhanh 30 giây):**

Biển Đông là tuyến hàng hải huyết mạch và không gian sinh tồn chiến lược gắn liền với an ninh quốc phòng cùng kinh tế biển của Việt Nam. Lịch sử khẳng định Việt Nam là nhà nước đầu tiên phát hiện, xác lập và thực thi chủ quyền liên tục, hòa bình đối với hai quần đảo Hoàng Sa và Trường Sa từ thế kỷ XVII đến nay. Hiện nay, Việt Nam kiên trì đấu tranh bảo vệ chủ quyền bằng biện pháp hòa bình dựa trên bằng chứng lịch sử và luật pháp quốc tế.

**2. Phân tầng Cấp Trường (Nền tảng — Trục sự kiện cốt lõi):**

- **Bối cảnh:** Biển Đông nối liền Ấn Độ Dương và Thái Bình Dương, giàu hải sản và dầu khí, đóng vai trò tuyến phòng thủ hướng biển sống còn của Việt Nam.
- **Chủ trương:** Xác lập, quản lý liên tục hai quần đảo Hoàng Sa và Trường Sa qua mọi thời đại và giải quyết tranh chấp bằng biện pháp hòa bình.
- **Mốc bước ngoặt:** Thế kỷ XVII, Chúa Nguyễn lập Đội Hoàng Sa và Đội Bắc Hải; Thế kỷ XIX, vua Minh Mạng cắm mốc, vẽ bản đồ, dựng miếu, ghi nhận trong Châu bản nhà Nguyễn và Đại Nam thực lục; Thế kỷ XX, chính quyền Pháp, Việt Nam Cộng hòa và Nhà nước CHXHCN Việt Nam tiếp tục quản lý liên tục; Năm 1994 phê chuẩn Công ước UNCLOS 1982 và năm 2012 ban hành Luật Biển Việt Nam.
- **Kết quả:** Xây dựng hệ thống bằng chứng lịch sử và cơ sở pháp lý vững chắc khẳng định chủ quyền không thể chối cãi của Việt Nam.

**3. Phân tầng Cấp Cụm (Vận dụng):**

- **Bản chất:** Việc xác lập chủ quyền của Việt Nam đáp ứng đầy đủ nguyên tắc luật pháp quốc tế về chiếm hữu thực sự, thực thi liên tục, hòa bình và công khai, không phải chỉ là phát hiện địa lý đơn thuần.
- **Nghệ thuật chỉ đạo:** Kết hợp chặt chẽ sức mạnh thực thi chủ quyền trên thực địa (kinh tế biển, quốc phòng toàn dân) với đấu tranh pháp lý và ngoại giao đa phương (Tuyên bố DOC, thúc đẩy Bộ Quy tắc COC).
- **Ý nghĩa:** Khẳng định trách nhiệm của Việt Nam trong việc duy trì hòa bình, ổn định, an ninh và tự do hàng hải trên Biển Đông.

**4. Phân tầng Cấp Tỉnh/TP (Chuyên sâu & Thực tiễn 2024–2026):**

- **Phân tích chuyên sâu:** Nắm vững ranh giới pháp lý theo UNCLOS 1982: Nội thủy và Lãnh hải (12 hải lý) thuộc chủ quyền tuyệt đối; Vùng đặc quyền kinh tế - EEZ (200 hải lý) và Thềm lục địa thuộc quyền chủ quyền kinh tế và quyền tài phán, đồng thời tôn trọng quyền tự do hàng hải quốc tế.
- **Liên hệ 2024–2026:** Trước các diễn biến phức tạp trên Biển Đông và cạnh tranh nước lớn, thế hệ trẻ cần trang bị kiến thức pháp lý chuẩn xác để phản bác luận điệu sai trái trên không gian mạng và góp phần phát triển kinh tế biển bền vững.

**5. Từ khóa Barem & Bẫy sai lầm:**

- **Từ khóa vàng:** Đội Hoàng Sa và Đội Bắc Hải, Châu bản nhà Nguyễn, Chiếm hữu thực sự - liên tục - hòa bình, Công ước UNCLOS 1982, Luật Biển Việt Nam 2012, Chủ quyền và Quyền chủ quyền, Tuyên bố DOC - Bộ Quy tắc COC, Giải pháp hòa bình.
- **Bẫy 1:** Dùng lẫn lộn khái niệm pháp lý "chủ quyền" (áp dụng cho lãnh hải 12 hải lý) với "quyền chủ quyền" (áp dụng cho vùng đặc quyền kinh tế 200 hải lý)
- **Bẫy 2:** Cho rằng việc phát hiện địa lý suông đã đủ tạo nên chủ quyền quốc gia

### KHỐI LỚP 12 (ƯU TIÊN 2)

#### Chủ đề: Thế giới sau 1945 & Cộng đồng ASEAN

##### Bài 12.1: Liên hợp quốc và Trật tự thế giới trong & sau Chiến tranh lạnh (~6 phút đọc | 673 từ)

**1. Tổng quan (Hiểu nhanh 30 giây):**

Cuối Chiến tranh thế giới thứ hai, các cường quốc Đồng minh lập ra Liên hợp quốc nhằm duy trì hòa bình thế giới, đồng thời xác lập Trật tự hai cực I-an-ta chia thế giới thành hai phe đối lập. Suốt giai đoạn 1947–1989, quan hệ quốc tế bị chi phối bởi cuộc Chiến tranh lạnh căng thẳng giữa Mỹ và Liên Xô. Sau khi Liên Xô sụp đổ năm 1991, thế giới dịch chuyển sang xu thế đa cực, nhiều trung tâm với trọng tâm là phát triển kinh tế và đối thoại hòa bình.

**2. Phân tầng Cấp Trường (Nền tảng — Trục sự kiện cốt lõi):**

- **Bối cảnh:** Đầu năm 1945, phe Đồng minh đứng trước yêu cầu cấp bách tiêu diệt tận gốc phát xít, tổ chức lại trật tự thế giới và ngăn chặn chiến tranh thế giới mới. Sau chiến tranh, mâu thuẫn hệ tư tưởng và chiến lược giữa Mỹ và Liên Xô bùng phát.
- **Chủ trương:** Thành lập Liên hợp quốc dựa trên nguyên tắc bình đẳng chủ quyền, không can thiệp nội bộ, giải quyết tranh chấp hòa bình và sự nhất trí của 5 nước Ủy viên thường trực Hội đồng Bảo an. Trong Chiến tranh lạnh, Mỹ thực hiện chiến lược "ngăn chặn" (Kế hoạch Mác-san, NATO), Liên Xô lập SEV và Hiệp ước Vác-xơ-va đối trọng.
- **Mốc bước ngoặt:** Hội nghị I-an-ta (2/1945); Hiến chương Liên hợp quốc có hiệu lực (24/10/1945); Thông điệp Tơ-ru-man (1947); Chiến tranh lạnh kết thúc (12/1989) và Liên Xô tan rã (12/1991) mở ra xu thế đa cực.
- **Kết quả:** Trật tự hai cực chấm dứt; Liên hợp quốc tiếp tục là diễn đàn đa phương lớn nhất; Việt Nam gia nhập LHQ ngày 20/9/1977 (thành viên thứ 149).

**3. Phân tầng Cấp Cụm (Vận dụng):**

- **Bản chất:** Chiến tranh lạnh là cuộc đối đầu không nổ súng trực tiếp giữa hai siêu cường nhờ thế cân bằng răn đe hạt nhân, nhưng lại gây ra các cuộc chiến tranh ủy nhiệm khốc liệt (Triều Tiên, Việt Nam).
- **Nghệ thuật chỉ đạo:** Sau năm 1991, các trung tâm quyền lực mới (Trung Quốc, Nga, EU, Ấn Độ, Nhật Bản) vươn lên làm suy giảm sức mạnh tương đối của Mỹ, chuyển cạnh tranh từ chạy đua quân sự sang sức mạnh tổng hợp kinh tế và khoa học – công nghệ.
- **Ý nghĩa:** Cho thấy đối đầu phe khối không mang lại an ninh bền vững; nguyên tắc tôn trọng luật pháp quốc tế của Liên hợp quốc là nền tảng duy trì ổn định toàn cầu.

**4. Phân tầng Cấp Tỉnh/TP (Chuyên sâu & Thực tiễn 2024–2026):**

- **Phân tích chuyên sâu:** Cần nhận diện đúng vai trò của Liên hợp quốc: dù có hạn chế và chưa thể ngăn chặn mọi xung đột cục bộ, tổ chức này vẫn đóng vai trò không thể thay thế trong gìn giữ hòa bình, tái thiết sau xung đột và bảo vệ quyền con người.
- **Liên hệ 2024–2026:** Trong xu thế đa cực và cạnh tranh chiến lược nước lớn hiện nay, Việt Nam vừa tận dụng cơ hội thu hút vốn, công nghệ từ nhiều trung tâm lớn, vừa kiên trì chính sách quốc phòng "4 không" và đóng góp tích cực vào lực lượng gìn giữ hòa bình Liên hợp quốc để bảo vệ tự chủ chiến lược.

**5. Từ khóa Barem & Bẫy sai lầm:**

- **Từ khóa vàng:** Hội nghị I-an-ta (2/1945), Trật tự hai cực, Nguyên tắc nhất trí 5 nước thường trực, Chiến tranh lạnh, Chiến tranh ủy nhiệm, Xu thế đa cực nhiều trung tâm, Suy giảm sức mạnh tương đối của Mỹ, Sức mạnh tổng hợp quốc gia.
- **Bẫy 1:** Nhầm ngày ký Hiến chương LHQ (26/6/1945) với ngày thành lập chính thức khi Hiến chương có hiệu lực (24/10/1945)
- **Bẫy 2:** Hiểu sai "đa cực" là Mỹ không còn là cường quốc số 1 — thực chất Mỹ chỉ suy giảm tương đối nhưng vẫn là siêu cường có ảnh hưởng lớn nhất

##### Bài 12.2: Hiệp hội các quốc gia Đông Nam Á (ASEAN) và Cộng đồng ASEAN (~6 phút đọc | 608 từ)

**1. Tổng quan (Hiểu nhanh 30 giây):**

Ra đời năm 1967 giữa bối cảnh Chiến tranh lạnh chia rẽ khu vực, ASEAN khởi đầu là một diễn đàn hợp tác lỏng lẻo của 5 nước nhằm tự cường và hạn chế can thiệp từ bên ngoài. Trải qua hơn nửa thế kỷ, ASEAN mở rộng quy tụ toàn bộ Đông Nam Á và chính thức thành lập Cộng đồng ASEAN năm 2015 với ba trụ cột gắn kết. Sự gia nhập của Việt Nam (1995) và Timor-Leste (2025) khẳng định sức sống đoàn kết của một cộng đồng hòa bình, năng động.

**2. Phân tầng Cấp Trường (Nền tảng — Trục sự kiện cốt lõi):**

- **Bối cảnh:** Các quốc gia Đông Nam Á sau khi giành độc lập đối mặt với khó khăn kinh tế và nguy cơ bị lôi kéo vào đối đầu của các cường quốc trong Chiến tranh lạnh.
- **Chủ trương:** Ký Tuyên bố Băng Cốc (8/8/1967) thành lập ASEAN dựa trên mục tiêu hòa bình, ổn định, hợp tác kinh tế – văn hóa và nguyên tắc "Phương cách ASEAN" (tôn trọng chủ quyền, không can thiệp nội bộ, đồng thuận).
- **Mốc bước ngoặt:** Chia đúng 4 giai đoạn theo GDPT 2018: 1967–1976 (khởi đầu, ký Hiệp ước Ba-li 1976); 1976–1999 (mở rộng ASEAN 10, Việt Nam gia nhập ngày 28/7/1995); 1999–2015 (thông qua Hiến chương ASEAN 2007/2008 và lập Cộng đồng ASEAN ngày 31/12/2015); 2015–nay (phát triển 3 trụ cột và kết nạp Timor-Leste ngày 26/10/2025).
- **Kết quả:** Biến Đông Nam Á từ khu vực xung đột thành không gian hòa bình, thịnh vượng với ba trụ cột: Cộng đồng Chính trị – An ninh (APSC), Cộng đồng Kinh tế (AEC) và Cộng đồng Văn hóa – Xã hội (ASCC).

**3. Phân tầng Cấp Cụm (Vận dụng):**

- **Bản chất:** Sự kiện Việt Nam gia nhập ASEAN (1995) đóng vai trò đột phá, xóa bỏ hoàn toàn thế đối đầu giữa nhóm nước Đông Dương và ASEAN, hiện thực hóa ý tưởng Đông Nam Á thống nhất.
- **Nghệ thuật chỉ đạo:** Duy trì "Vai trò trung tâm của ASEAN" (ASEAN Centrality) thông qua cơ chế đối thoại cởi mở và nguyên tắc đồng thuận, giúp cân bằng quan hệ với các cường quốc bên ngoài.
- **Ý nghĩa:** Tạo môi trường an ninh thuận lợi và thị trường thống nhất cho các nước thành viên phát triển kinh tế, nâng cao vị thế quốc tế của khu vực.

**4. Phân tầng Cấp Tỉnh/TP (Chuyên sâu & Thực tiễn 2024–2026):**

- **Phân tích chuyên sâu:** Cần đối chiếu cơ chế hợp tác của Cộng đồng ASEAN với Liên minh châu Âu (EU): ASEAN không phải một siêu nhà nước nhất thể hóa hay liên minh quân sự mà là tổ chức liên chính phủ đề cao chủ quyền quốc gia và đồng thuận.
- **Liên hệ 2024–2026:** Với việc Timor-Leste trở thành thành viên thứ 11 (26/10/2025) và Tầm nhìn Cộng đồng ASEAN 2045, Việt Nam cần phát huy vai trò nòng cốt trong thu hẹp khoảng cách phát triển, ứng phó biến đổi khí hậu và bảo vệ đoàn kết ASEAN trước vấn đề Biển Đông.

**5. Từ khóa Barem & Bẫy sai lầm:**

- **Từ khóa vàng:** Tuyên bố Băng Cốc (1967), Hiệp ước Ba-li (1976), Phương cách ASEAN (ASEAN Way), Nguyên tắc đồng thuận, Hiến chương ASEAN, Ba trụ cột (APSC - AEC - ASCC), Vai trò trung tâm của ASEAN, Thành viên thứ 11 Timor-Leste (2025).
- **Bẫy 1:** Hiểu nhầm Cộng đồng Chính trị – An ninh (APSC) là một liên minh quân sự hay khối phòng thủ chung
- **Bẫy 2:** Áp dụng cách phân kỳ giai đoạn cũ thay vì 4 giai đoạn chuẩn của GDPT 2018

#### Chủ đề: Cách mạng tháng Tám & Các cuộc Kháng chiến (1945–nay)

##### Bài 12.3: Cách mạng tháng Tám năm 1945 (~6 phút đọc | 674 từ)

**1. Tổng quan (Hiểu nhanh 30 giây):**

Cách mạng tháng Tám năm 1945 là bước ngoặt vĩ đại chấm dứt hơn 80 năm đô hộ của thực dân Pháp, ách thống trị của phát xít Nhật và chế độ quân chủ chuyên chế hơn 1000 năm. Dưới sự lãnh đạo của Đảng Cộng sản Đông Dương và Chủ tịch Hồ Chí Minh, nhân dân cả nước đã chớp lấy thời cơ "ngàn năm có một" khi Nhật đầu hàng Đồng minh để giành chính quyền nhanh chóng, ít đổ máu. Thắng lợi này khai sinh nước Việt Nam Dân chủ Cộng hòa, mở ra kỷ nguyên độc lập, tự do.

**2. Phân tầng Cấp Trường (Nền tảng — Trục sự kiện cốt lõi):**

- **Bối cảnh:** Trong Chiến tranh thế giới thứ hai, nhân dân Việt Nam chịu cảnh "một cổ hai tròng" dưới ách thống trị của Pháp và Nhật. Đêm 9/3/1945, Nhật đảo chính Pháp. Tháng 8/1945, phát xít Nhật đầu hàng Đồng minh vô điều kiện, tạo ra "khoảng trống quyền lực" ở Đông Dương.
- **Chủ trương:** Từ Hội nghị Trung ương 8 (5/1941), Đảng đặt nhiệm vụ giải phóng dân tộc lên hàng đầu, thành lập Mặt trận Việt Minh. Tháng 8/1945, Đảng phát động Tổng khởi nghĩa giành chính quyền trước khi quân Đồng minh vào Đông Dương.
- **Mốc bước ngoặt:** Chỉ thị "Nhật – Pháp bắn nhau và hành động của chúng ta" (12/3/1945) mở đầu cao trào kháng Nhật; Khởi nghĩa thắng lợi ở Bắc Giang, Hải Dương, Hà Tĩnh, Quảng Nam, tiếp đến Hà Nội (19/8), Huế (23/8), Sài Gòn (25/8); Chủ tịch Hồ Chí Minh đọc Tuyên ngôn Độc lập ngày 2/9/1945.
- **Kết quả:** Giành chính quyền trọn vẹn trên toàn quốc chỉ trong vòng 15 ngày (14/8–28/8/1945), thành lập Nhà nước Việt Nam Dân chủ Cộng hòa.

**3. Phân tầng Cấp Cụm (Vận dụng):**

- **Bản chất:** Đây là cuộc cách mạng giải phóng dân tộc mang tính chất dân tộc và dân chủ nhân dân, trong đó tính chất dân tộc là điển hình, kết hợp lực lượng chính trị của quần chúng (giữ vai trò quyết định) với lực lượng vũ trang làm nòng cốt.
- **Nghệ thuật chỉ đạo:** Nghệ thuật chuẩn bị lực lượng lâu dài (15 năm từ khi thành lập Đảng), tiến từ khởi nghĩa từng phần lên Tổng khởi nghĩa và đặc biệt là nghệ thuật nhận định, chớp đúng thời cơ chiến lược.
- **Ý nghĩa:** Phá tan xiềng xích thực dân – phát xít, đưa nhân dân từ thân phận nô lệ lên làm chủ đất nước, đồng thời cổ vũ mạnh mẽ phong trào giải phóng dân tộc thế giới.

**4. Phân tầng Cấp Tỉnh/TP (Chuyên sâu & Thực tiễn 2024–2026):**

- **Phân tích chuyên sâu:** Thời cơ Cách mạng tháng Tám là "thời cơ vàng" tồn tại trong khoảng thời gian cực ngắn (từ khi Nhật đầu hàng Đồng minh ngày 15/8 đến trước khi quân Anh, Tưởng kéo vào Đông Dương đầu tháng 9/1945). Thành công đến từ việc kết hợp nhuần nhuyễn nhân tố chủ quan (sự chuẩn bị chu đáo của Đảng) với điều kiện khách quan thuận lợi.
- **Liên hệ 2024–2026:** Bài học về "thời cơ" và "nguy cơ" giúp Việt Nam ngày nay chủ động nắm bắt cơ hội từ cuộc Cách mạng công nghiệp 4.0 và chuyển dịch chuỗi cung ứng toàn cầu, đồng thời kiên quyết đẩy lùi nguy cơ tụt hậu kinh tế.

**5. Từ khóa Barem & Bẫy sai lầm:**

- **Từ khóa vàng:** Hội nghị Trung ương 8 (5/1941), Mặt trận Việt Minh, Khoảng trống quyền lực, Thời cơ cách mạng chín muồi, Khởi nghĩa từng phần lên Tổng khởi nghĩa, Lực lượng chính trị kết hợp vũ trang, Tính chất dân tộc điển hình, Kỷ nguyên độc lập tự do.
- **Bẫy 1:** Nhầm lẫn Cách mạng tháng Tám là cuộc cách mạng giải quyết triệt để nhiệm vụ ruộng đất cho nông dân — thực chất vấn đề ruộng đất chỉ được giải quyết triệt để sau này trong cải cách ruộng đất
- **Bẫy 2:** Xem nhẹ vai trò quyết định của lực lượng chính trị quần chúng

##### Bài 12.4: Cuộc kháng chiến chống thực dân Pháp (1945–1954) (~6 phút đọc | 644 từ)

**1. Tổng quan (Hiểu nhanh 30 giây):**

Ngay sau Cách mạng tháng Tám, nước Việt Nam Dân chủ Cộng hòa non trẻ rơi vào tình thế "ngàn cân treo sợi tóc" trước nạn đói, nạn dốt, khó khăn tài chính và âm mưu tái xâm lược của thực dân Pháp. Thực hiện đường lối kháng chiến toàn dân, toàn diện, trường kỳ và tự lực cánh sinh, quân dân ta từng bước làm phá sản kế hoạch của Pháp. Đỉnh cao là chiến thắng Điện Biên Phủ (1954), buộc Pháp ký Hiệp định Giơ-ne-vơ công nhận độc lập và giải phóng miền Bắc.

**2. Phân tầng Cấp Trường (Nền tảng — Trục sự kiện cốt lõi):**

- **Bối cảnh:** Pháp núp sau quân Anh nổ súng ở Nam Bộ đêm 22 rạng 23/9/1945; miền Bắc có 20 vạn quân Tưởng. Khi khả năng hòa hoãn không còn, Pháp gửi tối hậu thư (18/12/1946).
- **Chủ trương:** Trước 19/12/1946 thực hiện sách lược hòa hoãn ("Hoa – Việt thân thiện", Hiệp định Sơ bộ 6/3/1946) để đuổi Tưởng và chuẩn bị lực lượng. Từ 19/12/1946, tiến hành kháng chiến toàn dân, toàn diện, lâu dài, dựa vào sức mình là chính và tranh thủ ủng hộ quốc tế.
- **Mốc bước ngoặt:** Cuộc chiến đấu ở các đô thị Bắc vĩ tuyến 16 (1946–1947); Chiến dịch Việt Bắc thu – đông 1947; Chiến dịch Biên giới thu – đông 1950; Chiến thắng Điện Biên Phủ (7/5/1954) và Hiệp định Giơ-ne-vơ (21/7/1954).
- **Kết quả:** Đập tan hoàn toàn kế hoạch Na-va, chấm dứt gần một thế kỷ thống trị của thực dân Pháp, giải phóng hoàn toàn miền Bắc.

**3. Phân tầng Cấp Cụm (Vận dụng):**

- **Bản chất:** Cuộc kháng chiến là sự tiếp tục sự nghiệp cách mạng dân tộc dân chủ nhân dân thông qua nhiệm vụ kép "vừa kháng chiến, vừa kiến quốc", xây dựng hậu phương vững chắc song song với chiến đấu.
- **Nghệ thuật chỉ đạo:** Chuyển hóa cục diện chiến tranh qua từng chiến dịch: Việt Bắc (1947) làm phá sản "đánh nhanh thắng nhanh"; Biên giới (1950) khai thông biên giới Việt – Trung và giành thế chủ động trên chiến trường chính Bắc Bộ; Điện Biên Phủ (1954) chuyển phương châm từ "đánh nhanh thắng nhanh" sang "đánh chắc, tiến chắc".
- **Ý nghĩa:** Giáng đòn quyết định làm tan rã hệ thống thuộc địa của chủ nghĩa thực dân cũ trên phạm vi toàn cầu.

**4. Phân tầng Cấp Tỉnh/TP (Chuyên sâu & Thực tiễn 2024–2026):**

- **Phân tích chuyên sâu:** Cần làm rõ tác động hai chiều từ bàn cờ Chiến tranh lạnh: từ năm 1950, Việt Nam nhận được viện trợ từ Liên Xô, Trung Quốc, đồng thời Mỹ can thiệp sâu vào chiến tranh Đông Dương; thắng lợi quân sự tại Điện Biên Phủ là chỗ dựa quyết định để đấu tranh trên bàn đàm phán Giơ-ne-vơ.
- **Liên hệ 2024–2026:** Sách lược "dĩ bất biến, ứng vạn biến" (1945–1946) và bài học xây dựng hậu phương vững mạnh là cơ sở để Việt Nam phát triển nội lực kinh tế – xã hội đi đôi với giữ vững ổn định chính trị hiện nay.

**5. Từ khóa Barem & Bẫy sai lầm:**

- **Từ khóa vàng:** Tình thế ngàn cân treo sợi tóc, Vừa kháng chiến vừa kiến quốc, Toàn dân - Toàn diện - Trường kỳ - Tự lực cánh sinh, Việt Bắc 1947 (phản công lớn đầu tiên), Biên giới 1950 (giành thế chủ động), Đánh chắc tiến chắc, Điện Biên Phủ (7/5/1954), Chủ nghĩa thực dân cũ.
- **Bẫy 1:** Ghi mốc mở đầu kháng chiến chống Pháp là 1946 theo sách cũ — GDPT 2018 tính chuẩn là 1945–1954 (mở đầu tại Nam Bộ 23/9/1945)
- **Bẫy 2:** Đánh tráo ý nghĩa của chiến dịch Việt Bắc 1947 (phản công đầu tiên) với Biên giới 1950 (giành thế chủ động)
- **Bẫy 3:** Nhầm Pháp đại diện cho thực dân mới thay vì chủ nghĩa thực dân cũ

##### Bài 12.5: Cuộc kháng chiến chống Mỹ, cứu nước (1954–1975) (~6 phút đọc | 610 từ)

**1. Tổng quan (Hiểu nhanh 30 giây):**

Sau Hiệp định Giơ-ne-vơ năm 1954, đất nước bị chia cắt làm hai miền: miền Bắc xây dựng chủ nghĩa xã hội, còn miền Nam bị Mỹ biến thành thuộc địa kiểu mới và căn cứ quân sự. Dân tộc Việt Nam phải tiến hành đồng thời hai nhiệm vụ chiến lược nhằm giải phóng miền Nam và bảo vệ miền Bắc. Vượt qua bốn chiến lược chiến tranh hiện đại của Mỹ, quân dân ta làm nên Đại thắng mùa Xuân 1975, thu giang sơn về một mối.

**2. Phân tầng Cấp Trường (Nền tảng — Trục sự kiện cốt lõi):**

- **Bối cảnh:** Trong cục diện Chiến tranh lạnh, Mỹ hất cẳng Pháp, dựng chính quyền Sài Gòn và phá hoại Hiệp định Giơ-ne-vơ, chia cắt lâu dài Việt Nam.
- **Chủ trương:** Tiến hành đồng thời hai chiến lược cách mạng: cách mạng XHCN ở miền Bắc (vai trò quyết định nhất) và cách mạng dân tộc dân chủ nhân dân ở miền Nam (vai trò quyết định trực tiếp), kết hợp ba mũi giáp công (quân sự, chính trị, binh vận).
- **Mốc bước ngoặt:** Phong trào Đồng khởi (1959–1960); Thắng lợi Ấp Bắc (1963) đánh bại "Chiến tranh đặc biệt"; Tổng tiến công Mậu Thân (1968) làm phá sản "Chiến tranh cục bộ"; Trận "Điện Biên Phủ trên không" (12/1972) buộc Mỹ ký Hiệp định Pa-ri (27/1/1973); Chiến dịch Hồ Chí Minh (30/4/1975) kết thúc toàn thắng.
- **Kết quả:** Giải phóng hoàn toàn miền Nam, thống nhất đất nước, mở ra kỷ nguyên độc lập, thống nhất và đi lên chủ nghĩa xã hội.

**3. Phân tầng Cấp Cụm (Vận dụng):**

- **Bản chất:** Cuộc chiến mang tính thời đại sâu sắc khi Việt Nam trực tiếp đụng độ với siêu cường giàu mạnh nhất thế giới nhằm bảo vệ chân lý "Không có gì quý hơn độc lập, tự do".
- **Nghệ thuật chỉ đạo:** Nghệ thuật "giành thắng lợi từng bước, tiến tới giành thắng lợi hoàn toàn" (đánh lui từng bước, đánh đổ từng bộ phận các chiến lược chiến tranh của Mỹ: Chiến tranh đơn phương, Chiến tranh đặc biệt, Chiến tranh cục bộ, Việt Nam hóa chiến tranh) kết hợp cục diện "vừa đánh, vừa đàm" trên mặt trận ngoại giao.
- **Ý nghĩa:** Phá sản chiến lược toàn cầu phản cách mạng của Mỹ và làm sụp đổ chủ nghĩa thực dân mới.

**4. Phân tầng Cấp Tỉnh/TP (Chuyên sâu & Thực tiễn 2024–2026):**

- **Phân tích chuyên sâu:** Mối quan hệ biện chứng giữa Hậu phương lớn miền Bắc và Tiền tuyến lớn miền Nam (tuyến đường Trường Sơn) là nhân tố bảo đảm sức chiến đấu bền bỉ suốt 21 năm, ngay cả khi quan hệ giữa các nước lớn có sự hòa hoãn Đông – Tây đầu thập niên 1970.
- **Liên hệ 2024–2026:** Bài học kết hợp sức mạnh dân tộc với sức mạnh thời đại, giữ vững độc lập tự chủ trong hoạch định đường lối và phát huy vai trò hậu phương kinh tế vững chắc cho quốc phòng an ninh.

**5. Từ khóa Barem & Bẫy sai lầm:**

- **Từ khóa vàng:** Thuộc địa kiểu mới, Hai chiến lược cách mạng đồng thời, Hậu phương lớn - Tiền tuyến lớn, Ba mũi giáp công, Giành thắng lợi từng bước, Vừa đánh vừa đàm, Điện Biên Phủ trên không (1972), Chủ nghĩa thực dân mới.
- **Bẫy 1:** Đảo ngược vai trò hai miền: miền Bắc là quyết định nhất, miền Nam là quyết định trực tiếp
- **Bẫy 2:** Nhầm lẫn chiến thắng Ấp Bắc
- **Bẫy 3:** thuộc "Chiến tranh cục bộ" (thực chất là mở đầu đánh bại "Chiến tranh đặc biệt"; Vạn Tường 1965 mới mở đầu đánh bại "Chiến tranh cục bộ")

##### Bài 12.6: Cuộc đấu tranh bảo vệ Tổ quốc từ sau tháng 4/1975 đến nay (~6 phút đọc | 640 từ)

**1. Tổng quan (Hiểu nhanh 30 giây):**

Sau đại thắng mùa Xuân 1975, dù đất nước đã hòa bình thống nhất nhưng Việt Nam tiếp tục đối mặt với hậu quả chiến tranh nặng nề, chính sách bao vây cấm vận và các cuộc xung đột xâm phạm biên giới, biển đảo. Quân và dân ta đã kiên cường chiến đấu bảo vệ toàn vẹn lãnh thổ trên ba mặt trận: biên giới Tây Nam, biên giới phía Bắc và Biển Đông. Thắng lợi này không chỉ giữ vững chủ quyền thiêng liêng mà còn thể hiện tinh thần nghĩa vụ quốc tế cao cả.

**2. Phân tầng Cấp Trường (Nền tảng — Trục sự kiện cốt lõi):**

- **Bối cảnh:** Tập đoàn Pôn Pốt ở Campuchia xâm phạm biên giới Tây Nam và tàn sát dân thường (1975–1978); quan hệ Việt – Trung căng thẳng dẫn tới cuộc tấn công toàn tuyến biên giới phía Bắc (17/2/1979); các hoạt động xâm phạm chủ quyền diễn ra trên Biển Đông.
- **Chủ trương:** Thực hiện quyền tự vệ chính đáng bảo vệ từng tấc đất Tổ quốc, giúp đỡ nhân dân Campuchia thoát họa diệt chủng và kiên trì giải quyết tranh chấp Biển Đông bằng biện pháp hòa bình.
- **Mốc bước ngoặt:** Quân tình nguyện Việt Nam phối hợp giải phóng Phnôm Pênh (07/01/1979); Quân dân 6 tỉnh biên giới phía Bắc đẩy lùi 60 vạn quân đối phương (02–03/1979) và giữ vững mặt trận Vị Xuyên đến 1989; Hải quân Việt Nam anh dũng bảo vệ Gạc Ma, Cô Lin, Len Đao (14/03/1988).
- **Kết quả:** Bảo vệ vững chắc độc lập, chủ quyền, thống nhất và toàn vẹn lãnh thổ trên đất liền và hải đảo.

**3. Phân tầng Cấp Cụm (Vận dụng):**

- **Bản chất:** Đây là cuộc đấu tranh chính nghĩa nhằm bảo vệ thành quả độc lập dân tộc trong điều kiện đất nước vừa bước ra khỏi chiến tranh và bị cô lập quốc tế.
- **Nghệ thuật chỉ đạo:** Phát huy sức mạnh chiến tranh nhân dân ở các tỉnh biên giới, kết hợp phòng thủ kiên quyết với thực thi chủ quyền liên tục về mặt pháp lý trên biển (Tuyên bố lãnh hải 1977, phê chuẩn UNCLOS 1982).
- **Ý nghĩa:** Cứu nhân dân Campuchia khỏi thảm họa diệt chủng, khẳng định ý chí bất khuất bảo vệ chủ quyền và để lại bài học kết hợp sức mạnh quân sự với ngoại giao pháp lý.

**4. Phân tầng Cấp Tỉnh/TP (Chuyên sâu & Thực tiễn 2024–2026):**

- **Phân tích chuyên sâu:** Xâu chuỗi các bài học lịch sử xuyên suốt từ năm 1945 đến nay: (1) Nắm vững ngọn cờ độc lập dân tộc và chủ nghĩa xã hội; (2) Phát huy khối đại đoàn kết toàn dân; (3) Kết hợp sức mạnh dân tộc với sức mạnh thời đại; (4) Nghệ thuật quân sự sáng tạo và giữ vững thế chủ động chiến lược.
- **Liên hệ 2024–2026:** Trong bối cảnh an ninh phi truyền thống và biến động địa – chính trị phức tạp, chiến lược bảo vệ Tổ quốc hiện nay nhấn mạnh giữ vững môi trường hòa bình, hiện đại hóa lực lượng vũ trang và giải quyết mọi bất đồng trên cơ sở luật pháp quốc tế.

**5. Từ khóa Barem & Bẫy sai lầm:**

- **Từ khóa vàng:** Quyền tự vệ chính đáng, Biên giới Tây Nam (7/1/1979), Nghĩa vụ quốc tế cao cả, Biên giới phía Bắc (17/2/1979), Mặt trận Vị Xuyên, Chủ quyền Biển Đông, Gạc Ma - Cô Lin - Len Đao (14/3/1988), Chiến tranh nhân dân.
- **Bẫy 1:** Xem nhẹ ý nghĩa quốc tế của cuộc chiến đấu biên giới Tây Nam đối với sự hồi sinh của nhân dân Campuchia
- **Bẫy 2:** Nhầm lẫn phạm vi chiến sự biên giới phía Bắc chỉ diễn ra trong một tháng (thực chất xung đột lấn chiếm kéo dài từ 1979 đến 1989)

#### Chủ đề: Đổi mới 1986, Đối ngoại & Hồ Chí Minh

##### Bài 12.7: Công cuộc Đổi mới ở Việt Nam từ năm 1986 đến nay (~6 phút đọc | 626 từ)

**1. Tổng quan (Hiểu nhanh 30 giây):**

Trước tình trạng khủng hoảng kinh tế – xã hội trầm trọng kéo dài của cơ chế tập trung bao cấp và tác động từ sự chuyển biến của thế giới, Đại hội VI của Đảng (12/1986) đã khởi xướng công cuộc Đổi mới toàn diện. Đường lối Đổi mới chuyển nền kinh tế sang cơ chế thị trường định hướng xã hội chủ nghĩa và mở rộng hội nhập quốc tế. Sau gần 40 năm, Việt Nam đã thoát khỏi khủng hoảng, trở thành nền kinh tế năng động với vị thế quốc tế không ngừng được nâng cao.

**2. Phân tầng Cấp Trường (Nền tảng — Trục sự kiện cốt lõi):**

- **Bối cảnh:** Trong nước lâm vào khủng hoảng kinh tế – xã hội, lạm phát phi mã, sản xuất đình đốn và bị bao vây cấm vận; bên ngoài cách mạng khoa học – công nghệ bùng nổ và hệ thống XHCN bắt đầu khủng hoảng.
- **Chủ trương:** Đổi mới toàn diện và đồng bộ, lấy đổi mới kinh tế làm trọng tâm, từng bước đổi mới chính trị vững chắc; chuyển từ kinh tế bao cấp sang kinh tế hàng hóa nhiều thành phần, kinh tế thị trường định hướng XHCN; đối ngoại rộng mở.
- **Mốc bước ngoặt:** Chia đúng 3 giai đoạn theo GDPT 2018: 1986–1995 (khởi đầu Đổi mới tại Đại hội VI 12/1986, Khoán 10 năm 1988 giúp xuất khẩu gạo, phá thế bao vây cấm vận); 1996–2006 (đẩy mạnh công nghiệp hóa, hiện đại hóa); 2006–nay (gia nhập WTO 2007, tham gia các FTA thế hệ mới và chuyển đổi số).
- **Kết quả:** Đưa đất nước thoát khỏi khủng hoảng (1996), đạt tăng trưởng kinh tế cao, nâng cao đời sống nhân dân và mở rộng quan hệ đối ngoại.

**3. Phân tầng Cấp Cụm (Vận dụng):**

- **Bản chất:** Đổi mới không phải là từ bỏ mục tiêu chủ nghĩa xã hội mà là đổi mới tư duy lý luận, tìm kiếm hình thức và bước đi phù hợp để giải phóng sức sản xuất của xã hội.
- **Nghệ thuật chỉ đạo:** Kiên trì nguyên tắc "nhìn thẳng vào sự thật, đánh giá đúng sự thật, nói rõ sự thật", kết hợp nhuần nhuyễn nội lực trong nước với ngoại lực từ hội nhập quốc tế.
- **Ý nghĩa:** Chứng minh tính đúng đắn của con đường phát triển phù hợp quy luật khách quan và thực tiễn Việt Nam.

**4. Phân tầng Cấp Tỉnh/TP (Chuyên sâu & Thực tiễn 2024–2026):**

- **Phân tích chuyên sâu:** Cần làm rõ mối quan hệ giữa đổi mới kinh tế và đổi mới chính trị: kinh tế đi trước để tạo nền tảng vật chất, còn chính trị đổi mới từng bước vững chắc nhằm xây dựng Nhà nước pháp quyền XHCN, giữ vững ổn định xã hội làm điều kiện tiên quyết cho phát triển.
- **Liên hệ 2024–2026:** Giai đoạn Đổi mới hiện đại bước vào kỷ nguyên đột phá công nghệ và đổi mới sáng tạo theo Nghị quyết 57-NQ/TW (22/12/2024) và Nghị quyết Đại hội XIV (1/2026) nhằm hướng tới mục tiêu kinh tế số đạt tối thiểu 30% GDP vào năm 2030 và trở thành nước phát triển thu nhập cao vào năm 2045.

**5. Từ khóa Barem & Bẫy sai lầm:**

- **Từ khóa vàng:** Đại hội VI (12/1986), Đổi mới toàn diện đồng bộ, Đổi mới kinh tế làm trọng tâm, Kinh tế thị trường định hướng XHCN, Giải phóng sức sản xuất, Công nghiệp hóa - Hiện đại hóa, Nghị quyết 57-NQ/TW (2024), Lấy dân làm gốc.
- **Bẫy 1:** Viết sai rằng Việt Nam "chỉ đổi mới kinh tế, không đổi mới chính trị"
- **Bẫy 2:** Nhầm lẫn giai đoạn Đổi mới theo sách cũ thay vì 3 giai đoạn chuẩn (1986–1995, 1996–2006, 2006–nay)

##### Bài 12.8: Lịch sử đối ngoại Việt Nam thời cận - hiện đại và Tiến trình hội nhập quốc tế (~6 phút đọc | 661 từ)

**1. Tổng quan (Hiểu nhanh 30 giây):**

Từ những hoạt động tìm đường cứu nước đơn độc của các sĩ phu yêu nước và Nguyễn Ái Quốc đầu thế kỷ XX, đối ngoại Việt Nam đã trưởng thành thành mặt trận chiến lược phối hợp chặt chẽ với chiến trường trong hai cuộc kháng chiến. Bước vào thời kỳ Đổi mới, Việt Nam phá vỡ thế cô lập bằng đường lối đa phương hóa, đa dạng hóa để hội nhập sâu rộng vào nền kinh tế và thể chế toàn cầu. Đến giai đoạn 2025–2026, mạng lưới đối ngoại Việt Nam đã vươn tới vị thế rộng mở chưa từng có.

**2. Phân tầng Cấp Trường (Nền tảng — Trục sự kiện cốt lõi):**

- **Bối cảnh:** Đầu thế kỷ XX, Việt Nam mất nước; từ 1945–1975 phải chống ngoại xâm; sau 1975 bị bao vây cấm vận và đối mặt xu thế toàn cầu hóa mạnh mẽ từ thập niên 1980.
- **Chủ trương:** Vận hành đồng bộ ba trụ cột: đối ngoại Đảng, ngoại giao Nhà nước và đối ngoại nhân dân; kiên định nguyên tắc độc lập, tự chủ, chuyển từ sách lược "thêm bạn bớt thù" sang phương châm "đa phương hóa, đa dạng hóa" và chủ động hội nhập quốc tế.
- **Mốc bước ngoặt:** Hoạt động của Phan Bội Châu (Đông Du 1905), Phan Châu Trinh tại Pháp (1911) và Nguyễn Ái Quốc (1911–1930); Hiệp định Sơ bộ (1946), thiết lập quan hệ với Trung Quốc – Liên Xô (1950), Hiệp định Giơ-ne-vơ (1954), Hiệp định Pa-ri (1973); Gia nhập LHQ (1977), ASEAN (1995), bình thường hóa với Mỹ (1995), gia nhập WTO (2007), ký CPTPP (2018), EVFTA.
- **Kết quả:** Phá bỏ hoàn toàn cấm vận, mở rộng thị trường xuất khẩu, thu hút vốn FDI và nâng cao vị thế quốc gia.

**3. Phân tầng Cấp Cụm (Vận dụng):**

- **Bản chất:** Đối ngoại luôn gắn chặt với thực lực bên trong và chiến trường: trong chiến tranh là cục diện "vừa đánh, vừa đàm", trong hòa bình là kết hợp nội lực dân tộc với ngoại lực thời đại.
- **Nghệ thuật chỉ đạo:** Trường phái ngoại giao "Dĩ bất biến, ứng vạn biến" — kiên định nguyên tắc tối cao về độc lập, chủ quyền, lợi ích quốc gia nhưng cực kỳ mềm dẻo, linh hoạt về sách lược.
- **Ý nghĩa:** Góp phần tạo lập và giữ vững môi trường hòa bình, bảo vệ Tổ quốc từ sớm, từ xa bằng biện pháp hòa bình.

**4. Phân tầng Cấp Tỉnh/TP (Chuyên sâu & Thực tiễn 2024–2026):**

- **Phân tích chuyên sâu:** Cần phân tích tác động hai mặt của hội nhập quốc tế: bên cạnh cơ hội tiếp thu công nghệ, cải cách thể chế và tăng trưởng, Việt Nam đối mặt áp lực cạnh tranh gay gắt, nguy cơ xói mòn bản sắc văn hóa, phụ thuộc thị trường và thách thức an ninh phi truyền thống.
- **Liên hệ 2024–2026:** Cập nhật thành tựu đối ngoại nổi bật đến 2025–2026: Việt Nam đã thiết lập quan hệ ngoại giao với 195 quốc gia (bao gồm toàn bộ 193/193 nước thành viên Liên hợp quốc) và xây dựng mạng lưới 16 Đối tác Chiến lược Toàn diện (hoàn tất toàn bộ 5 nước Ủy viên thường trực Hội đồng Bảo an LHQ và EU).

**5. Từ khóa Barem & Bẫy sai lầm:**

- **Từ khóa vàng:** Ba trụ cột đối ngoại, Độc lập tự chủ, Vừa đánh vừa đàm, Dĩ bất biến ứng vạn biến, Đa phương hóa - Đa dạng hóa, Chủ động tích cực hội nhập quốc tế, 195 quốc gia - 16 Đối tác Chiến lược Toàn diện, Cơ hội và Thách thức.
- **Bẫy 1:** Tách rời mặt trận ngoại giao khỏi thắng lợi quân sự trên chiến trường khi phân tích Hiệp định Giơ-ne-vơ và Pa-ri
- **Bẫy 2:** Chỉ liệt kê lợi ích khi hỏi về hội nhập mà bỏ sót các thách thức về văn hóa, cạnh tranh và an ninh mạng

##### Bài 12.9: Hồ Chí Minh trong lịch sử Việt Nam (~6 phút đọc | 646 từ)

**1. Tổng quan (Hiểu nhanh 30 giây):**

Cuộc đời và sự nghiệp của Chủ tịch Hồ Chí Minh (1890–1969) gắn liền với những bước ngoặt vĩ đại nhất của dân tộc Việt Nam trong thế kỷ XX. Người đã tìm ra con đường cứu nước đúng đắn, sáng lập Đảng Cộng sản Việt Nam, lãnh đạo Cách mạng tháng Tám thành công và hai cuộc kháng chiến trường kỳ. Năm 1987, UNESCO đã tôn vinh Người là "Anh hùng giải phóng dân tộc, Nhà văn hóa kiệt xuất của Việt Nam".

**2. Phân tầng Cấp Trường (Nền tảng — Trục sự kiện cốt lõi):**

- **Bối cảnh:** Cuối thế kỷ XIX – đầu XX, các phong trào cứu nước theo hệ tư tưởng phong kiến và dân chủ tư sản đều thất bại, cách mạng Việt Nam lâm vào khủng hoảng sâu sắc về đường lối và giai cấp lãnh đạo.
- **Chủ trương:** Tìm đường cứu nước ở phương Tây, tiếp thu chủ nghĩa Mác – Lê-nin và truyền bá vào phong trào công nhân – yêu nước Việt Nam để thành lập chính đảng cách mạng.
- **Mốc bước ngoặt:** Rời bến Nhà Rồng (05/06/1911); Gửi Bản Yêu sách của nhân dân An Nam (1919); Đọc Luận cương của Lê-nin (7/1920) tìm ra con đường cách mạng vô sản; Lập Hội Việt Nam Cách mạng Thanh niên (1925); Hợp nhất lập Đảng Cộng sản Việt Nam và soạn Cương lĩnh chính trị đầu tiên (1930); Lập Mặt trận Việt Minh (1941) và đọc Tuyên ngôn Độc lập (2/9/1945).
- **Kết quả:** Giải quyết triệt để cuộc khủng hoảng đường lối cứu nước, đưa dân tộc bước vào kỷ nguyên độc lập, tự do và chủ nghĩa xã hội.

**3. Phân tầng Cấp Cụm (Vận dụng):**

- **Bản chất:** Giá trị cốt lõi trong tư tưởng Hồ Chí Minh là sự vận dụng sáng tạo chủ nghĩa Mác – Lê-nin vào điều kiện một nước thuộc địa nửa phong kiến: đặt nhiệm vụ giải phóng dân tộc lên hàng đầu và coi trọng khối đại đoàn kết toàn dân.
- **Nghệ thuật chỉ đạo:** Luôn chuẩn bị chu đáo về tư tưởng, chính trị và tổ chức (từ Thanh niên 1925 đến Đảng 1930, Việt Minh 1941), biết kết hợp sức mạnh dân tộc với sức mạnh thời đại.
- **Ý nghĩa:** Là ngọn đuốc soi đường cho mọi thắng lợi của cách mạng Việt Nam và để lại di sản tinh thần vô giá về đạo đức, phong cách sống khiêm tốn, nhân văn.

**4. Phân tầng Cấp Tỉnh/TP (Chuyên sâu & Thực tiễn 2024–2026):**

- **Phân tích chuyên sâu:** Cần làm rõ sự phát triển tư duy nhân quyền trong Tuyên ngôn Độc lập (1945): từ quyền con người cá nhân (trong Tuyên ngôn Mỹ 1776 và Pháp 1789), Hồ Chí Minh đã nâng tầm thành quyền bình đẳng và quyền tự quyết của tất cả các dân tộc trên thế giới.
- **Liên hệ 2024–2026:** Học tập và làm theo tư tưởng, đạo đức, phong cách Hồ Chí Minh gắn với tinh thần tự lực tự cường, đổi mới sáng tạo và xây dựng khối đại đoàn kết dân tộc trong sự nghiệp công nghiệp hóa, hiện đại hóa hiện nay.

**5. Từ khóa Barem & Bẫy sai lầm:**

- **Từ khóa vàng:** Khủng hoảng đường lối cứu nước, Con đường cách mạng vô sản, Luận cương về vấn đề dân tộc và thuộc địa, Cương lĩnh chính trị đầu tiên, Mặt trận Việt Minh, Nâng tầm quyền con người lên quyền dân tộc, Anh hùng giải phóng dân tộc, Nhà văn hóa kiệt xuất (UNESCO 1987).
- **Bẫy 1:** Nhầm mốc tìm thấy con đường cứu nước (7/1920 khi đọc Luận cương Lê-nin) với mốc tham gia sáng lập Đảng Cộng sản Pháp (12/1920)
- **Bẫy 2:** Quên khía cạnh "Nhà văn hóa kiệt xuất" khi chỉ phân tích vai trò chính trị – quân sự của Người

### KHỐI LỚP 10 & CHUYÊN ĐỀ NÂNG CAO

#### Chủ đề: Văn minh Đại Việt & Cộng đồng các Dân tộc

##### Bài 10.1: Văn minh Đại Việt (Và nền tảng Văn minh Cổ trên đất nước Việt Nam) (~6 phút đọc | 665 từ)

**1. Tổng quan (Hiểu nhanh 30 giây):**

Trên nền tảng văn minh Văn Lang – Âu Lạc (biểu tượng trống đồng Đông Sơn) cùng văn minh Chăm-pa và Phù Nam, Văn minh Đại Việt phát triển rực rỡ suốt gần một thiên niên kỷ độc lập từ thế kỷ X đến giữa thế kỷ XIX. Nền văn minh này kết hợp hài hòa giữa nông nghiệp lúa nước làng xã với thể chế nhà nước tập quyền, giáo dục khoa cử và tiếp biến văn hóa ngoại lai. Đây chính là cốt lõi tạo nên bản sắc văn hóa Việt Nam trường tồn.

**2. Phân tầng Cấp Trường (Nền tảng — Trục sự kiện cốt lõi):**

- **Bối cảnh:** Sau chiến thắng Bạch Đằng năm 938 chấm dứt hơn 1000 năm Bắc thuộc, các triều đại Ngô, Đinh, Tiền Lê, Lý, Trần, Hồ, Lê sơ, Mạc, Tây Sơn, Nguyễn đứng trước yêu cầu củng cố chủ quyền và khôi phục văn hóa bản địa.
- **Chủ trương:** Kế thừa tinh hoa Văn Lang – Âu Lạc, giữ vững độc lập tự chủ và tiếp thu có chọn lọc thành tựu từ Trung Quốc, Ấn Độ và phương Tây.
- **Mốc bước ngoặt:** Định hình thế kỷ X (Ngô – Đinh – Tiền Lê); Phát triển rực rỡ thế kỷ XI–XV (Lý – Trần – Hồ với đặc trưng "Tam giáo đồng tồn", Lê sơ với Nho giáo độc tôn và dựng bia Tiến sĩ Văn Miếu); Mở rộng thế kỷ XVI–XIX (giao thương Vân Đồn, Phố Hiến, Hội An, sáng tạo chữ Nôm và chữ Quốc ngữ).
- **Kết quả:** Tạo dựng hệ thống di sản đồ sộ về chính trị – pháp luật (Hình thư, Luật Hồng Đức), kinh tế nông nghiệp – thương nghiệp, giáo dục khoa cử và văn học yêu nước (Nam quốc sơn hà, Bình Ngô đại cáo).

**3. Phân tầng Cấp Cụm (Vận dụng):**

- **Bản chất:** Văn minh Đại Việt mang ba đặc trưng bao trùm: tính dân tộc sâu sắc, tính kế thừa liên tục từ văn minh sông Hồng và tính tiếp biến văn hóa (hòa nhập yếu tố ngoại lai mà không bị đồng hóa).
- **Nghệ thuật chỉ đạo:** Các triều đại biết dung hợp tín ngưỡng bản địa (thờ tổ tiên, Thành hoàng) với Tam giáo (Nho – Phật – Đạo) để ổn định xã hội và huy động sức dân khi có ngoại xâm.
- **Ý nghĩa:** Là chứng tích cho sức sống bền bỉ, trí tuệ sáng tạo của dân tộc và là bệ đỡ tinh thần giúp bảo vệ vững chắc chủ quyền lãnh thổ.

**4. Phân tầng Cấp Tỉnh/TP (Chuyên sâu & Thực tiễn 2024–2026):**

- **Phân tích chuyên sâu:** Cần đặt Văn minh Đại Việt trong mối quan hệ với sử học và bảo tồn di sản văn hóa (vật thể và phi vật thể được UNESCO ghi danh): sử học cung cấp tri thức xác thực để trùng tu nguyên gốc di tích, còn du lịch tạo nguồn lực kinh tế tái đầu tư cho bảo tồn di sản.
- **Liên hệ 2024–2026:** Thực hiện tinh thần "Văn hóa là hồn cốt của dân tộc, văn hóa còn thì dân tộc còn", thế hệ trẻ cần chủ động số hóa di sản, "hòa nhập nhưng không hòa tan" trước làn sóng toàn cầu hóa.

**5. Từ khóa Barem & Bẫy sai lầm:**

- **Từ khóa vàng:** Nền độc lập tự chủ (cơ sở quyết định), Kế thừa Văn Lang - Âu Lạc, Tam giáo đồng tồn, Nho giáo độc tôn, Tiếp biến văn hóa, Tư tưởng thân dân, Bia Tiến sĩ Văn Miếu, Hòa nhập không hòa tan.
- **Bẫy 1:** Nhầm lẫn yếu tố tiếp thu văn hóa Trung Hoa là cơ sở quan trọng nhất — thực chất nền độc lập, tự chủ mới là cơ sở giữ vai trò quyết định
- **Bẫy 2:** Nhầm lẫn đặc điểm kinh tế thương mại biển của Chăm-pa và Phù Nam (cảng thị Óc Eo) với kinh tế nông nghiệp lúa nước chủ đạo của Văn Lang – Âu Lạc

##### Bài 10.2: Cộng đồng các dân tộc Việt Nam và Truyền thống đại đoàn kết (~5 phút đọc | 590 từ)

**1. Tổng quan (Hiểu nhanh 30 giây):**

Việt Nam là ngôi nhà chung của 54 dân tộc anh em phân bố từ vùng núi phía Bắc, Trường Sơn – Tây Nguyên đến đồng bằng và ven biển. Tuy đa dạng về dân số, 5 ngữ hệ và đời sống văn hóa, các dân tộc có đặc điểm cư trú xen kẽ và gắn bó mật thiết trong quá trình trị thủy, chống ngoại xâm. Chính sách dân tộc nhất quán của Nhà nước cùng truyền thống đại đoàn kết là sức mạnh nội sinh giúp dân tộc vượt qua mọi thử thách lịch sử.

**2. Phân tầng Cấp Trường (Nền tảng — Trục sự kiện cốt lõi):**

- **Bối cảnh:** Địa hình đa dạng và vị trí giao thoa Đông Nam Á cùng yêu cầu thường xuyên chống thiên tai, ngoại xâm đã thúc đẩy sự liên kết giữa các tộc người trên lãnh thổ Việt Nam.
- **Chủ trương:** Thực hiện nhất quán chính sách dân tộc theo nguyên tắc: "Bình đẳng, đoàn kết, tôn trọng, giúp đỡ nhau cùng phát triển".
- **Mốc bước ngoặt:** Từ cộng đồng xóm làng thời Văn Lang – Âu Lạc, qua 1000 năm đấu tranh chống Bắc thuộc, hội nghị Diên Hồng thời Trần, đến năm 1930 khi Đảng Cộng sản Việt Nam ra đời đã nâng truyền thống đại đoàn kết thành chiến lược cách mạng (Mặt trận Việt Minh 1941).
- **Kết quả:** Xây dựng khối đại đoàn kết 54 dân tộc bền vững (dân tộc Kinh chiếm khoảng 85,3%, các dân tộc thiểu số chiếm 14,7% thuộc 5 ngữ hệ: Nam Á, Nam Đảo, H'mông – Dao, Thái – Ka-đai, Hán – Tạng).

**3. Phân tầng Cấp Cụm (Vận dụng):**

- **Bản chất:** Văn hóa cộng đồng các dân tộc Việt Nam mang đặc trưng "thống nhất trong đa dạng", thể hiện qua hình thức cư trú xen kẽ và các đơn vị tự quản cơ sở (làng, bản/chiềng/chạ, buôn, phum/sóc).
- **Nghệ thuật chỉ đạo:** Đảng và Nhà nước ưu tiên đầu tư cơ sở hạ tầng, giáo dục, y tế vùng miền núi, đồng thời bảo tồn lễ hội, tiếng nói và chữ viết truyền thống của từng dân tộc.
- **Ý nghĩa:** Là bức tường thành vững chắc đánh bại mọi âm mưu chia rẽ dân tộc của các thế lực thù địch và tạo động lực phát triển bền vững.

**4. Phân tầng Cấp Tỉnh/TP (Chuyên sâu & Thực tiễn 2024–2026):**

- **Phân tích chuyên sâu:** Đại đoàn kết dân tộc không chỉ dừng ở 54 dân tộc trong nước mà còn mở rộng ra cộng đồng người Việt Nam ở nước ngoài như một bộ phận máu thịt của dân tộc.
- **Liên hệ 2024–2026:** Trước thách thức biến đổi khí hậu và âm mưu kích động chia rẽ trên không gian mạng, việc giữ vững bình đẳng cơ hội phát triển kinh tế – chuyển đổi số cho vùng đồng bào dân tộc thiểu số là nhiệm vụ chiến lược hàng đầu.

**5. Từ khóa Barem & Bẫy sai lầm:**

- **Từ khóa vàng:** Cộng đồng 54 dân tộc, Cư trú xen kẽ, 5 ngữ hệ chính, Làng - Bản - Buôn - Phum/Sóc, Thống nhất trong đa dạng, Bình đẳng - Đoàn kết - Tôn trọng - Giúp đỡ, Sức mạnh nội sinh.
- **Bẫy 1:** Nhầm lẫn các dân tộc cư trú tách biệt hoàn toàn theo từng tỉnh — thực chất đặc điểm nổi bật là cư trú xen kẽ
- **Bẫy 2:** Xếp nhầm tiếng Việt vào ngữ hệ Hán – Tạng (tiếng Việt thuộc nhóm Việt – Mường trong ngữ hệ Nam Á)

#### Chủ đề: Cách mạng Công nghiệp & Chuyên đề Nâng cao

##### Bài 10.3: Các cuộc Cách mạng công nghiệp trong lịch sử (~5 phút đọc | 596 từ)

**1. Tổng quan (Hiểu nhanh 30 giây):**

Từ nửa sau thế kỷ XVIII đến nay, nhân loại đã trải qua bốn cuộc Cách mạng công nghiệp, chuyển đổi phương thức sản xuất từ thủ công sang cơ khí hóa, điện khí hóa, tự động hóa và kỷ nguyên số 4.0. Mỗi cuộc cách mạng đều tạo ra bước nhảy vọt về năng suất lao động nhưng đồng thời đặt ra nhiều thách thức về việc làm, khoảng cách giàu nghèo và môi trường. Việc nắm bắt Cách mạng công nghiệp 4.0 là chìa khóa giúp các quốc gia đang phát triển bứt phá.

**2. Phân tầng Cấp Trường (Nền tảng — Trục sự kiện cốt lõi):**

- **Bối cảnh:** Nhu cầu mở rộng sản xuất, tăng năng suất lao động và tối ưu hóa nguồn lực trong nền kinh tế thị trường toàn cầu.
- **Chủ trương:** Ứng dụng các phát minh khoa học – kỹ thuật đột phá vào sản xuất công nghiệp, giao thông vận tải và quản trị xã hội.
- **Mốc bước ngoặt:** CMCN lần 1 (nửa sau XVIII, máy hơi nước, cơ khí hóa); CMCN lần 2 (nửa sau XIX, động cơ điện, động cơ đốt trong, dây chuyền sản xuất); CMCN lần 3 (nửa sau XX, máy tính điện tử, Internet, tự động hóa); CMCN lần 4 (đầu XXI, hội tụ Trí tuệ nhân tạo AI, IoT, Dữ liệu lớn Big Data, in 3D, công nghệ sinh học).
- **Kết quả:** Đưa nhân loại từ nền văn minh nông nghiệp sang văn minh công nghiệp, văn minh thông tin và kinh tế tri thức.

**3. Phân tầng Cấp Cụm (Vận dụng):**

- **Bản chất:** Khoa học – công nghệ trực tiếp trở thành lực lượng sản xuất hàng đầu, làm thay đổi cấu trúc giai cấp xã hội và rút ngắn khoảng cách phát triển giữa các quốc gia nếu biết đón đầu.
- **Nghệ thuật chỉ đạo:** CMCN 4.0 mang tính liên ngành cao, kết nối ba trụ cột Kỹ thuật số – Vật lý – Sinh học để tạo ra các nhà máy thông minh và thương mại điện tử toàn cầu.
- **Ý nghĩa:** Giải phóng sức lao động nặng nhọc cho con người, nâng cao chất lượng cuộc sống và thúc đẩy toàn cầu hóa.

**4. Phân tầng Cấp Tỉnh/TP (Chuyên sâu & Thực tiễn 2024–2026):**

- **Phân tích chuyên sâu:** Cần phân tích tác động hai mặt của CMCN 4.0: song hành với tăng trưởng năng suất là nguy cơ thất nghiệp đối với lao động phổ thông, nới rộng khoảng cách giàu nghèo, rủi ro an ninh mạng, bảo mật dữ liệu và nguy cơ "lai căng" văn hóa.
- **Liên hệ 2024–2026:** Việt Nam cụ thể hóa chiến lược đón đầu CMCN 4.0 qua Nghị quyết 57-NQ/TW (22/12/2024), tập trung làm chủ công nghệ chiến lược (AI, bán dẫn, 5G) để kinh tế số đạt 30% GDP vào năm 2030 và tháo gỡ điểm nghẽn thương mại hóa nghiên cứu khoa học tại doanh nghiệp.

**5. Từ khóa Barem & Bẫy sai lầm:**

- **Từ khóa vàng:** Cơ khí hóa (lần 1), Điện khí hóa (lần 2), Tự động hóa - Văn minh thông tin (lần 3), AI - IoT - Dữ liệu lớn (lần 4), Lực lượng sản xuất trực tiếp, Kinh tế tri thức - Kinh tế số, Tác động hai mặt, An ninh mạng và Thất nghiệp.
- **Bẫy 1:** Nhầm lẫn thành tựu máy tính điện tử và Internet (của CMCN lần 3) sang CMCN lần 4 (nền tảng kết nối vạn vật và AI)
- **Bẫy 2:** Chỉ nêu mặt tích cực mà quên phân tích các thách thức xã hội và an ninh phi truyền thống

##### Bài NC: Nhà nước, Pháp luật và Danh nhân trong lịch sử Việt Nam (~5 phút đọc | 595 từ)

**1. Tổng quan (Hiểu nhanh 30 giây):**

Chuyên đề học tập nâng cao tập trung vào hai trụ cột quản trị và trí tuệ của dân tộc: sự tiến hóa của mô hình Nhà nước – Pháp luật từ sơ khai đến Nhà nước pháp quyền xã hội chủ nghĩa, cùng những đóng góp của các danh nhân kiệt xuất. Qua các bộ luật kinh điển (Hình thư, Luật Hồng Đức, Hoàng Việt luật lệ, Hiến pháp 1946–2013) và tấm gương các danh nhân quân sự, văn hóa, khoa học, người học rút ra triết lý "Hiền tài là nguyên khí quốc gia".

**2. Phân tầng Cấp Trường (Nền tảng — Trục sự kiện cốt lõi):**

- **Bối cảnh:** Yêu cầu tổ chức quản lý xã hội, trị thủy nông nghiệp và tiến hành chiến tranh bảo vệ Tổ quốc qua hàng ngàn năm.
- **Chủ trương:** Hoàn thiện bộ máy nhà nước và ban hành pháp luật thành văn để giữ vững kỷ cương, đồng thời trọng dụng nhân tài trên mọi lĩnh vực.
- **Mốc bước ngoặt:** Bộ luật Hình thư thời Lý (1042); Quốc triều hình luật (Luật Hồng Đức) thời Lê sơ (722 điều); Hoàng Việt luật lệ thời Nguyễn (398 điều); các bản Hiến pháp (1946, 1959, 1980, 1992, 2013). Hệ thống danh nhân tiêu biểu: Trần Hưng Đạo, Nguyễn Trãi, Quang Trung, Chu Văn An (Thất trảm sớ), Tuệ Tĩnh, Hải Thượng Lãn Ông, Lê Quý Đôn, Phan Huy Chú.
- **Kết quả:** Hình thành truyền thống quản trị quốc gia kết hợp giữa pháp trị nghiêm minh với tư tưởng nhân văn, thân dân.

**3. Phân tầng Cấp Cụm (Vận dụng):**

- **Bản chất:** Nhà nước phong kiến Việt Nam tiến hóa từ mô hình quân chủ tập quyền thân dân (Lý – Trần) lên quân chủ chuyên chế tập quyền (Lê sơ, Nguyễn), sau năm 1945 chuyển hẳn sang Nhà nước pháp quyền XHCN của dân, do dân, vì dân.
- **Nghệ thuật chỉ đạo:** Luật Hồng Đức đạt đỉnh cao lập pháp phong kiến nhờ tính dân tộc sâu sắc (bảo vệ quyền lợi phụ nữ, hôn nhân gia đình và người yếu thế), khác biệt với tính hà khắc thuần túy của Hoàng Việt luật lệ.
- **Ý nghĩa:** Hun đúc truyền thống tôn sư trọng đạo, tinh thần trách nhiệm của trí thức (tấm gương Chu Văn An) và nguyên tắc thượng tôn pháp luật.

**4. Phân tầng Cấp Tỉnh/TP (Chuyên sâu & Thực tiễn 2024–2026):**

- **Phân tích chuyên sâu:** Sự kế thừa tinh hoa lập pháp truyền thống (tư tưởng thân dân, bảo vệ công bằng xã hội trong Luật Hồng Đức) đóng vai trò nền tảng văn hóa – pháp lý cho công cuộc hoàn thiện Nhà nước pháp quyền XHCN và cải cách tư pháp hiện nay.
- **Liên hệ 2024–2026:** Quán triệt quan điểm "Hiền tài là nguyên khí quốc gia", bồi dưỡng nhân lực chất lượng cao và thực hành liêm chính công vụ trong bộ máy hành chính nhà nước hiện đại.

**5. Từ khóa Barem & Bẫy sai lầm:**

- **Từ khóa vàng:** Quân chủ tập quyền thân dân, Quân chủ chuyên chế tập quyền, Hình thư (1042), Quốc triều hình luật (Luật Hồng Đức), Hoàng Việt luật lệ, Hiến pháp 1946, Nhà nước pháp quyền XHCN, Hiền tài là nguyên khí quốc gia.
- **Bẫy 1:** Nhầm bộ luật thành văn đầu tiên của Việt Nam là Luật Hồng Đức (thực chất là Hình thư thời Lý năm 1042)
- **Bẫy 2:** Đánh đồng tính chất nhân văn dân tộc của Luật Hồng Đức với tính bảo vệ chuyên chế nghiêm ngặt của Hoàng Việt luật lệ

---

## PHẦN 3: 30 THUẬT NGỮ CỐT LÕI

| STT | Thuật ngữ | Khối lớp | Định nghĩa bản chất |
| :---: | :--- | :---: | :--- |
| 1 | **Hiện thực lịch sử** | Lớp 10 | Là toàn bộ những gì đã diễn ra trong quá khứ của xã hội loài người, tồn tại hoàn toàn khách quan và độc lập với ý muốn chủ quan của con người. |
| 2 | **Nhận thức lịch sử** | Lớp 10 | Là toàn bộ tri thức, hiểu biết, hình dung và đánh giá của con người về quá khứ; luôn mang tính chủ quan và không bao giờ tái hiện trọn vẹn 100% hiện thực lịch sử. |
| 3 | **Sử học** | Lớp 10 | Là khoa học nghiên cứu về quá khứ của loài người nhằm khôi phục hiện thực lịch sử một cách chân thực nhất dựa trên các nguyên tắc khách quan, trung thực, tiến bộ và toàn diện. |
| 4 | **Văn minh** | Lớp 10 | Là trạng thái tiến bộ cả về vật chất và tinh thần của xã hội loài người ở một giai đoạn phát triển nhất định, thể hiện qua sự xuất hiện của nhà nước, chữ viết, đô thị và khoa học kỹ thuật. |
| 5 | **Tiếp biến văn hóa** | Lớp 10 | Là quá trình một cộng đồng chủ động tiếp thu có chọn lọc các yếu tố văn hóa ngoại lai, biến đổi chúng cho phù hợp với văn hóa bản địa để làm giàu bản sắc dân tộc mà không bị đồng hóa. |
| 6 | **Di sản văn hóa vật thể và phi vật thể** | Lớp 10 | Di sản vật thể là sản phẩm vật chất có giá trị lịch sử, văn hóa (di tích, cổ vật, bảo vật quốc gia), còn di sản phi vật thể là sản phẩm tinh thần lưu truyền qua trí nhớ, truyền miệng, trình diễn (lễ hội, dân ca, tín ngưỡng). |
| 7 | **Ngữ hệ** | Lớp 10 | Là một nhóm các ngôn ngữ có cùng nguồn gốc, chia sẻ những đặc điểm tương đồng về ngữ âm, thanh điệu, cú pháp và vốn từ vựng cơ bản (Việt Nam có 5 ngữ hệ: Nam Á, Nam Đảo, H'mông – Dao, Thái – Ka-đai, Hán – Tạng). |
| 8 | **Đại đoàn kết dân tộc** | Lớp 10 | Là sự liên kết chặt chẽ, bình đẳng, tôn trọng và giúp đỡ nhau giữa các tầng lớp nhân dân và 54 dân tộc anh em, tạo thành sức mạnh nội sinh quyết định thắng lợi trong dựng nước và giữ nước. |
| 9 | **Cách mạng công nghiệp** | Lớp 10 | Là những bước nhảy vọt về kỹ thuật và công nghệ sản xuất làm thay đổi căn bản lực lượng sản xuất, năng suất lao động và cấu trúc kinh tế – xã hội của nhân loại (từ cơ khí hóa, điện khí hóa đến tự động hóa và kỷ nguyên số 4.0). |
| 10 | **Cách mạng tư sản** | Lớp 11 | Là cuộc cách mạng do giai cấp tư sản hoặc đồng minh lãnh đạo nhằm lật đổ chế độ phong kiến chuyên chế hoặc ách thống trị thực dân, thiết lập nhà nước tư sản và mở đường cho chủ nghĩa tư bản phát triển. |
| 11 | **Quý tộc mới** | Lớp 11 | Là tầng lớp quý tộc phong kiến ở Anh từ thế kỷ XVI–XVII chuyển sang kinh doanh nông nghiệp và thương mại theo phương thức tư bản chủ nghĩa, trở thành đồng minh lãnh đạo cùng giai cấp tư sản. |
| 12 | **Triết học Ánh sáng** | Lớp 11 | Là trào lưu tư tưởng tiến bộ ở châu Âu thế kỷ XVIII (tiêu biểu tại Pháp với Mông-tes-ki-ơ, Vôn-te, Rút-xô) kịch liệt phê phán chế độ phong kiến, Giáo hội và đề xuất mô hình nhà nước pháp quyền mới. |
| 13 | **Chủ nghĩa tư bản độc quyền nhà nước** | Lớp 11 | Là giai đoạn phát triển của chủ nghĩa tư bản hiện đại, trong đó sức mạnh của các tập đoàn độc quyền xuyên quốc gia kết hợp chặt chẽ với bộ máy nhà nước tư sản để điều tiết kinh tế và hạn chế khủng hoảng. |
| 14 | **Chủ nghĩa xã hội mang đặc sắc dân tộc** | Lớp 11 | Là mô hình phát triển chủ nghĩa xã hội kết hợp vai trò lãnh đạo của Đảng Cộng sản với cơ chế kinh tế thị trường và hội nhập quốc tế (tiêu biểu là Kinh tế thị trường XHCN ở Trung Quốc và Kinh tế thị trường định hướng XHCN ở Việt Nam). |
| 15 | **Chính sách "chia để trị"** | Lớp 11 | Là thủ đoạn cai trị phổ biến của chủ nghĩa thực dân phương Tây nhằm chia cắt lãnh thổ, kích động mâu thuẫn sắc tộc và tôn giáo để phá vỡ khối đoàn kết dân tộc tại các nước thuộc địa. |
| 16 | **Ngoại giao "nước đệm"** | Lớp 11 | Là sách lược đối ngoại mềm dẻo của Vương quốc Xiêm dưới thời Rama IV–Rama V, lợi dụng vị trí địa lý nằm giữa hai thế lực đế quốc Anh và Pháp cùng cải cách toàn diện để giữ vững nền độc lập tương đối. |
| 17 | **Chiến tranh bảo vệ Tổ quốc** | Lớp 11 | Là cuộc chiến tranh chính nghĩa do nhà nước có chủ quyền phát động và tổ chức nhằm đánh đuổi quân xâm lược từ bên ngoài, giữ vững nền độc lập và toàn vẹn lãnh thổ quốc gia. |
| 18 | **Chiến tranh giải phóng dân tộc** | Lớp 11 | Là cuộc đấu tranh vũ trang của nhân dân tại một quốc gia đang bị ngoại bang đô hộ nhằm lật đổ ách thống trị thực dân, phong kiến phương Bắc để khôi phục lại nền độc lập dân tộc. |
| 19 | **Tiên phát chế nhân** | Lớp 11 | Là nghệ thuật quân sự chủ động tiến công trước vào nơi tập kết lương thảo và căn cứ xuất phát của đối phương khi chúng chuẩn bị xâm lược để giành thế chủ động (tiêu biểu là Lý Thường Kiệt năm 1075). |
| 20 | **Vây thành diệt viện** | Lớp 11 | Là chiến thuật quân sự vây hãm các thành lũy cố thủ của địch đồng thời tập trung lực lượng tinh nhuệ tiêu diệt các đạo quân viện binh từ bên ngoài kéo sang, làm tan rã ý chí chiến đấu của địch (tiêu biểu trong Khởi nghĩa Lam Sơn). |
| 21 | **Quân chủ chuyên chế tập quyền** | Lớp 11 | Là thể chế nhà nước phong kiến trong đó toàn bộ quyền lực hành pháp, lập pháp, tư pháp và quân sự tập trung tuyệt đối vào tay nhà vua ở trung ương thông qua hệ thống bộ máy quan lại thống nhất đến địa phương. |
| 22 | **Quy chế "Hồi tỵ"** | Lớp 11 | Là quy định công vụ nghiêm ngặt dưới triều Minh Mạng cấm bố trí quan lại làm việc tại quê hương hoặc nơi có quan hệ thân thuộc nhằm ngăn chặn nạn bè phái, cục bộ địa phương và tham nhũng. |
| 23 | **Chủ quyền và Quyền chủ quyền** | Lớp 11 | Chủ quyền là quyền tối cao tuyệt đối của quốc gia đối với nội thủy và lãnh hải (12 hải lý), còn quyền chủ quyền là quyền độc quyền thăm dò, khai thác tài nguyên tại vùng đặc quyền kinh tế (200 hải lý) và thềm lục địa theo UNCLOS 1982. |
| 24 | **Trật tự hai cực I-an-ta** | Lớp 12 | Là cấu trúc quan hệ quốc tế hình thành sau Hội nghị I-an-ta (2/1945) và tồn tại đến năm 1991, chia thế giới thành hai phe Tư bản chủ nghĩa và Xã hội chủ nghĩa do hai siêu cường Mỹ và Liên Xô đứng đầu. |
| 25 | **Chiến tranh lạnh** | Lớp 12 | Là trạng thái đối đầu căng thẳng toàn diện nhưng không nổ súng trực tiếp giữa hai siêu cường Mỹ và Liên Xô (1947–1989), biểu hiện qua chạy đua vũ trang hạt nhân, liên minh quân sự và chiến tranh ủy nhiệm. |
| 26 | **Xu thế đa cực** | Lớp 12 | Là cục diện quan hệ quốc tế hình thành sau Chiến tranh lạnh, trong đó quyền lực toàn cầu phân tán cho nhiều trung tâm lớn (Mỹ, Trung Quốc, Nga, EU, Ấn Độ, Nhật Bản) thay vì tập trung vào một hay hai siêu cường. |
| 27 | **Phương cách ASEAN (ASEAN Way)** | Lớp 12 | Là bộ nguyên tắc ứng xử đặc trưng của ASEAN gồm tôn trọng độc lập chủ quyền, không can thiệp công việc nội bộ, giải quyết tranh chấp bằng biện pháp hòa bình và ra quyết định dựa trên đồng thuận. |
| 28 | **Thời cơ cách mạng** | Lớp 12 | Là sự hội tụ chín muồi giữa điều kiện khách quan thuận lợi bên ngoài và sự chuẩn bị đầy đủ về đường lối, lực lượng chủ quan bên trong, tạo ra khoảng thời gian vàng để giành thắng lợi ít tổn thất nhất (như tháng 8/1945). |
| 29 | **Chủ nghĩa thực dân kiểu mới** | Lớp 12 | Là hình thức thống trị của đế quốc (tiêu biểu là Mỹ ở miền Nam Việt Nam 1954–1975) thông qua bộ máy chính quyền tay sai bản xứ, viện trợ kinh tế – quân sự và cố vấn thay vì cai trị trực tiếp bằng bộ máy toàn quyền như thực dân cũ. |
| 30 | **Đa phương hóa, đa dạng hóa** | Lớp 12 | Là đường lối đối ngoại độc lập, tự chủ của Việt Nam thời kỳ Đổi mới nhằm mở rộng quan hệ hợp tác bình đẳng với mọi quốc gia, tổ chức quốc tế trên thế giới, không lệ thuộc vào một đối tác hay thị trường duy nhất. |

---

## PHẦN 4: TRỤC NIÊN BIỂU TƯƠNG TÁC (47 MỐC)

| Thời gian | Khối | Cấp độ | Phạm vi | Sự kiện | Chuỗi nhân quả (Bối cảnh → Quyết sách → Hệ quả) |
| :--- | :---: | :---: | :---: | :--- | :--- |
| `Thế kỷ VII TCN – 179 TCN` | Lớp 10 | CAP_TRUONG | VN | **Hình thành Văn minh Văn Lang – Âu Lạc** | Nhu cầu trị thủy nông nghiệp lúa nước và chống ngoại xâm → Sự ra đời nhà nước sơ khai cùng văn hóa Đông Sơn → Đặt nền tảng bản sắc và truyền thống yêu nước Việt Nam. |
| `938` | Lớp 10 | CAP_TRUONG | VN | **Chiến thắng Bạch Đằng của Ngô Quyền** | Hơn 1000 năm Bắc thuộc đặt yêu cầu khôi phục chủ quyền → Đánh tan quân Nam Hán trên sông Bạch Đằng → Chấm dứt hoàn toàn ách đô hộ phương Bắc, mở ra kỷ nguyên độc lập tự chủ và Văn minh Đại Việt. |
| `1010` | Lớp 10 | CAP_TRUONG | VN | **Lý Công Uẩn dời đô ra Thăng Long** | Yêu cầu mở rộng không gian phát triển đất nước thời Lý → Ban Chiếu dời đô từ Hoa Lư ra Đại La (Thăng Long) → Mở ra thời kỳ phát triển rực rỡ, toàn diện của Văn minh Đại Việt. |
| `1042` | Lớp 10 | CAP_CUM | VN | **Nhà Lý ban hành bộ Hình thư** | Nhu cầu quản lý xã hội và bảo vệ sản xuất nông nghiệp → Ban hành bộ luật thành văn đầu tiên của Đại Việt → Đặt nền móng cho truyền thống pháp chế phong kiến dân tộc. |
| `1070 / 1076` | Lớp 10 | CAP_CUM | VN | **Lập Văn Miếu – Quốc Tử Giám** | Yêu cầu đào tạo nhân tài xây dựng bộ máy nhà nước → Thành lập Văn Miếu (1070) và Quốc Tử Giám (1076) → Khởi đầu nền giáo dục đại học và khoa cử Nho học chính quy. |
| `1075–1077` | Lớp 11 | CAP_TRUONG | VN | **Kháng chiến chống Tống thời Lý** | Nhà Tống ráo riết chuẩn bị xâm lược Đại Việt → Lý Thường Kiệt thực hiện "tiên phát chế nhân" và lập phòng tuyến Như Nguyệt → Đập tan ý chí xâm lược, kết thúc chiến tranh bằng hòa bình giữ độc lập lâu dài. |
| `1258, 1285, 1287–1288` | Lớp 11 | CAP_TRUONG | VN | **Ba lần kháng chiến chống Mông – Nguyên** | Đế quốc Mông – Nguyên ba lần mở cuộc xâm lược quy mô lớn → Nhà Trần thực hiện "vườn không nhà trống" và đại phá ở Bạch Đằng (1288) → Bảo vệ vững chắc độc lập, khẳng định sức mạnh đại đoàn kết dân tộc. |
| `1397–1407` | Lớp 11 | CAP_CUM | VN | **Cải cách của Hồ Quý Ly và triều Hồ** | Nhà Trần suy thoái, nguy cơ xâm lược từ nhà Minh → Thi hành Hạn điền, Hạn nô, phát hành tiền giấy Thông bảo hội sao → Tư tưởng tiến bộ nhưng vội vã gây mất lòng dân, thất bại trước quân Minh (1407). |
| `1418–1427` | Lớp 11 | CAP_TRUONG | VN | **Khởi nghĩa Lam Sơn** | 20 năm đô hộ tàn bạo của nhà Minh → Lê Lợi và Nguyễn Trãi lãnh đạo chiến thuật "vây thành diệt viện", thắng lớn tại Chi Lăng – Xương Giang → Kết thúc ách đô hộ nhà Minh, khôi phục hoàn toàn độc lập dân tộc. |
| `1460–1497` | Lớp 11 | CAP_CUM | VN | **Cải cách toàn diện của vua Lê Thánh Tông** | Bộ máy hành chính thời đầu Lê sơ còn cồng kềnh → Bãi bỏ Tể tướng, chia 13 Đạo thừa tuyên, ban hành Quốc triều hình luật (1483) → Đưa thể chế quân chủ chuyên chế tập quyền đạt đỉnh cao thịnh trị. |
| `Thế kỷ XVII` | Lớp 11 | CAP_TRUONG | VN | **Chúa Nguyễn lập Đội Hoàng Sa và Đội Bắc Hải** | Yêu cầu quản lý biển đảo và khai thác hải sản vùng biển Đông → Cử Đội Hoàng Sa, Bắc Hải ra đo đạc, cắm mốc định kỳ → Xác lập chủ quyền nhà nước đầu tiên, liên tục và hòa bình của Việt Nam. |
| `1640–1689` | Lớp 11 | CAP_TRUONG | TG | **Cách mạng tư sản Anh** | Chế độ chuyên chế Stuart cản trở kinh tế tư bản → Nội chiến và Chính biến năm 1688 → Thiết lập thể chế quân chủ lập hiến, mở đường cho kinh tế tư bản phát triển. |
| `Nửa sau thế kỷ XVIII` | Lớp 10 | CAP_TRUONG | TG | **Cách mạng công nghiệp lần thứ nhất** | Nhu cầu tăng năng suất ngành dệt và giao thông ở Anh → Phát minh máy hơi nước của Giêm Oát → Chuyển sản xuất thủ công sang cơ khí hóa, mở ra thời đại công nghiệp. |
| `1775–1783` | Lớp 11 | CAP_CUM | TG | **Chiến tranh giành độc lập của 13 thuộc địa Anh ở Bắc Mỹ** | Thực dân Anh kìm hãm kinh tế và áp đặt thuế nặng → Thông qua Tuyên ngôn Độc lập (1776) và đánh bại quân Anh → Thành lập Hợp chúng quốc Hoa Kỳ, mở đường cho chủ nghĩa tư bản ngoài châu Âu. |
| `1771–1792` | Lớp 11 | CAP_TRUONG | VN | **Phong trào Tây Sơn (Rạch Gầm – Xoài Mút 1785, Ngọc Hồi – Đống Đa 1789)** | Đất nước chia cắt Đàng Trong – Đàng Ngoài và nạn ngoại xâm Xiêm, Thanh → Quang Trung thực hiện lối đánh thần tốc, táo bạo, bất ngờ → Lật đổ các tập đoàn phong kiến, đại phá 5 vạn quân Xiêm và 29 vạn quân Thanh. |
| `1789–1799` | Lớp 11 | CAP_TRUONG | TG | **Cách mạng tư sản Pháp** | Mâu thuẫn gay gắt giữa Đẳng cấp thứ ba với chế độ quân chủ chuyên chế → Tấn công ngục Ba-xti (14/7/1789), ban hành Tuyên ngôn Nhân quyền và Dân quyền → Cuộc cách mạng tư sản triệt để nhất, xóa bỏ tận gốc phong kiến và giải quyết ruộng đất cho nông dân. |
| `1831–1832` | Lớp 11 | CAP_CUM | VN | **Cải cách hành chính của vua Minh Mạng** | Tình trạng phân quyền Bắc Thành, Gia Định Thành sau thống nhất → Xóa bỏ tổng trấn, chia cả nước thành 30 tỉnh và phủ Thừa Thiên, lập Nội các và Cơ mật viện → Hoàn thiện thống nhất hành chính từ trung ương đến địa phương. |
| `1868` | Lớp 11 | CAP_CUM | TG | **Cải cách của Rama V ở Xiêm (bắt đầu từ Rama IV năm 1851)** | Nguy cơ bị thực dân Anh và Pháp xâm lược → Cải cách toàn diện theo mô hình phương Tây kết hợp ngoại giao "nước đệm" → Giúp Xiêm trở thành quốc gia Đông Nam Á duy nhất giữ được độc lập tương đối. |
| `Nửa sau thế kỷ XIX` | Lớp 10 | CAP_CUM | TG | **Cách mạng công nghiệp lần thứ hai** | Nhu cầu mở rộng sản xuất quy mô lớn → Phát minh động cơ điện và động cơ đốt trong → Chuyển nền sản xuất sang điện khí hóa và sản xuất dây chuyền hàng loạt. |
| `05/06/1911` | Lớp 12 | CAP_TRUONG | VN | **Nguyễn Tất Thành ra đi tìm đường cứu nước** | Khủng hoảng đường lối cứu nước cuối thế kỷ XIX – đầu XX → Rời bến Nhà Rồng sang phương Tây khảo sát thực tiễn → Mở đầu hành trình tìm ra con đường cách mạng vô sản cho dân tộc. |
| `11/1917 & 1922` | Lớp 11 | CAP_TRUONG | TG | **Cách mạng tháng Mười Nga và thành lập Liên bang Xô viết** | Mâu thuẫn xã hội Nga và nhu cầu liên kết bảo vệ thành quả cách mạng → Lật đổ Chính phủ tư sản (1917) và thành lập Liên Xô (30/12/1922) → Khai sinh nhà nước XHCN đầu tiên, tạo sức mạnh tổng hợp bảo vệ và xây dựng CNXH. |
| `07/1920` | Lớp 12 | CAP_CUM | VN | **Nguyễn Ái Quốc đọc Sơ thảo Luận cương của Lê-nin** | Bế tắc về con đường giải phóng dân tộc → Tiếp cận Luận cương về vấn đề dân tộc và thuộc địa → Tìm thấy con đường cứu nước đúng đắn: cách mạng vô sản. |
| `02/1930` | Lớp 12 | CAP_TRUONG | VN | **Thành lập Đảng Cộng sản Việt Nam** | Sự phát triển phong trào công nhân và yêu nước cùng ba tổ chức cộng sản riêng rẽ → Nguyễn Ái Quốc chủ trì hợp nhất và soạn Cương lĩnh chính trị đầu tiên → Chấm dứt khủng hoảng đường lối và giai cấp lãnh đạo cách mạng. |
| `05/1941` | Lớp 12 | CAP_CUM | VN | **Hội nghị Trung ương 8 và thành lập Mặt trận Việt Minh** | Chiến tranh thế giới thứ hai lan rộng, Nhật vào Đông Dương → Đặt nhiệm vụ giải phóng dân tộc lên hàng đầu, lập Mặt trận Việt Minh → Hoàn chỉnh chuyển hướng chỉ đạo chiến lược chuẩn bị trực tiếp cho Tổng khởi nghĩa. |
| `02/1945 & 10/1945` | Lớp 12 | CAP_TRUONG | TG | **Hội nghị I-an-ta và thành lập Liên hợp quốc** | Chiến tranh thế giới thứ hai bước vào giai đoạn kết thúc → Phân chia phạm vi ảnh hưởng tại I-an-ta (2/1945) và Hiến chương LHQ có hiệu lực (24/10/1945) → Xác lập Trật tự hai cực I-an-ta và cơ chế an ninh đa phương toàn cầu. |
| `08–09/1945` | Lớp 12 | CAP_TRUONG | VN | **Cách mạng tháng Tám thành công và Tuyên ngôn Độc lập (2/9/1945)** | Nhật đầu hàng Đồng minh tạo khoảng trống quyền lực → Tổng khởi nghĩa toàn quốc thành công nhanh chóng → Chấm dứt chế độ thực dân – phong kiến, khai sinh nước Việt Nam Dân chủ Cộng hòa. |
| `06/03/1946 & 19/12/1946` | Lớp 12 | CAP_CUM | VN | **Hiệp định Sơ bộ và Lời kêu gọi toàn quốc kháng chiến** | Tình thế "ngàn cân treo sợi tóc" trước quân Tưởng và Pháp → Hòa với Pháp để đuổi Tưởng (6/3/1946), sau đó phát động toàn quốc kháng chiến (19/12/1946) → Mở đầu cuộc kháng chiến trường kỳ chống thực dân Pháp. |
| `1947` | Lớp 12 | CAP_TRUONG | TG | **Thông điệp Tơ-ru-man phát động Chiến tranh lạnh** | Mâu thuẫn chiến lược giữa Mỹ và Liên Xô sau Thế chiến II → Mỹ đề ra chiến lược ngăn chặn và Kế hoạch Mác-san → Chia rẽ thế giới thành hai khối đối đầu kinh tế và quân sự kéo dài hơn 4 thập kỷ. |
| `1947 & 1950` | Lớp 12 | CAP_CUM | VN | **Chiến dịch Việt Bắc (1947) và Chiến dịch Biên giới (1950)** | Thực dân Pháp thực hiện "đánh nhanh thắng nhanh" và bao vây căn cứ địa → Đánh bại tiến công tại Việt Bắc (1947) và khai thông biên giới Việt – Trung (1950) → Phá sản "đánh nhanh thắng nhanh" và giành thế chủ động trên chiến trường chính Bắc Bộ. |
| `07/05/1954 & 21/07/1954` | Lớp 12 | CAP_TRUONG | VN | **Chiến thắng Điện Biên Phủ và Hiệp định Giơ-ne-vơ** | Kế hoạch Na-va tập trung binh lực tại Điện Biên Phủ → 56 ngày đêm tiến công đập tan tập đoàn cứ điểm mạnh nhất Đông Dương → Kết thúc thắng lợi kháng chiến chống Pháp, giải phóng hoàn toàn miền Bắc. |
| `1960 & 1965–1968` | Lớp 12 | CAP_CUM | VN | **Phong trào Đồng khởi (1960) và Tổng tiến công Mậu Thân (1968)** | Mỹ dựng chính quyền Sài Gòn và leo thang chiến tranh xâm lược thực dân mới → Nổi dậy chuyển từ giữ gìn lực lượng sang thế tiến công (1960) và giáng đòn Mậu Thân (1968) → Làm phá sản các chiến lược chiến tranh của Mỹ, buộc Mỹ phải đàm phán tại Pa-ri. |
| `08/08/1967` | Lớp 12 | CAP_TRUONG | TG | **Thành lập Hiệp hội các quốc gia Đông Nam Á (ASEAN)** | Nhu cầu tự cường khu vực, hạn chế sự chi phối của nước lớn → 5 nước sáng lập ký Tuyên bố Băng Cốc → Đặt nền móng cho tiến trình liên kết hòa bình và hợp tác tại Đông Nam Á. |
| `Nửa sau thế kỷ XX` | Lớp 10 | CAP_CUM | TG | **Cách mạng công nghiệp lần thứ ba** | Nhu cầu tự động hóa và xử lý thông tin → Phát minh máy tính điện tử, Internet và công nghệ vũ trụ → Mở ra kỷ nguyên nền văn minh thông tin. |
| `1972 & 27/01/1973` | Lớp 12 | CAP_TRUONG | VN | **Trận "Điện Biên Phủ trên không" và Hiệp định Pa-ri** | Mỹ mở cuộc tập kích chiến lược đường không bằng B52 ra Hà Nội, Hải Phòng → Quân dân miền Bắc bắn rơi nhiều máy bay B52 trong 12 ngày đêm → Buộc Mỹ ký Hiệp định Pa-ri (27/1/1973) và rút hết quân về nước. |
| `30/04/1975` | Lớp 12 | CAP_TRUONG | VN | **Chiến dịch Hồ Chí Minh và Đại thắng mùa Xuân 1975** | Thời cơ chiến lược sau Hiệp định Pa-ri và Chiến dịch Tây Nguyên → Tiến công thần tốc, táo bạo, bất ngờ giải phóng Sài Gòn → Giải phóng hoàn toàn miền Nam, thống nhất đất nước, đánh bại chủ nghĩa thực dân kiểu mới. |
| `20/09/1977` | Lớp 12 | CAP_CUM | VN | **Việt Nam gia nhập Liên hợp quốc** | Nhu cầu tái thiết đất nước và mở rộng quan hệ quốc tế sau thống nhất → Trở thành thành viên thứ 149 của Liên hợp quốc → Tạo diễn đàn pháp lý quốc tế quan trọng bảo vệ hòa bình và chủ quyền. |
| `1978` | Lớp 11 | CAP_CUM | TG | **Trung Quốc khởi xướng Cải cách mở cửa** | Khủng hoảng kéo dài sau Cách mạng Văn hóa → Hội nghị Trung ương 3 khóa XI chuyển trọng tâm sang phát triển kinh tế → Xây dựng kinh tế thị trường XHCN mang đặc sắc Trung Quốc, vươn lên thành nền kinh tế lớn thứ hai thế giới. |
| `1975–1989` | Lớp 12 | CAP_TRUONG | VN | **Đấu tranh bảo vệ biên giới Tây Nam, phía Bắc và Biển Đông** | Tập đoàn Pôn Pốt xâm phạm Tây Nam; quân Trung Quốc tấn công biên giới phía Bắc (17/2/1979) và đánh chiếm Gạc Ma (14/3/1988) → Giải phóng Phnôm Pênh (7/1/1979), kiên cường giữ vững 6 tỉnh biên giới và đảo chìm Trường Sa → Bảo vệ toàn vẹn lãnh thổ và làm tròn nghĩa vụ quốc tế. |
| `12/1986` | Lớp 12 | CAP_TRUONG | VN | **Đại hội VI đề ra đường lối Đổi mới** | Khủng hoảng kinh tế – xã hội trầm trọng do cơ chế bao cấp → Chuyển sang kinh tế thị trường định hướng XHCN, đa phương hóa đối ngoại → Đưa Việt Nam thoát khủng hoảng, bước vào kỷ nguyên phát triển và hội nhập. |
| `1989–1991` | Lớp 12 | CAP_TRUONG | TG | **Chiến tranh lạnh kết thúc và Liên Xô sụp đổ** | Chạy đua vũ trang kiệt quệ và sai lầm trong cải tổ → Bức tường Béc-lin sụp đổ (1989), cuộc gặp Manta (12/1989) và Liên Xô tan rã (12/1991) → Chấm dứt Trật tự hai cực I-an-ta, chuyển sang xu thế đa cực. |
| `28/07/1995` | Lớp 12 | CAP_TRUONG | VN | **Việt Nam gia nhập ASEAN** | Nhu cầu phá thế bao vây cấm vận và hòa giải khu vực → Trở thành thành viên thứ 7 của ASEAN → Xóa bỏ đối đầu Đông Dương – ASEAN, mở đầu tiến trình hội nhập quốc tế. |
| `Đầu thế kỷ XXI` | Lớp 10 | CAP_CUM | TG | **Cách mạng công nghiệp lần thứ tư (4.0)** | Hội tụ thành tựu kỹ thuật số, vật lý và sinh học → Đột phá về Trí tuệ nhân tạo (AI), IoT, Dữ liệu lớn, in 3D → Chuyển dịch mạnh mẽ sang kinh tế số, đi kèm thách thức an ninh mạng và việc làm. |
| `2007` | Lớp 12 | CAP_CUM | VN | **Việt Nam gia nhập Tổ chức Thương mại Thế giới (WTO)** | Yêu cầu hội nhập kinh tế toàn cầu sâu rộng → Trở thành thành viên thứ 150 của WTO → Thúc đẩy cải cách thể chế, thu hút vốn FDI và mở rộng thị trường xuất khẩu. |
| `31/12/2015` | Lớp 12 | CAP_TRUONG | TG | **Thành lập Cộng đồng ASEAN** | Nhu cầu nâng tầm liên kết khu vực dựa trên Hiến chương ASEAN (2008) → Chính thức vận hành 3 trụ cột (APSC, AEC, ASCC) → Đưa ASEAN thành thực thể liên kết sâu rộng và giữ vai trò trung tâm khu vực. |
| `22/12/2024` | Lớp 12 | CAP_TINH | VN | **Ban hành Nghị quyết số 57-NQ/TW của Bộ Chính trị** | Yêu cầu đột phá động lực tăng trưởng mới trong kỷ nguyên 4.0 → Xác định đột phá khoa học công nghệ, đổi mới sáng tạo và chuyển đổi số quốc gia → Đặt mục tiêu kinh tế số đạt tối thiểu 30% GDP vào năm 2030 và 50% GDP vào năm 2045. |
| `26/10/2025` | Lớp 12 | CAP_TINH | TG | **Timor-Leste gia nhập ASEAN** | Tiến trình hoàn thiện không gian liên kết toàn khu vực Đông Nam Á → Timor-Leste chính thức trở thành thành viên thứ 11 của ASEAN → Khẳng định sức sống mở rộng và đoàn kết của Cộng đồng ASEAN. |
| `01/2026` | Lớp 12 | CAP_TINH | VN | **Đại hội XIV của Đảng và vị thế đối ngoại mới** | Hội tụ mạng lưới đối ngoại rộng mở và yêu cầu kỷ nguyên số → Khẳng định đột phá công nghệ cao cùng mạng lưới 195 quốc gia thiết lập quan hệ ngoại giao và 16 Đối tác Chiến lược Toàn diện → Tạo bệ phóng thế và lực cho Việt Nam trong giai đoạn phát triển mới. |

---

## PHẦN 5: 8 MA TRẬN SO SÁNH ĐA CHIỀU

### Cặp 1: Cách mạng tư sản Anh (1640–1689) và Cách mạng tư sản Pháp (1789–1799)

**Điểm giống nhau:** Đều có nguyên nhân sâu xa từ việc chế độ phong kiến chuyên chế kìm hãm kinh tế tư bản chủ nghĩa; đều nhằm mục tiêu lật đổ phong kiến, mở đường cho chủ nghĩa tư bản phát triển; quần chúng nhân dân là động lực thúc đẩy cách mạng.

| Tiêu chí | Cách mạng tư sản Anh (1640–1689) | Cách mạng tư sản Pháp (1789–1799) |
| :--- | :--- | :--- |
| **Lực lượng lãnh đạo** | Liên minh giai cấp tư sản và quý tộc mới. | Giai cấp tư sản (qua các phái lập hiến, Gi-rông-đanh, Gia-cô-banh). |
| **Ngọn cờ tư tưởng** | Mượn ngọn cờ tôn giáo cải cách (Thanh giáo). | Trào lưu Triết học Ánh sáng tấn công trực diện phong kiến và Giáo hội. |
| **Vấn đề ruộng đất** | Chưa giải quyết triệt để ruộng đất cho nông dân. | Giải quyết triệt để vấn đề ruộng đất cho nông dân (phái Gia-cô-banh). |
| **Kết quả & Thể chế** | Thiết lập chế độ quân chủ lập hiến, thỏa hiệp với quý tộc cũ. | Đập tan tận gốc phong kiến, xác lập nền cộng hòa dân chủ tư sản. |

**3 nguyên nhân sâu xa của sự khác biệt:**

1. Điều kiện kinh tế – xã hội: Anh có tầng lớp quý tộc mới tư sản hóa nên dễ thỏa hiệp
2. Hệ tư tưởng: Pháp sở hữu Triết học Ánh sáng triệt để hơn Thanh giáo thế kỷ XVII
3. Mức độ tham gia của quần chúng: Nhân dân Pháp đấu tranh liên tục và quyết liệt đến cùng

### Cặp 2: Kháng chiến chống Mông – Nguyên (1258–1288) và Khởi nghĩa Lam Sơn (1418–1427)

**Điểm giống nhau:** Đều là những cuộc đấu tranh chính nghĩa vì nền độc lập dân tộc trước kẻ thù phương Bắc hùng mạnh hơn gấp nhiều lần; đều huy động sức mạnh đại đoàn kết toàn dân và sử dụng nghệ thuật quân sự độc đáo để giành thắng lợi.

| Tiêu chí | Kháng chiến chống Mông – Nguyên (1258–1288) | Khởi nghĩa Lam Sơn (1418–1427) |
| :--- | :--- | :--- |
| **Hoàn cảnh lịch sử** | Nước ta đang có chính quyền độc lập tự chủ, triều đình vững mạnh. | Nước ta đã mất độc lập, chịu 20 năm đô hộ tàn bạo của nhà Minh. |
| **Lực lượng lãnh đạo** | Triều đình nhà Trần (các vua Trần, Trần Thủ Độ, Trần Hưng Đạo). | Các hào kiệt địa phương (Lê Lợi, Nguyễn Trãi) phát triển thành toàn quốc. |
| **Nghệ thuật & Trận đánh** | "Vườn không nhà trống", tránh thế mạnh đánh thế yếu; Bạch Đằng (1288)." | Vây thành diệt viện", "tâm công"; Tốt Động – Chúc Động, Chi Lăng – Xương Giang. |
| **Cách kết thúc chiến tranh** | Dùng sức mạnh quân sự quyết định đập tan hoàn toàn mưu đồ xâm lược. | Chủ động giảng hòa (Hội thề Đông Quan), cấp lương cho địch rút để giữ hòa hiếu. |

**3 nguyên nhân sâu xa của sự khác biệt:**

1. Vị thế chính quyền: Nhà Trần có sẵn quân đội chính quy và hậu phương quốc gia, còn Lam Sơn khởi đầu từ hai bàn tay trắng
2. Đặc điểm kẻ thù: Quân Mông – Nguyên cơ động kỵ binh mạnh, còn quân Minh cố thủ trong thành trì
3. Tư tưởng nhân đạo chiến lược: Thời Lê Lợi – Nguyễn Trãi đặt nặng giải pháp hòa bình lâu dài sau chiến tranh

### Cặp 3: Cải cách của Lê Thánh Tông (Thế kỷ XV) và Cải cách của Minh Mạng (Nửa đầu Thế kỷ XIX)

**Điểm giống nhau:** Đều là các cuộc cải cách hành chính quy mô lớn do hai vị vua anh minh trực tiếp lãnh đạo nhằm tăng cường quyền lực trung ương tập quyền, hạn chế sự cát cứ và nâng cao hiệu lực quản lý nhà nước phong kiến.

| Tiêu chí | Cải cách Lê Thánh Tông (Thế kỷ XV) | Cải cách Minh Mạng (Nửa đầu Thế kỷ XIX) |
| :--- | :--- | :--- |
| **Bối cảnh xuất phát** | Đất nước thái bình thịnh trị nhưng bộ máy đầu thời Lê sơ còn cồng kềnh. | Lãnh thổ vừa thống nhất nhưng hành chính bị phân quyền (Bắc Thành, Gia Định Thành). |
| **Cơ quan trung ương** | Bãi bỏ Tể tướng, vua trực tiếp nắm 6 Bộ, lập 6 Khoa giám sát và 6 Tự. | Thành lập Nội các và Cơ mật viện giúp việc trực tiếp cho vua. |
| **Đơn vị hành chính địa phương** | Chia cả nước thành 13 Đạo thừa tuyên (với 3 ty Đô – Thừa – Hiến). | Xóa bỏ tổng trấn, chia cả nước thành 30 tỉnh và phủ Thừa Thiên. |
| **Pháp luật & Công vụ** | Ban hành Quốc triều hình luật (Luật Hồng Đức) và dựng bia Tiến sĩ. | Áp dụng quy chế Hồi tỵ nghiêm ngặt chống bè phái, tham nhũng. |

**3 nguyên nhân sâu xa của sự khác biệt:**

1. Bối cảnh lịch sử: Thế kỷ XV là đỉnh cao phát triển chế độ phong kiến, còn thế kỷ XIX chế độ phong kiến đã bước vào giai đoạn suy yếu trước áp lực phương Tây
2. Quy mô lãnh thổ: Thời Minh Mạng lãnh thổ đã mở rộng thống nhất từ Bắc vào Nam
3. Mục tiêu trực tiếp: Lê Thánh Tông hoàn thiện cơ chế giám sát Nho giáo, Minh Mạng giải quyết triệt để bài toán phân quyền địa phương

### Cặp 4: Trật tự hai cực I-an-ta (1945–1991) và Trật tự thế giới đa cực (Từ 1991 đến nay)

**Điểm giống nhau:** Đều hình thành sau những biến động địa – chính trị mang tính bước ngoặt toàn cầu (kết thúc Thế chiến II và kết thúc Chiến tranh lạnh); đều chịu sự chi phối lớn từ tương quan sức mạnh giữa các cường quốc hàng đầu.

| Tiêu chí | Trật tự hai cực I-an-ta (1945–1991) | Trật tự thế giới đa cực (Từ 1991 đến nay) |
| :--- | :--- | :--- |
| **Cấu trúc quyền lực** | Hai cực đối lập tuyệt đối do hai siêu cường Mỹ và Liên Xô đứng đầu. | Đa cực, nhiều trung tâm (Mỹ, Trung Quốc, Nga, EU, Ấn Độ, Nhật Bản). |
| **Bản chất quan hệ** | Đối đầu ý thức hệ gay gắt, chạy đua vũ trang và chiến tranh ủy nhiệm. | Vừa hợp tác vừa cạnh tranh chiến lược; ưu tiên đối thoại và thương lượng. |
| **Trọng tâm chiến lược** | Củng cố khối liên minh quân sự (NATO, Vác-xơ-va) và phạm vi ảnh hưởng. | Phát triển kinh tế, khoa học – công nghệ làm thước đo sức mạnh tổng hợp. |
| **Cơ chế điều hành** | Chi phối bởi sự thỏa thuận hoặc đối đầu trực tiếp giữa Mỹ và Liên Xô. | Đề cao luật pháp quốc tế, Hiến chương LHQ và các thể chế đa phương. |

**3 nguyên nhân sâu xa của sự khác biệt:**

1. Sự tan rã của cực Liên Xô: Làm mất đi một cực đối trọng quân sự – ý thức hệ
2. Sự vươn lên của các cường quốc mới: Trung Quốc, EU, Ấn Độ, Nhật Bản làm suy giảm thế đơn siêu của Mỹ
3. Tác động của CMCN 3.0–4.0 và toàn cầu hóa: Buộc các quốc gia chuyển từ đối đầu quân sự sang liên kết kinh tế

### Cặp 5: Cách mạng tháng Tám (1945) và Kháng chiến chống thực dân Pháp (1945–1954)

**Điểm giống nhau:** Đều do Đảng Cộng sản lãnh đạo nhằm giải phóng dân tộc và bảo vệ nền độc lập; đều phát huy sức mạnh khối đại đoàn kết toàn dân và nhận được sự ủng hộ từ tiến trình cách mạng thế giới.

| Tiêu chí | Cách mạng tháng Tám (1945) | Kháng chiến chống thực dân Pháp (1945–1954) |
| :--- | :--- | :--- |
| **Kẻ thù trực tiếp** | Phát xít Nhật và tay sai phong kiến. | Thực dân Pháp xâm lược và sự can thiệp của đế quốc Mỹ. |
| **Nhiệm vụ chiến lược** | Giành chính quyền, lật đổ chế độ thực dân – phong kiến. | Bảo vệ chính quyền, vừa kháng chiến vừa kiến quốc. |
| **Lực lượng & Phương thức** | Lực lượng chính trị quần chúng quyết định; khởi nghĩa từng phần lên Tổng khởi nghĩa. | Lực lượng vũ trang ba thứ quân nòng cốt; chiến tranh nhân dân từ du kích lên chính quy. |
| **Thời gian & Kết quả** | Diễn ra nhanh gọn trong 15 ngày, ít đổ máu; lập nước VNDCCH. | Trường kỳ 9 năm (1945–1954); thắng lợi Điện Biên Phủ và Hiệp định Giơ-ne-vơ. |

**3 nguyên nhân sâu xa của sự khác biệt:**

1. Bối cảnh thời cơ: Tháng 8/1945 có khoảng trống quyền lực Nhật đầu hàng, còn 1945–1954 Pháp quyết tâm tái chiếm có viện trợ Mỹ
2. Tư cách chủ thể: Năm 1945 ta chưa có chính quyền trung ương, sau 2/9/1945 ta chiến đấu với tư cách một Nhà nước độc lập
3. Tác động của Chiến tranh lạnh: Từ 1950 cuộc kháng chiến chống Pháp chịu sự đan xen trực tiếp của cục diện hai cực

### Cặp 6: Chiến dịch Điện Biên Phủ (1954) và Chiến dịch Hồ Chí Minh (1975)

**Điểm giống nhau:** Đều là những trận quyết chiến chiến lược đỉnh cao của nghệ thuật quân sự Việt Nam nhằm đập tan cơ quan đầu não quân sự của đối phương, tạo điều kiện kết thúc thắng lợi hoàn toàn cuộc chiến tranh giải phóng dân tộc.

| Tiêu chí | Chiến dịch Điện Biên Phủ (1954) | Chiến dịch Hồ Chí Minh (1975) |
| :--- | :--- | :--- |
| **Đối tượng tác chiến** | Tập đoàn cứ điểm mạnh nhất Đông Dương của thực dân Pháp. | Tập đoàn phòng ngự trung tâm của chính quyền Sài Gòn (Việt Nam Cộng hòa). |
| **Phương châm tác chiến** | Chuyển từ "đánh nhanh thắng nhanh" sang "Đánh chắc, tiến chắc"." | Thần tốc, táo bạo, bất ngờ, chắc thắng". |
| **Hợp đồng binh chủng** | Bộ binh kết hợp pháo binh là lực lượng chủ yếu (kéo dài 56 ngày đêm). | Binh chủng hợp thành quy mô lớn (tăng thiết giáp, pháo, không quân; 5 ngày). |
| **Kết quả & Ý nghĩa** | Chấm dứt chiến tranh xâm lược của Pháp, giải phóng miền Bắc; đòn đánh vào thực dân cũ. | Giải phóng hoàn toàn miền Nam, thống nhất đất nước; đánh bại thực dân mới. |

**3 nguyên nhân sâu xa của sự khác biệt:**

1. Tương quan lực lượng và hậu phương: Năm 1975 ta đã có hậu phương miền Bắc XHCN chi viện lực lượng chính quy hiện đại
2. Bối cảnh quốc tế: Năm 1973 Mỹ đã phải rút quân sau Hiệp định Pa-ri khiến chính quyền Sài Gòn suy yếu
3. Địa bàn tác chiến: Điện Biên Phủ là rừng núi Tây Bắc, còn Chiến dịch Hồ Chí Minh đánh thẳng vào đô thị đầu não Sài Gòn

### Cặp 7: Công cuộc Đổi mới ở Việt Nam (Từ 1986) và Cải cách Mở cửa ở Trung Quốc (Từ 1978)

**Điểm giống nhau:** Đều khởi xướng khi đất nước lâm vào khủng hoảng do mô hình tập trung bao cấp; đều kiên định con đường xã hội chủ nghĩa và sự lãnh đạo của Đảng Cộng sản; đều lấy phát triển kinh tế làm trọng tâm, chuyển sang kinh tế thị trường và mở cửa hội nhập quốc tế.

| Tiêu chí | Công cuộc Đổi mới ở Việt Nam (Từ 1986) | Cải cách Mở cửa ở Trung Quốc (Từ 1978) |
| :--- | :--- | :--- |
| **Thời điểm & Hội nghị mở đầu** | Tháng 12/1986 tại Đại hội đại biểu toàn quốc lần thứ VI. | Tháng 12/1978 tại Hội nghị Trung ương 3 khóa XI. |
| **Mô hình kinh tế** | Nền kinh tế thị trường định hướng xã hội chủ nghĩa. | Kinh tế thị trường xã hội chủ nghĩa mang đặc sắc Trung Quốc. |
| **Trình tự đổi mới** | Đổi mới toàn diện đồng bộ, lấy kinh tế làm trọng tâm, từng bước đổi mới chính trị. | Tập trung tối đa vào "Bốn hiện đại hóa" kinh tế – kỹ thuật, lập đặc khu kinh tế. |
| **Quy mô & Thành tựu** | Thoát khủng hoảng, trở thành nước thu nhập trung bình năng động, 16 Đối tác CLTD. | Trở thành nền kinh tế lớn thứ hai thế giới, dẫn đầu nhiều hạ tầng công nghệ cao. |

**3 nguyên nhân sâu xa của sự khác biệt:**

1. Bối cảnh trong nước: Việt Nam vừa trải qua 30 năm chiến tranh và bị bao vây cấm vận nặng nề hơn
2. Quy mô nguồn lực: Trung Quốc có thị trường nội địa khổng lồ và nguồn lực Hoa kiều đầu tư sớm
3. Lộ trình hội nhập: Trung Quốc đi trước 8 năm trong việc bình thường hóa quan hệ với Mỹ và phương Tây

### Cặp 8: Văn minh Văn Lang – Âu Lạc và Văn minh Chăm-pa, Phù Nam

**Điểm giống nhau:** Đều là các nền văn minh cổ hình thành trên lãnh thổ Việt Nam ngày nay; đều lấy nông nghiệp trồng lúa nước làm nền tảng ban đầu và thích ứng sâu sắc với điều kiện tự nhiên sông nước.

| Tiêu chí | Văn minh Văn Lang – Âu Lạc | Văn minh Chăm-pa & Phù Nam |
| :--- | :--- | :--- |
| **Địa bàn hình thành** | Đồng bằng Bắc Bộ và Bắc Trung Bộ (lưu vực sông Hồng, sông Mã, sông Cả). | Dải ven biển Trung Bộ (Chăm-pa) và đồng bằng Nam Bộ (Phù Nam). |
| **Cơ cấu kinh tế đặc trưng** | Nông nghiệp lúa nước chủ đạo; kỹ thuật luyện kim đồng thau (Đông Sơn). | Nông nghiệp kết hợp thương mại biển (Chăm-pa) và hàng hải quốc tế (cảng Óc Eo – Phù Nam). |
| **Ảnh hưởng văn hóa ngoại lai** | Văn hóa bản địa phát triển tự chủ trước khi giao lưu với văn minh Trung Hoa. | Chịu ảnh hưởng sâu sắc của Văn minh Ấn Độ (chữ Phạn, Ấn Độ giáo, Phật giáo). |
| **Giá trị di sản tiêu biểu** | Trống đồng Đông Sơn, truyền thuyết Hùng Vương, tín ngưỡng thờ tổ tiên. | Thánh địa Mỹ Sơn (Chăm-pa), di chỉ văn hóa Óc Eo (Phù Nam). |

**3 nguyên nhân sâu xa của sự khác biệt:**

1. Địa hình tự nhiên: Bắc Bộ là châu thổ khép kín thuận lợi trị thủy, Trung và Nam Bộ mở hướng ra tuyến hải thương quốc tế
2. Tuyến giao lưu văn hóa: Vị trí tiếp giáp tự nhiên quy định sự tiếp xúc với văn hóa Ấn Độ qua đường biển
3. Cơ cấu tộc người: Sự khác biệt trong truyền thống sinh hoạt của cư dân Việt cổ so với cư dân ngữ hệ Nam Đảo và Nam Á phía Nam

---

## PHẦN 6: NGÂN HÀNG 18 CÂU HỎI TỰ LUẬN & BAREM CHẤM ĐIỂM

### Câu 1 [CAP_TRUONG] (Dạng Phân tích – Hệ thống hóa, 3,0 điểm)

**Đề bài:** Trình bày cơ sở hình thành và những nét đặc trưng bao trùm của Văn minh Đại Việt (từ thế kỷ X đến giữa thế kỷ XIX).

**Đáp án chuẩn barem:**

- **Cơ sở hình thành (1,5 điểm):**
  - Kế thừa trực tiếp tinh hoa của nền văn minh Văn Lang – Âu Lạc và truyền thống đấu tranh hơn 1000 năm chống Bắc thuộc. (**0,5đ**)
  - Nền độc lập, tự chủ quốc gia (từ sau chiến thắng Bạch Đằng năm 938) — đây là cơ sở quan trọng nhất, giữ vai trò quyết định. (**0,5đ**)
  - Điều kiện tự nhiên đồng bằng sông nước nhiệt đới gió mùa và sự tiếp thu có chọn lọc thành tựu văn minh Trung Hoa, Ấn Độ, phương Tây. (**0,5đ**)
- **Đặc trưng bao trùm (1,5 điểm):**
  - Tính dân tộc sâu sắc: Luôn lấy ý thức độc lập, tự chủ và tinh thần yêu nước làm kim chỉ nam cho mọi sáng tạo văn hóa. (**0,5đ**)
  - Tính kế thừa và phát triển liên tục: Mạch nguồn văn hóa sông Hồng được bảo tồn xuyên suốt từ Lý – Trần đến Lê – Nguyễn. (**0,5đ**)
  - Tính đa dạng và tiếp biến văn hóa: Dung hợp hài hòa các yếu tố ngoại lai (Tam giáo đồng tồn) vào dòng chảy bản địa mà không bị đồng hóa. (**0,5đ**)

### Câu 2 [CAP_CUM] (Dạng Khai thác tư liệu, 3,0 điểm)

> **Đoạn trích tư liệu:** "Di sản văn hóa phi vật thể là sản phẩm tinh thần có giá trị lịch sử, văn hóa, khoa học, được lưu giữ bằng trí nhớ, chữ viết... Di sản văn hóa vật thể là sản phẩm vật chất có giá trị lịch sử, văn hóa, khoa học, bao gồm các di tích lịch sử - văn hóa, danh lam thắng cảnh, di vật, cổ vật, bảo vật quốc gia." (Luật Di sản văn hóa).

**Đề bài:** Hãy phân tích mối quan hệ tương hỗ giữa Sử học và ngành Du lịch trong việc bảo tồn các di sản đó, đồng thời nêu ví dụ 2 di sản văn hóa Việt Nam được UNESCO ghi danh.

**Đáp án chuẩn barem:**

- **Tác động của Sử học đối với Du lịch (1,0 điểm):**
  - Sử học cung cấp tri thức lịch sử xác thực, làm nguyên liệu cốt lõi để xây dựng sản phẩm du lịch văn hóa hấp dẫn. (**0,5đ**)
  - Định hướng công tác quy hoạch, khôi phục và tôn tạo di tích đảm bảo tính nguyên gốc và giá trị chân xác. (**0,5đ**)
- **Tác động của Du lịch đối với Sử học và Di sản (1,0 điểm):**
  - Mang lại nguồn kinh phí tái đầu tư trực tiếp cho việc tu bổ di tích và nghiên cứu sử học. (**0,5đ**)
  - Quảng bá tri thức lịch sử rộng rãi, thúc đẩy xã hội hóa công tác bảo tồn di sản trong cộng đồng. (**0,5đ**)
- **Liên hệ ví dụ di sản UNESCO (1,0 điểm):**
  - Kể đúng 2 di sản vật thể (ví dụ: Hoàng thành Thăng Long, Quần thể di tích Cố đô Huế). (**0,5đ**)
  - Kể đúng 2 di sản phi vật thể (ví dụ: Nhã nhạc cung đình Huế, Không gian văn hóa Cồng chiêng Tây Nguyên). (**0,5đ**)

### Câu 3 [CAP_TINH] (Dạng Liên hệ thực tiễn, 3,0 điểm)

**Đề bài:** Phân tích thành tựu cốt lõi và tác động hai mặt của Cách mạng công nghiệp lần thứ tư (4.0). Liên hệ với chủ trương đột phá phát triển khoa học, công nghệ và chuyển đổi số của Việt Nam giai đoạn 2024–2026.

**Đáp án chuẩn barem:**

- **Thành tựu cốt lõi (1,0 điểm):**
  - Hội tụ ba trụ cột Kỹ thuật số – Vật lý – Sinh học. (**0,5đ**)
  - Các công nghệ trung tâm: Trí tuệ nhân tạo (AI), Internet vạn vật (IoT), Dữ liệu lớn (Big Data), công nghệ robot và in 3D. (**0,5đ**)
- **Tác động hai mặt (1,0 điểm):**
  - Tích cực: Đột phá năng suất lao động, thúc đẩy kinh tế số, thương mại điện tử và giải phóng sức lao động nặng nhọc. (**0,5đ**)
  - Tiêu cực: Nguy cơ thất nghiệp lao động phổ thông, nới rộng khoảng cách giàu nghèo và rủi ro an ninh mạng, bảo mật dữ liệu. (**0,5đ**)
- **Liên hệ Việt Nam 2024–2026 (1,0 điểm):**
  - Bộ Chính trị ban hành Nghị quyết 57-NQ/TW (22/12/2024) và được khẳng định tại Đại hội XIV (1/2026) về đột phá khoa học công nghệ, đổi mới sáng tạo và chuyển đổi số. (**0,5đ**)
  - Mục tiêu lượng hóa: đến năm 2030 quy mô kinh tế số đạt tối thiểu 30% GDP, R&D đạt 2% GDP và hướng tới 50% GDP vào năm 2045. (**0,5đ**)

### Câu 4 [CAP_TRUONG] (Dạng Phân tích – Hệ thống hóa, 3,0 điểm)

**Đề bài:** Phân tích các tiền đề dẫn tới sự bùng nổ của Cách mạng tư sản Pháp cuối thế kỷ XVIII. Vì sao nói đây là cuộc cách mạng tư sản triệt để nhất thời cận đại?

**Đáp án chuẩn barem:**

- **Các tiền đề bùng nổ (1,5 điểm):**
  - Kinh tế: Công thương nghiệp tư bản phát triển nhưng bị chế độ phong kiến chuyên chế kìm hãm; nông nghiệp lạc hậu. (**0,375đ**)
  - Chính trị: Vua Lu-i XVI nắm quyền lực tuyệt đối, cai trị độc đoán. (**0,375đ**)
  - Xã hội: Phân hóa Ba đẳng cấp; Tăng lữ và Quý tộc giữ đặc quyền, Đẳng cấp thứ ba chịu mọi thuế khóa nhưng không có quyền lực. (**0,375đ**)
  - Tư tưởng: Trào lưu Triết học Ánh sáng (Vôn-te, Rút-xô, Mông-tes-ki-ơ) đả phá gay gắt chế độ cũ. (**0,375đ**)
- **Chứng minh tính chất "triệt để nhất" (1,5 điểm):**
  - Xóa bỏ tận gốc chế độ quân chủ chuyên chế và mọi tàn tích phong kiến. (**0,5đ**)
  - Giải quyết vấn đề ruộng đất cho nông dân — lực lượng đông đảo nhất. (**0,5đ**)
  - Khẳng định quyền tự do, bình đẳng qua Tuyên ngôn Nhân quyền và Dân quyền (1789), mở đường cho chủ nghĩa tư bản toàn châu Âu. (**0,5đ**)

### Câu 5 [CAP_CUM] (Dạng So sánh đa chiều, 3,0 điểm)

**Đề bài:** So sánh sự khác biệt về hình thức, tính chất và nghệ thuật kết thúc chiến tranh giữa Kháng chiến chống Mông – Nguyên (1258–1288) và Khởi nghĩa Lam Sơn (1418–1427). Lý giải nguyên nhân của sự khác biệt đó.

**Đáp án chuẩn barem:**

- **Điểm giống nhau (0,5 điểm):**
  - Đều là cuộc đấu tranh chính nghĩa chống giặc phương Bắc, huy động đại đoàn kết toàn dân và vận dụng nghệ thuật quân sự sáng tạo. (**0,5đ**)
- **Điểm khác nhau qua bảng so sánh ngang (1,5 điểm):**
  - Tính chất & Hình thức: Chống Mông – Nguyên là chiến tranh bảo vệ Tổ quốc (khi có độc lập); Lam Sơn là chiến tranh giải phóng dân tộc (khi đã mất nước). (**0,5đ**)
  - Nghệ thuật tác chiến: Thời Trần dùng "vườn không nhà trống" và phản công Bạch Đằng; Lam Sơn dùng "vây thành diệt viện" (Chi Lăng – Xương Giang). (**0,5đ**)
  - Kết thúc chiến tranh: Thời Trần đập tan quân xâm lược trên chiến trường; Lam Sơn chủ động giảng hòa (Hội thề Đông Quan) giữ hòa hiếu. (**0,5đ**)
- **Nguyên nhân khác biệt (1,0 điểm):**
  - Xuất phát từ hoàn cảnh lịch sử và vị thế chính quyền (nhà Trần có quân đội chính quy, Lam Sơn khởi từ tay trắng). (**0,5đ**)
  - Khác biệt về đặc điểm tác chiến của đối phương (kỵ binh cơ động Mông – Nguyên so với quân Minh cố thủ thành lũy) và tư tưởng nhân nghĩa thời Lê Lợi – Nguyễn Trãi. (**0,5đ**)

### Câu 6 [CAP_CUM] (Dạng Phân tích – Hệ thống hóa, 3,0 điểm)

**Đề bài:** Giải thích vì sao Vương quốc Xiêm là quốc gia duy nhất ở Đông Nam Á giữ được nền độc lập tương đối trước làn sóng xâm lược của thực dân phương Tây thế kỷ XIX.

**Đáp án chuẩn barem:**

- **Hoàn cảnh khách quan (0,5 điểm):**
  - Giữa thế kỷ XIX, Xiêm đứng trước nguy cơ bị cả thực dân Anh (từ Miến Điện, Mã Lai) và Pháp (từ Đông Dương) xâm lược. (**0,5đ**)
- **Nhân tố chủ quan quyết định — Cải cách toàn diện (1,5 điểm):**
  - Các vua Rama IV (1851) và Rama V (1868) tiến hành cải cách sâu rộng theo mô hình phương Tây. (**0,5đ**)
  - Nội dung: xóa bỏ chế độ nô lệ, cải tổ bộ máy hành chính, phát triển kinh tế tư bản, giao thông và giáo dục, tạo nên thực lực quốc gia. (**1,0đ**)
- **Nghệ thuật ngoại giao khôn khéo (1,0 điểm):**
  - Lợi dụng mâu thuẫn giữa Anh và Pháp để biến Xiêm thành "nước đệm" (vùng đệm chiến lược). (**0,5đ**)
  - Chấp nhận nhượng bộ một số vùng đất phụ thuộc ở vùng ven để bảo vệ vững chắc chủ quyền cốt lõi của vương triều. (**0,5đ**)

### Câu 7 [CAP_TINH] (Dạng Khai thác tư liệu & Liên hệ, 3,0 điểm)

**Đề bài:** Đọc đoạn nhận định: "Sự sụp đổ của chế độ xã hội chủ nghĩa ở Liên Xô và Đông Âu cuối thế kỷ XX không phải là sự cáo chung của lý tưởng xã hội chủ nghĩa." Bằng kiến thức lịch sử về chủ nghĩa xã hội từ năm 1917 đến nay, hãy chứng minh nhận định trên và rút ra bài học cho Việt Nam hiện nay.

**Đáp án chuẩn barem:**

- **Phân tích bản chất sự sụp đổ ở Liên Xô – Đông Âu (1,0 điểm):**
  - Đó chỉ là sự sụp đổ của một mô hình thể chế cụ thể (mô hình kế hoạch hóa tập trung, quan liêu, bao cấp xơ cứng). (**0,5đ**)
  - Nguyên nhân do chậm ứng dụng khoa học kỹ thuật và sai lầm chủ quan duy ý chí trong cải tổ, chứ không phải sai lầm của học thuyết Mác – Lê-nin. (**0,5đ**)
- **Chứng minh sức sống của CNXH qua thực tiễn cải cách (1,0 điểm):**
  - Cải cách mở cửa ở Trung Quốc (từ 1978): Xây dựng kinh tế thị trường XHCN mang đặc sắc Trung Quốc, vươn lên nền kinh tế lớn thứ hai thế giới. (**0,5đ**)
  - Công cuộc Đổi mới ở Việt Nam (từ 1986): Phát triển kinh tế thị trường định hướng XHCN, thoát khủng hoảng và hội nhập quốc tế sâu rộng. (**0,5đ**)
- **Bài học cho Việt Nam hiện nay (1,0 điểm):**
  - Giữ vững sự lãnh đạo tuyệt đối của Đảng Cộng sản, phòng chống suy thoái tư tưởng chính trị và "diễn biến hòa bình". (**0,5đ**)
  - Không ngừng đổi mới mô hình tăng trưởng, gắn kết kinh tế với tiến bộ công bằng xã hội và đột phá công nghệ. (**0,5đ**)

### Câu 8 [CAP_TINH] (Dạng Liên hệ thực tiễn, 3,0 điểm)

**Đề bài:** Chứng minh quá trình xác lập và thực thi chủ quyền liên tục, hòa bình của Việt Nam đối với hai quần đảo Hoàng Sa và Trường Sa qua các thời kỳ lịch sử. Từ đó, phân biệt "chủ quyền" và "quyền chủ quyền" theo Công ước UNCLOS 1982.

**Đáp án chuẩn barem:**

- **Chứng minh quá trình xác lập, thực thi chủ quyền liên tục (1,5 điểm):**
  - Thế kỷ XVII (Chúa Nguyễn): Lập Đội Hoàng Sa và Đội Bắc Hải thực hiện khai thác, đo đạc và cắm mốc định kỳ. (**0,5đ**)
  - Thế kỷ XIX (Triều Nguyễn): Vua Minh Mạng cử thủy quân ra vẽ bản đồ, dựng miếu, trồng cây; ghi nhận chính thức trong Châu bản nhà Nguyễn và Đại Nam thực lục. (**0,5đ**)
  - Thế kỷ XX – nay: Chính quyền bảo hộ Pháp, Việt Nam Cộng hòa và Nhà nước CHXHCN Việt Nam quản lý hành chính liên tục, ban hành Luật Biển Việt Nam (2012). (**0,5đ**)
- **Phân biệt pháp lý theo UNCLOS 1982 (1,5 điểm):**
  - Chủ quyền (Sovereignty): Mang tính tuyệt đối, áp dụng cho vùng Nội thủy và Lãnh hải (12 hải lý) tương tự lãnh thổ đất liền. (**0,75đ**)
  - Quyền chủ quyền (Sovereign rights): Áp dụng cho Vùng đặc quyền kinh tế - EEZ (200 hải lý) và Thềm lục địa, nơi quốc gia ven biển độc quyền khai thác tài nguyên nhưng tôn trọng quyền tự do hàng hải quốc tế. (**0,75đ**)

### Câu 9 [CAP_TINH] (Dạng So sánh & Liên hệ, 3,0 điểm)

**Đề bài:** So sánh cải cách hành chính của vua Lê Thánh Tông (thế kỷ XV) và vua Minh Mạng (nửa đầu thế kỷ XIX). Rút ra 2 bài học kinh nghiệm vận dụng vào cải cách bộ máy hành chính Việt Nam hiện nay.

**Đáp án chuẩn barem:**

- **Điểm giống nhau (0,5 điểm):**
  - Đều nhằm củng cố mô hình trung ương tập quyền, tinh gọn bộ máy và tăng cường hiệu lực quản lý từ trung ương xuống địa phương. (**0,5đ**)
- **Điểm khác nhau (1,5 điểm):**
  - Cơ quan trung ương: Lê Thánh Tông bãi bỏ Tể tướng, lập 6 Bộ – 6 Khoa; Minh Mạng lập Nội các và Cơ mật viện. (**0,5đ**)
  - Đơn vị địa phương: Lê Thánh Tông chia 13 Đạo thừa tuyên; Minh Mạng xóa tổng trấn, chia 30 tỉnh và phủ Thừa Thiên. (**0,5đ**)
  - Cơ chế chống lạm quyền: Lê Thánh Tông phân quyền giám sát chéo (Đô – Thừa – Hiến ty); Minh Mạng áp dụng quy chế Hồi tỵ. (**0,5đ**)
- **Bài học cho hiện nay (1,0 điểm):**
  - Tinh gọn bộ máy hành chính, phân định rõ ràng chức năng, nhiệm vụ để tránh chồng chéo và giám sát quyền lực hiệu quả. (**0,5đ**)
  - Thực hiện công tác cán bộ liêm chính, phòng chống tham nhũng, cục bộ địa phương (kế thừa tinh thần quy chế Hồi tỵ) và trọng dụng người có đức, có tài. (**0,5đ**)

### Câu 10 [CAP_TRUONG] (Dạng Phân tích – Hệ thống hóa, 3,0 điểm)

**Đề bài:** Phân tích quá trình hình thành, đặc trưng cốt lõi và nguyên nhân sụp đổ của Trật tự thế giới hai cực I-an-ta (1945–1991).

**Đáp án chuẩn barem:**

- **Sự hình thành (1,0 điểm):**
  - Quyết định phân chia phạm vi ảnh hưởng châu Âu – châu Á tại Hội nghị I-an-ta (2/1945) cùng Hội nghị Pốt-xđam (7/1945) tạo nên khuôn khổ trật tự mới. (**0,5đ**)
  - Sự thành lập Liên hợp quốc (10/1945) đóng vai trò cơ chế đa phương toàn cầu. (**0,5đ**)
- **Đặc trưng cốt lõi (1,0 điểm):**
  - Thế giới phân chia thành hai phe đối lập (TBCN và XHCN) do hai siêu cường Mỹ và Liên Xô đứng đầu. (**0,5đ**)
  - Tình trạng Chiến tranh lạnh chi phối toàn bộ quan hệ quốc tế qua chạy đua vũ trang và chiến tranh ủy nhiệm. (**0,5đ**)
- **Nguyên nhân sụp đổ (1,0 điểm):**
  - Cuộc chạy đua vũ trang kéo dài làm suy giảm thế mạnh kinh tế của cả Mỹ và Liên Xô; sự vươn lên của Tây Âu, Nhật Bản, Trung Quốc. (**0,5đ**)
  - Thắng lợi của phong trào giải phóng dân tộc làm xói mòn trật tự và quyết định nhất là sự khủng hoảng, tan rã của Liên Xô (1991). (**0,5đ**)

### Câu 11 [CAP_TRUONG] (Dạng Phân tích – Hệ thống hóa, 3,0 điểm)

**Đề bài:** Trình bày các bước ngoặt lớn trong tiến trình phát triển của ASEAN từ năm 1967 đến năm 2025 và nêu nội dung cơ bản của ba trụ cột Cộng đồng ASEAN.

**Đáp án chuẩn barem:**

- **Các bước ngoặt lịch sử (1,5 điểm):**
  - 08/08/1967: Ký Tuyên bố Băng Cốc thành lập ASEAN (5 nước sáng lập). (**0,25đ**)
  - 1976: Ký Hiệp ước Ba-li, xác lập quy chuẩn ứng xử hòa bình khu vực. (**0,25đ**)
  - 28/07/1995: Việt Nam gia nhập ASEAN, xóa bỏ đối đầu Đông Dương – ASEAN, tiến tới ASEAN 10 (1999). (**0,5đ**)
  - 31/12/2015 & 26/10/2025: Thành lập Cộng đồng ASEAN dựa trên Hiến chương ASEAN và kết nạp Timor-Leste làm thành viên thứ 11. (**0,5đ**)
- **Ba trụ cột Cộng đồng ASEAN (1,5 điểm):**
  - Cộng đồng Chính trị – An ninh (APSC): Duy trì môi trường hòa bình, ổn định, giải quyết tranh chấp bằng biện pháp hòa bình (không phải liên minh quân sự). (**0,5đ**)
  - Cộng đồng Kinh tế (AEC): Xây dựng thị trường và cơ sở sản xuất thống nhất, tự do lưu chuyển hàng hóa, vốn, lao động. (**0,5đ**)
  - Cộng đồng Văn hóa – Xã hội (ASCC): Lấy con người làm trung tâm, nâng cao chất lượng sống, bảo vệ môi trường và bản sắc ASEAN. (**0,5đ**)

### Câu 12 [CAP_CUM] (Dạng Phân tích – Hệ thống hóa, 3,0 điểm)

**Đề bài:** Phân tích vai trò mang tính quyết định của Lãnh tụ Nguyễn Ái Quốc – Hồ Chí Minh đối với thắng lợi của Cách mạng tháng Tám năm 1945.

**Đáp án chuẩn barem:**

- **Chuẩn bị đường lối và thành lập Đảng (1,0 điểm):**
  - Tìm ra con đường cách mạng vô sản (7/1920), thành lập Hội Việt Nam Cách mạng Thanh niên (1925). (**0,5đ**)
  - Chủ trì thành lập Đảng Cộng sản Việt Nam (1930) và soạn thảo Cương lĩnh chính trị đầu tiên, chấm dứt khủng hoảng đường lối. (**0,5đ**)
- **Chuyển hướng chiến lược và chuẩn bị lực lượng (1,0 điểm):**
  - Về nước trực tiếp lãnh đạo (1941), chủ trì Hội nghị Trung ương 8 (5/1941) đặt nhiệm vụ giải phóng dân tộc lên hàng đầu. (**0,5đ**)
  - Thành lập Mặt trận Việt Minh, xây dựng căn cứ địa Việt Bắc và lực lượng vũ trang (Việt Nam Tuyên truyền Giải phóng quân). (**0,5đ**)
- **Chớp thời cơ và khai sinh Nhà nước mới (1,0 điểm):**
  - Nhận định chính xác thời cơ chín muồi khi Nhật đầu hàng Đồng minh (8/1945), kiên quyết phát động Tổng khởi nghĩa. (**0,5đ**)
  - Soạn thảo và đọc bản Tuyên ngôn Độc lập (2/9/1945), nâng tầm quyền con người lên quyền dân tộc và khai sinh nước Việt Nam Dân chủ Cộng hòa. (**0,5đ**)

### Câu 13 [CAP_CUM] (Dạng Khai thác tư liệu, 3,0 điểm)

> **Đoạn trích tư liệu:** "Chúng ta muốn hòa bình, chúng ta phải nhân nhượng. Nhưng chúng ta càng nhân nhượng, thực dân Pháp càng lấn tới, vì chúng quyết tâm cướp nước ta lần nữa! Không! Chúng ta thà hi sinh tất cả chứ nhất định không chịu mất nước, nhất định không chịu làm nô lệ." (Hồ Chí Minh, Lời kêu gọi toàn quốc kháng chiến, 19/12/1946).

**Đề bài:** Hãy giải mã bối cảnh ra đời của tư liệu trên và phân tích nghệ thuật chỉ đạo chiến tranh của Đảng trong giai đoạn 1945–1950.

**Đáp án chuẩn barem:**

- **Giải mã bối cảnh tư liệu (1,25 điểm):**
  - Sau 2/9/1945, Việt Nam đối mặt tình thế "ngàn cân treo sợi tóc", thực dân Pháp bội ước sau Hiệp định Sơ bộ (6/3/1946) và Tạm ước (14/9/1946). (**0,5đ**)
  - Ngày 18/12/1946, Pháp gửi tối hậu thư đòi tước vũ khí lực lượng tự vệ Hà Nội. (**0,25đ**)
  - Tư liệu khẳng định thiện chí hòa bình của Việt Nam nhưng kiên quyết phát động toàn quốc kháng chiến khi quyền độc lập bị xâm phạm. (**0,5đ**)
- **Nghệ thuật chỉ đạo chiến tranh giai đoạn 1945–1950 (1,75 điểm):**
  - Thực hiện đường lối toàn dân, toàn diện, trường kỳ, tự lực cánh sinh, vừa kháng chiến vừa kiến quốc. (**0,5đ**)
  - Giữ chân địch ở đô thị Bắc vĩ tuyến 16 để bảo vệ cơ quan đầu não và chuyển đất nước vào thời chiến. (**0,5đ**)
  - Chiến dịch Việt Bắc (1947): Phản công lớn đầu tiên làm phá sản hoàn toàn kế hoạch "đánh nhanh, thắng nhanh". (**0,375đ**)
  - Chiến dịch Biên giới (1950): Khai thông biên giới Việt – Trung và giành thế chủ động trên chiến trường chính Bắc Bộ. (**0,375đ**)

### Câu 14 [CAP_CUM] (Dạng So sánh đa chiều, 3,0 điểm)

**Đề bài:** So sánh Chiến dịch Điện Biên Phủ (1954) và Chiến dịch Hồ Chí Minh (1975) về đối tượng tác chiến, phương châm tác chiến, lực lượng hợp đồng binh chủng và ý nghĩa lịch sử. Lý giải vì sao có sự thay đổi về phương châm tác chiến.

**Đáp án chuẩn barem:**

- **Điểm giống nhau (0,5 điểm):**
  - Đều là trận quyết chiến chiến lược đập tan cơ quan đầu não quân sự của đối phương để kết thúc chiến tranh. (**0,5đ**)
- **Bảng so sánh ngang (1,5 điểm):**
  - Đối tượng: Tập đoàn cứ điểm của Thực dân Pháp (1954) vs Tập đoàn phòng ngự của Chính quyền Sài Gòn (1975). (**0,375đ**)
  - Phương châm: Chuyển sang "Đánh chắc, tiến chắc" (1954) vs "Thần tốc, táo bạo, bất ngờ, chắc thắng" (1975). (**0,375đ**)
  - Hợp đồng binh chủng: Bộ binh và pháo binh là chủ yếu (1954) vs Binh chủng hợp thành quy mô lớn gồm tăng thiết giáp, pháo, không quân (1975). (**0,375đ**)
  - Ý nghĩa: Chấm dứt ách thống trị của chủ nghĩa thực dân cũ (1954) vs Đánh bại chủ nghĩa thực dân mới, thống nhất đất nước (1975). (**0,375đ**)
- **Lý giải sự thay đổi phương châm (1,0 điểm):**
  - Năm 1954 quân ta mới trưởng thành từ du kích lên chính quy, hỏa lực hạn chế nên phải đánh chắc từng bước để bảo đảm thắng lợi. (**0,5đ**)
  - Năm 1975 quân đội ta có sức mạnh binh chủng hợp thành vượt trội, hậu phương miền Bắc chi viện mạnh mẽ, trong khi quân Sài Gòn suy sụp sau khi Mỹ rút quân nên phải đánh thần tốc để chớp thời cơ. (**0,5đ**)

### Câu 15 [CAP_TINH] (Dạng Khai thác tư liệu, 3,0 điểm)

> **Đoạn trích tư liệu:** "Đối với các dân tộc bị áp bức ở châu Á, châu Phi và châu Mỹ Latinh, cuộc kháng chiến chính nghĩa thắng lợi của nhân dân Việt Nam đã thức tỉnh, cổ vũ hàng trăm triệu người đứng lên dũng cảm đấu tranh chống chủ nghĩa thực dân cũ và mới... làm phá sản một bước quan trọng chiến lược toàn cầu phản cách mạng của chúng." (Ban Chỉ đạo tổng kết chiến tranh trực thuộc Bộ Chính trị).

**Đề bài:** Hãy phân tích tầm vóc quốc tế của hai cuộc kháng chiến (1945–1975) và làm rõ mối quan hệ biện chứng giữa Hậu phương lớn miền Bắc và Tiền tuyến lớn miền Nam.

**Đáp án chuẩn barem:**

- **Phân tích tầm vóc quốc tế (1,5 điểm):**
  - Kháng chiến chống Pháp góp phần làm tan rã hệ thống thuộc địa của chủ nghĩa thực dân cũ. (**0,5đ**)
  - Kháng chiến chống Mỹ làm phá sản chiến lược toàn cầu phản cách mạng của Mỹ và góp phần làm sụp đổ chủ nghĩa thực dân mới. (**0,5đ**)
  - Cổ vũ mạnh mẽ phong trào giải phóng dân tộc tại Á, Phi, Mỹ Latinh và phong trào Không liên kết, trở thành chiến công vĩ đại của thế kỷ XX. (**0,5đ**)
- **Mối quan hệ Hậu phương lớn – Tiền tuyến lớn (1,5 điểm):**
  - Miền Bắc (Hậu phương lớn): Giữ vai trò quyết định nhất, xây dựng CNXH, bảo vệ miền Bắc trước chiến tranh phá hoại và chi viện sức người, sức của qua đường Trường Sơn. (**0,75đ**)
  - Miền Nam (Tiền tuyến lớn): Giữ vai trò quyết định trực tiếp, trực tiếp đánh bại bốn chiến lược chiến tranh của Mỹ và bảo vệ hậu phương miền Bắc. (**0,75đ**)

### Câu 16 [CAP_TINH] (Dạng So sánh đa chiều, 3,0 điểm)

**Đề bài:** So sánh đường lối Đổi mới ở Việt Nam (từ 1986) với công cuộc Cải cách mở cửa ở Trung Quốc (từ 1978). Phân tích ý nghĩa của hai công cuộc này đối với nhận thức về con đường đi lên chủ nghĩa xã hội.

**Đáp án chuẩn barem:**

- **Điểm giống nhau (0,75 điểm):**
  - Đều xuất phát từ khủng hoảng của cơ chế tập trung bao cấp; kiên định con đường XHCN và sự lãnh đạo của Đảng Cộng sản; lấy phát triển kinh tế làm trọng tâm và mở cửa hội nhập quốc tế. (**0,75đ**)
- **Điểm khác nhau qua bảng so sánh ngang (1,25 điểm):**
  - Thời điểm mở đầu: Trung Quốc (12/1978, Hội nghị TW 3 khóa XI) sớm hơn Việt Nam (12/1986, Đại hội VI). (**0,375đ**)
  - Mô hình kinh tế: Kinh tế thị trường XHCN mang đặc sắc Trung Quốc vs Kinh tế thị trường định hướng XHCN ở Việt Nam. (**0,375đ**)
  - Trình tự & Bối cảnh: Trung Quốc ưu tiên lập đặc khu kinh tế với thị trường nội địa lớn; Việt Nam tiến hành đổi mới toàn diện đồng bộ, từng bước đổi mới chính trị giữa bối cảnh khắc phục hậu quả chiến tranh và cấm vận. (**0,5đ**)
- **Ý nghĩa nhận thức về CNXH (1,0 điểm):**
  - Chứng minh tính đúng đắn của việc vận dụng sáng tạo chủ nghĩa Mác – Lê-nin vào đặc thù thực tiễn từng dân tộc. (**0,5đ**)
  - Làm phong phú kho tàng lý luận về chủ nghĩa xã hội hiện đại khi kết hợp thành công cơ chế thị trường với định hướng công bằng xã hội. (**0,5đ**)

### Câu 17 [CAP_TINH] (Dạng Liên hệ thực tiễn, 3,0 điểm)

**Đề bài:** Phân tích vị trí địa – chiến lược của Biển Đông đối với Việt Nam. Hãy nêu bài học lịch sử về giải quyết tranh chấp quốc tế bằng biện pháp hòa bình và liên hệ trách nhiệm của thế hệ trẻ trong giai đoạn 2024–2026.

**Đáp án chuẩn barem:**

- **Vị trí địa – chiến lược của Biển Đông (1,0 điểm):**
  - Kinh tế: Nằm trên tuyến hàng hải quốc tế huyết mạch nối Ấn Độ Dương và Thái Bình Dương, sở hữu tài nguyên hải sản, dầu khí, băng cháy dồi dào. (**0,5đ**)
  - Quốc phòng – An ninh: Tạo tuyến phòng thủ hướng biển sống còn, bảo vệ không gian sinh tồn của quốc gia. (**0,5đ**)
- **Bài học giải quyết tranh chấp bằng biện pháp hòa bình (1,0 điểm):**
  - Kiên trì nguyên tắc giải quyết bất đồng bằng biện pháp hòa bình, không sử dụng hoặc đe dọa sử dụng vũ lực. (**0,5đ**)
  - Thượng tôn luật pháp quốc tế (UNCLOS 1982), thực hiện đầy đủ Tuyên bố DOC và thúc đẩy Bộ Quy tắc ứng xử COC hiệu lực, hiệu quả. (**0,5đ**)
- **Liên hệ trách nhiệm thế hệ trẻ 2024–2026 (1,0 điểm):**
  - Trang bị tri thức lịch sử và căn cứ pháp lý chuẩn xác về chủ quyền Hoàng Sa, Trường Sa để đấu tranh phản bác thông tin sai lệch trên không gian mạng. (**0,5đ**)
  - Tích cực học tập công nghệ, tham gia bảo tồn di sản văn hóa biển đảo và đóng góp vào phát triển kinh tế biển bền vững. (**0,5đ**)

### Câu 18 [CAP_TINH] (Dạng Phân tích & Liên hệ thực tiễn, 3,0 điểm)

**Đề bài:** Phân tích bản chất đường lối đối ngoại độc lập, tự chủ, đa phương hóa, đa dạng hóa của Việt Nam từ năm 1986 đến năm 2026. Đánh giá những cơ hội và thách thức đặt ra đối với Việt Nam trong cục diện thế giới đa cực hiện nay.

**Đáp án chuẩn barem:**

- **Bản chất đường lối đối ngoại thời kỳ Đổi mới (1,25 điểm):**
  - Triển khai đồng bộ ba trụ cột: đối ngoại Đảng, ngoại giao Nhà nước và đối ngoại nhân dân. (**0,25đ**)
  - Kiên định nguyên tắc độc lập, tự chủ, kết hợp nhuần nhuyễn nội lực với ngoại lực theo triết lý "Dĩ bất biến, ứng vạn biến". (**0,5đ**)
  - Phương châm "đa phương hóa, đa dạng hóa", không lệ thuộc vào một thị trường hay đối tác duy nhất, góp phần đưa Việt Nam thiết lập quan hệ ngoại giao với 195 quốc gia và 16 Đối tác Chiến lược Toàn diện đến năm 2026. (**0,5đ**)
- **Cơ hội trong xu thế đa cực (0,875 điểm):**
  - Mở rộng không gian phát triển, thu hút vốn FDI, chuyển giao công nghệ cao (AI, bán dẫn) và tham gia các hiệp định thương mại tự do thế hệ mới (CPTPP, EVFTA). (**0,5đ**)
  - Tăng cường quyền tự chủ chiến lược và nâng cao vị thế quốc tế tại Liên hợp quốc, ASEAN. (**0,375đ**)
- **Thách thức trong xu thế đa cực (0,875 điểm):**
  - Nguy cơ bị lôi kéo, chịu sức ép cạnh tranh chiến lược giữa các cường quốc. (**0,5đ**)
  - Áp lực cạnh tranh kinh tế, nguy cơ xói mòn bản sắc văn hóa và thách thức an ninh phi truyền thống (an ninh mạng, biến đổi khí hậu). (**0,375đ**)
