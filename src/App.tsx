import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AppearanceModal } from './components/AppearanceModal';
import { ClassroomMcqMode } from './components/ClassroomMcqMode';
import { GrammarLab } from './components/GrammarLab';
import { HighlightManager, HighlightToolMode } from './components/HighlightManager';
import { Layout } from './components/Layout';
import { MatchSituationMode } from './components/MatchSituationMode';
import { PatternBank } from './components/PatternBank';
import { PracticeWorkspace } from './components/PracticeWorkspace';
import { SituationLibrary } from './components/SituationLibrary';
import { StudyHub } from './components/StudyHub';
import { GRAMMAR_LESSONS } from './data/grammar';
import { SITUATION_ITEMS } from './data/situations';
import { VOCABULARY_ITEMS } from './data/vocabulary';
import {
  AppearanceSettings,
  ExamRecord,
  StudyStreak,
  TabId,
  VocabMasteryStatus,
  WritingDraftRecord,
} from './types';
import {
  loadAppearanceSettings,
  loadExamHistory,
  loadGrammarScores,
  loadMistakes,
  loadStudyStreak,
  loadVocabMastery,
  loadWritingDrafts,
  recordDailyActivity,
  saveAppearanceSettings,
  saveExamHistory,
  saveGrammarScores,
  saveMistakes,
  saveVocabMastery,
  saveWritingDrafts,
} from './utils/storage';
import {
  clearVideoBackground,
  loadVideoBackground,
  saveVideoBackground,
} from './utils/videoBgStorage';

