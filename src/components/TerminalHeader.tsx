import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Mono } from '@/components/Text';
import { colors } from '@/theme/colors';

/**
 * Top app banner, ported from design-reference Header.tsx (minus the nav, which
 * lives in the bottom tab bar). Used as the navigation header, so it adds the
 * top safe-area inset itself.
 */
export function TerminalHeader() {
  const insets = useSafeAreaInsets();

  return (
    <View
      style={{
        backgroundColor: colors.card,
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
        paddingHorizontal: 16,
        paddingTop: insets.top + 10,
        paddingBottom: 10,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
      }}
    >
      <Mono size="lg" color={colors.blue}>
        {'▲'}
      </Mono>
      <View>
        <Mono size="base" weight="semibold" color={colors.cyan}>
          $ tranquiligence
        </Mono>
        <Mono size="xs" color={colors.muted}>
          // mindfulness.for(cynical_nerds)
        </Mono>
      </View>
    </View>
  );
}
