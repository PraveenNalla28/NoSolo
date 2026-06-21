import { useEffect, useState } from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { useVideoPlayer, VideoView } from 'expo-video';
import {
  SHOWCASE_PHOTO_FADE_MS,
  SHOWCASE_PHOTO_LOOP_MS,
} from '@/constants/showcase';
import { colors, radii } from '@/constants/theme';
import type { ShowcaseMedia, ShowcaseVideo } from '@/types/showcase';
import { getShowcaseLoopLabel } from '@/utils/showcaseMedia';

type CreatorShowcaseLoopProps = {
  showcase: ShowcaseMedia;
  isActive?: boolean;
  showBadge?: boolean;
};

function PhotoShowcaseLoop({
  uris,
  isActive,
}: {
  uris: string[];
  isActive: boolean;
}) {
  const [index, setIndex] = useState(0);
  const opacity = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
  }));

  useEffect(() => {
    if (!isActive) {
      setIndex(0);
      opacity.value = 1;
      return;
    }

    if (uris.length <= 1) return;

    const interval = setInterval(() => {
      opacity.value = withTiming(0, { duration: SHOWCASE_PHOTO_FADE_MS });
      setTimeout(() => {
        setIndex((current) => (current + 1) % uris.length);
        opacity.value = withTiming(1, { duration: SHOWCASE_PHOTO_FADE_MS });
      }, SHOWCASE_PHOTO_FADE_MS);
    }, SHOWCASE_PHOTO_LOOP_MS);

    return () => clearInterval(interval);
  }, [isActive, uris.length, opacity]);

  return (
    <Animated.View style={[styles.mediaLayer, animatedStyle]}>
      <Image source={{ uri: uris[index] }} style={styles.media} />
    </Animated.View>
  );
}

function VideoShowcaseLoop({
  showcase,
  isActive,
}: {
  showcase: ShowcaseVideo;
  isActive: boolean;
}) {
  const trimStartSec = showcase.trimStartMs / 1000;
  const trimEndSec = showcase.trimEndMs / 1000;

  const player = useVideoPlayer(showcase.uri, (p) => {
    p.loop = false;
    p.muted = true;
  });

  useEffect(() => {
    if (isActive) {
      player.currentTime = trimStartSec;
      player.play();
    } else {
      player.pause();
      player.currentTime = trimStartSec;
    }
  }, [isActive, player, trimStartSec]);

  useEffect(() => {
    if (!isActive) return;

    const interval = setInterval(() => {
      if (player.currentTime >= trimEndSec - 0.08) {
        player.currentTime = trimStartSec;
        player.play();
      }
    }, 80);

    return () => clearInterval(interval);
  }, [isActive, player, trimEndSec, trimStartSec]);

  return (
    <VideoView
      player={player}
      style={styles.mediaLayer}
      contentFit="cover"
      nativeControls={false}
    />
  );
}

export function CreatorShowcaseLoop({
  showcase,
  isActive = true,
  showBadge = false,
}: CreatorShowcaseLoopProps) {
  return (
    <View style={styles.container}>
      {showcase.kind === 'video' ? (
        <VideoShowcaseLoop showcase={showcase} isActive={isActive} />
      ) : (
        <PhotoShowcaseLoop uris={showcase.uris} isActive={isActive} />
      )}

      {showBadge ? (
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{getShowcaseLoopLabel(showcase)}</Text>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  mediaLayer: {
    ...StyleSheet.absoluteFillObject,
  },
  media: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  badge: {
    position: 'absolute',
    bottom: 12,
    left: 12,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: radii.pill,
    backgroundColor: 'rgba(0, 0, 0, 0.65)',
  },
  badgeText: {
    fontSize: 11,
    fontWeight: '600',
    color: colors.white,
  },
});
