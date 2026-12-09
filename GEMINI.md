# Quy chuẩn dự án History Lab — Hệ thống Nghiên cứu & Ôn thi HSG Lịch sử THPT (GDPT 2018)

Tài liệu này định nghĩa bộ quy chuẩn về thiết kế, cấu trúc dữ liệu, 6 phân hệ chức năng và quy trình kiểm định cho ứng dụng web **History Lab** (bám sát Chương trình GDPT 2018 giai đoạn 2024–2026).

---

## 1. Hệ thiết kế "Archival Editorial & Modern Museum Lab"
Phong cách Phòng Lưu trữ & Nghiên cứu Sử học Hiện đại, ưu tiên khả năng đọc sâu lâu dài không mỏi mắt:
- **Chế độ Sáng (Light Archival — mặc định):**
  - Nền giấy lưu trữ ấm: `#FAF7F2`
  - Thẻ nội dung trắng ngà: `#FFFFFF`
  - Viền mực mảnh: `#E2D9C8`
  - Chữ chính màu than chì đậm: `#1C1917` (phụ `#57534E`)
- **Chế độ Đọc đêm (Dark Archival — nút chuyển trên Header):**
  - Nền đen ấm: `#141210`
  - Thẻ nội dung: `#1E1B18`
  - Viền mực tối: `#332E29`
  - Chữ chính ngà ấm: `#F5F0E6`
- **Màu nhấn đặc trưng:**
  - **Đỏ Son (`#991B1B`)**: Điều hướng, trạng thái đang chọn, điểm nhấn học thuật.
  - **Vàng Đồng cổ (`#B45309` trên nền `#FEF3C7`)**: Tô sáng **Từ khóa Barem** ăn điểm.
- **Typography (Google Fonts tiếng Việt):**
  - Tiêu đề: `'Lora', Georgia, serif`
  - Nội dung bài học: `'Be Vietnam Pro', sans-serif`
  - Mốc năm (`1945–1975`) & điểm số (`0,25đ`): `'JetBrains Mono', monospace`

---

## 2. Nguồn dữ liệu & Pipeline chuẩn hóa (`scripts/parseHistoryData.mjs`)
- Nguồn gốc duy nhất: `./Tài liệu Sử.md` (100% kiến thức chuẩn GDPT 2018, không cắt xén).
- Chạy `npm run parse-data` để tái tạo toàn bộ dữ liệu sạch trong `src/data/`:
  - `src/data/strategy.json` — Module 1: Lộ trình 3 chặng, Khối lập luận 3 tầng, Quy chuẩn UI/UX giấy thi.
  - `src/data/glossary.json` — Module 2: 30 Thuật ngữ cốt lõi (Lớp 10, 11, 12).
  - `src/data/timeline.json` — Module 3: 47 mốc Niên biểu tương tác gắn nhãn `[GRADE]`, `[LEVEL]`, `[VN/TG]`.
  - `src/data/microLessons.json` — Module 4: 19 Bài học nhỏ (Micro-lessons) phân nhóm theo Chủ đề, ưu tiên Lớp 11 → Lớp 12 → Lớp 10 & Nâng cao, mỗi bài chia 4 bước (Step-by-Step Card Reader).
  - `src/data/comparisons.json` — Module 5: 8 Ma trận So sánh đa chiều (Điểm giống + Bảng ngang + 3 nguyên nhân khác biệt).
  - `src/data/examBank.json` — Module 6: 18 Câu hỏi tự luận phân tầng 3 cấp độ kèm Barem chia lẻ đến `0,25đ` / `0,125đ`.

---

## 3. Kiến trúc 6 Phân hệ & Thanh Chọn Cấp Độ Leo Hạng
- **Global Level Switcher (Header):**
  1. `CAP_TRUONG` — **Cấp Trường (Nền tảng)**: Hiển thị kiến thức gốc vòng Trường.
  2. `CAP_CUM` — **Cấp Cụm (Vận dụng)**: Mở rộng phân tích bản chất, nghệ thuật chỉ đạo, ý nghĩa.
  3. `CAP_TINH` — **Cấp Tỉnh/TP (Chuyên sâu)**: Mở toàn bộ phân tích nâng cao & liên hệ thực tiễn 2024–2026.
- **6 Phân hệ chức năng (`src/modules/`):**
  1. `StrategyModule.jsx` — Cẩm nang Chiến thuật, UI/UX Giấy thi, Checklist & Đồng hồ bấm giờ luyện viết 25–30 phút/câu.
  2. `MicroLessonsModule.jsx` — Thư viện Bài học nhỏ (Lớp 11 → 12 → 10) + Trình đọc từng bước 4 thẻ (Bước 1 Hiểu nhanh 30 giây → Bước 2 Trục sự kiện cốt lõi → Bước 3 Phân tích chuyên sâu theo Cấp độ → Bước 4 Chốt Từ khóa có nút "Che từ khóa để tự nhẩm" & Né bẫy + Đánh dấu hoàn thành).
  3. `TimelineModule.jsx` — Trục Niên biểu Tương tác lọc theo Khối lớp, Cấp độ, Phạm vi (VN/TG) và tìm kiếm.
  4. `ComparisonModule.jsx` — Ma trận So sánh Đa chiều (Bảng ngang + Điểm giống + 3 nguyên nhân khác biệt).
  5. `GlossaryModule.jsx` — Từ điển Thuật ngữ dạng Flashcard lật 3D + trạng thái `"Đã nắm vững"` / `"Cần ôn lại"` (`localStorage`).
  6. `ExamWorkbenchModule.jsx` — Phòng Luyện đề & Soi Barem `0,25đ` chia đôi màn hình (Trái: Đề & Tư liệu; Phải: 3 ô nhập dàn ý Khối lập luận 3 tầng + Mở Barem đối chiếu).

---

## 4. Quy chuẩn Kiểm định bắt buộc
Sau mỗi lần chỉnh sửa mã nguồn hoặc tái tạo dữ liệu, bắt buộc chạy:
```powershell
npm.cmd run lint
npm.cmd run build
```
Đảm bảo **0 errors, 0 warnings** và kiểm tra trực tiếp trên trình duyệt trước khi bàn giao.
