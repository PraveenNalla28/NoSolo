import { Ionicons } from '@expo/vector-icons';

export type FormOption = {
  id: string;
  label: string;
  icon: keyof typeof Ionicons.glyphMap;
};

export type MetaChipOption = {
  id: string;
  label: string;
  icon: keyof typeof Ionicons.glyphMap;
  optional?: boolean;
};

export const CREATE_TITLE_MAX = 80;
export const CREATE_NOTES_MAX = 120;

export const CREATE_STEPS = [
  { id: 'details', label: 'Details' },
  { id: 'good-fit', label: 'Good Fit' },
  { id: 'create', label: "How We'll Create" },
  { id: 'environment', label: 'Shoot Environment' },
] as const;

export const META_CHIPS: MetaChipOption[] = [
  { id: 'dance-style', label: 'Dance Style', icon: 'body-outline', optional: true },
  { id: 'song-audio', label: 'Song / Audio', icon: 'musical-notes-outline' },
  { id: 'reel-goal', label: 'Reel Goal', icon: 'flag-outline', optional: true },
];

export const DANCE_STYLE_OPTIONS = [
  'Hip-hop',
  'Contemporary',
  'Bollywood',
  'Freestyle',
  'K-pop',
  'Classical',
];

export const REEL_GOAL_OPTIONS = [
  'Trending reel',
  'Original concept',
  'Challenge / hook',
  'Duet collab',
  'Group piece',
];

export const SONG_AUDIO_SUGGESTIONS = [
  'Trending audio on Instagram',
  'Bollywood track',
  'Telugu / Tamil song',
  'Original beat',
  'Creator will suggest',
];

export const GOOD_FIT_OPTIONS: FormOption[] = [
  { id: 'beginner-friendly', label: 'Beginner Friendly', icon: 'leaf-outline' },
  { id: 'simple-steps', label: 'Simple Steps', icon: 'footsteps-outline' },
  {
    id: 'expressions-over-dance',
    label: 'Expressions More Than Dance',
    icon: 'happy-outline',
  },
  { id: 'any-creator', label: 'Any Creator Welcome', icon: 'people-outline' },
];

export const HOW_WE_CREATE_OPTIONS: FormOption[] = [
  { id: 'open-suggestions', label: 'Open to Suggestions', icon: 'chatbubble-outline' },
  {
    id: 'multiple-takes',
    label: 'Happy to Try Multiple Takes',
    icon: 'refresh-outline',
  },
  {
    id: 'ideas-together',
    label: 'Looking for Ideas Together',
    icon: 'bulb-outline',
  },
  {
    id: 'clear-plan',
    label: "Clear Plan, Let's Execute",
    icon: 'clipboard-outline',
  },
  {
    id: 'quick-shoot',
    label: 'Quick & Efficient Shoot',
    icon: 'flash-outline',
  },
  {
    id: 'experiment',
    label: 'Open to Experimenting',
    icon: 'sparkles-outline',
  },
];

export type LocationTypeId = 'home' | 'studio' | 'public' | 'other';

export type LocationTypeOption = {
  id: LocationTypeId;
  label: string;
  icon: keyof typeof Ionicons.glyphMap;
};

export const LOCATION_TYPES: LocationTypeOption[] = [
  { id: 'home', label: 'Home', icon: 'home-outline' },
  { id: 'studio', label: 'Studio', icon: 'camera-outline' },
  { id: 'public', label: 'Public Place', icon: 'leaf-outline' },
  { id: 'other', label: 'Other', icon: 'location-outline' },
];

const HOME_ENVIRONMENT_OPTIONS: FormOption[] = [
  {
    id: 'family-present',
    label: 'Family members will be present',
    icon: 'people-outline',
  },
  {
    id: 'bring-friend',
    label: 'Bring a friend or companion welcome',
    icon: 'person-add-outline',
  },
  { id: 'daytime', label: 'Daytime shoot preferred', icon: 'sunny-outline' },
  {
    id: 'touch-up-space',
    label: 'Private space for fresh-up & touch-ups',
    icon: 'enter-outline',
  },
  {
    id: 'break-space',
    label: 'Comfortable space for breaks',
    icon: 'cafe-outline',
  },
  {
    id: 'residential-home',
    label: 'Home in a residential neighbourhood',
    icon: 'home-outline',
  },
  {
    id: 'neighbors-nearby',
    label: 'Neighbours / families close by',
    icon: 'shield-checkmark-outline',
  },
  {
    id: 'belongings-safe',
    label: 'Personal belongings are safe & secure',
    icon: 'lock-closed-outline',
  },
];

