import { Ionicons } from '@expo/vector-icons';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { SHOWCASE_CROP_MESSAGE } from '@/constants/showcase';
import { colors, radii, spacing } from '@/constants/theme';

type VerticalCropPanelProps = {
  previewUri: string;
  mediaKind: 'video' | 'photo';
  onCrop: () => void;
  cropping?: boolean;
};

export function VerticalCropPanel({
  previewUri,
  mediaKind,
  onCrop,
  cropping = false,
}: VerticalCropPanelProps) {
  return (
    <View style={styles.wrap}>
      <View style={styles.notice}>
        <Ionicons name="crop-outline" size={20} color={colors.accent} />
        <Text style={styles.noticeText}>{SHOWCASE_CROP_MESSAGE}</Text>
      </View>

      <View style={styles.previewFrame}>
        <Image source={{ uri: previewUri }} style={styles.preview} />
        <View style={styles.guideOverlay} pointerEvents="none">
          <View style={styles.guideCornerTL} />
          <View style={styles.guideCornerTR} />
          <View style={styles.guideCornerBL} />
          <View style={styles.guideCornerBR} />
        </View>
      </View>

      <Text style={styles.caption}>
        {mediaKind === 'video'
          ? 'Videos are framed to vertical in the player. Photos are cropped to 9:16 when you continue.'
          : 'We will center-crop this photo to 9:16 for your soft loop.'}
      </Text>

      <Pressable
        onPress={cropping ? undefined : onCrop}
        disabled={cropping}
        style={({ pressed }) => [
          styles.cropBtn,
          cropping && styles.cropBtnDisabled,
          pressed && !cropping && styles.cropBtnPressed,
        ]}
      >
        <Text style={styles.cropBtnText}>
          {cropping ? 'Cropping…' : 'Crop to vertical'}
        </Text>
      </Pressable>
    </View>
  );
}

const corner = {
  position: 'absolute' as const,
  width: 22,
  height: 22,
  borderColor: colors.accent,
};

const styles = StyleSheet.create({
  wrap: {
    gap: spacing.md,
  },
  notice: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm,
    padding: spacing.md,
    borderRadius: radii.card,
    borderWidth: StyleSheet.hairlineWidth + 0.5,
    borderColor: 'rgba(200, 240, 40, 0.28)',
    backgroundColor: 'rgba(200, 240, 40, 0.08)',
  },
  noticeText: {
    flex: 1,
    fontSize: 14,
    lineHeight: 20,
    color: colors.textPrimary,
  },
  previewFrame: {
    width: '100%',
    aspectRatio: 9 / 16,
    borderRadius: radii.card,
    overflow: 'hidden',
    backgroundColor: '#000',
    borderWidth: StyleSheet.hairlineWidth + 0.5,
    borderColor: colors.glassBorder,
  },
  preview: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  guideOverlay: {
    ...StyleSheet.absoluteFillObject,
  },
  guideCornerTL: {
    ...corner,
    top: 10,
    left: 10,
    borderTopWidth: 2,
    borderLeftWidth: 2,
  },
  guideCornerTR: {
    ...corner,
    top: 10,
    right: 10,
    borderTopWidth: 2,
    borderRightWidth: 2,
  },
  guideCornerBL: {
    ...corner,
    bottom: 10,
    left: 10,
    borderBottomWidth: 2,
    borderLeftWidth: 2,
  },
  guideCornerBR: {
    ...corner,
    bottom: 10,
    right: 10,
    borderBottomWidth: 2,
    borderRightWidth: 2,
  },
  caption: {
    fontSize: 13,
    lineHeight: 18,
    color: colors.textSecondary,
  },
  cropBtn: {
    paddingVertical: spacing.sm,
    alignItems: 'center',
  },
  cropBtnText: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.accent,
  },
  cropBtnPressed: {
    opacity: 0.88,
  },
  cropBtnDisabled: {
    opacity: 0.5,
  },
});
