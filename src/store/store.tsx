import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  ReactNode,
} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Session } from '@/data/sessions';
import { SessionHistory, Stats, emptyStats } from '@/store/types';

const HISTORY_KEY = 'tranquiligence-history';
const STATS_KEY = 'tranquiligence-stats';

const DAY_MS = 1000 * 60 * 60 * 24;

function toDateKey(d: Date): string {
  return d.toISOString().split('T')[0];
}

/**
 * Streak math, ported from design-reference/src/app/App.tsx. The current-streak
 * walk is faithful to the original; the longest-streak pass is corrected to
 * compare ascending dates (the reference subtracted in the wrong order).
 */
export function computeStreaks(history: SessionHistory[]): {
  currentStreak: number;
  longestStreak: number;
} {
  if (history.length === 0) return { currentStreak: 0, longestStreak: 0 };

  const uniqueDatesDesc = [...new Set(history.map((h) => h.date))]
    .sort()
    .reverse();

  // Current streak: count consecutive days back from today. A missing *today*
  // (i === 0) does not break the streak; any earlier gap does.
  let currentStreak = 0;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  for (let i = 0; i < 365; i++) {
    const checkDate = new Date(today);
    checkDate.setDate(today.getDate() - i);
    if (uniqueDatesDesc.includes(toDateKey(checkDate))) {
      currentStreak++;
    } else if (i > 0) {
      break;
    }
  }

  // Longest streak: scan ascending, counting consecutive-day runs.
  const uniqueDatesAsc = [...uniqueDatesDesc].reverse();
  let longestStreak = 0;
  let run = 0;
  let prev: Date | null = null;
  for (const ds of uniqueDatesAsc) {
    const date = new Date(ds);
    if (!prev) {
      run = 1;
    } else {
      const dayDiff = Math.round((date.getTime() - prev.getTime()) / DAY_MS);
      if (dayDiff === 1) {
        run++;
      } else {
        longestStreak = Math.max(longestStreak, run);
        run = 1;
      }
    }
    prev = date;
  }
  longestStreak = Math.max(longestStreak, run);

  return { currentStreak, longestStreak };
}

export interface StoreValue {
  stats: Stats;
  history: SessionHistory[];
  hydrated: boolean;
  completeSession: (session: Session, durationMinutes: number) => void;
  resetAll: () => void;
}

const StoreContext = createContext<StoreValue | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [history, setHistory] = useState<SessionHistory[]>([]);
  const [stats, setStats] = useState<Stats>(emptyStats);
  const [hydrated, setHydrated] = useState(false);

  // Load persisted data on mount.
  useEffect(() => {
    (async () => {
      try {
        const [savedHistory, savedStats] = await Promise.all([
          AsyncStorage.getItem(HISTORY_KEY),
          AsyncStorage.getItem(STATS_KEY),
        ]);
        if (savedHistory) setHistory(JSON.parse(savedHistory));
        if (savedStats) setStats(JSON.parse(savedStats));
      } catch (e) {
        console.error('Failed to load store:', e);
      } finally {
        setHydrated(true);
      }
    })();
  }, []);

  // Recompute streaks whenever history changes.
  useEffect(() => {
    if (history.length === 0) return;
    const { currentStreak, longestStreak } = computeStreaks(history);
    setStats((prev) => ({
      ...prev,
      currentStreak,
      longestStreak: Math.max(longestStreak, prev.longestStreak),
    }));
  }, [history]);

  // Persist after hydration so we never overwrite saved data with defaults.
  useEffect(() => {
    if (!hydrated) return;
    AsyncStorage.setItem(HISTORY_KEY, JSON.stringify(history)).catch(() => {});
    AsyncStorage.setItem(STATS_KEY, JSON.stringify(stats)).catch(() => {});
  }, [history, stats, hydrated]);

  const completeSession = useCallback(
    (session: Session, durationMinutes: number) => {
      const date = toDateKey(new Date());
      setHistory((prev) => [
        ...prev,
        { date, duration: durationMinutes, sessionType: session.name },
      ]);
      setStats((prev) => ({
        ...prev,
        totalMinutes: prev.totalMinutes + durationMinutes,
        sessionsCompleted: prev.sessionsCompleted + 1,
      }));
    },
    []
  );

  const resetAll = useCallback(() => {
    setHistory([]);
    setStats(emptyStats);
  }, []);

  const value = useMemo<StoreValue>(
    () => ({ stats, history, hydrated, completeSession, resetAll }),
    [stats, history, hydrated, completeSession, resetAll]
  );

  return (
    <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
  );
}

export function useStore(): StoreValue {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return ctx;
}
