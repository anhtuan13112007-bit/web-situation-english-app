export type TabId =
  | 'hub'
  | 'patterns'
  | 'grammar'
  | 'situations'
  | 'match-situation'
  | 'mcq-situations'
  | 'practice';

export type StudyModeId =
  | 'overview'
  | 'flashcard'
  | 'quiz'
  | 'listening'
  | 'typing-meaning'
  | 'sentence-writing'
  | 'matching'
  | 'minigames'
  | 'speaking'
  | 'exam'
  | 'notebook';

export type VocabCategory = 'problem' | 'pedagogy';
export type VocabMasteryStatus = 'new' | 'learning' | 'mastered';

export interface VocabItem {
  id: string;
  word: string;
  pos: string;
  ipaBrE: string;
  ipaNAmE: string;
  meaningVi: string;
  exampleEn: string;
  exampleVi: string;
  category: VocabCategory;
}

export type PatternCategory = 'action' | 'saying' | 'goal';

export interface PatternSlot {
  key: string;
  labelVi: string;
  options: string[];
}

export interface SentencePattern {
  id: string;
  category: PatternCategory;
  groupVi: string;
  labelVi: string;
  template: string;
  slots?: PatternSlot[];
  usageNoteVi: string;
}

export interface GrammarQuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanationVi: string;
}

export interface GrammarWritePrompt {
  id: string;
  instructionVi: string;
  hintEn: string;
  answerEn: string;
  explanationVi: string;
}

export interface GrammarLesson {
  id: string;
  number: number;
  titleVi: string;
  titleEn: string;
  formula: string;
  roleVi: string;
  examples: { en: string; vi: string }[];
  pitfallVi: string;
  quiz: GrammarQuizQuestion[];
  writingDrills: GrammarWritePrompt[];
}

export type SituationTopic =
  | 'Disruption'
  | 'Homework'
  | 'Tardiness'
  | 'Cheating'
  | 'Grade Dispute'
  | 'Disengagement'
  | 'Group Conflict';

export type SituationSource = 'Slide Bài giảng' | 'Bài tập về nhà' | 'Ví dụ mở rộng' | 'Thực hành bổ sung';

export interface SolutionFrame {
  labelVi?: string;
  action: string;
  saying: string;
  goal: string;
  structureNoteVi?: string;
}

export interface SituationItem {
  id: string;
  code: string;
  titleVi: string;
  sourceLabel: SituationSource;
  topic: SituationTopic;
  problemCount: 1 | 2;
  problemNoteVi: string;
  promptEn: string;
  promptVi: string;
  frames: SolutionFrame[];
  suggestedVocabIds: string[];
  suggestedPatternIds: string[];
}

export interface PracticeFrame {
  action: string;
  saying: string;
  goal: string;
}

export interface WritingDraftRecord {
  id: string;
  createdAt: string;
  situationId: string;
  situationTitle: string;
  promptEn: string;
  frames: PracticeFrame[];
}

export interface AppearanceSettings {
  darkMode: boolean;
  sidebarCollapsed: boolean;
  headerCollapsed: boolean;
  videoOverlayOpacity: number;
  videoGlassBlur: number;
  videoPaused: boolean;
}

export type MatchActionLetter = 'A' | 'B' | 'C' | 'D' | 'E' | 'F' | 'G';
export type MatchGoalRoman = 'I' | 'II' | 'III' | 'IV' | 'V' | 'VI' | 'VII';

export interface NotableVocabItem {
  word: string;
  ipa: string;
  meaningVi: string;
}

export interface NotableGrammarItem {
  structure: string;
  usageVi: string;
}

export interface MatchSituationQuestion {
  number: 1 | 2 | 3 | 4 | 5;
  sourceSituationId?: string;
  promptEn: string;
  promptVi: string;
  correctAction: MatchActionLetter;
  correctGoal: MatchGoalRoman;
  contextAnalysisVi: string;
  pedagogicalBehaviorVi: string;
  whyCorrectVi: string;
  notableVocab: NotableVocabItem[];
  notableGrammar: NotableGrammarItem[];
}

export interface MatchSituationSet {
  id: string;
  titleVi: string;
  badgeVi: string;
  sourceType: 'from-practice' | 'generated';
  descriptionVi: string;
  questions: MatchSituationQuestion[];
  actions: Record<MatchActionLetter, { textEn: string; textVi: string; mismatchNoteVi: string }>;
  goals: Record<MatchGoalRoman, { textEn: string; textVi: string; mismatchNoteVi: string }>;
}

export type AsgPart = 'A' | 'S' | 'G';

export interface McqType1Item {
  id: string;
  code: string;
  topic: SituationTopic;
  promptEn: string;
  promptVi: string;
  action: string;
  saying: string;
  goal: string;
  flawedPart: AsgPart;
  flawReasonVi: string;
  modelCorrectedEn: string;
  modelExplanationVi: string;
  notableVocab: NotableVocabItem[];
  notableGrammar: NotableGrammarItem[];
}

export interface McqType2Item {
  id: string;
  code: string;
  topic: SituationTopic;
  situationEn: string;
  situationVi: string;
  teacherHandlingEn: string;
  teacherHandlingVi: string;
  verdict: 'suitable' | 'unsuitable';
  explanationVi: string;
  sampleExplanationsEn: string[];
  notableVocab: NotableVocabItem[];
  notableGrammar: NotableGrammarItem[];
}

export interface McqType3Option {
  letter: 'A' | 'B' | 'C' | 'D' | 'E' | 'F';
  textEn: string;
  textVi: string;
  isCorrect: boolean;
  reasonVi: string;
}

export interface McqType3Item {
  id: string;
  code: string;
  topic: SituationTopic;
  promptEn: string;
  promptVi: string;
  missingPart: 'action' | 'saying';
  givenActionOrSayingEn: string;
  givenGoalEn: string;
  requiredCount: 2 | 3;
  options: McqType3Option[];
  summaryExplanationVi: string;
  notableVocab: NotableVocabItem[];
}

export interface StudyStreak {
  count: number;
  lastActiveDate: string;
}

export interface WordDiffToken {
  expected?: string;
  actual?: string;
  status: 'correct' | 'wrong' | 'missing';
}

export interface WordDiffResult {
  tokens: WordDiffToken[];
  accuracy: number;
  isExact: boolean;
}

export interface ExamRecord {
  id: string;
  createdAt: string;
  totalScore10: number;
  skillScores: {
    reading: number;
    writing: number;
    listening: number;
    speaking: number;
  };
  wrongWordIds: string[];
}

export interface PracticeSentenceItem {
  id: string;
  source: 'vocab' | 'pattern' | 'situation';
  labelVi: string;
  en: string;
  vi: string;
  focusWord?: string;
  vocabId?: string;
}
