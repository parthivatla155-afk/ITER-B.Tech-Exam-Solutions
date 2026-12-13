import { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  ExternalLink,
  Eye,
  EyeOff,
  Flag,
  Loader2,
  Pause,
  Play,
  RefreshCw,
  RotateCcw,
  Send,
  Sparkles,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { ExamPaperMeta } from '../types/exam';
import {
  PaceMode,
  PartProgress,
  PartStatus,
  StudyFilterMode,
  TimeQueueItem,
} from '../types/timeTracking';
import {
  TIMER_PRESETS,
  computePaperTimeSummary,
  formatClock,
  formatDurationCompact,
  formatMinutesLabel,
  getPartTargetMinutes,
  inferPartMarks,
  makePartKey,
} from '../utils/timeUtils';
import { MarkdownMath } from './MarkdownMath';
import { WorkspaceViewMode } from './HeaderBar';

interface CachedSolutionItem {
  key: string;
  prompt: string;
  markdown: string;
  updatedAt: string;
}

export interface RequestedPartTarget {
  sectionId: string;
  questionId: string;
  partKey: string;
  nonce: number;
}

interface SolutionWorkspaceProps {
  paper: ExamPaperMeta;
  viewMode: Exclude<WorkspaceViewMode, 'planner'>;
  showAllAnswers: boolean;
  onToggleShowAllAnswers: () => void;
  partProgress: Record<string, PartProgress>;
  paceMode: PaceMode;
  onChangePaceMode: (mode: PaceMode) => void;
  timerMinutes: number;
  timerRemainingSec: number;
  timerRunning: boolean;
  onToggleTimer: () => void;
  onResetTimer: () => void;
  onSelectTimerPreset: (minutes: number, autoStart?: boolean) => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
  activePartKey: string | null;
  onSelectActivePart: (partKey: string | null) => void;
  onSetPartStatus: (partKey: string, status: PartStatus) => void;
  sprintBanner: string | null;
  onDismissSprintBanner: () => void;
  activeQueue: TimeQueueItem[];
  activeQueueIndex: number;
  onJumpToQueueItem: (index: number) => void;
  onClearQueue: () => void;
  requestedTarget: RequestedPartTarget | null;
}

const TIME_SOLVER_PRESETS = [
  {
    id: '2min-cheat-sheet',
    label: '2-Min Formula Sheet',
    prompt:
      'Create a ultra-concise 2-minute last-minute revision sheet from this PDF: list all core formulas, identities, theorems, and 2-mark definitions in scannable bullet points.',
  },
  {
    id: 'repeated-2mark-traps',
    label: '2-Mark Traps & Edge Cases',
    prompt:
      'Identify the most error-prone 2-mark questions or edge cases in this PDF and highlight the exact one-line mistake students make and how to verify the answer in under 30 seconds.',
  },
  {
    id: 'exam-time-split',
    label: 'Exam Time Strategy',
    prompt:
      'Suggest the smartest 180-minute attempt order and time budget across the sections and questions in this PDF to maximize marks and avoid getting stuck.',
  },
];

export function SolutionWorkspace({
  paper,
  viewMode,
  showAllAnswers,
  onToggleShowAllAnswers,
  partProgress,
  paceMode,
  onChangePaceMode,
  timerMinutes,
  timerRemainingSec,
  timerRunning,
  onToggleTimer,
  onResetTimer,
  onSelectTimerPreset,
  soundEnabled,
  onToggleSound,
  activePartKey,
  onSelectActivePart,
  onSetPartStatus,
  sprintBanner,
  onDismissSprintBanner,
  activeQueue,
  activeQueueIndex,
  onJumpToQueueItem,
  onClearQueue,
  requestedTarget,
}: SolutionWorkspaceProps) {
  const [activeSectionId, setActiveSectionId] = useState<string>(paper.sections[0]?.id ?? '');
  const [partOverrides, setPartOverrides] = useState<Record<string, boolean>>({});
  const [studyFilter, setStudyFilter] = useState<StudyFilterMode>('all');

  // PDF Solver state
  const [solverPrompt, setSolverPrompt] = useState<string>('');
  const [solverMarkdown, setSolverMarkdown] = useState<string>('');
  const [solverMeta, setSolverMeta] = useState<{
    cached: boolean;
    model?: string;
    updatedAt?: string;
  } | null>(null);
  const [solverLoading, setSolverLoading] = useState(false);
  const [solverElapsedSec, setSolverElapsedSec] = useState(0);
  const [solverError, setSolverError] = useState<string | null>(null);
  const [cachedHistory, setCachedHistory] = useState<CachedSolutionItem[]>([]);

  useEffect(() => {
    setActiveSectionId(paper.sections[0]?.id ?? '');
    setPartOverrides({});
    setStudyFilter('all');
    setSolverPrompt(paper.solverPresets[0]?.prompt ?? '');
    setSolverMarkdown('');
    setSolverMeta(null);
    setSolverError(null);

    let cancelled = false;
    fetch(`/api/solutions-cache/${encodeURIComponent(paper.filename)}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { cachedSolutions?: CachedSolutionItem[] } | null) => {
        if (!cancelled && data?.cachedSolutions) {
          setCachedHistory(data.cachedSolutions);
          if (data.cachedSolutions.length > 0) {
            setSolverMarkdown(data.cachedSolutions[0].markdown);
            setSolverPrompt(data.cachedSolutions[0].prompt);
            setSolverMeta({
              cached: true,
              updatedAt: data.cachedSolutions[0].updatedAt,
            });
          }
        }
      })
      .catch(() => {
        if (!cancelled) setCachedHistory([]);
      });

    return () => {
      cancelled = true;
    };
  }, [paper]);

  // Clear local per-part overrides whenever global Exam Drill / Show All changes
  useEffect(() => {
    setPartOverrides({});
  }, [showAllAnswers]);

  // Elapsed timer during PDF deep solver requests
  useEffect(() => {
    if (!solverLoading) {
      setSolverElapsedSec(0);
      return;
    }
    const id = window.setInterval(() => {
      setSolverElapsedSec((s) => s + 1);
    }, 1000);
    return () => window.clearInterval(id);
  }, [solverLoading]);

  // Jump to requested target section/question/part (e.g. from TimePlannerView or Queue Next)
  useEffect(() => {
    if (!requestedTarget) return;
    const sectionExists = paper.sections.some((s) => s.id === requestedTarget.sectionId);
    if (!sectionExists) return;

    setActiveSectionId(requestedTarget.sectionId);
    setStudyFilter('all');
    onSelectActivePart(requestedTarget.partKey);

    const timer = window.setTimeout(() => {
      const partEl = document.getElementById(`part-${requestedTarget.partKey}`);
      const qEl = document.getElementById(requestedTarget.questionId);
      (partEl ?? qEl)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 60);

    return () => window.clearTimeout(timer);
  }, [requestedTarget, paper.sections, onSelectActivePart]);

  const activeSection =
    paper.sections.find((sec) => sec.id === activeSectionId) ?? paper.sections[0];

  const paperSummary = useMemo(
    () => computePaperTimeSummary(paper, partProgress, paceMode),
    [paper, partProgress, paceMode],
  );

  const isPartVisible = (partKey: string) => {
    if (partKey in partOverrides) return partOverrides[partKey];
    return showAllAnswers;
  };

  const togglePart = (partKey: string) => {
    setPartOverrides((prev) => ({
      ...prev,
      [partKey]: !isPartVisible(partKey),
    }));
  };

  const visiblePartsInfo = useMemo(() => {
    if (!activeSection) return [];
    const list: Array<{
      partKey: string;
      questionId: string;
      status: PartStatus;
      marks: number;
    }> = [];

    for (const question of activeSection.questions) {
      question.parts.forEach((part, idx) => {
        const partKey = makePartKey(paper.id, activeSection.id, question.id, part.label, idx);
        const status = partProgress[partKey]?.status ?? 'unseen';
        const marks = inferPartMarks(question, part);

        if (studyFilter === 'remaining' && status === 'mastered') return;
        if (studyFilter === 'review' && status !== 'review') return;
        if (studyFilter === '2mark' && marks > 2) return;

        list.push({ partKey, questionId: question.id, status, marks });
      });
    }
    return list;
  }, [activeSection, paper.id, partProgress, studyFilter]);

  const visiblePartKeySet = useMemo(
    () => new Set(visiblePartsInfo.map((p) => p.partKey)),
    [visiblePartsInfo],
  );

  const focusPartAndScroll = (partKey: string, startTimerIfPaused = false) => {
    onSelectActivePart(partKey);
    if (startTimerIfPaused && !timerRunning) {
      onToggleTimer();
    }
    const el = document.getElementById(`part-${partKey}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  // Keyboard shortcuts for high-speed study flow (J/K navigate, R reveal, M master, F flag)
  useEffect(() => {
    if (viewMode === 'solver') return;

    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (visiblePartsInfo.length === 0) return;

      const key = e.key.toLowerCase();
      const currentIdx = activePartKey
        ? visiblePartsInfo.findIndex((p) => p.partKey === activePartKey)
        : -1;

      if (key === 'j') {
        e.preventDefault();
        const nextIdx = currentIdx < 0 ? 0 : Math.min(visiblePartsInfo.length - 1, currentIdx + 1);
        focusPartAndScroll(visiblePartsInfo[nextIdx].partKey);
      } else if (key === 'k') {
        e.preventDefault();
        const prevIdx = currentIdx <= 0 ? 0 : currentIdx - 1;
        focusPartAndScroll(visiblePartsInfo[prevIdx].partKey);
      } else if (key === 'r') {
        e.preventDefault();
        const targetKey =
          currentIdx >= 0 ? visiblePartsInfo[currentIdx].partKey : visiblePartsInfo[0].partKey;
        if (currentIdx < 0) onSelectActivePart(targetKey);
        togglePart(targetKey);
      } else if (key === 'm') {
        e.preventDefault();
        const idx = currentIdx >= 0 ? currentIdx : 0;
        const item = visiblePartsInfo[idx];
        const nextStatus: PartStatus = item.status === 'mastered' ? 'unseen' : 'mastered';
        onSetPartStatus(item.partKey, nextStatus);
        if (nextStatus === 'mastered' && idx + 1 < visiblePartsInfo.length) {
          focusPartAndScroll(visiblePartsInfo[idx + 1].partKey);
        }
      } else if (key === 'f') {
        e.preventDefault();
        const idx = currentIdx >= 0 ? currentIdx : 0;
        const item = visiblePartsInfo[idx];
        const nextStatus: PartStatus = item.status === 'review' ? 'unseen' : 'review';
        onSetPartStatus(item.partKey, nextStatus);
        if (idx + 1 < visiblePartsInfo.length) {
          focusPartAndScroll(visiblePartsInfo[idx + 1].partKey);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  });

  const runDeepSolve = async (promptText: string, forceRefresh = false) => {
    const trimmed = promptText.trim();
    if (!trimmed) return;
    setSolverLoading(true);
    setSolverError(null);

    try {
      const response = await fetch('/api/solve', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          filename: paper.filename,
          prompt: trimmed,
          forceRefresh,
        }),
      });
      const data = (await response.json()) as {
        markdown?: string;
        cached?: boolean;
        model?: string;
        updatedAt?: string;
        error?: string;
      };
      if (!response.ok || !data.markdown) {
        throw new Error(data.error || 'Unable to solve from this PDF right now.');
      }
      setSolverMarkdown(data.markdown);
      setSolverMeta({
        cached: Boolean(data.cached),
        model: data.model,
        updatedAt: data.updatedAt,
      });

      const cacheRes = await fetch(
        `/api/solutions-cache/${encodeURIComponent(paper.filename)}`,
      );
      if (cacheRes.ok) {
        const cacheData = (await cacheRes.json()) as {
          cachedSolutions?: CachedSolutionItem[];
        };
        if (cacheData.cachedSolutions) {
          setCachedHistory(cacheData.cachedSolutions);
        }
      }
    } catch (err) {
      setSolverError(err instanceof Error ? err.message : 'PDF solve request failed.');
    } finally {
      setSolverLoading(false);
    }
  };

  const scrollToQuestion = (qId: string) => {
    const el = document.getElementById(qId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const renderTimeControlBar = () => {
    const currentQueueItem =
      activeQueue.length > 0 ? activeQueue[activeQueueIndex] ?? activeQueue[0] : null;

    return (
      <div className="mb-5 space-y-2.5">
        <section className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-slate-200 bg-white px-4 py-2.5">
          {/* Left: Countdown + Presets */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-2 pr-1">
              <Clock
                className={`h-4 w-4 ${timerRunning ? 'text-blue-700' : 'text-slate-400'}`}
              />
              <span className="font-mono text-sm font-bold text-slate-900 tabular-nums">
                {formatClock(timerRemainingSec)}
              </span>
            </div>

            <button
              type="button"
              onClick={onToggleTimer}
              className={`inline-flex items-center gap-1 rounded border px-2.5 py-1 text-xs font-semibold transition ${
                timerRunning
                  ? 'border-blue-700 bg-blue-700 text-white hover:bg-blue-800'
                  : 'border-slate-200 bg-slate-50 text-slate-800 hover:bg-slate-100'
              }`}
            >
              {timerRunning ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
              <span>{timerRunning ? 'Pause' : 'Start'}</span>
            </button>

            <button
              type="button"
              onClick={onResetTimer}
              title="Reset countdown"
              className="inline-flex items-center gap-1 rounded border border-slate-200 bg-white px-2 py-1 text-xs font-medium text-slate-600 transition hover:bg-slate-50"
            >
              <RotateCcw className="h-3 w-3" />
              <span className="hidden sm:inline">Reset</span>
            </button>

            <div className="hidden h-4 w-px bg-slate-200 sm:block" />

            <div className="flex flex-wrap items-center gap-1">
              {TIMER_PRESETS.map((preset) => {
                const selected = timerMinutes === preset.minutes;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => onSelectTimerPreset(preset.minutes, false)}
                    title={preset.description}
                    className={`rounded border px-2 py-0.5 font-mono text-[11px] font-semibold tabular-nums transition ${
                      selected
                        ? 'border-blue-700 bg-blue-50 text-blue-800'
                        : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    {preset.minutes}m
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={onToggleSound}
              title={soundEnabled ? 'Mute completion chime' : 'Enable completion chime'}
              className="inline-flex h-7 w-7 items-center justify-center rounded border border-slate-200 bg-white text-slate-500 transition hover:bg-slate-50 hover:text-slate-800"
            >
              {soundEnabled ? (
                <Volume2 className="h-3.5 w-3.5" />
              ) : (
                <VolumeX className="h-3.5 w-3.5" />
              )}
            </button>
          </div>

          {/* Right: Pace, Exam Drill, Open PDF */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex rounded border border-slate-200 bg-slate-50 p-0.5">
              <button
                type="button"
                onClick={() => onChangePaceMode('exam')}
                className={`rounded px-2 py-0.5 text-[11px] font-semibold transition ${
                  paceMode === 'exam'
                    ? 'bg-white text-blue-700 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                3m/M Exam
              </button>
              <button
                type="button"
                onClick={() => onChangePaceMode('rapid')}
                className={`rounded px-2 py-0.5 text-[11px] font-semibold transition ${
                  paceMode === 'rapid'
                    ? 'bg-white text-blue-700 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                1m/M Skim
              </button>
            </div>

            <button
              type="button"
              onClick={onToggleShowAllAnswers}
              className={`inline-flex items-center gap-1.5 rounded border px-2.5 py-1 text-xs font-semibold transition ${
                !showAllAnswers
                  ? 'border-blue-700 bg-blue-50 text-blue-800'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              {showAllAnswers ? (
                <>
                  <EyeOff className="h-3.5 w-3.5" />
                  <span>Exam Drill</span>
                </>
              ) : (
                <>
                  <Eye className="h-3.5 w-3.5" />
                  <span>Reveal All</span>
                </>
              )}
            </button>

            <a
              href={paper.assetUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 hover:text-blue-700"
            >
              <span>Open PDF</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </section>

        {sprintBanner && (
          <div className="flex items-center justify-between gap-3 rounded-lg border border-blue-200 bg-blue-50 px-4 py-2.5 text-xs text-blue-900">
            <div className="flex items-center gap-2 font-medium">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-blue-700" />
              <span>{sprintBanner}</span>
            </div>
            <button
              type="button"
              onClick={onDismissSprintBanner}
              aria-label="Dismiss notification"
              className="rounded p-1 text-blue-700 hover:bg-blue-100"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        )}

        {currentQueueItem && (
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-200 bg-slate-900 px-4 py-2 text-xs text-white">
            <div className="flex min-w-0 items-center gap-2">
              <span className="font-mono text-[11px] font-semibold text-blue-300 tabular-nums">
                Queue {activeQueueIndex + 1}/{activeQueue.length}
              </span>
              <span className="text-slate-500">·</span>
              <span className="truncate font-semibold">
                {currentQueueItem.paperShortTitle} · {currentQueueItem.questionNumber}{' '}
                {currentQueueItem.partLabel}
              </span>
              <span className="hidden font-mono text-[11px] text-slate-300 tabular-nums sm:inline">
                ({currentQueueItem.marks}M · ~{currentQueueItem.targetMinutes}m)
              </span>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                disabled={activeQueueIndex <= 0}
                onClick={() => onJumpToQueueItem(activeQueueIndex - 1)}
                className="inline-flex items-center gap-1 rounded border border-slate-700 bg-slate-800 px-2 py-1 text-[11px] font-semibold text-slate-200 transition hover:bg-slate-700 disabled:opacity-40"
              >
                <ChevronLeft className="h-3 w-3" />
                <span>Prev</span>
              </button>
              <button
                type="button"
                disabled={activeQueueIndex >= activeQueue.length - 1}
                onClick={() => onJumpToQueueItem(activeQueueIndex + 1)}
                className="inline-flex items-center gap-1 rounded border border-slate-700 bg-slate-800 px-2 py-1 text-[11px] font-semibold text-slate-200 transition hover:bg-slate-700 disabled:opacity-40"
              >
                <span>Next</span>
                <ChevronRight className="h-3 w-3" />
              </button>
              <button
                type="button"
                onClick={onClearQueue}
                className="ml-1 rounded px-2 py-1 text-[11px] font-medium text-slate-300 transition hover:bg-slate-800 hover:text-white"
              >
                Exit Queue
              </button>
            </div>
          </div>
        )}
      </div>
    );
  };

  const renderSolutionsColumn = () => (
    <div className="space-y-5">
      {/* Paper Overview Header */}
      <section className="rounded-lg border border-slate-200 bg-white p-5">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <p className="text-xs font-semibold uppercase tracking-wider text-blue-700">
            {paper.subjectName} · {paper.courseCode}
          </p>
          <p className="font-mono text-xs text-slate-500 tabular-nums">
            {paper.examSession} · {paper.semester} · Full Marks {paper.fullMarks} ·{' '}
            {paper.pageCount} pp.
          </p>
        </div>

        <h2 className="mt-1.5 text-lg font-bold tracking-tight text-slate-900 sm:text-xl">
          {paper.title}
        </h2>
        <p className="mt-1 text-sm text-slate-600">{paper.coverageSummary}</p>

        {/* Paper Progress & Time Budget Summary Strip */}
        <div className="mt-3.5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs text-slate-600 tabular-nums">
            <span className="font-semibold text-slate-900">
              {paperSummary.masteredParts}/{paperSummary.totalParts} mastered ({paperSummary.completionPct}%)
            </span>
            <span>·</span>
            <span>
              {paperSummary.remainingMinutes === 0
                ? 'Paper complete'
                : `~${formatMinutesLabel(paperSummary.remainingMinutes)} left`}
            </span>
            {paperSummary.reviewParts > 0 && (
              <>
                <span>·</span>
                <span className="font-semibold text-amber-700">
                  {paperSummary.reviewParts} flagged
                </span>
              </>
            )}
            {paperSummary.loggedSeconds > 0 && (
              <>
                <span>·</span>
                <span>Logged {formatDurationCompact(paperSummary.loggedSeconds)}</span>
              </>
            )}
          </div>

          {/* Study Filter Controls */}
          <div className="inline-flex flex-wrap items-center gap-1 rounded border border-slate-200 bg-slate-50 p-0.5">
            {(
              [
                { id: 'all', label: 'All' },
                { id: 'remaining', label: 'Remaining' },
                { id: 'review', label: 'Flagged' },
                { id: '2mark', label: '2-Markers' },
              ] as Array<{ id: StudyFilterMode; label: string }>
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setStudyFilter(opt.id)}
                className={`rounded px-2 py-0.5 text-[11px] font-semibold transition ${
                  studyFilter === opt.id
                    ? 'bg-white text-blue-700 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full bg-blue-700 transition-transform"
            style={{ width: `${paperSummary.completionPct}%` }}
          />
        </div>

        {paper.duplicateNote && (
          <div className="mt-3 rounded-md border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-700">
            {paper.duplicateNote}
          </div>
        )}

        {/* Section Tabs for Multi-Paper / Multi-Set PDFs */}
        {paper.sections.length > 1 && (
          <div className="mt-4 flex flex-wrap gap-1.5 border-t border-slate-100 pt-3.5">
            {paper.sections.map((section) => {
              const selected = section.id === activeSection?.id;
              return (
                <button
                  key={section.id}
                  type="button"
                  onClick={() => setActiveSectionId(section.id)}
                  className={`rounded border px-3 py-1.5 text-xs font-semibold transition ${
                    selected
                      ? 'border-blue-700 bg-blue-700 text-white'
                      : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {section.label}
                </button>
              );
            })}
          </div>
        )}

        {/* Quick Question Jump Bar */}
        {activeSection && activeSection.questions.length > 0 && (
          <div className="mt-3.5 flex flex-wrap items-center gap-1.5 border-t border-slate-100 pt-3">
            <span className="mr-1 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              Jump:
            </span>
            {activeSection.questions.map((q) => {
              const statuses = q.parts.map(
                (p, idx) =>
                  partProgress[makePartKey(paper.id, activeSection.id, q.id, p.label, idx)]
                    ?.status ?? 'unseen',
              );
              const allDone = statuses.length > 0 && statuses.every((s) => s === 'mastered');
              const hasReview = statuses.some((s) => s === 'review');

              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => scrollToQuestion(q.id)}
                  className={`inline-flex items-center gap-1 rounded border px-2 py-0.5 font-mono text-[11px] font-medium transition ${
                    allDone
                      ? 'border-emerald-200 bg-emerald-50 text-emerald-800 hover:border-emerald-400'
                      : hasReview
                        ? 'border-amber-200 bg-amber-50 text-amber-800 hover:border-amber-400'
                        : 'border-slate-200 bg-white text-slate-700 hover:border-blue-600 hover:text-blue-700'
                  }`}
                >
                  {allDone && <CheckCircle2 className="h-3 w-3 text-emerald-700" />}
                  {!allDone && hasReview && <Flag className="h-2.5 w-2.5 text-amber-700" />}
                  <span>{q.number}</span>
                </button>
              );
            })}
          </div>
        )}
      </section>

      {activeSection && (
        <div className="flex flex-wrap items-center justify-between gap-2 px-1">
          <div>
            <h3 className="text-sm font-bold text-slate-900">{activeSection.label}</h3>
            <p className="text-xs text-slate-500">{activeSection.subtitle}</p>
          </div>
          <span className="font-mono text-[11px] text-slate-400">
            Shortcuts: Space Timer · J/K Next/Prev · R Reveal · M Master · F Flag
          </span>
        </div>
      )}

      {/* Question Cards */}
      {visiblePartsInfo.length === 0 ? (
        <section className="rounded-lg border border-slate-200 bg-white p-8 text-center">
          <p className="text-sm font-semibold text-slate-800">
            No sub-parts match the &ldquo;{studyFilter}&rdquo; filter in this section.
          </p>
          <button
            type="button"
            onClick={() => setStudyFilter('all')}
            className="mt-3 rounded border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-blue-700 hover:bg-blue-50"
          >
            Show All Sub-Parts
          </button>
        </section>
      ) : (
        activeSection?.questions.map((question) => {
          const matchingParts = question.parts
            .map((part, idx) => ({
              part,
              idx,
              partKey: makePartKey(paper.id, activeSection.id, question.id, part.label, idx),
            }))
            .filter(({ partKey }) => visiblePartKeySet.has(partKey));

          if (matchingParts.length === 0) return null;

          return (
            <article
              key={question.id}
              id={question.id}
              className="scroll-mt-20 overflow-hidden rounded-lg border border-slate-200 bg-white"
            >
              <header className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-slate-50/70 px-5 py-3">
                <div className="flex items-baseline gap-2.5">
                  <span className="font-mono text-sm font-bold text-blue-700">
                    {question.number}
                  </span>
                  <h4 className="text-sm font-bold text-slate-900 sm:text-[15px]">
                    {question.title}
                  </h4>
                </div>
                <div className="flex items-center gap-2 font-mono text-xs text-slate-500 tabular-nums">
                  <span>{question.topic}</span>
                  {question.totalMarks !== undefined && (
                    <>
                      <span>·</span>
                      <span>{question.totalMarks}M</span>
                    </>
                  )}
                </div>
              </header>

              <div className="divide-y divide-slate-100">
                {matchingParts.map(({ part, partKey }) => {
                  const open = isPartVisible(partKey);
                  const progress = partProgress[partKey];
                  const status: PartStatus = progress?.status ?? 'unseen';
                  const spentSec = progress?.timeSpentSec ?? 0;
                  const marks = inferPartMarks(question, part);
                  const targetMin = getPartTargetMinutes(marks, paceMode);
                  const isActiveTiming = activePartKey === partKey;
                  const overBudget = spentSec > targetMin * 60;

                  return (
                    <div
                      key={partKey}
                      id={`part-${partKey}`}
                      className={`scroll-mt-24 px-5 py-4 transition ${
                        isActiveTiming ? 'bg-blue-50/45' : ''
                      }`}
                    >
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs tabular-nums">
                            <span className="font-bold text-slate-800">{part.label}</span>
                            <span className="text-slate-300">·</span>
                            <span className="text-[11px] text-slate-500">{marks}M</span>
                            <span className="text-slate-300">·</span>
                            <span className="text-[11px] text-slate-500">
                              ~{targetMin}m budget
                            </span>
                            {spentSec > 0 && (
                              <>
                                <span className="text-slate-300">·</span>
                                <span
                                  className={`text-[11px] font-semibold ${
                                    overBudget ? 'text-amber-700' : 'text-emerald-700'
                                  }`}
                                >
                                  {formatClock(spentSec)} logged ·{' '}
                                  {overBudget ? 'Over Budget' : 'On Pace'}
                                </span>
                              </>
                            )}
                          </div>
                          <div className="mt-1 text-sm font-medium text-slate-900">
                            <MarkdownMath content={part.question} />
                          </div>
                        </div>

                        <div className="flex shrink-0 flex-wrap items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() =>
                              isActiveTiming
                                ? onSelectActivePart(null)
                                : focusPartAndScroll(partKey, true)
                            }
                            className={`inline-flex items-center gap-1 rounded border px-2 py-1 text-xs font-semibold transition ${
                              isActiveTiming
                                ? 'border-blue-700 bg-blue-700 text-white'
                                : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 hover:text-blue-700'
                            }`}
                          >
                            <Clock className="h-3 w-3" />
                            <span>{isActiveTiming ? 'Timing' : 'Focus Q'}</span>
                          </button>

                          <button
                            type="button"
                            onClick={() =>
                              onSetPartStatus(
                                partKey,
                                status === 'mastered' ? 'unseen' : 'mastered',
                              )
                            }
                            className={`inline-flex items-center gap-1 rounded border px-2 py-1 text-xs font-semibold transition ${
                              status === 'mastered'
                                ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
                                : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                            }`}
                          >
                            <CheckCircle2 className="h-3 w-3" />
                            <span>Mastered</span>
                          </button>

                          <button
                            type="button"
                            onClick={() =>
                              onSetPartStatus(partKey, status === 'review' ? 'unseen' : 'review')
                            }
                            className={`inline-flex items-center gap-1 rounded border px-2 py-1 text-xs font-semibold transition ${
                              status === 'review'
                                ? 'border-amber-300 bg-amber-50 text-amber-800'
                                : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                            }`}
                          >
                            <Flag className="h-3 w-3" />
                            <span>Review</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => togglePart(partKey)}
                            className="inline-flex items-center gap-1 rounded border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-semibold text-slate-700 transition hover:bg-slate-100"
                          >
                            {open ? (
                              <ChevronDown className="h-3.5 w-3.5 text-slate-500" />
                            ) : (
                              <ChevronRight className="h-3.5 w-3.5 text-blue-700" />
                            )}
                            <span>{open ? 'Hide' : 'Solution'}</span>
                          </button>
                        </div>
                      </div>

                      {open && (
                        <div className="mt-3 rounded-md border border-slate-200 bg-slate-50/70 px-4 py-3">
                          <MarkdownMath content={part.answerMarkdown} />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </article>
          );
        })
      )}
    </div>
  );

  const renderSolverPanel = () => (
    <div className="space-y-4">
      <section className="rounded-lg border border-slate-200 bg-white p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-blue-700" />
            <h2 className="text-base font-bold text-slate-900">
              AI PDF Deep Solver — {paper.shortTitle}
            </h2>
          </div>
          <span className="font-mono text-xs text-slate-500">{paper.filename}</span>
        </div>
        <p className="mt-1 text-xs text-slate-600">
          Inspects the original uploaded PDF directly (including circuit scans, tables, and multi-page sets) and writes complete step-by-step derivations.
        </p>

        {/* Paper-Specific + Time-Saving Quick Presets */}
        <div className="mt-3.5 flex flex-wrap gap-1.5">
          {paper.solverPresets.map((preset) => (
            <button
              key={preset.id}
              type="button"
              onClick={() => {
                setSolverPrompt(preset.prompt);
                runDeepSolve(preset.prompt);
              }}
              disabled={solverLoading}
              className="rounded border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-blue-600 hover:bg-blue-50 hover:text-blue-800 disabled:opacity-50"
            >
              {preset.label}
            </button>
          ))}
          {TIME_SOLVER_PRESETS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              onClick={() => {
                setSolverPrompt(preset.prompt);
                runDeepSolve(preset.prompt);
              }}
              disabled={solverLoading}
              className="rounded border border-blue-200 bg-blue-50/70 px-2.5 py-1.5 text-xs font-semibold text-blue-800 transition hover:border-blue-600 hover:bg-blue-100 disabled:opacity-50"
            >
              {preset.label}
            </button>
          ))}
        </div>

        {/* Custom Prompt Box */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            runDeepSolve(solverPrompt);
          }}
          className="mt-3.5 space-y-2.5"
        >
          <textarea
            rows={3}
            value={solverPrompt}
            onChange={(e) => setSolverPrompt(e.target.value)}
            placeholder="Ask for any specific set, page, diagram, or question number in this PDF..."
            className="w-full rounded-md border border-slate-200 bg-slate-50 p-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none"
          />
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs text-slate-500">
              Results are cached per paper and prompt for instant repeat review.
            </span>
            <div className="flex items-center gap-2">
              {solverMarkdown && (
                <button
                  type="button"
                  disabled={solverLoading || !solverPrompt.trim()}
                  onClick={() => runDeepSolve(solverPrompt, true)}
                  className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 disabled:opacity-50"
                >
                  <RefreshCw className="h-3.5 w-3.5" />
                  <span>Regenerate</span>
                </button>
              )}
              <button
                type="submit"
                disabled={solverLoading || !solverPrompt.trim()}
                className="inline-flex items-center gap-1.5 rounded-md bg-blue-700 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-blue-800 disabled:opacity-50"
              >
                {solverLoading ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                ) : (
                  <Send className="h-3.5 w-3.5" />
                )}
                <span className="font-mono tabular-nums">
                  {solverLoading ? `Solving PDF... ${solverElapsedSec}s` : 'Solve from PDF'}
                </span>
              </button>
            </div>
          </div>
        </form>

        {solverError && (
          <div className="mt-3 rounded-md border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
            {solverError}
          </div>
        )}
      </section>

      {solverMarkdown && (
        <section className="rounded-lg border border-slate-200 bg-white p-5">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2.5">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-700">
              Generated Solution
            </span>
            {solverMeta && (
              <span className="font-mono text-[11px] text-slate-500">
                {solverMeta.cached ? 'Cached' : 'Fresh'}
                {solverMeta.model ? ` · ${solverMeta.model}` : ''}
              </span>
            )}
          </div>
          <MarkdownMath content={solverMarkdown} />
        </section>
      )}

      {cachedHistory.length > 0 && (
        <section className="rounded-lg border border-slate-200 bg-white p-4">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Saved Solutions for This PDF ({cachedHistory.length})
          </h3>
          <div className="mt-2.5 divide-y divide-slate-100">
            {cachedHistory.map((item) => (
              <button
                key={item.key}
                type="button"
                onClick={() => {
                  setSolverPrompt(item.prompt);
                  setSolverMarkdown(item.markdown);
                  setSolverMeta({ cached: true, updatedAt: item.updatedAt });
                }}
                className="flex w-full items-center justify-between gap-3 py-2 text-left text-xs transition hover:text-blue-700"
              >
                <span className="line-clamp-1 font-medium text-slate-800">{item.prompt}</span>
                <span className="shrink-0 font-mono text-[11px] text-slate-400">Load</span>
              </button>
            ))}
          </div>
        </section>
      )}
    </div>
  );

  const renderPdfFrame = () => (
    <div className="flex h-[78vh] flex-col overflow-hidden rounded-lg border border-slate-200 bg-white lg:sticky lg:top-[4.5rem]">
      <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-3.5 py-2">
        <div className="flex min-w-0 items-center gap-2">
          <BookOpen className="h-3.5 w-3.5 shrink-0 text-slate-500" />
          <span className="truncate font-mono text-xs font-medium text-slate-700">
            {paper.filename}
          </span>
        </div>
        <a
          href={paper.assetUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-blue-700 hover:underline"
        >
          <span>New Tab</span>
          <ExternalLink className="h-3 w-3" />
        </a>
      </div>
      <iframe
        key={paper.assetUrl}
        src={paper.assetUrl}
        title={paper.title}
        className="h-full w-full flex-1 bg-slate-100"
      />
    </div>
  );

  if (viewMode === 'split') {
    return (
      <div>
        {renderTimeControlBar()}
        <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
          <div className="min-w-0">{renderSolutionsColumn()}</div>
          <div className="min-w-0">{renderPdfFrame()}</div>
        </div>
      </div>
    );
  }

  if (viewMode === 'solver') {
    return (
      <div>
        {renderTimeControlBar()}
        <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
          <div className="min-w-0">{renderSolverPanel()}</div>
          <div className="min-w-0">{renderPdfFrame()}</div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl">
      {renderTimeControlBar()}
      {renderSolutionsColumn()}
    </div>
  );
}
