import {
  BookOpenCheck,
  Clock,
  Columns2,
  FileText,
  PanelLeft,
  Pause,
  Play,
  Sparkles,
} from 'lucide-react';
import { formatClock } from '../utils/timeUtils';

export type WorkspaceViewMode = 'planner' | 'solutions' | 'split' | 'solver';

interface HeaderBarProps {
  viewMode: WorkspaceViewMode;
  onChangeViewMode: (mode: WorkspaceViewMode) => void;
  sidebarOpen: boolean;
  onToggleSidebar: () => void;
  timerRemainingSec: number;
  timerRunning: boolean;
  onToggleTimer: () => void;
}

export function HeaderBar({
  viewMode,
  onChangeViewMode,
  sidebarOpen,
  onToggleSidebar,
  timerRemainingSec,
  timerRunning,
  onToggleTimer,
}: HeaderBarProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-[1600px] items-center justify-between gap-4 px-4 sm:gap-8">
        {/* Zone 1: Single-line Brand */}
        <div className="flex min-w-0 items-center gap-3">
          <button
            type="button"
            onClick={onToggleSidebar}
            aria-label={sidebarOpen ? 'Hide paper index' : 'Show paper index'}
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-slate-200 bg-slate-50 text-slate-700 transition hover:bg-slate-100"
          >
            <PanelLeft className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={() => onChangeViewMode('solutions')}
            className="flex min-w-0 items-center gap-2.5 text-left"
          >
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-blue-700 text-white">
              <BookOpenCheck className="h-4 w-4" />
            </div>
            <h1 className="whitespace-nowrap text-sm font-bold tracking-tight text-slate-900 sm:text-[15px]">
              ITER Sem-3 Exam Hub
            </h1>
          </button>
        </div>

        {/* Zone 2: Clean single-line view navigation */}
        <nav
          aria-label="Workspace View"
          className="inline-flex shrink-0 items-center gap-1 rounded-md border border-slate-200 bg-slate-50 p-0.5"
        >
          <button
            type="button"
            onClick={() => onChangeViewMode('planner')}
            className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded px-2.5 py-1 text-xs font-semibold transition ${
              viewMode === 'planner'
                ? 'bg-white text-blue-700 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Clock className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Time Planner</span>
            <span className="sm:hidden">Plan</span>
          </button>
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

        {/* Zone 3: Single Primary Focus Timer Action */}
        <div className="flex shrink-0 items-center">
          <button
            type="button"
            onClick={onToggleTimer}
            title="Start or pause active study timer (Space)"
            className={`inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-md px-3 py-1.5 font-mono text-xs font-semibold tabular-nums transition ${
              timerRunning
                ? 'bg-blue-700 text-white hover:bg-blue-800'
                : 'bg-slate-900 text-white hover:bg-slate-800'
            }`}
          >
            {timerRunning ? (
              <Pause className="h-3.5 w-3.5 shrink-0" />
            ) : (
              <Play className="h-3.5 w-3.5 shrink-0" />
            )}
            <span>{formatClock(timerRemainingSec)}</span>
            <span className="hidden sm:inline font-sans">
              {timerRunning ? 'Pause' : 'Focus'}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}

