# Báo cáo Kiểm định Dữ liệu & Lộ trình 17 Ngày Ôn thi HSG Lịch sử (History Lab — 2026)

Tài liệu này tổng hợp kết quả kiểm định toàn bộ kho dữ liệu trong `src/data/*` (đối chiếu Chương trình GDPT 2018 — SGK *Lịch sử 10, 11, 12 Kết nối tri thức với cuộc sống*) và thiết kế lộ trình 17 ngày nước rút (**20/12/2026 → 05/01/2027**, ngày thi **06/01/2027**) dành cho học sinh khối Tự nhiên xuất phát nhanh môn Lịch sử.

---

## 1. Thống kê Thực tế Kho Dữ liệu (`src/data/*`)

| Tệp dữ liệu | Số lượng thực tế | Phân bố chi tiết | Kiểm định schema (`verifyData.mjs --strict-lessons`) |
| --- | ---: | --- | --- |
| `microLessons.json` | **19 bài** | Lớp 11: 6 (`11.1–11.6`) · Lớp 12: 9 (`12.1–12.9`) · Lớp 10 & NC: 4 (`10.1–10.3`, `NC`) | Đạt 100% (đủ `oneLineHook`, `memoryFormula`, 4 `visualFlow`, 4 `cheatSheet.corePoints` có `{{...}}`, `traps` 3 phần, `sampleParagraph` 3 tầng) |
| `glossary.json` | **30 thuật ngữ** | Lớp 10: 9 · Lớp 11: 14 · Lớp 12: 7 | Đạt 100% (đủ `plainMeaning`, `definition`, `examUsage`, `aliases`) |
| `timeline.json` | **47 mốc** | Lớp 10: 9 · Lớp 11: 12 · Lớp 12: 26 · VN: 32 · TG: 15 | Đạt 100% (đủ `memoryCue`, `causalChain.{context, action, impact}`) |
| `comparisons.json` | **8 ma trận** | Lớp 11: 3 · Lớp 12: 3 · Lớp 10: 1 · Liên khối (`MIX`): 1 | Đạt 100% (mỗi ma trận 4 tiêu chí + 3 nguyên nhân khác biệt + `quickTakeaway`) |
| `examBank.json` | **18 đề tự luận** | Cấp Trường: 4 · Cấp Cụm: 7 · Cấp Tỉnh/TP: 7 · Tổng điểm mỗi đề: `3,0 điểm` | Đạt 100% (tổng điểm thành phần khớp chính xác `3,00đ` ở cả 18/18 đề) |
| `lessonRelations.json` | **19 khóa ánh xạ** | 0 liên kết hỏng · 0 mục mồ côi · 0 trùng ID | Đạt 100% (lưu ý 1 lệch đối xứng nhẹ ở `lesson-10-2` nêu bên dưới) |
| `strategy.json` | **4 phần chiến thuật** | Lộ trình 3 chặng · Khối 3 tầng · 7 quy tắc UI/UX giấy thi · 4 khuôn mẫu dàn ý | Hợp lệ, không có lỗi JSON hay ký tự rác |

### Kiểm tra cấu trúc, định dạng & mã nguồn
- **Trùng ID / Liên kết hỏng / Mục mồ côi:** `0` lỗi trên toàn bộ 7 tệp JSON.
- **Ký tự rác Markdown/HTML (`**`, `##`, `&amp;`, `{{` hở ngoặc, ký tự lỗi UTF-8):** `0` lỗi.
- **Đã vá trực tiếp (lỗi định dạng rõ ràng, không đổi nội dung lịch sử):**
  1. `src/data/examBank.json` (`exam-7.questionTask`): Cắt bỏ tiền tố `"Đọc đoạn nhận định: \"...\" "` bị lặp lại từ `fullPrompt`, đồng bộ chuẩn với `exam-2`, `exam-13`, `exam-15` (tách rạch ròi `sourceExcerpt` và `questionTask`).
