// ============================================================
// NAMAZ HOCASI - Core Type Definitions
// ============================================================

export type ThemeMode = 'light' | 'dark';

export type UserLevel = 'beginner' | 'intermediate' | 'advanced';

export type PrayerName =
  | 'sabah'
  | 'ogle'
  | 'ikindi'
  | 'aksam'
  | 'yatsi';

export type RakatType = 'farz' | 'sunnet' | 'vitir' | 'nafile';

export interface PrayerStep {
  id: string;
  order: number;
  title: string;
  arabicText?: string;
  transliteration?: string;
  translation?: string;
  description: string;
  detailedDescription: string;
  positionEmoji: string;
  positionColor: string;
  duration: number; // seconds
  audioKey?: string;
  tips: string[];
  isKeyStep: boolean;
}

export interface RakatInfo {
  type: RakatType;
  count: number;
  label: string;
}

export interface Prayer {
  id: PrayerName;
  name: string;
  arabicName: string;
  time: string;
  timeRange: string;
  rakats: RakatInfo[];
  totalRakats: number;
  description: string;
  color: string;
  gradientColors: [string, string];
  icon: string;
  steps: PrayerStep[];
  importance: string;
  virtues: string[];
}

export interface UserProgress {
  prayerId: PrayerName;
  completedSteps: string[];
  lastPracticed: string | null;
  practiceCount: number;
  masteryLevel: number; // 0-100
  isFavorite: boolean;
  notes: string;
}

export interface DailyStreak {
  currentStreak: number;
  longestStreak: number;
  lastPracticeDate: string | null;
  totalPracticeDays: number;
}

export interface UserProfile {
  name: string;
  level: UserLevel;
  joinDate: string;
  preferredLanguage: 'tr' | 'ar' | 'en';
  showArabicText: boolean;
  showTransliteration: boolean;
  showTranslation: boolean;
  audioEnabled: boolean;
  hapticEnabled: boolean;
  fontSize: 'small' | 'medium' | 'large';
  themeMode: ThemeMode;
  onboardingCompleted: boolean;
}

export interface AppState {
  userProfile: UserProfile;
  progress: Record<PrayerName, UserProgress>;
  streak: DailyStreak;
  achievements: Achievement[];
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlockedAt: string | null;
  condition: string;
}

export interface OnboardingSlide {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  emoji: string;
  backgroundColor: string;
  textColor: string;
}

// Navigation Types
export type RootStackParamList = {
  Onboarding: undefined;
  Main: undefined;
};

export type MainTabParamList = {
  Home: undefined;
  Prayers: undefined;
  Progress: undefined;
  Settings: undefined;
};

export type PrayerStackParamList = {
  PrayerList: undefined;
  PrayerDetail: { prayerId: PrayerName };
  PrayerGuide: { prayerId: PrayerName; startStep?: number };
  StepDetail: { prayerId: PrayerName; stepId: string };
};