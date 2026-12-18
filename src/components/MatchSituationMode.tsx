import React, { useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Eye,
  EyeOff,
  GraduationCap,
  HelpCircle,
  Languages,
  Lightbulb,
  RotateCcw,
  Sparkles,
  Volume2,
  XCircle,
} from 'lucide-react';
import { MATCH_SITUATION_SETS } from '../data/matchSituations';
import { MatchActionLetter, MatchGoalRoman } from '../types';
import { isSpeechSupported, speakEnglish, SpeechAccent } from '../utils/speech';

interface MatchSituationModeProps {
  onActivity?: () => void;
}

type QuestionNumber = 1 | 2 | 3 | 4 | 5;

interface RowAnswer {
  action: MatchActionLetter | '';
  goal: MatchGoalRoman | '';
}

type SetAnswers = Record<QuestionNumber, RowAnswer>;

type PoolViewMode = 'both' | 'actions' | 'goals';

const QUESTION_NUMBERS: QuestionNumber[] = [1, 2, 3, 4, 5];
const ACTION_LETTERS: MatchActionLetter[] = ['A', 'B', 'C', 'D', 'E', 'F', 'G'];
const GOAL_ROMANS: MatchGoalRoman[] = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII'];

function createEmptyAnswers(): SetAnswers {
  return {
    1: { action: '', goal: '' },
    2: { action: '', goal: '' },
    3: { action: '', goal: '' },
    4: { action: '', goal: '' },
    5: { action: '', goal: '' },
  };
}

