import { View, ScrollView } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { Mono } from '@/components/Text';
import {
  Card,
  CardHeader,
  CardContent,
  CardTitle,
  CardDescription,
} from '@/components/Card';
import { BarChart } from '@/components/BarChart';
import { ScreenHeading } from '@/components/ScreenHeading';
import { colors } from '@/theme/colors';
import { useStore } from '@/store/store';

function toDateKey(d: Date): string {
  return d.toISOString().split('T')[0];
}

export default function Progress() {
  const { history } = useStore();

  // Aggregate data by date for charts.
  const last14Days = Array.from({ length: 14 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - (13 - i));
    return toDateKey(date);
  });

  const dailyData = last14Days.map((date) => {
    const daySessions = history.filter((h) => h.date === date);
    const minutes = daySessions.reduce((sum, s) => sum + s.duration, 0);
    return {
      label: new Date(date).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
      }),
      minutes,
      sessions: daySessions.length,
    };
  });

  // Weekly aggregation (8 weeks, oldest -> newest).
  const weeklyData = Array.from({ length: 8 }, (_, i) => {
    const weekEnd = new Date();
    weekEnd.setDate(weekEnd.getDate() - i * 7);
    const weekStart = new Date(weekEnd);
    weekStart.setDate(weekStart.getDate() - 6);

    const weekSessions = history.filter((h) => {
      const sessionDate = new Date(h.date);
      return sessionDate >= weekStart && sessionDate <= weekEnd;
    });

    const minutes = weekSessions.reduce((sum, s) => sum + s.duration, 0);

    return {
      label: 'W' + (8 - i),
      minutes,
      sessions: weekSessions.length,
    };
  }).reverse();

  // Session type distribution.
  const sessionTypes: Record<string, number> = {};
  history.forEach((h) => {
    sessionTypes[h.sessionType] = (sessionTypes[h.sessionType] || 0) + 1;
  });
  const typeDistribution = Object.entries(sessionTypes).map(
    ([type, count]) => ({ label: type, value: count })
  );

  const last7 = dailyData.slice(-7);
  const thisWeekMinutes = last7.reduce((sum, d) => sum + d.minutes, 0);
  const thisWeekSessions = last7.reduce((sum, d) => sum + d.sessions, 0);
  const weeklyAvg =
    weeklyData.length > 0
      ? Math.round(
          weeklyData.reduce((sum, w) => sum + w.minutes, 0) / weeklyData.length
        )
      : 0;
  const adherence = last7.filter((d) => d.sessions > 0).length;

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: colors.background }}
      contentContainerStyle={{ padding: 16, gap: 16 }}
    >
      <ScreenHeading
        accentColor={colors.green}
        title="> analytics.query()"
        subtitle="Quantified self-improvement. Data-driven behavior change."
      />

      <View
        style={{
          flexDirection: 'row',
          flexWrap: 'wrap',
          gap: 12,
        }}
      >
        <Card borderColor={colors.border} style={{ flexBasis: '31%', flexGrow: 1, minWidth: 150 }}>
          <CardHeader>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
              <Feather name="calendar" size={14} color={colors.blue} />
              <Mono size="xs" color={colors.muted}>
                this_week
              </Mono>
            </View>
          </CardHeader>
          <CardContent>
            <Mono size="2xl" weight="bold" color={colors.blue}>
              {thisWeekMinutes}
              <Mono size="sm" color={colors.foreground}>
                {' min'}
              </Mono>
            </Mono>
            <Mono size="xs" color={colors.muted}>
              [{thisWeekSessions} sessions]
            </Mono>
          </CardContent>
        </Card>

        <Card borderColor={colors.border} style={{ flexBasis: '31%', flexGrow: 1, minWidth: 150 }}>
          <CardHeader>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
              <Feather name="trending-up" size={14} color={colors.green} />
              <Mono size="xs" color={colors.muted}>
                weekly_avg
              </Mono>
            </View>
          </CardHeader>
          <CardContent>
            <Mono size="2xl" weight="bold" color={colors.green}>
              {weeklyAvg}
              <Mono size="sm" color={colors.foreground}>
                {' min'}
              </Mono>
            </Mono>
            <Mono size="xs" color={colors.muted}>
              [last 8 weeks]
            </Mono>
          </CardContent>
        </Card>

        <Card borderColor={colors.border} style={{ flexBasis: '31%', flexGrow: 1, minWidth: 150 }}>
          <CardHeader>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
              <Feather name="activity" size={14} color={colors.purple} />
              <Mono size="xs" color={colors.muted}>
                adherence_rate
              </Mono>
            </View>
          </CardHeader>
          <CardContent>
            <Mono size="2xl" weight="bold" color={colors.purple}>
              {adherence}
              <Mono size="sm" color={colors.foreground}>
                {' / 7'}
              </Mono>
            </Mono>
            <Mono size="xs" color={colors.muted}>
              [days practiced]
            </Mono>
          </CardContent>
        </Card>
      </View>

      <Card borderColor={colors.border}>
        <CardHeader>
          <CardTitle color={colors.cyan}>daily_duration(last_14_days)</CardTitle>
          <CardDescription color={colors.muted}>Minutes per day</CardDescription>
        </CardHeader>
        <CardContent>
          <BarChart
            data={dailyData.map((d) => ({ label: d.label, value: d.minutes }))}
            color={colors.blue}
            height={180}
            valueSuffix="min"
          />
        </CardContent>
      </Card>

      <Card borderColor={colors.border}>
        <CardHeader>
          <CardTitle color={colors.purple}>weekly_trend(last_8_weeks)</CardTitle>
          <CardDescription color={colors.muted}>
            Practice consistency over time
          </CardDescription>
        </CardHeader>
        <CardContent>
          <BarChart
            data={weeklyData.map((w) => ({ label: w.label, value: w.minutes }))}
            color={colors.purple}
            height={160}
          />
        </CardContent>
      </Card>

      {typeDistribution.length > 0 ? (
        <Card borderColor={colors.border}>
          <CardHeader>
            <CardTitle color={colors.green}>
              session_type_distribution()
            </CardTitle>
            <CardDescription color={colors.muted}>
              Frequency by practice type
            </CardDescription>
          </CardHeader>
          <CardContent>
            <BarChart data={typeDistribution} color={colors.green} horizontal />
          </CardContent>
        </Card>
      ) : null}

      <Card accentColor={colors.muted}>
        <CardHeader>
          <CardTitle color={colors.cyan}>// interpretation_guidelines</CardTitle>
        </CardHeader>
        <CardContent>
          <Mono size="xs" color={colors.foreground}>
            <Mono size="xs" color={colors.green}>
              consistency {'>'} duration:
            </Mono>{' '}
            Daily 10min sessions {'>'} weekly 70min sessions (spaced repetition +
            synaptic consolidation)
          </Mono>
          <Mono size="xs" color={colors.foreground}>
            <Mono size="xs" color={colors.purple}>
              plateau_is_normal:
            </Mono>{' '}
            Initial improvements = skill acquisition. Long-term benefits
            (structural changes) emerge after 8+ weeks.
          </Mono>
          <Mono size="xs" color={colors.foreground}>
            <Mono size="xs" color={colors.yellow}>
              missed_days:
            </Mono>{' '}
            Single missed day = minimal impact. Missing 3+ consecutive days
            disrupts habit formation. Key metric: weekly adherence.
          </Mono>
        </CardContent>
      </Card>
    </ScrollView>
  );
}
