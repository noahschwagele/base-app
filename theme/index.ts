import { DarkTheme, DefaultTheme, type Theme as NavTheme } from '@react-navigation/native';

export type ThemeMode = 'light' | 'dark';

const sharedTokens = {
  radius: { sm: 8, md: 12, lg: 16, xl: 24, pill: 999 },
  spacing: { xs: 4, sm: 8, md: 12, lg: 16, xl: 24, xxl: 32 },
} as const;

interface Palette {
  primary: string;
  onPrimary: string;
  primaryContainer: string;
  onPrimaryContainer: string;
  secondary: string;
  onSecondary: string;
  background: string;
  surface: string;
  surfaceAlt: string;
  border: string;
  text: string;
  textMuted: string;
  link: string;
  danger: string;
  success: string;
  warning: string;
  info: string;
  shadow: string;
}

const lightPalette: Palette = {
  primary: '#5B5BF0',
  onPrimary: '#FFFFFF',
  primaryContainer: '#E8E8FF',
  onPrimaryContainer: '#1E1B6E',
  secondary: '#64748B',
  onSecondary: '#FFFFFF',
  background: '#F5F6FB',
  surface: '#FFFFFF',
  surfaceAlt: '#EEF0F8',
  border: '#E3E6F0',
  text: '#11142B',
  textMuted: '#6B7089',
  link: '#4747D6',
  danger: '#E5484D',
  success: '#16A34A',
  warning: '#D97706',
  info: '#2563EB',
  shadow: '#1B1F4B',
};

const darkPalette: Palette = {
  primary: '#8B8BFF',
  onPrimary: '#0B0D17',
  primaryContainer: '#2B2B6E',
  onPrimaryContainer: '#E3E3FF',
  secondary: '#94A3B8',
  onSecondary: '#0B0D17',
  background: '#0B0D17',
  surface: '#151826',
  surfaceAlt: '#1E2233',
  border: '#2A2F45',
  text: '#F2F3FA',
  textMuted: '#9AA0B8',
  link: '#A5A5FF',
  danger: '#FF7B80',
  success: '#4ADE80',
  warning: '#FBBF24',
  info: '#60A5FA',
  shadow: '#000000',
};

const buildTheme = (mode: ThemeMode, palette: Palette) => ({
  name: mode,
  dark: mode === 'dark',
  colors: {
    primary: palette.primary,
    onPrimary: palette.onPrimary,
    primaryContainer: palette.primaryContainer,
    onPrimaryContainer: palette.onPrimaryContainer,
    secondary: palette.secondary,
    onSecondary: palette.onSecondary,
    background: palette.background,
    onBackground: palette.text,
    surface: palette.surface,
    onSurface: palette.text,
    surfaceAlt: palette.surfaceAlt,
    surfaceVariant: palette.surfaceAlt,
    border: palette.border,
    outline: palette.border,
    text: palette.text,
    textMuted: palette.textMuted,
    onSurfaceVariant: palette.textMuted,
    link: palette.link,
    error: palette.danger,
    danger: palette.danger,
    success: palette.success,
    warning: palette.warning,
    info: palette.info,
    shadow: palette.shadow,
    tabIconActive: palette.primary,
    tabIconInactive: palette.textMuted,
    inputBackground: palette.surface,
    inputPlaceholder: palette.textMuted,
    elevation: {
      level0: 'transparent',
      level1: palette.surface,
      level2: palette.surfaceAlt,
      level3: palette.surfaceAlt,
      level4: palette.surfaceAlt,
      level5: palette.surfaceAlt,
    },
  },
  components: {
    screen: { background: palette.background },
    card: {
      background: palette.surface,
      borderColor: palette.border,
      borderRadius: sharedTokens.radius.xl,
    },
    button: {
      borderRadius: sharedTokens.radius.lg,
      paddingVertical: sharedTokens.spacing.md,
      paddingHorizontal: sharedTokens.spacing.lg,
    },
    input: {
      background: palette.surface,
      borderColor: palette.border,
      text: palette.text,
      placeholder: palette.textMuted,
      borderRadius: sharedTokens.radius.lg,
      paddingHorizontal: sharedTokens.spacing.lg,
      paddingVertical: sharedTokens.spacing.md,
    },
  },
  tokens: sharedTokens,
});

export type AppTheme = ReturnType<typeof buildTheme>;
export type AppColors = AppTheme['colors'];

export const Lighttheme = buildTheme('light', lightPalette);
export const Darktheme = buildTheme('dark', darkPalette);

export const getThemeByMode = (mode: ThemeMode): AppTheme =>
  mode === 'dark' ? Darktheme : Lighttheme;

export const createNavigationTheme = (appTheme: AppTheme): NavTheme => {
  const baseTheme = appTheme.dark ? DarkTheme : DefaultTheme;

  return {
    ...baseTheme,
    colors: {
      ...baseTheme.colors,
      primary: appTheme.colors.primary,
      background: appTheme.colors.background,
      card: appTheme.colors.surface,
      text: appTheme.colors.text,
      border: appTheme.colors.border,
      notification: appTheme.colors.primary,
    },
  };
};

export const NavThemeLight = createNavigationTheme(Lighttheme);
export const NavThemeDark = createNavigationTheme(Darktheme);
