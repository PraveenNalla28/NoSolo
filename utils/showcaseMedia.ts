import * as ImageManipulator from 'expo-image-manipulator';
import {
  SHOWCASE_MAX_DURATION_SEC,
  SHOWCASE_MIN_DURATION_SEC,
  VERTICAL_ASPECT,
  VERTICAL_ASPECT_TOLERANCE,
} from '@/constants/showcase';
import type { ShowcaseMedia } from '@/types/showcase';

export function isVerticalAspect(width: number, height: number): boolean {
  if (width <= 0 || height <= 0) return true;
  const ratio = width / height;
  return Math.abs(ratio - VERTICAL_ASPECT) <= VERTICAL_ASPECT_TOLERANCE;
}

export function getShowcaseLoopLabel(showcase: ShowcaseMedia): string {
  if (showcase.kind === 'video') {
    const sec = (showcase.trimEndMs - showcase.trimStartMs) / 1000;
    return `${Math.round(sec)}s loop`;
  }
  return 'Photo loop';
}

export function clampTrimDurationSec(durationSec: number): number {
  return Math.min(
    SHOWCASE_MAX_DURATION_SEC,
    Math.max(SHOWCASE_MIN_DURATION_SEC, Math.round(durationSec)),
  );
}

export function isTrimSelectionValid(trimStartMs: number, trimEndMs: number) {
  const clipSec = (trimEndMs - trimStartMs) / 1000;
  return (
    clipSec >= SHOWCASE_MIN_DURATION_SEC && clipSec <= SHOWCASE_MAX_DURATION_SEC
  );
}

export function formatTrimTime(ms: number) {
  const totalSec = Math.max(0, Math.floor(ms / 1000));
  const m = Math.floor(totalSec / 60);
  const s = totalSec % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}

export function computeCenterCrop9x16(width: number, height: number) {
  const targetRatio = VERTICAL_ASPECT;
  const currentRatio = width / height;

  if (currentRatio > targetRatio) {
    const cropWidth = height * targetRatio;
    return {
      originX: (width - cropWidth) / 2,
      originY: 0,
      width: cropWidth,
      height,
    };
  }

  const cropHeight = width / targetRatio;
  return {
    originX: 0,
    originY: (height - cropHeight) / 2,
    width,
    height: cropHeight,
  };
}

export async function cropImageToVertical(
  uri: string,
  width: number,
  height: number,
): Promise<{ uri: string; width: number; height: number }> {
  const crop = computeCenterCrop9x16(width, height);
  const result = await ImageManipulator.manipulateAsync(
    uri,
    [
      {
        crop: {
          originX: Math.round(crop.originX),
          originY: Math.round(crop.originY),
          width: Math.round(crop.width),
          height: Math.round(crop.height),
        },
      },
    ],
    { compress: 0.9, format: ImageManipulator.SaveFormat.JPEG },
  );

  return {
    uri: result.uri,
    width: result.width ?? Math.round(crop.width),
    height: result.height ?? Math.round(crop.height),
  };
}
