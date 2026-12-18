import React, { useMemo, useState } from 'react';
import {
  AlertCircle,
  BookOpen,
  CheckCircle2,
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

  const speechAvailable = isSpeechSupported();

  const currentSet = useMemo(
    () => MATCH_SITUATION_SETS.find((s) => s.id === activeSetId) ?? MATCH_SITUATION_SETS[0],
    [activeSetId]
  );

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

  return (
    <div className="space-y-6">
      {/* Top Bar: Set selector, Accent toggle, Reset & Score */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-[#E2E8F0] dark:border-slate-700 p-4 sm:p-5 shadow-xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            {MATCH_SITUATION_SETS.map((set, index) => {
              const active = set.id === currentSet.id;
              const setDone = Boolean(submittedBySet[set.id]);
              return (
                <button
                  key={set.id}
                  type="button"
                  onClick={() => setActiveSetId(set.id)}
                  className={`px-3.5 py-2 rounded-xl border text-left transition cursor-pointer flex items-center gap-2 ${
                    active
                      ? 'bg-[#1B365D] text-white border-[#1B365D] shadow-xs dark:bg-sky-600 dark:border-sky-500'
                      : 'bg-[#F5F7FA] text-[#1F2933] border-[#E2E8F0] hover:border-[#2E6B9E] dark:bg-slate-800 dark:text-slate-100 dark:border-slate-700 dark:hover:border-sky-500'
                  }`}
                >
                  <span className="font-bold text-xs sm:text-sm">Đề {index + 1}</span>
                  <span
                    className={`px-1.5 py-0.5 rounded text-[10px] font-semibold ${
                      active
                        ? 'bg-white/20 text-white'
                        : set.sourceType === 'from-practice'
                        ? 'bg-[#DBEAFE] text-[#1D4ED8] dark:bg-blue-950/70 dark:text-blue-300'
                        : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300'
                    }`}
                  >
                    {set.badgeVi}
                  </span>
                  {setDone && (
                    <CheckCircle2
                      className={`w-3.5 h-3.5 ${active ? 'text-emerald-300' : 'text-emerald-600 dark:text-emerald-400'}`}
                    />
                  )}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* UK / US Accent Toggle */}
            <div className="inline-flex items-center rounded-lg border border-[#E2E8F0] dark:border-slate-700 bg-[#F5F7FA] dark:bg-slate-800 p-0.5">
              <button
                type="button"
                onClick={() => setAccent('en-GB')}
                className={`px-2.5 py-1 rounded-md text-xs font-semibold transition cursor-pointer ${
                  accent === 'en-GB'
                    ? 'bg-[#1B365D] text-white dark:bg-sky-600'
                    : 'text-[#475569] dark:text-slate-300 hover:text-[#1F2933]'
                }`}
              >
                UK (en-GB)
              </button>
              <button
                type="button"
                onClick={() => setAccent('en-US')}
                className={`px-2.5 py-1 rounded-md text-xs font-semibold transition cursor-pointer ${
                  accent === 'en-US'
                    ? 'bg-[#1B365D] text-white dark:bg-sky-600'
                    : 'text-[#475569] dark:text-slate-300 hover:text-[#1F2933]'
                }`}
              >
                US (en-US)
              </button>
            </div>

            <button
              type="button"
              onClick={() => setShowPoolVi((prev) => !prev)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E2E8F0] dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-semibold text-[#1F2933] dark:text-slate-200 hover:border-[#2E6B9E] transition cursor-pointer"
            >
              {showPoolVi ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
              {showPoolVi ? 'Ẩn dịch A–G / I–VII' : 'Hiện dịch A–G / I–VII'}
            </button>

            <button
              type="button"
              onClick={handleResetCurrentSet}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E2E8F0] dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-semibold text-[#475569] dark:text-slate-300 hover:bg-[#F5F7FA] dark:hover:bg-slate-700 transition cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Làm lại đề này
            </button>
          </div>
        </div>

        {/* Set title + Score Badge */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#E2E8F0] dark:border-slate-700">
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h2 className="text-base sm:text-lg font-bold text-[#1B365D] dark:text-sky-200">
                {currentSet.titleVi}
              </h2>
              <span
                className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${
                  currentSet.sourceType === 'from-practice'
                    ? 'bg-[#DBEAFE] text-[#1D4ED8] dark:bg-blue-950/70 dark:text-blue-300'
                    : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300'
                }`}
              >
                {currentSet.badgeVi}
              </span>
            </div>
            <p className="text-xs sm:text-sm text-[#475569] dark:text-slate-300 mt-0.5">
              {currentSet.descriptionVi}
            </p>
          </div>

          {isSubmitted ? (
            <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#DCFCE7] dark:bg-emerald-950/60 border border-emerald-300 dark:border-emerald-700 text-[#15803D] dark:text-emerald-300 text-xs sm:text-sm font-bold">
              <GraduationCap className="w-4 h-4 shrink-0" />
              <span>
                {scoreStats.fullPairs}/5 câu đúng trọn vẹn · {scoreStats.correctCells}/10 ô đúng · Điểm quy đổi:{' '}
                {scoreStats.scaledScore}/1.00
              </span>
            </div>
          ) : (
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#F5F7FA] dark:bg-slate-800 border border-[#E2E8F0] dark:border-slate-700 text-xs font-semibold text-[#475569] dark:text-slate-300">
              <span>Đã điền: {answeredCellCount}/10 ô</span>
            </div>
          )}
        </div>
      </div>

      {/* Task 2 Instruction Banner */}
      <div className="rounded-2xl bg-[#1B365D] dark:bg-slate-900 border border-[#1B365D] dark:border-sky-800 text-white p-5 shadow-xs space-y-1.5">
        <div className="flex items-center gap-2 text-sky-300 text-xs font-bold uppercase tracking-wider">
          <BookOpen className="w-4 h-4" />
          <span>Cấu trúc đề thi chuẩn</span>
        </div>
        <h3 className="text-sm sm:text-base font-bold">
          PART 3. CLASSROOM LANGUAGE AND SITUATIONS — Task 2. Match the Situation (1,00 điểm – 5 × 0,20)
        </h3>
        <p className="text-xs sm:text-sm text-slate-200">
          Đọc 5 tình huống, ghép mỗi tình huống với 1 Action (A–G) và 1 Goal (I–VII) phù hợp nhất. Có 2 Actions và 2
          Goals không sử dụng.
        </p>
      </div>

      {/* 5 Situation Cards */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold uppercase tracking-wide text-[#1B365D] dark:text-sky-300">
            5 Tình huống (Situations 1–5)
          </h3>
          <span className="text-xs text-[#475569] dark:text-slate-400">
            Bấm biểu tượng loa để nghe phát âm ({accent})
          </span>
        </div>

        <div className="grid grid-cols-1 gap-3">
          {currentSet.questions.map((q) => {
            const promptKey = `${currentSet.id}-${q.number}`;
            const showVi = Boolean(visiblePromptVi[promptKey]);
            return (
              <div
                key={q.number}
                className="bg-white dark:bg-slate-900 rounded-2xl border border-[#E2E8F0] dark:border-slate-700 p-4 sm:p-5 shadow-xs space-y-2.5"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <span className="w-7 h-7 rounded-lg bg-[#1B365D] dark:bg-sky-600 text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                      {q.number}
                    </span>
                    <p className="text-sm sm:text-[15px] font-medium text-[#1F2933] dark:text-slate-100 leading-relaxed">
                      {q.promptEn}
                    </p>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    {speechAvailable && (
                      <button
                        type="button"
                        onClick={() => speakEnglish(q.promptEn, accent)}
                        title="Nghe tình huống"
                        className="p-2 rounded-lg border border-[#E2E8F0] dark:border-slate-700 bg-[#F5F7FA] dark:bg-slate-800 text-[#2E6B9E] dark:text-sky-300 hover:bg-[#DBEAFE] dark:hover:bg-slate-700 transition cursor-pointer"
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => togglePromptTranslation(q.number)}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-[#E2E8F0] dark:border-slate-700 bg-[#F5F7FA] dark:bg-slate-800 text-xs font-semibold text-[#475569] dark:text-slate-300 hover:border-[#2E6B9E] transition cursor-pointer"
                    >
                      <Languages className="w-3.5 h-3.5" />
                      {showVi ? 'Ẩn dịch' : 'Hiện dịch'}
                    </button>
                  </div>
                </div>

                {showVi && (
                  <div className="ml-10 p-3 rounded-xl bg-[#F5F7FA] dark:bg-slate-800/80 border border-[#E2E8F0] dark:border-slate-700 text-xs sm:text-sm text-[#475569] dark:text-slate-300">
                    {q.promptVi}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Two-Column Pool: Actions (A–G) & Goals (I–VII) */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Actions Column */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-[#E2E8F0] dark:border-slate-700 p-4 sm:p-5 shadow-xs space-y-3">
          <div className="flex items-center justify-between pb-2 border-b border-[#E2E8F0] dark:border-slate-700">
            <h3 className="font-bold text-sm sm:text-base text-[#1B365D] dark:text-sky-300">
              Actions (A–G) · <span className="font-normal text-xs text-[#475569] dark:text-slate-400">7 lựa chọn (dư 2)</span>
            </h3>
          </div>

          <div className="space-y-2.5">
            {ACTION_LETTERS.map((letter) => {
              const item = currentSet.actions[letter];
              const chosenByQuestion = selectedActionToQuestion[letter];
              const isSelected = Boolean(chosenByQuestion);

              return (
                <div
                  key={letter}
                  className={`p-3 rounded-xl border transition ${
                    isSelected
                      ? 'bg-slate-100/80 dark:bg-slate-800/50 border-slate-200 dark:border-slate-700 opacity-50'
                      : 'bg-[#F5F7FA] dark:bg-slate-800/80 border-[#E2E8F0] dark:border-slate-700'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2.5">
                    <div className="flex items-start gap-2.5 min-w-0">
                      <span
                        className={`w-7 h-7 rounded-lg text-xs font-bold flex items-center justify-center shrink-0 ${
                          isSelected
                            ? 'bg-slate-300 text-slate-700 dark:bg-slate-700 dark:text-slate-300'
                            : 'bg-[#DBEAFE] text-[#1D4ED8] dark:bg-blue-950 dark:text-blue-300'
                        }`}
                      >
                        {letter}
                      </span>
                      <div className="min-w-0 space-y-1">
                        <p
                          className={`text-xs sm:text-sm text-[#1F2933] dark:text-slate-100 leading-relaxed ${
                            isSelected ? 'line-through' : ''
                          }`}
                        >
                          {item.textEn}
                        </p>
                        {(showPoolVi || isSubmitted) && (
                          <p className="text-xs text-[#475569] dark:text-slate-400 italic">{item.textVi}</p>
                        )}
                        {isSelected && (
                          <span className="inline-block px-2 py-0.5 rounded-full bg-amber-100 dark:bg-amber-950/70 text-amber-800 dark:text-amber-300 text-[11px] font-bold">
                            Đã chọn (Câu {chosenByQuestion})
                          </span>
                        )}
                      </div>
                    </div>

                    {speechAvailable && (
                      <button
                        type="button"
                        onClick={() => speakEnglish(item.textEn, accent)}
                        title={`Nghe Action ${letter}`}
                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-slate-700 bg-white dark:bg-slate-900 text-[#2E6B9E] dark:text-sky-300 hover:bg-[#DBEAFE] dark:hover:bg-slate-700 transition cursor-pointer shrink-0"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Goals Column */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-[#E2E8F0] dark:border-slate-700 p-4 sm:p-5 shadow-xs space-y-3">
          <div className="flex items-center justify-between pb-2 border-b border-[#E2E8F0] dark:border-slate-700">
            <h3 className="font-bold text-sm sm:text-base text-[#1B365D] dark:text-sky-300">
              Goals (I–VII) · <span className="font-normal text-xs text-[#475569] dark:text-slate-400">7 lựa chọn (dư 2)</span>
            </h3>
          </div>

          <div className="space-y-2.5">
            {GOAL_ROMANS.map((roman) => {
              const item = currentSet.goals[roman];
              const chosenByQuestion = selectedGoalToQuestion[roman];
              const isSelected = Boolean(chosenByQuestion);

              return (
                <div
                  key={roman}
                  className={`p-3 rounded-xl border transition ${
                    isSelected
                      ? 'bg-slate-100/80 dark:bg-slate-800/50 border-slate-200 dark:border-slate-700 opacity-50'
                      : 'bg-[#F5F7FA] dark:bg-slate-800/80 border-[#E2E8F0] dark:border-slate-700'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2.5">
                    <div className="flex items-start gap-2.5 min-w-0">
                      <span
                        className={`min-w-8 px-1.5 h-7 rounded-lg text-xs font-bold flex items-center justify-center shrink-0 ${
                          isSelected
                            ? 'bg-slate-300 text-slate-700 dark:bg-slate-700 dark:text-slate-300'
                            : 'bg-indigo-100 text-indigo-800 dark:bg-indigo-950 dark:text-indigo-300'
                        }`}
                      >
                        {roman}
                      </span>
                      <div className="min-w-0 space-y-1">
                        <p
                          className={`text-xs sm:text-sm text-[#1F2933] dark:text-slate-100 leading-relaxed ${
                            isSelected ? 'line-through' : ''
                          }`}
                        >
                          {item.textEn}
                        </p>
                        {(showPoolVi || isSubmitted) && (
                          <p className="text-xs text-[#475569] dark:text-slate-400 italic">{item.textVi}</p>
                        )}
                        {isSelected && (
                          <span className="inline-block px-2 py-0.5 rounded-full bg-amber-100 dark:bg-amber-950/70 text-amber-800 dark:text-amber-300 text-[11px] font-bold">
                            Đã chọn (Câu {chosenByQuestion})
                          </span>
                        )}
                      </div>
                    </div>

                    {speechAvailable && (
                      <button
                        type="button"
                        onClick={() => speakEnglish(item.textEn, accent)}
                        title={`Nghe Goal ${roman}`}
                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-slate-700 bg-white dark:bg-slate-900 text-[#2E6B9E] dark:text-sky-300 hover:bg-[#DBEAFE] dark:hover:bg-slate-700 transition cursor-pointer shrink-0"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Answer Table: MẪU BẢNG TRẢ LỜI – TASK 2 */}
      <section className="bg-white dark:bg-slate-900 rounded-2xl border border-[#E2E8F0] dark:border-slate-700 p-4 sm:p-6 shadow-xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-sm sm:text-base font-bold text-[#1B365D] dark:text-sky-300">
              MẪU BẢNG TRẢ LỜI – TASK 2
            </h3>
            <p className="text-xs text-[#475569] dark:text-slate-400">
              Chọn 1 Action (A–G) và 1 Goal (I–VII) cho mỗi tình huống. Nếu chọn lại chữ đã dùng ở câu khác, hệ thống sẽ
              tự chuyển sang câu mới.
            </p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="bg-[#F5F7FA] dark:bg-slate-800 text-[#1B365D] dark:text-sky-200">
                <th className="border border-[#E2E8F0] dark:border-slate-700 px-4 py-2.5 text-center font-bold w-28">
                  Question
                </th>
                <th className="border border-[#E2E8F0] dark:border-slate-700 px-4 py-2.5 text-left font-bold">
                  Action (A–G)
                </th>
                <th className="border border-[#E2E8F0] dark:border-slate-700 px-4 py-2.5 text-left font-bold">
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
                    <td className="border border-[#E2E8F0] dark:border-slate-700 px-4 py-3 text-center font-bold text-[#1B365D] dark:text-sky-300">
                      Câu {q.number}
                    </td>

                    {/* Action Cell */}
                    <td
                      className={`border border-[#E2E8F0] dark:border-slate-700 px-3 py-2.5 transition ${
                        actionCorrect
                          ? 'bg-[#DCFCE7] dark:bg-emerald-950/50'
                          : actionWrong
                          ? 'bg-[#FEE2E2] dark:bg-rose-950/50'
                          : ''
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <select
                          aria-label={`Question ${q.number} Action`}
                          value={row.action}
                          onChange={(e) =>
                            handleSelectAction(q.number, e.target.value as MatchActionLetter | '')
                          }
                          className="w-full rounded-lg border border-[#E2E8F0] dark:border-slate-600 bg-white dark:bg-slate-800 px-3 py-2 text-xs sm:text-sm font-semibold text-[#1F2933] dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#2E6B9E]"
                        >
                          <option value="">— Chọn —</option>
                          {ACTION_LETTERS.map((letter) => {
                            const usedBy = selectedActionToQuestion[letter];
                            const suffix = usedBy && usedBy !== q.number ? ` (đang ở Câu ${usedBy})` : '';
                            return (
                              <option key={letter} value={letter}>
                                Action {letter}
                                {suffix}
                              </option>
                            );
                          })}
                        </select>

                        {isSubmitted && (
                          <span className="shrink-0">
                            {actionCorrect ? (
                              <CheckCircle2 className="w-5 h-5 text-[#15803D] dark:text-emerald-400" />
                            ) : (
                              <XCircle className="w-5 h-5 text-[#B91C1C] dark:text-rose-400" />
                            )}
                          </span>
                        )}
                      </div>
                      {actionWrong && (
                        <p className="mt-1 text-[11px] font-semibold text-[#B91C1C] dark:text-rose-300">
                          Đáp án đúng: Action {q.correctAction}
                        </p>
                      )}
                    </td>

                    {/* Goal Cell */}
                    <td
                      className={`border border-[#E2E8F0] dark:border-slate-700 px-3 py-2.5 transition ${
                        goalCorrect
                          ? 'bg-[#DCFCE7] dark:bg-emerald-950/50'
                          : goalWrong
                          ? 'bg-[#FEE2E2] dark:bg-rose-950/50'
                          : ''
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <select
                          aria-label={`Question ${q.number} Goal`}
                          value={row.goal}
                          onChange={(e) =>
                            handleSelectGoal(q.number, e.target.value as MatchGoalRoman | '')
                          }
                          className="w-full rounded-lg border border-[#E2E8F0] dark:border-slate-600 bg-white dark:bg-slate-800 px-3 py-2 text-xs sm:text-sm font-semibold text-[#1F2933] dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#2E6B9E]"
                        >
                          <option value="">— Chọn —</option>
                          {GOAL_ROMANS.map((roman) => {
                            const usedBy = selectedGoalToQuestion[roman];
                            const suffix = usedBy && usedBy !== q.number ? ` (đang ở Câu ${usedBy})` : '';
                            return (
                              <option key={roman} value={roman}>
                                Goal {roman}
                                {suffix}
                              </option>
                            );
                          })}
                        </select>

                        {isSubmitted && (
                          <span className="shrink-0">
                            {goalCorrect ? (
                              <CheckCircle2 className="w-5 h-5 text-[#15803D] dark:text-emerald-400" />
                            ) : (
                              <XCircle className="w-5 h-5 text-[#B91C1C] dark:text-rose-400" />
                            )}
                          </span>
                        )}
                      </div>
                      {goalWrong && (
                        <p className="mt-1 text-[11px] font-semibold text-[#B91C1C] dark:text-rose-300">
                          Đáp án đúng: Goal {q.correctGoal}
                        </p>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <p className="text-xs italic text-[#475569] dark:text-slate-400">
            Ví dụ cách ghi một cặp: Action = B; Goal = III.
          </p>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={handleSubmit}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#1B365D] hover:bg-[#2E6B9E] dark:bg-sky-600 dark:hover:bg-sky-500 text-white font-bold text-sm shadow-xs transition cursor-pointer"
            >
              <Sparkles className="w-4 h-4" />
              Giải bài
            </button>
          </div>
        </div>
      </section>

      {/* Detailed Solution & Explanation Panel (Visible after "Giải bài") */}
      {isSubmitted && (
        <section className="space-y-4">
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
