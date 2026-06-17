import { Platform } from 'react-native';

/**
 * The whole product is a terminal/IDE aesthetic, so everything is monospace.
 * Platform monospace ships for free and renders cleanly; swapping in
 * JetBrains Mono later (via @expo-google-fonts/jetbrains-mono) only requires
 * changing `fontFamily` here.
 */
export const fontFamily = Platform.select({
  ios: 'Menlo',
  android: 'monospace',
  default: 'monospace',
}) as string;

export const fontSizes = {
  xs: 11,
  sm: 13,
  base: 14,
  lg: 16,
  xl: 18,
  '2xl': 20,
  '3xl': 26,
  '7xl': 64,
} as const;

export type FontSize = keyof typeof fontSizes;

export const fontWeights = {
  normal: '400',
  medium: '500',
  semibold: '600',
  bold: '700',
} as const;

export type FontWeight = keyof typeof fontWeights;
