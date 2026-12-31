import { useEffect, useState } from 'react';
import {
  BookOpen,
  ChevronDown,
  ChevronRight,
  ExternalLink,
  Eye,
  EyeOff,
  Loader2,
  RefreshCw,
  Send,
  Sparkles,
  Tag,
} from 'lucide-react';
import { ExamPaperMeta } from '../types/exam';
import { MarkdownMath } from './MarkdownMath';
import { SolutionDiagram } from './DiagramRenderer';
import { WorkspaceViewMode } from './HeaderBar';

interface CachedSolutionItem {
  key: string;
  prompt: string;
  markdown: string;
  updatedAt: string;
}

interface SolutionWorkspaceProps {
  paper: ExamPaperMeta;
  viewMode: WorkspaceViewMode;
  showAllAnswers: boolean;
  onToggleShowAllAnswers: () => void;
}

const TIME_SOLVER_PRESETS = [
  {
    id: '2min-cheat-sheet',
    label: '2-Min Formula Sheet',
    prompt:
      'Create an ultra-concise 2-minute last-minute revision sheet from this PDF: list all core formulas, identities, theorems, and 2-mark definitions in scannable bullet points.',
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
}: SolutionWorkspaceProps) {
  const [activeSectionId, setActiveSectionId] = useState<string>(paper.sections[0]?.id ?? '');
  const [partOverrides, setPartOverrides] = useState<Record<string, boolean>>({});

  // PDF Solver state
  const [solverPrompt, setSolverPrompt] = useState<string>('');
  const [solverMarkdown, setSolverMarkdown] = useState<string>('');
  const [solverMeta, setSolverMeta] = useState<{
    cached: boolean;
    model?: string;
    updatedAt?: string;
  } | null>(null);
  const [solverLoading, setSolverLoading] = useState(false);
  const [solverError, setSolverError] = useState<string | null>(null);
  const [cachedHistory, setCachedHistory] = useState<CachedSolutionItem[]>([]);

  useEffect(() => {
    setActiveSectionId(paper.sections[0]?.id ?? '');
    setPartOverrides({});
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

  useEffect(() => {
    setPartOverrides({});
  }, [showAllAnswers]);

  const activeSection =
    paper.sections.find((sec) => sec.id === activeSectionId) ?? paper.sections[0];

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

  const renderToolbar = () => (
    <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-slate-200 bg-white px-4 py-2.5">
      <div className="text-xs font-semibold text-slate-700">
        {paper.shortTitle} · {paper.examSession}
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={onToggleShowAllAnswers}
          className={`inline-flex items-center gap-1.5 rounded border px-3 py-1.5 text-xs font-semibold transition ${
            !showAllAnswers
              ? 'border-blue-700 bg-blue-50 text-blue-800'
              : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
          }`}
        >
          {showAllAnswers ? (
            <>
              <EyeOff className="h-3.5 w-3.5" />
              <span>Exam Drill (Hide Answers)</span>
            </>
          ) : (
            <>
              <Eye className="h-3.5 w-3.5" />
              <span>Reveal All Solutions</span>
            </>
          )}
        </button>

        <a
          href={paper.assetUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 rounded border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 hover:text-blue-700"
        >
          <span>Open PDF</span>
          <ExternalLink className="h-3 w-3" />
        </a>
      </div>
    </div>
  );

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
            {activeSection.questions.map((q) => (
              <button
                key={q.id}
                type="button"
                onClick={() => scrollToQuestion(q.id)}
                className="rounded border border-slate-200 bg-white px-2 py-0.5 font-mono text-[11px] font-medium text-slate-700 transition hover:border-blue-600 hover:text-blue-700"
              >
                {q.number}
              </button>
            ))}
          </div>
        )}
      </section>

      {activeSection && (
        <div className="flex items-center justify-between px-1">
          <div>
            <h3 className="text-sm font-bold text-slate-900">{activeSection.label}</h3>
            <p className="text-xs text-slate-500">{activeSection.subtitle}</p>
          </div>
          <span className="font-mono text-xs text-slate-500 tabular-nums">
            {activeSection.questions.length} block
            {activeSection.questions.length === 1 ? '' : 's'}
          </span>
        </div>
      )}

      {/* Question Cards */}
      {activeSection?.questions.map((question) => (
        <article
          key={question.id}
          id={question.id}
          className="scroll-mt-20 overflow-hidden rounded-lg border border-slate-200 bg-white"
        >
          <header className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50/70 px-5 py-3">
            <div className="flex flex-wrap items-baseline gap-2.5">
              <span className="font-mono text-sm font-bold text-blue-700">
                {question.number}
              </span>
              <h4 className="text-sm font-bold text-slate-900 sm:text-[15px]">
                <MarkdownMath content={question.title} inline />
              </h4>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-md border border-blue-200 bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-800 shadow-2xs">
                <Tag className="h-3 w-3 text-blue-600" />
                <span>{question.topic}</span>
              </span>
              {question.totalMarks !== undefined && (
                <span className="font-mono text-xs font-semibold text-slate-700 tabular-nums">
                  {question.totalMarks}M
                </span>
              )}
            </div>
          </header>

          <div className="divide-y divide-slate-100">
            {question.parts.map((part, idx) => {
              const partKey = `${question.id}::${part.label}::${idx}`;
              const open = isPartVisible(partKey);
              return (
                <div key={partKey} className="px-5 py-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-bold text-slate-800">
                          {part.label}
                        </span>
                        {part.marks !== undefined && (
                          <span className="font-mono text-[11px] text-slate-400 tabular-nums">
                            [{part.marks} Marks]
                          </span>
                        )}
                      </div>
                      <div className="mt-1 text-sm font-medium text-slate-900">
                        <MarkdownMath content={part.question} />
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => togglePart(partKey)}
                      className="inline-flex shrink-0 items-center gap-1 rounded border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-semibold text-slate-700 transition hover:bg-slate-100"
                    >
                      {open ? (
                        <ChevronDown className="h-3.5 w-3.5 text-slate-500" />
                      ) : (
                        <ChevronRight className="h-3.5 w-3.5 text-blue-700" />
                      )}
                      <span>{open ? 'Hide' : 'Solution'}</span>
                    </button>
                  </div>

                  {open && (
                    <div className="mt-3 rounded-md border border-slate-200 bg-slate-50/70 px-4 py-3">
                      <MarkdownMath content={part.answerMarkdown} />
                      <SolutionDiagram questionId={question.id} partLabel={part.label} />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </article>
      ))}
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

        {/* Quick Presets */}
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
                <span>{solverLoading ? 'Solving PDF...' : 'Solve from PDF'}</span>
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
                <span className="line-clamp-1 font-medium text-slate-800">
                  {item.prompt}
                </span>
                <span className="shrink-0 font-mono text-[11px] text-slate-400">
                  Load
                </span>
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
        {renderToolbar()}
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
        {renderToolbar()}
        <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
          <div className="min-w-0">{renderSolverPanel()}</div>
          <div className="min-w-0">{renderPdfFrame()}</div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl">
      {renderToolbar()}
      {renderSolutionsColumn()}
    </div>
  );
}
