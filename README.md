# Situation English — Web Luyện Tập Xử Lý Tình Huống Sư Phạm (Action – Saying – Goal)

Ứng dụng web học tập **Situation English** hỗ trợ sinh viên / giáo viên luyện tập toàn diện kỹ năng **Nghe – Nói – Đọc – Viết** và xử lý tình huống quản lý lớp học (*Classroom Management Situations*) theo chuẩn khung **Action – Saying – Goal (ASG)**, không cần API Key, hoạt động 100% trên trình duyệt với hệ thống tạo **Prompt chấm bài chuẩn thang 10 cho Gemini**.

- **GitHub Repository:** https://github.com/anhtuan13112007-bit/web-situation-english-app
- **GitHub Pages (Live):** https://anhtuan13112007-bit.github.io/web-situation-english-app/
- **Vercel (Live):** https://web-situation-english-app.vercel.app

---

## 1. Toàn bộ tính năng của Web

### 1.1. Giao diện & Cá nhân hóa hiện đại
- **Dark Mode (Giao diện Tối Obsidian) & Light Mode:** Chuyển đổi nhanh ở Header, Sidebar hoặc hộp thoại **Giao diện & Video 4K**; tự động lưu vào `localStorage`.
- **Thanh điều hướng thu gọn linh hoạt:**
  - **Sidebar trái màu xanh (`PanelLeftClose`):** Ẩn gọn sang bên trái để mở rộng không gian đọc/viết; bấm nút **Hiện Menu** nổi ở góc trái để mở lại.
  - **Header trắng phía trên (`ChevronUp`):** Ẩn gọn lên trên khi tập trung làm bài; bấm nút nổi ở góc trên bên phải để mở lại.
  - **Chế độ Tập trung (Zen Mode):** Nút 1 chạm trong mục *Luyện viết tự luận* giúp ẩn cả Sidebar và Header cùng lúc.
- **Nền Video 4K từ máy tính (IndexedDB + ObjectURL):**
  - Chọn file video `.mp4`, `.webm`, `.mov` (lên tới 4K) trực tiếp từ máy tính.
  - **Tự động tắt âm thanh (`muted`, `volume = 0`)** và **tự động lặp lại (`loop`)**.
  - Điều chỉnh **Độ tối lớp phủ (`0%–85%`)** và **Độ mờ kính Glass Blur (`0px–20px`)** để chữ luôn sắc nét trên mọi nền video.
- **Công cụ Highlight RGB toàn web (`HighlightManager`):**
  - Hoạt động xuyên suốt tất cả các mục bài tập trên web thông qua `CSS.highlights` (lưu tự động theo từng tab trong `localStorage`).
  - Hỗ trợ 3 phạm vi: **Vùng được chọn** (kéo bôi đen là hiện thanh chọn nhanh), **1 Từ** (bấm trực tiếp vào từ) và **Cả câu** (bấm trực tiếp vào câu).
  - Tùy chỉnh màu sắc **RGB tự do (`R`, `G`, `B` 0–255)**, bộ chọn màu hệ thống, thanh độ mờ (`20%–75%`) và 6 màu mẫu nhanh.
  - Hỗ trợ **Tẩy 1 vùng** (bấm trực tiếp vào vùng đã tô hoặc bấm `×` trong danh sách) và **Xóa toàn bộ / Xóa theo tab**.

### 1.2. 7 Phân hệ học tập chính
1. **12 Chế độ học (Bento Hub):**
   - Flashcard (EN ⇄ VN, gõ trước khi lật, hộp Leitner, phát âm Oxford BrE & NAmE).
   - Trắc nghiệm 30 giây (phím tắt `1–4`).
   - Listening (Nghe & gõ từ, điền từ, chép chính tả, Shadowing).
   - Gõ nghĩa & Gõ từ (hỗ trợ gõ không dấu).
   - Viết câu Việt → Anh (chấm chi tiết theo từng từ bằng Word Diff).
   - Nối từ 6 cặp (5 tim, 90 giây, đọc phát âm).
   - 6 Minigames tương tác.
   - Ngữ pháp, Mẫu câu Form Ảnh 4, Speaking Lab (Micro & Shadowing), Bài kiểm tra tổng hợp 4 kỹ năng, Sổ từ vựng & từ hay sai.
2. **Mẫu câu Form Ảnh 4 (`PatternBank`):**
   - Hệ thống mẫu câu chia theo **Action**, **Saying (Direct Speech)**, **Goal**; có thể ghép slot trực tiếp, sao chép, nghe đọc mẫu và luyện gõ lại câu.
3. **Ngữ pháp trọng tâm (`GrammarLab`):**
   - 6 điểm ngữ pháp cốt lõi dùng cho tình huống sư phạm kèm bài tập viết lại câu và trắc nghiệm.
4. **Kho tình huống mẫu (`SituationLibrary`):**
   - Tổng hợp tình huống kèm hướng dẫn phân biệt **1 vấn đề** (1 khung ASG) và **2 vấn đề riêng biệt** (2 khung ASG), bài mẫu chi tiết và nút chuyển thẳng sang luyện viết.
