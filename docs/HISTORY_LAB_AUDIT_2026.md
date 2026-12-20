# Báo cáo Kiểm định, Nâng cấp Dữ liệu & Lộ trình 17 Ngày Ôn thi HSG Lịch sử (History Lab — 2026)

Tài liệu này ghi nhận kết quả kiểm định và **đợt nâng cấp toàn diện nội dung + từ khóa lõi chuẩn CT GDPT 2018 (SGK *Lịch sử 10, 11, 12 Kết nối tri thức với cuộc sống*)**, đồng thời cung cấp lộ trình 17 ngày nước rút (**20/12/2026 → 05/01/2027**, ngày thi **06/01/2027**).

---

## 1. Thống kê Kho Dữ liệu Sau Nâng cấp (`src/data/*`)

| Tệp dữ liệu | Số lượng thực tế | Phân bố chi tiết | Kiểm định tự động (`npm run verify-data`) |
| --- | ---: | --- | --- |
| `microLessons.json` | **19 bài** | Lớp 11: 6 (`11.1–11.6`) · Lớp 12: 9 (`12.1–12.9`) · Lớp 10 & NC: 4 (`10.1–10.3`, `NC`) | **Đạt 100%** (19/19 bài đã siết lại toàn bộ từ khóa Barem 0,25đ, bổ sung chiều sâu Cấp Cụm/Tỉnh & cập nhật đúng `wordCount`) |
| `glossary.json` | **36 thuật ngữ** | Lớp 10: 9 · Lớp 11: 17 (+3) · Lớp 12: 10 (+3) | **Đạt 100%** (+6 thuật ngữ Cấp Cụm/Tỉnh: Trực trị/Gián trị, Hướng nội/Hướng ngoại, Lộc điền–Quân điền, Điều địch để đánh địch, Việt Nam hóa chiến tranh, Quốc phòng 4 Không) |
| `timeline.json` | **55 mốc** | Lớp 10: 9 · Lớp 11: 17 (+5) · Lớp 12: 29 (+3) · VN: 38 · TG: 17 | **Đạt 100%** (+8 mốc thiếu quan trọng: 981 Lê Hoàn, 1406–1407 Nhà Hồ, 1/9/1858 Đà Nẵng, 1945 Inđô–Lào, 1950–1970 ASEAN-5, Đông–Xuân 1953–1954, 1979 Phnôm Pênh & phía Bắc, 14/3/1988 Gạc Ma; đã sắp lại thứ tự thời gian chuẩn) |
| `comparisons.json` | **11 ma trận** | Lớp 11: 4 (+1) · Lớp 12: 5 (+2) · Lớp 10: 1 · Liên khối `MIX`: 1 | **Đạt 100%** (+3 cặp kinh điển Cấp Cụm/Tỉnh: Giơ-ne-vơ 1954 vs Pa-ri 1973; Chiến tranh cục bộ vs Việt Nam hóa; Cải cách Xiêm vs Bảo thủ triều Nguyễn) |
| `examBank.json` | **20 đề tự luận** | Cấp Trường: 4 · Cấp Cụm: 8 (+1) · Cấp Tỉnh/TP: 8 (+1) · Tổng điểm mỗi đề: `3,00đ` | **Đạt 100%** (+`exam-19` riêng cho Bài `10.2` 54 dân tộc & `exam-20` so sánh Giơ-ne-vơ vs Pa-ri; kiểm tự động tổng `3,00đ`/đề & đối xứng 2 chiều) |
| `lessonRelations.json` | **19 khóa ánh xạ** | **0** liên kết hỏng · **0** lệch đối xứng · **0** mục mồ côi · **0** trùng ID | **Đạt 100%** (đã vá lệch `lesson-10-2` trỏ thẳng về `exam-19`) |
| `strategy.json` | **4 phần chiến thuật** | Đồng bộ `11 cặp so sánh` & gọt sạch câu chữ công thức | Hợp lệ 100% |

---

## 2. Nhật ký Đối chiếu SGK *Kết nối tri thức* (GDPT 2018) & Các Điểm Đã Vá Triệt để

