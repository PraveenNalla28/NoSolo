import { Ionicons } from '@expo/vector-icons';
import { Href, useLocalSearchParams, useRouter } from 'expo-router';
import {
  Image,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ReferenceHero } from '@/components/ReferenceHero';
import { AppBackground } from '@/components/AppBackground';
import { colors, radii, spacing } from '@/constants/theme';
import { getOpenCallById } from '@/data/mockOpenCalls';

function SectionHeader({ title }: { title: string }) {
  return (
    <View style={styles.sectionHeader}>
      <Ionicons name="sparkles" size={16} color={colors.accent} />
      <Text style={styles.sectionTitle}>{title}</Text>
    </View>
  );
}

function GlassCard({
  children,
  style,
}: {
  children: React.ReactNode;
  style?: object;
}) {
  return <View style={[styles.glassCard, style]}>{children}</View>;
}

export default function OpenCallDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const openCall = getOpenCallById(id ?? '');

  if (!openCall) {
    return (
      <View style={styles.screen}>
        <AppBackground />
        <View style={[styles.notFound, { paddingTop: insets.top + 40 }]}>
          <Text style={styles.notFoundText}>Open call not found</Text>
          <Pressable onPress={() => router.back()} style={styles.backLink}>
            <Text style={styles.backLinkText}>Go back</Text>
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
        contentContainerStyle={[
          styles.scrollContent,
          {
            paddingTop: insets.top + spacing.md,
            paddingBottom: insets.bottom + 130,
          },
        ]}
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
          <Pressable
            style={({ pressed }) => [
              styles.iconButton,
              pressed && styles.pressed,
            ]}
          >
            <Ionicons
              name="ellipsis-vertical"
              size={20}
              color={colors.white}
            />
          </Pressable>
        </View>

        <ReferenceHero
          reference={openCall.reference}
          tag={openCall.tag}
          fallbackTitle={openCall.title}
          description={openCall.description}
        />

        <View style={styles.section}>
          <SectionHeader title="What to expect" />
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.expectationsRow}
          >
            {openCall.expectations.map((item) => (
              <View
                key={item.label}
                style={[styles.expectationCard, { backgroundColor: item.tint }]}
              >
                <View style={styles.expectationIconWrap}>
                  <Ionicons name={item.icon} size={22} color={colors.accent} />
                </View>
                <Text style={styles.expectationLabel}>{item.label}</Text>
              </View>
            ))}
          </ScrollView>
        </View>

        <View style={styles.section}>
          <SectionHeader title="Shoot preferences" />
          <View style={styles.preferencesWrap}>
            {openCall.shootPreferences.map((pref) => (
              <View key={pref.label} style={styles.preferenceChip}>
                <Ionicons
                  name={pref.icon}
                  size={14}
                  color={colors.textSecondary}
                />
                <Text style={styles.preferenceLabel}>{pref.label}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <SectionHeader title="When we shoot" />
          <GlassCard style={styles.whenCard}>
            <View style={styles.whenLeft}>
              <View style={styles.whenIconWrap}>
                <Ionicons
                  name="calendar-outline"
                  size={20}
                  color={colors.accent}
                />
              </View>
              <View>
                <Text style={styles.whenPrimary}>
                  {openCall.whenWeShoot.primary}
                </Text>
                <Text style={styles.whenSecondary}>
                  {openCall.whenWeShoot.secondary}
                </Text>
              </View>
            </View>
            <Ionicons name="sunny-outline" size={22} color={colors.accent} />
          </GlassCard>
        </View>

        <View style={styles.section}>
          <SectionHeader title="Hosted by" />
          <GlassCard style={styles.hostCard}>
            <Pressable
              onPress={() =>
                router.push(`/profile/${openCall.host.id}` as Href)
              }
              style={({ pressed }) => [pressed && styles.pressed]}
            >
              <View style={styles.hostRow}>
                <Image
                  source={{ uri: openCall.host.avatar }}
                  style={styles.hostAvatar}
                />
                <View style={styles.hostInfo}>
                  <View style={styles.hostNameRow}>
                    <Text style={styles.hostName}>{openCall.host.name}</Text>
                    {openCall.host.verified ? (
                      <Ionicons
                        name="checkmark-circle"
                        size={16}
                        color={colors.accent}
                      />
                    ) : null}
                  </View>
                  <View style={styles.hostRoleBadge}>
                    <Text style={styles.hostRole}>{openCall.host.role}</Text>
                  </View>
                </View>
                <View style={styles.hostArrow}>
                  <Ionicons
                    name="arrow-forward"
                    size={18}
                    color={colors.textPrimary}
                  />
                </View>
              </View>
              <View style={styles.hostHint}>
                <Ionicons name="sparkles" size={12} color={colors.textMuted} />
                <Text style={styles.hostHintText}>Tap to view full profile</Text>
              </View>
            </Pressable>
          </GlassCard>
        </View>
      </ScrollView>

      <View
        style={[
          styles.bottomBar,
          { paddingBottom: insets.bottom + spacing.sm },
        ]}
      >
        <View style={styles.bottomActions}>
          <Pressable
            style={({ pressed }) => [
              styles.heartButton,
              pressed && styles.pressed,
            ]}
          >
            <Ionicons name="heart-outline" size={22} color={colors.white} />
          </Pressable>

          <Pressable
            style={({ pressed }) => [
              styles.interestButton,
              pressed && styles.pressed,
            ]}
          >
            <Text style={styles.interestLabel}>I'm Interested</Text>
            <Ionicons name="sparkles" size={16} color="#0A0A0B" />
          </Pressable>
        </View>

        <View style={styles.privacyRow}>
          <Ionicons
            name="lock-closed-outline"
            size={12}
            color={colors.textMuted}
          />
          <Text style={styles.privacyText}>
            Your interest is private until accepted
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.backgroundBaseBottom,
  },
  scrollContent: {
    paddingHorizontal: spacing.lg,
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.lg,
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
  pressed: {
    opacity: 0.85,
    transform: [{ scale: 0.97 }],
  },
  section: {
    marginBottom: spacing.xl,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: spacing.md,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '600',
    letterSpacing: -0.2,
    color: colors.textPrimary,
  },
  expectationsRow: {
    gap: spacing.sm,
    paddingRight: spacing.lg,
  },
  expectationCard: {
    width: 118,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.sm,
    borderRadius: 20,
    alignItems: 'center',
    gap: spacing.sm,
    borderWidth: StyleSheet.hairlineWidth + 0.5,
    borderColor: colors.glassBorderSoft,
  },
  expectationIconWrap: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.06)',
  },
  expectationLabel: {
    fontSize: 12,
    fontWeight: '500',
    textAlign: 'center',
    lineHeight: 16,
    color: colors.textPrimary,
  },
  preferencesWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  preferenceChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: radii.pill,
    borderWidth: StyleSheet.hairlineWidth + 0.5,
    borderColor: colors.glassBorder,
    backgroundColor: 'rgba(255, 255, 255, 0.06)',
  },
  preferenceLabel: {
    fontSize: 12,
    fontWeight: '500',
    color: colors.textSecondary,
  },
  glassCard: {
    borderRadius: radii.card,
    borderWidth: StyleSheet.hairlineWidth + 0.5,
    borderColor: colors.glassBorder,
    backgroundColor: 'rgba(255, 255, 255, 0.07)',
    padding: spacing.lg,
  },
  whenCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  whenLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  whenIconWrap: {
    width: 44,
    height: 44,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(200, 240, 40, 0.1)',
  },
  whenPrimary: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  whenSecondary: {
    fontSize: 13,
    marginTop: 2,
    color: colors.textSecondary,
  },
  hostCard: {
    gap: spacing.md,
  },
  hostRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  hostAvatar: {
    width: 52,
    height: 52,
    borderRadius: 26,
    borderWidth: 1.5,
    borderColor: colors.glassBorder,
  },
  hostInfo: {
    flex: 1,
    gap: 6,
  },
  hostNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  hostName: {
    fontSize: 17,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  hostRoleBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: radii.pill,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
  },
  hostRole: {
    fontSize: 12,
    fontWeight: '500',
    color: colors.textSecondary,
  },
  hostArrow: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: StyleSheet.hairlineWidth + 0.5,
    borderColor: colors.glassBorder,
    backgroundColor: 'rgba(255, 255, 255, 0.06)',
  },
  hostHint: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  hostHintText: {
    fontSize: 12,
    color: colors.textMuted,
  },
  bottomBar: {
    position: 'absolute',
    left: spacing.lg,
    right: spacing.lg,
    bottom: 0,
    gap: spacing.sm,
    paddingTop: spacing.md,
    backgroundColor: 'transparent',
  },
  bottomActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  heartButton: {
    width: 52,
    height: 52,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: StyleSheet.hairlineWidth + 0.5,
    borderColor: colors.glassBorder,
    backgroundColor: 'rgba(255, 255, 255, 0.07)',
  },
  interestButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    height: 52,
    borderRadius: 16,
    backgroundColor: colors.accent,
    ...Platform.select({
      ios: {
        shadowColor: colors.accent,
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.4,
        shadowRadius: 12,
      },
      default: {},
    }),
  },
  interestLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#0A0A0B',
  },
  privacyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingBottom: spacing.xs,
  },
  privacyText: {
    fontSize: 11,
    color: colors.textMuted,
  },
  notFound: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
  },
  notFoundText: {
    fontSize: 16,
    color: colors.textSecondary,
  },
  backLink: {
    marginTop: spacing.md,
    padding: spacing.md,
  },
  backLinkText: {
    fontSize: 14,
    color: colors.accent,
    fontWeight: '600',
  },
});