5. **Nối các tình huống (`Match the Situation` — Task 2):**
   - **15 bộ đề (75 câu)** gồm **2 đề lấy từ Kho Luyện Viết** (10 tình huống gốc) và **13 đề sinh mới (65 câu)**.
   - **Giao diện Cockpit 3 cột đồng thời** hiển thị cùng lúc **5 Tình huống**, **Actions (`A–G`) & Goals (`I–VII`)** và **Bảng trả lời dính (sticky)** giúp đối chiếu và chọn đáp án nhanh mà không cần cuộn chuột nhiều.
   - **Tự động gạch ngang** phương án `A–G` / `I–VII` ngay khi bạn chọn vào bảng trả lời.
   - Nút **Đọc to (`Volume2`)** bằng giọng Anh-Anh / Anh-Mỹ cho từng tình huống, từng phương án `A–G` / `I–VII`, và từng đáp án đúng.
   - Bấm **Giải bài**: hiển thị rõ lỗi sai (kèm lý do không khớp ngữ cảnh), đáp án đúng, **Phân tích ngữ cảnh**, **Cách hành xử sư phạm**, **Từ vựng đáng chú ý (IPA + nghĩa + đọc to)** và **Ngữ pháp đáng chú ý**.
6. **Trắc nghiệm tình huống (`Classroom Situations – Multiple Choices` — 30 câu):**
   - **Dạng 1 (10 câu) — Chọn phần sai A–S–G & Sửa lại:** Mỗi câu có đủ `Action – Saying – Goal` nhưng 1 phần bị sai. Chọn chữ cái sai (`A`/`S`/`G`), viết lại phần sửa bằng tiếng Anh, bấm **Giải bài** để xem lỗi sai + đoạn sửa mẫu + **Prompt Gemini** chấm ngữ cảnh, đặt câu, dùng từ, ngữ pháp trên thang 10.
   - **Dạng 2 (10 câu) — Đánh giá quyết định giáo viên & Giải thích:** Đánh giá cách xử lý dạng văn xuôi là `Suitable` (Phù hợp) hay `Unsuitable` (Không phù hợp), viết lý do bằng tiếng Anh, bấm **Giải bài** để xem đáp án + các câu mẫu giải thích + **Prompt Gemini** chấm thang 10.
   - **Dạng 3 (10 câu) — Chọn 2 hoặc 3 Action/Saying phù hợp:** Có sẵn 2 phần (`Action + Goal` hoặc `Saying + Goal`), chọn 2–3 phương án đúng trong hộp 6 câu `A–F`. Câu đã chọn được **gạch ngang trực tiếp trong hộp**. Bấm **Giải bài** để xem chi tiết lý do đúng của từng đáp án đúng và lý do sai của từng câu chọn nhầm.
7. **Luyện viết tự luận (`PracticeWorkspace` — 20 đề + Tự nhập):**
   - **Gợi ý Từ vựng & Mẫu câu** đặt gọn ở đầu trang.
   - **Nút chuyển nhanh Khung 1 ⇄ Khung 2** cho đề 2 vấn đề (kèm tùy chọn *Tách từng khung* hoặc *Xem cả 2 khung*) giúp viết gọn gàng không cần cuộn trang dài.
   - Khung **Đề bài** mặc định rộng rãi (`50/50`), có thanh kéo chia tỉ lệ (`32%–68%`), nút **Phóng to / Thu nhỏ khung**, nút **Cỡ chữ (`A-`/`A+`)**, và kéo giãn chiều cao (`resize-y`) cho cả khung đề lẫn từng ô `Action`, `Saying`, `Goal`.
   - Lưu bản nháp cục bộ (`localStorage`), đối chiếu trực tiếp với **Đáp án mẫu (có đọc to)** và bấm **Sao chép Prompt + Bài làm** để dán thẳng vào **Gemini** chấm chi tiết thang 10 (ngữ pháp, đặt câu, từ vựng, ứng xử sư phạm).

---

## 2. Cấu trúc thư mục dự án

