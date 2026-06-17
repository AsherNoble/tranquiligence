/**
 * Tokyo Night palette — ported verbatim from the Figma Make export
 * (design-reference/src/styles/theme.css). The whole app is a terminal/IDE
 * aesthetic, so colors double as "syntax highlighting".
 */
export const colors = {
  // Surfaces
  background: '#1a1b26',
  card: '#16161e',
  secondary: '#292e42',
  inputBackground: '#24283b',

  // Text
  foreground: '#a9b1d6',
  cardForeground: '#c0caf5',
  muted: '#565f89', // comments / de-emphasized

  // Lines
  border: '#414868',

  // Syntax / accent colors
  blue: '#7aa2f7', // primary
  cyan: '#7dcfff', // accent
  green: '#9ece6a',
  purple: '#bb9af7',
  yellow: '#e0af68',
  orange: '#ff9e64',
  red: '#f7768e', // destructive
} as const;

export type ColorName = keyof typeof colors;

// Semantic aliases used across screens
export const semantic = {
  primary: colors.blue,
  accent: colors.cyan,
  success: colors.green,
  warning: colors.yellow,
  danger: colors.red,
  onAccent: colors.background, // text drawn on a filled accent
} as const;
