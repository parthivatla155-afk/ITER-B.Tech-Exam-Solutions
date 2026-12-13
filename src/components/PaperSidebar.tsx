import { Search } from 'lucide-react';
import { ExamPaperMeta, SubjectKey } from '../types/exam';
import { SUBJECT_LABELS } from '../data/papersCatalog';

interface PaperSidebarProps {
  papers: ExamPaperMeta[];
  activePaperId: string;
  onSelectPaper: (id: string) => void;
  selectedSubject: 'ALL' | SubjectKey;
  onSelectSubject: (subject: 'ALL' | SubjectKey) => void;
  searchQuery: string;
  onChangeSearch: (q: string) => void;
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
}: PaperSidebarProps) {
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
      </div>

      <div className="flex-1 overflow-y-auto divide-y divide-slate-100">
        {papers.length === 0 ? (
          <div className="p-6 text-center text-xs text-slate-500">
            No exam papers match &ldquo;{searchQuery}&rdquo;.
          </div>
        ) : (
          papers.map((paper, index) => {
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
                        {String(index + 1).padStart(2, '0')}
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
                  <span className="shrink-0 font-mono text-[11px] text-slate-500 tabular-nums">
                    {paper.pageCount} pp.
                  </span>
                </div>
                <p className="mt-1 line-clamp-2 text-[11.5px] leading-relaxed text-slate-500">
                  {paper.coverageSummary}
                </p>
              </button>
            );
          })
        )}
      </div>
    </aside>
  );
}