```text
web-situation-english-app/
├── .agents/skills/
│   ├── web-situation-english/          # Skill thiết kế web Situation English
│   └── bai-tap/SKILL.md                # Skill /bai-tap tự động sinh thêm +10/+30/+10 bài tập mới
├── index.html                          # Entry HTML & Google Fonts (Inter, Plus Jakarta Sans)
├── package.json                        # Scripts & dependencies (React 19, Vite 7, Tailwind CSS 4, Lucide)
├── vite.config.ts                      # Cấu hình Vite (base: './' chạy tốt cả GitHub Pages & Vercel)
├── HUONG_DAN_DEPLOY_VA_CHINH_SUA.md    # Hướng dẫn chi tiết vận hành, sửa code & deploy
├── MO-WEB-BANG-EDGE.bat                # Mở nhanh local dev server bằng Microsoft Edge
└── src/
    ├── index.css                       # Design tokens, Dark Mode overrides & Video Glassmorphism
    ├── App.tsx                         # Điều phối 7 tab, streak, tiến độ, Dark Mode & Video 4K
    ├── types/index.ts                  # Toàn bộ TypeScript interfaces
    ├── utils/
    │   ├── storage.ts                  # Lưu tiến độ, bản nháp & cài đặt giao diện vào localStorage
    │   ├── videoBgStorage.ts           # Lưu Video nền 4K vào IndexedDB (hỗ trợ file lớn)
    │   ├── speech.ts                   # Web Speech API (BrE/NAmE) & Speech Recognition
    │   └── studyHelpers.ts             # Word Diff, chuẩn hóa câu, tổng hợp câu luyện tập
    ├── data/
    │   ├── vocabulary.ts               # Bộ từ vựng Oxford IPA
    │   ├── patterns.ts                 # Bộ mẫu câu Action – Saying – Goal
    │   ├── grammar.ts                  # 6 bài ngữ pháp + quiz + bài viết lại
    │   ├── situations.ts               # 20 tình huống luyện viết chuẩn ASG
    │   ├── matchSituations.ts          # 15 đề Match the Situation (75 câu, gồm Extra 1 & Extra 2)
    │   ├── matchSituationsExtra1.ts    # Đề 6–10 Match the Situation
    │   ├── matchSituationsExtra2.ts    # Đề 11–15 Match the Situation
    │   └── mcqSituations.ts            # 30 câu Trắc nghiệm tình huống (3 dạng × 10 câu)
    └── components/
        ├── Layout.tsx                  # Sidebar trái ẩn/hiện, Header trên ẩn/hiện, Video 4K BG
        ├── AppearanceModal.tsx         # Modal chỉnh Light/Dark Mode, Video 4K, Overlay & Blur
        ├── HighlightManager.tsx        # Công cụ Highlight RGB toàn web (vùng chọn/1 từ/cả câu/tẩy)
        ├── StudyHub.tsx                # Trang chủ 12 chế độ học & lối tắt nhanh
        ├── PatternBank.tsx             # Ngân hàng mẫu câu
        ├── GrammarLab.tsx              # Phòng luyện ngữ pháp
        ├── SituationLibrary.tsx        # Kho tình huống mẫu
        ├── MatchSituationMode.tsx      # Giao diện Nối các tình huống (Task 2)
        ├── ClassroomMcqMode.tsx        # Giao diện Trắc nghiệm 3 dạng + Prompt Gemini
        ├── PracticeWorkspace.tsx       # Không gian Luyện viết tối giản + Prompt Gemini
        └── study/                      # Các chế độ con trong 12 Chế độ học
```

---

## 3. Chạy trên máy & Chỉnh sửa về sau

### 3.1. Chạy Local
- Cách 1: Bấm đúp vào file `MO-WEB-BANG-EDGE.bat`.
- Cách 2 (Terminal):
  ```powershell
  npm install
  npm run dev
  ```
  Mở `http://localhost:5173`.

### 3.2. Hướng dẫn sửa nội dung / giao diện nhanh
- **Thêm tình huống luyện viết:** Mở `src/data/situations.ts`, thêm phần tử vào mảng `SITUATION_ITEMS`.
- **Thêm đề Match the Situation:** Mở `src/data/matchSituations.ts` (hoặc `matchSituationsExtra1.ts` / `Extra2.ts`), thêm bộ đề mới vào `MATCH_SITUATION_SETS` (đảm bảo 5 câu, 7 Action `A–G`, 7 Goal `I–VII`).
- **Thêm hàng loạt bài tập bằng Skill `/bai-tap`:** Gọi `/bai-tap` trong chat để AI tự động sinh thêm +10 đề Nối tình huống (50 câu), +10 câu cho mỗi dạng Trắc nghiệm (30 câu) và +10 đề Luyện viết ASG, kèm kiểm tra build và deploy.
- **Thêm câu Trắc nghiệm 3 dạng:** Mở `src/data/mcqSituations.ts`, thêm vào `MCQ_TYPE1_ITEMS`, `MCQ_TYPE2_ITEMS` hoặc `MCQ_TYPE3_ITEMS`.
- **Đổi màu / Dark Mode / Hiệu ứng kính Video:** Sửa các biến CSS tại `:root`, `html.dark`, `html.has-video-bg` trong `src/index.css`.
- **Kiểm tra lỗi trước khi xuất bản:**
  ```powershell
  npm run build
  ```

---

## 4. Xuất bản lên GitHub Pages & Vercel

Chi tiết từng lệnh cập nhật nhánh `main`, đẩy bản build sang nhánh `gh-pages` và deploy lên Vercel được ghi đầy đủ trong file [HUONG_DAN_DEPLOY_VA_CHINH_SUA.md](./HUONG_DAN_DEPLOY_VA_CHINH_SUA.md).
