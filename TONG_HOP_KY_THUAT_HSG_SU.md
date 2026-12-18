# TỔNG HỢP TOÀN BỘ NỘI DUNG KỸ THUẬT — HISTORY LAB (HSG LỊCH SỬ THPT — GDPT 2018)

> Tài liệu đặc tả kỹ thuật đầy đủ của ứng dụng web **History Lab** (bám sát Chương trình GDPT 2018 giai đoạn 2024–2026), được trích xuất trực tiếp từ mã nguồn dự án để phục vụ việc thiết kế lại (redesign / re-architect) toàn bộ hệ thống.

---

## 1. Kiến trúc tổng quan & Tech Stack

### 1.1. Công nghệ sử dụng (`package.json`)
- **Framework UI:** React `^19.3.1` + React DOM `^19.3.1`
- **Build tool:** Vite `^8.4.0` (`@vitejs/plugin-react ^6.3.0`)
- **CSS Framework:** Tailwind CSS v4 (`@tailwindcss/vite ^4.3.5`, `tailwindcss ^4.3.5`)
- **Icon library:** `lucide-react ^1.88.0`
- **Các thư viện phụ thuộc khác có khai báo trong `package.json`:** `react-markdown ^10.1.0`, `remark-math ^6.0.0`, `rehype-katex ^7.0.1`, `katex ^0.19.1`, `mermaid ^12.4.1`, `highlight.js ^11.12.0`
- **Linter:** `oxlint ^1.94.0`
- **Deployment:** Vercel SPA rewrite (`vercel.json` điều hướng mọi route `/(.*)` về `/index.html`)

### 1.2. Cấu trúc thư mục mã nguồn
```text
c:\History Lab\
├── index.html                  # Khai báo Google Fonts (Lora, Be Vietnam Pro, JetBrains Mono) & title
├── package.json                # Scripts: dev, build, lint, preview, parse-data
├── vite.config.js              # Plugins: react(), tailwindcss()
├── vercel.json                 # SPA rewrite rules
├── .oxlintrc.json              # Rules: react/rules-of-hooks (error), react/only-export-components (warn)
├── Tài liệu Sử.md              # Nguồn dữ liệu thô duy nhất (Single Source of Truth)
├── scripts/
│   └── parseHistoryData.mjs    # Pipeline chuẩn hóa Tài liệu Sử.md → 6 tệp JSON trong src/data/
└── src/
    ├── main.jsx                # Entry point mount React App
    ├── App.jsx                 # App Shell: Header, Navigation 6 phân hệ, Level Switcher, Theme Toggle, Footer Backup/Restore
    ├── index.css               # Design System Tokens (Light/Dark), Typography helpers, 3D Flip Card CSS, A11y
    ├── hooks/
    │   └── useHistoryLab.js    # State trung tâm, 3 cấp độ thi, đồng bộ localStorage, Export/Import JSON
    ├── data/                   # 6 tệp JSON sinh tự động bởi parseHistoryData.mjs
    │   ├── strategy.json
    │   ├── glossary.json
    │   ├── timeline.json
    │   ├── microLessons.json
    │   ├── comparisons.json
    │   └── examBank.json
    └── modules/                # 6 phân hệ chức năng độc lập
        ├── StrategyModule.jsx
        ├── MicroLessonsModule.jsx
        ├── TimelineModule.jsx
        ├── ComparisonModule.jsx
        ├── GlossaryModule.jsx
        └── ExamWorkbenchModule.jsx
```

### 1.3. Lệnh vận hành & Kiểm định
- `npm run parse-data` (`node scripts/parseHistoryData.mjs`): Tái tạo toàn bộ 6 file JSON trong `src/data/` từ `./Tài liệu Sử.md`.
- `npm.cmd run dev`: Chạy Vite dev server.
- `npm.cmd run lint`: Chạy `oxlint` (bắt buộc 0 errors, 0 warnings).
- `npm.cmd run build`: Build production bundle ra thư mục `dist/`.

---

## 2. Hệ thiết kế (Design System) — "Archival Editorial & Modern Museum Lab"

### 2.1. Bảng màu & CSS Custom Properties (`src/index.css`)
Ứng dụng sử dụng CSS variables chuyển đổi linh hoạt giữa chế độ Sáng (`:root`) và Đọc đêm (`html.dark`):

