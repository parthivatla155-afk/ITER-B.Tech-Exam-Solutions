import { ExamPaperMeta, QuestionSolution, SolutionSubPart, SubjectKey } from '../types/exam';
import {
  PaceMode,
  PaperTimeSummary,
  PartProgress,
  TimeQueueItem,
  TimerPreset,
} from '../types/timeTracking';

export const TIMER_PRESETS: TimerPreset[] = [
  { id: '15m', label: '15m Rapid', minutes: 15, description: 'Quick 2-mark drill' },
  { id: '25m', label: '25m Sprint', minutes: 25, description: 'Pomodoro focus block' },
  { id: '45m', label: '45m Deep', minutes: 45, description: 'Multi-question block' },
  { id: '90m', label: '90m Mid-Sem', minutes: 90, description: 'Mid-semester simulation' },
  { id: '180m', label: '180m Exam', minutes: 180, description: 'Full 60-mark paper' },
];

export function makePartKey(
  paperId: string,
  sectionId: string,
  questionId: string,
  partLabel: string,
  index: number,
): string {
  return `${paperId}::${sectionId}::${questionId}::${partLabel}::${index}`;
}

export function inferPartMarks(question: QuestionSolution, part: SolutionSubPart): number {
  if (typeof part.marks === 'number' && part.marks > 0) {
    return part.marks;
  }
  if (typeof question.totalMarks === 'number' && question.parts.length > 0) {
    return Math.max(1, Math.round(question.totalMarks / question.parts.length));
  }
  return 2;
}

export function getPartTargetMinutes(marks: number, paceMode: PaceMode): number {
  if (paceMode === 'rapid') {
    return Math.max(1, Math.round(marks * 1));
  }
  // Standard ITER 60M / 180m exam pace = 3 minutes per mark (2M = 6 min)
  return Math.max(2, Math.round(marks * 3));
}

export function formatClock(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const hours = Math.floor(safe / 3600);
  const mins = Math.floor((safe % 3600) / 60);
  const secs = safe % 60;
  if (hours > 0) {
    return `${hours}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function formatMinutesLabel(totalMinutes: number): string {
  const safe = Math.max(0, Math.round(totalMinutes));
  if (safe < 60) {
    return `${safe}m`;
  }
  const h = Math.floor(safe / 60);
  const m = safe % 60;
  return m === 0 ? `${h}h` : `${h}h ${m}m`;
}

export function formatDurationCompact(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  if (safe < 60) return `${safe}s`;
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  if (mins < 60) {
    return secs === 0 ? `${mins}m` : `${mins}m ${secs}s`;
  }
  const hours = Math.floor(mins / 60);
  const remMins = mins % 60;
  return remMins === 0 ? `${hours}h` : `${hours}h ${remMins}m`;
}

export function getTodayIsoDate(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function computePaperTimeSummary(
  paper: ExamPaperMeta,
  progressMap: Record<string, PartProgress>,
  paceMode: PaceMode,
): PaperTimeSummary {
  let totalParts = 0;
  let masteredParts = 0;
  let reviewParts = 0;
  let unseenParts = 0;
  let totalMarks = 0;
  let masteredMarks = 0;
  let totalTargetMinutes = 0;
  let remainingMinutes = 0;
  let loggedSeconds = 0;

  for (const section of paper.sections) {
    for (const question of section.questions) {
      question.parts.forEach((part, idx) => {
        const key = makePartKey(paper.id, section.id, question.id, part.label, idx);
        const progress = progressMap[key];
        const status = progress?.status ?? 'unseen';
        const marks = inferPartMarks(question, part);
        const targetMin = getPartTargetMinutes(marks, paceMode);

        totalParts += 1;
        totalMarks += marks;
        totalTargetMinutes += targetMin;
        loggedSeconds += progress?.timeSpentSec ?? 0;

        if (status === 'mastered') {
          masteredParts += 1;
          masteredMarks += marks;
        } else if (status === 'review') {
          reviewParts += 1;
          remainingMinutes += targetMin;
        } else {
          unseenParts += 1;
          remainingMinutes += targetMin;
        }
      });
    }
  }

  const completionPct = totalParts > 0 ? Math.round((masteredParts / totalParts) * 100) : 0;

  return {
    totalParts,
    masteredParts,
    reviewParts,
    unseenParts,
    totalMarks,
    masteredMarks,
    totalTargetMinutes,
    remainingMinutes,
    loggedSeconds,
    completionPct,
  };
}

export type QueueStrategy = 'review-first' | '2mark-high-yield' | 'unseen-first' | 'quickest-wins';

export function buildTimeBoxedQueue(
  papers: ExamPaperMeta[],
  progressMap: Record<string, PartProgress>,
  availableMinutes: number,
  subjectFilter: 'ALL' | SubjectKey,
  strategy: QueueStrategy,
  paceMode: PaceMode,
): TimeQueueItem[] {
  interface Candidate extends TimeQueueItem {
    status: 'unseen' | 'mastered' | 'review';
    orderIndex: number;
  }

  const candidates: Candidate[] = [];
  let orderIndex = 0;

  for (const paper of papers) {
    if (subjectFilter !== 'ALL' && paper.subject !== subjectFilter) continue;
    for (const section of paper.sections) {
      for (const question of section.questions) {
        question.parts.forEach((part, idx) => {
          const key = makePartKey(paper.id, section.id, question.id, part.label, idx);
          const status = progressMap[key]?.status ?? 'unseen';
          if (status === 'mastered') return;
          const marks = inferPartMarks(question, part);
          const targetMinutes = getPartTargetMinutes(marks, paceMode);
          candidates.push({
            partKey: key,
            paperId: paper.id,
            paperShortTitle: paper.shortTitle,
            courseCode: paper.courseCode,
            subject: paper.subject,
            sectionId: section.id,
            sectionLabel: section.label,
            questionId: question.id,
            questionNumber: question.number,
            questionTitle: question.title,
            partLabel: part.label,
            marks,
            targetMinutes,
            status,
            orderIndex: orderIndex++,
          });
        });
      }
    }
  }

  candidates.sort((a, b) => {
    if (strategy === 'review-first') {
      if (a.status !== b.status) return a.status === 'review' ? -1 : 1;
      return a.orderIndex - b.orderIndex;
    }
    if (strategy === '2mark-high-yield') {
      const aIs2 = a.marks <= 2 ? 0 : 1;
      const bIs2 = b.marks <= 2 ? 0 : 1;
      if (aIs2 !== bIs2) return aIs2 - bIs2;
      if (a.status !== b.status) return a.status === 'review' ? -1 : 1;
      return a.orderIndex - b.orderIndex;
    }
    if (strategy === 'quickest-wins') {
      if (a.targetMinutes !== b.targetMinutes) return a.targetMinutes - b.targetMinutes;
      return a.orderIndex - b.orderIndex;
    }
    // unseen-first
    if (a.status !== b.status) return a.status === 'unseen' ? -1 : 1;
    return a.orderIndex - b.orderIndex;
  });

  const queue: TimeQueueItem[] = [];
  let accumulated = 0;

  for (const item of candidates) {
    if (accumulated + item.targetMinutes <= availableMinutes || queue.length === 0) {
      const { status: _s, orderIndex: _o, ...clean } = item;
      queue.push(clean);
      accumulated += item.targetMinutes;
      if (accumulated >= availableMinutes) break;
    }
  }

  return queue;
}