export const MatchSituationMode: React.FC<MatchSituationModeProps> = ({ onActivity }) => {
  const [activeSetId, setActiveSetId] = useState<string>(MATCH_SITUATION_SETS[0].id);
  const [accent, setAccent] = useState<SpeechAccent>('en-GB');
  const [answersBySet, setAnswersBySet] = useState<Record<string, SetAnswers>>({});
  const [submittedBySet, setSubmittedBySet] = useState<Record<string, boolean>>({});
  const [visiblePromptVi, setVisiblePromptVi] = useState<Record<string, boolean>>({});
  const [showPoolVi, setShowPoolVi] = useState<boolean>(false);
  const [poolView, setPoolView] = useState<PoolViewMode>('both');
  const [showTaskGuide, setShowTaskGuide] = useState<boolean>(false);

  const speechAvailable = isSpeechSupported();

  const activeSetIndex = useMemo(() => {
    const idx = MATCH_SITUATION_SETS.findIndex((s) => s.id === activeSetId);
    return idx >= 0 ? idx : 0;
  }, [activeSetId]);

  const currentSet = MATCH_SITUATION_SETS[activeSetIndex] ?? MATCH_SITUATION_SETS[0];

  const currentAnswers: SetAnswers = useMemo(
    () => answersBySet[currentSet.id] ?? createEmptyAnswers(),
    [answersBySet, currentSet.id]
  );

  const isSubmitted = Boolean(submittedBySet[currentSet.id]);

  // Map selected letters/numerals -> question number for strikethrough & reassignment
  const selectedActionToQuestion = useMemo(() => {
    const map: Partial<Record<MatchActionLetter, QuestionNumber>> = {};
    for (const qNum of QUESTION_NUMBERS) {
      const val = currentAnswers[qNum].action;
      if (val) {
        map[val] = qNum;
      }
    }
    return map;
  }, [currentAnswers]);

  const selectedGoalToQuestion = useMemo(() => {
    const map: Partial<Record<MatchGoalRoman, QuestionNumber>> = {};
    for (const qNum of QUESTION_NUMBERS) {
      const val = currentAnswers[qNum].goal;
      if (val) {
        map[val] = qNum;
      }
    }
    return map;
  }, [currentAnswers]);

  const scoreStats = useMemo(() => {
    let fullPairs = 0;
    let correctCells = 0;
    for (const q of currentSet.questions) {
      const row = currentAnswers[q.number];
      const actionOk = row.action === q.correctAction;
      const goalOk = row.goal === q.correctGoal;
      if (actionOk) correctCells += 1;
      if (goalOk) correctCells += 1;
      if (actionOk && goalOk) fullPairs += 1;
    }
    const scaledScore = (fullPairs * 0.2).toFixed(2);
    return { fullPairs, correctCells, scaledScore };
  }, [currentAnswers, currentSet.questions]);

  const unusedItems = useMemo(() => {
    const usedActions = new Set(currentSet.questions.map((q) => q.correctAction));
    const usedGoals = new Set(currentSet.questions.map((q) => q.correctGoal));
    return {
      actions: ACTION_LETTERS.filter((letter) => !usedActions.has(letter)),
      goals: GOAL_ROMANS.filter((roman) => !usedGoals.has(roman)),
    };
  }, [currentSet]);

  const handleSelectAction = (qNum: QuestionNumber, nextVal: MatchActionLetter | '') => {
    setAnswersBySet((prev) => {
      const base = prev[currentSet.id] ?? createEmptyAnswers();
      const updated: SetAnswers = {
        1: { ...base[1] },
        2: { ...base[2] },
        3: { ...base[3] },
        4: { ...base[4] },
        5: { ...base[5] },
      };

      // Enforce 1-to-1 reassignment so crossed-out badges stay unambiguous
      if (nextVal !== '') {
        for (const num of QUESTION_NUMBERS) {
          if (num !== qNum && updated[num].action === nextVal) {
            updated[num].action = '';
          }
        }
      }
      updated[qNum].action = nextVal;
      return { ...prev, [currentSet.id]: updated };
    });
  };

  const handleSelectGoal = (qNum: QuestionNumber, nextVal: MatchGoalRoman | '') => {
    setAnswersBySet((prev) => {
      const base = prev[currentSet.id] ?? createEmptyAnswers();
      const updated: SetAnswers = {
        1: { ...base[1] },
        2: { ...base[2] },
        3: { ...base[3] },
        4: { ...base[4] },
        5: { ...base[5] },
      };

      if (nextVal !== '') {
        for (const num of QUESTION_NUMBERS) {
          if (num !== qNum && updated[num].goal === nextVal) {
            updated[num].goal = '';
          }
        }
      }
      updated[qNum].goal = nextVal;
      return { ...prev, [currentSet.id]: updated };
    });
  };

  const handleSubmit = () => {
    setSubmittedBySet((prev) => ({ ...prev, [currentSet.id]: true }));
    onActivity?.();
  };

  const handleResetCurrentSet = () => {
    setAnswersBySet((prev) => ({ ...prev, [currentSet.id]: createEmptyAnswers() }));
    setSubmittedBySet((prev) => ({ ...prev, [currentSet.id]: false }));
  };

  const togglePromptTranslation = (qNum: QuestionNumber) => {
    const key = `${currentSet.id}-${qNum}`;
    setVisiblePromptVi((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const answeredCellCount = QUESTION_NUMBERS.reduce((acc, qNum) => {
    const row = currentAnswers[qNum];
    return acc + (row.action ? 1 : 0) + (row.goal ? 1 : 0);
  }, 0);

  const handleGoPrevSet = () => {
    if (activeSetIndex > 0) {
      setActiveSetId(MATCH_SITUATION_SETS[activeSetIndex - 1].id);
    }
  };

  const handleGoNextSet = () => {
    if (activeSetIndex < MATCH_SITUATION_SETS.length - 1) {
      setActiveSetId(MATCH_SITUATION_SETS[activeSetIndex + 1].id);
    }
  };

  const scrollToSolution = () => {
    document.getElementById('match-solution-section')?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  };

  const renderPoolOptionCard = (
    kind: 'action' | 'goal',
    code: MatchActionLetter | MatchGoalRoman,
    item: { textEn: string; textVi: string },
    chosenByQuestion: QuestionNumber | undefined
  ) => {
    const isSelected = Boolean(chosenByQuestion);
    const badgeClasses = isSelected
      ? 'bg-slate-300 text-slate-700 dark:bg-slate-700 dark:text-slate-300'
      : kind === 'action'
      ? 'bg-[#DBEAFE] text-[#1D4ED8] dark:bg-blue-950 dark:text-blue-300'
      : 'bg-indigo-100 text-indigo-800 dark:bg-indigo-950 dark:text-indigo-300';

    return (
      <div
        key={code}
        className={`p-2 rounded-xl border transition text-xs leading-snug ${
          isSelected
            ? 'bg-slate-100/80 dark:bg-slate-800/50 border-slate-200 dark:border-slate-700 opacity-50'
            : 'bg-[#F5F7FA]/90 dark:bg-slate-800/80 border-[#E2E8F0] dark:border-slate-700'
        }`}
      >
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-start gap-2 min-w-0">
            <span
              className={`min-w-6 px-1 h-6 rounded-md text-[11px] font-bold flex items-center justify-center shrink-0 ${badgeClasses}`}
            >
              {code}
            </span>
            <div className="min-w-0 space-y-1">
              <p
                className={`text-xs leading-snug text-[#1F2933] dark:text-slate-100 ${
                  isSelected ? 'line-through' : ''
                }`}
              >
                {item.textEn}
              </p>
              {(showPoolVi || isSubmitted) && (
                <p className="text-[11px] text-[#475569] dark:text-slate-400 italic leading-snug">
                  {item.textVi}
                </p>
              )}
              {isSelected && (
                <span className="inline-block px-1.5 py-0.5 rounded-full bg-amber-100 dark:bg-amber-950/70 text-amber-800 dark:text-amber-300 text-[10px] font-bold">
                  Câu {chosenByQuestion}
                </span>
              )}
            </div>
          </div>

          {speechAvailable && (
            <button
              type="button"
              onClick={() => speakEnglish(item.textEn, accent)}
              title={`Nghe ${kind === 'action' ? 'Action' : 'Goal'} ${code}`}
              className="p-1 rounded-md border border-[#E2E8F0] dark:border-slate-700 bg-white dark:bg-slate-900 text-[#2E6B9E] dark:text-sky-300 hover:bg-[#DBEAFE] dark:hover:bg-slate-700 transition cursor-pointer shrink-0"
            >
              <Volume2 className="w-3 h-3" />
            </button>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-3.5">
      {/* Compact Top Bar: Set Dropdown + Prev/Next + Horizontal Pill Strip + Controls */}
      <div className="bg-white/95 dark:bg-slate-900/90 backdrop-blur-sm rounded-2xl border border-[#E2E8F0] dark:border-slate-700/80 p-3 sm:p-3.5 shadow-xs space-y-2.5">
        {/* Row 1: Set select + Prev/Next + Action Controls */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5 flex-1 min-w-[260px]">
            <button
              type="button"
              onClick={handleGoPrevSet}
              disabled={activeSetIndex === 0}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-[#E2E8F0] dark:border-slate-700 bg-[#F5F7FA] dark:bg-slate-800 text-xs font-semibold text-[#1B365D] dark:text-slate-200 hover:border-[#2E6B9E] disabled:opacity-40 transition cursor-pointer"
              title="Đề trước"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Trước</span>
            </button>

            <select
              aria-label="Chọn bộ đề Match Situation"
              value={currentSet.id}
              onChange={(e) => setActiveSetId(e.target.value)}
              className="flex-1 min-w-[180px] max-w-md px-2.5 py-1.5 rounded-lg border border-[#E2E8F0] dark:border-slate-700 bg-[#F5F7FA] dark:bg-slate-800 text-xs sm:text-sm font-bold text-[#1B365D] dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#2E6B9E]"
            >
              {MATCH_SITUATION_SETS.map((set, index) => {
                const setDone = Boolean(submittedBySet[set.id]);
                return (
                  <option key={set.id} value={set.id}>
                    Đề {index + 1}: {set.titleVi} [{set.badgeVi}]{setDone ? ' ✓' : ''}
                  </option>
                );
              })}
            </select>

            <button
              type="button"
              onClick={handleGoNextSet}
              disabled={activeSetIndex === MATCH_SITUATION_SETS.length - 1}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-[#E2E8F0] dark:border-slate-700 bg-[#F5F7FA] dark:bg-slate-800 text-xs font-semibold text-[#1B365D] dark:text-slate-200 hover:border-[#2E6B9E] disabled:opacity-40 transition cursor-pointer"
              title="Đề tiếp theo"
            >
              <span className="hidden sm:inline">Tiếp</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {/* UK / US Accent Toggle */}
            <div className="inline-flex items-center rounded-lg border border-[#E2E8F0] dark:border-slate-700 bg-[#F5F7FA] dark:bg-slate-800 p-0.5">
              <button
                type="button"
                onClick={() => setAccent('en-GB')}
                className={`px-2 py-1 rounded-md text-[11px] font-semibold transition cursor-pointer ${
                  accent === 'en-GB'
                    ? 'bg-[#1B365D] text-white dark:bg-sky-600'
                    : 'text-[#475569] dark:text-slate-300 hover:text-[#1F2933]'
                }`}
              >
                UK
              </button>
              <button
                type="button"
                onClick={() => setAccent('en-US')}
                className={`px-2 py-1 rounded-md text-[11px] font-semibold transition cursor-pointer ${
                  accent === 'en-US'
                    ? 'bg-[#1B365D] text-white dark:bg-sky-600'
                    : 'text-[#475569] dark:text-slate-300 hover:text-[#1F2933]'
                }`}
              >
                US
              </button>
            </div>

            <button
              type="button"
              onClick={() => setShowPoolVi((prev) => !prev)}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-[#E2E8F0] dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-semibold text-[#1F2933] dark:text-slate-200 hover:border-[#2E6B9E] transition cursor-pointer"
            >
              {showPoolVi ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
              <span>{showPoolVi ? 'Ẩn dịch' : 'Hiện dịch'}</span>
            </button>

            <button
              type="button"
              onClick={handleResetCurrentSet}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-[#E2E8F0] dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-semibold text-[#475569] dark:text-slate-300 hover:bg-[#F5F7FA] dark:hover:bg-slate-700 transition cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Làm lại</span>
            </button>
          </div>
        </div>

        {/* Row 2: Single-row Horizontal Scrollable Pill Strip for Đề 1..Đề 15 */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
          {MATCH_SITUATION_SETS.map((set, index) => {
            const active = set.id === currentSet.id;
            const setDone = Boolean(submittedBySet[set.id]);
            return (
              <button
                key={set.id}
                type="button"
                onClick={() => setActiveSetId(set.id)}
                title={`${set.titleVi} (${set.badgeVi})`}
                className={`px-2.5 py-1 rounded-lg border text-xs font-bold transition cursor-pointer inline-flex items-center gap-1 shrink-0 ${
                  active
                    ? 'bg-[#1B365D] text-white border-[#1B365D] shadow-xs dark:bg-sky-600 dark:border-sky-500'
                    : 'bg-[#F5F7FA] text-[#1F2933] border-[#E2E8F0] hover:border-[#2E6B9E] dark:bg-slate-800 dark:text-slate-200 dark:border-slate-700 dark:hover:border-sky-500'
                }`}
              >
                <span>Đề {index + 1}</span>
                {setDone && (
                  <CheckCircle2
                    className={`w-3 h-3 ${
                      active ? 'text-emerald-300' : 'text-emerald-600 dark:text-emerald-400'
                    }`}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Row 3: Compact Set Info + Collapsible 1-line Task 2 Instruction */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-1.5 border-t border-[#E2E8F0] dark:border-slate-700/80 text-xs">
          <div className="flex flex-wrap items-center gap-2 min-w-0">
            <span className="font-bold text-[#1B365D] dark:text-sky-200 truncate">
              {currentSet.titleVi}
            </span>
            <span
              className={`px-2 py-0.5 rounded-full text-[10px] font-bold shrink-0 ${
                currentSet.sourceType === 'from-practice'
                  ? 'bg-[#DBEAFE] text-[#1D4ED8] dark:bg-blue-950/70 dark:text-blue-300'
                  : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300'
              }`}
            >
              {currentSet.badgeVi}
            </span>
            <span className="text-[#475569] dark:text-slate-400 hidden md:inline truncate">
              — {currentSet.descriptionVi}
            </span>
          </div>

          <button
            type="button"
            onClick={() => setShowTaskGuide((prev) => !prev)}
            className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-[#1B365D]/10 dark:bg-sky-950/60 text-[#1B365D] dark:text-sky-300 text-[11px] font-semibold hover:bg-[#1B365D]/15 transition cursor-pointer shrink-0"
          >
            <BookOpen className="w-3 h-3" />
            <span>Task 2 · 1,00đ (5×0,20)</span>
            {showTaskGuide ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
          </button>
        </div>

        {showTaskGuide && (
          <div className="rounded-xl bg-[#1B365D] dark:bg-slate-800/90 border border-[#1B365D] dark:border-sky-800/80 text-white px-3.5 py-2.5 text-xs space-y-0.5">
            <p className="font-bold text-sky-200">
              PART 3. CLASSROOM LANGUAGE AND SITUATIONS — Task 2. Match the Situation (1,00 điểm – 5 × 0,20)
            </p>
            <p className="text-slate-200">
              Đọc 5 tình huống, ghép mỗi tình huống với 1 Action (A–G) và 1 Goal (I–VII) phù hợp nhất. Có 2 Actions và 2
              Goals không sử dụng.
            </p>
          </div>
        )}
      </div>

      {/* 3-Column Simultaneous Desktop Cockpit */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-3.5 items-start">
        {/* Column 1: 5 Tình huống (Situations 1–5) */}
        <section className="xl:col-span-4 space-y-2">
          <div className="flex items-center justify-between px-1">
            <h3 className="text-xs font-bold uppercase tracking-wide text-[#1B365D] dark:text-sky-300">
              5 Tình huống (1–5)
            </h3>
            <span className="text-[11px] text-[#475569] dark:text-slate-400">
              Phát âm: {accent === 'en-GB' ? 'UK' : 'US'}
            </span>
          </div>

          <div className="space-y-2">
            {currentSet.questions.map((q) => {
              const promptKey = `${currentSet.id}-${q.number}`;
              const showVi = Boolean(visiblePromptVi[promptKey]);
              const row = currentAnswers[q.number];
              const hasAnyChoice = Boolean(row.action || row.goal);
              const isBothChosen = Boolean(row.action && row.goal);

              return (
                <div
                  key={q.number}
                  className="bg-white/95 dark:bg-slate-900/90 rounded-xl border border-[#E2E8F0] dark:border-slate-700/80 p-2.5 sm:p-3 shadow-xs space-y-1.5"
                >
                  {/* Header row: number badge, live selection badge, Volume2, Dịch */}
                  <div className="flex items-center justify-between gap-1.5">
                    <div className="flex items-center gap-1.5 min-w-0">
                      <span className="w-6 h-6 rounded-md bg-[#1B365D] dark:bg-sky-600 text-white text-xs font-bold flex items-center justify-center shrink-0">
                        {q.number}
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded-full text-[11px] font-bold truncate ${
                          isBothChosen
                            ? 'bg-[#DCFCE7] text-[#15803D] dark:bg-emerald-950/70 dark:text-emerald-300'
                            : hasAnyChoice
                            ? 'bg-[#DBEAFE] text-[#1D4ED8] dark:bg-blue-950/70 dark:text-blue-300'
                            : 'bg-slate-100 text-[#475569] dark:bg-slate-800 dark:text-slate-400'
                        }`}
                      >
                        {hasAnyChoice
                          ? `A: ${row.action || '—'} · G: ${row.goal || '—'}`
                          : 'Chưa ghép'}
                      </span>
                    </div>

                    <div className="flex items-center gap-1 shrink-0">
                      {speechAvailable && (
                        <button
                          type="button"
                          onClick={() => speakEnglish(q.promptEn, accent)}
                          title="Nghe tình huống"
                          className="p-1.5 rounded-md border border-[#E2E8F0] dark:border-slate-700 bg-[#F5F7FA] dark:bg-slate-800 text-[#2E6B9E] dark:text-sky-300 hover:bg-[#DBEAFE] dark:hover:bg-slate-700 transition cursor-pointer"
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => togglePromptTranslation(q.number)}
                        className="inline-flex items-center gap-1 px-2 py-1 rounded-md border border-[#E2E8F0] dark:border-slate-700 bg-[#F5F7FA] dark:bg-slate-800 text-[11px] font-semibold text-[#475569] dark:text-slate-300 hover:border-[#2E6B9E] transition cursor-pointer"
                      >
                        <Languages className="w-3 h-3" />
                        <span>{showVi ? 'Ẩn' : 'Dịch'}</span>
                      </button>
                    </div>
                  </div>

                  <p className="text-[13px] font-medium text-[#1F2933] dark:text-slate-100 leading-snug">
                    {q.promptEn}
                  </p>

                  {showVi && (
                    <div className="p-2 rounded-lg bg-[#F5F7FA] dark:bg-slate-800/80 border border-[#E2E8F0] dark:border-slate-700 text-xs text-[#475569] dark:text-slate-300 leading-snug">
                      {q.promptVi}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Column 2: Đáp án Actions (A–G) & Goals (I–VII) */}
        <section className="xl:col-span-5 bg-white/95 dark:bg-slate-900/90 rounded-2xl border border-[#E2E8F0] dark:border-slate-700/80 p-3 shadow-xs space-y-2.5">
          {/* Compact Header Bar with View Filter Pills */}
          <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[#E2E8F0] dark:border-slate-700/80">
            <h3 className="text-xs font-bold uppercase tracking-wide text-[#1B365D] dark:text-sky-300">
              Đáp án Actions & Goals
            </h3>

            <div className="inline-flex items-center rounded-lg border border-[#E2E8F0] dark:border-slate-700 bg-[#F5F7FA] dark:bg-slate-800 p-0.5">
              {(
                [
                  { id: 'both', label: 'Song song' },
                  { id: 'actions', label: 'Actions (A–G)' },
                  { id: 'goals', label: 'Goals (I–VII)' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setPoolView(tab.id)}
                  className={`px-2 py-1 rounded-md text-[11px] font-semibold transition cursor-pointer ${
                    poolView === tab.id
                      ? 'bg-[#1B365D] text-white dark:bg-sky-600'
                      : 'text-[#475569] dark:text-slate-300 hover:text-[#1F2933] dark:hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div
            className={
              poolView === 'both'
                ? 'grid grid-cols-1 sm:grid-cols-2 gap-2.5'
                : 'grid grid-cols-1 gap-2'
            }
          >
            {poolView !== 'goals' && (
              <div className="space-y-1.5">
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#1D4ED8] dark:text-blue-300 px-0.5">
                  Actions (A–G) · dư 2
                </div>
                <div className="space-y-1.5">
                  {ACTION_LETTERS.map((letter) =>
                    renderPoolOptionCard(
                      'action',
                      letter,
                      currentSet.actions[letter],
                      selectedActionToQuestion[letter]
                    )
                  )}
                </div>
              </div>
            )}

            {poolView !== 'actions' && (
              <div className="space-y-1.5">
                <div className="text-[11px] font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-300 px-0.5">
                  Goals (I–VII) · dư 2
                </div>
                <div className="space-y-1.5">
                  {GOAL_ROMANS.map((roman) =>
                    renderPoolOptionCard(
                      'goal',
                      roman,
                      currentSet.goals[roman],
                      selectedGoalToQuestion[roman]
                    )
                  )}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Column 3: Sticky Answer Table (Mẫu Bảng Trả Lời - Task 2) */}
        <section className="xl:col-span-3 xl:sticky xl:top-3 bg-white/95 dark:bg-slate-900/90 rounded-2xl border border-[#E2E8F0] dark:border-slate-700/80 p-3 shadow-xs space-y-2.5">
          <div className="flex items-center justify-between gap-2 pb-1.5 border-b border-[#E2E8F0] dark:border-slate-700/80">
            <h3 className="text-xs font-bold uppercase tracking-wide text-[#1B365D] dark:text-sky-300">
              Mẫu Bảng Trả Lời
            </h3>
            <span className="px-2 py-0.5 rounded-full bg-[#F5F7FA] dark:bg-slate-800 border border-[#E2E8F0] dark:border-slate-700 text-[11px] font-bold text-[#475569] dark:text-slate-300 tabular-nums">
              {answeredCellCount}/10 ô
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-xs">
              <thead>
                <tr className="bg-[#F5F7FA] dark:bg-slate-800 text-[#1B365D] dark:text-sky-200">
                  <th className="border border-[#E2E8F0] dark:border-slate-700 px-1.5 py-1.5 text-center font-bold w-11">
                    Câu
                  </th>
                  <th className="border border-[#E2E8F0] dark:border-slate-700 px-1.5 py-1.5 text-left font-bold">
                    Action (A–G)
                  </th>
                  <th className="border border-[#E2E8F0] dark:border-slate-700 px-1.5 py-1.5 text-left font-bold">
                    Goal (I–VII)
                  </th>
                </tr>
              </thead>
              <tbody>
                {currentSet.questions.map((q) => {
                  const row = currentAnswers[q.number];
                  const actionCorrect = isSubmitted && row.action === q.correctAction;
                  const actionWrong = isSubmitted && row.action !== q.correctAction;
                  const goalCorrect = isSubmitted && row.goal === q.correctGoal;
                  const goalWrong = isSubmitted && row.goal !== q.correctGoal;

                  return (
                    <tr key={q.number} className="bg-white dark:bg-slate-900">
                      <td className="border border-[#E2E8F0] dark:border-slate-700 px-1.5 py-1.5 text-center font-bold text-[#1B365D] dark:text-sky-300">
                        Q{q.number}
                      </td>

                      {/* Action Cell */}
                      <td
                        className={`border border-[#E2E8F0] dark:border-slate-700 px-1.5 py-1.5 transition ${
                          actionCorrect
                            ? 'bg-[#DCFCE7] dark:bg-emerald-950/50'
                            : actionWrong
                            ? 'bg-[#FEE2E2] dark:bg-rose-950/50'
                            : ''
                        }`}
                      >
                        <div className="flex items-center gap-1">
                          <select
                            aria-label={`Question ${q.number} Action`}
                            value={row.action}
                            onChange={(e) =>
                              handleSelectAction(q.number, e.target.value as MatchActionLetter | '')
                            }
                            className="w-full rounded-md border border-[#E2E8F0] dark:border-slate-600 bg-white dark:bg-slate-800 py-1 px-1.5 text-xs font-semibold text-[#1F2933] dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#2E6B9E]"
                          >
                            <option value="">—</option>
                            {ACTION_LETTERS.map((letter) => {
                              const usedBy = selectedActionToQuestion[letter];
                              const suffix = usedBy && usedBy !== q.number ? ` (Q${usedBy})` : '';
                              return (
                                <option key={letter} value={letter}>
                                  {letter}
                                  {suffix}
                                </option>
                              );
                            })}
                          </select>

                          {isSubmitted && (
                            <span className="shrink-0">
                              {actionCorrect ? (
                                <CheckCircle2 className="w-3.5 h-3.5 text-[#15803D] dark:text-emerald-400" />
                              ) : (
                                <XCircle className="w-3.5 h-3.5 text-[#B91C1C] dark:text-rose-400" />
                              )}
                            </span>
                          )}
                        </div>
                        {actionWrong && (
                          <p className="mt-0.5 text-[10px] font-bold text-[#B91C1C] dark:text-rose-300">
                            Đúng: {q.correctAction}
                          </p>
                        )}
                      </td>

                      {/* Goal Cell */}
                      <td
                        className={`border border-[#E2E8F0] dark:border-slate-700 px-1.5 py-1.5 transition ${
                          goalCorrect
                            ? 'bg-[#DCFCE7] dark:bg-emerald-950/50'
                            : goalWrong
                            ? 'bg-[#FEE2E2] dark:bg-rose-950/50'
                            : ''
                        }`}
                      >
                        <div className="flex items-center gap-1">
                          <select
                            aria-label={`Question ${q.number} Goal`}
                            value={row.goal}
                            onChange={(e) =>
                              handleSelectGoal(q.number, e.target.value as MatchGoalRoman | '')
                            }
                            className="w-full rounded-md border border-[#E2E8F0] dark:border-slate-600 bg-white dark:bg-slate-800 py-1 px-1.5 text-xs font-semibold text-[#1F2933] dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#2E6B9E]"
                          >
                            <option value="">—</option>
                            {GOAL_ROMANS.map((roman) => {
                              const usedBy = selectedGoalToQuestion[roman];
                              const suffix = usedBy && usedBy !== q.number ? ` (Q${usedBy})` : '';
                              return (
                                <option key={roman} value={roman}>
                                  {roman}
                                  {suffix}
                                </option>
                              );
                            })}
                          </select>

                          {isSubmitted && (
                            <span className="shrink-0">
                              {goalCorrect ? (
                                <CheckCircle2 className="w-3.5 h-3.5 text-[#15803D] dark:text-emerald-400" />
                              ) : (
                                <XCircle className="w-3.5 h-3.5 text-[#B91C1C] dark:text-rose-400" />
                              )}
                            </span>
                          )}
                        </div>
                        {goalWrong && (
                          <p className="mt-0.5 text-[10px] font-bold text-[#B91C1C] dark:text-rose-300">
                            Đúng: {q.correctGoal}
                          </p>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <button
            type="button"
            onClick={handleSubmit}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-[#1B365D] hover:bg-[#2E6B9E] dark:bg-sky-600 dark:hover:bg-sky-500 text-white font-bold text-xs sm:text-sm shadow-xs transition cursor-pointer"
          >
            <Sparkles className="w-4 h-4" />
            <span>Giải bài</span>
          </button>

          {isSubmitted && (
            <div className="space-y-2 pt-1 border-t border-[#E2E8F0] dark:border-slate-700/80">
              <div className="flex items-center gap-2 px-2.5 py-2 rounded-xl bg-[#DCFCE7] dark:bg-emerald-950/60 border border-emerald-300 dark:border-emerald-700 text-[#15803D] dark:text-emerald-300 text-xs font-bold">
                <GraduationCap className="w-4 h-4 shrink-0" />
                <span>
                  {scoreStats.fullPairs}/5 câu · {scoreStats.correctCells}/10 ô · {scoreStats.scaledScore}/1.00
                </span>
              </div>

              <button
                type="button"
                onClick={scrollToSolution}
                className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#2E6B9E]/40 dark:border-sky-500/50 bg-[#DBEAFE]/50 dark:bg-sky-950/50 hover:bg-[#DBEAFE] dark:hover:bg-sky-900/60 text-xs font-bold text-[#1B365D] dark:text-sky-300 transition cursor-pointer"
              >
                <span>Xem giải thích chi tiết</span>
                <ArrowDown className="w-3.5 h-3.5" />
              </button>
            </div>
          )}

          <p className="text-[11px] italic text-[#475569] dark:text-slate-400">
            Chọn trùng chữ cái ở câu khác sẽ tự động chuyển sang câu mới.
          </p>
        </section>
      </div>

      {/* Detailed Solution & Explanation Panel (Visible after "Giải bài") */}
      {isSubmitted && (
        <section id="match-solution-section" className="space-y-4 scroll-mt-4">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <h3 className="text-base sm:text-lg font-bold text-[#1B365D] dark:text-sky-200 flex items-center gap-2">
              <Lightbulb className="w-5 h-5 text-amber-500" />
              Lời giải chi tiết & Phân tích Sư phạm (Câu 1–5)
            </h3>
            <span className="text-xs font-semibold text-[#475569] dark:text-slate-400">
              {scoreStats.fullPairs}/5 câu đúng trọn vẹn · Điểm: {scoreStats.scaledScore}/1.00
            </span>
          </div>

          {currentSet.questions.map((q) => {
            const userRow = currentAnswers[q.number];
            const isActionRight = userRow.action === q.correctAction;
            const isGoalRight = userRow.goal === q.correctGoal;
            const isFullRight = isActionRight && isGoalRight;

            const correctActionObj = currentSet.actions[q.correctAction];
            const correctGoalObj = currentSet.goals[q.correctGoal];

            return (
              <div
                key={q.number}
                className={`bg-white dark:bg-slate-900 rounded-2xl border p-5 shadow-xs space-y-4 ${
                  isFullRight
                    ? 'border-emerald-300 dark:border-emerald-700'
                    : 'border-rose-300 dark:border-rose-800'
                }`}
              >
                {/* Header */}
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#E2E8F0] dark:border-slate-700">
                  <div className="flex items-center gap-2.5">
                    <span className="px-2.5 py-1 rounded-lg bg-[#1B365D] dark:bg-sky-600 text-white text-xs font-bold">
                      Câu {q.number}
                    </span>
                    {isFullRight ? (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#DCFCE7] dark:bg-emerald-950/70 text-[#15803D] dark:text-emerald-300 text-xs font-bold">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Chính xác trọn vẹn (+0,20đ)
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#FEE2E2] dark:bg-rose-950/70 text-[#B91C1C] dark:text-rose-300 text-xs font-bold">
                        <XCircle className="w-3.5 h-3.5" />
                        Chưa đúng trọn vẹn ({isActionRight || isGoalRight ? 'đúng 1/2 ô' : 'sai cả 2 ô'})
                      </span>
                    )}
                  </div>

                  <div className="text-xs font-semibold text-[#475569] dark:text-slate-300">
                    Đáp án chuẩn: Action {q.correctAction} + Goal {q.correctGoal}
                  </div>
                </div>

                {/* User mistake diagnosis OR confirmation */}
                {!isFullRight && (
                  <div className="rounded-xl bg-[#FEE2E2]/70 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 p-4 space-y-2.5">
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-[#B91C1C] dark:text-rose-300">
                      <AlertCircle className="w-4 h-4" />
                      <span>Lỗi của bạn</span>
                    </div>

                    {!isActionRight && (
                      <div className="text-xs sm:text-sm text-[#1F2933] dark:text-slate-200 space-y-0.5">
                        <p className="font-semibold">
                          • Action bạn chọn:{' '}
                          {userRow.action ? `Action ${userRow.action}` : 'Chưa chọn đáp án'}
                        </p>
                        <p className="text-[#475569] dark:text-slate-300">
                          {userRow.action
                            ? currentSet.actions[userRow.action].mismatchNoteVi
                            : 'Bạn cần chọn một Action phù hợp giải quyết trực tiếp tình huống này.'}
                        </p>
                      </div>
                    )}

                    {!isGoalRight && (
                      <div className="text-xs sm:text-sm text-[#1F2933] dark:text-slate-200 space-y-0.5">
                        <p className="font-semibold">
                          • Goal bạn chọn:{' '}
                          {userRow.goal ? `Goal ${userRow.goal}` : 'Chưa chọn đáp án'}
                        </p>
                        <p className="text-[#475569] dark:text-slate-300">
                          {userRow.goal
                            ? currentSet.goals[userRow.goal].mismatchNoteVi
                            : 'Bạn cần chọn một Goal nêu đúng mục đích sư phạm của tình huống này.'}
                        </p>
                      </div>
                    )}
                  </div>
                )}

                {/* Correct Answer Block */}
                <div className="rounded-xl bg-[#DCFCE7]/60 dark:bg-emerald-950/35 border border-emerald-200 dark:border-emerald-800 p-4 space-y-3">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-[#15803D] dark:text-emerald-300">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Đáp án đúng</span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="p-3 rounded-lg bg-white/90 dark:bg-slate-900/90 border border-emerald-200/80 dark:border-emerald-800/70 space-y-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold text-[#1D4ED8] dark:text-blue-300">
                          Action {q.correctAction}
                        </span>
                        {speechAvailable && (
                          <button
                            type="button"
                            onClick={() => speakEnglish(correctActionObj.textEn, accent)}
                            className="p-1 rounded-md hover:bg-[#DBEAFE] dark:hover:bg-slate-800 text-[#2E6B9E] dark:text-sky-300 cursor-pointer"
                            title={`Nghe Action ${q.correctAction}`}
                          >
                            <Volume2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                      <p className="text-xs sm:text-sm text-[#1F2933] dark:text-slate-100">
                        {correctActionObj.textEn}
                      </p>
                      <p className="text-xs text-[#475569] dark:text-slate-400 italic">
                        {correctActionObj.textVi}
                      </p>
                    </div>

                    <div className="p-3 rounded-lg bg-white/90 dark:bg-slate-900/90 border border-emerald-200/80 dark:border-emerald-800/70 space-y-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold text-indigo-700 dark:text-indigo-300">
                          Goal {q.correctGoal}
                        </span>
                        {speechAvailable && (
                          <button
                            type="button"
                            onClick={() => speakEnglish(correctGoalObj.textEn, accent)}
                            className="p-1 rounded-md hover:bg-[#DBEAFE] dark:hover:bg-slate-800 text-[#2E6B9E] dark:text-sky-300 cursor-pointer"
                            title={`Nghe Goal ${q.correctGoal}`}
                          >
                            <Volume2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                      <p className="text-xs sm:text-sm text-[#1F2933] dark:text-slate-100">
                        {correctGoalObj.textEn}
                      </p>
                      <p className="text-xs text-[#475569] dark:text-slate-400 italic">
                        {correctGoalObj.textVi}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Pedagogical breakdown */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs sm:text-sm">
                  <div className="p-3.5 rounded-xl bg-[#F5F7FA] dark:bg-slate-800/80 border border-[#E2E8F0] dark:border-slate-700 space-y-1">
                    <p className="font-bold text-[#1B365D] dark:text-sky-300 text-xs uppercase">
                      Phân tích ngữ cảnh
                    </p>
                    <p className="text-[#1F2933] dark:text-slate-200 leading-relaxed">
                      {q.contextAnalysisVi}
                    </p>
                  </div>

                  <div className="p-3.5 rounded-xl bg-[#F5F7FA] dark:bg-slate-800/80 border border-[#E2E8F0] dark:border-slate-700 space-y-1">
                    <p className="font-bold text-[#1B365D] dark:text-sky-300 text-xs uppercase">
                      Cách hành xử sư phạm
                    </p>
                    <p className="text-[#1F2933] dark:text-slate-200 leading-relaxed">
                      {q.pedagogicalBehaviorVi}
                    </p>
                  </div>

                  <div className="p-3.5 rounded-xl bg-[#F5F7FA] dark:bg-slate-800/80 border border-[#E2E8F0] dark:border-slate-700 space-y-1">
                    <p className="font-bold text-[#1B365D] dark:text-sky-300 text-xs uppercase">
                      Lý do đáp án đúng
                    </p>
                    <p className="text-[#1F2933] dark:text-slate-200 leading-relaxed">
                      {q.whyCorrectVi}
                    </p>
                  </div>
                </div>

                {/* Notable Vocab & Grammar */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-[#E2E8F0] dark:border-slate-700 space-y-2">
                    <p className="text-xs font-bold uppercase text-[#1B365D] dark:text-sky-300">
                      Từ vựng đáng chú ý
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {q.notableVocab.map((v) => (
                        <button
                          key={v.word}
                          type="button"
                          onClick={() => speechAvailable && speakEnglish(v.word, accent)}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-[#E2E8F0] dark:border-slate-700 hover:border-[#2E6B9E] transition text-left cursor-pointer"
                        >
                          {speechAvailable && (
                            <Volume2 className="w-3.5 h-3.5 text-[#2E6B9E] dark:text-sky-300 shrink-0" />
                          )}
                          <span className="text-xs font-bold text-[#1B365D] dark:text-sky-200">
                            {v.word}
                          </span>
                          <span className="ipa-text text-[11px] text-[#475569] dark:text-slate-400">
                            {v.ipa}
                          </span>
                          <span className="text-[11px] text-[#1F2933] dark:text-slate-300">
                            — {v.meaningVi}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-[#E2E8F0] dark:border-slate-700 space-y-2">
                    <p className="text-xs font-bold uppercase text-[#1B365D] dark:text-sky-300">
                      Ngữ pháp đáng chú ý
                    </p>
                    <ul className="space-y-1.5">
                      {q.notableGrammar.map((g) => (
                        <li
                          key={g.structure}
                          className="text-xs text-[#1F2933] dark:text-slate-200 leading-relaxed"
                        >
                          <span className="font-bold text-[#2E6B9E] dark:text-sky-300">
                            {g.structure}:
                          </span>{' '}
                          {g.usageVi}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            );
          })}

          {/* Unused Distractors Card */}
          <div className="bg-amber-50/80 dark:bg-amber-950/30 rounded-2xl border border-amber-200 dark:border-amber-800 p-5 space-y-4">
            <div className="flex items-center gap-2 text-amber-900 dark:text-amber-300">
              <HelpCircle className="w-5 h-5" />
              <h4 className="font-bold text-sm sm:text-base">
                2 Actions & 2 Goals Không sử dụng (Phương án nhiễu)
              </h4>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2.5">
                <p className="text-xs font-bold uppercase text-amber-800 dark:text-amber-300">
                  2 Actions không dùng
                </p>
                {unusedItems.actions.map((letter) => {
                  const item = currentSet.actions[letter];
                  return (
                    <div
                      key={letter}
                      className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-amber-200 dark:border-amber-800/70 space-y-1.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="px-2 py-0.5 rounded bg-amber-100 dark:bg-amber-900/70 text-amber-900 dark:text-amber-200 text-xs font-bold">
                          Action {letter}
                        </span>
                        {speechAvailable && (
                          <button
                            type="button"
                            onClick={() => speakEnglish(item.textEn, accent)}
                            className="p-1 rounded hover:bg-amber-100 dark:hover:bg-slate-800 text-[#2E6B9E] dark:text-sky-300 cursor-pointer"
                            title={`Nghe Action ${letter}`}
                          >
                            <Volume2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                      <p className="text-xs sm:text-sm text-[#1F2933] dark:text-slate-100">
                        {item.textEn}
                      </p>
                      <p className="text-xs text-[#475569] dark:text-slate-400 italic">{item.textVi}</p>
                      <p className="text-xs text-amber-900 dark:text-amber-200 font-medium">
                        Lý do loại: {item.mismatchNoteVi}
                      </p>
                    </div>
                  );
                })}
              </div>

              <div className="space-y-2.5">
                <p className="text-xs font-bold uppercase text-amber-800 dark:text-amber-300">
                  2 Goals không dùng
                </p>
                {unusedItems.goals.map((roman) => {
                  const item = currentSet.goals[roman];
                  return (
                    <div
                      key={roman}
                      className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-amber-200 dark:border-amber-800/70 space-y-1.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="px-2 py-0.5 rounded bg-amber-100 dark:bg-amber-900/70 text-amber-900 dark:text-amber-200 text-xs font-bold">
                          Goal {roman}
                        </span>
                        {speechAvailable && (
                          <button
                            type="button"
                            onClick={() => speakEnglish(item.textEn, accent)}
                            className="p-1 rounded hover:bg-amber-100 dark:hover:bg-slate-800 text-[#2E6B9E] dark:text-sky-300 cursor-pointer"
                            title={`Nghe Goal ${roman}`}
                          >
                            <Volume2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                      <p className="text-xs sm:text-sm text-[#1F2933] dark:text-slate-100">
                        {item.textEn}
                      </p>
                      <p className="text-xs text-[#475569] dark:text-slate-400 italic">{item.textVi}</p>
                      <p className="text-xs text-amber-900 dark:text-amber-200 font-medium">
                        Lý do loại: {item.mismatchNoteVi}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
};
