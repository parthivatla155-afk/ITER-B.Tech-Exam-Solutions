import { ExamPaperMeta, SubjectKey } from '../types/exam';
import { DLD_PAPERS } from './dldSolutions';
import { CSW_PAPERS } from './cswSolutions';
import { AD_PAPERS } from './adSolutions';
import { PS_PAPERS } from './psSolutions';
import { IES_IM_PAPERS } from './iesImSolutions';

export const SUBJECT_LABELS: Record<'ALL' | SubjectKey, string> = {
  ALL: 'All 14 PDFs',
  DLD: 'DLD (6)',
  AD: 'AD-1 (3)',
  PS: 'P&S (2)',
  CSW: 'CSW Python (1)',
  IES: 'IES (1)',
  IM: 'Microecon (1)',
};

export const EXAM_PAPERS: ExamPaperMeta[] = [
  ...DLD_PAPERS,
  ...CSW_PAPERS,
  ...AD_PAPERS,
  ...PS_PAPERS,
  ...IES_IM_PAPERS,
];
