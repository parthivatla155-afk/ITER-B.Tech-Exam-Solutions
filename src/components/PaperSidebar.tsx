import { useMemo } from 'react';
import { ArrowUpDown, Search } from 'lucide-react';
import { ExamPaperMeta, SubjectKey } from '../types/exam';
import { SUBJECT_LABELS } from '../data/papersCatalog';
import { PaceMode, PartProgress, SidebarSortMode } from '../types/timeTracking';
import { computePaperTimeSummary, formatMinutesLabel } from '../utils/timeUtils';

interface PaperSidebarProps {
  papers: ExamPaperMeta[];
  activePaperId: string;
  onSelectPaper: (id: string) => void;
  selectedSubject: 'ALL' | SubjectKey;
  onSelectSubject: (subject: 'ALL' | SubjectKey) => void;
  searchQuery: string;
  onChangeSearch: (q: string) => void;
  partProgress: Record<string, PartProgress>;
  paceMode: PaceMode;
  sortMode: SidebarSortMode;
  onChangeSortMode: (mode: SidebarSortMode) => void;
}

const SUBJECT_KEYS: Array<'ALL' | SubjectKey> = ['ALL', 'DLD', 'AD', 'PS', 'CSW', 'IES', 'IM'];

export function PaperSidebar({
  papers,
  activePaperId,
  onSelectPaper,
  selectedSubject,
  onSelectSubject,
  searchQuery,
  onChangeSearch,
  partProgress,
  paceMode,
  sortMode,
  onChangeSortMode,
}: PaperSidebarProps) {
  const enrichedPapers = useMemo(() => {
    const withSummaries = papers.map((paper, originalIdx) => ({
      paper,
      originalIdx,
      summary: computePaperTimeSummary(paper, partProgress, paceMode),
    }));

    if (sortMode === 'default') return withSummaries;

    return [...withSummaries].sort((a, b) => {
      if (sortMode === 'least-done') {
        if (a.summary.completionPct !== b.summary.completionPct) {
          return a.summary.completionPct - b.summary.completionPct;
        }
        return a.originalIdx - b.originalIdx;
      }
      if (sortMode === 'shortest') {
        const aLeft = a.summary.remainingMinutes === 0 ? Infinity : a.summary.remainingMinutes;
        const bLeft = b.summary.remainingMinutes === 0 ? Infinity : b.summary.remainingMinutes;
        if (aLeft !== bLeft) return aLeft - bLeft;
        return a.originalIdx - b.originalIdx;
      }
      // flagged
      if (a.summary.reviewParts !== b.summary.reviewParts) {
        return b.summary.reviewParts - a.summary.reviewParts;
      }
      return b.summary.remainingMinutes - a.summary.remainingMinutes;
    });
  }, [papers, partProgress, paceMode, sortMode]);

  return (
    <aside className="flex h-full w-full flex-col border-r border-slate-200 bg-white lg:w-80 xl:w-[340px]">
      <div className="border-b border-slate-200 p-3.5">
        <div className="relative">
          <Search className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onChangeSearch(e.target.value)}
            placeholder="Search 14 papers, codes, topics..."
            className="w-full rounded-md border border-slate-200 bg-slate-50 py-1.5 pr-3 pl-8 text-xs text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none"
          />
        </div>

        <div className="mt-2.5 grid grid-cols-4 gap-1">
          {SUBJECT_KEYS.map((key) => {
            const active = selectedSubject === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => onSelectSubject(key)}
                className={`truncate rounded border px-1.5 py-1 text-[11px] font-semibold transition ${
                  key === 'ALL' ? 'col-span-2' : ''
                } ${
                  active
                    ? 'border-blue-700 bg-blue-50 text-blue-800'
                    : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                {SUBJECT_LABELS[key]}
              </button>
            );
          })}
        </div>

        <div className="mt-2.5 flex items-center justify-between gap-2 border-t border-slate-100 pt-2">
          <span className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-500">
            <ArrowUpDown className="h-3 w-3 text-slate-400" />
            <span>Prioritize:</span>
          </span>
          <select
            aria-label="Sort papers by time priority"
            value={sortMode}
            onChange={(e) => onChangeSortMode(e.target.value as SidebarSortMode)}
            className="rounded border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-semibold text-slate-700 focus:border-blue-600 focus:outline-none"
          >
            <option value="default">Catalog Order</option>
            <option value="least-done">Least Mastered</option>
            <option value="shortest">Shortest Left</option>
            <option value="flagged">Most Flagged</option>
          </select>
        </div>
      </div>

      <div className="flex-1 divide-y divide-slate-100 overflow-y-auto">
        {enrichedPapers.length === 0 ? (
          <div className="p-6 text-center text-xs text-slate-500">
            No exam papers match &ldquo;{searchQuery}&rdquo;.
          </div>
        ) : (
          enrichedPapers.map(({ paper, originalIdx, summary }) => {
            const isActive = paper.id === activePaperId;
            return (
              <button
                key={paper.id}
                type="button"
                onClick={() => onSelectPaper(paper.id)}
                className={`w-full px-3.5 py-3 text-left transition ${
                  isActive ? 'bg-blue-50/70' : 'bg-white hover:bg-slate-50'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-500">
                      <span className="font-mono text-slate-400 tabular-nums">
                        {String(originalIdx + 1).padStart(2, '0')}
                      </span>
                      <span>·</span>
                      <span className={isActive ? 'text-blue-700' : 'text-slate-700'}>
                        {paper.courseCode}
                      </span>
                      <span>·</span>
                      <span>{paper.examSession}</span>
                    </div>
                    <h2
                      className={`mt-0.5 text-[13px] leading-snug font-semibold ${
                        isActive ? 'text-blue-900' : 'text-slate-900'
                      }`}
                    >
                      {paper.shortTitle}
                    </h2>
                  </div>
                  <span className="shrink-0 font-mono text-[11px] font-semibold text-slate-700 tabular-nums">
                    {summary.remainingMinutes === 0
                      ? 'Done'
                      : `~${formatMinutesLabel(summary.remainingMinutes)}`}
                  </span>
                </div>

                <div className="mt-1.5 flex items-center gap-2 font-mono text-[11px] text-slate-500 tabular-nums">
                  <span>
                    {summary.masteredParts}/{summary.totalParts} mastered
                  </span>
                  {summary.reviewParts > 0 && (
                    <>
                      <span>·</span>
                      <span className="font-semibold text-amber-700">
                        {summary.reviewParts} review
                      </span>
                    </>
                  )}
                  <span>·</span>
                  <span>{paper.pageCount} pp.</span>
                </div>

                <div className="mt-1.5 h-1 w-full overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full bg-blue-700 transition-transform"
                    style={{
                      width: `${summary.completionPct}%`,
                    }}
                  />
                </div>
              </button>
            );
          })
        )}
      </div>
    </aside>
  );
}

