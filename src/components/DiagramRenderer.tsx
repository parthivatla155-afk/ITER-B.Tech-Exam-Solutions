import React from 'react';
import {
  Dld23Q5bParallelAdder,
  Dld23Q6bNandDecoder,
  Dld23Q6cDecoder5to32,
  Dld23Q9cSyncDownD,
  Dld25Q10bAsyncUp2Bit,
  Dld25Q6aMux8from4,
  Dld25Q8cSrWaveform,
  Dld26Q4bNor,
  Dld26Q4cFullSubtractor,
  Dld26Q6aMux4to1,
  Dld26Q6bDecoder,
  Dld26Q7cLfsr,
  Dld26Q8aSyncUp2Bit,
  Dld26Q8bAsyncDown3Bit,
  Dld26Q8cPiso,
  Dld3BitDownStateDiagram,
  Dld3BitSyncUpT,
  DldGatedJkNand,
  DldGatedSrLatch,
} from './diagrams/DldDiagrams';
import {
  Ad24Q2aRecursionTree,
  Ad25Q6aHuffmanTree,
  Ad25sQ3bBfsTree,
  IesQ10cEiaFlow,
  IesQ2cEcosystem,
  IesQ3aCarbonCycle,
  IesQ3bEnergyFlow,
  IesQ5aEutrophication,
  IesQ5cStpFlow,
  IesQ6bEsp,
  ImQ1aPpf,
  ImQ1cPpfPivot,
  ImQ2bCrossingIc,
  ImQ7aMarketEq,
  ImQ8cLabourSurplus,
  Ps19Q1aBallTree,
} from './diagrams/SubjectDiagrams';

const DIAGRAM_REGISTRY: Record<string, () => React.ReactElement> = {
  // DLD — Jan 2026
  'dld26-q4:4(b)': Dld26Q4bNor,
  'dld26-q4:4(c)': Dld26Q4cFullSubtractor,
  'dld26-q6:6(a)': Dld26Q6aMux4to1,
  'dld26-q6:6(b)': Dld26Q6bDecoder,
  'dld26-q7:7(b)': DldGatedJkNand,
  'dld26-q7:7(c)': Dld26Q7cLfsr,
  'dld26-q8:8(a)': Dld26Q8aSyncUp2Bit,
  'dld26-q8:8(b)': Dld26Q8bAsyncDown3Bit,
  'dld26-q8:8(c)': Dld26Q8cPiso,

  // DLD — Jan 2025
  'dld25-q6:6(a)': Dld25Q6aMux8from4,
  'dld25-q8:8(a)': DldGatedSrLatch,
  'dld25-q8:8(c)': Dld25Q8cSrWaveform,
  'dld25-q10:10(b)': Dld25Q10bAsyncUp2Bit,

  // DLD — Jan 2023
  'dld23-q5:5(b)': Dld23Q5bParallelAdder,
  'dld23-q6:6(b)': Dld23Q6bNandDecoder,
  'dld23-q6:6(c)': Dld23Q6cDecoder5to32,
  'dld23-q9:9(a)': Dld3BitDownStateDiagram,
  'dld23-q9:9(c)': Dld23Q9cSyncDownD,

  // DLD — PYQ Compilation aliases
  'pyq24-q10:10(a)': Dld3BitDownStateDiagram,
  'pyq19a-q7:7(a)': Dld23Q6bNandDecoder,
  'pyq19a-q9:9(a)': DldGatedJkNand,
  'pyq19a-q10:10(c)': Dld3BitSyncUpT,
  'pyq18n-q7:7(c)': DldGatedSrLatch,
  'pyq19a-q7:7(b)': Dld23Q6cDecoder5to32,

  // AD-1
  'ad25-q6:6(a)': Ad25Q6aHuffmanTree,
  'ad24-q2:2(a)': Ad24Q2aRecursionTree,
  'ad25s-q3:3(b)': Ad25sQ3bBfsTree,

  // Probability & Statistics
  'ps19-q1:1(a)': Ps19Q1aBallTree,

  // IES
  'ies-q2:2(c)': IesQ2cEcosystem,
  'ies-q3:3(a)': IesQ3aCarbonCycle,
  'ies-q3:3(b)': IesQ3bEnergyFlow,
  'ies-q5:5(a)': IesQ5aEutrophication,
  'ies-q5:5(c)': IesQ5cStpFlow,
  'ies-q6:6(b)': IesQ6bEsp,
  'ies-q10:10(c)': IesQ10cEiaFlow,

  // Microeconomics
  'im-q1:1(a)': ImQ1aPpf,
  'im-q1:1(c)': ImQ1cPpfPivot,
  'im-q2:2(b)': ImQ2bCrossingIc,
  'im-q7:7(a)': ImQ7aMarketEq,
  'im-q8:8(c)': ImQ8cLabourSurplus,
};

export function SolutionDiagram({
  questionId,
  partLabel,
}: {
  questionId: string;
  partLabel: string;
}) {
  const Component = DIAGRAM_REGISTRY[`${questionId}:${partLabel}`];
  if (!Component) return null;
  return <Component />;
}

export const DIAGRAM_KEYS = Object.keys(DIAGRAM_REGISTRY);