| Token | Light Archival (`:root`) | Dark Archival (`html.dark`) | Mục đích sử dụng |
| :--- | :--- | :--- | :--- |
| `--bg-canvas` | `#faf7f2` | `#141210` | Nền giấy lưu trữ toàn trang |
| `--bg-surface` | `#ffffff` | `#1e1b18` | Nền thẻ nội dung, header, footer |
| `--bg-subtle` | `#f3ede2` | `#282420` | Nền phụ, input, badge, vùng trích dẫn |
| `--bg-hover` | `#ebe3d5` | `#332e29` | Trạng thái hover của nút/thẻ |
| `--border-ink` | `#e2d9c8` | `#36302a` | Viền mực mảnh tiêu chuẩn |
| `--border-strong` | `#cfc2ac` | `#4a4239` | Viền nhấn mạnh |
| `--text-primary` | `#1c1917` | `#f5f0e6` | Văn bản chính |
| `--text-secondary` | `#57534e` | `#c7bfb3` | Văn bản phụ, mô tả |
| `--text-muted` | `#78716c` | `#938a7e` | Nhãn phụ, placeholder |
| `--accent-crimson` | `#991b1b` | `#dc2626` | Màu nhấn Đỏ Son (điều hướng, active state, học thuật) |
| `--accent-crimson-hover` | `#7f1d1d` | `#ef4444` | Hover Đỏ Son |
| `--accent-crimson-soft` | `#fef2f2` | `rgba(153, 27, 27, 0.24)` | Nền nhấn Đỏ Son dịu |
| `--accent-crimson-border` | `#fecaca` | `rgba(220, 38, 38, 0.4)` | Viền `.crimson-pill` |
| `--accent-bronze` | `#b45309` | `#fbbf24` | Màu Vàng Đồng cổ (chữ Từ khóa Barem) |
| `--accent-bronze-bg` | `#fef3c7` | `rgba(180, 83, 9, 0.24)` | Nền tô sáng Từ khóa Barem (`.barem-pill`) |
| `--accent-bronze-border` | `#fde68a` | `rgba(251, 191, 36, 0.35)` | Viền `.barem-pill` |
| `--accent-emerald` | `#166534` | `#4ade80` | Trạng thái hoàn thành / Đã nắm vững |
| `--accent-emerald-bg` | `#dcfce7` | `rgba(22, 101, 52, 0.28)` | Nền trạng thái hoàn thành |

### 2.2. Typography (`index.html` & `src/index.css`)
- **Tiêu đề (`.font-serif-editorial`):** `'Lora', Georgia, 'Times New Roman', serif`
- **Nội dung bài học (`body` mặc định):** `'Be Vietnam Pro', -apple-system, BlinkMacSystemFont, sans-serif` (`line-height: 1.65`)
- **Mốc năm & Điểm số (`.font-mono-archival` + `.tabular-nums`):** `'JetBrains Mono', ui-monospace, SFMono-Regular, monospace`

### 2.3. Component Primitives & Hiệu ứng CSS
- `.archival-card` & `.archival-card-interactive`: Thẻ bo góc `12px`, viền `--border-ink`, hiệu ứng nâng `translateY(-2px)` và viền đổi sang `--accent-crimson` khi hover.
- `.barem-pill` & `.crimson-pill`: Nhãn highlight từ khóa barem và nhãn phân loại học thuật.
- **3D Flashcard Flip:** `.perspective-1000` (`perspective: 1200px`), `.flip-card-inner` (`transform-style: preserve-3d`, `transition: transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)`), `.is-flipped` (`rotateY(180deg)`), `.flip-card-face` (`backface-visibility: hidden`).
- **Accessibility:** Focus ring `2px solid var(--accent-crimson)` cho `button`, `a`, `input`, `select`, `textarea` qua `:focus-visible`; hỗ trợ `@media (prefers-reduced-motion: reduce)`.

---

## 3. Pipeline chuẩn hóa dữ liệu (`scripts/parseHistoryData.mjs`)

Script Node.js đọc `./Tài liệu Sử.md`, tách khối nội dung theo 6 marker đầu dòng (`MODULE 1:` đến `MODULE 6:`), làm sạch chuỗi qua `cleanText()` (chuyển `$\rightarrow$` thành `→`, gom khoảng trắng thừa) và xuất 6 tệp JSON vào `src/data/`:

