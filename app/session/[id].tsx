import { useState, useEffect, useRef } from 'react';
import { View, ScrollView, Alert } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { Mono } from '@/components/Text';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/Card';
import { Button } from '@/components/Button';
import { ProgressBar } from '@/components/ProgressBar';
import { colors } from '@/theme/colors';
import { getSessionById, defaultSession } from '@/data/sessions';
import { useStore } from '@/store/store';

export default function SessionTimer() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const session = getSessionById(id) ?? defaultSession;
  const { completeSession } = useStore();
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const totalSeconds = session.duration * 60;

  const [timeLeft, setTimeLeft] = useState(totalSeconds);
  const [isRunning, setIsRunning] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const progress = ((totalSeconds - timeLeft) / totalSeconds) * 100;

  useEffect(() => {
    if (isRunning && timeLeft > 0) {
      intervalRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            setIsRunning(false);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isRunning, timeLeft]);

  useEffect(() => {
    if (timeLeft === 0 && hasStarted) {
      const actualDuration = Math.round((totalSeconds - timeLeft) / 60);
      finish(actualDuration);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timeLeft, hasStarted]);

  const finish = (durationMin: number) => {
    completeSession(session, durationMin);
    Alert.alert(
      'session.complete()',
      durationMin + 'min of ' + session.name + '. Neuroplasticity in action.',
    );
    router.replace('/');
  };

  const cancel = () => {
    router.back();
  };

  const handlePlayPause = () => {
    if (!hasStarted) {
      setHasStarted(true);
    }
    setIsRunning((prev) => !prev);
  };

  const handleReset = () => {
    setIsRunning(false);
    setTimeLeft(totalSeconds);
    setHasStarted(false);
  };

  const handleFinishNow = () => {
    const actualDuration = Math.round((totalSeconds - timeLeft) / 60);
    if (actualDuration > 0) {
      finish(actualDuration);
    } else {
      cancel();
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return (
      mins.toString().padStart(2, '0') + ':' + secs.toString().padStart(2, '0')
    );
  };

  const elapsedMin = Math.floor((totalSeconds - timeLeft) / 60);
  const remainingMin = Math.floor(timeLeft / 60);

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: colors.background }}
      contentContainerStyle={{
        padding: 16,
        paddingTop: insets.top + 8,
        gap: 16,
      }}
    >
      {/* Header row */}
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderBottomWidth: 1,
          borderColor: colors.border,
          paddingBottom: 12,
        }}
      >
        <View style={{ flex: 1, gap: 4 }}>
          <Mono size="base" weight="semibold" color={colors.cyan}>
            {'> session.run("' + session.name + '")'}
          </Mono>
          <Mono size="xs" color={colors.muted}>
            {'[' + session.duration + 'min] • ' + session.category}
          </Mono>
        </View>
        <Button size="icon" variant="ghost" onPress={cancel}>
          <Feather name="x" size={16} color={colors.red} />
        </Button>
      </View>

      {/* instructions Card */}
      <Card borderColor={colors.border}>
        <CardHeader>
          <CardTitle color={colors.green}>{'// instructions'}</CardTitle>
        </CardHeader>
        <CardContent>
          <Mono size="xs" color={colors.foreground}>
            {session.description}
          </Mono>
          <View
            style={{
              backgroundColor: colors.background,
              borderWidth: 1,
              borderColor: colors.blue,
              padding: 12,
              gap: 4,
            }}
          >
            <Mono size="xs" color={colors.blue}>
              neural_mechanism:
            </Mono>
            <Mono size="xs" color={colors.foreground}>
              {session.mechanism}
            </Mono>
          </View>
        </CardContent>
      </Card>

      {/* Timer Card */}
      <Card borderColor={colors.blue} style={{ borderWidth: 2 }}>
        <CardContent style={{ paddingTop: 14 }}>
          <View style={{ alignItems: 'center', gap: 20 }}>
            <Mono
              size="7xl"
              color={colors.cyan}
              style={{ fontVariant: ['tabular-nums'] }}
            >
              {formatTime(timeLeft)}
            </Mono>

            <View style={{ width: '100%', gap: 8 }}>
              <ProgressBar value={progress} color={colors.blue} height={8} />
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                }}
              >
                <Mono size="xs" color={colors.muted}>
                  {'[' + elapsedMin + 'min elapsed]'}
                </Mono>
                <Mono size="xs" color={colors.muted}>
                  {'[' + remainingMin + 'min remaining]'}
                </Mono>
              </View>
            </View>

            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 8,
              }}
            >
              <Button size="sm" variant="default" onPress={handlePlayPause}>
                <Feather
                  name={isRunning ? 'pause' : 'play'}
                  size={16}
                  color={colors.background}
                />
                <Mono size="xs" weight="medium" color={colors.background}>
                  {isRunning ? 'pause()' : hasStarted ? 'resume()' : 'start()'}
                </Mono>
              </Button>

              <Button size="sm" variant="outline" onPress={handleReset}>
                <Feather
                  name="rotate-ccw"
                  size={16}
                  color={colors.foreground}
                />
                <Mono size="xs" weight="medium" color={colors.foreground}>
                  reset()
                </Mono>
              </Button>

              {hasStarted && (
                <Button
                  size="sm"
                  variant="secondary"
                  onPress={handleFinishNow}
                  title="finish()"
                />
              )}
            </View>
          </View>
        </CardContent>
      </Card>

      {/* NOTE Card while running */}
      {isRunning && (
        <Card accentColor={colors.yellow} borderColor={colors.yellow}>
          <CardContent style={{ paddingTop: 14 }}>
            <Mono size="xs" color={colors.foreground}>
              <Mono size="xs" color={colors.yellow}>
                NOTE:{' '}
              </Mono>
              Mind wandering is normal brain function. When you notice it (and
              you will), simply return to the practice. This{' '}
              <Mono size="xs" color={colors.cyan}>
                noticing + returning
              </Mono>{' '}
              is the actual training mechanism.
            </Mono>
          </CardContent>
        </Card>
      )}

      {/* research_context Card */}
      <Card borderColor={colors.border}>
        <CardHeader>
          <CardTitle color={colors.green}>{'// research_context'}</CardTitle>
        </CardHeader>
        <CardContent>
          <Mono size="xs" color={colors.muted} italic>
            {session.evidence}
          </Mono>
        </CardContent>
      </Card>
    </ScrollView>
  );
}
