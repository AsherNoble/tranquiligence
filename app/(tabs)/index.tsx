import { View, ScrollView } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Mono } from '@/components/Text';
import {
  Card,
  CardHeader,
  CardContent,
  CardTitle,
  CardDescription,
} from '@/components/Card';
import { Button } from '@/components/Button';
import { ProgressBar } from '@/components/ProgressBar';
import { ScreenHeading } from '@/components/ScreenHeading';
import { useStore } from '@/store/store';
import { colors } from '@/theme/colors';

type StatCard = {
  title: string;
  value: number;
  unit: string;
  description: string;
  icon: keyof typeof Feather.glyphMap;
  color: string;
};

export default function Dashboard() {
  const { stats } = useStore();
  const router = useRouter();

  const statCards: StatCard[] = [
    {
      title: 'total_practice_time',
      value: stats.totalMinutes,
      unit: 'min',
      description: '# neuroplasticity ~8 weeks',
      icon: 'clock',
      color: colors.blue,
    },
    {
      title: 'sessions_completed',
      value: stats.sessionsCompleted,
      unit: '',
      description: '# consistency > intensity',
      icon: 'cpu',
      color: colors.purple,
    },
    {
      title: 'current_streak',
      value: stats.currentStreak,
      unit: 'days',
      description: '# habit formation ~66 days',
      icon: 'trending-up',
      color: colors.green,
    },
    {
      title: 'longest_streak',
      value: stats.longestStreak,
      unit: 'days',
      description: '# personal best',
      icon: 'zap',
      color: colors.yellow,
    },
  ];

  const weekProgress = Math.min((stats.currentStreak / 7) * 100, 100);
  const habitProgress = Math.min((stats.currentStreak / 66) * 100, 100);

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: colors.background }}
      contentContainerStyle={{ padding: 16, gap: 16 }}
    >
      <ScreenHeading
        accentColor={colors.cyan}
        title="> system.status()"
        subtitle="Consistent practice enhances prefrontal cortex activity and reduces amygdala response"
      />

      <View
        style={{
          flexDirection: 'row',
          flexWrap: 'wrap',
          gap: 12,
        }}
      >
        {statCards.map((stat) => (
          <View key={stat.title} style={{ flexBasis: '48%', flexGrow: 1 }}>
            <Card>
              <CardHeader>
                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    gap: 8,
                  }}
                >
                  <Feather name={stat.icon} size={14} color={stat.color} />
                  <Mono size="xs" color={colors.muted}>
                    {stat.title}
                  </Mono>
                </View>
              </CardHeader>
              <CardContent>
                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'flex-end',
                    gap: 4,
                  }}
                >
                  <Mono size="2xl" weight="bold" color={stat.color}>
                    {stat.value}
                  </Mono>
                  {stat.unit ? (
                    <Mono size="sm" color={colors.foreground}>
                      {stat.unit}
                    </Mono>
                  ) : null}
                </View>
                <Mono size="xs" color={colors.muted}>
                  {stat.description}
                </Mono>
              </CardContent>
            </Card>
          </View>
        ))}
      </View>

      <Card>
        <CardHeader>
          <CardTitle color={colors.green}>week_progress</CardTitle>
          <CardDescription color={colors.muted}>
            7-day practice goal
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ProgressBar value={weekProgress} color={colors.green} height={6} />
          <Mono size="xs" color={colors.foreground}>
            [{stats.currentStreak} / 7] days this week
          </Mono>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle color={colors.purple}>habit_formation</CardTitle>
          <CardDescription color={colors.muted}>
            Lally et al. (2009)
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ProgressBar value={habitProgress} color={colors.purple} height={6} />
          <Mono size="xs" color={colors.foreground}>
            [{stats.currentStreak} / 66] days to automaticity
          </Mono>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle color={colors.cyan}>{'>'} quick_start()</CardTitle>
          <CardDescription color={colors.muted}>
            Begin practice session
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button
            onPress={() => router.push('/session/focused-attention')}
            size="sm"
          >
            <Feather name="cpu" size={16} color={colors.background} />
            <Mono size="xs" weight="medium" color={colors.background}>
              run session.start()
            </Mono>
          </Button>
        </CardContent>
      </Card>

      <Card accentColor={colors.green}>
        <CardHeader>
          <CardTitle color={colors.green}>// science_fact.today()</CardTitle>
        </CardHeader>
        <CardContent>
          <Mono size="xs">
            Regular meditation{' '}
            <Mono size="xs" color={colors.cyan}>
              increases
            </Mono>{' '}
            gray matter density in the{' '}
            <Mono size="xs" color={colors.yellow}>
              hippocampus
            </Mono>{' '}
            (learning/memory) and{' '}
            <Mono size="xs" color={colors.red}>
              decreases
            </Mono>{' '}
            it in the{' '}
            <Mono size="xs" color={colors.yellow}>
              amygdala
            </Mono>{' '}
            (anxiety/stress).
          </Mono>
          <Mono size="xs" color={colors.muted}>
            /** Hölzel et al., 2011, Psychiatry Research **/
          </Mono>
        </CardContent>
      </Card>
    </ScrollView>
  );
}
