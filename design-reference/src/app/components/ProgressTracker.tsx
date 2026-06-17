import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/app/components/ui/card';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { Calendar, TrendingUp, Activity } from 'lucide-react';

interface SessionHistory {
  date: string;
  duration: number;
  sessionType: string;
}

interface ProgressTrackerProps {
  history: SessionHistory[];
  stats: {
    totalMinutes: number;
    sessionsCompleted: number;
    currentStreak: number;
    longestStreak: number;
  };
}

export function ProgressTracker({ history, stats }: ProgressTrackerProps) {
  // Aggregate data by date for charts
  const last14Days = Array.from({ length: 14 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - (13 - i));
    return date.toISOString().split('T')[0];
  });

  const dailyData = last14Days.map(date => {
    const sessions = history.filter(h => h.date === date);
    const totalMinutes = sessions.reduce((sum, s) => sum + s.duration, 0);
    return {
      date: new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      minutes: totalMinutes,
      sessions: sessions.length,
    };
  });

  // Weekly aggregation
  const weeklyData = Array.from({ length: 8 }, (_, i) => {
    const weekEnd = new Date();
    weekEnd.setDate(weekEnd.getDate() - (i * 7));
    const weekStart = new Date(weekEnd);
    weekStart.setDate(weekStart.getDate() - 6);

    const weekSessions = history.filter(h => {
      const sessionDate = new Date(h.date);
      return sessionDate >= weekStart && sessionDate <= weekEnd;
    });

    const totalMinutes = weekSessions.reduce((sum, s) => sum + s.duration, 0);

    return {
      week: `Week ${8 - i}`,
      minutes: totalMinutes,
      sessions: weekSessions.length,
    };
  }).reverse();

  // Session type distribution
  const sessionTypes: Record<string, number> = {};
  history.forEach(h => {
    sessionTypes[h.sessionType] = (sessionTypes[h.sessionType] || 0) + 1;
  });

  const typeDistribution = Object.entries(sessionTypes).map(([type, count]) => ({
    type,
    count,
  }));

  return (
    <div className="space-y-4">
      <div className="border-l-2 border-[#9ece6a] pl-3">
        <h2 className="text-lg font-semibold text-[#9ece6a] mb-1">
          &gt; analytics.query()
        </h2>
        <p className="text-xs text-[#a9b1d6]">
          <span className="text-[#565f89]">/*</span> Quantified self-improvement. Data-driven behavior change. <span className="text-[#565f89]">*/</span>
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
        <Card className="border-[#414868]">
          <CardHeader className="pb-2">
            <CardDescription className="flex items-center gap-2 text-[#565f89] text-xs font-mono">
              <Calendar className="size-3.5 text-[#7aa2f7]" />
              this_week
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-mono text-[#7aa2f7]">
              {dailyData.slice(-7).reduce((sum, d) => sum + d.minutes, 0)} <span className="text-sm text-[#a9b1d6]">min</span>
            </div>
            <p className="text-xs text-[#565f89] mt-1 font-mono">
              [{dailyData.slice(-7).reduce((sum, d) => sum + d.sessions, 0)} sessions]
            </p>
          </CardContent>
        </Card>

        <Card className="border-[#414868]">
          <CardHeader className="pb-2">
            <CardDescription className="flex items-center gap-2 text-[#565f89] text-xs font-mono">
              <TrendingUp className="size-3.5 text-[#9ece6a]" />
              weekly_avg
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-mono text-[#9ece6a]">
              {weeklyData.length > 0 
                ? Math.round(weeklyData.reduce((sum, w) => sum + w.minutes, 0) / weeklyData.length)
                : 0} <span className="text-sm text-[#a9b1d6]">min</span>
            </div>
            <p className="text-xs text-[#565f89] mt-1 font-mono">
              [last {weeklyData.length} weeks]
            </p>
          </CardContent>
        </Card>

        <Card className="border-[#414868]">
          <CardHeader className="pb-2">
            <CardDescription className="flex items-center gap-2 text-[#565f89] text-xs font-mono">
              <Activity className="size-3.5 text-[#bb9af7]" />
              adherence_rate
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-mono text-[#bb9af7]">
              {dailyData.slice(-7).filter(d => d.sessions > 0).length} <span className="text-sm text-[#a9b1d6]">/ 7</span>
            </div>
            <p className="text-xs text-[#565f89] mt-1 font-mono">
              [days practiced]
            </p>
          </CardContent>
        </Card>
      </div>

      <Card className="border-[#414868]">
        <CardHeader>
          <CardTitle className="text-sm font-mono text-[#7dcfff]">daily_duration(last_14_days)</CardTitle>
          <CardDescription className="text-xs font-mono text-[#565f89]">Minutes per day</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={dailyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#414868" />
              <XAxis dataKey="date" stroke="#565f89" style={{ fontSize: '10px', fontFamily: 'JetBrains Mono' }} />
              <YAxis stroke="#565f89" style={{ fontSize: '10px', fontFamily: 'JetBrains Mono' }} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#16161e', 
                  border: '1px solid #414868',
                  fontFamily: 'JetBrains Mono',
                  fontSize: '11px'
                }}
              />
              <Bar dataKey="minutes" fill="#7aa2f7" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card className="border-[#414868]">
        <CardHeader>
          <CardTitle className="text-sm font-mono text-[#bb9af7]">weekly_trend(last_8_weeks)</CardTitle>
          <CardDescription className="text-xs font-mono text-[#565f89]">Practice consistency over time</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={weeklyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#414868" />
              <XAxis dataKey="week" stroke="#565f89" style={{ fontSize: '10px', fontFamily: 'JetBrains Mono' }} />
              <YAxis yAxisId="left" stroke="#565f89" style={{ fontSize: '10px', fontFamily: 'JetBrains Mono' }} />
              <YAxis yAxisId="right" orientation="right" stroke="#565f89" style={{ fontSize: '10px', fontFamily: 'JetBrains Mono' }} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#16161e', 
                  border: '1px solid #414868',
                  fontFamily: 'JetBrains Mono',
                  fontSize: '11px'
                }}
              />
              <Legend wrapperStyle={{ fontFamily: 'JetBrains Mono', fontSize: '11px' }} />
              <Line 
                yAxisId="left"
                type="monotone" 
                dataKey="minutes" 
                stroke="#7aa2f7" 
                strokeWidth={2}
                name="minutes"
                dot={{ fill: '#7aa2f7' }}
              />
              <Line 
                yAxisId="right"
                type="monotone" 
                dataKey="sessions" 
                stroke="#bb9af7" 
                strokeWidth={2}
                name="sessions"
                dot={{ fill: '#bb9af7' }}
              />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {typeDistribution.length > 0 && (
        <Card className="border-[#414868]">
          <CardHeader>
            <CardTitle className="text-sm font-mono text-[#9ece6a]">session_type_distribution()</CardTitle>
            <CardDescription className="text-xs font-mono text-[#565f89]">Frequency by practice type</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={typeDistribution} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#414868" />
                <XAxis type="number" stroke="#565f89" style={{ fontSize: '10px', fontFamily: 'JetBrains Mono' }} />
                <YAxis dataKey="type" type="category" width={150} stroke="#565f89" style={{ fontSize: '10px', fontFamily: 'JetBrains Mono' }} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#16161e', 
                    border: '1px solid #414868',
                    fontFamily: 'JetBrains Mono',
                    fontSize: '11px'
                  }}
                />
                <Bar dataKey="count" fill="#9ece6a" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      )}

      <Card className="border-[#565f89] border-l-4 bg-[#16161e]">
        <CardHeader>
          <CardTitle className="text-xs font-mono text-[#7dcfff]">// interpretation_guidelines</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-xs text-[#a9b1d6] font-mono leading-relaxed">
          <p>
            <span className="text-[#9ece6a]">consistency &gt; duration:</span> Daily 10min sessions &gt; weekly 70min sessions 
            (spaced repetition + synaptic consolidation)
          </p>
          <p>
            <span className="text-[#bb9af7]">plateau_is_normal:</span> Initial improvements = skill acquisition. 
            Long-term benefits (structural changes) emerge after 8+ weeks.
          </p>
          <p>
            <span className="text-[#e0af68]">missed_days:</span> Single missed day = minimal impact. 
            Missing 3+ consecutive days disrupts habit formation. Key metric: weekly adherence.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}