| Hàm Parser | Tệp đích | Số lượng bản ghi | Ghi chú cấu trúc |
| :--- | :--- | :--- | :--- |
| `parseModule1()` | `src/data/strategy.json` | 1 đối tượng tổng hợp | Tách `1.1` (3 chặng lộ trình), `1.2` (3 tầng lập luận), `1.3` (7 quy tắc UI/UX + 7 lỗi cần tránh) |
| `parseModule2()` | `src/data/glossary.json` | 30 thuật ngữ | Tách theo dấu `|` gồm tên thuật ngữ, khối lớp, định nghĩa |
| `parseModule3()` | `src/data/timeline.json` | 47 mốc sự kiện | Gắn `grade`, `level` (`CAP_TRUONG`/`CAP_CUM`/`CAP_TINH`), `scope` (`VN`/`TG`), chuỗi nhân quả 3 phần |
| `parseModule4()` | `src/data/microLessons.json` | 19 bài học nhỏ | Gom theo `topicId`, tính `wordCount` & `estimatedMinutes`, chia 4 bước + bài tập ứng dụng |
| `parseModule5()` | `src/data/comparisons.json` | 8 ma trận so sánh | Điểm giống nhau + mảng tiêu chí đối chiếu ngang (`sideA`, `sideB`) + 3 nguyên nhân khác biệt |
| `parseModule6()` | `src/data/examBank.json` | 18 đề tự luận | Phân tầng `level`, `type`, `maxScore`, tách `sourceExcerpt` / `questionTask`, barem chia từng mục & ý lẻ `0,25đ`/`0,125đ` |

---

## 4. Schema dữ liệu chuẩn hóa (`src/data/*.json`)

### 4.1. `strategy.json`
```json
{
  "intro": "string",
  "roadmap": {
    "title": "string",
    "intro": "string",
    "stages": [
      {
        "stage": "string",
        "duration": "string",
        "coreGoal": "string",
        "focus": "string",
        "output": "string"
      }
    ]
  },
  "argumentFormula": {
    "title": "string",
    "intro": "string",
    "layers": [{ "title": "string", "detail": "string" }]
  },
  "examPaperUIUX": {
    "title": "string",
    "intro": "string",
    "rules": [{ "id": "rule-1", "title": "string", "detail": "string" }],
    "mistakesToAvoid": ["string"]
  }
}
```

### 4.2. `glossary.json` (30 items)
```json
{
  "id": "term-1",
  "term": "string",
  "gradeLabel": "Lớp 10 | Lớp 11 | Lớp 12",
  "grade": "10 | 11 | 12",
  "definition": "string"
}
```

### 4.3. `timeline.json` (47 items)
```json
{
  "id": "tl-1",
  "year": "string",
  "grade": "10 | 11 | 12",
  "level": "CAP_TRUONG | CAP_CUM | CAP_TINH",
  "scope": "VN | TG",
  "title": "string",
  "causalChain": {
    "context": "string",
    "action": "string",
    "impact": "string"
  },
  "summary": "string"
}
```

### 4.4. `microLessons.json` (19 items)
```json
{
  "id": "lesson-11-1",
  "code": "11.1",
  "grade": "10 | 11 | 12",
  "topicId": "string",
  "topicTitle": "string",
  "order": 1,
  "title": "string",
  "wordCount": 753,
  "estimatedMinutes": 7,
  "step1Overview": "string",
  "step2CoreAxis": {
    "context": "string",
    "policy": "string",
    "turningPoint": "string",
    "outcome": "string"
  },
  "step3DeepAnalysis": {
    "capCum": {
      "nature": "string",
      "leadershipArt": "string",
      "significance": "string"
    },
    "capTinh": {
      "deepAnalysis": "string",
      "contemporaryLink": "string"
    }
  },
  "step4BaremTraps": {
    "keywords": ["string"],
    "traps": ["string"]
  },
  "examApplication": {
    "question": "string",
    "sampleParagraph": "string"
  }
}
```

### 4.5. `comparisons.json` (8 items)
```json
{
  "id": "comp-1",
  "number": 1,
  "title": "string",
  "headerA": "string",
  "headerB": "string",
  "similarities": "string",
  "rows": [
    { "criterion": "string", "sideA": "string", "sideB": "string" }
  ],
  "threeCauses": ["string"]
}
```

### 4.6. `examBank.json` (18 items)
```json
{
  "id": "exam-1",
  "number": 1,
  "level": "CAP_TRUONG | CAP_CUM | CAP_TINH",
  "type": "string",
  "maxScore": "3,0 điểm",
  "fullPrompt": "string",
  "sourceExcerpt": "string",
  "questionTask": "string",
  "baremSections": [
    {
      "title": "string",
      "score": "1,5 điểm",
      "items": [{ "text": "string", "points": "0,5đ | 0,25đ | 0,125đ" }]
    }
  ]
}
```

---

