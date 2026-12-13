import { useMemo, useState } from 'react';
import { ArrowRight, CheckCircle2, Clock, Flag, Play, RotateCcw } from 'lucide-react';
import { ExamPaperMeta, SubjectKey } from '../types/exam';
import { SUBJECT_LABELS } from '../data/papersCatalog';
import {
  DailyTimeStats,
  PaceMode,
  PartProgress,
  StudySessionRecord,
  TimeQueueItem,
} from '../types/timeTracking';
import {
  buildTimeBoxedQueue,
  computePaperTimeSummary,
  formatDurationCompact,
  formatMinutesLabel,
  QueueStrategy,
} from '../utils/timeUtils';

interface TimePlannerViewProps {
  papers: ExamPaperMeta[];
  partProgress: Record<string, PartProgress>;
  paceMode: PaceMode;
  onChangePaceMode: (mode: PaceMode) => void;
  dailyStats: DailyTimeStats;
  sessionHistory: StudySessionRecord[];
  onStartQueue: (items: TimeQueueItem[], minutes: number, hideAnswers: boolean) => void;
  onOpenPaper: (paperId: string) => void;
  onResetAllProgress: () => void;
}

const DURATION_OPTIONS = [15, 25, 45, 90, 180];
const SUBJECT_OPTIONS: Array<'ALL' | SubjectKey> = ['ALL', 'DLD', 'AD', 'PS', 'CSW', 'IES', 'IM'];

const STRATEGY_OPTIONS: Array<{ id: QueueStrategy; label: string }> = [
  { id: 'review-first', label: 'Flagged Review First' },
  { id: '2mark-high-yield', label: '2-Mark High-Yield' },
  { id: 'quickest-wins', label: 'Shortest Parts First' },
  { id: 'unseen-first', label: 'Unseen Sequential' },
];

