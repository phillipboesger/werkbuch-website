//  Generated from design/tokens/tokens.json by design/tools/build-tokens.mjs. Do not edit.
// React / React Native / TS. Apps use the system font (fonts.app) for Dynamic Type.
export const color = {
  night: {
    bg: '#12385F',
    bgSection: '#174470',
    surface: '#1D5183',
    surfaceRaised: '#2E6CA3',
    surfaceGlass: 'rgba(16, 54, 92, 0.6)',
    text: '#FFFFFF',
    textBody: '#EEF8FF',
    textMuted: '#C4DCEF',
    textDisabled: '#8FB9E0',
    accent: '#62D6FF',
    accentHover: '#A8ECFF',
    accentPressed: '#2BB3EE',
    onAccent: '#0F3358',
    accentTint: 'rgba(98, 214, 255, 0.14)',
    link: '#BDEEFF',
    linkHover: '#A8ECFF',
    borderSubtle: 'rgba(190, 242, 255, 0.08)',
    border: 'rgba(160, 232, 255, 0.13)',
    borderStrong: 'rgba(160, 232, 255, 0.6)',
    focus: '#62D6FF',
    warm: '#FFC266',
    onWarm: '#0F3358',
    success: '#5EE29A',
    warning: '#FFC24B',
    danger: '#FFADBC',
    successTint: 'rgba(94, 226, 154, 0.14)',
    warningTint: 'rgba(255, 194, 75, 0.14)',
    dangerTint: 'rgba(255, 173, 188, 0.14)',
  },
  day: {
    bg: '#F2F8FC',
    bgSection: '#E2EFFA',
    surface: '#FFFFFF',
    surfaceRaised: '#FFFFFF',
    surfaceGlass: 'rgba(255, 255, 255, 0.82)',
    text: '#0B2A4C',
    textBody: '#0F3358',
    textMuted: '#4C6B88',
    textDisabled: '#6F8EAB',
    accent: '#0A6EA6',
    accentHover: '#075A8A',
    accentPressed: '#074D78',
    onAccent: '#FFFFFF',
    accentTint: '#E2F6FF',
    link: '#0A6EA6',
    linkHover: '#075A8A',
    borderSubtle: '#DCEBF5',
    border: '#C6DCF0',
    borderStrong: '#6F8EAB',
    focus: '#0A6EA6',
    warm: '#FFC266',
    onWarm: '#0F3358',
    success: '#0F7A42',
    warning: '#8A5300',
    danger: '#B3213C',
    successTint: '#E6F7ED',
    warningTint: '#FFF4DD',
    dangerTint: '#FDEAEE',
  },
} as const;
export const space = { s1: 4, s2: 8, s3: 12, s4: 16, s5: 24, s6: 32, s7: 48, s8: 64, s9: 96 } as const;
export const radius = { xs: 6, sm: 10, md: 20, lg: 26, xl: 34, pill: 999 } as const;
export const hit = { min: 44, glove: 56 } as const;
export const duration = { fast: 150, base: 200, slow: 300, reveal: 600 } as const;
export const fonts = { sans: 'Geist', mono: 'Geist Mono', app: 'System' } as const;
// Sizes follow iOS Dynamic Type defaults; for mono roles set fontFamily Platform.select({ ios: 'Menlo', android: 'monospace' }).
export const type = {
  display: { fontSize: 34, lineHeight: 36, fontWeight: '800', mono: false },
  h1: { fontSize: 28, lineHeight: 30, fontWeight: '800', mono: false },
  h2: { fontSize: 22, lineHeight: 24, fontWeight: '700', mono: false },
  h3: { fontSize: 20, lineHeight: 25, fontWeight: '700', mono: false },
  lead: { fontSize: 20, lineHeight: 32, fontWeight: '400', mono: false },
  body: { fontSize: 17, lineHeight: 27, fontWeight: '400', mono: false },
  small: { fontSize: 15, lineHeight: 23, fontWeight: '400', mono: false },
  caption: { fontSize: 13, lineHeight: 19, fontWeight: '500', mono: false },
  label: { fontSize: 12, lineHeight: 16, fontWeight: '600', mono: true },
  code: { fontSize: 13, lineHeight: 20, fontWeight: '400', mono: true },
} as const;
export type Theme = keyof typeof color;
export type TypeRole = keyof typeof type;
