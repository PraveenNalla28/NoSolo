import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useVideoPlayer, VideoView } from 'expo-video';
import { useEffect, useMemo, useRef, useState } from 'react';
import {
  LayoutChangeEvent,
  PanResponder,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {
  SHOWCASE_MAX_DURATION_SEC,
  SHOWCASE_MIN_DURATION_SEC,
} from '@/constants/showcase';
import { colors, radii, spacing } from '@/constants/theme';
import {
  formatTrimTime,
  isTrimSelectionValid,
} from '@/utils/showcaseMedia';

type VideoTrimEditorProps = {
  uri: string;
  videoDurationMs: number;
  onConfirm: (trimStartMs: number, trimEndMs: number) => void;
};

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function formatRemaining(ms: number) {
  return `-${formatTrimTime(ms)}`;
}

function getDefaultTrimRange(videoDurationMs: number) {
  const endMs = Math.min(12_000, videoDurationMs);
  return { startMs: 0, endMs };
}

export function VideoTrimEditor({
  uri,
  videoDurationMs,
  onConfirm,
}: VideoTrimEditorProps) {
  const defaultRange = useMemo(
    () => getDefaultTrimRange(videoDurationMs),
    [videoDurationMs],
  );

  const [trimStartMs, setTrimStartMs] = useState(defaultRange.startMs);
  const [trimEndMs, setTrimEndMs] = useState(defaultRange.endMs);
  const [playheadMs, setPlayheadMs] = useState(0);
  const [isScrubbing, setIsScrubbing] = useState(false);
  const [trackWidth, setTrackWidth] = useState(0);

  const trackWidthRef = useRef(0);
  const isScrubbingRef = useRef(false);
  const videoDurationRef = useRef(videoDurationMs);

  const clipSec = (trimEndMs - trimStartMs) / 1000;
  const isTooShort = clipSec < SHOWCASE_MIN_DURATION_SEC;
  const isTooLong = clipSec > SHOWCASE_MAX_DURATION_SEC;
  const isValid = isTrimSelectionValid(trimStartMs, trimEndMs);

  const player = useVideoPlayer(uri, (p) => {
    p.loop = false;
    p.muted = true;
    p.timeUpdateEventInterval = 0.1;
  });

  useEffect(() => {
    isScrubbingRef.current = isScrubbing;
  }, [isScrubbing]);

  useEffect(() => {
    videoDurationRef.current = videoDurationMs;
  }, [videoDurationMs]);

  useEffect(() => {
    trackWidthRef.current = trackWidth;
  }, [trackWidth]);

  useEffect(() => {
    player.currentTime = 0;
    player.play();
    setPlayheadMs(0);
  }, [player]);

  useEffect(() => {
    const subscription = player.addListener('timeUpdate', ({ currentTime }) => {
      if (isScrubbingRef.current) return;

      const currentMs = currentTime * 1000;
      setPlayheadMs(currentMs);

      const durationSec = videoDurationRef.current / 1000;
      if (currentTime >= durationSec - 0.08) {
        player.pause();
        setPlayheadMs(videoDurationRef.current);
      }
    });

    const endSubscription = player.addListener('playToEnd', () => {
      player.pause();
      setPlayheadMs(videoDurationRef.current);
    });

    return () => {
      subscription.remove();
      endSubscription.remove();
    };
  }, [player]);

  const seekToMs = (ms: number) => {
    const duration = videoDurationRef.current;
    const nextMs = clamp(ms, 0, duration);
    player.currentTime = nextMs / 1000;
    setPlayheadMs(nextMs);
  };

  const seekToX = (x: number) => {
    const width = trackWidthRef.current;
    const duration = videoDurationRef.current;
    if (width <= 0) return;

    const ratio = clamp(x / width, 0, 1);
    seekToMs(ratio * duration);
  };

  const seekPan = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,
      onPanResponderGrant: (event) => {
        setIsScrubbing(true);
        player.pause();
        seekToX(event.nativeEvent.locationX);
      },
      onPanResponderMove: (event) => {
        seekToX(event.nativeEvent.locationX);
      },
      onPanResponderRelease: () => {
        setIsScrubbing(false);
        player.play();
      },
      onPanResponderTerminate: () => {
        setIsScrubbing(false);
        player.play();
      },
    }),
  ).current;

  const onTrackLayout = (event: LayoutChangeEvent) => {
    setTrackWidth(event.nativeEvent.layout.width);
  };

  const resumeFromPlayhead = () => {
    player.currentTime = playheadMs / 1000;
    player.play();
  };

  const setStartHere = () => {
    let nextStart = playheadMs;
    let nextEnd = trimEndMs;

    if (nextStart >= nextEnd) {
      nextEnd = Math.min(
        videoDurationMs,
        nextStart + SHOWCASE_MIN_DURATION_SEC * 1000,
      );
    }

    setTrimStartMs(nextStart);
    setTrimEndMs(nextEnd);
  };

  const setEndHere = () => {
    let nextEnd = playheadMs;
    let nextStart = trimStartMs;

    if (nextEnd <= nextStart) {
      nextStart = Math.max(0, nextEnd - SHOWCASE_MIN_DURATION_SEC * 1000);
    }

    setTrimStartMs(nextStart);
    setTrimEndMs(nextEnd);
  };

  const startPct =
    videoDurationMs > 0 ? (trimStartMs / videoDurationMs) * 100 : 0;
  const endPct = videoDurationMs > 0 ? (trimEndMs / videoDurationMs) * 100 : 0;
  const playheadPct =
    videoDurationMs > 0 ? (playheadMs / videoDurationMs) * 100 : 0;
  const remainingMs = Math.max(0, videoDurationMs - playheadMs);

  return (
    <View style={styles.wrap}>
      <Pressable onPress={resumeFromPlayhead} style={styles.previewFrame}>
        <VideoView
          player={player}
          style={StyleSheet.absoluteFill}
          contentFit="cover"
          nativeControls={false}
        />

        <LinearGradient
          colors={['transparent', 'rgba(0, 0, 0, 0.85)']}
          style={styles.bottomGradient}
          pointerEvents="box-none"
        >
          <View style={styles.controls} pointerEvents="box-none">
            <View
              style={styles.seekTrack}
              onLayout={onTrackLayout}
              {...seekPan.panHandlers}
            >
              <View style={styles.seekRail} />

              <View
                style={[
                  styles.seekTrimRange,
                  {
                    left: `${startPct}%`,
                    width: `${Math.max(0, endPct - startPct)}%`,
                    backgroundColor: isValid
                      ? 'rgba(200, 240, 40, 0.28)'
                      : 'rgba(255, 100, 100, 0.28)',
                  },
                ]}
              />

              <View style={[styles.seekPlayed, { width: `${playheadPct}%` }]} />

              <View style={[styles.trimMarker, { left: `${startPct}%` }]} />
              <View style={[styles.trimMarker, { left: `${endPct}%` }]} />

              <View
                style={[
                  styles.seekThumb,
                  { left: `${playheadPct}%` },
                  isScrubbing && styles.seekThumbActive,
                ]}
              />
            </View>

            <View style={styles.timeRow}>
              <Text style={styles.timeCurrent}>
                {formatTrimTime(playheadMs)}
              </Text>
              <Text style={styles.timeSlash}>/</Text>
              <Text style={styles.timeTotal}>
                {formatTrimTime(videoDurationMs)}
              </Text>
              <Text style={styles.timeRemaining}>
                {formatRemaining(remainingMs)}
              </Text>
            </View>
          </View>
        </LinearGradient>
      </Pressable>

      <Text style={styles.hint}>
        Tap the video to play. Drag the bar to move the pointer, then set start
        and end.
      </Text>

      <View style={styles.markRow}>
        <Pressable
          onPress={setStartHere}
          style={({ pressed }) => [styles.markBtn, pressed && styles.pressed]}
        >
          <Ionicons name="flag-outline" size={16} color={colors.accent} />
          <View style={styles.markBtnTextWrap}>
            <Text style={styles.markBtnTitle}>Set start here</Text>
            <Text style={styles.markBtnTime}>{formatTrimTime(trimStartMs)}</Text>
          </View>
        </Pressable>

        <Pressable
          onPress={setEndHere}
          style={({ pressed }) => [styles.markBtn, pressed && styles.pressed]}
        >
          <Ionicons name="flag" size={16} color={colors.accent} />
          <View style={styles.markBtnTextWrap}>
            <Text style={styles.markBtnTitle}>Set end here</Text>
            <Text style={styles.markBtnTime}>{formatTrimTime(trimEndMs)}</Text>
          </View>
        </Pressable>
      </View>

      <Text
        style={[
          styles.clipSummary,
          isValid && styles.clipSummaryValid,
          (isTooShort || isTooLong) && styles.clipSummaryWarn,
        ]}
      >
        {Math.round(clipSec)}s cut · need {SHOWCASE_MIN_DURATION_SEC}–
        {SHOWCASE_MAX_DURATION_SEC}s
      </Text>

      {isTooShort ? (
        <View style={styles.warning}>
          <Ionicons name="warning-outline" size={18} color="#FFB4B4" />
          <Text style={styles.warningText}>
            Too short — widen to at least {SHOWCASE_MIN_DURATION_SEC} seconds.
          </Text>
        </View>
      ) : null}

      {isTooLong ? (
        <View style={styles.warning}>
          <Ionicons name="warning-outline" size={18} color="#FFB4B4" />
          <Text style={styles.warningText}>
            Too long — shorten to {SHOWCASE_MAX_DURATION_SEC} seconds or less.
          </Text>
        </View>
      ) : null}

      <Pressable
        disabled={!isValid}
        onPress={() => onConfirm(trimStartMs, trimEndMs)}
        style={({ pressed }) => [
          styles.confirmBtn,
          !isValid && styles.confirmBtnDisabled,
          pressed && isValid && styles.pressed,
        ]}
      >
        <Text
          style={[styles.confirmText, !isValid && styles.confirmTextDisabled]}
        >
          {isValid
            ? `Use this ${Math.round(clipSec)}s clip`
            : `Set a ${SHOWCASE_MIN_DURATION_SEC}–${SHOWCASE_MAX_DURATION_SEC}s cut to continue`}
        </Text>
      </Pressable>
    </View>
  );
}

