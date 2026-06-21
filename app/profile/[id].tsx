import { Ionicons } from '@expo/vector-icons';
import { Href, useLocalSearchParams, useRouter } from 'expo-router';
import { useCallback, useEffect, useRef, useState } from 'react';
import {
  Image,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AppBackground } from '@/components/AppBackground';
import { CreatorShowcaseLoop } from '@/components/CreatorShowcaseLoop';
import { VerticalShowcaseFrame } from '@/components/VerticalShowcaseFrame';
import { CURRENT_USER_ID } from '@/constants/currentUser';
import {
  SHOWCASE_PROFILE_IDLE_OPACITY,
  SHOWCASE_PROFILE_SCRIM_OPACITY,
  SHOWCASE_PROFILE_VISIBLE_RATIO,
} from '@/constants/showcase';
import { colors, radii, spacing } from '@/constants/theme';
import { useShowcase } from '@/context/ShowcaseContext';
import { getProfileById, getSocialIcon } from '@/data/mockProfiles';

function GlassCard({
  children,
  style,
}: {
  children: React.ReactNode;
  style?: object;
}) {
  return <View style={[styles.glassCard, style]}>{children}</View>;
}

export default function ProfileScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { height: windowHeight } = useWindowDimensions();
  const { resolveShowcase } = useShowcase();
  const profile = getProfileById(id ?? '');
  const isOwnProfile = id === CURRENT_USER_ID;
  const showcase = profile
    ? resolveShowcase(profile.id, profile.showcase)
    : null;
  const [avatarPreviewOpen, setAvatarPreviewOpen] = useState(false);
  const [loopActive, setLoopActive] = useState(false);
  const showcaseRef = useRef<View>(null);
  const loopActiveRef = useRef(false);
  const loopProgress = useSharedValue(0);

  const setShowcaseActive = useCallback(
    (active: boolean) => {
      if (loopActiveRef.current === active) return;
      loopActiveRef.current = active;
      setLoopActive(active);
      loopProgress.value = withTiming(active ? 1 : 0, { duration: 380 });
    },
    [loopProgress],
  );

  const updateShowcaseVisibility = useCallback(() => {
    showcaseRef.current?.measureInWindow((_x, y, _width, height) => {
      if (height <= 0) return;

      const visibleTop = Math.max(y, 0);
      const visibleBottom = Math.min(y + height, windowHeight);
      const visibleHeight = Math.max(0, visibleBottom - visibleTop);
      const visibleRatio = visibleHeight / height;
      const centerY = y + height / 2;
      const minCenter = windowHeight * 0.22;
      const maxCenter = windowHeight * 0.88;
      const scrollCutoff = windowHeight * 0.72;

      const centerInFocusBand = centerY > minCenter && centerY < maxCenter;
      const scrolledIntoView = y < scrollCutoff;
      const active =
        scrolledIntoView &&
        centerInFocusBand &&
        visibleRatio >= SHOWCASE_PROFILE_VISIBLE_RATIO;

      setShowcaseActive(active);
    });
  }, [setShowcaseActive, windowHeight]);

  useEffect(() => {
    if (!showcase) return;
    loopActiveRef.current = false;
    loopProgress.value = 0;
    setLoopActive(false);
    const timer = setTimeout(updateShowcaseVisibility, 120);
    return () => clearTimeout(timer);
  }, [showcase, loopProgress, updateShowcaseVisibility]);

  const showcaseFadeStyle = useAnimatedStyle(() => ({
    opacity:
      SHOWCASE_PROFILE_IDLE_OPACITY +
      loopProgress.value * (1 - SHOWCASE_PROFILE_IDLE_OPACITY),
  }));

  const showcaseScrimStyle = useAnimatedStyle(() => ({
    opacity: (1 - loopProgress.value) * SHOWCASE_PROFILE_SCRIM_OPACITY,
  }));

  if (!profile) {
    return (
      <View style={styles.screen}>
        <AppBackground />
        <View style={[styles.notFound, { paddingTop: insets.top + 40 }]}>
          <Text style={styles.notFoundText}>Profile not found</Text>
          <Pressable onPress={() => router.back()}>
            <Text style={styles.backLink}>Go back</Text>
          </Pressable>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.screen}>
      <AppBackground />

      <ScrollView
        showsVerticalScrollIndicator={false}
        scrollEventThrottle={16}
        onScroll={updateShowcaseVisibility}
        contentContainerStyle={{
          paddingTop: insets.top + spacing.sm,
          paddingBottom: insets.bottom + spacing.xl,
        }}
      >
        <View style={styles.topBar}>
          <Pressable
            onPress={() => router.back()}
            style={({ pressed }) => [
              styles.iconButton,
              pressed && styles.pressed,
            ]}
          >
            <Ionicons name="chevron-back" size={22} color={colors.white} />
          </Pressable>
          {isOwnProfile ? (
            <Pressable
              onPress={() => router.push('/profile/edit-showcase' as Href)}
              style={({ pressed }) => [
                styles.editProfileButton,
                pressed && styles.pressed,
              ]}
            >
              <Text style={styles.editProfileText}>Edit profile</Text>
            </Pressable>
          ) : null}
        </View>

        <View style={styles.profileMeta}>
          <Pressable
            onPress={() => setAvatarPreviewOpen(true)}
            style={({ pressed }) => [pressed && styles.pressed]}
          >
            <View style={styles.avatarWrap}>
              <Image source={{ uri: profile.avatar }} style={styles.avatar} />
              {profile.verified ? (
                <View style={styles.starBadge}>
                  <Ionicons name="star" size={12} color="#0A0A0B" />
                </View>
              ) : null}
            </View>
          </Pressable>

          <Text style={styles.name}>{profile.name}</Text>
          <Text style={styles.role}>{profile.role}</Text>
        </View>

        <View style={styles.content}>
          <Text style={styles.cardHeading}>About</Text>
          <GlassCard style={styles.aboutCard}>
            {profile.about.map((row, index) => (
              <View
                key={row.label}
                style={[
                  styles.aboutRow,
                  index < profile.about.length - 1 && styles.aboutRowBorder,
                ]}
              >
                <View style={styles.aboutLeft}>
                  <Ionicons
                    name={row.icon}
                    size={18}
                    color={colors.textSecondary}
                  />
                  <Text style={styles.aboutLabel}>{row.label}</Text>
                </View>
                {row.tag ? (
                  <View style={styles.aboutTag}>
                    <Text style={styles.aboutTagText}>{row.tag}</Text>
                  </View>
                ) : (
                  <Text style={styles.aboutValue}>{row.value}</Text>
                )}
              </View>
            ))}
          </GlassCard>

          <Text style={styles.cardHeading}>Socials</Text>
          <GlassCard style={styles.socialsCard}>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.socialsRow}
            >
              {profile.socials.map((social) => (
                <Pressable
                  key={social.handle}
                  style={({ pressed }) => [
                    styles.socialChip,
                    pressed && styles.pressed,
                  ]}
                >
                  <Ionicons
                    name={getSocialIcon(social.platform)}
                    size={16}
                    color={colors.textPrimary}
                  />
                  <Text style={styles.socialHandle}>{social.handle}</Text>
                </Pressable>
              ))}
            </ScrollView>
          </GlassCard>

          {showcase ? (
            <View
              ref={showcaseRef}
              onLayout={updateShowcaseVisibility}
              collapsable={false}
            >
              <Pressable
                disabled={!isOwnProfile}
                onPress={() =>
                  isOwnProfile
                    ? router.push('/profile/edit-showcase' as Href)
                    : undefined
                }
                style={({ pressed }) => [
                  isOwnProfile && pressed && styles.pressed,
                ]}
              >
                <Animated.View style={showcaseFadeStyle}>
                  <VerticalShowcaseFrame>
                    <CreatorShowcaseLoop
                      showcase={showcase}
                      isActive={loopActive}
                      showBadge
                    />
                    <Animated.View
                      pointerEvents="none"
                      style={[styles.showcaseScrim, showcaseScrimStyle]}
                    />
                  </VerticalShowcaseFrame>
                </Animated.View>
                {isOwnProfile ? (
                  <Text style={styles.updateLoopHint}>
                    Tap to update showcase loop
                  </Text>
                ) : null}
              </Pressable>
            </View>
          ) : null}
        </View>
      </ScrollView>

      <Modal
        visible={avatarPreviewOpen}
        transparent
        animationType="fade"
        onRequestClose={() => setAvatarPreviewOpen(false)}
      >
        <Pressable
          style={styles.avatarModalBackdrop}
          onPress={() => setAvatarPreviewOpen(false)}
        >
          <Pressable onPress={() => undefined}>
            <Image
              source={{ uri: profile.avatar }}
              style={styles.avatarFull}
            />
          </Pressable>
          <Pressable
            onPress={() => setAvatarPreviewOpen(false)}
            style={styles.avatarModalClose}
          >
            <Ionicons name="close" size={22} color={colors.white} />
          </Pressable>
        </Pressable>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.backgroundBaseBottom,
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.xl,
  },
  iconButton: {
    width: 44,
    height: 44,
    borderRadius: radii.icon,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: StyleSheet.hairlineWidth + 0.5,
    borderColor: colors.glassBorder,
    backgroundColor: 'rgba(255, 255, 255, 0.07)',
  },
  editProfileButton: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm + 2,
    borderRadius: radii.pill,
    borderWidth: StyleSheet.hairlineWidth + 0.5,
    borderColor: colors.glassBorder,
    backgroundColor: 'rgba(255, 255, 255, 0.07)',
  },
  editProfileText: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.textPrimary,
    letterSpacing: -0.1,
  },
  profileMeta: {
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.xl,
    gap: spacing.xs,
  },
  avatarWrap: {
    position: 'relative',
  },
  avatar: {
    width: 104,
    height: 104,
    borderRadius: 52,
    borderWidth: 2,
    borderColor: colors.glassBorder,
  },
  starBadge: {
    position: 'absolute',
    right: 2,
    bottom: 4,
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.accent,
    borderWidth: 2,
    borderColor: colors.backgroundBaseBottom,
  },
  name: {
    fontSize: 28,
    fontWeight: '700',
    letterSpacing: -0.5,
    color: colors.textPrimary,
    marginTop: spacing.md,
  },
  role: {
    fontSize: 14,
    color: colors.textSecondary,
  },
  content: {
    paddingHorizontal: spacing.lg,
    gap: spacing.md,
  },
  updateLoopHint: {
    marginTop: spacing.sm,
    textAlign: 'center',
    fontSize: 12,
    color: colors.textMuted,
  },
  showcaseScrim: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: '#000',
    zIndex: 2,
  },
  cardHeading: {
    fontSize: 17,
    fontWeight: '600',
    color: colors.textPrimary,
    marginTop: spacing.sm,
  },
  glassCard: {
    borderRadius: radii.card,
    borderWidth: StyleSheet.hairlineWidth + 0.5,
    borderColor: colors.glassBorder,
    backgroundColor: 'rgba(255, 255, 255, 0.07)',
    padding: spacing.lg,
  },
  socialsCard: {
    paddingVertical: spacing.md,
  },
  socialsRow: {
    gap: spacing.sm,
  },
  socialChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: radii.pill,
    borderWidth: StyleSheet.hairlineWidth + 0.5,
    borderColor: colors.glassBorder,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
  },
  socialHandle: {
    fontSize: 13,
    fontWeight: '500',
    color: colors.textPrimary,
  },
  aboutCard: {
    paddingVertical: spacing.sm,
  },
  aboutRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 14,
    gap: spacing.md,
  },
  aboutRowBorder: {
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.glassBorderSoft,
  },
  aboutLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    flex: 1,
  },
  aboutLabel: {
    fontSize: 14,
    color: colors.textSecondary,
    flex: 1,
  },
  aboutValue: {
    fontSize: 14,
    fontWeight: '500',
    color: colors.textPrimary,
    textAlign: 'right',
    flexShrink: 1,
  },
  aboutTag: {
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: radii.pill,
    backgroundColor: 'rgba(200, 240, 40, 0.12)',
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: 'rgba(200, 240, 40, 0.28)',
  },
  aboutTagText: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.accent,
  },
  avatarModalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.92)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.lg,
  },
  avatarFull: {
    width: 320,
    height: 320,
    borderRadius: radii.card,
    borderWidth: 1,
    borderColor: colors.glassBorder,
  },
  avatarModalClose: {
    position: 'absolute',
    top: 56,
    right: spacing.lg,
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.12)',
  },
  pressed: {
    opacity: 0.88,
    transform: [{ scale: 0.98 }],
  },
  notFound: {
    flex: 1,
    alignItems: 'center',
  },
  notFoundText: {
    color: colors.textSecondary,
    fontSize: 16,
  },
  backLink: {
    marginTop: spacing.md,
    color: colors.accent,
    fontWeight: '600',
  },
});
