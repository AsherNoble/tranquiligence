import { ReactNode } from 'react';
import { View, StyleProp, ViewStyle } from 'react-native';
import { Mono } from '@/components/Text';
import { colors } from '@/theme/colors';

export interface BadgeProps {
  label?: string;
  children?: ReactNode;
  backgroundColor?: string;
  textColor?: string;
  borderColor?: string;
  style?: StyleProp<ViewStyle>;
}

/**
 * Small inline pill (e.g. difficulty tags). Sharp corners, monospace label.
 * Example: beginner -> backgroundColor colors.green, textColor colors.background,
 * borderColor colors.green.
 */
export function Badge({
  label,
  children,
  backgroundColor = 'transparent',
  textColor = colors.foreground,
  borderColor = colors.border,
  style,
}: BadgeProps) {
  return (
    <View
      style={[
        {
          borderRadius: 0,
          paddingVertical: 2,
          paddingHorizontal: 6,
          borderWidth: 1,
          alignSelf: 'flex-start',
          backgroundColor,
          borderColor,
        },
        style,
      ]}
    >
      <Mono size="xs" weight="medium" color={textColor}>
        {label ?? children}
      </Mono>
    </View>
  );
}
