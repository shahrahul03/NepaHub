/* ============================================
   NEPAHUB DESIGN TOKENS — JavaScript Access
   ============================================ */

export const colors = {
  primary: '#0F172A',
  primaryHover: '#1E293B',
  primaryLight: '#F1F5F9',
  secondary: '#FFFFFF',
  accent: '#F59E0B',
  accentHover: '#D97706',
  accentLight: '#FFFBEB',
  background: '#F8FAFC',
  surface: '#FFFFFF',
  foreground: '#111827',
  muted: '#64748B',
  mutedLight: '#94A3B8',
  border: '#E2E8F0',
  borderLight: '#F1F5F9',
  success: '#22C55E',
  successLight: '#F0FDF4',
  warning: '#F59E0B',
  warningLight: '#FFFBEB',
  error: '#EF4444',
  errorLight: '#FEF2F2',
  info: '#3B82F6',
  infoLight: '#EFF6FF',
} as const

export const spacing = {
  0: 0,
  1: 4,
  2: 8,
  3: 12,
  4: 16,
  5: 20,
  6: 24,
  8: 32,
  10: 40,
  12: 48,
  16: 64,
  20: 80,
  24: 96,
} as const

export const radius = {
  sm: 6,
  md: 8,
  lg: 12,
  xl: 16,
  '2xl': 24,
  full: 9999,
} as const

export const shadows = {
  sm: '0 1px 2px 0 rgba(15, 23, 42, 0.05)',
  md: '0 4px 6px -1px rgba(15, 23, 42, 0.08), 0 2px 4px -2px rgba(15, 23, 42, 0.05)',
  lg: '0 10px 15px -3px rgba(15, 23, 42, 0.08), 0 4px 6px -4px rgba(15, 23, 42, 0.05)',
  xl: '0 20px 25px -5px rgba(15, 23, 42, 0.1), 0 8px 10px -6px rgba(15, 23, 42, 0.05)',
  '2xl': '0 25px 50px -12px rgba(15, 23, 42, 0.15)',
} as const

export const typography = {
  display: { size: 56, lineHeight: 1.1, weight: 700, letterSpacing: '-0.02em' },
  h1: { size: 40, lineHeight: 1.2, weight: 600, letterSpacing: '-0.01em' },
  h2: { size: 32, lineHeight: 1.25, weight: 600 },
  h3: { size: 24, lineHeight: 1.3, weight: 600 },
  h4: { size: 20, lineHeight: 1.35, weight: 500 },
  body: { size: 16, lineHeight: 1.5, weight: 400 },
  caption: { size: 14, lineHeight: 1.5, weight: 400 },
  small: { size: 12, lineHeight: 1.5, weight: 400 },
} as const