## 5. Quản lý State, Phân tầng Cấp độ & Lưu trữ (`src/hooks/useHistoryLab.js`)

### 5.1. Hệ thống 3 cấp độ (`EXAM_LEVELS`)
Dùng `levelRank(levelId)` để lọc nội dung lũy tiến theo thứ bậc:
1. `CAP_TRUONG` (`rank: 1` — Cấp Trường / Nền tảng)
2. `CAP_CUM` (`rank: 2` — Cấp Cụm / Vận dụng)
3. `CAP_TINH` (`rank: 3` — Cấp Tỉnh/TP / Chuyên sâu — mặc định khởi tạo)

### 5.2. Các khóa `localStorage`
| Key | Kiểu dữ liệu | Quản lý bởi | Mục đích |
| :--- | :--- | :--- | :--- |
| `history_lab_theme` | `'light' \| 'dark'` | `useHistoryLab` | Đồng bộ class `dark` trên `<html>` |
| `history_lab_level` | `CAP_TRUONG \| CAP_CUM \| CAP_TINH` | `useHistoryLab` | Cấp độ ôn thi toàn cục |
| `history_lab_completed_lessons` | `string[]` | `useHistoryLab` | Danh sách ID bài học đã hoàn thành |
| `history_lab_glossary_status` | `Record<string, 'mastered' \| 'review'>` | `useHistoryLab` | Trạng thái thuộc/cần ôn của từng thuật ngữ |
| `history_lab_uiux_checklist` | `Record<string, boolean>` | `useHistoryLab` | Trạng thái tích chọn quy tắc trình bày giấy thi |
| `history_lab_exam_drafts` | `Record<examId, Record<fieldKey, string>>` | `useHistoryLab` | Bản nháp dàn ý người dùng nhập theo từng đề |
| `history_lab_checked_barem` | `Record<string, boolean>` | `ExamWorkbenchModule` | Các ý barem đã tích tự chấm điểm |

### 5.3. Cơ chế Sao lưu & Khôi phục (`exportData` / `importData`)
- **Export (`src/App.jsx` + `useHistoryLab.js`):** Gom `version: 1`, `exportedAt`, `level`, `completedLessons`, `glossaryStatus`, `uiuxChecklist`, `examDrafts`, `checkedBarem` thành file `history-lab-backup-YYYY-MM-DD.json`.
- **Import:** Đọc file `.json`, validate kiểu dữ liệu từng trường rồi cập nhật đồng bộ state và `localStorage`.

---

## 6. Kiến trúc Giao diện & Chi tiết 6 Phân hệ

### 6.1. App Shell (`src/App.jsx`)
- **Sticky Header (`backdrop-blur-md`):**
  - Trái: Logo chữ `H` nền Đỏ Son + tên `History Lab` + badge `GDPT 2018`.
  - Giữa (desktop `xl:flex`) & Thanh cuộn ngang dưới header (tablet/mobile `xl:hidden`): Điều hướng 6 phân hệ (`NAV_MODULES`), mặc định mở tab `'lessons'`.
  - Phải: Bộ chọn 3 cấp độ (`EXAM_LEVELS`) + nút chuyển đổi `Giấy sáng` / `Đọc đêm`.
- **Footer:** Thống kê nhanh số lượng học liệu + 2 nút `Sao lưu JSON` và `Khôi phục`.

### 6.2. Chi tiết 6 Module (`src/modules/`)

1. **`MicroLessonsModule.jsx` — Thư viện Bài học nhỏ (19 bài)**
   - **Props:** `{ level, setLevel, completedLessons, toggleLessonComplete }`.
   - **Chế độ danh sách:** Lọc theo khối ưu tiên (`11`, `12`, `10`, `ALL`), tìm kiếm theo mã/tên/chủ đề, gom nhóm theo `topicId` và sắp xếp theo `order`.
   - **Trình đọc 4 bước (Step-by-Step Card Reader):**
     - **Bước 1:** Hiểu nhanh 30 giây (`step1Overview`).
     - **Bước 2:** Trục sự kiện cốt lõi 4 ô (`context`, `policy`, `turningPoint`, `outcome`).
     - **Bước 3:** Phân tích chuyên sâu — kiểm tra `levelRank(level)` để mở/khóa khối `capCum` (cần rank >= 2) và `capTinh` (cần rank >= 3), cho phép nâng cấp level ngay tại chỗ nếu đang bị khóa.
     - **Bước 4:** Chốt Từ khóa & Né Bẫy — hỗ trợ chế độ **Che từ khóa để tự nhẩm** (`hideKeywords` bật/tắt toàn bộ và `revealedKeywords` mở lẻ từng từ), kèm hộp bẫy sai lầm (`traps`) và đoạn văn mẫu (`examApplication`).

