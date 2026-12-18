# Hướng dẫn Mở Web Local, Chỉnh sửa & Đưa lên GitHub Pages / Vercel

Tài liệu này hướng dẫn toàn bộ quy trình vận hành, chỉnh sửa và xuất bản web **Situation English** (phiên bản không cần API Key, tích hợp Nối tình huống, Trắc nghiệm 3 dạng, Luyện viết tối giản + Prompt Gemini, Dark Mode và Nền Video 4K).

---

## 1. Cách mở web trên máy tính bằng Microsoft Edge

> **Lưu ý quan trọng:** Không bấm đúp trực tiếp vào file `index.html` (`file:///...`) vì trình duyệt sẽ chặn module JavaScript của React/Vite và chặn Micro (Speaking Lab).

1. **`MO-WEB-BANG-EDGE.bat`** *(1 chạm)*: Bấm đúp để tự động bật `npm run dev` ở cổng `5173` và mở `http://localhost:5173` bằng Microsoft Edge.
2. **`Mo-Web-Local.url`**: Shortcut mở nhanh `http://localhost:5173` khi server đã chạy.

---

## 2. Link Trực tuyến & Cập nhật GitHub Pages / Vercel

- **Repository GitHub:** https://github.com/anhtuan13112007-bit/web-situation-english-app
- **GitHub Pages (Live):** https://anhtuan13112007-bit.github.io/web-situation-english-app/
- **Vercel (Live):** https://web-situation-english-app.vercel.app

### 2.1. Lưu mã nguồn lên nhánh `main`
```powershell
git add .
git commit -m "Cap nhat tinh nang va noi dung moi"
git push origin main
```

### 2.2. Build và cập nhật GitHub Pages (`gh-pages`)
```powershell
npm run build
$tmp = Join-Path $env:TEMP 'wse-gh-pages'
if (Test-Path $tmp) { Remove-Item -Recurse -Force $tmp }
New-Item -ItemType Directory -Path $tmp | Out-Null
Copy-Item -Path 'dist\*' -Destination $tmp -Recurse -Force
New-Item -ItemType File -Path (Join-Path $tmp '.nojekyll') -Force | Out-Null
Push-Location $tmp
git init -b gh-pages
git add .
git commit -m "Update GitHub Pages"
git remote add origin https://github.com/anhtuan13112007-bit/web-situation-english-app.git
git push -f origin gh-pages
Pop-Location
Remove-Item -Recurse -Force $tmp
```

### 2.3. Đưa lên Vercel (Web tĩnh Vite/React)
Vì ứng dụng không còn sử dụng backend API Key, Vercel deploy trực tiếp bản build Vite (`npm run build`, Output Directory: `dist`) mà không cần cấu hình biến môi trường:
```powershell
vercel --prod --yes
```
*(Nếu chưa đăng nhập Vercel CLI trên máy, chạy `vercel login` trước rồi chạy lại lệnh trên, hoặc import repo GitHub trực tiếp tại https://vercel.com).*

---

## 3. Bản đồ Chỉnh sửa Web

### 3.1. Sửa Giao diện, Màu sắc, Dark Mode & Video 4K
| Muốn sửa gì | Mở file nào | Hướng dẫn nhanh |
| :--- | :--- | :--- |
| **Bảng màu Sáng/Tối & Glassmorphism** | `src/index.css` | Chỉnh biến CSS trong `:root` (Light), `html.dark` (Dark Mode) và `html.has-video-bg` (độ mờ kính khi có video nền). |
| **Sidebar trái, Header trên, Tab menu** | `src/components/Layout.tsx` | Chỉnh mảng `NAV_ITEMS`, độ rộng Sidebar (`w-[250px]`), nút ẩn/hiện Sidebar & Header, thẻ `<video>` nền 4K, nút bật Highlight RGB. |
| **Công cụ Highlight RGB toàn web** | `src/components/HighlightManager.tsx` | Tùy chỉnh cơ chế Highlight `CSS.highlights`, màu RGB mặc định, phím chọn nhanh vùng/từ/câu, và lưu `localStorage`. |
| **Hộp thoại Giao diện & Video 4K** | `src/components/AppearanceModal.tsx` | Chỉnh thanh trượt độ tối lớp phủ (`0%–85%`), độ mờ kính (`0px–20px`), hoặc bộ chọn định dạng video. |
| **Lưu trữ Video nền 4K** | `src/utils/videoBgStorage.ts` | Lưu blob video vào IndexedDB (`wse_media_db`); nếu file quá dung lượng lưu trữ vẫn chạy mượt qua `ObjectURL` trong phiên. |

### 3.2. Sửa hoặc Thêm Nội dung Học
Tất cả dữ liệu nằm trong `src/data/`:
1. **Từ vựng Oxford IPA (`src/data/vocabulary.ts`):** Mảng `VOCABULARY_ITEMS`.
2. **Mẫu câu Form Ảnh 4 (`src/data/patterns.ts`):** Mảng `SENTENCE_PATTERNS`.
3. **Ngữ pháp trọng tâm (`src/data/grammar.ts`):** Mảng `GRAMMAR_LESSONS`.
4. **Tình huống Luyện viết ASG (`src/data/situations.ts`):** Mảng `SITUATION_ITEMS` (hiện có **20 tình huống**). Khi thêm mới, giữ đúng ID từ vựng ở `vocabulary.ts` và ID mẫu câu ở `patterns.ts`.
5. **Đề Match the Situation (`src/data/matchSituations.ts`, `matchSituationsExtra1.ts`, `matchSituationsExtra2.ts`):** Mảng `MATCH_SITUATION_SETS` (hiện có **15 đề = 75 câu**). Mỗi đề gồm đúng 5 câu hỏi (`1..5`), 7 Actions (`A–G`), 7 Goals (`I–VII`), kèm `mismatchNoteVi`, `contextAnalysisVi`, `pedagogicalBehaviorVi`, `whyCorrectVi`, `notableVocab`, `notableGrammar`.
6. **Câu hỏi Classroom Situations – Multiple Choices (`src/data/mcqSituations.ts`):**
   - `MCQ_TYPE1_ITEMS` (10 câu Dạng 1: Tìm lỗi sai A/S/G và sửa lại).
   - `MCQ_TYPE2_ITEMS` (10 câu Dạng 2: Đánh giá Suitable / Unsuitable và giải thích).
   - `MCQ_TYPE3_ITEMS` (10 câu Dạng 3: Chọn 2–3 Action/Saying phù hợp trong 6 câu `A–F`).
7. **Skill nội bộ `/bai-tap` (`.agents/skills/bai-tap/SKILL.md`):** Dùng lệnh `/bai-tap` trong Antigravity để tự động sinh thêm +10 đề Nối tình huống, +10 câu mỗi dạng Trắc nghiệm và +10 câu Luyện viết tự luận, kèm build & deploy lên GitHub Pages + Vercel.

### 3.3. Sửa Prompt Gemini
- Prompt cho Dạng 1 & Dạng 2 nằm trong `src/components/ClassroomMcqMode.tsx` (`buildType1GeminiPrompt`, `buildType2GeminiPrompt`).
- Prompt cho Luyện viết tự luận ASG nằm trong `src/components/PracticeWorkspace.tsx` (`geminiPrompt`).

---

## 4. Kiểm tra trước khi Commit / Deploy

Luôn chạy lệnh kiểm tra build & TypeScript trước khi đẩy code:
```powershell
npm run build
```
Lệnh thành công khi báo `built in ...s` và không có lỗi TypeScript.
