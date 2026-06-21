import { Ionicons } from '@expo/vector-icons';
import * as Linking from 'expo-linking';
import {
  ActivityIndicator,
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useReferenceMetadata } from '@/hooks/useReferenceMetadata';
import { colors, radii, spacing } from '@/constants/theme';
import type { OpenCallReference } from '@/utils/referenceLink';
import {
  buildReferenceOpenUrl,
  getClipInfo,
  PLATFORM_CONFIG,
  shortenUrl,
} from '@/utils/referenceLink';

type ReferenceHeroProps = {
  reference: OpenCallReference;
  tag: string;
  fallbackTitle: string;
  description: string;
};

export function ReferenceHero({
  reference,
  tag,
  fallbackTitle,
  description,
}: ReferenceHeroProps) {
  const { metadata, loading, platform } = useReferenceMetadata(reference.url);
  const platformConfig = PLATFORM_CONFIG[platform];
  const clipInfo = getClipInfo(
    reference.clipStartSeconds,
    reference.clipEndSeconds,
  );

  const displayTitle = metadata?.title ?? fallbackTitle;
  const hasThumbnail = Boolean(metadata?.thumbnailUrl);
  const openUrl = buildReferenceOpenUrl(
    reference.url,
    platform,
    reference.clipStartSeconds,
  );

  const handleOpen = () => {
    Linking.openURL(openUrl);
  };

  return (
    <View style={styles.hero}>
      <View style={styles.heroText}>
        <View style={styles.tagRow}>
          <Ionicons name="sparkles" size={12} color={colors.accent} />
          <Text style={styles.tag}>{tag.toUpperCase()}</Text>
        </View>

        <Text style={styles.heroTitle} numberOfLines={3}>
          {loading && !metadata?.title ? fallbackTitle : displayTitle}
        </Text>

        <Text style={styles.heroDescription}>{description}</Text>

        <View style={styles.metaBlock}>
          <View style={styles.platformRow}>
            <Ionicons
              name={platformConfig.icon}
              size={14}
              color={platformConfig.accent}
            />
            <Text style={styles.platformLabel}>{platformConfig.label}</Text>
            {metadata?.authorName ? (
              <Text style={styles.authorLabel}> · {metadata.authorName}</Text>
            ) : null}
          </View>

          {clipInfo ? (
            <View style={styles.clipCard}>
              <View style={styles.clipHeader}>
                <Ionicons
                  name="cut-outline"
                  size={14}
                  color={colors.accent}
                />
                <Text style={styles.clipTitle}>Reference segment</Text>
              </View>
              <Text style={styles.clipRange}>{clipInfo.rangeLabel}</Text>
              <Text style={styles.clipDuration}>{clipInfo.durationLabel}</Text>
            </View>
          ) : null}

          {!hasThumbnail && !loading ? (
            <Text style={styles.linkPreview} numberOfLines={1}>
              {shortenUrl(reference.url, 36)}
            </Text>
          ) : null}
        </View>
      </View>

      <Pressable
        onPress={handleOpen}
        style={({ pressed }) => [
          styles.previewWrap,
          pressed && styles.pressed,
        ]}
      >
        {loading ? (
          <View style={styles.previewFallback}>
            <ActivityIndicator color={colors.accent} />
          </View>
        ) : hasThumbnail ? (
          <>
            <Image
              source={{ uri: metadata!.thumbnailUrl! }}
              style={styles.previewImage}
            />
            <View style={styles.openOverlay}>
              <Ionicons
                name={platformConfig.icon}
                size={14}
                color={colors.white}
              />
              <Text style={styles.openLabel}>Open source</Text>
            </View>
          </>
        ) : (
          <View style={styles.previewFallback}>
            <View
              style={[
                styles.platformIconCircle,
                { borderColor: `${platformConfig.accent}55` },
              ]}
            >
              <Ionicons
                name={platformConfig.icon}
                size={32}
                color={platformConfig.accent}
              />
            </View>
            <Text style={styles.fallbackOpen}>Tap to open</Text>
          </View>
        )}
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  hero: {
    flexDirection: 'row',
    gap: spacing.md,
    marginBottom: spacing.xl,
  },
  heroText: {
    flex: 1,
    gap: spacing.sm,
    paddingTop: spacing.xs,
  },
  tagRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  tag: {
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 0.8,
    color: colors.accent,
  },
  heroTitle: {
    fontSize: 22,
    fontWeight: '700',
    letterSpacing: -0.4,
    lineHeight: 28,
    color: colors.textPrimary,
  },
  heroDescription: {
    fontSize: 14,
    lineHeight: 20,
    color: colors.textSecondary,
  },
  metaBlock: {
    gap: spacing.sm,
    marginTop: spacing.xs,
  },
  platformRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
  },
  platformLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.textSecondary,
    marginLeft: 6,
  },
  authorLabel: {
    fontSize: 12,
    color: colors.textMuted,
  },
  clipCard: {
    padding: spacing.sm + 2,
    borderRadius: 14,
    borderWidth: StyleSheet.hairlineWidth + 0.5,
    borderColor: 'rgba(200, 240, 40, 0.25)',
    backgroundColor: 'rgba(200, 240, 40, 0.06)',
    gap: 2,
  },
  clipHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  clipTitle: {
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 0.3,
    color: colors.accent,
    textTransform: 'uppercase',
  },
  clipRange: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.textPrimary,
    marginTop: 2,
  },
  clipDuration: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  linkPreview: {
    fontSize: 11,
    color: colors.textMuted,
  },
  previewWrap: {
    width: 130,
    height: 170,
    borderRadius: 22,
    overflow: 'hidden',
    borderWidth: StyleSheet.hairlineWidth + 0.5,
    borderColor: colors.glassBorder,
    backgroundColor: 'rgba(0, 0, 0, 0.25)',
  },
  previewImage: {
    width: '100%',
    height: '100%',
  },
  previewFallback: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.sm,
    gap: spacing.sm,
  },
  platformIconCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
  },
  fallbackOpen: {
    fontSize: 11,
    fontWeight: '600',
    color: colors.textSecondary,
  },
  openOverlay: {
    position: 'absolute',
    bottom: 10,
    left: 10,
    right: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    paddingVertical: 6,
    borderRadius: radii.pill,
    backgroundColor: 'rgba(0, 0, 0, 0.62)',
  },
  openLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: colors.white,
  },
  pressed: {
    opacity: 0.88,
    transform: [{ scale: 0.98 }],
  },
});
