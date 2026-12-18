import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Copy,
  ExternalLink,
  Languages,
  RotateCcw,
  Sparkles,
  Volume2,
  X,
  XCircle,
} from 'lucide-react';
import {
  MCQ_TYPE1_ITEMS,
  MCQ_TYPE2_ITEMS,
  MCQ_TYPE3_ITEMS,
} from '../data/mcqSituations';
import {
  AsgPart,
  McqType1Item,
  McqType2Item,
  McqType3Item,
  McqType3Option,
  NotableGrammarItem,
  NotableVocabItem,
} from '../types';
import { SpeechAccent, isSpeechSupported, speakEnglish } from '../utils/speech';

type SubMode = 'type1' | 'type2' | 'type3';
type OptionLetter = McqType3Option['letter'];

interface Type1Attempt {
  pickedPart: AsgPart | null;
  rewriteText: string;
  solved: boolean;
}

interface Type2Attempt {
  pickedVerdict: 'suitable' | 'unsuitable' | null;
  explanationText: string;
  solved: boolean;
}

interface Type3Attempt {
  selectedLetters: OptionLetter[];
  solved: boolean;
}

const DEFAULT_TYPE1_ATTEMPT: Type1Attempt = {
  pickedPart: null,
  rewriteText: '',
  solved: false,
};

const DEFAULT_TYPE2_ATTEMPT: Type2Attempt = {
  pickedVerdict: null,
  explanationText: '',
  solved: false,
};

const DEFAULT_TYPE3_ATTEMPT: Type3Attempt = {
  selectedLetters: [],
  solved: false,
};

const ASG_LABELS: Record<AsgPart, { short: string; full: string }> = {
  A: { short: 'A (Action)', full: 'Action (Hành động)' },
  S: { short: 'S (Saying)', full: 'Saying (Lời nói)' },
  G: { short: 'G (Goal)', full: 'Goal (Mục tiêu)' },
};

function countWords(text: string): number {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).length;
}

interface ReadAloudButtonProps {
  text: string;
  accent: SpeechAccent;
  label?: string;
  size?: 'sm' | 'xs';
}

const ReadAloudButton: React.FC<ReadAloudButtonProps> = ({
  text,
  accent,
  label = 'Nghe',
  size = 'xs',
}) => {
  const supported = isSpeechSupported();
  return (
    <button
      type="button"
      disabled={!supported || !text.trim()}
      onClick={(e) => {
        e.stopPropagation();
        speakEnglish(text, accent);
      }}
      title={supported ? `Đọc to (${accent})` : 'Trình duyệt không hỗ trợ đọc văn bản'}
      className={`inline-flex items-center gap-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 text-slate-700 dark:text-slate-200 hover:bg-sky-50 hover:border-sky-300 hover:text-sky-700 dark:hover:bg-sky-900/40 dark:hover:text-sky-300 transition cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${
        size === 'sm' ? 'px-2.5 py-1.5 text-xs font-semibold' : 'px-2 py-1 text-[11px] font-medium'
      }`}
    >
      <Volume2 className={size === 'sm' ? 'w-3.5 h-3.5' : 'w-3 h-3'} />
      <span>{label}</span>
    </button>
  );
};

interface NotableInfoSectionProps {
  vocab: NotableVocabItem[];
  grammar?: NotableGrammarItem[];
  accent: SpeechAccent;
}

