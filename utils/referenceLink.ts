import { Ionicons } from '@expo/vector-icons';

export type ReferencePlatform =
  | 'youtube'
  | 'instagram'
  | 'tiktok'
  | 'spotify'
  | 'soundcloud'
  | 'other';

export type OpenCallReference = {
  url: string;
  /** Clip start in seconds, e.g. 105 = 1:45 */
  clipStartSeconds?: number;
  /** Clip end in seconds, e.g. 135 = 2:15 */
  clipEndSeconds?: number;
};

export type ReferenceMetadata = {
  title?: string;
  thumbnailUrl?: string;
  authorName?: string;
};

export type PlatformConfig = {
  platform: ReferencePlatform;
  label: string;
  icon: keyof typeof Ionicons.glyphMap;
  accent: string;
};

const PLATFORM_RULES: { platform: ReferencePlatform; patterns: RegExp[] }[] = [
  { platform: 'youtube', patterns: [/youtube\.com/, /youtu\.be/] },
  { platform: 'instagram', patterns: [/instagram\.com/, /instagr\.am/] },
  { platform: 'tiktok', patterns: [/tiktok\.com/, /vm\.tiktok\.com/] },
  { platform: 'spotify', patterns: [/spotify\.com/, /open\.spotify\.com/] },
  { platform: 'soundcloud', patterns: [/soundcloud\.com/] },
];

export const PLATFORM_CONFIG: Record<ReferencePlatform, PlatformConfig> = {
  youtube: {
    platform: 'youtube',
    label: 'YouTube',
    icon: 'logo-youtube',
    accent: '#FF4444',
  },
  instagram: {
    platform: 'instagram',
    label: 'Instagram',
    icon: 'logo-instagram',
    accent: '#E1306C',
  },
  tiktok: {
    platform: 'tiktok',
    label: 'TikTok',
    icon: 'logo-tiktok',
    accent: '#FFFFFF',
  },
  spotify: {
    platform: 'spotify',
    label: 'Spotify',
    icon: 'musical-notes',
    accent: '#1DB954',
  },
  soundcloud: {
    platform: 'soundcloud',
    label: 'SoundCloud',
    icon: 'cloud-outline',
    accent: '#FF5500',
  },
  other: {
    platform: 'other',
    label: 'Link',
    icon: 'link-outline',
    accent: '#C8F028',
  },
};

export function detectReferencePlatform(url: string): ReferencePlatform {
  const lower = url.toLowerCase();
  for (const rule of PLATFORM_RULES) {
    if (rule.patterns.some((pattern) => pattern.test(lower))) {
      return rule.platform;
    }
  }
  return 'other';
}

export function extractYouTubeVideoId(url: string): string | null {
  const patterns = [
    /youtu\.be\/([a-zA-Z0-9_-]{11})/,
    /youtube\.com\/watch\?v=([a-zA-Z0-9_-]{11})/,
    /youtube\.com\/shorts\/([a-zA-Z0-9_-]{11})/,
    /youtube\.com\/embed\/([a-zA-Z0-9_-]{11})/,
  ];
  for (const pattern of patterns) {
    const match = url.match(pattern);
    if (match?.[1]) return match[1];
  }
  return null;
}

export function formatTimestamp(totalSeconds: number): string {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${seconds.toString().padStart(2, '0')}`;
}

export type ClipInfo = {
  hasClip: boolean;
  rangeLabel: string;
  durationLabel: string;
  compactLabel: string;
};

export function getClipInfo(
  startSeconds?: number,
  endSeconds?: number,
): ClipInfo | null {
  if (startSeconds == null && endSeconds == null) return null;

  if (startSeconds != null && endSeconds != null && endSeconds > startSeconds) {
    const duration = endSeconds - startSeconds;
    const start = formatTimestamp(startSeconds);
    const end = formatTimestamp(endSeconds);
    return {
      hasClip: true,
      rangeLabel: `${start} → ${end}`,
      durationLabel: `${duration}s hook`,
      compactLabel: `Clip · ${start}–${end}`,
    };
  }

  if (startSeconds != null) {
    const start = formatTimestamp(startSeconds);
    return {
      hasClip: true,
      rangeLabel: `From ${start}`,
      durationLabel: 'From this point',
      compactLabel: `Starts at ${start}`,
    };
  }

  if (endSeconds != null) {
    const end = formatTimestamp(endSeconds);
    return {
      hasClip: true,
      rangeLabel: `Until ${end}`,
      durationLabel: 'Up to this point',
      compactLabel: `Ends at ${end}`,
    };
  }

  return null;
}

export function buildReferenceOpenUrl(
  url: string,
  platform: ReferencePlatform,
  clipStartSeconds?: number,
): string {
  if (clipStartSeconds == null || clipStartSeconds <= 0) return url;

  if (platform === 'youtube') {
    const videoId = extractYouTubeVideoId(url);
    if (videoId) {
      return `https://www.youtube.com/watch?v=${videoId}&t=${clipStartSeconds}`;
    }
  }

  if (platform === 'spotify') {
    const separator = url.includes('?') ? '&' : '?';
    return `${url}${separator}t=${clipStartSeconds * 1000}`;
  }

  return url;
}

export function shortenUrl(url: string, maxLength = 32): string {
  try {
    const { hostname, pathname } = new URL(url);
    const path =
      pathname.length > 12 ? `${pathname.slice(0, 12)}…` : pathname;
    const compact = `${hostname.replace('www.', '')}${path}`;
    return compact.length > maxLength
      ? `${compact.slice(0, maxLength)}…`
      : compact;
  } catch {
    return url.length > maxLength ? `${url.slice(0, maxLength)}…` : url;
  }
}

async function fetchOEmbed(
  oembedUrl: string,
): Promise<ReferenceMetadata | null> {
  try {
    const response = await fetch(oembedUrl);
    if (!response.ok) return null;
    const data = (await response.json()) as {
      title?: string;
      thumbnail_url?: string;
      author_name?: string;
    };
    return {
      title: data.title,
      thumbnailUrl: data.thumbnail_url,
      authorName: data.author_name,
    };
  } catch {
    return null;
  }
}

export async function fetchReferenceMetadata(
  url: string,
  platform: ReferencePlatform,
): Promise<ReferenceMetadata | null> {
  const encoded = encodeURIComponent(url);

  if (platform === 'youtube') {
    const fromOembed = await fetchOEmbed(
      `https://www.youtube.com/oembed?url=${encoded}&format=json`,
    );
    if (fromOembed?.thumbnailUrl) return fromOembed;

    const videoId = extractYouTubeVideoId(url);
    if (videoId) {
      return {
        title: fromOembed?.title,
        authorName: fromOembed?.authorName,
        thumbnailUrl: `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`,
      };
    }
    return fromOembed;
  }

  if (platform === 'spotify') {
    return fetchOEmbed(`https://open.spotify.com/oembed?url=${encoded}`);
  }

  if (platform === 'tiktok') {
    return fetchOEmbed(`https://www.tiktok.com/oembed?url=${encoded}`);
  }

  return null;
}