| STT | Phạm vi tệp / ID | Phát hiện ban đầu | Trạng thái xử lý & Chuẩn hóa |
| :-: | --- | --- | --- |
| 1 | `lesson-11-1`, `tl-12`, `comp-1` | CMTS Anh ghi `1640–1689` (SGK cũ) | **Đã vá chuẩn SGK 11 KNTT Bài 1:** **`1642–1688`** (kèm ghi rõ khởi nguồn Nghị viện 1640, "Cách mạng vinh quang" 1688, Đạo luật Quyền lợi 1689). |
| 2 | `lesson-12-5`, `exam-15` | Ghi *"4 chiến lược chiến tranh của Mỹ"* — tự mâu thuẫn với bẫy GDPT 2018 | **Đã vá triệt để:** Sửa thành *ách thống trị Mỹ – Diệm (1954–1960) và 3 chiến lược chiến tranh (Chiến tranh đặc biệt, Chiến tranh cục bộ, Việt Nam hóa chiến tranh)*. |
| 3 | `exam-2` | Đề hỏi *"2 di sản"* nhưng barem chấm 2 vật thể + 2 phi vật thể (= 4) | **Đã vá đồng bộ:** Cập nhật lệnh hỏi rõ *"2 di sản vật thể và 2 di sản phi vật thể"* khớp 100% barem `0,5đ + 0,5đ`. |
| 4 | `exam-7` | `questionTask` lặp lại tiền tố trích dẫn của `fullPrompt` | **Đã vá đồng bộ** với `exam-2`, `exam-13`, `exam-15`. |
| 5 | `lesson-11-3` (Đông Nam Á) | Chỉ có 1 mốc, thiếu trực trị/gián trị và kinh tế hướng nội/hướng ngoại | **Đã nâng cấp:** Bổ sung mô hình trực trị/gián trị, mốc độc lập 1945 (In-đô-nê-xi-a 17/8, VN 2/9, Lào 12/10), chiến lược hướng nội → hướng ngoại (ASEAN-5), +2 mốc (`tl-51`, `tl-52`), +1 ma trận (`comp-11`), +2 thuật ngữ (`term-31`, `term-32`). |
| 6 | `lesson-11-4` (Chiến tranh X–XVIII) | Thiếu Ngô Quyền 938, Lê Hoàn 981, mạch Bắc thuộc, nhà Hồ 1407, nhà Nguyễn 1858 | **Đã nâng cấp:** Bổ sung đầy đủ chuẩn SGK 11 KNTT Bài 7 & 8, tách rạch ròi vai trò Phong trào Tây Sơn và thêm 3 mốc (`tl-48`, `tl-49`, `tl-50`). |
| 7 | `lesson-11-5` (3 cuộc cải cách) | Thiếu mốc 1396/1397/1401, Lục bộ–Lục khoa–Lục tự, 12→13 đạo, Lộc điền–Quân điền, Nội các 1829, Cơ mật viện 1834 | **Đã nâng cấp đầy đủ** theo SGK 11 KNTT Bài 9–11 + thêm thuật ngữ `term-33` (*Lộc điền – Quân điền*). |
| 8 | `lesson-12-4` & `12.5` (Chống Pháp & Mỹ) | Thiếu Rơ-ve, Đờ Lát, Đông–Xuân 1953–1954 ("điều địch để đánh địch"), Tây Nguyên–Huế–Đà Nẵng; thiếu so sánh Giơ-ne-vơ vs Pa-ri | **Đã nâng cấp đầy đủ** + thêm mốc `tl-53`, 2 ma trận kinh điển (`comp-9`, `comp-10`), 2 thuật ngữ (`term-34`, `term-35`) và `exam-20`. |
| 9 | `lesson-12-6` (BVTQ sau 4/1975) | Gộp chung cả 3 mặt trận vào 1 mốc duy nhất, thiếu 4 bài học SGK 12 Bài 9 | **Đã tách rõ** thêm `tl-54` (1979 Phnôm Pênh & phía Bắc) và `tl-55` (14/3/1988 Gạc Ma) + bổ sung 4 bài học lịch sử. |
| 10 | `lesson-10-2` & `lessonRelations` | Thiếu câu tự luận riêng, lệch đối xứng 1 chiều với `exam-1` | **Đã vá:** Thêm `exam-19` (Cấp Cụm — 54 dân tộc & Đại đoàn kết) và khóa đối xứng 2 chiều trong `verifyData.mjs`. |
| 11 | Chính tả phiên âm & từ khóa chung chung | `Đông Ti-mo` vs `Timor-Leste`, `Manta` vs `Man-ta`, một số từ khóa còn rộng, `wordCount` lệch bản cũ | **Đã chuẩn hóa đồng nhất** (`Timor-Leste`, `Man-ta`), thay toàn bộ từ khóa chung chung trên 19 bài bằng từ khóa Barem sắc nét, và tính lại `wordCount` thực tế. |
| 12 | Dữ kiện thời sự 2025–2026 (`lesson-12-2`, `12.8`, `12.7`) | Cần xác minh tính thời sự | **Đã đối chiếu nguồn chính thức (cuối 2026):** Timor-Leste trở thành thành viên thứ 11 ASEAN ngày **26/10/2025** (Hội nghị Cấp cao 47 tại Kuala Lumpur); Việt Nam đạt mạng lưới **16 Đối tác Chiến lược Toàn diện** (cập nhật EU 01/2026, Đan Mạch 10/2026). Trong bài đã ghi kèm nhắc viết theo mốc thời điểm để an toàn trước mọi barem. |

