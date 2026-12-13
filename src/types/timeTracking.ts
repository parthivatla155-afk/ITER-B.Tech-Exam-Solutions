import { SubjectKey } from './exam';

export type PartStatus = 'unseen' | 'mastered' | 'review';

export type PaceMode = 'exam' | 'rapid';

export type StudyFilterMode = 'all' | 'remaining' | 'review' | '2mark';

export type SidebarSortMode = 'default' | 'least-done' | 'shortest' | 'flagged';

export interface PartProgress {
  status: PartStatus;
  timeSpentSec: number;
  updatedAt: string;
}

export interface TimeQueueItem {
  partKey: string;
  paperId: string;
  paperShortTitle: string;
  courseCode: string;
  subject: SubjectKey;
  sectionId: string;
  sectionLabel: string;
  questionId: string;
  questionNumber: string;
  questionTitle: string;
  partLabel: string;
  marks: number;
  targetMinutes: number;
}

export interface StudySessionRecord {
  id: string;
  paperId: string;
  paperShortTitle: string;
  durationSec: number;
  completedParts: number;
  endedAt: string;
}

export interface DailyTimeStats {
  date: string;
  focusedSeconds: number;
  masteredCount: number;
  sessionsCompleted: number;
}

export interface TimerPreset {
  id: string;
  label: string;
  minutes: number;
  description: string;
}

export interface PaperTimeSummary {
  totalParts: number;
  masteredParts: number;
  reviewParts: number;
  unseenParts: number;
  totalMarks: number;
  masteredMarks: number;
  totalTargetMinutes: number;
  remainingMinutes: number;
  loggedSeconds: number;
  completionPct: number;
}