- **Tồn đọng cấu trúc nhẹ cần lưu ý:**
  1. **Lệch liên kết đối xứng (`lesson-10-2` ↔ `exam-1`):** `lessonRelations["lesson-10-2"].examIds` đang trỏ tới `exam-1` (nội dung về *Văn minh Đại Việt*), trong khi `exam-1.lessonIds` chỉ chứa `["lesson-10-1"]`. Thực tế `lesson-10-2` (*Cộng đồng 54 dân tộc*) hiện chưa có câu tự luận riêng trong bộ 18 đề.
  2. **Độ dày liên kết mốc niên biểu:** `lesson-11-3` (Đông Nam Á) và `lesson-12-6` (BVTQ sau 1975) hiện chỉ gắn `1` mốc niên biểu (`tl-18` và `tl-38`).
  3. **Trường `wordCount` trong `microLessons.json`:** Đang lưu độ dài bản thô trước khi nén (~1.030–1.147 từ), trong khi nội dung cấu trúc hiện tại gọn hơn (~450–550 từ/bài, đọc thực tế ~5–7 phút).
  4. **Câu chữ hơi công thức (nhẹ):** `lesson-12-9` (`outcome`: *"soi đường"*) và `strategy.json` (*"bài học quý báu"*, *"kỷ nguyên mới"*). Các khối cốt lõi khác trong `microLessons.json` đã ở dạng gạch đầu dòng ngắn gọn, dễ quét.

---

## 2. Bảng Đối chiếu Dữ kiện Lịch sử & Thuật ngữ Cần Xác minh lại SGK Kết nối tri thức 2018

Theo nguyên tắc **không tự ý sửa dữ kiện lịch sử khi chưa đối chiếu bản in SGK/hướng dẫn chấm mới nhất**, toàn bộ các điểm chênh mốc, thuật ngữ nhạy cảm hoặc số liệu thời sự 2024–2026 được liệt kê rõ dưới đây để học sinh tự đối chiếu trước kỳ thi:

