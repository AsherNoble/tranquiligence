import { useState, useEffect } from 'react';
import { Header } from '@/app/components/Header';
import { Dashboard } from '@/app/components/Dashboard';
import { SessionBrowser } from '@/app/components/SessionBrowser';
import { MeditationTimer } from '@/app/components/MeditationTimer';
import { ProgressTracker } from '@/app/components/ProgressTracker';
import { Resources } from '@/app/components/Resources';
import { Toaster } from '@/app/components/ui/sonner';
import { toast } from 'sonner';

interface Session {
  id: string;
  name: string;
  duration: number;
  category: string;
  description: string;
  mechanism: string;
  evidence: string;
  difficulty: string;
}

interface SessionHistory {
  date: string;
  duration: number;
  sessionType: string;
}

interface Stats {
  totalMinutes: number;
  sessionsCompleted: number;
  currentStreak: number;
  longestStreak: number;
}

function App() {
  const [currentView, setCurrentView] = useState('dashboard');
  const [activeSession, setActiveSession] = useState<Session | null>(null);
  const [sessionHistory, setSessionHistory] = useState<SessionHistory[]>([]);
  const [stats, setStats] = useState<Stats>({
    totalMinutes: 0,
    sessionsCompleted: 0,
    currentStreak: 0,
    longestStreak: 0,
  });

  // Load data from localStorage on mount
  useEffect(() => {
    const savedHistory = localStorage.getItem('tranquiligence-history');
    const savedStats = localStorage.getItem('tranquiligence-stats');

    if (savedHistory) {
      try {
        setSessionHistory(JSON.parse(savedHistory));
      } catch (e) {
        console.error('Failed to parse history:', e);
      }
    }

    if (savedStats) {
      try {
        setStats(JSON.parse(savedStats));
      } catch (e) {
        console.error('Failed to parse stats:', e);
      }
    }
  }, []);

  // Calculate streak whenever history changes
  useEffect(() => {
    if (sessionHistory.length === 0) return;

    const sortedDates = [...new Set(sessionHistory.map(h => h.date))].sort().reverse();
    
    let currentStreak = 0;
    let longestStreak = 0;
    let tempStreak = 0;
    
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    // Calculate current streak
    for (let i = 0; i < 365; i++) {
      const checkDate = new Date(today);
      checkDate.setDate(today.getDate() - i);
      const dateStr = checkDate.toISOString().split('T')[0];
      
      if (sortedDates.includes(dateStr)) {
        currentStreak++;
      } else if (i > 0) {
        // If we miss a day (excluding today), break
        break;
      }
    }

    // Calculate longest streak
    let lastDate: Date | null = null;
    for (const dateStr of sortedDates.reverse()) {
      const date = new Date(dateStr);
      
      if (!lastDate) {
        tempStreak = 1;
      } else {
        const dayDiff = Math.floor((lastDate.getTime() - date.getTime()) / (1000 * 60 * 60 * 24));
        if (dayDiff === 1) {
          tempStreak++;
        } else {
          longestStreak = Math.max(longestStreak, tempStreak);
          tempStreak = 1;
        }
      }
      
      lastDate = date;
    }
    longestStreak = Math.max(longestStreak, tempStreak);

    setStats(prev => ({
      ...prev,
      currentStreak,
      longestStreak: Math.max(longestStreak, prev.longestStreak),
    }));
  }, [sessionHistory]);

  // Save to localStorage whenever data changes
  useEffect(() => {
    localStorage.setItem('tranquiligence-history', JSON.stringify(sessionHistory));
    localStorage.setItem('tranquiligence-stats', JSON.stringify(stats));
  }, [sessionHistory, stats]);

  const handleStartSession = (session?: Session) => {
    if (session) {
      setActiveSession(session);
    } else {
      // Default to first session
      const defaultSession: Session = {
        id: 'focused-attention',
        name: 'Focused Attention',
        duration: 10,
        category: 'attention',
        description: 'Sustained focus on a single object (e.g., breath). When mind wanders, return attention.',
        mechanism: 'Enhances dorsolateral prefrontal cortex activity; improves executive function and attention control.',
        evidence: 'Tang et al., 2015 - 5 days of 20min practice improved attention and reduced stress hormones.',
        difficulty: 'beginner',
      };
      setActiveSession(defaultSession);
    }
  };

  const handleCompleteSession = (duration: number) => {
    if (!activeSession) return;

    const today = new Date().toISOString().split('T')[0];
    const newHistory: SessionHistory = {
      date: today,
      duration,
      sessionType: activeSession.name,
    };

    setSessionHistory(prev => [...prev, newHistory]);
    setStats(prev => ({
      ...prev,
      totalMinutes: prev.totalMinutes + duration,
      sessionsCompleted: prev.sessionsCompleted + 1,
    }));

    toast.success('✓ Session completed', {
      description: `${duration}min of ${activeSession.name}. Neuroplasticity in action.`,
    });

    setActiveSession(null);
    setCurrentView('dashboard');
  };

  const handleCancelSession = () => {
    setActiveSession(null);
    setCurrentView('sessions');
  };

  const handleNavigate = (view: string) => {
    setCurrentView(view);
    setActiveSession(null);
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#1a1b26' }}>
      <Header currentView={currentView} onNavigate={handleNavigate} />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {activeSession ? (
          <MeditationTimer
            session={activeSession}
            onComplete={handleCompleteSession}
            onCancel={handleCancelSession}
          />
        ) : currentView === 'dashboard' ? (
          <Dashboard stats={stats} onStartSession={() => handleStartSession()} />
        ) : currentView === 'sessions' ? (
          <SessionBrowser onSelectSession={handleStartSession} />
        ) : currentView === 'progress' ? (
          <ProgressTracker history={sessionHistory} stats={stats} />
        ) : currentView === 'resources' ? (
          <Resources />
        ) : null}
      </main>

      <Toaster />
    </div>
  );
}

export default App;