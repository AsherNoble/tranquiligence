import { ReactNode } from 'react';
import { View, ViewStyle, StyleProp } from 'react-native';
import { Mono } from '@/components/Text';
import { colors } from '@/theme/colors';
import { FontSize } from '@/theme/typography';

export interface CardProps {
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
  borderColor?: string;
  accentColor?: string;
}

/**
 * Sharp-cornered container, optionally carrying a left accent bar. Callers can
 * override anything via `style`, which is merged last.
 */
export function Card({
  children,
  style,
  borderColor = colors.border,
  accentColor,
}: CardProps) {
  return (
    <View
      style={[
        {
          backgroundColor: colors.card,
          borderWidth: 1,
          borderColor,
          borderRadius: 0,
        },
        accentColor
          ? { borderLeftWidth: 4, borderLeftColor: accentColor }
          : null,
        style,
      ]}
    >
      {children}
    </View>
  );
}

export interface CardHeaderProps {
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
}

export function CardHeader({ children, style }: CardHeaderProps) {
  return (
    <View
      style={[
        {
          paddingHorizontal: 14,
          paddingTop: 14,
          paddingBottom: 8,
          gap: 4,
        },
        style,
      ]}
    >
      {children}
    </View>
  );
}

export interface CardTitleProps {
  children: ReactNode;
  color?: string;
  size?: FontSize;
  style?: StyleProp<ViewStyle>;
}

export function CardTitle({
  children,
  color = colors.cardForeground,
  size = 'sm',
  style,
}: CardTitleProps) {
  return (
    <Mono color={color} size={size} weight="semibold" style={style}>
      {children}
    </Mono>
  );
}

export interface CardDescriptionProps {
  children: ReactNode;
  color?: string;
  size?: FontSize;
  style?: StyleProp<ViewStyle>;
}

export function CardDescription({
  children,
  color = colors.muted,
  size = 'xs',
  style,
}: CardDescriptionProps) {
  return (
    <Mono color={color} size={size} style={style}>
      {children}
    </Mono>
  );
}

export interface CardContentProps {
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
}

export function CardContent({ children, style }: CardContentProps) {
  return (
    <View
      style={[
        {
          paddingHorizontal: 14,
          paddingBottom: 14,
          gap: 8,
        },
        style,
      ]}
    >
      {children}
    </View>
  );
}