| STT | Phạm vi tệp / ID | Nội dung đang có trong kho dữ liệu | Vấn đề cần đối chiếu với SGK *Kết nối tri thức* (GDPT 2018) / Văn bản chính thức | Khuyến nghị khi viết bài thi |
| :-: | --- | --- | --- | --- |
| 1 | `lesson-11-1`, `tl-12`, `comp-1` | **Cách mạng tư sản Anh (`1640–1689`)** | SGK *Lịch sử 11 Kết nối tri thức* (Bài 1) thường giới hạn mốc **`1642–1688`** (từ nội chiến 1642 đến Chính biến 1688; Đạo luật Quyền lợi ban hành 1689). Mốc `1640–1689` xuất phát từ chương trình cũ (Quốc hội dài hạn 1640). | Kiểm tra lại trang Bài 1 SGK Lịch sử 11 KNTT; nếu bài viết nêu `1642–1688`, có thể mở ngoặc thêm *(Đạo luật Quyền lợi 1689)* để an toàn tuyệt đối. |
| 2 | `lesson-12-5` (`oneLineHook`), `exam-15` (`baremSections[1]`) | Ghi **"4 chiến lược thực dân mới / bốn chiến lược chiến tranh của Mỹ"** | Chính `lesson-12-5` (`capTinh.deepAnalysis` & `traps[0]`) đã cảnh báo: **CT GDPT 2018 không dùng thuật ngữ "Chiến tranh đơn phương"** cho 1954–1960, tức chỉ có **3 chiến lược gọi tên** (*Chiến tranh đặc biệt 1961–1965*, *Chiến tranh cục bộ 1965–1968*, *Việt Nam hóa chiến tranh 1969–1973*) nối tiếp giai đoạn chống Mỹ – Diệm / Đồng khởi (1954–1960). Hai chỗ trong kho dữ liệu đang mâu thuẫn nội bộ. | Trong bài thi, tuyệt đối **không gọi "Chiến tranh đơn phương"**, viết rõ: *đánh bại ách thống trị Mỹ – Diệm và các chiến lược chiến tranh của Mỹ (Chiến tranh đặc biệt, Chiến tranh cục bộ, Việt Nam hóa chiến tranh)*. |
| 3 | `lesson-12-8`, `tl-47`, `comp-7`, `term-30`, `exam-18`, `strategy.json` | **"195 quốc gia thiết lập quan hệ ngoại giao" và "16 Đối tác Chiến lược Toàn diện" (đầu 2026)** | Đây là số liệu ngoại giao thời sự biến động theo từng quý/năm (SGK Lịch sử 12 bản in 2024 không cố định con số 2026). Nếu số lượng đối tác thay đổi tính đến tháng 12/2026–01/2027, ghi cứng con số cũ có thể bị lệch. | Đối chiếu danh sách chính thức trên Cổng thông tin Bộ Ngoại giao VN ngay trước kỳ thi; hoặc viết theo mốc kèm thời điểm (*"tính đến năm 2026, thiết lập quan hệ ngoại giao với hơn 190 quốc gia và mạng lưới Đối tác Chiến lược Toàn diện với hầu hết các nước lớn, ủy viên thường trực HĐBA LHQ"*). |
| 4 | `tl-47`, `lesson-12-7`, `lesson-10-3`, `exam-3` | **Đại hội XIV của Đảng (`01/2026`) & Nghị quyết 57-NQ/TW (`22/12/2024`, mục tiêu 30% GDP năm 2030, 50% GDP năm 2045)** | Nghị quyết 57-NQ/TW (22/12/2024) có thật và chính xác mốc ban hành; riêng các chỉ tiêu chi tiết và mốc văn kiện Đại hội XIV (`01/2026`) cần đối chiếu văn kiện chính thức và giới hạn kiến thức cập nhật của đề Sở/Cụm. | Nêu chính xác **Nghị quyết 57-NQ/TW (22/12/2024)**; chỉ đưa số liệu Đại hội XIV khi đã khớp với tài liệu ôn tập của đội tuyển trường/tỉnh. |
| 5 | `tl-46`, `lesson-12-2`, `term-27`, `exam-11` | **Timor-Leste gia nhập ASEAN ngày `26/10/2025` (ASEAN 11 thành viên)** | SGK Lịch sử 12 KNTT (in 2024) dừng ở ASEAN 10 thành viên (1999) và ghi nhận lộ trình kết nạp Timor-Leste. Việc cập nhật Timor-Leste là thành viên thứ 11 (26/10/2025) là điểm cộng lớn ở Cấp Tỉnh. | Luôn viết đủ cả hai mốc: *hoàn thiện ASEAN-10 (1999)* và *mở rộng thành ASEAN-11 khi kết nạp Timor-Leste (10/2025)* để khớp mọi bản barem. |
| 6 | `lesson-11-4`, `tl-15` | **Phong trào Tây Sơn (`1771–1792`)** và phân loại Chiến tranh BVTQ | Trong SGK Lịch sử 11 KNTT: **Bài 7** xếp *Rạch Gầm – Xoài Mút (1785)* và *Ngọc Hồi – Đống Đa (1789)* vào *Chiến tranh bảo vệ Tổ quốc*; **Bài 8** dạy tổng thể *Phong trào Tây Sơn* (1771–1789/1792; triều Tây Sơn tồn tại tới 1802) ở mục *Khởi nghĩa và chiến tranh giải phóng*. | Tách rạch ròi: khi đề hỏi *Chiến tranh BVTQ* chỉ nhấn hai cuộc kháng chiến chống Xiêm (1785) và chống Thanh (1789); khi đề hỏi *Phong trào Tây Sơn* nêu đủ cả hai nhiệm vụ thống nhất đất nước và chống ngoại xâm. |
| 7 | `timeline.json` (`tl-14` vs `tl-15`, `tl-36`/`tl-37` vs `tl-38`) | **Thứ tự chồng lấn của mốc nhiều năm:** `tl-14` (`1775–1783`) đứng trước `tl-15` (`1771–1792`); `tl-36` (`1977`) & `tl-37` (`1978`) đứng trước `tl-38` (`1975–1989`) | Hai mốc dài (`1771–1792`, `1975–1989`) chồng lên các mốc đơn lẻ nằm giữa giai đoạn. | Trong chế độ *Sắp xếp Trục thời gian*, hệ thống đã tự động lọc chỉ chọn các mốc có năm neo không chồng lấn để tránh gây nhiễu. |
| 8 | `lesson-11-5`, `tl-10` | **Lê Thánh Tông (`1460–1497`) chia `13 Đạo thừa tuyên`, ban hành Luật Hồng Đức (`1483`)** | Cần nhớ chi tiết bổ sung trong SGK 11 KNTT Bài 10: năm 1466 chia **12 đạo thừa tuyên**, đến năm 1471 mở rộng thêm Quảng Nam mới thành **13 đạo thừa tuyên**. | Ghi rõ *12 đạo (1466) → 13 đạo thừa tuyên (1471)* nếu thi Cấp Cụm / Cấp Tỉnh. |
| 9 | `lesson-12-4`, `tl-30` | **Hiệp định Giơ-ne-vơ ký ngày `21/07/1954`** | SGK 12 KNTT ghi `21/7/1954` (ký rạng sáng 21/7; một số tài liệu cũ ghi 20/7). Dữ liệu trong app đã thống nhất `21/07/1954`. | Dùng nhất quán `21/07/1954` theo SGK GDPT 2018. |
| 10 | `exam-2` (`questionTask` vs `baremSections[2]`) | Đề hỏi **"nêu ví dụ 2 di sản văn hóa Việt Nam được UNESCO ghi danh"**, nhưng Barem chia `0,5đ` cho **2 di sản vật thể** + `0,5đ` cho **2 di sản phi vật thể** (= 4 ví dụ) | Barem đang chấm rộng hơn câu lệnh hỏi. | Khi gặp câu hỏi dạng này trong phòng thi, luôn nêu **2 vật thể + 2 phi vật thể** để ăn chắc trọn `1,0đ`. |
| 11 | `lesson-11-3` vs `lesson-12-2` / `tl-46` | Chính tả địa danh phiên âm không đồng nhất: `Đông Ti-mo` (`11.3`) vs `Timor-Leste` (`12.2`, `tl-46`, `exam-11`); `Manta` (`12.1`, `tl-40`) vs chuẩn phiên âm `Man-ta` | Không làm sai bản chất lịch sử nhưng nên nhất quán trong bài viết tay. | Dùng nhất quán tên theo SGK KNTT (`Timor-Leste` hoặc `Đông Ti-mo`, `Man-ta`, `I-an-ta`, `Pốt-xđam`). |
| 12 | `exam-5`, `exam-6`, `exam-1` (`requiredKeywords`) | Cụm từ khóa kiểm tra hơi cứng so với văn phong barem (vd: `tư tưởng nhân đạo chiến lược` vs `tư tưởng nhân nghĩa`; `Bạch Đằng năm 938` vs `Bạch Đằng (938)`) | Đã được khắc phục ở tầng phần mềm nhờ **Barem Scanner v2.0 (`baremEngine.js`)** hỗ trợ đồng nghĩa chuẩn sử học và chuẩn hóa dấu thanh cũ/mới. | Học sinh tập trung đúng khái niệm bản chất, không cần học vẹt máy móc từng chữ nối. |