export const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabId>('hub');
  const [selectedSituationId, setSelectedSituationId] = useState<string>(SITUATION_ITEMS[0].id);

  const [vocabMastery, setVocabMastery] = useState<Record<string, VocabMasteryStatus>>(() =>
    loadVocabMastery()
  );
  const [grammarScores, setGrammarScores] = useState<Record<string, number>>(() =>
    loadGrammarScores()
  );
  const [mistakes, setMistakes] = useState<Record<string, number>>(() => loadMistakes());
  const [examHistory, setExamHistory] = useState<ExamRecord[]>(() => loadExamHistory());
  const [drafts, setDrafts] = useState<WritingDraftRecord[]>(() => loadWritingDrafts());
  const [appearance, setAppearance] = useState<AppearanceSettings>(() =>
    loadAppearanceSettings()
  );
  const [streak, setStreak] = useState<StudyStreak>(() => loadStudyStreak());
  const [appearanceOpen, setAppearanceOpen] = useState(false);
  const [highlightOpen, setHighlightOpen] = useState(false);
  const [highlightMode, setHighlightMode] = useState<HighlightToolMode>('off');
  const [highlightCount, setHighlightCount] = useState(0);

  const [videoBgUrl, setVideoBgUrl] = useState<string | null>(null);
  const [videoFileName, setVideoFileName] = useState<string | null>(null);
  const activeVideoUrlRef = useRef<string | null>(null);

  const replaceVideoObjectUrl = useCallback((nextUrl: string | null) => {
    if (activeVideoUrlRef.current) {
      URL.revokeObjectURL(activeVideoUrlRef.current);
    }
    activeVideoUrlRef.current = nextUrl;
    setVideoBgUrl(nextUrl);
  }, []);

  // Load persisted 4K background video from IndexedDB on startup
  useEffect(() => {
    let cancelled = false;
    loadVideoBackground()
      .then((stored) => {
        if (cancelled || !stored) return;
        const url = URL.createObjectURL(stored.blob);
        replaceVideoObjectUrl(url);
        setVideoFileName(stored.name);
      })
      .catch(() => {
        // Ignore storage read issues
      });

    return () => {
      cancelled = true;
      if (activeVideoUrlRef.current) {
        URL.revokeObjectURL(activeVideoUrlRef.current);
        activeVideoUrlRef.current = null;
      }
    };
  }, [replaceVideoObjectUrl]);

  // Sync Dark Mode, video-bg glass mode, and CSS blur token on <html>
  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', appearance.darkMode);
    root.classList.toggle('has-video-bg', Boolean(videoBgUrl));
    root.style.setProperty('--video-glass-blur', `${appearance.videoGlassBlur}px`);
  }, [appearance.darkMode, appearance.videoGlassBlur, videoBgUrl]);

  const touchStreak = useCallback(() => {
    setStreak(recordDailyActivity());
  }, []);

  const handleUpdateAppearance = useCallback((patch: Partial<AppearanceSettings>) => {
    setAppearance((prev) => {
      const next = { ...prev, ...patch };
      saveAppearanceSettings(next);
      return next;
    });
  }, []);

  const handleSelectVideoFile = useCallback(
    async (file: File) => {
      const url = URL.createObjectURL(file);
      replaceVideoObjectUrl(url);
      setVideoFileName(file.name);
      handleUpdateAppearance({ videoPaused: false });
      await saveVideoBackground(file);
    },
    [handleUpdateAppearance, replaceVideoObjectUrl]
  );

  const handleClearVideo = useCallback(async () => {
    replaceVideoObjectUrl(null);
    setVideoFileName(null);
    await clearVideoBackground();
  }, [replaceVideoObjectUrl]);

  const handleToggleZenMode = useCallback(() => {
    setAppearance((prev) => {
      const currentlyZen = prev.sidebarCollapsed && prev.headerCollapsed;
      const next: AppearanceSettings = {
        ...prev,
        sidebarCollapsed: !currentlyZen,
        headerCollapsed: !currentlyZen,
      };
      saveAppearanceSettings(next);
      return next;
    });
  }, []);

  const handleUpdateVocabMastery = (wordId: string, status: VocabMasteryStatus) => {
    setVocabMastery((prev) => {
      const next = { ...prev, [wordId]: status };
      saveVocabMastery(next);
      return next;
    });
    touchStreak();
  };

  const handleRecordMistake = (wordId: string) => {
    setMistakes((prev) => {
      const next = { ...prev, [wordId]: (prev[wordId] ?? 0) + 1 };
      saveMistakes(next);
      return next;
    });
    touchStreak();
  };

  const handleSaveExam = (record: ExamRecord) => {
    setExamHistory((prev) => {
      const next = [record, ...prev].slice(0, 20);
      saveExamHistory(next);
      return next;
    });
    touchStreak();
  };

  const handleSaveQuizScore = (lessonId: string, score: number) => {
    setGrammarScores((prev) => {
      const best = Math.max(prev[lessonId] ?? 0, score);
      const next = { ...prev, [lessonId]: best };
      saveGrammarScores(next);
      return next;
    });
    touchStreak();
  };

  const handleSaveDraft = (record: WritingDraftRecord) => {
    setDrafts((prev) => {
      const next = [record, ...prev].slice(0, 40);
      saveWritingDrafts(next);
      return next;
    });
    touchStreak();
  };

  const handleDeleteDraft = (id: string) => {
    setDrafts((prev) => {
      const next = prev.filter((item) => item.id !== id);
      saveWritingDrafts(next);
      return next;
    });
  };

  const handlePracticeSituation = (situationId: string) => {
    setSelectedSituationId(situationId);
    setActiveTab('practice');
  };

  const progressPercent = useMemo(() => {
    const masteredVocab = VOCABULARY_ITEMS.filter(
      (item) => vocabMastery[item.id] === 'mastered'
    ).length;
    const completedGrammar = GRAMMAR_LESSONS.filter(
      (lesson) => (grammarScores[lesson.id] ?? 0) >= 3
    ).length;
    const practicedSituations = new Set(drafts.map((s) => s.situationId)).size;

    const totalMilestones = VOCABULARY_ITEMS.length + GRAMMAR_LESSONS.length + 5;
    const achieved =
      masteredVocab + completedGrammar + Math.min(5, practicedSituations);
    return Math.min(100, Math.round((achieved / totalMilestones) * 100));
  }, [vocabMastery, grammarScores, drafts]);

  return (
    <>
      <Layout
        activeTab={activeTab}
        onTabChange={setActiveTab}
        progressPercent={progressPercent}
        streak={streak}
        appearance={appearance}
        hasVideoBg={Boolean(videoBgUrl)}
        videoBgUrl={videoBgUrl}
        highlightOpen={highlightOpen}
        highlightMode={highlightMode}
        highlightCount={highlightCount}
        onToggleHighlight={() => setHighlightOpen((prev) => !prev)}
        onUpdateAppearance={handleUpdateAppearance}
        onOpenAppearance={() => setAppearanceOpen(true)}
      >
        {activeTab === 'hub' && (
          <StudyHub
            mastery={vocabMastery}
            mistakes={mistakes}
            examHistory={examHistory}
            onUpdateMastery={handleUpdateVocabMastery}
            onRecordMistake={handleRecordMistake}
            onSaveExam={handleSaveExam}
            onNavigateTab={setActiveTab}
          />
        )}

        {activeTab === 'patterns' && <PatternBank />}

        {activeTab === 'grammar' && (
          <GrammarLab
            grammarScores={grammarScores}
            onSaveQuizScore={handleSaveQuizScore}
          />
        )}

        {activeTab === 'situations' && (
          <SituationLibrary onPracticeSituation={handlePracticeSituation} />
        )}

        {activeTab === 'match-situation' && (
          <MatchSituationMode onActivity={touchStreak} />
        )}

        {activeTab === 'mcq-situations' && (
          <ClassroomMcqMode onActivity={touchStreak} />
        )}

        {activeTab === 'practice' && (
          <PracticeWorkspace
            selectedSituationId={selectedSituationId}
            onSelectSituationId={setSelectedSituationId}
            drafts={drafts}
            onSaveDraft={handleSaveDraft}
            onDeleteDraft={handleDeleteDraft}
            onToggleZenMode={handleToggleZenMode}
            isZenMode={appearance.sidebarCollapsed && appearance.headerCollapsed}
          />
        )}
      </Layout>

      <AppearanceModal
        isOpen={appearanceOpen}
        appearance={appearance}
        videoFileName={videoFileName}
        hasVideoBg={Boolean(videoBgUrl)}
        onUpdateAppearance={handleUpdateAppearance}
        onSelectVideoFile={handleSelectVideoFile}
        onClearVideo={handleClearVideo}
        onClose={() => setAppearanceOpen(false)}
      />

      <HighlightManager
        activeTab={activeTab}
        isOpen={highlightOpen}
        onClose={() => setHighlightOpen(false)}
        onActiveModeChange={setHighlightMode}
        onCountChange={setHighlightCount}
      />
    </>
  );
};

export default App;
