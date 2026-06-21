import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AppBackground } from '@/components/AppBackground';
import { VerticalCropPanel } from '@/components/showcase/VerticalCropPanel';
import { VideoTrimEditor } from '@/components/showcase/VideoTrimEditor';
import {
  SHOWCASE_MAX_DURATION_SEC,
  SHOWCASE_MIN_PHOTOS,
  SHOWCASE_MIN_DURATION_SEC,
} from '@/constants/showcase';
import { colors, radii, spacing } from '@/constants/theme';
import { useShowcase } from '@/context/ShowcaseContext';
import { getProfileById } from '@/data/mockProfiles';
import { CURRENT_USER_ID } from '@/constants/currentUser';
import type { ShowcaseMedia, ShowcasePhotos, ShowcaseVideo } from '@/types/showcase';
import { cropImageToVertical, isVerticalAspect } from '@/utils/showcaseMedia';

type Step =
  | 'choose'
  | 'video-trim'
  | 'video-crop'
  | 'photos-review'
  | 'photo-crop';

type PendingVideo = {
  uri: string;
  durationMs: number;
  width: number;
  height: number;
  trimStartMs: number;
  trimEndMs: number;
};

type PendingPhotos = {
  items: { uri: string; width: number; height: number }[];
  cropIndex: number;
};

