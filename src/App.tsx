import { useEffect, useMemo, useState } from 'react';
import { EXAM_PAPERS } from './data/papersCatalog';
import { SubjectKey } from './types/exam';
import { SidebarSortMode, TimeQueueItem } from './types/timeTracking';
import { useStudyProgress } from './hooks/useStudyProgress';
import { HeaderBar, WorkspaceViewMode } from './components/HeaderBar';
import { PaperSidebar } from './components/PaperSidebar';
import { RequestedPartTarget, SolutionWorkspace } from './components/SolutionWorkspace';
import { TimePlannerView } from './components/TimePlannerView';

export default function App() {
  const [selectedSubject, setSelectedSubject] = useState<'ALL' | SubjectKey>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortMode, setSortMode] = useState<SidebarSortMode>('default');
  const [activePaperId, setActivePaperId] = useState<string>(EXAM_PAPERS[0].id);
  const [viewMode, setViewMode] = useState<WorkspaceViewMode>('solutions');
  const [showAllAnswers, setShowAllAnswers] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [requestedTarget, setRequestedTarget] = useState<RequestedPartTarget | null>(null);

  const filteredPapers = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return EXAM_PAPERS.filter((paper) => {
      if (selectedSubject !== 'ALL' && paper.subject !== selectedSubject) {
        return false;
      }
      if (!query) return true;
      return (
        paper.title.toLowerCase().includes(query) ||
        paper.shortTitle.toLowerCase().includes(query) ||
        paper.courseCode.toLowerCase().includes(query) ||
        paper.examSession.toLowerCase().includes(query) ||
        paper.coverageSummary.toLowerCase().includes(query) ||
        paper.filename.toLowerCase().includes(query)
      );
    });
  }, [selectedSubject, searchQuery]);

  const activePaper = useMemo(
    () => EXAM_PAPERS.find((p) => p.id === activePaperId) ?? EXAM_PAPERS[0],
    [activePaperId],
  );

  const study = useStudyProgress(activePaper.id, activePaper.shortTitle);

  // Global Space shortcut to toggle the live study focus timer when not typing
  useEffect(() => {
    const handleGlobalSpace = (e: KeyboardEvent) => {
      if (e.code !== 'Space') return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.tagName === 'BUTTON' ||
          target.tagName === 'A' ||
          target.isContentEditable)
      ) {
        return;
      }
      e.preventDefault();
      study.toggleTimerRunning();
    };

    window.addEventListener('keydown', handleGlobalSpace);
    return () => window.removeEventListener('keydown', handleGlobalSpace);
  }, [study.toggleTimerRunning]);

  const handleSelectPaper = (id: string) => {
    setActivePaperId(id);
    if (viewMode === 'planner') {
      setViewMode('solutions');
    }
    if (window.innerWidth < 1024) {
      setSidebarOpen(false);
    }
  };

  const navigateToQueueItem = (item: TimeQueueItem, index: number) => {
    study.setActiveQueueIndex(index);
    study.setActivePartKey(item.partKey);
    setActivePaperId(item.paperId);
    setViewMode('solutions');
    setRequestedTarget({
      sectionId: item.sectionId,
      questionId: item.questionId,
      partKey: item.partKey,
      nonce: Date.now() + index,
    });
  };

  const handleStartQueue = (items: TimeQueueItem[], minutes: number, hideAnswers: boolean) => {
    study.launchTimedQueue(items, minutes);
    setShowAllAnswers(!hideAnswers);
    if (items.length > 0) {
      navigateToQueueItem(items[0], 0);
    }
  };

  const handleJumpToQueueIndex = (index: number) => {
    const item = study.activeQueue[index];
    if (!item) return;
    navigateToQueueItem(item, index);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <HeaderBar
        viewMode={viewMode}
        onChangeViewMode={setViewMode}
        sidebarOpen={sidebarOpen}
        onToggleSidebar={() => setSidebarOpen((prev) => !prev)}
        timerRemainingSec={study.timerRemainingSec}
        timerRunning={study.timerRunning}
        onToggleTimer={study.toggleTimerRunning}
      />

      <div className="mx-auto flex max-w-[1600px] items-stretch">
        {sidebarOpen && (
          <div className="fixed inset-x-0 top-14 bottom-0 z-20 lg:sticky lg:top-14 lg:h-[calc(100vh-3.5rem)] lg:shrink-0">
            <PaperSidebar
              papers={filteredPapers}
              activePaperId={activePaper.id}
              onSelectPaper={handleSelectPaper}
              selectedSubject={selectedSubject}
              onSelectSubject={setSelectedSubject}
              searchQuery={searchQuery}
              onChangeSearch={setSearchQuery}
              partProgress={study.partProgress}
              paceMode={study.paceMode}
              sortMode={sortMode}
              onChangeSortMode={setSortMode}
            />
          </div>
        )}

        <main className="min-w-0 flex-1 px-4 py-6 sm:px-6 lg:px-8">
          {viewMode === 'planner' ? (
            <TimePlannerView
              papers={EXAM_PAPERS}
              partProgress={study.partProgress}
              paceMode={study.paceMode}
              onChangePaceMode={study.setPaceMode}
              dailyStats={study.dailyStats}
              sessionHistory={study.sessionHistory}
              onStartQueue={handleStartQueue}
              onOpenPaper={handleSelectPaper}
              onResetAllProgress={study.resetAllProgress}
            />
          ) : (
            <SolutionWorkspace
              paper={activePaper}
              viewMode={viewMode}
              showAllAnswers={showAllAnswers}
              onToggleShowAllAnswers={() => setShowAllAnswers((prev) => !prev)}
              partProgress={study.partProgress}
              paceMode={study.paceMode}
              onChangePaceMode={study.setPaceMode}
              timerMinutes={study.timerMinutes}
              timerRemainingSec={study.timerRemainingSec}
              timerRunning={study.timerRunning}
              onToggleTimer={study.toggleTimerRunning}
              onResetTimer={study.resetTimer}
              onSelectTimerPreset={study.selectTimerPreset}
              soundEnabled={study.soundEnabled}
              onToggleSound={() => study.setSoundEnabled((prev) => !prev)}
              activePartKey={study.activePartKey}
              onSelectActivePart={study.setActivePartKey}
              onSetPartStatus={study.setPartStatus}
              sprintBanner={study.sprintBanner}
              onDismissSprintBanner={study.dismissSprintBanner}
              activeQueue={study.activeQueue}
              activeQueueIndex={study.activeQueueIndex}
              onJumpToQueueItem={handleJumpToQueueIndex}
              onClearQueue={study.clearQueue}
              requestedTarget={requestedTarget}
            />
          )}
        </main>
      </div>
    </div>
  );
}
