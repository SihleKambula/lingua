/**
 * Lingua Design System — Design Tokens
 *
 * Single source of truth for all design values.
 * Use these in StyleSheet, inline styles, or anywhere CSS variables can't reach.
 */

// ── Brand / Primary ──────────────────────────────────────────
export const colors = {
  // Primary brand palette
  linguaPurple:      '#6C4EF5',
  linguaDeepPurple:  '#5B3BF6',
  linguaBlue:        '#4D8BFF',
  linguaGreen:       '#21C16B',

  // Semantic
  success:           '#21C16B',
  warning:           '#FFC800',
  streak:            '#FF8A00',
  error:             '#FF4D4F',
  info:              '#4D8BFF',

  // Neutrals
  textPrimary:       '#0D1328',
  textSecondary:     '#6B7280',
  border:            '#E5E7EB',
  surface:           '#F6F7FB',
  background:        '#FFFFFF',
} as const;

export type ColorKey = keyof typeof colors;

// ── Typography ───────────────────────────────────────────────
export const typography = {
  fontFamily: {
    regular:   'Poppins-Regular',
    medium:    'Poppins-Medium',
    semiBold:  'Poppins-SemiBold',
    bold:      'Poppins-Bold',
  },

  // Font sizes (design spec in px)
  fontSize: {
    h1:        32,
    h2:        24,
    h3:        20,
    h4:        16,
    bodyLg:    16,
    bodyMd:    14,
    bodySm:    13,
    caption:   11,
  },

  // Line heights (multiplier)
  lineHeight: {
    h1:        1.2,
    h2:        1.3,
    h3:        1.3,
    h4:        1.4,
    bodyLg:    1.6,
    bodyMd:    1.6,
    bodySm:    1.6,
    caption:   1.4,
  },

  // Font weights (for reference / web)
  fontWeight: {
    regular:   '400',
    medium:    '500',
    semiBold:  '600',
    bold:      '700',
  },
} as const;

// ── Spacing ──────────────────────────────────────────────────
export const spacing = {
  xs:     4,
  sm:     8,
  md:     12,
  base:   16,
  lg:     20,
  xl:     24,
  '2xl':  32,
  '3xl':  40,
  '4xl':  48,
} as const;

// ── Border Radius ─────────────────────────────────────────────
export const radius = {
  sm:     8,
  md:     12,
  lg:     16,
  xl:     20,
  full:   9999,
} as const;

// ── Shadows ───────────────────────────────────────────────────
// React Native shadow values
export const shadows = {
  sm: {
    shadowColor:   '#000',
    shadowOffset:  { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius:  3,
    elevation:     2,
  },
  md: {
    shadowColor:   '#000',
    shadowOffset:  { width: 0, height: 4 },
    shadowOpacity: 0.10,
    shadowRadius:  12,
    elevation:     4,
  },
  lg: {
    shadowColor:   '#000',
    shadowOffset:  { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius:  24,
    elevation:     8,
  },
} as const;
