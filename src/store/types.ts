export interface SessionHistory {
  date: string; // ISO yyyy-mm-dd
  duration: number; // minutes
  sessionType: string; // session.name
}

export interface Stats {
  totalMinutes: number;
  sessionsCompleted: number;
  currentStreak: number;
  longestStreak: number;
}

export const emptyStats: Stats = {
  totalMinutes: 0,
  sessionsCompleted: 0,
  currentStreak: 0,
  longestStreak: 0,
};
