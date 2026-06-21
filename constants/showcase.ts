/** Target vertical frame for profile + open-call thumbnails (9:16). */
export const VERTICAL_ASPECT = 9 / 16;

/** Allowed deviation from 9:16 before prompting crop. */
export const VERTICAL_ASPECT_TOLERANCE = 0.08;

export const SHOWCASE_MIN_DURATION_SEC = 10;
export const SHOWCASE_MAX_DURATION_SEC = 15;

export const SHOWCASE_MIN_PHOTOS = 3;

export const SHOWCASE_PHOTO_LOOP_MS = 2800;
export const SHOWCASE_PHOTO_FADE_MS = 450;

/** Profile loop: ~70% faded until scrolled into view. */
export const SHOWCASE_PROFILE_IDLE_OPACITY = 0.3;
export const SHOWCASE_PROFILE_SCRIM_OPACITY = 0.7;
export const SHOWCASE_PROFILE_VISIBLE_RATIO = 0.45;

export const SHOWCASE_CROP_MESSAGE =
  'Crop to vertical (9:16) so your loop fills the profile and open-call cards like Reels.';
