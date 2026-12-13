import { useCallback, useEffect, useRef, useState } from 'react';
import {
  DailyTimeStats,
  PaceMode,
  PartProgress,
  PartStatus,
  StudySessionRecord,
  TimeQueueItem,
} from '../types/timeTracking';
import { getTodayIsoDate } from '../utils/timeUtils';

const STORAGE_KEY = 'iter-sem3-time-utilizing-v1';

interface StoredStudyState {
  partProgress: Record<string, PartProgress>;
  paceMode: PaceMode;
  dailyStats: DailyTimeStats;
  sessionHistory: StudySessionRecord[];
  soundEnabled: boolean;
  timerMinutes: number;
}

function getDefaultStoredState(): StoredStudyState {
  return {
    partProgress: {},
    paceMode: 'exam',
    dailyStats: {
      date: getTodayIsoDate(),
      focusedSeconds: 0,
      masteredCount: 0,
      sessionsCompleted: 0,
    },
    sessionHistory: [],
    soundEnabled: true,
    timerMinutes: 25,
  };
}

function loadStoredState(): StoredStudyState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return getDefaultStoredState();
    const parsed = JSON.parse(raw) as Partial<StoredStudyState>;
    const today = getTodayIsoDate();
    const savedDaily = parsed.dailyStats;
    const dailyStats: DailyTimeStats =
      savedDaily && savedDaily.date === today
        ? {
            date: today,
            focusedSeconds: Number(savedDaily.focusedSeconds) || 0,
            masteredCount: Number(savedDaily.masteredCount) || 0,
            sessionsCompleted: Number(savedDaily.sessionsCompleted) || 0,
          }
        : {
            date: today,
            focusedSeconds: 0,
            masteredCount: 0,
            sessionsCompleted: 0,
          };

    return {
      partProgress: parsed.partProgress && typeof parsed.partProgress === 'object' ? parsed.partProgress : {},
      paceMode: parsed.paceMode === 'rapid' ? 'rapid' : 'exam',
      dailyStats,
      sessionHistory: Array.isArray(parsed.sessionHistory) ? parsed.sessionHistory.slice(0, 20) : [],
      soundEnabled: typeof parsed.soundEnabled === 'boolean' ? parsed.soundEnabled : true,
      timerMinutes:
        typeof parsed.timerMinutes === 'number' && parsed.timerMinutes >= 1 && parsed.timerMinutes <= 300
          ? parsed.timerMinutes
          : 25,
    };
  } catch {
    return getDefaultStoredState();
  }
}

function playGentleChime() {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    const notes = [523.25, 659.25, 783.99];
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + i * 0.14);
      gain.gain.setValueAtTime(0.001, now + i * 0.14);
      gain.gain.exponentialRampToValueAtTime(0.09, now + i * 0.14 + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.14 + 0.45);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + i * 0.14);
      osc.stop(now + i * 0.14 + 0.46);
    });
  } catch {
    // Ignore audio context restrictions
  }
}

