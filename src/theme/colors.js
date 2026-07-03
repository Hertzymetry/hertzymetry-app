// Color palette matching the web dashboard's Tailwind CSS classes exactly
export const palette = {
  slate: { 50: '#f8fafc', 100: '#f1f5f9', 200: '#e2e8f0', 300: '#cbd5e1', 400: '#94a3b8', 500: '#64748b', 600: '#475569', 700: '#334155', 800: '#1e293b', 900: '#0f172a', 950: '#020617' },
  sky: { 50: '#f0f9ff', 100: '#e0f2fe', 200: '#bae6fd', 400: '#38bdf8', 500: '#0ea5e9', 600: '#0284c7', 900: '#0c4a6e', 950: '#082f49' },
  cyan: { 400: '#22d3ee' },
  emerald: { 50: '#ecfdf5', 100: '#d1fae5', 400: '#34d399', 500: '#10b981', 600: '#059669', 700: '#047857', 900: '#064e3b', 950: '#022c22' },
  rose: { 50: '#fff1f2', 100: '#ffe4e6', 400: '#fb7185', 500: '#f43f5e', 600: '#e11d48', 700: '#be123c', 900: '#881337', 950: '#4c0519' },
  amber: { 50: '#fffbeb', 100: '#fef3c7', 400: '#fbbf24', 500: '#f59e0b', 600: '#d97706', 700: '#b45309', 900: '#78350f', 950: '#451a03' },
  violet: { 50: '#f5f3ff', 100: '#ede9fe', 400: '#a78bfa', 500: '#8b5cf6', 600: '#7c3aed', 900: '#4c1d95', 950: '#2e1065' },
  fuchsia: { 500: '#d946ef' },
};

export const lightTheme = {
  background: palette.slate[50], surface: '#ffffff', surfaceAlt: palette.slate[50], surfaceBorder: `${palette.slate[200]}cc`,
  textPrimary: palette.slate[800], textSecondary: palette.slate[500], textTertiary: palette.slate[400], textInverse: '#ffffff',
  border: palette.slate[200], borderLight: palette.slate[100],
  primary: palette.sky[500], primaryLight: palette.sky[50], primaryBorder: palette.sky[100], primaryText: palette.sky[600],
  success: palette.emerald[500], successLight: palette.emerald[50], successBorder: palette.emerald[100], successText: palette.emerald[700],
  danger: palette.rose[500], dangerLight: palette.rose[50], dangerBorder: palette.rose[100], dangerText: palette.rose[700],
  warning: palette.amber[500], warningLight: palette.amber[50], warningBorder: palette.amber[100], warningText: palette.amber[700],
  info: palette.violet[500], infoLight: palette.violet[50], infoBorder: palette.violet[100], infoText: palette.violet[600],
  chartRed: '#ef4444', chartGreen: '#10b981', chartBlue: '#0ea5e9', chartGrid: '#f1f5f9', chartTick: '#94a3b8',
  headerBg: 'rgba(255,255,255,0.9)', tabBarBg: '#ffffff', tabBarBorder: palette.slate[200], cardShadow: 'rgba(0,0,0,0.04)',
  avatarGradientStart: palette.violet[500], avatarGradientEnd: palette.fuchsia[500],
  brandGradientStart: palette.sky[500], brandGradientEnd: palette.cyan[400],
};

export const darkTheme = {
  background: palette.slate[950], surface: palette.slate[900], surfaceAlt: palette.slate[950], surfaceBorder: palette.slate[800],
  textPrimary: palette.slate[100], textSecondary: palette.slate[400], textTertiary: palette.slate[500], textInverse: '#ffffff',
  border: palette.slate[800], borderLight: palette.slate[800],
  primary: palette.sky[500], primaryLight: `${palette.sky[950]}33`, primaryBorder: `${palette.sky[900]}80`, primaryText: palette.sky[400],
  success: palette.emerald[500], successLight: `${palette.emerald[950]}33`, successBorder: `${palette.emerald[900]}80`, successText: palette.emerald[400],
  danger: palette.rose[500], dangerLight: `${palette.rose[950]}33`, dangerBorder: `${palette.rose[900]}80`, dangerText: palette.rose[400],
  warning: palette.amber[500], warningLight: `${palette.amber[950]}33`, warningBorder: `${palette.amber[900]}80`, warningText: palette.amber[400],
  info: palette.violet[500], infoLight: `${palette.violet[950]}33`, infoBorder: `${palette.violet[900]}80`, infoText: palette.violet[400],
  chartRed: '#ef4444', chartGreen: '#10b981', chartBlue: '#0ea5e9', chartGrid: '#334155', chartTick: '#64748b',
  headerBg: 'rgba(15,23,42,0.9)', tabBarBg: palette.slate[900], tabBarBorder: palette.slate[800], cardShadow: 'rgba(0,0,0,0.2)',
  avatarGradientStart: palette.violet[500], avatarGradientEnd: palette.fuchsia[500],
  brandGradientStart: palette.sky[500], brandGradientEnd: palette.cyan[400],
};
