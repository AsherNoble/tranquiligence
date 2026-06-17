import { Text as RNText, TextProps } from 'react-native';
import { colors } from '@/theme/colors';
import {
  fontFamily,
  fontSizes,
  fontWeights,
  FontSize,
  FontWeight,
} from '@/theme/typography';

export interface MonoProps extends TextProps {
  size?: FontSize;
  color?: string;
  weight?: FontWeight;
  italic?: boolean;
}

/**
 * Base monospace text. Everything visible in the app uses this so the terminal
 * look stays consistent. Defaults: 14px, normal weight, foreground color.
 */
export function Mono({
  size = 'base',
  color = colors.foreground,
  weight = 'normal',
  italic = false,
  style,
  ...rest
}: MonoProps) {
  return (
    <RNText
      {...rest}
      style={[
        {
          fontFamily,
          fontSize: fontSizes[size],
          color,
          fontWeight: fontWeights[weight],
          fontStyle: italic ? 'italic' : 'normal',
        },
        style,
      ]}
    />
  );
}