const NotableInfoSection: React.FC<NotableInfoSectionProps> = ({
  vocab,
  grammar = [],
  accent,
}) => {
  if (vocab.length === 0 && grammar.length === 0) return null;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
      {vocab.length > 0 && (
        <div className="rounded-xl border border-slate-200 dark:border-slate-700/80 bg-slate-50/80 dark:bg-slate-800/50 p-3.5">
          <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-[#1B365D] dark:text-sky-300 mb-2">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Từ vựng sư phạm đáng chú ý</span>
          </div>
          <ul className="space-y-2">
            {vocab.map((item) => (
              <li
                key={item.word}
                className="flex items-start justify-between gap-2 text-xs bg-white dark:bg-slate-900/70 rounded-lg px-2.5 py-2 border border-slate-200/80 dark:border-slate-700/60"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="font-bold text-slate-900 dark:text-slate-100">
                      {item.word}
                    </span>
                    <span className="ipa-text text-[11px] text-sky-700 dark:text-sky-300">
                      {item.ipa}
                    </span>
                  </div>
                  <p className="text-slate-600 dark:text-slate-300 mt-0.5">{item.meaningVi}</p>
                </div>
                <ReadAloudButton text={item.word} accent={accent} label="Phát âm" />
              </li>
            ))}
          </ul>
        </div>
      )}

      {grammar.length > 0 && (
        <div className="rounded-xl border border-slate-200 dark:border-slate-700/80 bg-slate-50/80 dark:bg-slate-800/50 p-3.5">
          <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-[#1B365D] dark:text-sky-300 mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Cấu trúc câu hữu ích</span>
          </div>
          <ul className="space-y-2">
            {grammar.map((g) => (
              <li
                key={g.structure}
                className="text-xs bg-white dark:bg-slate-900/70 rounded-lg px-2.5 py-2 border border-slate-200/80 dark:border-slate-700/60"
              >
                <p className="font-semibold text-indigo-700 dark:text-indigo-300">
                  {g.structure}
                </p>
                <p className="text-slate-600 dark:text-slate-300 mt-0.5">{g.usageVi}</p>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

interface GeminiPromptCardProps {
  title: string;
  buttonLabel: string;
  promptText: string;
}

const GeminiPromptCard: React.FC<GeminiPromptCardProps> = ({
  title,
  buttonLabel,
  promptText,
}) => {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setCopied(false);
  }, [promptText]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(promptText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback copy via temporary textarea
      const textarea = document.createElement('textarea');
      textarea.value = promptText;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <div className="rounded-xl border border-indigo-200 dark:border-indigo-800/70 bg-gradient-to-br from-indigo-50/90 to-sky-50/70 dark:from-indigo-950/50 dark:to-slate-900/80 p-4">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
          <h4 className="text-sm font-bold text-indigo-950 dark:text-indigo-200">{title}</h4>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleCopy}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
              copied
                ? 'bg-emerald-600 text-white'
                : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm'
            }`}
          >
            {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Đã sao chép!' : buttonLabel}</span>
          </button>
          <a
            href="https://gemini.google.com/app"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border border-indigo-300 dark:border-indigo-700 bg-white dark:bg-slate-800 text-indigo-700 dark:text-indigo-300 hover:bg-indigo-50 dark:hover:bg-slate-700 transition"
          >
            <span>Mở Gemini</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      <pre className="text-xs leading-relaxed whitespace-pre-wrap font-sans text-slate-700 dark:text-slate-300 bg-white/85 dark:bg-slate-950/60 border border-indigo-100 dark:border-slate-800 rounded-lg p-3 max-h-48 overflow-y-auto">
        {promptText}
      </pre>
    </div>
  );
};

function buildType1GeminiPrompt(item: McqType1Item, attempt: Type1Attempt): string {
  const pickedLabel = attempt.pickedPart
    ? ASG_LABELS[attempt.pickedPart].full
    : '(Chưa chọn)';
  const userRewrite = attempt.rewriteText.trim() || '(Người học chưa viết đoạn sửa)';

  return [
    'Bạn là giảng viên chuyên ngành Sư phạm Tiếng Anh (English for Education / Classroom Management). Hãy chấm và nhận xét bài làm của tôi cho tình huống lớp học dưới đây:',
    '',
    `[TÌNH HUỐNG]: ${item.promptEn}`,
    '',
    '[PHƯƠNG ÁN A-S-G GỐC TRONG ĐỀ]:',
    `- Action (A): ${item.action}`,
    `- Saying (S): ${item.saying}`,
    `- Goal (G): ${item.goal}`,
    '',
    `[PHẦN SAI THỰC TẾ CỦA ĐỀ]: ${ASG_LABELS[item.flawedPart].full}`,
    `[PHẦN TÔI ĐÃ CHỌN LÀ SAI]: ${pickedLabel}`,
    `[BÀI VIẾT SỬA LẠI BẰNG TIẾNG ANH CỦA TÔI]:`,
    userRewrite,
    '',
    '[YÊU CẦU CHẤM BÀI CHI TIẾT]:',
    '1. Đánh giá mức độ phù hợp với bối cảnh tình huống và nguyên tắc sư phạm (kỷ luật tích cực, tôn trọng học sinh).',
    '2. Nhận xét cách đặt câu (sentence construction), lựa chọn từ vựng sư phạm (word choice) và các lỗi ngữ pháp/chính tả (nếu có).',
    '3. Đề xuất 1 phiên bản viết lại hay hơn, tự nhiên và chuẩn văn phong giáo viên tiếng Anh.',
    '4. Chấm điểm tổng thể trên thang điểm 10 (kèm lý do ngắn gọn bằng tiếng Việt).',
  ].join('\n');
}

function buildType2GeminiPrompt(item: McqType2Item, attempt: Type2Attempt): string {
  const userVerdict =
    attempt.pickedVerdict === 'suitable'
      ? 'Suitable (Phù hợp)'
      : attempt.pickedVerdict === 'unsuitable'
      ? 'Unsuitable (Không phù hợp)'
      : '(Chưa chọn)';
  const userExplanation =
    attempt.explanationText.trim() || '(Người học chưa viết bài giải thích)';

  return [
    'Bạn là giảng viên chuyên ngành Sư phạm Tiếng Anh (Classroom Management). Hãy chấm và góp ý bài giải thích đánh giá quyết định giáo viên của tôi:',
    '',
    `[TÌNH HUỐNG]: ${item.situationEn}`,
    `[CÁCH XỬ LÝ CỦA GIÁO VIÊN]: ${item.teacherHandlingEn}`,
    `[ĐÁP ÁN CHUẨN]: ${item.verdict === 'suitable' ? 'Suitable (Phù hợp)' : 'Unsuitable (Không phù hợp)'}`,
    '',
    `[LỰA CHỌN CỦA TÔI]: ${userVerdict}`,
    '[BÀI GIẢI THÍCH BẰNG TIẾNG ANH CỦA TÔI]:',
    userExplanation,
    '',
    '[YÊU CẦU CHẤM BÀI CHI TIẾT]:',
    '1. Đánh giá tính chính xác về ngữ cảnh và tư duy sư phạm trong lập luận của tôi.',
    '2. Phân tích cấu trúc câu (sentence construction), cách dùng từ vựng (vocabulary) và lỗi ngữ pháp (grammar).',
    '3. Viết lại giúp tôi 1 đoạn giải thích tiếng Anh mẫu mạch lạc, chuẩn học thuật dựa trên ý của tôi.',
    '4. Chấm điểm bài giải thích trên thang điểm 10 (giải thích rõ ràng bằng tiếng Việt).',
  ].join('\n');
}

export const ClassroomMcqMode: React.FC<{ onActivity?: () => void }> = ({
  onActivity,
}) => {
  const [subMode, setSubMode] = useState<SubMode>('type1');
  const [accent, setAccent] = useState<SpeechAccent>('en-GB');
  const [showVi, setShowVi] = useState<boolean>(false);

  const [indices, setIndices] = useState<Record<SubMode, number>>({
    type1: 0,
    type2: 0,
    type3: 0,
  });

  const [type1Attempts, setType1Attempts] = useState<Record<string, Type1Attempt>>({});
  const [type2Attempts, setType2Attempts] = useState<Record<string, Type2Attempt>>({});
  const [type3Attempts, setType3Attempts] = useState<Record<string, Type3Attempt>>({});
  const [type3LimitHint, setType3LimitHint] = useState<string | null>(null);

  const currentItems = useMemo(() => {
    if (subMode === 'type1') return MCQ_TYPE1_ITEMS;
    if (subMode === 'type2') return MCQ_TYPE2_ITEMS;
    return MCQ_TYPE3_ITEMS;
  }, [subMode]);

  const currentIndex = indices[subMode];

  useEffect(() => {
    setType3LimitHint(null);
  }, [subMode, currentIndex]);

  const isItemSolved = (mode: SubMode, id: string): boolean => {
    if (mode === 'type1') return Boolean(type1Attempts[id]?.solved);
    if (mode === 'type2') return Boolean(type2Attempts[id]?.solved);
    return Boolean(type3Attempts[id]?.solved);
  };

  const solvedCount = useMemo(() => {
    return currentItems.filter((item) => isItemSolved(subMode, item.id)).length;
  }, [currentItems, subMode, type1Attempts, type2Attempts, type3Attempts]);

  const setCurrentIndex = (nextIdx: number) => {
    const bounded = Math.max(0, Math.min(currentItems.length - 1, nextIdx));
    setIndices((prev) => ({ ...prev, [subMode]: bounded }));
  };

  // Current item references
  const t1Item: McqType1Item = MCQ_TYPE1_ITEMS[indices.type1];
  const t1Attempt: Type1Attempt = type1Attempts[t1Item.id] ?? DEFAULT_TYPE1_ATTEMPT;

  const t2Item: McqType2Item = MCQ_TYPE2_ITEMS[indices.type2];
  const t2Attempt: Type2Attempt = type2Attempts[t2Item.id] ?? DEFAULT_TYPE2_ATTEMPT;

  const t3Item: McqType3Item = MCQ_TYPE3_ITEMS[indices.type3];
  const t3Attempt: Type3Attempt = type3Attempts[t3Item.id] ?? DEFAULT_TYPE3_ATTEMPT;

  // Type 1 handlers
  const updateT1 = (patch: Partial<Type1Attempt>) => {
    setType1Attempts((prev) => ({
      ...prev,
      [t1Item.id]: { ...(prev[t1Item.id] ?? DEFAULT_TYPE1_ATTEMPT), ...patch },
    }));
  };

  const handleSolveT1 = () => {
    if (!t1Attempt.pickedPart) return;
    updateT1({ solved: true });
    onActivity?.();
  };

  // Type 2 handlers
  const updateT2 = (patch: Partial<Type2Attempt>) => {
    setType2Attempts((prev) => ({
      ...prev,
      [t2Item.id]: { ...(prev[t2Item.id] ?? DEFAULT_TYPE2_ATTEMPT), ...patch },
    }));
  };

  const handleSolveT2 = () => {
    if (!t2Attempt.pickedVerdict) return;
    updateT2({ solved: true });
    onActivity?.();
  };

  // Type 3 handlers
  const updateT3 = (patch: Partial<Type3Attempt>) => {
    setType3Attempts((prev) => ({
      ...prev,
      [t3Item.id]: { ...(prev[t3Item.id] ?? DEFAULT_TYPE3_ATTEMPT), ...patch },
    }));
  };

  const toggleT3Option = (letter: OptionLetter) => {
    if (t3Attempt.solved) return;
    const exists = t3Attempt.selectedLetters.includes(letter);
    if (exists) {
      setType3LimitHint(null);
      updateT3({
        selectedLetters: t3Attempt.selectedLetters.filter((l) => l !== letter),
      });
      return;
    }
    if (t3Attempt.selectedLetters.length >= t3Item.requiredCount) {
      setType3LimitHint(
        `Bạn đã chọn đủ ${t3Item.requiredCount} phương án. Hãy bấm bỏ bớt 1 lựa chọn nếu muốn đổi sang câu ${letter}.`
      );
      return;
    }
    setType3LimitHint(null);
    updateT3({
      selectedLetters: [...t3Attempt.selectedLetters, letter],
    });
  };

  const handleSolveT3 = () => {
    if (t3Attempt.selectedLetters.length === 0) return;
    setType3LimitHint(null);
    updateT3({ solved: true });
    onActivity?.();
  };

  const tabs: { id: SubMode; title: string; count: number }[] = [
    { id: 'type1', title: 'Dạng 1: Chọn lỗi sai A–S–G & Sửa', count: MCQ_TYPE1_ITEMS.length },
    { id: 'type2', title: 'Dạng 2: Đánh giá quyết định GV', count: MCQ_TYPE2_ITEMS.length },
    { id: 'type3', title: 'Dạng 3: Chọn Action/Saying phù hợp', count: MCQ_TYPE3_ITEMS.length },
  ];

  // Computed Type 3 evaluation
  const t3Evaluation = useMemo(() => {
    const correctOptions = t3Item.options.filter((o) => o.isCorrect);
    const correctSet = new Set(correctOptions.map((o) => o.letter));
    const selectedSet = new Set(t3Attempt.selectedLetters);

    const wrongSelected = t3Item.options.filter(
      (o) => selectedSet.has(o.letter) && !o.isCorrect
    );
    const missedCorrect = correctOptions.filter((o) => !selectedSet.has(o.letter));
    const isExactMatch =
      wrongSelected.length === 0 &&
      missedCorrect.length === 0 &&
      t3Attempt.selectedLetters.length === t3Item.requiredCount;

    return {
      correctOptions,
      correctSet,
      wrongSelected,
      missedCorrect,
      isExactMatch,
    };
  }, [t3Item, t3Attempt.selectedLetters]);

  return (
    <div className="space-y-5">
      {/* Top Bar: Sub-mode tabs + Controls + Navigator */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-700/80 bg-white/95 dark:bg-slate-900/90 p-4 shadow-sm space-y-4">
        {/* Sub-mode tabs */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            {tabs.map((tab) => {
              const active = subMode === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setSubMode(tab.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition cursor-pointer flex items-center gap-2 ${
                    active
                      ? 'bg-[#1B365D] dark:bg-sky-600 text-white shadow-sm'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                  }`}
                >
                  <span>{tab.title}</span>
                  <span
                    className={`px-1.5 py-0.5 rounded-md text-[11px] font-bold ${
                      active
                        ? 'bg-white/20 text-white'
                        : 'bg-white dark:bg-slate-700 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {tab.count} câu
                  </span>
                </button>
              );
            })}
          </div>

          {/* Accent toggle & Translation toggle */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 p-0.5">
              <button
                type="button"
                onClick={() => setAccent('en-GB')}
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition cursor-pointer ${
                  accent === 'en-GB'
                    ? 'bg-white dark:bg-slate-700 text-[#1B365D] dark:text-sky-300 shadow-xs'
                    : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                🇬🇧 UK
              </button>
              <button
                type="button"
                onClick={() => setAccent('en-US')}
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition cursor-pointer ${
                  accent === 'en-US'
                    ? 'bg-white dark:bg-slate-700 text-[#1B365D] dark:text-sky-300 shadow-xs'
                    : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                🇺🇸 US
              </button>
            </div>

            <button
              type="button"
              onClick={() => setShowVi((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition cursor-pointer ${
                showVi
                  ? 'border-sky-300 dark:border-sky-700 bg-sky-50 dark:bg-sky-900/40 text-sky-700 dark:text-sky-300'
                  : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700'
              }`}
            >
              <Languages className="w-3.5 h-3.5" />
              <span>{showVi ? 'Ẩn dịch TV' : 'Hiện dịch TV'}</span>
            </button>
          </div>
        </div>

        {/* Question Navigator Pills + Prev/Next */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-100 dark:border-slate-800">
          <div className="flex flex-wrap items-center gap-1.5">
            {currentItems.map((item, idx) => {
              const active = idx === currentIndex;
              const solved = isItemSolved(subMode, item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setCurrentIndex(idx)}
                  className={`w-8 h-8 rounded-lg text-xs font-bold transition cursor-pointer flex items-center justify-center border ${
                    active
                      ? 'bg-[#2E6B9E] dark:bg-sky-500 text-white border-[#2E6B9E] dark:border-sky-500 shadow-xs'
                      : solved
                      ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border-emerald-300 dark:border-emerald-700'
                      : 'bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700'
                  }`}
                  title={`Câu ${idx + 1}${solved ? ' (Đã giải)' : ''}`}
                >
                  {idx + 1}
                </button>
              );
            })}
            <span className="ml-2 text-xs text-slate-500 dark:text-slate-400 font-medium">
              Đã giải: {solvedCount}/{currentItems.length}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={currentIndex === 0}
              onClick={() => setCurrentIndex(currentIndex - 1)}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              <span>Câu trước</span>
            </button>
            <button
              type="button"
              disabled={currentIndex === currentItems.length - 1}
              onClick={() => setCurrentIndex(currentIndex + 1)}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            >
              <span>Câu sau</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* ======================== DẠNG 1 VIEW ======================== */}
      {subMode === 'type1' && (
        <div className="space-y-4">
          {/* Situation Card */}
          <div className="rounded-2xl border border-slate-200 dark:border-slate-700/80 bg-white/95 dark:bg-slate-900/90 p-5 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 rounded-lg bg-[#1B365D] dark:bg-sky-700 text-white text-xs font-bold">
                  {t1Item.code}
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-semibold">
                  {t1Item.topic}
                </span>
              </div>
              <ReadAloudButton text={t1Item.promptEn} accent={accent} label="Đọc tình huống" size="sm" />
            </div>

            <p className="text-sm sm:text-base font-medium leading-relaxed text-slate-900 dark:text-slate-100">
              {t1Item.promptEn}
            </p>
            {showVi && (
              <p className="mt-2.5 text-sm text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-slate-800/70 rounded-xl px-3.5 py-2.5 border border-slate-200/70 dark:border-slate-700/70">
                {t1Item.promptVi}
              </p>
            )}
          </div>

          {/* 3 Labeled Cards A / S / G */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {(
              [
                { part: 'A' as AsgPart, title: 'A — Action', text: t1Item.action },
                { part: 'S' as AsgPart, title: 'S — Saying', text: t1Item.saying },
                { part: 'G' as AsgPart, title: 'G — Goal', text: t1Item.goal },
              ] as const
            ).map(({ part, title, text }) => {
              const isPicked = t1Attempt.pickedPart === part;
              const isFlawed = t1Attempt.solved && t1Item.flawedPart === part;
              const isWrongPick = t1Attempt.solved && isPicked && !isFlawed;

              return (
                <div
                  key={part}
                  className={`rounded-2xl border p-4 transition flex flex-col justify-between gap-3 ${
                    isFlawed
                      ? 'border-amber-400 dark:border-amber-500 bg-amber-50/70 dark:bg-amber-950/30'
                      : isWrongPick
                      ? 'border-rose-300 dark:border-rose-700 bg-rose-50/60 dark:bg-rose-950/25'
                      : isPicked
                      ? 'border-sky-400 dark:border-sky-500 bg-sky-50/60 dark:bg-sky-950/30'
                      : 'border-slate-200 dark:border-slate-700/80 bg-white/95 dark:bg-slate-900/90'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="text-xs font-bold uppercase tracking-wide text-[#1B365D] dark:text-sky-300">
                        {title}
                      </span>
                      <ReadAloudButton text={text} accent={accent} />
                    </div>
                    <p className="text-sm leading-relaxed text-slate-800 dark:text-slate-200">
                      {text}
                    </p>
                  </div>
                  {isFlawed && (
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-700 dark:text-amber-300">
                      <AlertCircle className="w-3.5 h-3.5" />
                      <span>Phần có lỗi trong đề</span>
                    </span>
                  )}
                </div>
              );
            })}
          </div>

          {/* Step 1 & Step 2 Input Card */}
          <div className="rounded-2xl border border-slate-200 dark:border-slate-700/80 bg-white/95 dark:bg-slate-900/90 p-5 shadow-sm space-y-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400 mb-2">
                Bước 1: Chọn phần chưa phù hợp (1 trong 3 phần A / S / G)
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {(['A', 'S', 'G'] as AsgPart[]).map((part) => {
                  const selected = t1Attempt.pickedPart === part;
                  return (
                    <button
                      key={part}
                      type="button"
                      disabled={t1Attempt.solved}
                      onClick={() => updateT1({ pickedPart: part })}
                      className={`px-4 py-2.5 rounded-xl text-sm font-semibold border transition cursor-pointer disabled:cursor-default ${
                        selected
                          ? 'bg-[#1B365D] dark:bg-sky-600 text-white border-[#1B365D] dark:border-sky-500 shadow-xs'
                          : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700'
                      }`}
                    >
                      {ASG_LABELS[part].short}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <label
                  htmlFor={`t1-rewrite-${t1Item.id}`}
                  className="text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400"
                >
                  Bước 2: Viết lại phần bị lỗi bằng tiếng Anh cho chuẩn sư phạm
                </label>
                <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {countWords(t1Attempt.rewriteText)} từ
                </span>
              </div>
              <textarea
                id={`t1-rewrite-${t1Item.id}`}
                rows={3}
                value={t1Attempt.rewriteText}
                onChange={(e) => updateT1({ rewriteText: e.target.value })}
                placeholder={
                  t1Attempt.pickedPart === 'S'
                    ? 'Ví dụ: "Please hold your comments for a moment, and let\'s listen respectfully to your classmate."'
                    : 'Nhập câu tiếng Anh bạn sửa lại cho phần bị lỗi...'
                }
                className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 px-3.5 py-2.5 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500/50"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                disabled={!t1Attempt.pickedPart || t1Attempt.solved}
                onClick={handleSolveT1}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#2E6B9E] hover:bg-[#1B365D] dark:bg-sky-600 dark:hover:bg-sky-500 text-white text-sm font-bold transition cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed shadow-sm"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Giải bài</span>
              </button>

              {t1Attempt.solved && (
                <button
                  type="button"
                  onClick={() =>
                    setType1Attempts((prev) => ({
                      ...prev,
                      [t1Item.id]: DEFAULT_TYPE1_ATTEMPT,
                    }))
                  }
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Làm lại câu này</span>
                </button>
              )}
            </div>
          </div>

          {/* Solved Feedback for Type 1 */}
          {t1Attempt.solved && (
            <div className="space-y-4">
              {/* Verdict Banner */}
              <div
                className={`rounded-2xl border p-4 flex items-start gap-3 ${
                  t1Attempt.pickedPart === t1Item.flawedPart
                    ? 'border-emerald-300 dark:border-emerald-700 bg-emerald-50/90 dark:bg-emerald-950/40'
                    : 'border-rose-300 dark:border-rose-700 bg-rose-50/90 dark:bg-rose-950/40'
                }`}
              >
                {t1Attempt.pickedPart === t1Item.flawedPart ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                ) : (
                  <XCircle className="w-5 h-5 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
                )}
                <div className="space-y-1.5 text-sm">
                  <p
                    className={`font-bold ${
                      t1Attempt.pickedPart === t1Item.flawedPart
                        ? 'text-emerald-800 dark:text-emerald-200'
                        : 'text-rose-800 dark:text-rose-200'
                    }`}
                  >
                    {t1Attempt.pickedPart === t1Item.flawedPart
                      ? `Chính xác! Phần sai là ${ASG_LABELS[t1Item.flawedPart].full}.`
                      : `Chưa đúng — Bạn chọn ${
                          t1Attempt.pickedPart ? ASG_LABELS[t1Attempt.pickedPart].short : 'trống'
                        }, nhưng phần sai thực sự là ${ASG_LABELS[t1Item.flawedPart].full}.`}
                  </p>
                  <p className="text-slate-700 dark:text-slate-200 leading-relaxed">
                    {t1Item.flawReasonVi}
                  </p>
                </div>
              </div>

              {/* Model Corrected Answer */}
              <div className="rounded-2xl border border-slate-200 dark:border-slate-700/80 bg-white/95 dark:bg-slate-900/90 p-5 shadow-sm space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="text-sm font-bold text-[#1B365D] dark:text-sky-300">
                    Đoạn sửa mẫu (Model Answer — {ASG_LABELS[t1Item.flawedPart].short})
                  </h4>
                  <ReadAloudButton
                    text={t1Item.modelCorrectedEn}
                    accent={accent}
                    label="Nghe câu mẫu"
                    size="sm"
                  />
                </div>
                <p className="text-sm sm:text-base font-medium text-slate-900 dark:text-slate-100 bg-sky-50/70 dark:bg-sky-950/30 border border-sky-200 dark:border-sky-800/70 rounded-xl px-4 py-3 leading-relaxed">
                  {t1Item.modelCorrectedEn}
                </p>
                <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  {t1Item.modelExplanationVi}
                </p>

                <NotableInfoSection
                  vocab={t1Item.notableVocab}
                  grammar={t1Item.notableGrammar}
                  accent={accent}
                />
              </div>

              {/* Gemini Grading Prompt */}
              <GeminiPromptCard
                title="Prompt chấm bài cho Gemini (Dạng 1)"
                buttonLabel="Sao chép Prompt + Bài viết cho Gemini"
                promptText={buildType1GeminiPrompt(t1Item, t1Attempt)}
              />
            </div>
          )}
        </div>
      )}

      {/* ======================== DẠNG 2 VIEW ======================== */}
      {subMode === 'type2' && (
        <div className="space-y-4">
          {/* Situation + Teacher Handling Card */}
          <div className="rounded-2xl border border-slate-200 dark:border-slate-700/80 bg-white/95 dark:bg-slate-900/90 p-5 shadow-sm space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 rounded-lg bg-[#1B365D] dark:bg-sky-700 text-white text-xs font-bold">
                  {t2Item.code}
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-semibold">
                  {t2Item.topic}
                </span>
              </div>
              <ReadAloudButton
                text={t2Item.situationEn}
                accent={accent}
                label="Đọc tình huống"
                size="sm"
              />
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400 mb-1.5">
                Tình huống lớp học
              </p>
              <p className="text-sm sm:text-base font-medium leading-relaxed text-slate-900 dark:text-slate-100">
                {t2Item.situationEn}
              </p>
              {showVi && (
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-slate-800/70 rounded-xl px-3.5 py-2.5 border border-slate-200/70 dark:border-slate-700/70">
                  {t2Item.situationVi}
                </p>
              )}
            </div>

            <div className="rounded-xl border border-sky-200 dark:border-sky-800/70 bg-sky-50/60 dark:bg-sky-950/30 p-4">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                <span className="text-xs font-bold uppercase tracking-wide text-[#1B365D] dark:text-sky-300">
                  Quyết định / Cách xử lý của giáo viên
                </span>
                <ReadAloudButton
                  text={t2Item.teacherHandlingEn}
                  accent={accent}
                  label="Đọc cách xử lý"
                />
              </div>
              <p className="text-sm font-medium leading-relaxed text-slate-900 dark:text-slate-100">
                {t2Item.teacherHandlingEn}
              </p>
              {showVi && (
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                  {t2Item.teacherHandlingVi}
                </p>
              )}
            </div>
          </div>

          {/* Suitable / Unsuitable + Explanation Textarea */}
          <div className="rounded-2xl border border-slate-200 dark:border-slate-700/80 bg-white/95 dark:bg-slate-900/90 p-5 shadow-sm space-y-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400 mb-2">
                Bước 1: Đánh giá cách xử lý của giáo viên
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  disabled={t2Attempt.solved}
                  onClick={() => updateT2({ pickedVerdict: 'suitable' })}
                  className={`px-4 py-3 rounded-xl text-sm font-bold border transition cursor-pointer disabled:cursor-default flex items-center justify-center gap-2 ${
                    t2Attempt.pickedVerdict === 'suitable'
                      ? 'bg-emerald-600 text-white border-emerald-600 shadow-xs'
                      : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:bg-emerald-50 dark:hover:bg-emerald-950/40'
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Suitable (Phù hợp)</span>
                </button>
                <button
                  type="button"
                  disabled={t2Attempt.solved}
                  onClick={() => updateT2({ pickedVerdict: 'unsuitable' })}
                  className={`px-4 py-3 rounded-xl text-sm font-bold border transition cursor-pointer disabled:cursor-default flex items-center justify-center gap-2 ${
                    t2Attempt.pickedVerdict === 'unsuitable'
                      ? 'bg-rose-600 text-white border-rose-600 shadow-xs'
                      : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:bg-rose-50 dark:hover:bg-rose-950/40'
                  }`}
                >
                  <XCircle className="w-4 h-4" />
                  <span>Unsuitable (Không phù hợp)</span>
                </button>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <label
                  htmlFor={`t2-explain-${t2Item.id}`}
                  className="text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400"
                >
                  Bước 2: Giải thích bằng tiếng Anh vì sao cách xử lý đó phù hợp hoặc không phù hợp
                </label>
                <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {countWords(t2Attempt.explanationText)} từ
                </span>
              </div>
              <textarea
                id={`t2-explain-${t2Item.id}`}
                rows={3}
                value={t2Attempt.explanationText}
                onChange={(e) => updateT2({ explanationText: e.target.value })}
                placeholder="Ví dụ: This handling is unsuitable because..."
                className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 px-3.5 py-2.5 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500/50"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                disabled={!t2Attempt.pickedVerdict || t2Attempt.solved}
                onClick={handleSolveT2}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#2E6B9E] hover:bg-[#1B365D] dark:bg-sky-600 dark:hover:bg-sky-500 text-white text-sm font-bold transition cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed shadow-sm"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Giải bài</span>
              </button>

              {t2Attempt.solved && (
                <button
                  type="button"
                  onClick={() =>
                    setType2Attempts((prev) => ({
                      ...prev,
                      [t2Item.id]: DEFAULT_TYPE2_ATTEMPT,
                    }))
                  }
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Làm lại câu này</span>
                </button>
              )}
            </div>
          </div>

          {/* Solved Feedback for Type 2 */}
          {t2Attempt.solved && (
            <div className="space-y-4">
              <div
                className={`rounded-2xl border p-4 flex items-start gap-3 ${
                  t2Attempt.pickedVerdict === t2Item.verdict
                    ? 'border-emerald-300 dark:border-emerald-700 bg-emerald-50/90 dark:bg-emerald-950/40'
                    : 'border-rose-300 dark:border-rose-700 bg-rose-50/90 dark:bg-rose-950/40'
                }`}
              >
                {t2Attempt.pickedVerdict === t2Item.verdict ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                ) : (
                  <XCircle className="w-5 h-5 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
                )}
                <div className="space-y-1.5 text-sm">
                  <p
                    className={`font-bold ${
                      t2Attempt.pickedVerdict === t2Item.verdict
                        ? 'text-emerald-800 dark:text-emerald-200'
                        : 'text-rose-800 dark:text-rose-200'
                    }`}
                  >
                    Đáp án chuẩn:{' '}
                    {t2Item.verdict === 'suitable'
                      ? 'Suitable (Phù hợp)'
                      : 'Unsuitable (Không phù hợp)'}
                    {t2Attempt.pickedVerdict === t2Item.verdict
                      ? ' — Bạn đánh giá chính xác!'
                      : ' — Bạn chọn chưa khớp với đáp án chuẩn.'}
                  </p>
                  <p className="text-slate-700 dark:text-slate-200 leading-relaxed">
                    {t2Item.explanationVi}
                  </p>
                </div>
              </div>

              {/* Sample Explanations */}
              <div className="rounded-2xl border border-slate-200 dark:border-slate-700/80 bg-white/95 dark:bg-slate-900/90 p-5 shadow-sm space-y-3">
                <h4 className="text-sm font-bold text-[#1B365D] dark:text-sky-300">
                  Câu mẫu giải thích (Sample Explanations)
                </h4>
                <div className="space-y-2.5">
                  {t2Item.sampleExplanationsEn.map((sample, idx) => (
                    <div
                      key={sample}
                      className="flex items-start justify-between gap-3 rounded-xl bg-sky-50/60 dark:bg-sky-950/30 border border-sky-200/80 dark:border-sky-800/60 px-3.5 py-2.5"
                    >
                      <p className="text-sm text-slate-900 dark:text-slate-100 leading-relaxed">
                        <span className="font-bold text-sky-700 dark:text-sky-300 mr-1.5">
                          #{idx + 1}
                        </span>
                        {sample}
                      </p>
                      <ReadAloudButton text={sample} accent={accent} />
                    </div>
                  ))}
                </div>

                <NotableInfoSection
                  vocab={t2Item.notableVocab}
                  grammar={t2Item.notableGrammar}
                  accent={accent}
                />
              </div>

              {/* Gemini Prompt */}
              <GeminiPromptCard
                title="Prompt chấm bài cho Gemini (Dạng 2)"
                buttonLabel="Sao chép Prompt + Bài giải thích cho Gemini"
                promptText={buildType2GeminiPrompt(t2Item, t2Attempt)}
              />
            </div>
          )}
        </div>
      )}

      {/* ======================== DẠNG 3 VIEW ======================== */}
      {subMode === 'type3' && (
        <div className="space-y-4">
          {/* Situation + Given 2 Parts */}
          <div className="rounded-2xl border border-slate-200 dark:border-slate-700/80 bg-white/95 dark:bg-slate-900/90 p-5 shadow-sm space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 rounded-lg bg-[#1B365D] dark:bg-sky-700 text-white text-xs font-bold">
                  {t3Item.code}
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-semibold">
                  {t3Item.topic}
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 text-xs font-bold">
                  {t3Item.missingPart === 'saying' ? 'Tìm Saying' : 'Tìm Action'}
                </span>
              </div>
              <ReadAloudButton text={t3Item.promptEn} accent={accent} label="Đọc tình huống" size="sm" />
            </div>

            <p className="text-sm sm:text-base font-medium leading-relaxed text-slate-900 dark:text-slate-100">
              {t3Item.promptEn}
            </p>
            {showVi && (
              <p className="text-sm text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-slate-800/70 rounded-xl px-3.5 py-2.5 border border-slate-200/70 dark:border-slate-700/70">
                {t3Item.promptVi}
              </p>
            )}

            {/* 2 Given Parts */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/80 dark:bg-slate-800/60 p-3.5">
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span className="text-xs font-bold uppercase tracking-wide text-[#1B365D] dark:text-sky-300">
                    {t3Item.missingPart === 'saying' ? 'Phần cho sẵn: Action' : 'Phần cho sẵn: Saying'}
                  </span>
                  <ReadAloudButton text={t3Item.givenActionOrSayingEn} accent={accent} />
                </div>
                <p className="text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
                  {t3Item.givenActionOrSayingEn}
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/80 dark:bg-slate-800/60 p-3.5">
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span className="text-xs font-bold uppercase tracking-wide text-[#1B365D] dark:text-sky-300">
                    Phần cho sẵn: Goal
                  </span>
                  <ReadAloudButton text={t3Item.givenGoalEn} accent={accent} />
                </div>
                <p className="text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
                  {t3Item.givenGoalEn}
                </p>
              </div>
            </div>

            {/* Clear Instruction Banner */}
            <div className="rounded-xl bg-sky-50 dark:bg-sky-950/40 border border-sky-200 dark:border-sky-800/70 px-4 py-2.5 text-sm font-semibold text-[#1B365D] dark:text-sky-200">
              Chọn đúng {t3Item.requiredCount}{' '}
              {t3Item.missingPart === 'saying' ? 'Saying' : 'Action'} phù hợp nhất trong 6 câu A–F bên dưới
            </div>
          </div>

          {/* Selected Summary Tray */}
          <div className="rounded-2xl border border-slate-200 dark:border-slate-700/80 bg-white/95 dark:bg-slate-900/90 p-4 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
              <span className="text-xs font-bold uppercase tracking-wide text-slate-700 dark:text-slate-200">
                Đã chọn ({t3Attempt.selectedLetters.length}/{t3Item.requiredCount})
              </span>
              {type3LimitHint && (
                <span className="text-xs font-medium text-amber-700 dark:text-amber-300">
                  {type3LimitHint}
                </span>
              )}
            </div>

            {t3Attempt.selectedLetters.length === 0 ? (
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Chưa chọn phương án nào. Bấm vào các thẻ A–F bên dưới để chọn.
              </p>
            ) : (
              <div className="flex flex-wrap gap-2">
                {t3Attempt.selectedLetters.map((letter) => {
                  const opt = t3Item.options.find((o) => o.letter === letter);
                  return (
                    <span
                      key={letter}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#1B365D] dark:bg-sky-700 text-white text-xs font-semibold"
                    >
                      <span className="font-bold">{letter}</span>
                      {opt && (
                        <span className="max-w-[260px] truncate opacity-90">
                          {opt.textEn}
                        </span>
                      )}
                      {!t3Attempt.solved && (
                        <button
                          type="button"
                          onClick={() => toggleT3Option(letter)}
                          className="ml-0.5 p-0.5 rounded-full hover:bg-white/20 cursor-pointer"
                          title={`Bỏ chọn ${letter}`}
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </span>
                  );
                })}
              </div>
            )}
          </div>

          {/* 6-Option Box (A-F) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {t3Item.options.map((option) => {
              const isSelected = t3Attempt.selectedLetters.includes(option.letter);
              return (
                <div
                  key={option.letter}
                  role="button"
                  tabIndex={0}
                  onClick={() => toggleT3Option(option.letter)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      toggleT3Option(option.letter);
                    }
                  }}
                  className={`rounded-2xl border p-4 transition flex flex-col justify-between gap-2.5 ${
                    t3Attempt.solved ? 'cursor-default' : 'cursor-pointer hover:border-sky-400'
                  } ${
                    isSelected
                      ? 'border-sky-400 dark:border-sky-600 bg-slate-100/90 dark:bg-slate-800/70'
                      : 'border-slate-200 dark:border-slate-700/80 bg-white/95 dark:bg-slate-900/90'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span
                        className={`w-7 h-7 rounded-lg text-xs font-extrabold flex items-center justify-center ${
                          isSelected
                            ? 'bg-slate-500 text-white'
                            : 'bg-[#1B365D] dark:bg-sky-700 text-white'
                        }`}
                      >
                        {option.letter}
                      </span>
                      {isSelected && (
                        <span className="px-2 py-0.5 rounded-md bg-sky-100 dark:bg-sky-900/60 text-sky-800 dark:text-sky-200 text-[11px] font-bold">
                          Đã chọn (bấm để bỏ)
                        </span>
                      )}
                    </div>
                    <ReadAloudButton text={option.textEn} accent={accent} />
                  </div>

                  {/* CRITICAL: strikethrough + opacity-55 when selected */}
                  <p
                    className={`text-sm leading-relaxed text-slate-900 dark:text-slate-100 ${
                      isSelected ? 'line-through opacity-55' : ''
                    }`}
                  >
                    {option.textEn}
                  </p>

                  {showVi && (
                    <p
                      className={`text-xs text-slate-600 dark:text-slate-300 ${
                        isSelected ? 'line-through opacity-55' : ''
                      }`}
                    >
                      {option.textVi}
                    </p>
                  )}
                </div>
              );
            })}
          </div>

          {/* Solve / Reset Buttons */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              disabled={t3Attempt.selectedLetters.length === 0 || t3Attempt.solved}
              onClick={handleSolveT3}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#2E6B9E] hover:bg-[#1B365D] dark:bg-sky-600 dark:hover:bg-sky-500 text-white text-sm font-bold transition cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed shadow-sm"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Giải bài</span>
            </button>

            {t3Attempt.solved && (
              <button
                type="button"
                onClick={() => {
                  setType3LimitHint(null);
                  setType3Attempts((prev) => ({
                    ...prev,
                    [t3Item.id]: DEFAULT_TYPE3_ATTEMPT,
                  }));
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Làm lại câu này</span>
              </button>
            )}
          </div>

          {/* Solved Feedback for Type 3 */}
          {t3Attempt.solved && (
            <div className="space-y-4">
              {t3Evaluation.isExactMatch ? (
                <div className="rounded-2xl border border-emerald-300 dark:border-emerald-700 bg-emerald-50/90 dark:bg-emerald-950/40 p-4 flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                  <div className="space-y-1 text-sm">
                    <p className="font-bold text-emerald-800 dark:text-emerald-200">
                      Xuất sắc! Bạn đã chọn đúng toàn bộ {t3Item.requiredCount} phương án phù hợp nhất.
                    </p>
                    <p className="text-slate-700 dark:text-slate-200 leading-relaxed">
                      {t3Item.summaryExplanationVi}
                    </p>
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="rounded-2xl border border-amber-300 dark:border-amber-700 bg-amber-50/90 dark:bg-amber-950/35 p-4 flex items-start gap-3">
                    <AlertCircle className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                    <div className="space-y-1 text-sm">
                      <p className="font-bold text-amber-900 dark:text-amber-200">
                        Chưa khớp hoàn toàn — Xem chi tiết lỗi chọn và các đáp án chuẩn bên dưới.
                      </p>
                      <p className="text-slate-700 dark:text-slate-200 leading-relaxed">
                        {t3Item.summaryExplanationVi}
                      </p>
                    </div>
                  </div>

                  {/* Wrongly selected options */}
                  {t3Evaluation.wrongSelected.length > 0 && (
                    <div className="rounded-2xl border border-rose-200 dark:border-rose-800/80 bg-rose-50/70 dark:bg-rose-950/30 p-4 space-y-2.5">
                      <h4 className="text-sm font-bold text-rose-800 dark:text-rose-200 flex items-center gap-1.5">
                        <XCircle className="w-4 h-4" />
                        <span>Các câu bạn chọn sai &amp; Lý do sai</span>
                      </h4>
                      <div className="space-y-2">
                        {t3Evaluation.wrongSelected.map((opt) => (
                          <div
                            key={opt.letter}
                            className="rounded-xl bg-white/90 dark:bg-slate-900/80 border border-rose-200/80 dark:border-rose-800/60 p-3 text-sm space-y-1"
                          >
                            <div className="flex items-start justify-between gap-2">
                              <p className="font-semibold text-slate-900 dark:text-slate-100">
                                <span className="text-rose-700 dark:text-rose-300 font-bold mr-1.5">
                                  {opt.letter}.
                                </span>
                                {opt.textEn}
                              </p>
                              <ReadAloudButton text={opt.textEn} accent={accent} />
                            </div>
                            <p className="text-xs text-rose-700 dark:text-rose-300 leading-relaxed">
                              {opt.reasonVi}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Missed correct options */}
                  {t3Evaluation.missedCorrect.length > 0 && (
                    <div className="rounded-2xl border border-amber-200 dark:border-amber-800/80 bg-amber-50/60 dark:bg-amber-950/25 p-4 space-y-2.5">
                      <h4 className="text-sm font-bold text-amber-800 dark:text-amber-200 flex items-center gap-1.5">
                        <AlertCircle className="w-4 h-4" />
                        <span>Đáp án đúng bạn bỏ sót</span>
                      </h4>
                      <div className="space-y-2">
                        {t3Evaluation.missedCorrect.map((opt) => (
                          <div
                            key={opt.letter}
                            className="rounded-xl bg-white/90 dark:bg-slate-900/80 border border-amber-200/80 dark:border-amber-800/60 p-3 text-sm space-y-1"
                          >
                            <div className="flex items-start justify-between gap-2">
                              <p className="font-semibold text-slate-900 dark:text-slate-100">
                                <span className="text-amber-700 dark:text-amber-300 font-bold mr-1.5">
                                  {opt.letter}.
                                </span>
                                {opt.textEn}
                              </p>
                              <ReadAloudButton text={opt.textEn} accent={accent} />
                            </div>
                            <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                              {opt.reasonVi}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* All correct options & reasons */}
              <div className="rounded-2xl border border-slate-200 dark:border-slate-700/80 bg-white/95 dark:bg-slate-900/90 p-5 shadow-sm space-y-3">
                <h4 className="text-sm font-bold text-emerald-700 dark:text-emerald-300 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Tất cả đáp án đúng &amp; Giải thích lý do đúng</span>
                </h4>
                <div className="space-y-2.5">
                  {t3Evaluation.correctOptions.map((opt) => (
                    <div
                      key={opt.letter}
                      className="rounded-xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/60 p-3.5 space-y-1.5"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-sm font-semibold text-slate-900 dark:text-slate-100 leading-relaxed">
                          <span className="text-emerald-700 dark:text-emerald-300 font-bold mr-1.5">
                            {opt.letter}.
                          </span>
                          {opt.textEn}
                        </p>
                        <ReadAloudButton text={opt.textEn} accent={accent} />
                      </div>
                      <p className="text-xs text-slate-600 dark:text-slate-300">{opt.textVi}</p>
                      <p className="text-xs font-medium text-emerald-800 dark:text-emerald-300 leading-relaxed">
                        {opt.reasonVi}
                      </p>
                    </div>
                  ))}
                </div>

                <NotableInfoSection vocab={t3Item.notableVocab} accent={accent} />
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
