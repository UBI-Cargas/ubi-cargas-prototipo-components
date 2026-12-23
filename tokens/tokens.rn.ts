/**
 * UBI Cargas Design System Tokens — React Native / Expo (~54 / RN 0.81)
 * Direção visual oficial: UBI Estrada (#164B35 / #287D50 / #F2BD38 / #F5F6F2 / #222B26)
 * Tipografia única: Inter (400 / 500 / 600 / 700)
 */

export const ubiColors = {
  brandPrimary: '#164B35',
  brandPrimaryHover: '#103A29',
  brandSecondary: '#287D50',
  brandAccent: '#F2BD38',
  brandAccentText: '#6B4900',
  brandSoft: '#EAF4EE',
  brandSoftBorder: '#C5DFD0',

  canvas: '#EDF0EB',
  surface: '#FFFFFF',
  surfaceSecondary: '#F5F7F3',
  surfaceContextual: '#E2EBE3',
  surfaceSelected: '#E4EFE7',
  surfaceAttention: '#F8F0D9',
  subtle: '#F5F7F3',
  border: '#DBE2D9',
  borderStrong: '#C5D2C7',

  textPrimary: '#222B26',
  textSecondary: '#4E5C54',
  textMuted: '#6B7870',

  success: '#287D50',
  successBg: '#EAF4EE',
  warning: '#9E6B00',
  warningBg: '#FFF9E6',
  danger: '#B42323',
  dangerBg: '#FFF3F3',
  info: '#1F4C7A',
  infoBg: '#EEF6FF',
  whatsapp: '#1E7D4A',
  ai: '#5A3A9E',
  aiBg: '#F8F6FD',
} as const;

export const ubiTypography = {
  family: {
    regular: 'Inter_400Regular',
    medium: 'Inter_500Medium',
    semibold: 'Inter_600SemiBold',
    bold: 'Inter_700Bold',
  },
  size: {
    xs: 12,
    sm: 13,
    md: 14,
    lg: 16,
    xl: 18,
    title: 22,
    price: 24,
  },
} as const;

export const ubiSpacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
} as const;

export const ubiRadius = {
  badge: 5,
  control: 8,
  card: 10,
  sheet: 16,
} as const;

export const ubiA11y = {
  minTouchHeight: 44,
  minTouchWidth: 44,
  minContrastNormal: 4.5,
  minContrastLarge: 3.0,
} as const;