2. **`StrategyModule.jsx` — Chiến thuật & UI/UX Giấy thi**
   - **Props:** `{ uiuxChecklist, toggleChecklistItem }`.
   - **Tính năng:**
     - Lộ trình 3 chặng 12 tuần.
     - Khung tư duy nhân quả 4 bước (`CAUSAL_STEPS`: `01 Bối cảnh` → `02 Quyết sách` → `03 Bước ngoặt` → `04 Hệ quả`).
     - Công thức Khối lập luận 3 tầng (`argumentFormula`).
     - Checklist tương tác các quy tắc UI/UX giấy thi (`uiuxChecklist`) và danh sách 7 lỗi trình bày cần tránh (`mistakesToAvoid`).
     - Đồng hồ đếm ngược luyện viết (`15 phút (Dàn ý)`, `25 phút`, `30 phút`) với nút Play/Pause/Reset và thanh tiến trình `%`.

3. **`TimelineModule.jsx` — Trục Niên biểu Tương tác (47 mốc)**
   - **Props:** `{ level }`.
   - **Tính năng:** Bộ lọc kết hợp 4 chiều: tìm kiếm text (`year`, `title`, `summary`), Khối lớp (`ALL`/`10`/`11`/`12`), Phạm vi (`ALL`/`VN`/`TG`), và Chế độ Cấp độ (`GLOBAL` theo header hoặc lọc riêng `ALL`/`CAP_TRUONG`/`CAP_CUM`/`CAP_TINH`). Hiển thị chuỗi nhân quả 3 vế cho từng mốc.

4. **`ComparisonModule.jsx` — Ma trận So sánh Đa chiều (8 cặp)**
   - **State nội bộ:** `selectedId`.
   - **Tính năng:** Danh sách 8 nút chọn cặp so sánh; hiển thị Điểm giống nhau cốt lõi, Bảng so sánh ngang theo từng `criterion` (`sideA` vs `sideB`), và 3 nguyên nhân sâu xa dẫn đến sự khác biệt (`threeCauses`).

5. **`GlossaryModule.jsx` — Từ điển Thuật ngữ 3D (30 thuật ngữ)**
   - **Props:** `{ glossaryStatus, setTermStatus }`.
   - **Tính năng:**
     - Bộ lọc theo Khối lớp (`gradeFilter`), Trạng thái (`unseen`/`mastered`/`review`), Tìm kiếm (`query`).
     - Chuyển đổi 2 chế độ hiển thị: `deck` (xem từng thẻ lớn có nút Trước/Sau) và `grid` (lưới toàn bộ thẻ).
     - Thẻ lật 3D CSS (`flippedMap`) hiển thị thuật ngữ mặt trước, định nghĩa chi tiết mặt sau, cùng nút đánh dấu `"Đã nắm vững"` / `"Cần ôn lại"`.

6. **`ExamWorkbenchModule.jsx` — Phòng Luyện đề & Soi Barem (18 đề)**
   - **Props:** `{ level, examDrafts, updateExamDraft }`.
   - **Tính năng:**
     - Lọc đề theo cấp độ và dạng bài (`typeFilter`).
     - Đồng hồ bấm giờ luyện đề độc lập (`secondsLeft`, `timerRunning`, `timerPresetSec`).
     - Giao diện chia đôi:
       - **Cột trái:** Đề bài đầy đủ, trích đoạn tư liệu (`sourceExcerpt`), lệnh hỏi (`questionTask`) và khu vực **Barem chấm điểm** (ẩn/hiện qua `showBarem`).
       - **Cột phải:** Khung lập dàn ý động tự chọn khuôn mẫu theo dạng câu hỏi qua `getOutlineTemplateByType(questionType)` (4 khuôn mẫu: *Phân tích hệ 2 trục*, *So sánh 4 bước*, *Khai thác tư liệu 3 bước*, *Liên hệ thực tiễn 3 vế*), tự động lưu vào `examDrafts`.
     - **Chấm điểm Barem tương tác:** Tô sáng cụm từ khóa trước dấu `:` bằng `renderHighlightedBaremText()`, cho phép tích từng ý barem (`checkedBarem`) và tự động cộng tổng điểm đạt được bằng `parseVietnameseScore()` (xử lý số thập phân dấu phẩy `0,25đ`, `0,125đ`).