const STUDIO_ENVIRONMENT_OPTIONS: FormOption[] = [
  {
    id: 'pro-lighting',
    label: 'Professional lighting available',
    icon: 'bulb-outline',
  },
  {
    id: 'changing-room',
    label: 'Changing room & mirror',
    icon: 'shirt-outline',
  },
  {
    id: 'sound-system',
    label: 'Sound system / speaker',
    icon: 'volume-high-outline',
  },
  {
    id: 'climate-controlled',
    label: 'Climate controlled space',
    icon: 'thermometer-outline',
  },
  { id: 'daytime', label: 'Daytime slots available', icon: 'sunny-outline' },
  { id: 'parking', label: 'Parking nearby', icon: 'car-outline' },
  {
    id: 'belongings-safe',
    label: 'Personal belongings are safe & secure',
    icon: 'lock-closed-outline',
  },
  {
    id: 'bring-friend',
    label: 'Bring a friend or companion welcome',
    icon: 'person-add-outline',
  },
];

const PUBLIC_ENVIRONMENT_OPTIONS: FormOption[] = [
  { id: 'daytime', label: 'Daytime shoot preferred', icon: 'sunny-outline' },
  {
    id: 'crowd-manageable',
    label: 'Crowd levels manageable',
    icon: 'people-outline',
  },
  {
    id: 'permissions',
    label: 'Permissions / access arranged',
    icon: 'document-text-outline',
  },
  {
    id: 'bring-friend',
    label: 'Bring a friend or companion welcome',
    icon: 'person-add-outline',
  },
  {
    id: 'restrooms',
    label: 'Restrooms nearby',
    icon: 'water-outline',
  },
  {
    id: 'well-lit',
    label: 'Well-lit shooting area',
    icon: 'flash-outline',
  },
  {
    id: 'meet-point',
    label: 'Easy meet point / directions shared',
    icon: 'navigate-outline',
  },
  {
    id: 'belongings-safe',
    label: 'Safe to store belongings',
    icon: 'lock-closed-outline',
  },
];

const OTHER_ENVIRONMENT_OPTIONS: FormOption[] = [
  {
    id: 'details-later',
    label: 'Location details shared after match',
    icon: 'chatbubble-outline',
  },
  { id: 'flexible-venue', label: 'Flexible on venue', icon: 'swap-horizontal-outline' },
  { id: 'outdoor', label: 'Outdoor option', icon: 'sunny-outline' },
  { id: 'indoor', label: 'Indoor option', icon: 'home-outline' },
  { id: 'daytime', label: 'Daytime preferred', icon: 'partly-sunny-outline' },
  { id: 'evening-ok', label: 'Evening shoot OK', icon: 'moon-outline' },
  {
    id: 'bring-friend',
    label: 'Bring a friend or companion welcome',
    icon: 'person-add-outline',
  },
  {
    id: 'host-guide',
    label: 'Host will guide you on arrival',
    icon: 'compass-outline',
  },
];

export const ENVIRONMENT_OPTIONS_BY_LOCATION: Record<
  LocationTypeId,
  FormOption[]
> = {
  home: HOME_ENVIRONMENT_OPTIONS,
  studio: STUDIO_ENVIRONMENT_OPTIONS,
  public: PUBLIC_ENVIRONMENT_OPTIONS,
  other: OTHER_ENVIRONMENT_OPTIONS,
};

/** @deprecated Use ENVIRONMENT_OPTIONS_BY_LOCATION */
export const SHOOT_ENVIRONMENT_OPTIONS = HOME_ENVIRONMENT_OPTIONS;

export const SECTION_INFO = {
  goodFit: {
    icon: 'leaf-outline' as const,
    tint: 'rgba(200, 240, 40, 0.1)',
    border: 'rgba(200, 240, 40, 0.22)',
    text: 'Helps the right creators know they\u2019ll feel comfortable joining.',
  },
  howWeCreate: {
    icon: 'people-outline' as const,
    tint: 'rgba(180, 140, 255, 0.12)',
    border: 'rgba(180, 140, 255, 0.28)',
    text: 'Lets others know your collaboration vibe.',
  },
  shootEnvironment: {
    icon: 'shield-outline' as const,
    tint: 'rgba(255, 180, 100, 0.12)',
    border: 'rgba(255, 180, 100, 0.28)',
    text: 'Helps creators feel more comfortable joining your shoot.',
  },
};