export function useStudyProgress(activePaperId: string, activePaperShortTitle: string) {
  const initialRef = useRef<StoredStudyState | null>(null);
  if (initialRef.current === null) {
    initialRef.current = loadStoredState();
  }
  const initial = initialRef.current;

  const [partProgress, setPartProgress] = useState<Record<string, PartProgress>>(
    initial.partProgress,
  );
  const [paceMode, setPaceMode] = useState<PaceMode>(initial.paceMode);
  const [dailyStats, setDailyStats] = useState<DailyTimeStats>(initial.dailyStats);
  const [sessionHistory, setSessionHistory] = useState<StudySessionRecord[]>(
    initial.sessionHistory,
  );
  const [soundEnabled, setSoundEnabled] = useState<boolean>(initial.soundEnabled);

  // Active Countdown Sprint Timer
  const [timerMinutes, setTimerMinutes] = useState<number>(initial.timerMinutes);
  const [timerRemainingSec, setTimerRemainingSec] = useState<number>(initial.timerMinutes * 60);
  const [timerRunning, setTimerRunning] = useState<boolean>(false);
  const [activePartKey, setActivePartKey] = useState<string | null>(null);
  const [sprintBanner, setSprintBanner] = useState<string | null>(null);

  // Time Planner Queue
  const [activeQueue, setActiveQueue] = useState<TimeQueueItem[]>([]);
  const [activeQueueIndex, setActiveQueueIndex] = useState<number>(0);

  const activePartKeyRef = useRef(activePartKey);
  activePartKeyRef.current = activePartKey;

  const soundEnabledRef = useRef(soundEnabled);
  soundEnabledRef.current = soundEnabled;

  const timerMinutesRef = useRef(timerMinutes);
  timerMinutesRef.current = timerMinutes;

  const paperMetaRef = useRef({ id: activePaperId, shortTitle: activePaperShortTitle });
  paperMetaRef.current = { id: activePaperId, shortTitle: activePaperShortTitle };

  const completedInRunRef = useRef(0);

  // Save to localStorage whenever core persisted state changes
  useEffect(() => {
    try {
      const payload: StoredStudyState = {
        partProgress,
        paceMode,
        dailyStats,
        sessionHistory,
        soundEnabled,
        timerMinutes,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore quota errors
    }
  }, [partProgress, paceMode, dailyStats, sessionHistory, soundEnabled, timerMinutes]);

  // 1-second active focus ticker
  useEffect(() => {
    if (!timerRunning) return;

    const interval = window.setInterval(() => {
      const today = getTodayIsoDate();

      setDailyStats((prev) => {
        if (prev.date !== today) {
          return {
            date: today,
            focusedSeconds: 1,
            masteredCount: 0,
            sessionsCompleted: 0,
          };
        }
        return {
          ...prev,
          focusedSeconds: prev.focusedSeconds + 1,
        };
      });

      const currentKey = activePartKeyRef.current;
      if (currentKey) {
        setPartProgress((prev) => {
          const existing = prev[currentKey];
          return {
            ...prev,
            [currentKey]: {
              status: existing?.status ?? 'unseen',
              timeSpentSec: (existing?.timeSpentSec ?? 0) + 1,
              updatedAt: new Date().toISOString(),
            },
          };
        });
      }

      setTimerRemainingSec((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          if (soundEnabledRef.current) {
            playGentleChime();
          }
          const mins = timerMinutesRef.current;
          const record: StudySessionRecord = {
            id: `${Date.now()}`,
            paperId: paperMetaRef.current.id,
            paperShortTitle: paperMetaRef.current.shortTitle,
            durationSec: mins * 60,
            completedParts: completedInRunRef.current,
            endedAt: new Date().toISOString(),
          };
          completedInRunRef.current = 0;
          setSessionHistory((hist) => [record, ...hist].slice(0, 20));
          setDailyStats((stats) => ({
            ...stats,
            date: today,
            sessionsCompleted: (stats.date === today ? stats.sessionsCompleted : 0) + 1,
          }));
          setSprintBanner(
            `${mins}-minute focus block completed on ${paperMetaRef.current.shortTitle}. Review flagged items or start the next block.`,
          );
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => window.clearInterval(interval);
  }, [timerRunning]);

  const setPartStatus = useCallback((partKey: string, nextStatus: PartStatus) => {
    const today = getTodayIsoDate();
    setPartProgress((prev) => {
      const existing = prev[partKey];
      const prevStatus = existing?.status ?? 'unseen';
      if (prevStatus !== 'mastered' && nextStatus === 'mastered') {
        completedInRunRef.current += 1;
        setDailyStats((d) => ({
          ...d,
          date: today,
          masteredCount: (d.date === today ? d.masteredCount : 0) + 1,
        }));
      } else if (prevStatus === 'mastered' && nextStatus !== 'mastered') {
        setDailyStats((d) => ({
          ...d,
          date: today,
          masteredCount: Math.max(0, (d.date === today ? d.masteredCount : 0) - 1),
        }));
      }
      return {
        ...prev,
        [partKey]: {
          status: nextStatus,
          timeSpentSec: existing?.timeSpentSec ?? 0,
          updatedAt: new Date().toISOString(),
        },
      };
    });
  }, []);

  const selectTimerPreset = useCallback((minutes: number, autoStart = false) => {
    const clamped = Math.max(1, Math.min(300, Math.round(minutes)));
    setTimerMinutes(clamped);
    setTimerRemainingSec(clamped * 60);
    setSprintBanner(null);
    completedInRunRef.current = 0;
    setTimerRunning(autoStart);
  }, []);

  const toggleTimerRunning = useCallback(() => {
    setSprintBanner(null);
    setTimerRemainingSec((prev) => {
      if (prev <= 0) {
        return timerMinutesRef.current * 60;
      }
      return prev;
    });
    setTimerRunning((prev) => !prev);
  }, []);

  const resetTimer = useCallback(() => {
    setTimerRunning(false);
    setSprintBanner(null);
    completedInRunRef.current = 0;
    setTimerRemainingSec(timerMinutesRef.current * 60);
  }, []);

  const launchTimedQueue = useCallback((items: TimeQueueItem[], minutes: number) => {
    setActiveQueue(items);
    setActiveQueueIndex(0);
    if (items.length > 0) {
      setActivePartKey(items[0].partKey);
    }
    const clamped = Math.max(1, Math.min(300, Math.round(minutes)));
    setTimerMinutes(clamped);
    setTimerRemainingSec(clamped * 60);
    setSprintBanner(null);
    completedInRunRef.current = 0;
    setTimerRunning(true);
  }, []);

  const clearQueue = useCallback(() => {
    setActiveQueue([]);
    setActiveQueueIndex(0);
  }, []);

  const resetAllProgress = useCallback(() => {
    const fresh = getDefaultStoredState();
    setPartProgress({});
    setDailyStats(fresh.dailyStats);
    setSessionHistory([]);
    setActiveQueue([]);
    setActiveQueueIndex(0);
    setActivePartKey(null);
    setTimerRunning(false);
    setTimerRemainingSec(timerMinutesRef.current * 60);
    setSprintBanner(null);
  }, []);

  return {
    partProgress,
    paceMode,
    setPaceMode,
    dailyStats,
    sessionHistory,
    soundEnabled,
    setSoundEnabled,
    timerMinutes,
    timerRemainingSec,
    timerRunning,
    activePartKey,
    setActivePartKey,
    sprintBanner,
    dismissSprintBanner: () => setSprintBanner(null),
    activeQueue,
    activeQueueIndex,
    setActiveQueueIndex,
    setPartStatus,
    selectTimerPreset,
    toggleTimerRunning,
    resetTimer,
    launchTimedQueue,
    clearQueue,
    resetAllProgress,
  };
}
