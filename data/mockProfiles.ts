import { Ionicons } from '@expo/vector-icons';
import type { ShowcaseMedia } from '@/types/showcase';

export type SocialLink = {
  platform: 'instagram' | 'youtube' | 'tiktok';
  handle: string;
  url: string;
};

export type AboutRow = {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  value: string;
  tag?: string;
};

export type CreatorProfile = {
  id: string;
  name: string;
  /** Internal only — 18+ gate at signup. Never expose on public profile UI. */
  age: number;
  gender: string;
  languages: string[];
  role: string;
  verified: boolean;
  avatar: string;
  coverImage: string;
  showcase: ShowcaseMedia;
  socials: SocialLink[];
  about: AboutRow[];
};

const PLATFORM_ICON: Record<SocialLink['platform'], keyof typeof Ionicons.glyphMap> = {
  instagram: 'logo-instagram',
  youtube: 'logo-youtube',
  tiktok: 'logo-tiktok',
};

export function getSocialIcon(platform: SocialLink['platform']) {
  return PLATFORM_ICON[platform];
}

export const mockProfiles: CreatorProfile[] = [
  {
    id: 'arjun',
    name: 'Arjun',
    age: 24,
    gender: 'Male',
    languages: ['Telugu', 'English', 'Hindi'],
    role: 'Dance Creator',
    verified: true,
    avatar: 'https://i.pravatar.cc/400?img=12',
    coverImage:
      'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800&q=80',
    showcase: {
      kind: 'video',
      uri: 'https://assets.mixkit.co/videos/preview/mixkit-young-woman-warming-up-for-a-workout-1249-large.mp4',
      trimStartMs: 2000,
      trimEndMs: 14000,
      width: 720,
      height: 1280,
    },
    socials: [
      {
        platform: 'instagram',
        handle: '@arjun_moves',
        url: 'https://instagram.com',
      },
      {
        platform: 'youtube',
        handle: '@arjuncreates',
        url: 'https://youtube.com',
      },
      {
        platform: 'tiktok',
        handle: '@arjun.dances',
        url: 'https://tiktok.com',
      },
    ],
    about: [
      {
        icon: 'body-outline',
        label: 'Comfortable creating',
        value: 'Dance',
        tag: 'Dance',
      },
      {
        icon: 'stats-chart-outline',
        label: 'Experience',
        value: 'Advanced',
      },
      {
        icon: 'globe-outline',
        label: 'Languages',
        value: 'Telugu, English, Hindi',
      },
      { icon: 'person-outline', label: 'Gender', value: 'Male' },
    ],
  },
  {
    id: 'kiran',
    name: 'Kiran',
    age: 21,
    gender: 'Non-binary',
    languages: ['Telugu', 'English'],
    role: 'Dance Creator',
    verified: false,
    avatar: 'https://i.pravatar.cc/400?img=5',
    coverImage:
      'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&q=80',
    showcase: {
      kind: 'photos',
      uris: [
        'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=800&q=80',
        'https://images.unsplash.com/photo-1504609813442-a8924e83f057?w=800&q=80',
        'https://images.unsplash.com/photo-1547159415-9be3046b89ca?w=800&q=80',
        'https://images.unsplash.com/photo-1547036967-23d11aacaee0?w=800&q=80',
      ],
    },
    socials: [
      {
        platform: 'instagram',
        handle: '@kiran_reels',
        url: 'https://instagram.com',
      },
      { platform: 'tiktok', handle: '@kiran.dance', url: 'https://tiktok.com' },
    ],
    about: [
      {
        icon: 'body-outline',
        label: 'Comfortable creating',
        value: 'Dance',
        tag: 'Dance',
      },
      {
        icon: 'stats-chart-outline',
        label: 'Experience',
        value: 'Intermediate',
      },
      {
        icon: 'globe-outline',
        label: 'Languages',
        value: 'Telugu, English',
      },
      { icon: 'person-outline', label: 'Gender', value: 'Non-binary' },
    ],
  },
  {
    id: 'ananya',
    name: 'Ananya',
    age: 22,
    gender: 'Female',
    languages: ['Telugu', 'English', 'Hindi'],
    role: 'Dance Creator',
    verified: true,
    avatar: 'https://i.pravatar.cc/400?img=47',
    coverImage:
      'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800&q=80',
    showcase: {
      kind: 'photos',
      uris: [
        'https://images.unsplash.com/photo-1547159415-9be3046b89ca?w=800&q=80',
        'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=800&q=80',
        'https://images.unsplash.com/photo-1504609813442-a8924e83f057?w=800&q=80',
        'https://images.unsplash.com/photo-1547036967-23d11aacaee0?w=800&q=80',
      ],
    },
    socials: [
      {
        platform: 'instagram',
        handle: '@ananya_moves',
        url: 'https://instagram.com',
      },
      {
        platform: 'youtube',
        handle: '@ananyacreates',
        url: 'https://youtube.com',
      },
      {
        platform: 'tiktok',
        handle: '@ananya.dances',
        url: 'https://tiktok.com',
      },
    ],
    about: [
      {
        icon: 'body-outline',
        label: 'Comfortable creating',
        value: 'Dance',
        tag: 'Dance',
      },
      {
        icon: 'stats-chart-outline',
        label: 'Experience',
        value: 'Intermediate',
      },
      {
        icon: 'globe-outline',
        label: 'Languages',
        value: 'Telugu, English, Hindi',
      },
      { icon: 'person-outline', label: 'Gender', value: 'Female' },
    ],
  },
  {
    id: 'jay',
    name: 'Jay',
    age: 25,
    gender: 'Male',
    languages: ['English', 'Hindi'],
    role: 'Dance Creator',
    verified: false,
    avatar: 'https://i.pravatar.cc/400?img=3',
    coverImage:
      'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=800&q=80',
    showcase: {
      kind: 'video',
      uri: 'https://assets.mixkit.co/videos/preview/mixkit-woman-dancing-in-a-neon-room-3261-large.mp4',
      trimStartMs: 0,
      trimEndMs: 12000,
      width: 720,
      height: 1280,
    },
    socials: [
      { platform: 'instagram', handle: '@jay_choreo', url: 'https://instagram.com' },
      { platform: 'youtube', handle: '@jaycreates', url: 'https://youtube.com' },
    ],
    about: [
      {
        icon: 'body-outline',
        label: 'Comfortable creating',
        value: 'Dance',
        tag: 'Dance',
      },
      {
        icon: 'stats-chart-outline',
        label: 'Experience',
        value: 'Intermediate',
      },
      {
        icon: 'globe-outline',
        label: 'Languages',
        value: 'English, Hindi',
      },
      { icon: 'person-outline', label: 'Gender', value: 'Male' },
    ],
  },
  {
    id: 'ravi',
    name: 'Ravi',
    age: 23,
    gender: 'Male',
    languages: ['Telugu', 'English'],
    role: 'Dance Creator',
    verified: true,
    avatar: 'https://i.pravatar.cc/400?img=8',
    coverImage:
      'https://images.unsplash.com/photo-1511379938543-c1f69419868d?w=800&q=80',
    showcase: {
      kind: 'photos',
      uris: [
        'https://images.unsplash.com/photo-1547036967-23d11aacaee0?w=800&q=80',
        'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=800&q=80',
        'https://images.unsplash.com/photo-1504609813442-a8924e83f057?w=800&q=80',
        'https://images.unsplash.com/photo-1547159415-9be3046b89ca?w=800&q=80',
      ],
    },
    socials: [
      { platform: 'instagram', handle: '@ravi_freestyle', url: 'https://instagram.com' },
      { platform: 'tiktok', handle: '@ravi.jams', url: 'https://tiktok.com' },
    ],
    about: [
      {
        icon: 'body-outline',
        label: 'Comfortable creating',
        value: 'Dance',
        tag: 'Dance',
      },
      { icon: 'stats-chart-outline', label: 'Experience', value: 'Advanced' },
      {
        icon: 'globe-outline',
        label: 'Languages',
        value: 'Telugu, English',
      },
      { icon: 'person-outline', label: 'Gender', value: 'Male' },
    ],
  },
];

export function getProfileById(id: string): CreatorProfile | undefined {
  return mockProfiles.find((profile) => profile.id === id);
}

export function getProfileIdFromName(name: string): string {
  return name.toLowerCase();
}