const THUMB_SIZE = 14;

const styles = StyleSheet.create({
  wrap: {
    gap: spacing.md,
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
  bottomGradient: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    paddingTop: 48,
    paddingBottom: spacing.md,
    paddingHorizontal: spacing.md,
  },
  controls: {
    gap: spacing.sm,
  },
  seekTrack: {
    height: 28,
    justifyContent: 'center',
  },
  seekRail: {
    height: 4,
    borderRadius: 2,
    backgroundColor: 'rgba(255, 255, 255, 0.28)',
  },
  seekTrimRange: {
    position: 'absolute',
    height: 4,
    borderRadius: 2,
  },
  seekPlayed: {
    position: 'absolute',
    height: 4,
    borderRadius: 2,
    backgroundColor: colors.accent,
  },
  trimMarker: {
    position: 'absolute',
    width: 2,
    height: 14,
    marginLeft: -1,
    top: 7,
    borderRadius: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.85)',
  },
  seekThumb: {
    position: 'absolute',
    width: THUMB_SIZE,
    height: THUMB_SIZE,
    marginLeft: -THUMB_SIZE / 2,
    top: 7,
    borderRadius: THUMB_SIZE / 2,
    backgroundColor: colors.accent,
    borderWidth: 2,
    borderColor: '#0A0A0B',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.45,
    shadowRadius: 3,
    elevation: 3,
  },
  seekThumbActive: {
    transform: [{ scale: 1.15 }],
  },
  timeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  timeCurrent: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.white,
    fontVariant: ['tabular-nums'],
  },
  timeSlash: {
    fontSize: 13,
    color: 'rgba(255, 255, 255, 0.55)',
    fontVariant: ['tabular-nums'],
  },
  timeTotal: {
    fontSize: 13,
    fontWeight: '500',
    color: 'rgba(255, 255, 255, 0.75)',
    fontVariant: ['tabular-nums'],
  },
  timeRemaining: {
    marginLeft: 'auto',
    fontSize: 13,
    fontWeight: '600',
    color: 'rgba(255, 255, 255, 0.62)',
    fontVariant: ['tabular-nums'],
  },
  hint: {
    fontSize: 14,
    lineHeight: 20,
    color: colors.textSecondary,
  },
  markRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  markBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    padding: spacing.md,
    borderRadius: radii.card,
    borderWidth: StyleSheet.hairlineWidth + 0.5,
    borderColor: colors.glassBorder,
    backgroundColor: 'rgba(255, 255, 255, 0.06)',
  },
  markBtnTextWrap: {
    flex: 1,
    gap: 2,
  },
  markBtnTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  markBtnTime: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.accent,
    fontVariant: ['tabular-nums'],
  },
  clipSummary: {
    textAlign: 'center',
    fontSize: 13,
    fontWeight: '600',
    color: colors.textSecondary,
  },
  clipSummaryValid: {
    color: colors.accent,
  },
  clipSummaryWarn: {
    color: '#FFB4B4',
  },
  warning: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm,
    padding: spacing.md,
    borderRadius: radii.card,
    backgroundColor: 'rgba(255, 80, 80, 0.1)',
    borderWidth: StyleSheet.hairlineWidth + 0.5,
    borderColor: 'rgba(255, 120, 120, 0.35)',
  },
  warningText: {
    flex: 1,
    fontSize: 13,
    lineHeight: 18,
    color: '#FFD0D0',
  },
  confirmBtn: {
    marginTop: spacing.sm,
    paddingVertical: 14,
    borderRadius: radii.pill,
    alignItems: 'center',
    backgroundColor: colors.accent,
  },
  confirmBtnDisabled: {
    backgroundColor: 'rgba(255, 255, 255, 0.12)',
  },
  confirmText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0A0A0B',
  },
  confirmTextDisabled: {
    color: colors.textMuted,
  },
  pressed: {
    opacity: 0.88,
    transform: [{ scale: 0.98 }],
  },
});
