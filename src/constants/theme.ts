/**
 * SafeDrive Design System
 *
 * Color palette drawn from warm rose / pink / cream tones.
 * Typography: Poppins (Regular, Medium, SemiBold, Bold).
 *
 * Reference palette (from design board):
 *   #F8D3AB  #FEB1A8  #E876A1  #F5D924
 *   #BB0E35  #BA1247  #FED457  #F17498
 *   #F8A29D  #FAD1BE  #FDE8EE
 */

import { Platform } from 'react-native';

export const Colors = {
  // Primary — Deep Rose / Wine
  primary: '#E8376A',
  primaryLight: '#E8376A',
  primaryDark: '#BA1247',
  primaryMuted: '#FDE8EE',

  // Secondary — Soft Mint
  secondary: '#5DB075',
  secondaryLight: '#C8E6C9',
  secondaryDark: '#3D8A55',

  // Accent — Warm Blush / Cream
  accent: '#FAD1BE',
  accentDark: '#F8A29D',
  accentGold: '#FED457',

  // Background & Surface
  background: '#FFF5F7',
  surface: '#FFFFFF',
  surfaceElevated: '#FFF0F3',
  card: '#FFFFFF',
  cardBorder: '#FCE4EC',

  // Text
  text: '#2D1B23',
  textSecondary: '#7A5A66',
  textMuted: '#B89AA5',
  textOnPrimary: '#FFFFFF',

  // Status
  success: '#4CAF50',
  successLight: '#E8F5E9',
  warning: '#FF9800',
  warningLight: '#FFF3E0',
  danger: '#E53935',
  dangerLight: '#FFEBEE',
  info: '#5C6BC0',
  infoLight: '#E8EAF6',

  // Score colors
  scoreExcellent: '#5DB075',
  scoreGood: '#FED457',
  scoreFair: '#F8A29D',
  scorePoor: '#E8376A',

  // Misc
  overlay: 'rgba(45, 27, 35, 0.5)',
  shadow: 'rgba(186, 18, 71, 0.08)',
  divider: '#F5E0E6',
} as const;

export const Fonts = {
  regular: 'Poppins_400Regular',
  medium: 'Poppins_500Medium',
  semiBold: 'Poppins_600SemiBold',
  bold: 'Poppins_700Bold',
} as const;

export const Typography = {
  size: {
    xs: 10,
    sm: 12,
    md: 14,
    base: 16,
    lg: 18,
    xl: 22,
    '2xl': 28,
    '3xl': 34,
    '4xl': 42,
  },
} as const;

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  base: 16,
  lg: 20,
  xl: 24,
  '2xl': 32,
  '3xl': 40,
  '4xl': 48,
} as const;

export const BorderRadius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  '2xl': 24,
  full: 9999,
} as const;

export const Shadows = {
  sm: Platform.select({
    web: { boxShadow: `0px 2px 4px ${Colors.shadow}` },
    default: {
      shadowColor: Colors.primary,
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.08,
      shadowRadius: 4,
      elevation: 2,
    },
  }),
  md: Platform.select({
    web: { boxShadow: `0px 4px 12px ${Colors.shadow}` },
    default: {
      shadowColor: Colors.primary,
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.1,
      shadowRadius: 8,
      elevation: 4,
    },
  }),
} as any;
