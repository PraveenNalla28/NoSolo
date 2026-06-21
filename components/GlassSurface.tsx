import { BlurView } from 'expo-blur';
import { Platform, StyleSheet, View, ViewStyle } from 'react-native';
import { colors, radii } from '@/constants/theme';

type GlassVariant = 'card' | 'nav' | 'button';

type GlassSurfaceProps = {
  children: React.ReactNode;
  style?: ViewStyle;
  variant?: GlassVariant;
  borderRadius?: number;
};

const variantConfig: Record<
  GlassVariant,
  { backgroundColor: string; border: string; blur?: number }
> = {
  card: {
    backgroundColor: 'rgba(255, 255, 255, 0.07)',
    border: colors.glassBorder,
  },
  nav: {
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    border: colors.glassBorder,
    blur: 20,
  },
  button: {
    backgroundColor: 'rgba(255, 255, 255, 0.07)',
    border: colors.glassBorder,
    blur: 16,
  },
};

export function GlassSurface({
  children,
  style,
  variant = 'card',
  borderRadius = radii.card,
}: GlassSurfaceProps) {
  const config = variantConfig[variant];
  const useBlur = config.blur != null && Platform.OS === 'ios';

  return (
    <View
      style={[
        styles.wrapper,
        {
          borderRadius,
          borderColor: config.border,
          backgroundColor: useBlur ? 'transparent' : config.backgroundColor,
        },
        style,
      ]}
    >
      {useBlur ? (
        <>
          <BlurView
            intensity={config.blur}
            tint="default"
            style={StyleSheet.absoluteFill}
          />
          <View
            style={[
              StyleSheet.absoluteFill,
              { backgroundColor: config.backgroundColor },
            ]}
          />
        </>
      ) : null}

      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    overflow: 'hidden',
    borderWidth: StyleSheet.hairlineWidth + 0.5,
  },
});
