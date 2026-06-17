import { View, ScrollView } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Mono } from '@/components/Text';
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from '@/components/Card';
import { Button } from '@/components/Button';
import { Badge } from '@/components/Badge';
import { ScreenHeading } from '@/components/ScreenHeading';
import { colors } from '@/theme/colors';
import { sessions, Session, SessionCategory, Difficulty } from '@/data/sessions';

const categoryIcon: Record<SessionCategory, keyof typeof Feather.glyphMap> = {
  attention: 'target',
  awareness: 'cpu',
  physiological: 'heart',
  social: 'activity',
};

const difficultyColor: Record<Difficulty, string> = {
  beginner: colors.green,
  intermediate: colors.yellow,
  advanced: colors.red,
};

export default function Sessions() {
  const router = useRouter();

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: colors.background }}
      contentContainerStyle={{ padding: 16, gap: 16 }}
    >
      <ScreenHeading
        accentColor={colors.purple}
        title="> practice.list()"
        subtitle="Evidence-based techniques. Peer-reviewed research. No mysticism."
      />

      {sessions.map((session: Session) => {
        const diffColor = difficultyColor[session.difficulty];
        return (
          <Card key={session.id}>
            <CardHeader>
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                }}
              >
                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    gap: 8,
                    flexShrink: 1,
                  }}
                >
                  <Feather
                    name={categoryIcon[session.category]}
                    size={16}
                    color={colors.blue}
                  />
                  <CardTitle color={colors.cardForeground}>
                    {session.name}
                  </CardTitle>
                </View>
                <Badge
                  label={session.difficulty}
                  backgroundColor={diffColor}
                  textColor={colors.background}
                  borderColor={diffColor}
                />
              </View>
              <CardDescription>
                <Mono size="xs" color={colors.muted}>
                  {session.duration}min
                </Mono>
                <Mono size="xs" color={colors.muted}>
                  {' • '}
                </Mono>
                <Mono size="xs" color={colors.muted}>
                  {session.category}
                </Mono>
              </CardDescription>
            </CardHeader>

            <CardContent>
              <Mono size="xs" color={colors.foreground}>
                {session.description}
              </Mono>

              <View
                style={{
                  borderLeftWidth: 2,
                  borderLeftColor: colors.cyan,
                  paddingLeft: 8,
                  gap: 2,
                }}
              >
                <Mono size="xs" color={colors.cyan}>
                  mechanism:
                </Mono>
                <Mono size="xs" color={colors.foreground}>
                  {session.mechanism}
                </Mono>
              </View>

              <View
                style={{
                  borderLeftWidth: 2,
                  borderLeftColor: colors.green,
                  paddingLeft: 8,
                  gap: 2,
                }}
              >
                <Mono size="xs" color={colors.green}>
                  evidence:
                </Mono>
                <Mono size="xs" color={colors.muted} italic>
                  {session.evidence}
                </Mono>
              </View>

              <Button
                variant="outline"
                fullWidth
                onPress={() => router.push('/session/' + session.id)}
                title={'-> execute(' + session.duration + 'min)'}
              />
            </CardContent>
          </Card>
        );
      })}
    </ScrollView>
  );
}
