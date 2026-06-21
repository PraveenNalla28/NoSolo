import { Ionicons } from '@expo/vector-icons';
import type { OpenCallReference } from '@/utils/referenceLink';

export type PaymentStatus = 'paid' | 'free';

export type ExpectationItem = {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  tint: string;
};

export type PreferenceItem = {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
};

export type OpenCall = {
  id: string;
  creatorInitial: string;
  avatarColor: string;
  title: string;
  paymentStatus: PaymentStatus;
  location: string;
  date: string;
  time: string;
  tag: string;
  description: string;
  reference: OpenCallReference;
  expectations: ExpectationItem[];
  shootPreferences: PreferenceItem[];
  whenWeShoot: {
    primary: string;
    secondary: string;
  };
  host: {
    id: string;
    name: string;
    role: string;
    avatar: string;
    verified: boolean;
  };
};

export const mockOpenCalls: OpenCall[] = [
  {
    id: '1',
    creatorInitial: 'M',
    avatarColor: '#4A6741',
    title: 'Naatu Naatu 🕺💃',
    paymentStatus: 'paid',
    location: 'Hyderabad',
    date: 'Jun 24, 2026',
    time: '6:00 PM',
    tag: 'Trending hook step',
    description: 'Looking for a creator to shoot a fun trend together!',
    reference: {
      url: 'https://www.youtube.com/watch?v=OsYYyoGkDgk',
      clipStartSeconds: 105,
      clipEndSeconds: 135,
    },
    expectations: [
      {
        icon: 'happy-outline',
        label: 'Beginner Friendly',
        tint: 'rgba(200, 240, 40, 0.12)',
      },
      {
        icon: 'color-wand-outline',
        label: 'Simple Steps',
        tint: 'rgba(255, 180, 100, 0.12)',
      },
      {
        icon: 'people-outline',
        label: 'Open to Suggestions',
        tint: 'rgba(180, 140, 255, 0.12)',
      },
      {
        icon: 'refresh-outline',
        label: 'Happy to Try Different Takes',
        tint: 'rgba(255, 140, 180, 0.12)',
      },
    ],
    shootPreferences: [
      { icon: 'location-outline', label: 'Public Location Preferred' },
      { icon: 'person-add-outline', label: 'Bring-a-Friend Welcome' },
      { icon: 'map-outline', label: 'Location Decided Together' },
    ],
    whenWeShoot: {
      primary: 'This Weekend',
      secondary: 'Sunday, Evening',
    },
    host: {
      id: 'arjun',
      name: 'Arjun',
      role: 'Dance Creator',
      avatar: 'https://i.pravatar.cc/200?img=12',
      verified: true,
    },
  },
  {
    id: '2',
    creatorInitial: 'K',
    avatarColor: '#3D5A80',
    title: 'Group dance — 3 creators needed',
    paymentStatus: 'free',
    location: 'Hyderabad',
    date: 'Jun 26, 2026',
    time: '2:30 PM',
    tag: 'Group collab',
    description: 'Need two more dancers for a Reels group trend in the city.',
    reference: {
      url: 'https://www.instagram.com/reel/C9sampleReel/',
    },
    expectations: [
      {
        icon: 'happy-outline',
        label: 'Beginner Friendly',
        tint: 'rgba(200, 240, 40, 0.12)',
      },
      {
        icon: 'musical-notes-outline',
        label: 'Music Sync',
        tint: 'rgba(180, 140, 255, 0.12)',
      },
      {
        icon: 'people-outline',
        label: 'Team Energy',
        tint: 'rgba(255, 140, 180, 0.12)',
      },
      {
        icon: 'refresh-outline',
        label: 'Multiple Takes OK',
        tint: 'rgba(255, 180, 100, 0.12)',
      },
    ],
    shootPreferences: [
      { icon: 'location-outline', label: 'Outdoor Shoot' },
      { icon: 'time-outline', label: 'Flexible Timing' },
    ],
    whenWeShoot: {
      primary: 'Next Week',
      secondary: 'Saturday, Morning',
    },
    host: {
      id: 'kiran',
      name: 'Kiran',
      role: 'Dance Creator',
      avatar: 'https://i.pravatar.cc/200?img=5',
      verified: false,
    },
  },
  {
    id: '3',
    creatorInitial: 'A',
    avatarColor: '#6B4E71',
    title: 'Music video collab — on-camera',
    paymentStatus: 'paid',
    location: 'Hyderabad',
    date: 'Jul 1, 2026',
    time: '11:00 AM',
    tag: 'Music collab',
    description: 'Seeking an on-camera partner for a short music clip.',
    reference: {
      url: 'https://open.spotify.com/track/4cOdK2wGLETKBW3PvgPWqT',
      clipStartSeconds: 52,
      clipEndSeconds: 82,
    },
    expectations: [
      {
        icon: 'mic-outline',
        label: 'On-Camera Comfort',
        tint: 'rgba(200, 240, 40, 0.12)',
      },
      {
        icon: 'color-wand-outline',
        label: 'Creative Input',
        tint: 'rgba(255, 180, 100, 0.12)',
      },
      {
        icon: 'people-outline',
        label: 'Open to Ideas',
        tint: 'rgba(180, 140, 255, 0.12)',
      },
      {
        icon: 'refresh-outline',
        label: 'Retakes Welcome',
        tint: 'rgba(255, 140, 180, 0.12)',
      },
    ],
    shootPreferences: [
      { icon: 'location-outline', label: 'Studio Preferred' },
      { icon: 'cash-outline', label: 'Paid Collab' },
    ],
    whenWeShoot: {
      primary: 'Early July',
      secondary: 'Weekday, Morning',
    },
    host: {
      id: 'ananya',
      name: 'Ananya',
      role: 'Music Creator',
      avatar: 'https://i.pravatar.cc/200?img=47',
      verified: true,
    },
  },
  {
    id: '4',
    creatorInitial: 'J',
    avatarColor: '#8B6914',
    title: 'Choreo swap for Reels series',
    paymentStatus: 'free',
    location: 'Hyderabad',
    date: 'Jul 3, 2026',
    time: '5:00 PM',
    tag: 'Choreo swap',
    description: 'Trade choreo ideas and film a duet for both our pages.',
    reference: {
      url: 'https://www.tiktok.com/@scout2015/video/6718339390841594118',
      clipStartSeconds: 12,
      clipEndSeconds: 28,
    },
    expectations: [
      {
        icon: 'swap-horizontal-outline',
        label: 'Choreo Exchange',
        tint: 'rgba(200, 240, 40, 0.12)',
      },
      {
        icon: 'happy-outline',
        label: 'Casual Vibe',
        tint: 'rgba(255, 180, 100, 0.12)',
      },
      {
        icon: 'people-outline',
        label: 'Mutual Promo',
        tint: 'rgba(180, 140, 255, 0.12)',
      },
      {
        icon: 'refresh-outline',
        label: 'Flexible Format',
        tint: 'rgba(255, 140, 180, 0.12)',
      },
    ],
    shootPreferences: [
      { icon: 'location-outline', label: 'Anywhere in City' },
      { icon: 'person-add-outline', label: 'Solo or Duo' },
    ],
    whenWeShoot: {
      primary: 'Mid July',
      secondary: 'Evening',
    },
    host: {
      id: 'jay',
      name: 'Jay',
      role: 'Dance Creator',
      avatar: 'https://i.pravatar.cc/200?img=3',
      verified: false,
    },
  },
  {
    id: '5',
    creatorInitial: 'R',
    avatarColor: '#2D6A4F',
    title: 'Live session — freestyle pair',
    paymentStatus: 'paid',
    location: 'Hyderabad',
    date: 'Jul 5, 2026',
    time: '8:00 PM',
    tag: 'Freestyle',
    description: 'Freestyle dance session — looking for a partner to jam on camera.',
    reference: {
      url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    },
    expectations: [
      {
        icon: 'flash-outline',
        label: 'Freestyle Flow',
        tint: 'rgba(200, 240, 40, 0.12)',
      },
      {
        icon: 'happy-outline',
        label: 'No Pressure',
        tint: 'rgba(255, 180, 100, 0.12)',
      },
      {
        icon: 'people-outline',
        label: 'Collab Mindset',
        tint: 'rgba(180, 140, 255, 0.12)',
      },
      {
        icon: 'refresh-outline',
        label: 'Go With the Vibe',
        tint: 'rgba(255, 140, 180, 0.12)',
      },
    ],
    shootPreferences: [
      { icon: 'location-outline', label: 'Indoor Space' },
      { icon: 'moon-outline', label: 'Evening Shoot' },
    ],
    whenWeShoot: {
      primary: 'This Month',
      secondary: 'Friday, Night',
    },
    host: {
      id: 'ravi',
      name: 'Ravi',
      role: 'Dance Creator',
      avatar: 'https://i.pravatar.cc/200?img=8',
      verified: true,
    },
  },
];

export function getOpenCallById(id: string): OpenCall | undefined {
  return mockOpenCalls.find((call) => call.id === id);
}
