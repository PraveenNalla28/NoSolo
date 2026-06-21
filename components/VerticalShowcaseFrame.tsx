import { StyleSheet, View, type ViewStyle } from 'react-native';
import { VERTICAL_ASPECT } from '@/constants/showcase';
import { colors, radii } from '@/constants/theme';

type VerticalShowcaseFrameProps = {
  children: React.ReactNode;
  style?: ViewStyle;
  /** Fill parent height (open-call thumbnail) vs full width (profile). */
  fit?: 'width' | 'height';
};

export function VerticalShowcaseFrame({
  children,
  style,
  fit = 'width',
}: VerticalShowcaseFrameProps) {
  return (
    <View
      style={[
        styles.outer,
        fit === 'height' ? styles.outerFitHeight : styles.outerFitWidth,
        style,
      ]}
    >
      <View style={styles.inner}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  outer: {
    overflow: 'hidden',
    borderRadius: radii.card,
    borderWidth: StyleSheet.hairlineWidth + 0.5,
    borderColor: colors.glassBorder,
    backgroundColor: 'rgba(0, 0, 0, 0.22)',
  },
  outerFitWidth: {
    width: '100%',
    aspectRatio: VERTICAL_ASPECT,
  },
  outerFitHeight: {
    height: '100%',
    aspectRatio: VERTICAL_ASPECT,
    alignSelf: 'center',
    maxWidth: '100%',
  },
  inner: {
    flex: 1,
    overflow: 'hidden',
    position: 'relative',
  },
});
