import { View } from 'react-native';
import { Mono } from '@/components/Text';
import { colors } from '@/theme/colors';

export interface BarChartDatum {
  label: string;
  value: number;
}

export interface BarChartProps {
  data: BarChartDatum[];
  color?: string;
  height?: number;
  horizontal?: boolean;
  valueSuffix?: string;
}

/**
 * Dependency-free bar chart built from <View>+<Mono> only (recharts is web-only
 * and forbidden). Supports vertical and horizontal layouts.
 */
export function BarChart({
  data,
  color = colors.blue,
  height = 200,
  horizontal = false,
  valueSuffix,
}: BarChartProps) {
  const isEmpty = data.length === 0 || data.every((d) => d.value === 0);
  if (isEmpty) {
    return (
      <Mono size="xs" color={colors.muted}>
        // no data yet
      </Mono>
    );
  }

  const max = Math.max(...data.map((d) => d.value), 1);
  const suffix = valueSuffix ?? '';

  if (horizontal) {
    return (
      <View style={{ flexDirection: 'column', gap: 6 }}>
        {data.map((d, i) => (
          <View
            key={i}
            style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}
          >
            <Mono
              size="xs"
              color={colors.muted}
              numberOfLines={1}
              style={{ width: 120 }}
            >
              {d.label}
            </Mono>
            <View style={{ flex: 1 }}>
              <View
                style={{
                  height: 16,
                  width: `${(d.value / max) * 100}%`,
                  backgroundColor: color,
                  borderRadius: 0,
                }}
              />
            </View>
            <Mono size="xs" color={colors.foreground}>
              {d.value + suffix}
            </Mono>
          </View>
        ))}
      </View>
    );
  }

  return (
    <View>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'flex-end',
          height,
          gap: 3,
        }}
      >
        {data.map((d, i) => {
          const barHeight =
            d.value > 0
              ? Math.max(Math.round((d.value / max) * (height - 18)), 2)
              : 0;
          const showLabel = data.length <= 8 || i % 2 === 0;
          return (
            <View
              key={i}
              style={{
                flex: 1,
                justifyContent: 'flex-end',
                alignItems: 'center',
              }}
            >
              <View
                style={{
                  height: barHeight,
                  width: '70%',
                  backgroundColor: color,
                  borderRadius: 0,
                }}
              />
              <Mono size="xs" color={colors.muted} numberOfLines={1}>
                {showLabel ? d.label : ''}
              </Mono>
            </View>
          );
        })}
      </View>
      <View style={{ borderBottomWidth: 1, borderColor: colors.border }} />
    </View>
  );
}
