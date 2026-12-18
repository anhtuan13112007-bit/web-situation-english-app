import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  ExternalLink,
  GripVertical,
  History,
  Lightbulb,
  Maximize2,
  Minimize2,
  Plus,
  Save,
  Sparkles,
  Trash2,
  Volume2,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { SENTENCE_PATTERNS } from '../data/patterns';
import { SITUATION_ITEMS } from '../data/situations';
import { VOCABULARY_ITEMS } from '../data/vocabulary';
import { PracticeFrame, WritingDraftRecord } from '../types';
import { isSpeechSupported, speakEnglish } from '../utils/speech';

export interface PracticeWorkspaceProps {
  selectedSituationId: string;
  onSelectSituationId: (id: string) => void;
  drafts: WritingDraftRecord[];
  onSaveDraft: (record: WritingDraftRecord) => void;
  onDeleteDraft: (id: string) => void;
  onToggleZenMode?: () => void;
  isZenMode?: boolean;
}

type LayoutMode = 'split' | 'focus-question' | 'focus-answer';
type ReviewTab = 'model' | 'gemini';

const CUSTOM_ID = 'custom-situation';
const EMPTY_FRAME: PracticeFrame = { action: '', saying: '', goal: '' };
const FONT_SIZE_CLASSES = ['text-sm leading-relaxed', 'text-base leading-relaxed', 'text-lg leading-relaxed'] as const;
const FONT_SIZE_LABELS = ['Nhỏ', 'Vừa', 'Lớn'] as const;

function countWords(text: string): number {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).length;
}

function buildGeminiGradingPrompt(params: {
  situationCode?: string;
  situationTitleVi?: string;
  promptEn: string;
  expectedProblemCount: 1 | 2;
  frames: PracticeFrame[];
}): string {
  const { situationCode, situationTitleVi, promptEn, expectedProblemCount, frames } = params;

  const formattedFrames = frames
    .map((frame, index) => {
      const header = frames.length > 1 ? `--- KHUNG ${index + 1} (Vấn đề ${index + 1}) ---` : '--- BÀI LÀM CỦA TÔI ---';
      return [
        header,
        `Action (What would you do?): ${frame.action.trim() || '(Chưa viết)'}`,
        `Saying (What would you say?): ${frame.saying.trim() || '(Chưa viết)'}`,
        `Goal (Why would you do it?): ${frame.goal.trim() || '(Chưa viết)'}`,
      ].join('\n');
    })
    .join('\n\n');

  const situationHeader = situationCode
    ? `${situationCode}${situationTitleVi ? ` — ${situationTitleVi}` : ''}`
    : 'Tình huống tự nhập (Custom Situation)';

  return `Bạn là giảng viên chuyên ngành Sư phạm Tiếng Anh (English for Education / Classroom Management), giàu kinh nghiệm chấm bài tự luận tình huống quản lý lớp học theo chuẩn học thuật và phương pháp Action – Saying – Goal.

Hãy chấm và nhận xét thật chi tiết bài làm của tôi cho tình huống sau:

[THÔNG TIN TÌNH HUỐNG]
- Chủ đề: ${situationHeader}
- Số vấn đề chuẩn cần giải quyết: ${expectedProblemCount} vấn đề (${expectedProblemCount === 2 ? 'yêu cầu tách 2 khung Action – Saying – Goal riêng biệt' : 'gộp thống nhất trong 1 khung Action – Saying – Goal'}).
- Đề bài (Prompt):
"${promptEn.trim()}"

[BÀI LÀM CỦA HỌC VIÊN]
${formattedFrames}

[YÊU CẦU CHẤM BÀI CHI TIẾT THEO 5 TIÊU CHÍ]
Hãy trình bày phản hồi bằng tiếng Việt (giữ nguyên các câu sửa và bài mẫu bằng tiếng Anh), chấm điểm rõ ràng từng tiêu chí và tổng điểm trên thang 10:

1. **Ngữ pháp & Chính tả (Grammar & Mechanics — /2.0 điểm)**:
   - Chỉ ra mọi lỗi chia thì, mạo từ, giới từ, hòa hợp chủ-vị, dấu câu (đặc biệt dấu ngoặc kép cho lời thoại trực tiếp) và chính tả.
2. **Cách đặt câu & Độ tự nhiên (Sentence Structure & Flow — /2.0 điểm)**:
   - Đánh giá tính mạch lạc, cách nối ý (by + V-ing, so that, in order to...), tránh câu rườm rà hoặc dịch từng chữ từ tiếng Việt (word-by-word).
3. **Từ vựng & Văn phong sư phạm (Vocabulary & Academic Tone — /2.0 điểm)**:
   - Đánh giá mức độ dùng từ chuyên ngành quản lý lớp học (ví dụ: underlying reasons, academic integrity, one-on-one, rubric, respectful, supportive...), giọng văn bình tĩnh, không phán xét.
4. **Sự phù hợp trong cách ứng xử và lời nói với học sinh (Pedagogical Appropriateness & Direct Speech — /2.0 điểm)**:
   - Hành động (Action) có thực tế, tôn trọng thể diện học sinh (riêng tư vs trước lớp) và giải quyết tận gốc không?
   - Lời nói (Saying) có dùng Direct Speech trong dấu ngoặc kép, thấu cảm, dùng ngôi I/you/we và câu hỏi mở hợp lý không?
5. **Đúng cấu trúc Action – Saying – Goal (1 vs 2 vấn đề — /2.0 điểm)**:
   - Kiểm tra xem bài viết có tách đúng số vấn đề (${expectedProblemCount} khung) và tách bạch rõ ràng Action (làm gì, khi nào, ở đâu) – Saying (nói nguyên văn gì) – Goal (mục đích sư phạm là gì) không.

[ĐẦU RA MONG MUỐN]
- **Bảng điểm chi tiết**: Điểm từng tiêu chí (/2.0) + **Tổng điểm (/10)**.
- **Sửa lỗi từng câu (Line-by-line Correction)**: Ghi rõ [Câu gốc] -> [Câu sửa tự nhiên] + [Giải thích ngắn gọn].
- **Gợi ý bản nâng cấp trình độ C1 (Model Upgrade)**: Viết lại hoàn chỉnh theo đúng form Action – Saying – Goal (${expectedProblemCount} khung) dựa trên ý tưởng của tôi nhưng nâng cấp từ vựng và cấu trúc lên mức C1 tự nhiên, chuẩn sư phạm.`;
}