export default function EditShowcaseScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { setOwnShowcase } = useShowcase();
  const existing = getProfileById(CURRENT_USER_ID)?.showcase;

  const [step, setStep] = useState<Step>('choose');
  const [busy, setBusy] = useState(false);
  const [pendingVideo, setPendingVideo] = useState<PendingVideo | null>(null);
  const [pendingPhotos, setPendingPhotos] = useState<PendingPhotos | null>(
    null,
  );

  const pickVideo = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      Alert.alert(
        'Permission needed',
        'Allow photo library access to upload your showcase clip.',
      );
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['videos'],
      allowsEditing: false,
      quality: 1,
    });

    if (result.canceled || !result.assets[0]) return;

    const asset = result.assets[0];
    const durationMs = asset.duration ? asset.duration * 1000 : 0;
    const width = asset.width ?? 1080;
    const height = asset.height ?? 1920;

    if (durationMs < SHOWCASE_MIN_DURATION_SEC * 1000) {
      Alert.alert(
        'Clip too short',
        `Choose a video at least ${SHOWCASE_MIN_DURATION_SEC} seconds long so you can trim your best moment.`,
      );
      return;
    }

    setPendingVideo({
      uri: asset.uri,
      durationMs,
      width,
      height,
      trimStartMs: 0,
      trimEndMs: Math.min(durationMs, 15000),
    });
    setStep('video-trim');
  };

  const pickPhotos = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      Alert.alert(
        'Permission needed',
        'Allow photo library access to upload showcase photos.',
      );
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsMultipleSelection: true,
      selectionLimit: 8,
      quality: 1,
    });

    if (result.canceled || result.assets.length < SHOWCASE_MIN_PHOTOS) {
      Alert.alert(
        'Need more photos',
        `Add at least ${SHOWCASE_MIN_PHOTOS} photos for a soft photo loop when you do not have video clips.`,
      );
      return;
    }

    const items = result.assets.map((asset) => ({
      uri: asset.uri,
      width: asset.width ?? 1080,
      height: asset.height ?? 1920,
    }));

    const firstNonVertical = items.findIndex(
      (item) => !isVerticalAspect(item.width, item.height),
    );

    if (firstNonVertical >= 0) {
      setPendingPhotos({ items, cropIndex: firstNonVertical });
      setStep('photo-crop');
      return;
    }

    setPendingPhotos({ items, cropIndex: -1 });
    setStep('photos-review');
  };

  const finishVideo = (video: ShowcaseVideo) => {
    setOwnShowcase(video);
    router.back();
  };

  const finishPhotos = (photos: ShowcasePhotos) => {
    setOwnShowcase(photos);
    router.back();
  };

  const handleVideoTrimConfirm = (trimStartMs: number, trimEndMs: number) => {
    if (!pendingVideo) return;

    const clipMs = trimEndMs - trimStartMs;
    const clipSec = clipMs / 1000;

    if (
      clipSec < SHOWCASE_MIN_DURATION_SEC ||
      clipSec > SHOWCASE_MAX_DURATION_SEC
    ) {
      Alert.alert(
        'Adjust your trim',
        `Your showcase clip must be between ${SHOWCASE_MIN_DURATION_SEC} and ${SHOWCASE_MAX_DURATION_SEC} seconds.`,
      );
      return;
    }

    const next = { ...pendingVideo, trimStartMs, trimEndMs };
    setPendingVideo(next);

    if (!isVerticalAspect(next.width, next.height)) {
      setStep('video-crop');
      return;
    }

    finishVideo({
      kind: 'video',
      uri: next.uri,
      trimStartMs,
      trimEndMs,
      width: next.width,
      height: next.height,
    });
  };

  const handleVideoCropContinue = () => {
    if (!pendingVideo) return;
    finishVideo({
      kind: 'video',
      uri: pendingVideo.uri,
      trimStartMs: pendingVideo.trimStartMs,
      trimEndMs: pendingVideo.trimEndMs,
      width: pendingVideo.width,
      height: pendingVideo.height,
    });
  };

  const handlePhotoCrop = async () => {
    if (!pendingPhotos) return;
    const { items, cropIndex } = pendingPhotos;
    if (cropIndex < 0 || cropIndex >= items.length) return;

    const current = items[cropIndex];
    setBusy(true);
    try {
      const cropped = await cropImageToVertical(
        current.uri,
        current.width,
        current.height,
      );
      const nextItems = items.map((item, index) =>
        index === cropIndex
          ? {
              uri: cropped.uri,
              width: cropped.width,
              height: cropped.height,
            }
          : item,
      );

      const nextIndex = nextItems.findIndex(
        (item, index) =>
          index > cropIndex && !isVerticalAspect(item.width, item.height),
      );

      if (nextIndex >= 0) {
        setPendingPhotos({ items: nextItems, cropIndex: nextIndex });
      } else {
        finishPhotos({ kind: 'photos', uris: nextItems.map((i) => i.uri) });
      }
    } catch {
      Alert.alert('Crop failed', 'Could not crop this photo. Try another one.');
    } finally {
      setBusy(false);
    }
  };

  const handlePhotosConfirm = () => {
    if (!pendingPhotos) return;
    finishPhotos({
      kind: 'photos',
      uris: pendingPhotos.items.map((item) => item.uri),
    });
  };

  return (
    <View style={styles.screen}>
      <AppBackground />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingTop: insets.top + spacing.sm,
          paddingBottom: insets.bottom + spacing.xl,
          paddingHorizontal: spacing.lg,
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
          <Text style={styles.title}>Showcase loop</Text>
          <View style={styles.topSpacer} />
        </View>

        <Text style={styles.subtitle}>
          Upload a video clip or photos that represent your content. This soft
          loop appears on your profile and open-call cards.
        </Text>

        {existing ? (
          <Text style={styles.existingNote}>
            You already have a showcase saved this session. Picking new media
            replaces it.
          </Text>
        ) : null}

        {step === 'choose' ? (
          <View style={styles.choiceBlock}>
            <Pressable
              onPress={pickVideo}
              style={({ pressed }) => [styles.choiceCard, pressed && styles.pressed]}
            >
              <Ionicons name="videocam-outline" size={28} color={colors.accent} />
              <Text style={styles.choiceTitle}>Upload video</Text>
              <Text style={styles.choiceSubtitle}>
                Choose the video that shows your vibe.
              </Text>
            </Pressable>

            <View style={styles.orDivider}>
              <View style={styles.orLine} />
              <Text style={styles.orText}>or</Text>
              <View style={styles.orLine} />
            </View>

            <Pressable
              onPress={pickPhotos}
              style={({ pressed }) => [styles.choiceCard, pressed && styles.pressed]}
            >
              <Ionicons name="images-outline" size={28} color={colors.accent} />
              <Text style={styles.choiceTitle}>Use photos instead</Text>
              <Text style={styles.choiceSubtitle}>
                No video clips? Add at least {SHOWCASE_MIN_PHOTOS} photos for a
                soft loop.
              </Text>
            </Pressable>
          </View>
        ) : null}

        {step === 'video-trim' && pendingVideo ? (
          <View style={styles.stepBlock}>
            <Text style={styles.stepHeading}>Cut your clip</Text>
            <Text style={styles.stepHint}>
              Drag the bar at the bottom of the video, then set start and end.
            </Text>
            <VideoTrimEditor
              uri={pendingVideo.uri}
              videoDurationMs={pendingVideo.durationMs}
              onConfirm={handleVideoTrimConfirm}
            />
          </View>
        ) : null}

        {step === 'video-crop' && pendingVideo ? (
          <View style={styles.stepBlock}>
            <VerticalCropPanel
              previewUri={pendingVideo.uri}
              mediaKind="video"
              onCrop={handleVideoCropContinue}
            />
            <Pressable
              onPress={handleVideoCropContinue}
              style={({ pressed }) => [styles.primaryBtn, pressed && styles.pressed]}
            >
              <Text style={styles.primaryBtnText}>Save vertical loop</Text>
            </Pressable>
          </View>
        ) : null}

        {step === 'photo-crop' && pendingPhotos ? (
          <View style={styles.stepBlock}>
            <Text style={styles.stepLabel}>
              Photo {pendingPhotos.cropIndex + 1} of{' '}
              {pendingPhotos.items.length}
            </Text>
            <VerticalCropPanel
              previewUri={pendingPhotos.items[pendingPhotos.cropIndex].uri}
              mediaKind="photo"
              onCrop={handlePhotoCrop}
              cropping={busy}
            />
            {busy ? <ActivityIndicator color={colors.accent} /> : null}
          </View>
        ) : null}

        {step === 'photos-review' && pendingPhotos ? (
          <View style={styles.stepBlock}>
            <Text style={styles.stepLabel}>
              {pendingPhotos.items.length} photos ready
            </Text>
            <Pressable
              onPress={handlePhotosConfirm}
              style={({ pressed }) => [styles.primaryBtn, pressed && styles.pressed]}
            >
              <Text style={styles.primaryBtnText}>Save photo loop</Text>
            </Pressable>
          </View>
        ) : null}
      </ScrollView>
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
  topSpacer: {
    width: 44,
  },
  title: {
    flex: 1,
    textAlign: 'center',
    fontSize: 17,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  subtitle: {
    fontSize: 14,
    lineHeight: 20,
    color: colors.textSecondary,
    marginBottom: spacing.lg,
  },
  existingNote: {
    fontSize: 13,
    color: colors.accent,
    marginBottom: spacing.md,
  },
  choiceBlock: {
    gap: spacing.md,
  },
  orDivider: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingVertical: spacing.xs,
  },
  orLine: {
    flex: 1,
    height: StyleSheet.hairlineWidth,
    backgroundColor: colors.glassBorder,
  },
  orText: {
    fontSize: 13,
    fontWeight: '600',
    letterSpacing: 0.4,
    textTransform: 'lowercase',
    color: colors.textMuted,
  },
  choiceCard: {
    padding: spacing.lg,
    borderRadius: radii.card,
    borderWidth: StyleSheet.hairlineWidth + 0.5,
    borderColor: colors.glassBorder,
    backgroundColor: 'rgba(255, 255, 255, 0.07)',
    gap: spacing.sm,
  },
  choiceTitle: {
    fontSize: 17,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  choiceSubtitle: {
    fontSize: 14,
    lineHeight: 20,
    color: colors.textSecondary,
  },
  stepHeading: {
    fontSize: 17,
    fontWeight: '600',
    color: colors.textPrimary,
    letterSpacing: -0.2,
  },
  stepHint: {
    fontSize: 14,
    lineHeight: 20,
    color: colors.textSecondary,
  },
  stepBlock: {
    gap: spacing.md,
  },
  stepLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  primaryBtn: {
    paddingVertical: 14,
    borderRadius: radii.pill,
    alignItems: 'center',
    backgroundColor: colors.accent,
  },
  primaryBtnText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0A0A0B',
  },
  pressed: {
    opacity: 0.88,
    transform: [{ scale: 0.98 }],
  },
});