export function TimePlannerView({
  papers,
  partProgress,
  paceMode,
  onChangePaceMode,
  dailyStats,
  sessionHistory,
  onStartQueue,
  onOpenPaper,
  onResetAllProgress,
}: TimePlannerViewProps) {
  const [availableMinutes, setAvailableMinutes] = useState<number>(25);
  const [subjectFilter, setSubjectFilter] = useState<'ALL' | SubjectKey>('ALL');
  const [strategy, setStrategy] = useState<QueueStrategy>('2mark-high-yield');
  const [hideAnswersOnStart, setHideAnswersOnStart] = useState<boolean>(true);
  const [confirmReset, setConfirmReset] = useState<boolean>(false);

  const paperSummaries = useMemo(
    () =>
      papers.map((paper) => ({
        paper,
        summary: computePaperTimeSummary(paper, partProgress, paceMode),
      })),
    [papers, partProgress, paceMode],
  );

  const totals = useMemo(() => {
    return paperSummaries.reduce(
      (acc, { summary }) => {
        acc.totalParts += summary.totalParts;
        acc.masteredParts += summary.masteredParts;
        acc.reviewParts += summary.reviewParts;
        acc.remainingMinutes += summary.remainingMinutes;
        acc.loggedSeconds += summary.loggedSeconds;
        return acc;
      },
      {
        totalParts: 0,
        masteredParts: 0,
        reviewParts: 0,
        remainingMinutes: 0,
        loggedSeconds: 0,
      },
    );
  }, [paperSummaries]);

  const fittedQueue = useMemo(
    () =>
      buildTimeBoxedQueue(
        papers,
        partProgress,
        availableMinutes,
        subjectFilter,
        strategy,
        paceMode,
      ),
    [papers, partProgress, availableMinutes, subjectFilter, strategy, paceMode],
  );

  const queueTotals = useMemo(() => {
    return fittedQueue.reduce(
      (acc, item) => {
        acc.marks += item.marks;
        acc.minutes += item.targetMinutes;
        return acc;
      },
      { marks: 0, minutes: 0 },
    );
  }, [fittedQueue]);

  const avgMinPerMastered = useMemo(() => {
    if (totals.masteredParts === 0 || totals.loggedSeconds === 0) return null;
    return (totals.loggedSeconds / 60 / totals.masteredParts).toFixed(1);
  }, [totals.masteredParts, totals.loggedSeconds]);

  const launchPaperDrill = (paper: ExamPaperMeta) => {
    const summary = computePaperTimeSummary(paper, partProgress, paceMode);
    const budget = Math.max(15, Math.min(180, summary.remainingMinutes || 25));
    const items = buildTimeBoxedQueue([paper], partProgress, budget, 'ALL', 'review-first', paceMode);
    if (items.length > 0) {
      onStartQueue(items, budget, true);
    } else {
      onOpenPaper(paper.id);
    }
  };

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      {/* Page Title & Pace Toggle */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
            Study Time Planner
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Allocate your study minutes across all 14 papers based on marks, time budgets, and review flags.
          </p>
        </div>

        <div className="inline-flex items-center rounded-md border border-slate-200 bg-white p-0.5">
          <button
            type="button"
            onClick={() => onChangePaceMode('exam')}
            className={`whitespace-nowrap rounded px-3 py-1.5 text-xs font-semibold transition ${
              paceMode === 'exam'
                ? 'bg-blue-700 text-white'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Exam Pace · 3m / mark
          </button>
          <button
            type="button"
            onClick={() => onChangePaceMode('rapid')}
            className={`whitespace-nowrap rounded px-3 py-1.5 text-xs font-semibold transition ${
              paceMode === 'rapid'
                ? 'bg-blue-700 text-white'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Rapid Skim · 1m / mark
          </button>
        </div>
      </div>

      {/* 4-Column Flat KPI Strip */}
      <section className="grid grid-cols-2 divide-y divide-slate-200 rounded-lg border border-slate-200 bg-white sm:grid-cols-4 sm:divide-x sm:divide-y-0">
        <div className="p-4">
          <p className="text-xs font-medium text-slate-500">Focused Today</p>
          <p className="mt-1 font-mono text-xl font-bold text-slate-900 tabular-nums">
            {formatDurationCompact(dailyStats.focusedSeconds)}
          </p>
          <p className="mt-0.5 font-mono text-xs text-slate-500 tabular-nums">
            {dailyStats.sessionsCompleted} completed block{dailyStats.sessionsCompleted === 1 ? '' : 's'}
          </p>
        </div>

        <div className="p-4">
          <p className="text-xs font-medium text-slate-500">Sub-Parts Mastered</p>
          <p className="mt-1 font-mono text-xl font-bold text-slate-900 tabular-nums">
            {totals.masteredParts} / {totals.totalParts}
          </p>
          <p className="mt-0.5 font-mono text-xs text-slate-500 tabular-nums">
            {dailyStats.masteredCount} mastered today
          </p>
        </div>

        <div className="p-4">
          <p className="text-xs font-medium text-slate-500">Remaining Time Budget</p>
          <p className="mt-1 font-mono text-xl font-bold text-slate-900 tabular-nums">
            {formatMinutesLabel(totals.remainingMinutes)}
          </p>
          <p className="mt-0.5 font-mono text-xs text-slate-500 tabular-nums">
            {avgMinPerMastered ? `Avg ${avgMinPerMastered}m / part logged` : 'Target 6m per 2-mark'}
          </p>
        </div>

        <div className="p-4">
          <p className="text-xs font-medium text-slate-500">Flagged for Review</p>
          <p className="mt-1 font-mono text-xl font-bold text-slate-900 tabular-nums">
            {totals.reviewParts}
          </p>
          <p className="mt-0.5 text-xs text-slate-500">
            {totals.reviewParts > 0 ? 'Prioritized in sprint queues' : 'No weak items flagged yet'}
          </p>
        </div>
      </section>

      {/* Time-Boxed Sprint Recommender */}
      <section className="rounded-lg border border-slate-200 bg-white">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-5 py-4">
          <div>
            <h3 className="text-base font-bold text-slate-900">
              Time-Boxed Study Queue Builder
            </h3>
            <p className="text-xs text-slate-500">
              Pick the exact minutes you have right now to auto-fill a high-yield practice queue.
            </p>
          </div>
          <div className="flex items-center gap-2 font-mono text-xs text-slate-600 tabular-nums">
            <Clock className="h-3.5 w-3.5 text-blue-700" />
            <span>
              {fittedQueue.length} sub-part{fittedQueue.length === 1 ? '' : 's'} · {queueTotals.marks}M · ~{queueTotals.minutes}m
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 p-5 lg:grid-cols-12">
          {/* Controls Column */}
          <div className="space-y-4 lg:col-span-5">
            <div>
              <label className="block text-xs font-semibold text-slate-700">
                Available Time Window
              </label>
              <div className="mt-2 flex flex-wrap items-center gap-1.5">
                {DURATION_OPTIONS.map((mins) => {
                  const active = availableMinutes === mins;
                  return (
                    <button
                      key={mins}
                      type="button"
                      onClick={() => setAvailableMinutes(mins)}
                      className={`whitespace-nowrap rounded-md border px-3 py-1.5 font-mono text-xs font-semibold tabular-nums transition ${
                        active
                          ? 'border-blue-700 bg-blue-700 text-white'
                          : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      {mins}m
                    </button>
                  );
                })}
                <div className="flex items-center gap-1.5">
                  <input
                    type="number"
                    min={5}
                    max={240}
                    value={availableMinutes}
                    onChange={(e) => {
                      const val = Number(e.target.value);
                      if (!Number.isNaN(val)) {
                        setAvailableMinutes(Math.max(5, Math.min(240, val)));
                      }
                    }}
                    aria-label="Custom minutes"
                    className="w-16 rounded-md border border-slate-200 bg-white px-2 py-1.5 font-mono text-xs font-semibold text-slate-900 tabular-nums focus:border-blue-600 focus:outline-none"
                  />
                  <span className="text-xs text-slate-500">min</span>
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700">
                Subject Scope
              </label>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {SUBJECT_OPTIONS.map((subj) => {
                  const active = subjectFilter === subj;
                  return (
                    <button
                      key={subj}
                      type="button"
                      onClick={() => setSubjectFilter(subj)}
                      className={`whitespace-nowrap rounded-md border px-2.5 py-1.5 text-xs font-semibold transition ${
                        active
                          ? 'border-blue-700 bg-blue-50 text-blue-800'
                          : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      {subj === 'ALL' ? 'All Subjects' : SUBJECT_LABELS[subj]}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700">
                Priority Order
              </label>
              <div className="mt-2 grid grid-cols-2 gap-1.5">
                {STRATEGY_OPTIONS.map((opt) => {
                  const active = strategy === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setStrategy(opt.id)}
                      className={`truncate rounded-md border px-2.5 py-1.5 text-left text-xs font-semibold transition ${
                        active
                          ? 'border-blue-700 bg-blue-50 text-blue-800'
                          : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3">
              <label className="flex cursor-pointer items-center gap-2 text-xs font-medium text-slate-700">
                <input
                  type="checkbox"
                  checked={hideAnswersOnStart}
                  onChange={(e) => setHideAnswersOnStart(e.target.checked)}
                  className="h-3.5 w-3.5 rounded border-slate-300 text-blue-700 focus:ring-blue-600"
                />
                <span>Self-test mode (hide answers initially)</span>
              </label>

              <button
                type="button"
                disabled={fittedQueue.length === 0}
                onClick={() => onStartQueue(fittedQueue, availableMinutes, hideAnswersOnStart)}
                className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md bg-blue-700 px-4 py-2 text-xs font-semibold text-white transition hover:bg-blue-800 disabled:opacity-45"
              >
                <Play className="h-3.5 w-3.5" />
                <span>Start {availableMinutes}m Timed Queue</span>
              </button>
            </div>
          </div>

          {/* Fitted Queue Preview Column */}
          <div className="lg:col-span-7">
            <div className="border-b border-slate-200 pb-2 text-xs font-semibold text-slate-700">
              Recommended Queue ({fittedQueue.length} items fitting {availableMinutes}m)
            </div>
            {fittedQueue.length === 0 ? (
              <div className="py-8 text-center text-xs text-slate-500">
                All sub-parts in this subject scope are already marked mastered. Pick another subject or reset progress below to re-drill.
              </div>
            ) : (
              <div className="max-h-72 divide-y divide-slate-100 overflow-y-auto">
                {fittedQueue.map((item, idx) => {
                  const status = partProgress[item.partKey]?.status ?? 'unseen';
                  return (
                    <div
                      key={item.partKey}
                      className="flex items-center justify-between gap-3 py-2.5 text-xs"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2 text-[11px] text-slate-500">
                          <span className="font-mono font-semibold text-slate-400 tabular-nums">
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          <span>·</span>
                          <span className="font-semibold text-slate-700">
                            {item.paperShortTitle}
                          </span>
                          <span>·</span>
                          <span className="font-mono font-semibold text-blue-700">
                            {item.partLabel}
                          </span>
                          {status === 'review' && (
                            <>
                              <span>·</span>
                              <span className="inline-flex items-center gap-1 font-semibold text-amber-700">
                                <Flag className="h-3 w-3" />
                                Review
                              </span>
                            </>
                          )}
                        </div>
                        <p className="mt-0.5 truncate font-medium text-slate-800">
                          {item.questionNumber}: {item.questionTitle}
                        </p>
                      </div>
                      <div className="shrink-0 font-mono text-[11px] text-slate-600 tabular-nums">
                        {item.marks}M · {item.targetMinutes}m
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Paper-by-Paper Time Allocation Matrix */}
      <section className="overflow-hidden rounded-lg border border-slate-200 bg-white">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 px-5 py-3.5">
          <div>
            <h3 className="text-sm font-bold text-slate-900">
              Paper-by-Paper Time Budget ({papers.length} Exam PDFs)
            </h3>
            <p className="text-xs text-slate-500">
              Jump directly to papers with the most remaining marks or launch a targeted drill.
            </p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-[11px] font-semibold text-slate-500">
                <th className="px-4 py-2.5">Paper & Course</th>
                <th className="px-3 py-2.5 text-right">Mastered</th>
                <th className="px-3 py-2.5 text-right">Flagged</th>
                <th className="px-3 py-2.5 text-right">Remaining</th>
                <th className="px-3 py-2.5 text-right">Logged</th>
                <th className="px-4 py-2.5 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {paperSummaries.map(({ paper, summary }) => (
                <tr key={paper.id} className="transition hover:bg-slate-50">
                  <td className="px-4 py-2.5">
                    <div className="font-semibold text-slate-900">{paper.shortTitle}</div>
                    <div className="text-[11px] text-slate-500">
                      {paper.courseCode} · {paper.examSession} · {paper.fullMarks} Marks
                    </div>
                  </td>
                  <td className="px-3 py-2.5 text-right font-mono tabular-nums text-slate-700">
                    {summary.masteredParts}/{summary.totalParts} ({summary.completionPct}%)
                  </td>
                  <td className="px-3 py-2.5 text-right font-mono tabular-nums">
                    {summary.reviewParts > 0 ? (
                      <span className="font-semibold text-amber-700">{summary.reviewParts}</span>
                    ) : (
                      <span className="text-slate-400">0</span>
                    )}
                  </td>
                  <td className="px-3 py-2.5 text-right font-mono font-semibold tabular-nums text-slate-900">
                    {summary.remainingMinutes === 0 ? (
                      <span className="inline-flex items-center gap-1 text-emerald-700">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Done
                      </span>
                    ) : (
                      formatMinutesLabel(summary.remainingMinutes)
                    )}
                  </td>
                  <td className="px-3 py-2.5 text-right font-mono tabular-nums text-slate-500">
                    {summary.loggedSeconds > 0 ? formatDurationCompact(summary.loggedSeconds) : '—'}
                  </td>
                  <td className="px-4 py-2.5 text-right">
                    <div className="inline-flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => launchPaperDrill(paper)}
                        className="whitespace-nowrap rounded border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-blue-700 transition hover:border-blue-600 hover:bg-blue-50"
                      >
                        {summary.remainingMinutes > 0 ? 'Timed Drill' : 'Review'}
                      </button>
                      <button
                        type="button"
                        onClick={() => onOpenPaper(paper.id)}
                        className="inline-flex items-center gap-1 whitespace-nowrap text-[11px] font-semibold text-slate-600 hover:text-slate-900"
                      >
                        <span>Open</span>
                        <ArrowRight className="h-3 w-3" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Recent Focus Blocks & Progress Reset */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-4 text-xs text-slate-500">
        <div>
          {sessionHistory.length > 0 ? (
            <span>
              Last completed block: <strong className="text-slate-700">{sessionHistory[0].paperShortTitle}</strong> ·{' '}
              <span className="font-mono tabular-nums">
                {formatDurationCompact(sessionHistory[0].durationSec)}
              </span>{' '}
              ({sessionHistory[0].completedParts} parts mastered)
            </span>
          ) : (
            <span>Start any timed sprint or focus block to record study sessions here.</span>
          )}
        </div>

        <div>
          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 transition hover:text-red-700"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset Study Progress</span>
            </button>
          ) : (
            <div className="inline-flex items-center gap-2">
              <span className="text-xs font-semibold text-red-700">Clear all logged times & mastery?</span>
              <button
                type="button"
                onClick={() => {
                  onResetAllProgress();
                  setConfirmReset(false);
                }}
                className="rounded bg-red-700 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-red-800"
              >
                Confirm Reset
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="rounded border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-600 hover:bg-slate-50"
              >
                Cancel
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
