import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/app/components/ui/card';
import { Brain, Clock, TrendingUp, Zap } from 'lucide-react';
import { Button } from '@/app/components/ui/button';
import { Progress } from '@/app/components/ui/progress';

interface DashboardProps {
  stats: {
    totalMinutes: number;
    sessionsCompleted: number;
    currentStreak: number;
    longestStreak: number;
  };
  onStartSession: () => void;
}

export function Dashboard({ stats, onStartSession }: DashboardProps) {
  const statCards = [
    {
      title: 'total_practice_time',
      value: `${stats.totalMinutes}`,
      unit: 'min',
      description: '# neuroplasticity ~8 weeks',
      icon: Clock,
      color: '#7aa2f7',
    },
    {
      title: 'sessions_completed',
      value: stats.sessionsCompleted,
      unit: '',
      description: '# consistency > intensity',
      icon: Brain,
      color: '#bb9af7',
    },
    {
      title: 'current_streak',
      value: `${stats.currentStreak}`,
      unit: 'days',
      description: '# habit formation ~66 days',
      icon: TrendingUp,
      color: '#9ece6a',
    },
    {
      title: 'longest_streak',
      value: `${stats.longestStreak}`,
      unit: 'days',
      description: '# personal best',
      icon: Zap,
      color: '#e0af68',
    },
  ];

  const weekProgress = Math.min((stats.currentStreak / 7) * 100, 100);
  const habitProgress = Math.min((stats.currentStreak / 66) * 100, 100);

  return (
    <div className="space-y-4">
      <div className="border-l-2 border-[#7dcfff] pl-3">
        <h2 className="text-lg font-semibold text-[#7dcfff] mb-1">
          &gt; system.status()
        </h2>
        <p className="text-xs text-[#a9b1d6]">
          <span className="text-[#565f89]">/*</span> Consistent practice enhances prefrontal cortex activity and reduces amygdala response <span className="text-[#565f89]">*/</span>
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
        {statCards.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.title} className="border-[#414868]">
              <CardHeader className="pb-2">
                <CardDescription className="flex items-center gap-2 text-[#565f89] text-xs font-mono">
                  <Icon className="size-3.5" style={{ color: stat.color }} />
                  {stat.title}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="font-mono">
                  <span className="text-2xl font-bold" style={{ color: stat.color }}>
                    {stat.value}
                  </span>
                  {stat.unit && <span className="text-sm text-[#a9b1d6] ml-1">{stat.unit}</span>}
                </div>
                <p className="text-xs text-[#565f89] mt-1 font-mono">{stat.description}</p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card className="border-[#414868]">
          <CardHeader>
            <CardTitle className="text-sm font-mono text-[#9ece6a]">week_progress</CardTitle>
            <CardDescription className="text-xs font-mono text-[#565f89]">7-day practice goal</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            <Progress value={weekProgress} className="h-1.5" />
            <p className="text-xs font-mono text-[#a9b1d6]">
              [{stats.currentStreak} / 7] days this week
            </p>
          </CardContent>
        </Card>

        <Card className="border-[#414868]">
          <CardHeader>
            <CardTitle className="text-sm font-mono text-[#bb9af7]">habit_formation</CardTitle>
            <CardDescription className="text-xs font-mono text-[#565f89]">Lally et al. (2009)</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            <Progress value={habitProgress} className="h-1.5" />
            <p className="text-xs font-mono text-[#a9b1d6]">
              [{stats.currentStreak} / 66] days to automaticity
            </p>
          </CardContent>
        </Card>
      </div>

      <Card className="border-[#414868]">
        <CardHeader>
          <CardTitle className="text-sm font-mono text-[#7dcfff]">&gt; quick_start()</CardTitle>
          <CardDescription className="text-xs font-mono text-[#565f89]">Begin practice session</CardDescription>
        </CardHeader>
        <CardContent>
          <Button onClick={onStartSession} className="w-full sm:w-auto font-mono text-xs" size="sm">
            <Brain className="mr-2 size-4" />
            run session.start()
          </Button>
        </CardContent>
      </Card>

      <Card className="border-[#9ece6a] border-l-4 bg-[#16161e]">
        <CardHeader>
          <CardTitle className="text-sm font-mono text-[#9ece6a]">// science_fact.today()</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-xs text-[#a9b1d6] font-mono leading-relaxed">
            Regular meditation <span className="text-[#7dcfff]">increases</span> gray matter density in the <span className="text-[#e0af68]">hippocampus</span> (learning/memory) 
            and <span className="text-[#f7768e]">decreases</span> it in the <span className="text-[#e0af68]">amygdala</span> (anxiety/stress).
          </p>
          <p className="text-xs text-[#565f89] mt-2 font-mono">
            <span className="text-[#565f89]">/**</span> Hölzel et al., 2011, Psychiatry Research <span className="text-[#565f89]">**/</span>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}