---

## 3. Lộ trình 17 Ngày Nước rút HSG Lịch sử (20/12/2026 → 05/01/2027)

- **Đối tượng:** Học sinh khối Tự nhiên, bắt đầu nhanh, cần hệ thống hóa bằng tư duy cấu trúc (Input → Process → Pivot → Output + Khối lập luận 3 tầng).
- **Quỹ giờ:** **45–60 phút/ngày** (chia 2 khối gọn: `25–30p` nạp/luyện bài mới + `15–20p` Active Recall SRS & vá lỗi).
- **Ngày thi:** **06/01/2027** (áp dụng cho cả 3 nấc Cấp Trường / Cấp Cụm / Cấp Tỉnh/TP — chỉ cần chọn đúng cấp độ trên Header của History Lab).
- **Độ phủ 100% kho dữ liệu:** **19 bài học · 30 thuật ngữ · 47 mốc niên biểu · 8 ma trận · 18 đề tự luận**.

### Chặng 1 (Ngày 1–4): Khóa chặt Lớp 11 — Trọng tâm HSG (6 bài · 3 ma trận · 5 đề)

| Ngày | Nội dung học mới (`Học theo bài`) | Luyện đề & Barem (`Luyện đề`) | Phản xạ 15p (`Ôn nhanh` & `Sổ tay lỗi`) |
| --- | --- | --- | --- |
| **Ngày 1 (20/12)** | **Bài 11.1** (CMTS & CNTB) + **Bài 11.2** (CNXH từ 1917) | Dàn ý nhanh **Đề #4** (CMTS Pháp) | Flashcard 5 thuật ngữ L11 (`term-10..14`) + Ma trận **Cặp #1** (Anh vs Pháp) |
| **Ngày 2 (21/12)** | **Bài 11.3** (Đông Nam Á giành độc lập) + **Bài 11.4** (Chiến tranh BVTQ & GPDT X–XVIII) | Dàn ý **Đề #6** (Xiêm) + **Đề #5** (Mông-Nguyên vs Lam Sơn) | Cloze 10 câu mốc L11 + Ma trận **Cặp #2** (Mông-Nguyên vs Lam Sơn) |
| **Ngày 3 (22/12)** | **Bài 11.5** (3 cuộc cải cách trước 1858) + **Bài 11.6** (Chủ quyền Biển Đông) | Dàn ý **Đề #8** (Hoàng Sa–Trường Sa & UNCLOS) + **Đề #9** (Lê Thánh Tông vs Minh Mạng) | Flashcard 9 thuật ngữ L11 còn lại (`term-15..23`) + Ma trận **Cặp #3** |
| **Ngày 4 (23/12)** | Tổng ôn nhanh **Tờ phao 60s** toàn bộ 6 bài Lớp 11 (`11.1–11.6`) | Viết tay bấm giờ `30p` chọn 1 đề L11 (**Đề #5** hoặc **Đề #8**), tự soi Barem & UI/UX giấy thi | Sắp xếp Trục thời gian (L11) + Dọn sạch lỗi Lớp 11 trong **Sổ tay lỗi** |

### Chặng 2 (Ngày 5–10): Phủ trọn Lớp 12 — Xương sống điểm số (9 bài · 4 ma trận · 10 đề)

| Ngày | Nội dung học mới (`Học theo bài`) | Luyện đề & Barem (`Luyện đề`) | Phản xạ 15p (`Ôn nhanh` & `Sổ tay lỗi`) |
| --- | --- | --- | --- |
| **Ngày 5 (24/12)** | **Bài 12.1** (LHQ & Trật tự thế giới) + **Bài 12.2** (ASEAN & Cộng đồng ASEAN) | Dàn ý **Đề #10** (Trật tự I-an-ta) + **Đề #11** (ASEAN & 3 trụ cột) | Flashcard `term-24..27` + Ma trận **Cặp #4** (I-an-ta vs Đa cực) |
| **Ngày 6 (25/12)** | **Bài 12.3** (CMT8 1945) + **Bài 12.9** (Hồ Chí Minh trong lịch sử VN) | Dàn ý **Đề #12** (Vai trò Hồ Chí Minh với CMT8) | Cloze mốc 1911–1945 + Sắp xếp Trục thời gian (Đồng đại VN ↔ Thế giới 1917–1945) |
| **Ngày 7 (26/12)** | **Bài 12.4** (Kháng chiến chống Pháp 1945–1954) | Dàn ý **Đề #13** (Tư liệu 19/12/1946 & 1945–1950) | Ma trận **Cặp #5** (CMT8 vs Chống Pháp) + Test tự nhẩm `12.3`, `12.4` |
| **Ngày 8 (27/12)** | **Bài 12.5** (Kháng chiến chống Mỹ 1954–1975) | Dàn ý **Đề #14** (Điện Biên Phủ vs Chiến dịch HCM) + **Đề #15** (Tư liệu & Hậu phương–Tiền tuyến) | Ma trận **Cặp #6** (ĐBP vs HCM) + Flashcard `term-28`, `term-29` |
| **Ngày 9 (28/12)** | **Bài 12.6** (BVTQ sau 4/1975) + **Bài 12.7** (Đổi mới từ 1986) | Dàn ý **Đề #7** (CNXH sau 1991) + **Đề #16** (Đổi mới VN vs Cải cách TQ) | Ma trận **Cặp #7** (VN 1986 vs TQ 1978) + Cloze mốc 1954–1995 |
| **Ngày 10 (29/12)** | **Bài 12.8** (Đối ngoại & Hội nhập quốc tế) + Rà soát Tờ phao `12.1–12.9` | Dàn ý **Đề #17** (Biển Đông & Hòa bình) + **Đề #18** (Đối ngoại đa phương hóa & Đa cực) | Flashcard `term-30` + Ôn toàn bộ thẻ SRS đến hạn |

### Chặng 3 (Ngày 11–12): Chốt Lớp 10 & Chuyên đề Nâng cao (4 bài · 1 ma trận · 3 đề)

| Ngày | Nội dung học mới (`Học theo bài`) | Luyện đề & Barem (`Luyện đề`) | Phản xạ 15p (`Ôn nhanh` & `Sổ tay lỗi`) |
| --- | --- | --- | --- |
| **Ngày 11 (30/12)** | **Bài 10.1** (Văn minh Đại Việt) + **Bài 10.2** (Cộng đồng 54 dân tộc) | Dàn ý **Đề #1** (Văn minh Đại Việt) + **Đề #2** (Tư liệu Sử học – Du lịch) | Flashcard 8 thuật ngữ L10 (`term-1..8`) + Ma trận **Cặp #8** (Văn Lang vs Chăm-pa, Phù Nam) |
| **Ngày 12 (31/12)** | **Bài 10.3** (4 cuộc CMCN) + **Bài NC** (Nhà nước, Pháp luật & Danh nhân) | Dàn ý **Đề #3** (CMCN 4.0 & NQ 57) + rà lại **Đề #9** | Flashcard `term-9` + Cloze tổng hợp toàn bộ 30 thuật ngữ & 47 mốc |

### Chặng 4 (Ngày 13–15): Thi thử Bấm giờ & Xử lý Điểm mù (Sổ tay lỗi)

| Ngày | Trọng tâm luyện tập (50–60 phút) | Mục tiêu đầu ra |
| --- | --- | --- |
| **Ngày 13 (01/01)** | **Phiên viết tay bấm giờ #1 (45 phút — 2 câu hỗn hợp):** chọn 1 câu **Phân tích / Tư liệu** (**Đề #13** hoặc **#15**) + 1 câu **So sánh** (**Đề #5** hoặc **#14**). Tự chấm Barem & soát checklist chống dính chữ. | Làm chủ cấu trúc 4 bước So sánh + 3 bước Khai thác tư liệu; kẻ bảng bằng bút mực dưới 3 phút. |
| **Ngày 14 (02/01)** | **Phiên viết tay bấm giờ #2 (45 phút — 2 câu phân hóa Cấp Cụm/Tỉnh):** chọn 1 câu **Liên hệ / Biển Đông** (**Đề #8** hoặc **#17**) + 1 câu **Đổi mới / Đối ngoại** (**Đề #16** hoặc **#18**). | Lắp mượt 3 ý Liên hệ thế hệ trẻ + Khối 3 tầng không quá 12 dòng/đoạn. |
| **Ngày 15 (03/01)** | **Ngày Sổ tay lỗi & Trục đồng đại:** Mở **Sổ tay lỗi hay nhầm** luyện lại 100% từ khóa Barem từng hụt, mốc Cloze từng sai và thuật ngữ `Mơ hồ`. Chạy 3 vòng **Sắp xếp Trục thời gian** chế độ VN ↔ Thế giới. | Đưa số mục lỗi tồn đọng về `0`, đạt ≥ 85% độ phủ từ khóa khi quét nháp. |

### Chặng 5 (Ngày 16–17): Siết Tờ phao A4 & Điểm rơi Phong độ

| Ngày | Hoạt động (30–45 phút) | Lưu ý thực chiến |
| --- | --- | --- |
| **Ngày 16 (04/01)** | **Rà tốc độ 8 Ma trận So sánh** (chế độ *Che toàn bộ / Kiểm nhanh 1 dòng ngẫu nhiên*) + rà 12 mục cần lưu ý ở Mục 2 tài liệu này + bấm **In Gói A4** (Tờ phao + Ma trận + Sổ tay lỗi). | Không nhồi kiến thức mới ngoài SGK; chỉ khóa chắc 8 cặp so sánh và các cặp mốc hay nhầm (`1947 vs 1950`, `1460–1497 vs 1831–1832`, `1978 vs 1986`). |
| **Ngày 17 (05/01)** | **Ôn nhẹ 30 phút buổi chiều/đầu tối:** Lướt nhanh bản in A4 Tờ phao & Sổ tay lỗi; làm 1 vòng nhẹ Flashcard các thẻ `Mơ hồ`. **Dừng học trước 21h30.** | Chuẩn bị 3–4 bút bi mực dầu/lai ngòi `0,5 mm` cùng màu mực, thước nhựa trong suốt, đồng hồ cơ/điện tử cơ bản (không smartwatch). Ngủ đủ giấc cho sáng **06/01/2027**. |
