---
name: bai-tap
description: Sinh thêm hàng loạt bài tập mới chuẩn sư phạm cho web Situation English: +10 đề Nối tình huống (50 câu con), +10 câu cho MỖI dạng Trắc nghiệm tình huống (30 câu), và +10 tình huống Luyện viết tự luận ASG, kèm kiểm tra build và cập nhật GitHub Pages + Vercel. Kích hoạt khi người dùng gọi /bai-tap hoặc yêu cầu sinh thêm bài tập mới cho web.
---

# /bai-tap — Quy trình Sinh Hàng Loạt Bài Tập Chuẩn Sư Phạm cho Situation English

Skill này hướng dẫn agent mở rộng ngân hàng bài tập của ứng dụng **Situation English** một cách có hệ thống, đảm bảo **0% trùng lặp kịch bản**, **100% đúng TypeScript contract** trong [src/types/index.ts](file:///D:/WEB%20VIBE%20CODE%20H%E1%BB%8CC%20T%E1%BA%ACP/Situation%20T%E1%BB%B1%20Lu%E1%BA%ADn/web-situation-english-app/src/types/index.ts), kiểm tra build & toàn vẹn dữ liệu bằng Node script, và xuất bản đồng bộ lên GitHub (`main`, `gh-pages`) và Vercel.

---

## Định mức sinh bài tập mỗi lần chạy `/bai-tap`

Mỗi đợt chạy `/bai-tap` bổ sung đúng **4 nhóm dữ liệu mới**:

1. **Nối các tình huống (`MatchSituationSet`):** **+10 đề mới** (mỗi đề 5 câu hỏi con = **+50 câu mới**), mỗi đề có đúng 7 Actions (`A–G`) và 7 Goals (`I–VII`) với 2 cặp nhiễu hợp lý.
2. **Trắc nghiệm tình huống — Dạng 1 (`McqType1Item`):** **+10 câu mới** (tìm lỗi sai `A` / `S` / `G` và viết lại phần sửa).
3. **Trắc nghiệm tình huống — Dạng 2 (`McqType2Item`):** **+10 câu mới** (đánh giá cách xử lý `suitable` / `unsuitable` và viết giải thích).
4. **Trắc nghiệm tình huống — Dạng 3 (`McqType3Item`):** **+10 câu mới** (chọn 2 hoặc 3 `Action`/`Saying` đúng trong 6 phương án `A–F`).
   → Tổng phần Trắc nghiệm: **+30 câu mới** (`+10` cho mỗi dạng).
5. **Luyện viết tự luận ASG (`SituationItem`):** **+10 tình huống mới** (có đáp án mẫu 1 khung hoặc 2 khung, `suggestedVocabIds` và `suggestedPatternIds` hợp lệ).

---

## Bước 1: Khảo sát hiện trạng & Chống trùng lặp (Bắt buộc trước khi sinh)

Trước khi viết bất kỳ bài tập nào, chạy kiểm tra đọc toàn bộ dữ liệu hiện có để xác định:
- **Số lượng hiện tại & ID tiếp theo** của từng mảng:
  - `src/data/matchSituations*.ts` → kiểm tra mảng `MATCH_SITUATION_SETS` (ID dạng `match-set-1`, `match-set-2`, ...; file mở rộng dạng `matchSituationsExtra1.ts`, `matchSituationsExtra2.ts`, ...).
  - `src/data/mcqSituations.ts` → kiểm tra `MCQ_TYPE1_ITEMS` (`mcq-t1-01` / `T1-01`), `MCQ_TYPE2_ITEMS` (`mcq-t2-01` / `T2-01`), `MCQ_TYPE3_ITEMS` (`mcq-t3-01` / `T3-01`).
  - `src/data/situations.ts` → kiểm tra `SITUATION_ITEMS` (ID cuối cùng dạng `prac-15`, `prac-16`... và `code` dạng `Thực hành 16`...).
- **Danh sách tiêu đề & tóm tắt tình huống đã có** (`titleVi`, `promptEn`, `situationEn`) để đảm bảo **0% trùng lặp** tình huống.
- **Danh sách ID từ vựng & mẫu câu hợp lệ**:
  - Đọc `src/data/vocabulary.ts` (`VOCABULARY_ITEMS`) để lấy tập `id` hợp lệ (`distracted`, `disturb`, `participate`, `underlying`, `cheat`, `desperation`, `unprepared`, `disengaged`, `disruptive`, `academic-integrity`, `conflict`, `punctual`, `schedule`, `one-on-one`, `express-concern`, `open-ended`, `clarify`, `reinforce`, `encourage`, `maintain`, `respectful`, `supportive`, `collaborate`, `rubric`, ...).
  - Đọc `src/data/patterns.ts` (`SENTENCE_PATTERNS`) để lấy tập `id` hợp lệ (`act-1`..`act-8`, `say-1`..`say-8`, `goal-1`..`goal-5`, ...).

Gợi ý lệnh PowerShell + Node khảo sát nhanh:

```powershell
node -e "
const fs = require('fs');
const globMatch = fs.readdirSync('src/data').filter(f => f.startsWith('matchSituations') && f.endsWith('.ts'));
let matchIds = [];
for (const f of globMatch) {
  const txt = fs.readFileSync('src/data/' + f, 'utf8');
  matchIds.push(...(txt.match(/id:\s*'match-set-[^']+'/g) || []));
}
const mcq = fs.readFileSync('src/data/mcqSituations.ts', 'utf8');
const sit = fs.readFileSync('src/data/situations.ts', 'utf8');
const voc = fs.readFileSync('src/data/vocabulary.ts', 'utf8');
const pat = fs.readFileSync('src/data/patterns.ts', 'utf8');
console.log({
  matchFiles: globMatch,
  matchSetCount: matchIds.length,
  lastMatchId: matchIds[matchIds.length - 1],
  mcqT1: (mcq.match(/id:\s*'mcq-t1-/g) || []).length,
  mcqT2: (mcq.match(/id:\s*'mcq-t2-/g) || []).length,
  mcqT3: (mcq.match(/id:\s*'mcq-t3-/g) || []).length,
  situations: (sit.match(/^\s*id:\s*'[^']+'/gm) || []).length,
  vocabIds: (voc.match(/id:\s*'([^']+)'/g) || []).map(s => s.slice(5, -1)),
  patternIds: (pat.match(/id:\s*'([^']+)'/g) || []).map(s => s.slice(5, -1)),
});
"
```

---

## Bước 2: Chia việc song song cho 3–4 Subagents (Disjoint File Ownership)

Sử dụng `invoke_subagent` chạy **3 hoặc 4 subagent song song**, mỗi subagent sở hữu **tập file hoàn toàn tách biệt** để không bao giờ ghi đè lẫn nhau:

### Mô hình 4 Subagents (Khuyến nghị để tối ưu tốc độ & độ dài file)
- **Agent A (`Match Situations Batch 1`):**
  - **File sở hữu:** Tạo file mới `src/data/matchSituationsExtra<N>.ts` (ví dụ `matchSituationsExtra1.ts`, hoặc số thứ tự kế tiếp nếu đã có `Extra1`, `Extra2`...).
  - **Nhiệm vụ:** Export 1 mảng `MATCH_SITUATION_SETS_EXTRA_<N>: MatchSituationSet[]` gồm **5 bộ đề** (25 câu con). Không sửa `src/data/matchSituations.ts`.
- **Agent B (`Match Situations Batch 2`):**
  - **File sở hữu:** Tạo file mới `src/data/matchSituationsExtra<N+1>.ts`.
  - **Nhiệm vụ:** Export 1 mảng `MATCH_SITUATION_SETS_EXTRA_<N+1>: MatchSituationSet[]` gồm **5 bộ đề** tiếp theo (25 câu con) với chủ đề khác hoàn toàn Batch 1. Không sửa `src/data/matchSituations.ts`.
- **Agent C (`Classroom MCQ Generator`):**
  - **File sở hữu:** Chỉ sửa `src/data/mcqSituations.ts`.
  - **Nhiệm vụ:** Nối thêm **+10 `McqType1Item`** vào `MCQ_TYPE1_ITEMS`, **+10 `McqType2Item`** vào `MCQ_TYPE2_ITEMS`, và **+10 `McqType3Item`** vào `MCQ_TYPE3_ITEMS` (**30 câu mới**).
- **Agent D (`ASG Essay Situations Generator`):**
  - **File sở hữu:** Chỉ sửa `src/data/situations.ts`.
  - **Nhiệm vụ:** Nối thêm **+10 `SituationItem`** vào `SITUATION_ITEMS` với `suggestedVocabIds` và `suggestedPatternIds` chỉ dùng đúng ID tồn tại trong `vocabulary.ts` và `patterns.ts`.

> **Lưu ý ghép file sau khi Agent A & B xong:** Agent điều phối (coordinator) đọc nhanh export của 2 file mới và spread vào `MATCH_SITUATION_SETS` trong `src/data/matchSituations.ts`:
> ```ts
> import { MATCH_SITUATION_SETS_EXTRA_1 } from './matchSituationsExtra1';
> import { MATCH_SITUATION_SETS_EXTRA_2 } from './matchSituationsExtra2';
> // ... cuối mảng MATCH_SITUATION_SETS:
>   ...MATCH_SITUATION_SETS_EXTRA_1,
>   ...MATCH_SITUATION_SETS_EXTRA_2,
> ```
> *(Nếu dùng 3 subagents thay vì 4, gộp Batch 1 + Batch 2 cho 1 agent tạo file `matchSituationsExtra<N>.ts` chứa cả 10 đề, hoặc 2 file modular tùy dung lượng).*

---

## Bước 3: Chuẩn Sư Phạm & Ràng Buộc Dữ Liệu Bắt Buộc

Mọi subagent sinh nội dung phải tuân thủ nghiêm ngặt các quy tắc sau:

### 3.1. Chủ đề đa dạng (7 `SituationTopic` trong `src/types/index.ts`)
Phân bổ đều cả 7 chủ đề, tránh lặp kịch bản cũ:
- `'Disruption'` (ồn ào, ngắt lời, dùng thiết bị, cười đùa, ném đồ, mất trật tự khi chuyển hoạt động)
- `'Homework'` (nộp trễ, chép bài, lạm dụng AI, làm qua loa, quên tài liệu, hiểu sai đề)
- `'Tardiness'` (đi muộn mãn tính, vào lớp ồn ào, quên dụng cụ, về sớm/nghỉ giữa giờ)
- `'Cheating'` (liếc bài, mang tài liệu, chia sẻ đáp án online, đạo văn dự án)
- `'Grade Dispute'` (khiếu nại điểm nói/viết, so bì bạn bè, xin nâng điểm qua môn, không phục rubric)
- `'Disengagement'` (gục ngủ, im lặng kéo dài, từ chối tham gia hoạt động cặp/nhóm, chán nản sợ sai)
- `'Group Conflict'` (đùn đẩy việc nhóm, cô lập bạn yếu, tranh giành vai trò nhóm trưởng, bất đồng quan điểm)

### 3.2. Chuẩn `MatchSituationSet` (Nối tình huống — 5 câu × 7 Actions × 7 Goals)
- Mỗi đề có `questions` gồm đúng 5 phần tử (`number: 1 | 2 | 3 | 4 | 5`).
- `sourceType: 'generated'`, `badgeVi: 'Bộ đề mở rộng'`.
- `actions` đủ đúng 7 khóa `'A' | 'B' | 'C' | 'D' | 'E' | 'F' | 'G'` (5 đáp án đúng cho 5 câu + 2 phương án nhiễu hợp lý nhưng sai trọng tâm/phản sư phạm).
- `goals` đủ đúng 7 khóa `'I' | 'II' | 'III' | 'IV' | 'V' | 'VI' | 'VII'` (5 đáp án đúng + 2 mục tiêu nhiễu).
- **Xáo trộn phi tuyến tính (Bắt buộc):** Không bao giờ xếp `1→A/I, 2→B/II, 3→C/III, 4→D/IV, 5→E/V`. Phải hoán vị rõ rệt giữa các câu (ví dụ `1→D/IV, 2→G/II, 3→A/VI, 4→F/I, 5→C/V`) và tất cả 5 `correctAction` phải đôi một khác nhau, tất cả 5 `correctGoal` phải đôi một khác nhau.
- Mỗi khóa trong `actions` và `goals` đều có `textEn`, `textVi`, `mismatchNoteVi` giải thích rõ phương án này khớp câu nào hoặc vì sao là phương án nhiễu.
- Mỗi câu hỏi đều có đủ `contextAnalysisVi`, `pedagogicalBehaviorVi`, `whyCorrectVi`, `notableVocab` (2–3 từ kèm **Oxford IPA** `/.../` và `meaningVi`), `notableGrammar` (1–2 cấu trúc kèm `usageVi`).

### 3.3. Chuẩn Trắc nghiệm 3 dạng (`src/data/mcqSituations.ts`)
- **Dạng 1 (`McqType1Item`):**
  - Phân bổ đa dạng `flawedPart: 'A' | 'S' | 'G'` (khoảng 3–4 câu lỗi `A`, 3–4 câu lỗi `S`, 2–3 câu lỗi `G` trong 10 câu).
  - Chỉ đúng **1** phần sai rõ rệt về sư phạm/tính khả thi/lời nói trực tiếp; 2 phần còn lại chuẩn mực.
  - Đủ `flawReasonVi`, `modelCorrectedEn`, `modelExplanationVi`, `notableVocab` (có Oxford IPA `/.../`), `notableGrammar`.
- **Dạng 2 (`McqType2Item`):**
  - Phân bổ cân bằng `verdict: 'suitable' | 'unsuitable'` (ví dụ 4–5 `suitable`, 5–6 `unsuitable`).
  - `teacherHandlingEn` mô tả rõ cách giáo viên đã làm; `sampleExplanationsEn` gồm 2–3 câu mẫu tiếng Anh chuẩn học thuật dùng làm gợi ý viết lý do.
  - Đủ `explanationVi`, `notableVocab` (Oxford IPA), `notableGrammar`.
- **Dạng 3 (`McqType3Item`):**
  - Trộn đều `missingPart: 'action' | 'saying'` và `requiredCount: 2 | 3`.
  - `options` luôn có đủ đúng 6 phần tử `'A' | 'B' | 'C' | 'D' | 'E' | 'F'`.
  - Số phần tử có `isCorrect: true` phải **khớp chính xác** `requiredCount` (`2` hoặc `3`).
  - **Tất cả 6 option (`A–F`) bắt buộc có `reasonVi`** giải thích rõ vì sao Đúng hoặc vì sao Sai.
  - Có `summaryExplanationVi` và `notableVocab` (Oxford IPA).

### 3.4. Chuẩn Luyện viết tự luận ASG (`src/data/situations.ts`)
- `sourceLabel: 'Thực hành bổ sung'`.
- Pha trộn cả `problemCount: 1` (gộp 1 khung `frames` có độ dài 1) và `problemCount: 2` (2 khung `frames` riêng biệt có độ dài 2).
- **Quy tắc ASG bất biến:**
  - `1 vấn đề (+ nguyên nhân tâm lý)` → **1 khung duy nhất** (`frames.length === 1`).
  - `2 vấn đề riêng biệt` → **2 khung riêng biệt** (`frames.length === 2`), mỗi khung có `labelVi` rõ ràng.
  - `saying` luôn là lời nói trực tiếp đặt trong dấu ngoặc kép `"..."`, giọng điệu bình tĩnh, tôn trọng, không công kích cá nhân.
  - `suggestedVocabIds` và `suggestedPatternIds` chỉ chứa các ID có thật trong `vocabulary.ts` và `patterns.ts`.

---

## Bước 4: Kiểm Tra Toàn Vẹn Dữ Liệu & Build (`npm run build`)

Sau khi hoàn tất việc chỉnh sửa dữ liệu, bắt buộc chạy lần lượt 2 bước kiểm tra:

### 4.1. Kiểm tra TypeScript & Production Build
```powershell
npm run build
```
Phải thoát với mã `0` (`tsc -p tsconfig.app.json --noEmit && tsc -p tsconfig.node.json --noEmit && vite build`).

### 4.2. Chạy Node Integrity Check kiểm tra hợp đồng dữ liệu
Chạy script Node (dùng `npx tsx` hoặc `vite` / `esbuild` bundle nhanh hoặc parser TypeScript `typescript` package có sẵn trong `node_modules`) để xác minh toàn bộ file dữ liệu sau khi biên dịch:

```powershell
node --input-type=commonjs -e "
const ts = require('typescript');
const fs = require('fs');
const path = require('path');

function loadTsModule(relPath) {
  const fullPath = path.resolve(relPath);
  const src = fs.readFileSync(fullPath, 'utf8');
  const transpiled = ts.transpileModule(src, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, esModuleInterop: true }
  }).outputText;
  const mod = { exports: {} };
  const fn = new Function('exports', 'require', 'module', '__filename', '__dirname', transpiled);
  const customRequire = (id) => {
    if (id.startsWith('.')) {
      const target = path.resolve(path.dirname(fullPath), id + (id.endsWith('.ts') ? '' : '.ts'));
      if (fs.existsSync(target)) return loadTsModule(path.relative(process.cwd(), target));
    }
    return require(id);
  };
  fn(mod.exports, customRequire, mod, fullPath, path.dirname(fullPath));
  return mod.exports;
}

const { MATCH_SITUATION_SETS } = loadTsModule('src/data/matchSituations.ts');
const { MCQ_TYPE1_ITEMS, MCQ_TYPE2_ITEMS, MCQ_TYPE3_ITEMS } = loadTsModule('src/data/mcqSituations.ts');
const { SITUATION_ITEMS } = loadTsModule('src/data/situations.ts');
const { VOCABULARY_ITEMS } = loadTsModule('src/data/vocabulary.ts');
const { SENTENCE_PATTERNS } = loadTsModule('src/data/patterns.ts');

const vocabSet = new Set(VOCABULARY_ITEMS.map(v => v.id));
const patternSet = new Set(SENTENCE_PATTERNS.map(p => p.id));

const checkUnique = (arr, key, label) => {
  const seen = new Set();
  for (const item of arr) {
    const val = String(item[key]).trim().toLowerCase();
    if (seen.has(val)) throw new Error('Duplicate ' + label + ' ' + key + ': ' + item[key]);
    seen.add(val);
  }
};

checkUnique(MATCH_SITUATION_SETS, 'id', 'MatchSet');
checkUnique(MATCH_SITUATION_SETS, 'titleVi', 'MatchSet');
checkUnique(MCQ_TYPE1_ITEMS, 'id', 'McqT1');
checkUnique(MCQ_TYPE1_ITEMS, 'promptEn', 'McqT1');
checkUnique(MCQ_TYPE2_ITEMS, 'id', 'McqT2');
checkUnique(MCQ_TYPE2_ITEMS, 'situationEn', 'McqT2');
checkUnique(MCQ_TYPE3_ITEMS, 'id', 'McqT3');
checkUnique(MCQ_TYPE3_ITEMS, 'promptEn', 'McqT3');
checkUnique(SITUATION_ITEMS, 'id', 'Situation');
checkUnique(SITUATION_ITEMS, 'promptEn', 'Situation');

for (const s of MATCH_SITUATION_SETS) {
  if (s.questions.length !== 5) throw new Error(s.id + ' must have 5 questions');
  const acts = new Set(s.questions.map(q => q.correctAction));
  const goals = new Set(s.questions.map(q => q.correctGoal));
  if (acts.size !== 5 || goals.size !== 5) throw new Error(s.id + ' has duplicate action/goal answers');
  if (Object.keys(s.actions).length !== 7 || Object.keys(s.goals).length !== 7) throw new Error(s.id + ' must have 7 actions & 7 goals');
  const trivial = s.questions.every((q, idx) => q.correctAction === 'ABCDE'[idx] && q.correctGoal === ['I','II','III','IV','V'][idx]);
  if (trivial) throw new Error(s.id + ' uses trivial unshuffled A-I ordering');
  for (const q of s.questions) {
    for (const v of q.notableVocab) {
      if (!v.ipa.includes('/')) throw new Error(s.id + ' Q' + q.number + ' missing IPA slashes on ' + v.word);
    }
  }
}

for (const q of MCQ_TYPE3_ITEMS) {
  if (q.options.length !== 6) throw new Error(q.id + ' must have 6 options');
  const correctCount = q.options.filter(o => o.isCorrect).length;
  if (correctCount !== q.requiredCount) throw new Error(q.id + ' requiredCount mismatch: ' + correctCount + ' vs ' + q.requiredCount);
  for (const o of q.options) {
    if (!o.reasonVi || !o.reasonVi.trim()) throw new Error(q.id + ' option ' + o.letter + ' missing reasonVi');
  }
}

for (const sit of SITUATION_ITEMS) {
  if (sit.frames.length !== sit.problemCount) throw new Error(sit.id + ' frames length != problemCount');
  for (const vid of sit.suggestedVocabIds) {
    if (!vocabSet.has(vid)) throw new Error(sit.id + ' invalid vocabId: ' + vid);
  }
  for (const pid of sit.suggestedPatternIds) {
    if (!patternSet.has(pid)) throw new Error(sit.id + ' invalid patternId: ' + pid);
  }
}

console.log('INTEGRITY PASS:', {
  matchSets: MATCH_SITUATION_SETS.length,
  matchQuestions: MATCH_SITUATION_SETS.reduce((a, s) => a + s.questions.length, 0),
  mcqT1: MCQ_TYPE1_ITEMS.length,
  mcqT2: MCQ_TYPE2_ITEMS.length,
  mcqT3: MCQ_TYPE3_ITEMS.length,
  situations: SITUATION_ITEMS.length,
});
"
```

---

## Bước 5: Cập Nhật Tài Liệu & Xuất Bản (GitHub + GitHub Pages + Vercel)

Sau khi build và integrity check đều **PASS**:

1. **Cập nhật số liệu thống kê** (tổng số đề Match, tổng số câu con, tổng số câu MCQ mỗi dạng, tổng số tình huống Luyện viết ASG, và tên file `src/data/matchSituationsExtra*.ts` nếu có) trong:
   - [README.md](file:///D:/WEB%20VIBE%20CODE%20H%E1%BB%8CC%20T%E1%BA%ACP/Situation%20T%E1%BB%B1%20Lu%E1%BA%ADn/web-situation-english-app/README.md)
   - [HUONG_DAN_DEPLOY_VA_CHINH_SUA.md](file:///D:/WEB%20VIBE%20CODE%20H%E1%BB%8CC%20T%E1%BA%ACP/Situation%20T%E1%BB%B1%20Lu%E1%BA%ADn/web-situation-english-app/HUONG_DAN_DEPLOY_VA_CHINH_SUA.md)

2. **Push mã nguồn lên `origin main`:**
   ```powershell
   git add .
   git commit -m "Bo sung +10 de Noi tinh huong, +30 cau Trac nghiem va +10 tinh huong ASG"
   git push origin main
   ```

3. **Build và đẩy `dist/` lên nhánh `gh-pages` (GitHub Pages):**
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

4. **Deploy bản mới lên Vercel Production:**
   ```powershell
   vercel --prod --yes
   ```

5. **Báo cáo kết quả cho người dùng:** Liệt kê rõ số lượng bài tập trước/sau từng mục, kết quả `npm run build`, kết quả `INTEGRITY PASS`, và trạng thái cập nhật trên `main`, GitHub Pages, và Vercel.
