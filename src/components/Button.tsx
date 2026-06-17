import { ReactNode } from 'react';
import {
  Pressable,
  PressableProps,
  StyleProp,
  ViewStyle,
} from 'react-native';
import { Mono } from '@/components/Text';
import { colors } from '@/theme/colors';

type ButtonVariant = 'default' | 'secondary' | 'outline' | 'ghost';
type ButtonSize = 'sm' | 'default' | 'icon';

export interface ButtonProps {
  onPress?: PressableProps['onPress'];
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  disabled?: boolean;
  children?: ReactNode;
  title?: string;
  textColor?: string;
  style?: StyleProp<ViewStyle>;
}

const variantStyles: Record<
  ButtonVariant,
  { container: ViewStyle; textColor: string }
> = {
  default: {
    container: { backgroundColor: colors.blue },
    textColor: colors.background,
  },
  secondary: {
    container: { backgroundColor: colors.secondary },
    textColor: colors.cardForeground,
  },
  outline: {
    container: {
      backgroundColor: 'transparent',
      borderWidth: 1,
      borderColor: colors.border,
    },
    textColor: colors.foreground,
  },
  ghost: {
    container: { backgroundColor: 'transparent' },
    textColor: colors.foreground,
  },
};

const sizeStyles: Record<ButtonSize, ViewStyle> = {
  sm: { paddingVertical: 8, paddingHorizontal: 12 },
  default: { paddingVertical: 10, paddingHorizontal: 16 },
  icon: { width: 36, height: 36, padding: 0 },
};

export function Button({
  onPress,
  variant = 'default',
  size = 'default',
  fullWidth,
  disabled,
  children,
  title,
  textColor,
  style,
}: ButtonProps) {
  const variantStyle = variantStyles[variant];
  const resolvedTextColor = textColor ?? variantStyle.textColor;

  return (
    <Pressable
      onPress={disabled ? undefined : onPress}
      disabled={disabled}
      style={({ pressed }) => [
        {
          borderRadius: 0,
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 8,
        },
        variantStyle.container,
        sizeStyles[size],
        fullWidth && { alignSelf: 'stretch' },
        disabled && { opacity: 0.5 },
        !disabled && pressed && { opacity: 0.7 },
        style,
      ]}
    >
      {children ?? (
        <Mono size="xs" weight="medium" color={resolvedTextColor}>
          {title}
        </Mono>
      )}
    </Pressable>
  );
}
