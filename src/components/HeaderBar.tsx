import { BookOpenCheck, Columns2, Eye, EyeOff, FileText, PanelLeft, Sparkles } from 'lucide-react';
import { ExamPaperMeta } from '../types/exam';

export type WorkspaceViewMode = 'solutions' | 'split' | 'solver';

interface HeaderBarProps {
  activePaper: ExamPaperMeta;
  viewMode: WorkspaceViewMode;
  onChangeViewMode: (mode: WorkspaceViewMode) => void;
  showAllAnswers: boolean;
  onToggleShowAllAnswers: () => void;
  sidebarOpen: boolean;
  onToggleSidebar: () => void;
}

export function HeaderBar({
  activePaper,
  viewMode,
  onChangeViewMode,
  showAllAnswers,
  onToggleShowAllAnswers,
  sidebarOpen,
  onToggleSidebar,
}: HeaderBarProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-[1600px] items-center justify-between gap-3 px-4">
        <div className="flex min-w-0 items-center gap-3">
          <button
            type="button"
            onClick={onToggleSidebar}
            aria-label={sidebarOpen ? 'Hide paper index' : 'Show paper index'}
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-slate-200 bg-slate-50 text-slate-700 transition hover:bg-slate-100"
          >
            <PanelLeft className="h-4 w-4" />
          </button>

          <div className="flex min-w-0 items-center gap-2.5">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-blue-700 text-white">
              <BookOpenCheck className="h-4 w-4" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h1 className="truncate text-sm font-bold tracking-tight text-slate-900 sm:text-[15px]">
                  ITER Sem-3 Solutions Hub
                </h1>
                <span className="hidden text-xs font-medium text-slate-400 md:inline">
                  · 14 Exam PDFs
                </span>
              </div>
              <p className="hidden truncate text-xs text-slate-500 sm:block">
                {activePaper.courseCode} · {activePaper.shortTitle} · {activePaper.pageCount} pp.
              </p>
            </div>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <nav
            aria-label="Workspace View"
            className="inline-flex rounded-md border border-slate-200 bg-slate-50 p-0.5"
          >
            <button
              type="button"
              onClick={() => onChangeViewMode('solutions')}
              className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded px-2.5 py-1 text-xs font-semibold transition ${
                viewMode === 'solutions'
                  ? 'bg-white text-blue-700 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <FileText className="h-3.5 w-3.5" />
              <span>Solutions</span>
            </button>
            <button
              type="button"
              onClick={() => onChangeViewMode('split')}
              className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded px-2.5 py-1 text-xs font-semibold transition ${
                viewMode === 'split'
                  ? 'bg-white text-blue-700 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Columns2 className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Split PDF</span>
              <span className="sm:hidden">PDF</span>
            </button>
            <button
              type="button"
              onClick={() => onChangeViewMode('solver')}
              className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded px-2.5 py-1 text-xs font-semibold transition ${
                viewMode === 'solver'
                  ? 'bg-white text-blue-700 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">PDF Solver</span>
              <span className="sm:hidden">Solve</span>
            </button>
          </nav>

          {viewMode !== 'solver' && (
            <button
              type="button"
              onClick={onToggleShowAllAnswers}
              className="hidden shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 md:inline-flex"
            >
              {showAllAnswers ? (
                <EyeOff className="h-3.5 w-3.5 text-slate-500" />
              ) : (
                <Eye className="h-3.5 w-3.5 text-blue-700" />
              )}
              <span>{showAllAnswers ? 'Hide Answers' : 'Reveal Answers'}</span>
            </button>
          )}

          <a
            href={activePaper.assetUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-slate-800 lg:inline-flex"
          >
            <span>Open PDF</span>
          </a>
        </div>
      </div>
    </header>
  );
}