export const PracticeWorkspace: React.FC<PracticeWorkspaceProps> = ({
  selectedSituationId,
  onSelectSituationId,
  drafts,
  onSaveDraft,
  onDeleteDraft,
  onToggleZenMode,
  isZenMode = false,
}) => {
  const activeSituation = useMemo(
    () => SITUATION_ITEMS.find((s) => s.id === selectedSituationId) ?? null,
    [selectedSituationId]
  );

  const isCustom = selectedSituationId === CUSTOM_ID || !activeSituation;

  const [customPrompt, setCustomPrompt] = useState(
    'During a pair-work activity, one student refuses to speak English and switches to Vietnamese while chatting off-topic. What should you do?'
  );
  const [customProblemCount, setCustomProblemCount] = useState<1 | 2>(1);

  const [frames, setFrames] = useState<PracticeFrame[]>([{ ...EMPTY_FRAME }]);
  const [activeFrameIdx, setActiveFrameIdx] = useState<0 | 1>(0);
  const [showBothFrames, setShowBothFrames] = useState<boolean>(false);
  const [showTranslation, setShowTranslation] = useState(false);
  const [showHints, setShowHints] = useState(false);
  const [showHistory, setShowHistory] = useState(false);

  // Resizable & zoomable pane state
  const [layoutMode, setLayoutMode] = useState<LayoutMode>('split');
  const [splitPercent, setSplitPercent] = useState<number>(50);
  const [isDraggingSplit, setIsDraggingSplit] = useState(false);
  const [questionFontIdx, setQuestionFontIdx] = useState<number>(1);
  const [answerFontIdx, setAnswerFontIdx] = useState<number>(1);

  // Review Card state (Model Comparison + Gemini Prompt)
  const [showReviewCard, setShowReviewCard] = useState(false);
  const [reviewTab, setReviewTab] = useState<ReviewTab>('model');
  const [draftSavedNotice, setDraftSavedNotice] = useState(false);
  const [copiedPrompt, setCopiedPrompt] = useState(false);

  const splitContainerRef = useRef<HTMLDivElement | null>(null);
  const reviewSectionRef = useRef<HTMLDivElement | null>(null);
  const pendingDraftLoadRef = useRef<{
    situationId: string;
    frames: PracticeFrame[];
    promptEn: string;
  } | null>(null);

  // Sync frame count when switching situations (unless loading a saved draft)
  useEffect(() => {
    setActiveFrameIdx(0);
    const pending = pendingDraftLoadRef.current;
    if (pending && pending.situationId === selectedSituationId) {
      setFrames(pending.frames.length > 0 ? pending.frames.map((f) => ({ ...f })) : [{ ...EMPTY_FRAME }]);
      if (selectedSituationId === CUSTOM_ID && pending.promptEn.trim()) {
        setCustomPrompt(pending.promptEn);
        setCustomProblemCount(pending.frames.length >= 2 ? 2 : 1);
      }
      pendingDraftLoadRef.current = null;
      return;
    }

    setShowReviewCard(false);
    setCopiedPrompt(false);
    if (activeSituation?.problemCount === 2) {
      setFrames([{ ...EMPTY_FRAME }, { ...EMPTY_FRAME }]);
    } else {
      setFrames([{ ...EMPTY_FRAME }]);
    }
  }, [selectedSituationId, activeSituation?.problemCount]);

  // Handle mouse dragging for the horizontal split divider
  useEffect(() => {
    if (!isDraggingSplit) return;

    const handleMouseMove = (event: MouseEvent) => {
      const container = splitContainerRef.current;
      if (!container) return;
      const rect = container.getBoundingClientRect();
      if (rect.width <= 0) return;
      const rawPercent = ((event.clientX - rect.left) / rect.width) * 100;
      const clamped = Math.min(68, Math.max(32, rawPercent));
      setSplitPercent(Math.round(clamped * 10) / 10);
    };

    const handleMouseUp = () => {
      setIsDraggingSplit(false);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDraggingSplit]);

  const suggestedVocab = useMemo(() => {
    if (!activeSituation) return VOCABULARY_ITEMS.slice(0, 8);
    return VOCABULARY_ITEMS.filter((v) => activeSituation.suggestedVocabIds.includes(v.id));
  }, [activeSituation]);

  const suggestedPatterns = useMemo(() => {
    if (!activeSituation) return SENTENCE_PATTERNS.slice(0, 6);
    return SENTENCE_PATTERNS.filter((p) => activeSituation.suggestedPatternIds.includes(p.id));
  }, [activeSituation]);

  const promptEn = isCustom ? customPrompt : activeSituation.promptEn;
  const expectedProblemCount: 1 | 2 = isCustom ? customProblemCount : activeSituation.problemCount;

  const hasAnyWrittenContent = useMemo(
    () => frames.some((f) => Boolean(f.action.trim() || f.saying.trim() || f.goal.trim())),
    [frames]
  );

  const geminiPromptText = useMemo(
    () =>
      buildGeminiGradingPrompt({
        situationCode: isCustom ? undefined : activeSituation.code,
        situationTitleVi: isCustom ? undefined : activeSituation.titleVi,
        promptEn,
        expectedProblemCount,
        frames,
      }),
    [isCustom, activeSituation, promptEn, expectedProblemCount, frames]
  );

  const updateFrameField = (frameIdx: number, field: keyof PracticeFrame, value: string) => {
    setFrames((prev) => prev.map((f, idx) => (idx === frameIdx ? { ...f, [field]: value } : f)));
  };

  const handleAddSecondFrame = () => {
    if (frames.length < 2) {
      setFrames((prev) => [...prev, { ...EMPTY_FRAME }]);
      setActiveFrameIdx(1);
    }
  };

  const handleRemoveSecondFrame = () => {
    if (frames.length > 1) {
      setFrames((prev) => prev.slice(0, 1));
      setActiveFrameIdx(0);
    }
  };

  const handleSaveCurrentDraft = () => {
    const record: WritingDraftRecord = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      createdAt: new Date().toISOString(),
      situationId: isCustom ? CUSTOM_ID : activeSituation.id,
      situationTitle: isCustom
        ? 'Tình huống tự nhập'
        : `${activeSituation.code}: ${activeSituation.titleVi}`,
      promptEn,
      frames: frames.map((f) => ({ ...f })),
    };
    onSaveDraft(record);
    setDraftSavedNotice(true);
    window.setTimeout(() => setDraftSavedNotice(false), 2200);
  };

  const handleLoadDraft = (draft: WritingDraftRecord) => {
    setActiveFrameIdx(0);
    if (draft.situationId !== selectedSituationId) {
      pendingDraftLoadRef.current = {
        situationId: draft.situationId,
        frames: draft.frames,
        promptEn: draft.promptEn,
      };
      onSelectSituationId(draft.situationId);
    } else {
      setFrames(
        draft.frames.length > 0 ? draft.frames.map((f) => ({ ...f })) : [{ ...EMPTY_FRAME }]
      );
      if (isCustom && draft.promptEn.trim()) {
        setCustomPrompt(draft.promptEn);
        setCustomProblemCount(draft.frames.length >= 2 ? 2 : 1);
      }
    }
    setShowHistory(false);
  };

  const handleOpenReview = () => {
    setShowReviewCard(true);
    if (isCustom) {
      setReviewTab('gemini');
    } else if (!hasAnyWrittenContent) {
      setReviewTab('model');
    }
    window.requestAnimationFrame(() => {
      reviewSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  const handleCopyPrompt = async () => {
    try {
      await navigator.clipboard.writeText(geminiPromptText);
      setCopiedPrompt(true);
      window.setTimeout(() => setCopiedPrompt(false), 2500);
    } catch {
      // Fallback for restricted clipboard contexts
      const textarea = document.createElement('textarea');
      textarea.value = geminiPromptText;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopiedPrompt(true);
      window.setTimeout(() => setCopiedPrompt(false), 2500);
    }
  };

  const toggleQuestionFocus = () => {
    setLayoutMode((prev) => (prev === 'focus-question' ? 'split' : 'focus-question'));
  };

  const toggleAnswerFocus = () => {
    setLayoutMode((prev) => (prev === 'focus-answer' ? 'split' : 'focus-answer'));
  };

  return (
    <div className="space-y-4 sm:space-y-5">
      {/* 1. Top Control Bar */}
      <div className="bg-white/95 dark:bg-slate-900/90 backdrop-blur-sm rounded-2xl border border-[#E2E8F0] dark:border-slate-700/80 p-4 sm:p-5 shadow-xs flex flex-wrap items-end justify-between gap-3">
        <div className="flex-1 min-w-[250px] space-y-1.5">
          <label
            htmlFor="practice-situation-select"
            className="text-xs font-bold uppercase tracking-wider text-[#475569] dark:text-slate-400 block"
          >
            Chọn tình huống luyện tập ({SITUATION_ITEMS.length} tình huống)
          </label>
          <select
            id="practice-situation-select"
            value={selectedSituationId}
            onChange={(e) => onSelectSituationId(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-[#E2E8F0] dark:border-slate-700 bg-[#F5F7FA] dark:bg-slate-800/80 text-sm font-semibold text-[#1B365D] dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#2E6B9E]"
          >
            {SITUATION_ITEMS.map((sit) => (
              <option key={sit.id} value={sit.id}>
                [{sit.code}] ({sit.problemCount} vấn đề) — {sit.titleVi}
              </option>
            ))}
            <option value={CUSTOM_ID}>+ Tự nhập tình huống của riêng bạn</option>
          </select>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setShowHistory((prev) => !prev)}
            className={`inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm font-semibold transition cursor-pointer ${
              showHistory
                ? 'bg-[#DBEAFE]/60 dark:bg-blue-950/60 border-[#2E6B9E] text-[#1B365D] dark:text-blue-200'
                : 'border-[#E2E8F0] dark:border-slate-700 bg-white dark:bg-slate-800/80 hover:bg-slate-50 dark:hover:bg-slate-800 text-[#1B365D] dark:text-slate-200'
            }`}
          >
            <History className="w-4 h-4 text-[#2E6B9E] dark:text-sky-400" />
            Lịch sử bài viết ({drafts.length})
          </button>

          {onToggleZenMode && (
            <button
              type="button"
              onClick={onToggleZenMode}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm font-semibold transition cursor-pointer ${
                isZenMode
                  ? 'bg-[#1B365D] text-white border-[#1B365D] dark:bg-sky-600 dark:border-sky-500'
                  : 'border-[#E2E8F0] dark:border-slate-700 bg-white dark:bg-slate-800/80 hover:bg-slate-50 dark:hover:bg-slate-800 text-[#1B365D] dark:text-slate-200'
              }`}
              title="Ẩn thanh điều hướng để tập trung tối đa vào bài viết"
            >
              {isZenMode ? (
                <>
                  <Minimize2 className="w-4 h-4" /> Thoát tập trung
                </>
              ) : (
                <>
                  <Maximize2 className="w-4 h-4 text-[#2E6B9E] dark:text-sky-400" /> Tập trung tối đa
                </>
              )}
            </button>
          )}
        </div>
      </div>

      {/* Saved Local Drafts Drawer */}
      {showHistory && (
        <div className="bg-white/95 dark:bg-slate-900/90 rounded-2xl border border-[#E2E8F0] dark:border-slate-700/80 p-5 shadow-xs space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h4 className="font-bold text-[#1B365D] dark:text-slate-100 text-sm">
              Lịch sử bài viết đã lưu
            </h4>
            <span className="text-xs text-[#475569] dark:text-slate-400">
              Lưu cục bộ trong trình duyệt
            </span>
          </div>

          {drafts.length === 0 ? (
            <p className="text-sm text-[#475569] dark:text-slate-400">
              Chưa có bản nháp nào được lưu. Bấm &ldquo;Lưu nháp&rdquo; ở khung bài làm để lưu bài viết của bạn.
            </p>
          ) : (
            <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
              {drafts.map((rec) => {
                const totalWords = rec.frames.reduce(
                  (acc, f) => acc + countWords(f.action) + countWords(f.saying) + countWords(f.goal),
                  0
                );
                return (
                  <div
                    key={rec.id}
                    className="p-3.5 rounded-xl bg-[#F5F7FA] dark:bg-slate-800/70 border border-[#E2E8F0] dark:border-slate-700 flex flex-wrap items-center justify-between gap-3"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="px-2 py-0.5 rounded-md bg-[#1B365D] dark:bg-sky-700 text-white text-[11px] font-bold">
                          {rec.frames.length} khung • {totalWords} từ
                        </span>
                        <span className="text-xs font-semibold text-[#1B365D] dark:text-slate-100 truncate">
                          {rec.situationTitle}
                        </span>
                      </div>
                      <p className="text-xs text-[#475569] dark:text-slate-400 mt-1">
                        {new Date(rec.createdAt).toLocaleString('vi-VN')}
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleLoadDraft(rec)}
                        className="px-3 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-[#E2E8F0] dark:border-slate-600 hover:bg-[#DBEAFE] dark:hover:bg-slate-700 text-xs font-semibold text-[#1B365D] dark:text-slate-100 cursor-pointer"
                      >
                        Nạp vào khung viết
                      </button>
                      <button
                        type="button"
                        onClick={() => onDeleteDraft(rec.id)}
                        className="p-1.5 rounded-lg text-[#B91C1C] dark:text-rose-400 hover:bg-[#FEE2E2] dark:hover:bg-rose-950/60 cursor-pointer"
                        title="Xóa bản nháp"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* 2. Top Collapsible "Gợi ý Từ vựng & Mẫu câu" Bar */}
      <div className="bg-white/95 dark:bg-slate-900/90 rounded-2xl border border-[#E2E8F0] dark:border-slate-700/80 shadow-xs overflow-hidden">
        <button
          type="button"
          onClick={() => setShowHints((prev) => !prev)}
          className="w-full px-5 py-3 flex items-center justify-between text-left bg-[#F5F7FA]/80 dark:bg-slate-800/60 hover:bg-[#F5F7FA] dark:hover:bg-slate-800 transition cursor-pointer"
        >
          <span className="flex items-center gap-2 text-xs sm:text-sm font-bold text-[#1B365D] dark:text-slate-100">
            <Lightbulb className="w-4 h-4 text-[#B45309] dark:text-amber-400" />
            Gợi ý Từ vựng & Mẫu câu
            <span className="text-[11px] font-medium text-[#475569] dark:text-slate-400 hidden sm:inline">
              ({suggestedVocab.length} từ vựng • {suggestedPatterns.length} mẫu câu phù hợp)
            </span>
          </span>
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#2E6B9E] dark:text-sky-400">
            {showHints ? 'Thu gọn' : 'Mở gợi ý'}
            {showHints ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </span>
        </button>

        {showHints && (
          <div className="p-4 sm:p-5 border-t border-[#E2E8F0] dark:border-slate-700/80 space-y-4">
            <div className="space-y-2">
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#475569] dark:text-slate-400">
                Từ vựng gợi ý (kèm IPA & nghĩa)
              </div>
              <div className="flex flex-wrap gap-2">
                {suggestedVocab.map((v) => (
                  <div
                    key={v.id}
                    className="px-3 py-1.5 rounded-xl bg-[#F5F7FA] dark:bg-slate-800/80 border border-[#E2E8F0] dark:border-slate-700 text-xs flex flex-wrap items-center gap-1.5"
                  >
                    <strong className="text-[#1B365D] dark:text-slate-100">{v.word}</strong>
                    <span className="ipa-text text-[11px] text-[#2E6B9E] dark:text-sky-400">
                      {v.ipaBrE}
                    </span>
                    <span className="text-[#475569] dark:text-slate-400">— {v.meaningVi}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#475569] dark:text-slate-400">
                Mẫu câu chuẩn Action – Saying – Goal
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-2.5">
                {suggestedPatterns.map((p) => (
                  <div
                    key={p.id}
                    className="p-3 rounded-xl bg-[#F5F7FA]/80 dark:bg-slate-800/60 border border-[#E2E8F0] dark:border-slate-700 text-xs space-y-1"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`font-bold uppercase text-[10px] px-1.5 py-0.5 rounded ${
                          p.category === 'action'
                            ? 'bg-[#DBEAFE] text-[#1D4ED8] dark:bg-blue-950/70 dark:text-blue-300'
                            : p.category === 'saying'
                              ? 'bg-[#FEF3C7] text-[#B45309] dark:bg-amber-950/70 dark:text-amber-300'
                              : 'bg-[#DCFCE7] text-[#15803D] dark:bg-emerald-950/70 dark:text-emerald-300'
                        }`}
                      >
                        {p.category}
                      </span>
                      <span className="text-[11px] text-[#475569] dark:text-slate-400 truncate">
                        {p.groupVi}
                      </span>
                    </div>
                    <p className="text-[#1F2933] dark:text-slate-200 font-medium leading-relaxed">
                      {p.template}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Quick switcher when in single-pane focus mode */}
      {layoutMode !== 'split' && (
        <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 rounded-xl bg-[#DBEAFE]/40 dark:bg-slate-800/80 border border-blue-200/80 dark:border-slate-700 text-xs">
          <span className="font-semibold text-[#1B365D] dark:text-slate-200">
            Đang ở chế độ mở rộng:{' '}
            {layoutMode === 'focus-question' ? 'Khung Đề bài' : 'Khung Bài làm'}
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() =>
                setLayoutMode(layoutMode === 'focus-question' ? 'focus-answer' : 'focus-question')
              }
              className="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-900 border border-[#E2E8F0] dark:border-slate-600 font-semibold text-[#2E6B9E] dark:text-sky-400 hover:bg-slate-50 cursor-pointer"
            >
              {layoutMode === 'focus-question' ? 'Chuyển sang Khung Bài làm' : 'Chuyển sang Khung Đề bài'}
            </button>
            <button
              type="button"
              onClick={() => setLayoutMode('split')}
              className="px-2.5 py-1 rounded-lg bg-[#1B365D] dark:bg-sky-600 text-white font-semibold cursor-pointer"
            >
              Hiện lại 2 khung song song
            </button>
          </div>
        </div>
      )}

      {/* 3. Resizable & Zoomable Question + Answer Split Workspace */}
      <div
        ref={splitContainerRef}
        className={`flex flex-col lg:flex-row items-stretch gap-4 lg:gap-0 ${
          isDraggingSplit ? 'select-none' : ''
        }`}
      >
        {/* Question Card */}
        {layoutMode !== 'focus-answer' && (
          <div
            style={
              layoutMode === 'split'
                ? { width: undefined, flexBasis: `${splitPercent}%` }
                : undefined
            }
            className={`w-full ${
              layoutMode === 'split' ? 'lg:pr-2 lg:shrink-0 lg:grow-0' : 'lg:w-full'
            }`}
          >
            <div className="h-full bg-white/95 dark:bg-slate-900/90 rounded-2xl border border-[#E2E8F0] dark:border-slate-700/80 p-5 sm:p-6 shadow-xs flex flex-col gap-4">
              {/* Question Header + Individual Zoom/Expand Controls */}
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#E2E8F0] dark:border-slate-700/80">
                <div className="flex items-center gap-2 flex-wrap">
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-xs font-bold border ${
                      expectedProblemCount === 2
                        ? 'bg-[#FEF3C7] text-[#B45309] border-amber-200 dark:bg-amber-950/50 dark:text-amber-300 dark:border-amber-800/70'
                        : 'bg-[#DCFCE7] text-[#15803D] border-emerald-200 dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-800/70'
                    }`}
                  >
                    {expectedProblemCount === 2
                      ? '2 Vấn đề → Viết 2 Khung'
                      : '1 Vấn đề → Viết 1 Khung'}
                  </span>
                  {!isCustom && (
                    <span className="text-xs font-semibold text-[#2E6B9E] dark:text-sky-400">
                      {activeSituation.topic}
                    </span>
                  )}
                </div>

                {/* Individual Zoom + Width Controls */}
                <div className="flex items-center gap-1.5">
                  <div className="inline-flex items-center rounded-lg border border-[#E2E8F0] dark:border-slate-700 bg-[#F5F7FA] dark:bg-slate-800/80 p-0.5">
                    <button
                      type="button"
                      disabled={questionFontIdx === 0}
                      onClick={() => setQuestionFontIdx((prev) => Math.max(0, prev - 1))}
                      className="inline-flex items-center gap-0.5 px-2 py-1 rounded-md text-[11px] font-bold text-[#1B365D] dark:text-slate-200 hover:bg-white dark:hover:bg-slate-700 disabled:opacity-40 cursor-pointer"
                      title="Thu nhỏ cỡ chữ đề bài"
                    >
                      <ZoomOut className="w-3 h-3" /> A-
                    </button>
                    <span className="px-1.5 text-[10px] font-semibold text-[#475569] dark:text-slate-400">
                      {FONT_SIZE_LABELS[questionFontIdx]}
                    </span>
                    <button
                      type="button"
                      disabled={questionFontIdx === FONT_SIZE_CLASSES.length - 1}
                      onClick={() =>
                        setQuestionFontIdx((prev) =>
                          Math.min(FONT_SIZE_CLASSES.length - 1, prev + 1)
                        )
                      }
                      className="inline-flex items-center gap-0.5 px-2 py-1 rounded-md text-[11px] font-bold text-[#1B365D] dark:text-slate-200 hover:bg-white dark:hover:bg-slate-700 disabled:opacity-40 cursor-pointer"
                      title="Phóng to cỡ chữ đề bài"
                    >
                      <ZoomIn className="w-3 h-3" /> A+
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={toggleQuestionFocus}
                    className="hidden lg:inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-[#E2E8F0] dark:border-slate-700 bg-[#F5F7FA] dark:bg-slate-800/80 hover:bg-[#DBEAFE]/50 dark:hover:bg-slate-700 text-[11px] font-semibold text-[#1B365D] dark:text-slate-200 cursor-pointer"
                    title={
                      layoutMode === 'focus-question' ? 'Thu nhỏ về 2 khung' : 'Phóng to khung đề bài'
                    }
                  >
                    {layoutMode === 'focus-question' ? (
                      <>
                        <Minimize2 className="w-3.5 h-3.5" /> Thu nhỏ
                      </>
                    ) : (
                      <>
                        <Maximize2 className="w-3.5 h-3.5" /> Phóng to khung
                      </>
                    )}
                  </button>
                </div>
              </div>

              {isCustom ? (
                <div className="space-y-3">
                  <textarea
                    rows={5}
                    value={customPrompt}
                    onChange={(e) => setCustomPrompt(e.target.value)}
                    placeholder="Nhập đề bài tình huống bằng tiếng Anh..."
                    className={`w-full min-h-[140px] resize-y p-3.5 rounded-xl border border-[#E2E8F0] dark:border-slate-700 bg-[#F5F7FA]/70 dark:bg-slate-800/60 text-[#1F2933] dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#2E6B9E] ${FONT_SIZE_CLASSES[questionFontIdx]}`}
                  />
                  <div className="flex items-center gap-2 text-xs">
                    <span className="font-semibold text-[#475569] dark:text-slate-400">
                      Số vấn đề dự kiến:
                    </span>
                    {([1, 2] as const).map((num) => (
                      <button
                        key={num}
                        type="button"
                        onClick={() => setCustomProblemCount(num)}
                        className={`px-2.5 py-1 rounded-md border font-semibold cursor-pointer ${
                          customProblemCount === num
                            ? 'bg-[#1B365D] text-white border-[#1B365D] dark:bg-sky-600 dark:border-sky-500'
                            : 'bg-[#F5F7FA] dark:bg-slate-800 text-[#475569] dark:text-slate-300 border-[#E2E8F0] dark:border-slate-700'
                        }`}
                      >
                        {num} Problem
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="space-y-3.5 flex-1 flex flex-col">
                  {/* Resizable prompt container */}
                  <div className="min-h-[140px] resize-y overflow-auto p-4 rounded-xl bg-[#F5F7FA]/80 dark:bg-slate-800/60 border border-[#E2E8F0] dark:border-slate-700/80 flex items-start justify-between gap-3">
                    <p
                      className={`text-[#1F2933] dark:text-slate-100 font-medium ${FONT_SIZE_CLASSES[questionFontIdx]}`}
                    >
                      {activeSituation.promptEn}
                    </p>
                    {isSpeechSupported() && (
                      <button
                        type="button"
                        onClick={() => speakEnglish(activeSituation.promptEn, 'en-GB')}
                        className="p-2 rounded-lg bg-white dark:bg-slate-900 border border-[#E2E8F0] dark:border-slate-700 text-[#2E6B9E] dark:text-sky-400 hover:bg-[#DBEAFE] dark:hover:bg-slate-700 shrink-0 cursor-pointer"
                        title="Nghe đề bài"
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>

                  <p className="text-xs text-[#475569] dark:text-slate-300 bg-[#F5F7FA] dark:bg-slate-800/50 p-3 rounded-xl border border-[#E2E8F0] dark:border-slate-700/80 leading-relaxed">
                    {activeSituation.problemNoteVi}
                  </p>

                  <div>
                    <button
                      type="button"
                      onClick={() => setShowTranslation((prev) => !prev)}
                      className="text-xs font-semibold text-[#2E6B9E] dark:text-sky-400 hover:underline cursor-pointer"
                    >
                      {showTranslation ? 'Ẩn bản dịch tiếng Việt' : 'Hiện bản dịch tiếng Việt'}
                    </button>

                    {showTranslation && (
                      <p
                        className={`mt-2 text-[#475569] dark:text-slate-300 border-t border-[#E2E8F0] dark:border-slate-700/80 pt-2.5 ${FONT_SIZE_CLASSES[questionFontIdx]}`}
                      >
                        {activeSituation.promptVi}
                      </p>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Draggable Center Divider Handle (Desktop split mode only) */}
        {layoutMode === 'split' && (
          <div
            role="separator"
            aria-orientation="vertical"
            aria-label="Kéo để thay đổi độ rộng hai khung"
            title="Kéo sang trái/phải để điều chỉnh độ rộng hai khung (nhấp đúp để đặt lại 50/50)"
            onMouseDown={(e) => {
              e.preventDefault();
              setIsDraggingSplit(true);
            }}
            onDoubleClick={() => setSplitPercent(50)}
            className="hidden lg:flex w-3 shrink-0 items-center justify-center cursor-col-resize group"
          >
            <div
              className={`w-1.5 h-20 rounded-full flex items-center justify-center transition-colors ${
                isDraggingSplit
                  ? 'bg-[#2E6B9E] dark:bg-sky-400'
                  : 'bg-[#CBD5E1] dark:bg-slate-700 group-hover:bg-[#2E6B9E] dark:group-hover:bg-sky-400'
              }`}
            >
              <GripVertical className="w-3 h-3 text-white opacity-90" />
            </div>
          </div>
        )}

        {/* Answer Card */}
        {layoutMode !== 'focus-question' && (
          <div
            style={
              layoutMode === 'split'
                ? { width: undefined, flexBasis: `${100 - splitPercent}%` }
                : undefined
            }
            className={`w-full ${
              layoutMode === 'split' ? 'lg:pl-2 lg:flex-1 lg:min-w-0' : 'lg:w-full'
            }`}
          >
            <div className="bg-white/95 dark:bg-slate-900/90 rounded-2xl border border-[#E2E8F0] dark:border-slate-700/80 p-5 sm:p-6 shadow-xs space-y-5">
              {/* Answer Header + Individual Zoom/Expand Controls */}
              <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#E2E8F0] dark:border-slate-700/80">
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-[#1B365D] dark:text-slate-100">
                    Bài làm theo Form Action – Saying – Goal
                  </h3>
                  <p className="text-xs text-[#475569] dark:text-slate-400">
                    Không gian viết tập trung • Tự do kéo giãn kích thước khung nhập
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  <div className="inline-flex items-center rounded-lg border border-[#E2E8F0] dark:border-slate-700 bg-[#F5F7FA] dark:bg-slate-800/80 p-0.5">
                    <button
                      type="button"
                      disabled={answerFontIdx === 0}
                      onClick={() => setAnswerFontIdx((prev) => Math.max(0, prev - 1))}
                      className="inline-flex items-center gap-0.5 px-2 py-1 rounded-md text-[11px] font-bold text-[#1B365D] dark:text-slate-200 hover:bg-white dark:hover:bg-slate-700 disabled:opacity-40 cursor-pointer"
                      title="Thu nhỏ cỡ chữ bài làm"
                    >
                      <ZoomOut className="w-3 h-3" /> A-
                    </button>
                    <span className="px-1.5 text-[10px] font-semibold text-[#475569] dark:text-slate-400">
                      {FONT_SIZE_LABELS[answerFontIdx]}
                    </span>
                    <button
                      type="button"
                      disabled={answerFontIdx === FONT_SIZE_CLASSES.length - 1}
                      onClick={() =>
                        setAnswerFontIdx((prev) =>
                          Math.min(FONT_SIZE_CLASSES.length - 1, prev + 1)
                        )
                      }
                      className="inline-flex items-center gap-0.5 px-2 py-1 rounded-md text-[11px] font-bold text-[#1B365D] dark:text-slate-200 hover:bg-white dark:hover:bg-slate-700 disabled:opacity-40 cursor-pointer"
                      title="Phóng to cỡ chữ bài làm"
                    >
                      <ZoomIn className="w-3 h-3" /> A+
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={toggleAnswerFocus}
                    className="hidden lg:inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-[#E2E8F0] dark:border-slate-700 bg-[#F5F7FA] dark:bg-slate-800/80 hover:bg-[#DBEAFE]/50 dark:hover:bg-slate-700 text-[11px] font-semibold text-[#1B365D] dark:text-slate-200 cursor-pointer"
                    title={
                      layoutMode === 'focus-answer' ? 'Thu nhỏ về 2 khung' : 'Phóng to khung bài làm'
                    }
                  >
                    {layoutMode === 'focus-answer' ? (
                      <>
                        <Minimize2 className="w-3.5 h-3.5" /> Thu nhỏ
                      </>
                    ) : (
                      <>
                        <Maximize2 className="w-3.5 h-3.5" /> Phóng to khung
                      </>
                    )}
                  </button>

                  {frames.length < 2 ? (
                    <button
                      type="button"
                      onClick={handleAddSecondFrame}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-[#2E6B9E] dark:border-sky-500 text-[#2E6B9E] dark:text-sky-400 hover:bg-[#DBEAFE]/40 dark:hover:bg-sky-950/40 text-xs font-semibold cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" /> Thêm Khung 2
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={handleRemoveSecondFrame}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-red-200 dark:border-rose-800 text-[#B91C1C] dark:text-rose-400 hover:bg-[#FEE2E2]/50 dark:hover:bg-rose-950/40 text-xs font-semibold cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" /> Xóa Khung 2
                    </button>
                  )}
                </div>
              </div>

              {/* 2-Frame Switcher Bar (when 2 frames exist) */}
              {frames.length === 2 && (
                <div className="p-3 rounded-xl bg-[#F5F7FA]/90 dark:bg-slate-800/70 border border-[#E2E8F0] dark:border-slate-700/80 space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    {/* Prominent 1-click Switch Button */}
                    <button
                      type="button"
                      onClick={() => {
                        setActiveFrameIdx(activeFrameIdx === 0 ? 1 : 0);
                        if (showBothFrames) setShowBothFrames(false);
                      }}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1B365D] hover:bg-[#2E6B9E] dark:bg-sky-600 dark:hover:bg-sky-500 text-white text-xs font-bold shadow-xs transition cursor-pointer"
                    >
                      {activeFrameIdx === 0 ? (
                        <>
                          Chuyển sang Khung 2
                          <ArrowRight className="w-3.5 h-3.5" />
                        </>
                      ) : (
                        <>
                          <ArrowLeft className="w-3.5 h-3.5" />
                          Quay lại Khung 1
                        </>
                      )}
                    </button>

                    {/* View Mode Toggle Pill */}
                    <div className="inline-flex items-center rounded-lg border border-[#E2E8F0] dark:border-slate-700 bg-white dark:bg-slate-900 p-0.5">
                      <button
                        type="button"
                        onClick={() => setShowBothFrames(false)}
                        className={`px-2.5 py-1 rounded-md text-[11px] font-semibold transition cursor-pointer ${
                          !showBothFrames
                            ? 'bg-[#DBEAFE] text-[#1D4ED8] dark:bg-sky-900/70 dark:text-sky-200'
                            : 'text-[#475569] dark:text-slate-400 hover:text-[#1B365D] dark:hover:text-slate-200'
                        }`}
                      >
                        Tách từng khung
                      </button>
                      <button
                        type="button"
                        onClick={() => setShowBothFrames(true)}
                        className={`px-2.5 py-1 rounded-md text-[11px] font-semibold transition cursor-pointer ${
                          showBothFrames
                            ? 'bg-[#DBEAFE] text-[#1D4ED8] dark:bg-sky-900/70 dark:text-sky-200'
                            : 'text-[#475569] dark:text-slate-400 hover:text-[#1B365D] dark:hover:text-slate-200'
                        }`}
                      >
                        Xem cả 2 khung
                      </button>
                    </div>
                  </div>

                  {/* Frame 1 & Frame 2 Tabs */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {([0, 1] as const).map((tabIdx) => {
                      const frameItem = frames[tabIdx];
                      const words = frameItem
                        ? countWords(frameItem.action) +
                          countWords(frameItem.saying) +
                          countWords(frameItem.goal)
                        : 0;
                      const hint = !isCustom ? activeSituation?.frames[tabIdx]?.labelVi : undefined;
                      const isActive = !showBothFrames && activeFrameIdx === tabIdx;
                      return (
                        <button
                          key={tabIdx}
                          type="button"
                          onClick={() => {
                            setActiveFrameIdx(tabIdx);
                            if (showBothFrames) setShowBothFrames(false);
                          }}
                          className={`px-3 py-2 rounded-xl border text-left transition cursor-pointer space-y-0.5 ${
                            isActive
                              ? 'bg-white dark:bg-slate-900 border-[#2E6B9E] dark:border-sky-400 ring-1 ring-[#2E6B9E]/30 dark:ring-sky-400/30 shadow-xs'
                              : 'bg-white/60 dark:bg-slate-900/50 border-[#E2E8F0] dark:border-slate-700 hover:border-[#2E6B9E]/60 dark:hover:border-sky-500/60'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span
                              className={`text-xs font-bold ${
                                isActive
                                  ? 'text-[#1B365D] dark:text-sky-300'
                                  : 'text-[#475569] dark:text-slate-300'
                              }`}
                            >
                              Khung Vấn đề {tabIdx + 1}
                            </span>
                            <span className="px-1.5 py-0.5 rounded bg-[#F5F7FA] dark:bg-slate-800 border border-[#E2E8F0] dark:border-slate-700 text-[10px] font-bold text-[#475569] dark:text-slate-300 tabular-nums">
                              {words} từ
                            </span>
                          </div>
                          {hint && (
                            <p className="text-[11px] text-[#475569] dark:text-slate-400 truncate">
                              {hint}
                            </p>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Action - Saying - Goal Frame Editors */}
              {(frames.length === 2 && !showBothFrames ? [activeFrameIdx] : frames.map((_, i) => i)).map((idx) => {
                const frame = frames[idx] ?? frames[0];
                const frameHint = !isCustom ? activeSituation?.frames[idx]?.labelVi : undefined;
                return (
                <div
                  key={idx}
                  className="space-y-4 p-4 rounded-xl bg-[#F5F7FA]/80 dark:bg-slate-800/50 border border-[#E2E8F0] dark:border-slate-700/80"
                >
                  {frames.length > 1 && (
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-extrabold uppercase tracking-wider text-[#1B365D] dark:text-sky-300">
                        Khung Vấn đề {idx + 1}
                      </span>
                      {frameHint && (
                        <span className="text-[11px] font-medium text-[#475569] dark:text-slate-400">
                          {frameHint}
                        </span>
                      )}
                    </div>
                  )}

                  {/* Action */}
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <label className="text-xs font-bold text-[#1D4ED8] dark:text-blue-300 uppercase">
                        Action — What would you do?
                      </label>
                      <div className="flex items-center gap-2 text-[11px] text-[#475569] dark:text-slate-400">
                        <span>Rõ hành động, thời điểm & đối tượng</span>
                        <span className="px-1.5 py-0.5 rounded bg-white dark:bg-slate-900 border border-[#E2E8F0] dark:border-slate-700 font-semibold tabular-nums">
                          {countWords(frame.action)} từ
                        </span>
                      </div>
                    </div>
                    <textarea
                      rows={4}
                      value={frame.action}
                      onChange={(e) => updateFrameField(idx, 'action', e.target.value)}
                      placeholder="Ví dụ: Schedule a private one-on-one meeting with the student after class..."
                      className={`w-full min-h-[115px] resize-y p-3.5 rounded-xl border border-blue-200/90 dark:border-blue-900/60 bg-white dark:bg-slate-900/90 text-[#1F2933] dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-[#2E6B9E] ${FONT_SIZE_CLASSES[answerFontIdx]}`}
                    />
                  </div>

                  {/* Saying */}
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <label className="text-xs font-bold text-[#B45309] dark:text-amber-300 uppercase">
                        Saying — What would you say? (Direct Speech)
                      </label>
                      <div className="flex items-center gap-2 text-[11px] text-[#475569] dark:text-slate-400">
                        <span>Dùng ngoặc kép &ldquo;...&rdquo;, giọng tôn trọng</span>
                        <span className="px-1.5 py-0.5 rounded bg-white dark:bg-slate-900 border border-[#E2E8F0] dark:border-slate-700 font-semibold tabular-nums">
                          {countWords(frame.saying)} từ
                        </span>
                      </div>
                    </div>
                    <textarea
                      rows={4}
                      value={frame.saying}
                      onChange={(e) => updateFrameField(idx, 'saying', e.target.value)}
                      placeholder='Ví dụ: "I&apos;ve noticed you seem distracted during class. Is there something bothering you?"'
                      className={`w-full min-h-[115px] resize-y p-3.5 rounded-xl border border-amber-200/90 dark:border-amber-900/60 bg-white dark:bg-slate-900/90 text-[#1F2933] dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-[#B45309] ${FONT_SIZE_CLASSES[answerFontIdx]}`}
                    />
                  </div>

                  {/* Goal */}
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <label className="text-xs font-bold text-[#15803D] dark:text-emerald-300 uppercase">
                        Goal — Why would you do it?
                      </label>
                      <div className="flex items-center gap-2 text-[11px] text-[#475569] dark:text-slate-400">
                        <span>Nêu rõ mục đích sư phạm</span>
                        <span className="px-1.5 py-0.5 rounded bg-white dark:bg-slate-900 border border-[#E2E8F0] dark:border-slate-700 font-semibold tabular-nums">
                          {countWords(frame.goal)} từ
                        </span>
                      </div>
                    </div>
                    <textarea
                      rows={4}
                      value={frame.goal}
                      onChange={(e) => updateFrameField(idx, 'goal', e.target.value)}
                      placeholder="Ví dụ: Understand the underlying reasons for his/her behavior and maintain a respectful classroom environment."
                      className={`w-full min-h-[115px] resize-y p-3.5 rounded-xl border border-emerald-200/90 dark:border-emerald-900/60 bg-white dark:bg-slate-900/90 text-[#1F2933] dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-[#15803D] ${FONT_SIZE_CLASSES[answerFontIdx]}`}
                    />
                  </div>
                </div>
                );
              })}

              {/* Bottom Action Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <div className="flex flex-wrap items-center gap-2">
                  {!showBothFrames && frames.length === 2 && (
                    <button
                      type="button"
                      onClick={() => setActiveFrameIdx(activeFrameIdx === 0 ? 1 : 0)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl border border-[#2E6B9E]/40 dark:border-sky-500/50 bg-[#DBEAFE]/60 dark:bg-sky-950/60 hover:bg-[#DBEAFE] dark:hover:bg-sky-900/70 text-xs sm:text-sm font-bold text-[#1B365D] dark:text-sky-300 transition cursor-pointer"
                    >
                      {activeFrameIdx === 0 ? (
                        <>
                          Chuyển sang Khung 2
                          <ArrowRight className="w-4 h-4" />
                        </>
                      ) : (
                        <>
                          <ArrowLeft className="w-4 h-4" />
                          Quay lại Khung 1
                        </>
                      )}
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={handleSaveCurrentDraft}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#E2E8F0] dark:border-slate-700 bg-[#F5F7FA] dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-xs sm:text-sm font-semibold text-[#1B365D] dark:text-slate-100 transition cursor-pointer"
                  >
                    {draftSavedNotice ? (
                      <>
                        <Check className="w-4 h-4 text-[#15803D] dark:text-emerald-400" />
                        Đã lưu nháp!
                      </>
                    ) : (
                      <>
                        <Save className="w-4 h-4 text-[#2E6B9E] dark:text-sky-400" />
                        Lưu nháp
                      </>
                    )}
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleOpenReview}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#1B365D] hover:bg-[#152a49] dark:bg-sky-600 dark:hover:bg-sky-500 text-white text-xs sm:text-sm font-bold shadow-sm transition cursor-pointer"
                >
                  <Sparkles className="w-4 h-4" />
                  Đối chiếu đáp án mẫu & Prompt Gemini
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* 4. Review Card (Model Comparison + Gemini Grading Prompt) */}
      {showReviewCard && (
        <div
          ref={reviewSectionRef}
          className="bg-white/95 dark:bg-slate-900/95 rounded-2xl border border-[#E2E8F0] dark:border-slate-700/80 p-5 sm:p-6 shadow-xs space-y-5"
        >
          {/* Review Card Header & Tabs */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E2E8F0] dark:border-slate-700/80 pb-4">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setReviewTab('model')}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition cursor-pointer ${
                  reviewTab === 'model'
                    ? 'bg-[#1B365D] text-white dark:bg-sky-600'
                    : 'bg-[#F5F7FA] dark:bg-slate-800 text-[#475569] dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-700'
                }`}
              >
                <BookOpen className="w-4 h-4" />
                Đối chiếu đáp án mẫu
              </button>

              <button
                type="button"
                onClick={() => setReviewTab('gemini')}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition cursor-pointer ${
                  reviewTab === 'gemini'
                    ? 'bg-[#1B365D] text-white dark:bg-sky-600'
                    : 'bg-[#F5F7FA] dark:bg-slate-800 text-[#475569] dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-700'
                }`}
              >
                <Sparkles className="w-4 h-4" />
                Prompt Chấm Bài Chuẩn Cho Gemini
              </button>
            </div>

            <button
              type="button"
              onClick={() => setShowReviewCard(false)}
              className="text-xs font-semibold text-[#475569] dark:text-slate-400 hover:text-[#1B365D] dark:hover:text-slate-200 cursor-pointer"
            >
              Đóng khung đối chiếu
            </button>
          </div>

          {/* Tab 1: Model Answer Comparison */}
          {reviewTab === 'model' && (
            <div className="space-y-5">
              {isCustom ? (
                <div className="p-4 rounded-xl bg-[#F5F7FA] dark:bg-slate-800/60 border border-[#E2E8F0] dark:border-slate-700 text-sm text-[#475569] dark:text-slate-300 flex flex-wrap items-center justify-between gap-3">
                  <span>
                    Tình huống tự nhập không có đáp án mẫu có sẵn. Hãy chuyển sang tab{' '}
                    <strong>Prompt Chấm Bài Chuẩn Cho Gemini</strong> để nhận chấm điểm và bài mẫu C1 chi tiết.
                  </span>
                  <button
                    type="button"
                    onClick={() => setReviewTab('gemini')}
                    className="px-3.5 py-2 rounded-xl bg-[#1B365D] dark:bg-sky-600 text-white text-xs font-bold cursor-pointer"
                  >
                    Mở Prompt Gemini
                  </button>
                </div>
              ) : (
                activeSituation.frames.map((modelFrame, idx) => {
                  const userFrame = frames[idx];
                  return (
                    <div
                      key={idx}
                      className="p-4 sm:p-5 rounded-2xl bg-[#F5F7FA]/70 dark:bg-slate-800/40 border border-[#E2E8F0] dark:border-slate-700/80 space-y-4"
                    >
                      {modelFrame.labelVi && (
                        <div className="text-sm font-bold text-[#1B365D] dark:text-sky-300">
                          {modelFrame.labelVi}
                        </div>
                      )}

                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                        {/* User Answer Column */}
                        <div className="space-y-2.5">
                          <div className="text-xs font-bold uppercase tracking-wider text-[#475569] dark:text-slate-400">
                            Bài viết của bạn {frames.length > 1 ? `(Khung ${idx + 1})` : ''}
                          </div>

                          <div className="p-3 rounded-xl bg-white dark:bg-slate-900/80 border border-[#E2E8F0] dark:border-slate-700 text-xs sm:text-sm space-y-1">
                            <div className="font-bold text-[#1D4ED8] dark:text-blue-300">Action:</div>
                            <p className="text-[#1F2933] dark:text-slate-200 whitespace-pre-wrap">
                              {userFrame?.action.trim() || '— Chưa nhập —'}
                            </p>
                          </div>

                          <div className="p-3 rounded-xl bg-white dark:bg-slate-900/80 border border-[#E2E8F0] dark:border-slate-700 text-xs sm:text-sm space-y-1">
                            <div className="font-bold text-[#B45309] dark:text-amber-300">Saying:</div>
                            <p className="text-[#1F2933] dark:text-slate-200 italic whitespace-pre-wrap">
                              {userFrame?.saying.trim() || '— Chưa nhập —'}
                            </p>
                          </div>

                          <div className="p-3 rounded-xl bg-white dark:bg-slate-900/80 border border-[#E2E8F0] dark:border-slate-700 text-xs sm:text-sm space-y-1">
                            <div className="font-bold text-[#15803D] dark:text-emerald-300">Goal:</div>
                            <p className="text-[#1F2933] dark:text-slate-200 whitespace-pre-wrap">
                              {userFrame?.goal.trim() || '— Chưa nhập —'}
                            </p>
                          </div>
                        </div>

                        {/* Model Answer Column */}
                        <div className="space-y-2.5">
                          <div className="text-xs font-bold uppercase tracking-wider text-[#1B365D] dark:text-sky-300">
                            Đáp án mẫu chuẩn Action – Saying – Goal
                          </div>

                          {/* Model Action */}
                          <div className="p-3 rounded-xl bg-[#DBEAFE]/45 dark:bg-blue-950/35 border border-blue-200 dark:border-blue-900/60 text-xs sm:text-sm flex items-start justify-between gap-2">
                            <div>
                              <strong className="text-[#1D4ED8] dark:text-blue-300">Action: </strong>
                              <span className="text-[#1F2933] dark:text-slate-100">
                                {modelFrame.action}
                              </span>
                            </div>
                            {isSpeechSupported() && (
                              <button
                                type="button"
                                onClick={() => speakEnglish(modelFrame.action, 'en-GB')}
                                className="p-1.5 rounded-lg bg-white/80 dark:bg-slate-900 border border-blue-200 dark:border-blue-800 text-[#1D4ED8] dark:text-blue-300 hover:bg-blue-100 dark:hover:bg-slate-800 shrink-0 cursor-pointer"
                                title="Nghe phần Action mẫu"
                              >
                                <Volume2 className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </div>

                          {/* Model Saying */}
                          <div className="p-3 rounded-xl bg-[#FEF3C7]/55 dark:bg-amber-950/35 border border-amber-200 dark:border-amber-900/60 text-xs sm:text-sm flex items-start justify-between gap-2">
                            <div className="italic">
                              <strong className="text-[#B45309] dark:text-amber-300 not-italic">
                                Saying:{' '}
                              </strong>
                              <span className="text-[#1F2933] dark:text-slate-100">
                                {modelFrame.saying}
                              </span>
                            </div>
                            {isSpeechSupported() && (
                              <button
                                type="button"
                                onClick={() => speakEnglish(modelFrame.saying, 'en-GB')}
                                className="p-1.5 rounded-lg bg-white/80 dark:bg-slate-900 border border-amber-200 dark:border-amber-800 text-[#B45309] dark:text-amber-300 hover:bg-amber-100 dark:hover:bg-slate-800 shrink-0 cursor-pointer"
                                title="Nghe phần Saying mẫu"
                              >
                                <Volume2 className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </div>

                          {/* Model Goal */}
                          <div className="p-3 rounded-xl bg-[#DCFCE7]/55 dark:bg-emerald-950/35 border border-emerald-200 dark:border-emerald-900/60 text-xs sm:text-sm flex items-start justify-between gap-2">
                            <div>
                              <strong className="text-[#15803D] dark:text-emerald-300">Goal: </strong>
                              <span className="text-[#1F2933] dark:text-slate-100">
                                {modelFrame.goal}
                              </span>
                            </div>
                            {isSpeechSupported() && (
                              <button
                                type="button"
                                onClick={() => speakEnglish(modelFrame.goal, 'en-GB')}
                                className="p-1.5 rounded-lg bg-white/80 dark:bg-slate-900 border border-emerald-200 dark:border-emerald-800 text-[#15803D] dark:text-emerald-300 hover:bg-emerald-100 dark:hover:bg-slate-800 shrink-0 cursor-pointer"
                                title="Nghe phần Goal mẫu"
                              >
                                <Volume2 className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </div>
                        </div>
                      </div>

                      {modelFrame.structureNoteVi && (
                        <div className="p-3 rounded-xl bg-white/90 dark:bg-slate-900/70 border border-[#E2E8F0] dark:border-slate-700 text-xs text-[#475569] dark:text-slate-300">
                          <strong className="text-[#1B365D] dark:text-sky-300">
                            Ghi chú cấu trúc:{' '}
                          </strong>
                          {modelFrame.structureNoteVi}
                        </div>
                      )}
                    </div>
                  );
                })
              )}
            </div>
          )}

          {/* Tab 2: Gemini Prompt Builder */}
          {reviewTab === 'gemini' && (
            <div className="space-y-4">
              {!hasAnyWrittenContent && (
                <div className="p-3.5 rounded-xl bg-[#FEF3C7]/60 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/70 text-xs sm:text-sm text-[#B45309] dark:text-amber-300">
                  Bạn chưa điền nội dung vào khung Action / Saying / Goal. Hãy viết bài trước khi sao chép sang Gemini để được chấm điểm chính xác nhất.
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-xl bg-[#F5F7FA] dark:bg-slate-800/70 border border-[#E2E8F0] dark:border-slate-700">
                <div className="space-y-0.5">
                  <div className="text-sm font-bold text-[#1B365D] dark:text-slate-100">
                    Sao chép Prompt và dán vào Gemini để chấm điểm chi tiết theo 5 tiêu chí
                  </div>
                  <p className="text-xs text-[#475569] dark:text-slate-400">
                    Đã đính kèm sẵn đề bài, số vấn đề chuẩn ({expectedProblemCount}) và toàn bộ bài làm của bạn.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={handleCopyPrompt}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#1B365D] hover:bg-[#152a49] dark:bg-sky-600 dark:hover:bg-sky-500 text-white text-xs sm:text-sm font-bold shadow-xs transition cursor-pointer"
                  >
                    {copiedPrompt ? (
                      <>
                        <Check className="w-4 h-4 text-emerald-300" />
                        Đã sao chép!
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        Sao chép Prompt + Bài làm
                      </>
                    )}
                  </button>

                  <a
                    href="https://gemini.google.com/app"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-[#2E6B9E] dark:border-sky-500 bg-white dark:bg-slate-900 hover:bg-[#DBEAFE]/50 dark:hover:bg-slate-800 text-[#1B365D] dark:text-sky-300 text-xs sm:text-sm font-bold transition"
                  >
                    Mở Gemini
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="text-xs font-bold uppercase tracking-wider text-[#475569] dark:text-slate-400">
                  Xem trước nội dung Prompt sẽ sao chép
                </div>
                <textarea
                  readOnly
                  rows={14}
                  value={geminiPromptText}
                  className="w-full p-4 rounded-xl border border-[#E2E8F0] dark:border-slate-700 bg-[#F5F7FA]/80 dark:bg-slate-950/70 text-xs sm:text-sm font-mono text-[#1F2933] dark:text-slate-200 leading-relaxed resize-y focus:outline-none"
                />
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
