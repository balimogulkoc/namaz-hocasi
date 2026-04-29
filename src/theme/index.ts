// ============================================================
// NAMAZ HOCASI - Design System & Theme
// ============================================================

export const Colors = {
  // Primary Islamic Green Palette
  primary: {
    50: '#E8F5E9',
    100: '#C8E6C9',
    200: '#A5D6A7',
    300: '#81C784',
    400: '#66BB6A',
    500: '#4CAF50',
    600: '#43A047',
    700: '#388E3C',
    800: '#2E7D32',
    900: '#1B5E20',
  },
  // Gold/Amber Accent
  accent: {
    50: '#FFF8E1',
    100: '#FFECB3',
    200: '#FFE082',
    300: '#FFD54F',
    400: '#FFCA28',
    500: '#FFC107',
    600: '#FFB300',
    700: '#FFA000',
    800: '#FF8F00',
    900: '#FF6F00',
  },
  // Prayer-specific colors
  prayers: {
    sabah: '#7B68EE',    // Morning - Soft Purple
    ogle: '#FF8C00',     // Noon - Orange
    ikindi: '#20B2AA',   // Afternoon - Teal
    aksam: '#DC143C',    // Evening - Crimson
    yatsi: '#191970',    // Night - Midnight Blue
  },
  // Prayer gradient pairs
  prayerGradients: {
    sabah: ['#667eea', '#764ba2'] as [string, string],
    ogle: ['#f093fb', '#f5576c'] as [string, string],
    ikindi: ['#4facfe', '#00f2fe'] as [string, string],
    aksam: ['#fa709a', '#fee140'] as [string, string],
    yatsi: ['#30cfd0', '#330867'] as [string, string],
  },
  // Neutral
  neutral: {
    0: '#FFFFFF',
    50: '#FAFAFA',
    100: '#F5F5F5',
    200: '#EEEEEE',
    300: '#E0E0E0',
    400: '#BDBDBD',
    500: '#9E9E9E',
    600: '#757575',
    700: '#616161',
    800: '#424242',
    900: '#212121',
    1000: '#000000',
  },
  // Semantic
  success: '#4CAF50',
  warning: '#FF9800',
  error: '#F44336',
  info: '#2196F3',
};

export const LightTheme = {
  mode: 'light' as const,
  colors: {
    background: '#F8F9FA',
    surface: '#FFFFFF',
    surfaceVariant: '#F0F4F0',
    primary: Colors.primary[700],
    primaryLight: Colors.primary[100],
    primaryDark: Colors.primary[900],
    accent: Colors.accent[600],
    accentLight: Colors.accent[100],
    text: {
      primary: '#1A1A2E',
      secondary: '#4A4A6A',
      tertiary: '#8A8AA0',
      inverse: '#FFFFFF',
      arabic: '#1B5E20',
    },
    border: '#E8EAF0',
    divider: '#F0F0F5',
    card: '#FFFFFF',
    cardShadow: 'rgba(0,0,0,0.08)',
    overlay: 'rgba(0,0,0,0.5)',
    success: Colors.success,
    warning: Colors.warning,
    error: Colors.error,
    info: Colors.info,
    tabBar: '#FFFFFF',
    tabBarBorder: '#E8EAF0',
    statusBar: 'dark' as const,
    headerBackground: '#FFFFFF',
    inputBackground: '#F5F5F5',
    skeleton: '#E0E0E0',
  },
};

export const DarkTheme = {
  mode: 'dark' as const,
  colors: {
    background: '#0D1117',
    surface: '#161B22',
    surfaceVariant: '#1C2128',
    primary: Colors.primary[400],
    primaryLight: Colors.primary[900],
    primaryDark: Colors.primary[200],
    accent: Colors.accent[400],
    accentLight: Colors.accent[900],
    text: {
      primary: '#E6EDF3',
      secondary: '#8B949E',
      tertiary: '#6E7681',
      inverse: '#0D1117',
      arabic: '#81C784',
    },
    border: '#30363D',
    divider: '#21262D',
    card: '#161B22',
    cardShadow: 'rgba(0,0,0,0.3)',
    overlay: 'rgba(0,0,0,0.7)',
    success: '#3FB950',
    warning: '#D29922',
    error: '#F85149',
    info: '#58A6FF',
    tabBar: '#161B22',
    tabBarBorder: '#30363D',
    statusBar: 'light' as const,
    headerBackground: '#161B22',
    inputBackground: '#21262D',
    skeleton: '#30363D',
  },
};

export type Theme = typeof LightTheme | typeof DarkTheme;

export const Typography = {
  fontFamily: {
    regular: 'System',
    medium: 'System',
    bold: 'System',
    arabic: 'System',
  },
  fontSize: {
    xs: 11,
    sm: 13,
    base: 15,
    md: 17,
    lg: 19,
    xl: 22,
    '2xl': 26,
    '3xl': 30,
    '4xl': 36,
    '5xl': 44,
    arabic: {
      sm: 18,
      base: 22,
      lg: 28,
      xl: 34,
      '2xl': 42,
    },
  },
  lineHeight: {
    tight: 1.2,
    normal: 1.5,
    relaxed: 1.75,
    loose: 2.0,
  },
  fontWeight: {
    regular: '400' as const,
    medium: '500' as const,
    semibold: '600' as const,
    bold: '700' as const,
    extrabold: '800' as const,
  },
};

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
  '5xl': 64,
  '6xl': 80,
};

export const BorderRadius = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  '2xl': 24,
  '3xl': 32,
  full: 9999,
};

export const Shadows = {
  sm: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
  },
  lg: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 12,
    elevation: 6,
  },
  xl: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.16,
    shadowRadius: 20,
    elevation: 10,
  },
};

export const Animation = {
  duration: {
    fast: 150,
    normal: 250,
    slow: 400,
    verySlow: 600,
  },
  easing: {
    easeIn: 'ease-in',
    easeOut: 'ease-out',
    easeInOut: 'ease-in-out',
    spring: 'spring',
  },
};

export const Layout = {
  screenPadding: 20,
  cardPadding: 16,
  headerHeight: 60,
  tabBarHeight: 80,
  bottomSafeArea: 34,
};