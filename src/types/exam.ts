export type SubjectKey = 'DLD' | 'CSW' | 'AD' | 'PS' | 'IES' | 'IM';

export interface SolutionSubPart {
  label: string;
  question: string;
  marks?: number;
  answerMarkdown: string;
}

export interface QuestionSolution {
  id: string;
  number: string;
  title: string;
  topic: string;
  totalMarks?: number;
  statement?: string;
  parts: SolutionSubPart[];
}

export interface ExamSection {
  id: string;
  label: string;
  subtitle: string;
  questions: QuestionSolution[];
}

export interface SolverPreset {
  id: string;
  label: string;
  prompt: string;
}

export interface ExamPaperMeta {
  id: string;
  filename: string;
  assetUrl: string;
  title: string;
  shortTitle: string;
  subject: SubjectKey;
  subjectName: string;
  courseCode: string;
  examSession: string;
  semester: string;
  pageCount: number;
  fullMarks: number | string;
  coverageSummary: string;
  duplicateNote?: string;
  sections: ExamSection[];
  solverPresets: SolverPreset[];
}
