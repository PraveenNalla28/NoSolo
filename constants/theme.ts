export const colors = {
  backgroundBaseTop: '#3D5236',
  backgroundBaseMid: '#243828',
  backgroundBaseBottom: '#080B09',

  glowLeft: '#C8E84A',
  glowRight: '#5A6E48',

  accent: '#C8F028',
  accentGlow: 'rgba(200, 240, 40, 0.4)',

  white: '#FFFFFF',
  textPrimary: '#FFFFFF',
  textSecondary: 'rgba(255, 255, 255, 0.62)',
  textMuted: 'rgba(255, 255, 255, 0.42)',

  glassFill: 'rgba(255, 255, 255, 0.045)',
  glassFillTint: 'rgba(160, 190, 130, 0.06)',
  glassBorder: 'rgba(255, 255, 255, 0.16)',
  glassBorderSoft: 'rgba(255, 255, 255, 0.08)',

  navBarFill: 'rgba(255, 255, 255, 0.05)',
  navBarFillTint: 'rgba(140, 170, 110, 0.07)',

  paid: '#C8F028',
  free: 'rgba(255, 255, 255, 0.58)',
} as const;

export const radii = {
  card: 28,
  pill: 999,
  nav: 36,
  icon: 999,
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 20,
  xl: 24,
  xxl: 32,
} as const;

export const typography = {
  logo: {
    fontSize: 28,
    fontWeight: '700' as const,
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 13,
    fontWeight: '400' as const,
    letterSpacing: 0.1,
  },
  cardTitle: {
    fontSize: 14,
    fontWeight: '500' as const,
    letterSpacing: 0,
  },
  cardMeta: {
    fontSize: 13,
    fontWeight: '400' as const,
  },
  badge: {
    fontSize: 12,
    fontWeight: '600' as const,
    letterSpacing: 0.3,
  },
} as const;

export const shadows = {
  accentGlow: {
    shadowColor: colors.accent,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 14,
    elevation: 8,
  },
  card: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
  },
} as const;
