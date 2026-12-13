import { useMemo, useState } from 'react';
import { EXAM_PAPERS } from './data/papersCatalog';
import { SubjectKey } from './types/exam';
import { HeaderBar, WorkspaceViewMode } from './components/HeaderBar';
import { PaperSidebar } from './components/PaperSidebar';
import { SolutionWorkspace } from './components/SolutionWorkspace';

export default function App() {
  const [selectedSubject, setSelectedSubject] = useState<'ALL' | SubjectKey>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [activePaperId, setActivePaperId] = useState<string>(EXAM_PAPERS[0].id);
  const [viewMode, setViewMode] = useState<WorkspaceViewMode>('solutions');
  const [showAllAnswers, setShowAllAnswers] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(true);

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

  const handleSelectPaper = (id: string) => {
    setActivePaperId(id);
    if (window.innerWidth < 1024) {
      setSidebarOpen(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <HeaderBar
        activePaper={activePaper}
        viewMode={viewMode}
        onChangeViewMode={setViewMode}
        showAllAnswers={showAllAnswers}
        onToggleShowAllAnswers={() => setShowAllAnswers((prev) => !prev)}
        sidebarOpen={sidebarOpen}
        onToggleSidebar={() => setSidebarOpen((prev) => !prev)}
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
            />
          </div>
        )}

        <main className="min-w-0 flex-1 px-4 py-6 sm:px-6 lg:px-8">
          <SolutionWorkspace
            paper={activePaper}
            viewMode={viewMode}
            showAllAnswers={showAllAnswers}
          />
        </main>
      </div>
    </div>
  );
}
