import { useEffect } from 'react';
import { Platform, StyleSheet, Text, View } from 'react-native';
import Animated, {
  interpolate,
  interpolateColor,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { CreatorShowcaseLoop } from '@/components/CreatorShowcaseLoop';
import { VerticalShowcaseFrame } from '@/components/VerticalShowcaseFrame';
import { colors, radii, spacing, typography } from '@/constants/theme';
import type { OpenCall } from '@/data/mockOpenCalls';
import type { ShowcaseMedia } from '@/types/showcase';

type OpenCallCardProps = {
  openCall: OpenCall;
  showcase: ShowcaseMedia;
  height?: number;
  isActive?: boolean;
};

const THUMBNAIL_RADIUS = 20;
const INACTIVE_OPACITY = 0.38;
const IS_IOS = Platform.OS === 'ios';

export function OpenCallCard({
  openCall,
  showcase,
  height,
  isActive = false,
}: OpenCallCardProps) {
  const progress = useSharedValue(isActive ? 1 : 0);

  useEffect(() => {
    progress.value = withTiming(isActive ? 1 : 0, { duration: 380 });
  }, [isActive, progress]);

  const containerStyle = useAnimatedStyle(() => ({
    opacity: interpolate(progress.value, [0, 1], [INACTIVE_OPACITY, 1]),
  }));

  const haloStyle = useAnimatedStyle(() => ({
    opacity: interpolate(progress.value, [0, 1], [0, 1]),
  }));

  const cardStyle = useAnimatedStyle(() => ({
    borderColor: interpolateColor(
      progress.value,
      [0, 1],
      [colors.glassBorder, 'rgba(200, 240, 40, 0.9)'],
    ),
    borderWidth: interpolate(progress.value, [0, 1], [0.5, 1.5]),
  }));

  const cardShadowStyle = useAnimatedStyle(() => ({
    shadowOpacity: interpolate(progress.value, [0, 1], [0.06, 0.7]),
    shadowRadius: interpolate(progress.value, [0, 1], [8, 20]),
  }));

  const thumbnailStyle = useAnimatedStyle(() => ({
    borderColor: interpolateColor(
      progress.value,
      [0, 1],
      [colors.glassBorderSoft, 'rgba(200, 240, 40, 0.5)'],
    ),
  }));

  return (
    <Animated.View style={[styles.container, containerStyle]}>
      <Animated.View style={[styles.halo, haloStyle]} pointerEvents="none" />

      <Animated.View
        style={[
          styles.card,
          height != null && { height },
          cardStyle,
          IS_IOS && styles.cardGlow,
          IS_IOS && cardShadowStyle,
        ]}
      >
        <View style={styles.thumbnailSlot}>
          <VerticalShowcaseFrame fit="height">
            <Animated.View style={[styles.thumbnailContainer, thumbnailStyle]}>
              <CreatorShowcaseLoop showcase={showcase} isActive={isActive} />
            </Animated.View>
          </VerticalShowcaseFrame>
        </View>

        <View style={styles.content}>
          <Text style={styles.title} numberOfLines={6}>
            {openCall.title}
          </Text>
        </View>
      </Animated.View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  halo: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: radii.card + 5,
    borderWidth: 1,
    borderColor: 'rgba(200, 240, 40, 0.55)',
    backgroundColor: 'rgba(200, 240, 40, 0.06)',
    ...Platform.select({
      ios: {
        shadowColor: colors.accent,
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.85,
        shadowRadius: 16,
      },
      default: {},
    }),
  },
  card: {
    flexDirection: 'row',
    alignItems: 'stretch',
    padding: spacing.md,
    borderRadius: radii.card,
    backgroundColor: 'rgba(255, 255, 255, 0.07)',
  },
  cardGlow: {
    shadowColor: colors.accent,
    shadowOffset: { width: 0, height: 0 },
  },
  thumbnailSlot: {
    width: '35%',
    paddingRight: spacing.sm,
    justifyContent: 'center',
  },
  thumbnailContainer: {
    flex: 1,
    borderRadius: THUMBNAIL_RADIUS,
    overflow: 'hidden',
    borderWidth: StyleSheet.hairlineWidth + 0.5,
    backgroundColor: 'rgba(0, 0, 0, 0.18)',
  },
  content: {
    flex: 1,
    paddingLeft: spacing.sm,
    paddingRight: spacing.xs,
    justifyContent: 'center',
  },
  title: {
    ...typography.cardTitle,
    color: colors.textPrimary,
    lineHeight: 20,
  },
});
