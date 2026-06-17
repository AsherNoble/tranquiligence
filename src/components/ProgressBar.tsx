import { View, ViewStyle, StyleProp } from 'react-native';
import { colors } from '@/theme/colors';

export interface ProgressBarProps {
  value: number;
  color?: string;
  trackColor?: string;
  height?: number;
  style?: StyleProp<ViewStyle>;
}

/**
 * Thin progress track. Sharp corners (borderRadius 0) per the IDE aesthetic;
 * the inner fill width is the clamped percentage of `value`.
 */
export function ProgressBar({
  value,
  color = colors.blue,
  trackColor = colors.secondary,
  height = 6,
  style,
}: ProgressBarProps) {
  const pct = Math.max(0, Math.min(100, value));

  return (
    <View
      style={[
        {
          width: '100%',
          height,
          backgroundColor: trackColor,
          borderRadius: 0,
          overflow: 'hidden',
        },
        style,
      ]}
    >
      <View
        style={{
          height: '100%',
          backgroundColor: color,
          width: `${pct}%`,
        }}
      />
    </View>
  );
}