---

## 3. Lộ trình 17 Ngày Nước rút HSG Lịch sử (20/12/2026 → 05/01/2027)

- **Quỹ giờ:** **45–60 phút/ngày** (`25–30p` học/lập dàn ý + `15–20p` Active Recall SRS & vá lỗi).
- **Độ phủ 100% kho dữ liệu:** **19 bài học · 36 thuật ngữ · 55 mốc niên biểu · 11 ma trận · 20 đề tự luận**.

### Chặng 1 (Ngày 1–4): Khóa chặt Lớp 11 — Trọng tâm HSG (6 bài · 4 ma trận · 5 đề)

| Ngày | Học mới (`Học theo bài`) | Luyện đề & Barem (`Luyện đề`) | Phản xạ 15p (`Ôn nhanh` & `Sổ tay lỗi`) |
| --- | --- | --- | --- |
| **Ngày 1 (20/12)** | **Bài 11.1** (CMTS & CNTB — chuẩn `1642–1688`) + **Bài 11.2** (CNXH từ 1917) | Dàn ý nhanh **Đề #4** (CMTS Pháp) | Flashcard `term-10..14` + Ma trận **Cặp #1** (Anh vs Pháp) |
| **Ngày 2 (21/12)** | **Bài 11.3** (Đông Nam Á: trực/gián trị, hướng nội→ngoại) + **Bài 11.4** (Chiến tranh X–XVIII) | Dàn ý **Đề #6** (Xiêm) + **Đề #5** (Mông–Nguyên vs Lam Sơn) | Cloze mốc L11 + Ma trận **Cặp #2** & **Cặp #11** (Xiêm vs Triều Nguyễn) |
| **Ngày 3 (22/12)** | **Bài 11.5** (3 cuộc cải cách đủ 12→13 đạo, Lộc–Quân điền) + **Bài 11.6** (Biển Đông) | Dàn ý **Đề #8** (Hoàng Sa–Trường Sa) + **Đề #9** (Lê Thánh Tông vs Minh Mạng) | Flashcard `term-15..23`, `term-31..33` + Ma trận **Cặp #3** |
| **Ngày 4 (23/12)** | Tổng ôn nhanh **Tờ phao 60s** toàn bộ 6 bài Lớp 11 (`11.1–11.6`) | Viết tay bấm giờ `30p` chọn 1 đề L11 (**Đề #5** hoặc **Đề #8**), tự soi Barem | Sắp xếp Trục thời gian (L11) + Dọn sạch lỗi L11 trong **Sổ tay lỗi** |

### Chặng 2 (Ngày 5–10): Phủ trọn Lớp 12 — Xương sống điểm số (9 bài · 6 ma trận · 11 đề)

| Ngày | Học mới (`Học theo bài`) | Luyện đề & Barem (`Luyện đề`) | Phản xạ 15p (`Ôn nhanh` & `Sổ tay lỗi`) |
| --- | --- | --- | --- |
| **Ngày 5 (24/12)** | **Bài 12.1** (LHQ & Trật tự thế giới) + **Bài 12.2** (ASEAN 10→11 & 3 trụ cột) | Dàn ý **Đề #10** (I-an-ta) + **Đề #11** (ASEAN) | Flashcard `term-24..27` + Ma trận **Cặp #4** (I-an-ta vs Đa cực) |
| **Ngày 6 (25/12)** | **Bài 12.3** (CMT8 1945) + **Bài 12.9** (Hồ Chí Minh) | Dàn ý **Đề #12** (Vai trò Hồ Chí Minh với CMT8) | Cloze mốc 1911–1945 + Xếp Trục đồng đại VN ↔ Thế giới |
| **Ngày 7 (26/12)** | **Bài 12.4** (Chống Pháp: Rơ-ve, Đông–Xuân 53–54, ĐBP) | Dàn ý **Đề #13** (Tư liệu 19/12/1946) + **Đề #20** (Giơ-ne-vơ vs Pa-ri) | Ma trận **Cặp #5** & **Cặp #9** + Flashcard `term-34` |
| **Ngày 8 (27/12)** | **Bài 12.5** (Chống Mỹ: 3 chiến lược + Xuân 1975) | Dàn ý **Đề #14** (ĐBP vs HCM) + **Đề #15** (Hậu phương–Tiền tuyến) | Ma trận **Cặp #6** & **Cặp #10** + Flashcard `term-28`, `term-29`, `term-35` |
| **Ngày 9 (28/12)** | **Bài 12.6** (BVTQ sau 4/1975 & 4 bài học) + **Bài 12.7** (Đổi mới 1986, Khoán 10, NQ 57) | Dàn ý **Đề #7** (CNXH sau 1991) + **Đề #16** (Đổi mới VN vs Cải cách TQ) | Ma trận **Cặp #7** + Cloze mốc 1954–1995 |
| **Ngày 10 (29/12)** | **Bài 12.8** (Đối ngoại, 4 Không, 16 Đối tác CLTD) + Rà Tờ phao `12.1–12.9` | Dàn ý **Đề #17** (Biển Đông) + **Đề #18** (Đối ngoại & Đa cực) | Flashcard `term-30`, `term-36` + Ôn thẻ SRS đến hạn |

### Chặng 3 (Ngày 11–12): Chốt Lớp 10 & Chuyên đề Nâng cao (4 bài · 1 ma trận · 4 đề)

| Ngày | Học mới (`Học theo bài`) | Luyện đề & Barem (`Luyện đề`) | Phản xạ 15p (`Ôn nhanh` & `Sổ tay lỗi`) |
| --- | --- | --- | --- |
| **Ngày 11 (30/12)** | **Bài 10.1** (Văn minh Đại Việt) + **Bài 10.2** (Cộng đồng 54 dân tộc) | Dàn ý **Đề #1** (Đại Việt) + **Đề #2** (Sử học–Du lịch) + **Đề #19** (54 dân tộc) | Flashcard `term-1..8` + Ma trận **Cặp #8** |
| **Ngày 12 (31/12)** | **Bài 10.3** (4 cuộc CMCN) + **Bài NC** (Nhà nước, Pháp luật, Danh nhân) | Dàn ý **Đề #3** (CMCN 4.0 & NQ 57) + rà lại **Đề #9** | Flashcard `term-9` + Cloze tổng hợp toàn bộ 36 thuật ngữ & 55 mốc |

### Chặng 4 (Ngày 13–15): Thi thử Bấm giờ & Vá Điểm mù (Sổ tay lỗi)

| Ngày | Trọng tâm luyện tập (50–60 phút) | Mục tiêu đầu ra |
| --- | --- | --- |
| **Ngày 13 (01/01)** | **Phiên viết tay bấm giờ #1 (45p — 2 câu):** 1 câu **Tư liệu** (**Đề #13** hoặc **#15**) + 1 câu **So sánh** (**Đề #20** Giơ-ne-vơ vs Pa-ri hoặc **Đề #14**). Tự chấm Barem & soát checklist chống dính chữ. | Thuộc lòng khung 4 bước So sánh + 3 bước Tư liệu; kẻ bảng bằng bút mực < 3 phút. |
| **Ngày 14 (02/01)** | **Phiên viết tay bấm giờ #2 (45p — 2 câu phân hóa):** 1 câu **Biển Đông / 54 dân tộc** (**Đề #8**, **#17**, hoặc **#19**) + 1 câu **Đổi mới / Đối ngoại** (**Đề #16** hoặc **#18**). | Lắp mượt 3 ý Liên hệ + Khối 3 tầng không quá 12 dòng/đoạn. |
| **Ngày 15 (03/01)** | **Ngày Sổ tay lỗi & Trục đồng đại:** Luyện lại 100% mục trong **Sổ tay lỗi hay nhầm**; chạy 3 vòng **Sắp xếp Trục thời gian** VN ↔ Thế giới. | Đưa số lỗi tồn đọng về `0`, quét nháp đạt ≥ 85% từ khóa lõi. |

### Chặng 5 (Ngày 16–17): Siết Tờ phao A4 & Điểm rơi Phong độ

| Ngày | Hoạt động (30–45 phút) | Lưu ý thực chiến |
| --- | --- | --- |
| **Ngày 16 (04/01)** | **Rà tốc độ 11 Ma trận So sánh** (chế độ *Che toàn bộ* + *Kiểm nhanh 1 dòng ngẫu nhiên*) + bấm **In Gói A4** (Tờ phao + 11 Ma trận + Sổ tay lỗi & Mốc năm). | Không nhồi kiến thức ngoài SGK; khóa chặt 11 cặp so sánh và các mốc hay nhầm (`1642–1688`, `1466→1471`, `1947 vs 1950`, `1954 vs 1973`, `1978 vs 1986`). |
| **Ngày 17 (05/01)** | **Ôn nhẹ 30 phút buổi chiều/đầu tối:** Lướt nhanh bản in A4 Tờ phao & Sổ tay lỗi; lật nhẹ các thẻ `Mơ hồ`. **Dừng học trước 21h30.** | Chuẩn bị 3–4 bút bi mực dầu/lai ngòi `0,5 mm` cùng màu mực, thước nhựa trong, đồng hồ cơ bản. Ngủ sớm cho sáng **06/01/2027**. |
