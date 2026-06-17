import { View } from 'react-native';
import { Mono } from '@/components/Text';
import { colors } from '@/theme/colors';

export interface ScreenHeadingProps {
  accentColor: string;
  title: string;
  subtitle?: string;
}

/**
 * The "> command()" section header atop every screen. A vertical accent rule
 * on the left, the command title, and an optional /* comment *\/ subtitle.
 */
export function ScreenHeading({
  accentColor,
  title,
  subtitle,
}: ScreenHeadingProps) {
  return (
    <View
      style={{
        borderLeftWidth: 2,
        borderLeftColor: accentColor,
        paddingLeft: 12,
        gap: 4,
      }}
    >
      <Mono size="lg" weight="semibold" color={accentColor}>
        {title}
      </Mono>
      {subtitle ? (
        <Mono size="xs" color={colors.foreground}>
          <Mono color={colors.muted}>/* </Mono>
          {subtitle}
          <Mono color={colors.muted}> */</Mono>
        </Mono>
      ) : null}
    </View>
  );
}
