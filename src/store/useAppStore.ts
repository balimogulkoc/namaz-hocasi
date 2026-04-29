// ============================================================
// NAMAZ HOCASI - Global State Management (Zustand)
// ============================================================

import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  UserProfile,
  UserProgress,
  DailyStreak,
  Achievement,
  PrayerName,
  ThemeMode,
} from '../types';

// ─── Default Values ───────────────────────────────────────────────────────────

const defaultProfile: UserProfile = {
  name: '',
  level: 'beginner',
  joinDate: new Date().toISOString(),
  preferredLanguage: 'tr',
  showArabicText: true,
  showTransliteration: true,
  showTranslation: true,
  audioEnabled: true,
  hapticEnabled: true,
  fontSize: 'medium',
  themeMode: 'light',
  onboardingCompleted: false,
};

const defaultProgress = (prayerId: PrayerName): UserProgress => ({
  prayerId,
  completedSteps: [],
  lastPracticed: null,
  practiceCount: 0,
  masteryLevel: 0,
  isFavorite: false,
  notes: '',
});

const defaultStreak: DailyStreak = {
  currentStreak: 0,
  longestStreak: 0,
  lastPracticeDate: null,
  totalPracticeDays: 0,
};

const PRAYER_IDS: PrayerName[] = ['sabah', 'ogle', 'ikindi', 'aksam', 'yatsi'];

const defaultProgressMap = (): Record<PrayerName, UserProgress> => {
  const map = {} as Record<PrayerName, UserProgress>;
  PRAYER_IDS.forEach((id) => {
    map[id] = defaultProgress(id);
  });
  return map;
};

const ACHIEVEMENTS: Achievement[] = [
  {
    id: 'first_prayer',
    title: 'İlk Adım',
    description: 'İlk namazını öğrenmeye başladın',
    icon: '🌟',
    unlockedAt: null,
    condition: 'complete_first_prayer',
  },
  {
    id: 'sabah_master',
    title: 'Sabah Ustası',
    description: 'Sabah namazını tam öğrendin',
    icon: '🌅',
    unlockedAt: null,
    condition: 'master_sabah',
  },
  {
    id: 'all_prayers',
    title: 'Beş Vakit',
    description: 'Tüm 5 vakit namazı öğrendin',
    icon: '🕌',
    unlockedAt: null,
    condition: 'master_all_prayers',
  },
  {
    id: 'streak_7',
    title: '7 Gün Serisi',
    description: '7 gün üst üste pratik yaptın',
    icon: '🔥',
    unlockedAt: null,
    condition: 'streak_7_days',
  },
  {
    id: 'streak_30',
    title: 'Aylık Devam',
    description: '30 gün üst üste pratik yaptın',
    icon: '💎',
    unlockedAt: null,
    condition: 'streak_30_days',
  },
  {
    id: 'practice_100',
    title: '100 Pratik',
    description: 'Toplam 100 kez pratik yaptın',
    icon: '🏆',
    unlockedAt: null,
    condition: 'total_100_practices',
  },
];

// ─── Store Interface ──────────────────────────────────────────────────────────

interface AppStore {
  // State
  userProfile: UserProfile;
  progress: Record<PrayerName, UserProgress>;
  streak: DailyStreak;
  achievements: Achievement[];
  isLoading: boolean;
  isInitialized: boolean;

  // Profile Actions
  setUserName: (name: string) => void;
  completeOnboarding: (name: string) => void;
  updateProfile: (updates: Partial<UserProfile>) => void;
  setThemeMode: (mode: ThemeMode) => void;
  toggleAudio: () => void;
  toggleHaptic: () => void;
  setFontSize: (size: 'small' | 'medium' | 'large') => void;
  toggleArabicText: () => void;
  toggleTransliteration: () => void;
  toggleTranslation: () => void;

  // Progress Actions
  markStepComplete: (prayerId: PrayerName, stepId: string) => void;
  completePrayer: (prayerId: PrayerName) => void;
  toggleFavorite: (prayerId: PrayerName) => void;
  resetProgress: (prayerId: PrayerName) => void;
  updateMastery: (prayerId: PrayerName) => void;

  // Streak Actions
  updateStreak: () => void;

  // Achievement Actions
  checkAndUnlockAchievements: () => void;

  // Persistence
  loadFromStorage: () => Promise<void>;
  saveToStorage: () => Promise<void>;

  // Computed
  getTotalMastery: () => number;
  getFavoritePrayers: () => PrayerName[];
  getRecentlyPracticed: () => PrayerName[];
}

// ─── Store Implementation ─────────────────────────────────────────────────────

export const useAppStore = create<AppStore>((set, get) => ({
  userProfile: defaultProfile,
  progress: defaultProgressMap(),
  streak: defaultStreak,
  achievements: ACHIEVEMENTS,
  isLoading: false,
  isInitialized: false,

  // ── Profile Actions ──────────────────────────────────────────────────────

  setUserName: (name) => {
    set((state) => ({
      userProfile: { ...state.userProfile, name },
    }));
    get().saveToStorage();
  },

  completeOnboarding: (name) => {
    set((state) => ({
      userProfile: {
        ...state.userProfile,
        name,
        onboardingCompleted: true,
        joinDate: new Date().toISOString(),
      },
    }));
    get().saveToStorage();
  },

  updateProfile: (updates) => {
    set((state) => ({
      userProfile: { ...state.userProfile, ...updates },
    }));
    get().saveToStorage();
  },

  setThemeMode: (mode) => {
    set((state) => ({
      userProfile: { ...state.userProfile, themeMode: mode },
    }));
    get().saveToStorage();
  },

  toggleAudio: () => {
    set((state) => ({
      userProfile: {
        ...state.userProfile,
        audioEnabled: !state.userProfile.audioEnabled,
      },
    }));
    get().saveToStorage();
  },

  toggleHaptic: () => {
    set((state) => ({
      userProfile: {
        ...state.userProfile,
        hapticEnabled: !state.userProfile.hapticEnabled,
      },
    }));
    get().saveToStorage();
  },

  setFontSize: (size) => {
    set((state) => ({
      userProfile: { ...state.userProfile, fontSize: size },
    }));
    get().saveToStorage();
  },

  toggleArabicText: () => {
    set((state) => ({
      userProfile: {
        ...state.userProfile,
        showArabicText: !state.userProfile.showArabicText,
      },
    }));
    get().saveToStorage();
  },

  toggleTransliteration: () => {
    set((state) => ({
      userProfile: {
        ...state.userProfile,
        showTransliteration: !state.userProfile.showTransliteration,
      },
    }));
    get().saveToStorage();
  },

  toggleTranslation: () => {
    set((state) => ({
      userProfile: {
        ...state.userProfile,
        showTranslation: !state.userProfile.showTranslation,
      },
    }));
    get().saveToStorage();
  },

  // ── Progress Actions ─────────────────────────────────────────────────────

  markStepComplete: (prayerId, stepId) => {
    set((state) => {
      const current = state.progress[prayerId];
      if (current.completedSteps.includes(stepId)) return state;
      return {
        progress: {
          ...state.progress,
          [prayerId]: {
            ...current,
            completedSteps: [...current.completedSteps, stepId],
          },
        },
      };
    });
    get().updateMastery(prayerId);
    get().saveToStorage();
  },

  completePrayer: (prayerId) => {
    set((state) => ({
      progress: {
        ...state.progress,
        [prayerId]: {
          ...state.progress[prayerId],
          practiceCount: state.progress[prayerId].practiceCount + 1,
          lastPracticed: new Date().toISOString(),
        },
      },
    }));
    get().updateStreak();
    get().checkAndUnlockAchievements();
    get().saveToStorage();
  },

  toggleFavorite: (prayerId) => {
    set((state) => ({
      progress: {
        ...state.progress,
        [prayerId]: {
          ...state.progress[prayerId],
          isFavorite: !state.progress[prayerId].isFavorite,
        },
      },
    }));
    get().saveToStorage();
  },

  resetProgress: (prayerId) => {
    set((state) => ({
      progress: {
        ...state.progress,
        [prayerId]: {
          ...defaultProgress(prayerId),
          isFavorite: state.progress[prayerId].isFavorite,
        },
      },
    }));
    get().saveToStorage();
  },

  updateMastery: (prayerId) => {
    // Mastery is calculated based on practice count and step completion
    set((state) => {
      const p = state.progress[prayerId];
      const practiceScore = Math.min(p.practiceCount * 10, 50);
      const stepScore = Math.min(p.completedSteps.length * 3, 50);
      const mastery = Math.min(practiceScore + stepScore, 100);
      return {
        progress: {
          ...state.progress,
          [prayerId]: { ...p, masteryLevel: mastery },
        },
      };
    });
  },

  // ── Streak Actions ───────────────────────────────────────────────────────

  updateStreak: () => {
    set((state) => {
      const today = new Date().toDateString();
      const lastDate = state.streak.lastPracticeDate
        ? new Date(state.streak.lastPracticeDate).toDateString()
        : null;

      if (lastDate === today) return state; // Already practiced today

      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      const isConsecutive = lastDate === yesterday.toDateString();

      const newStreak = isConsecutive ? state.streak.currentStreak + 1 : 1;
      const longestStreak = Math.max(newStreak, state.streak.longestStreak);

      return {
        streak: {
          currentStreak: newStreak,
          longestStreak,
          lastPracticeDate: new Date().toISOString(),
          totalPracticeDays: state.streak.totalPracticeDays + 1,
        },
      };
    });
  },

  // ── Achievement Actions ──────────────────────────────────────────────────

  checkAndUnlockAchievements: () => {
    const state = get();
    const { progress, streak, achievements } = state;

    const totalPractices = PRAYER_IDS.reduce(
      (sum, id) => sum + progress[id].practiceCount,
      0
    );
    const masteredPrayers = PRAYER_IDS.filter(
      (id) => progress[id].masteryLevel >= 80
    );

    const updatedAchievements = achievements.map((achievement) => {
      if (achievement.unlockedAt) return achievement;

      let shouldUnlock = false;
      switch (achievement.condition) {
        case 'complete_first_prayer':
          shouldUnlock = totalPractices >= 1;
          break;
        case 'master_sabah':
          shouldUnlock = progress['sabah'].masteryLevel >= 80;
          break;
        case 'master_all_prayers':
          shouldUnlock = masteredPrayers.length === 5;
          break;
        case 'streak_7_days':
          shouldUnlock = streak.currentStreak >= 7;
          break;
        case 'streak_30_days':
          shouldUnlock = streak.currentStreak >= 30;
          break;
        case 'total_100_practices':
          shouldUnlock = totalPractices >= 100;
          break;
      }

      if (shouldUnlock) {
        return { ...achievement, unlockedAt: new Date().toISOString() };
      }
      return achievement;
    });

    set({ achievements: updatedAchievements });
  },

  // ── Persistence ──────────────────────────────────────────────────────────

  loadFromStorage: async () => {
    set({ isLoading: true });
    try {
      const [profileData, progressData, streakData, achievementsData] =
        await Promise.all([
          AsyncStorage.getItem('@namaz_hocasi_profile'),
          AsyncStorage.getItem('@namaz_hocasi_progress'),
          AsyncStorage.getItem('@namaz_hocasi_streak'),
          AsyncStorage.getItem('@namaz_hocasi_achievements'),
        ]);

      const updates: Partial<AppStore> = {};

      if (profileData) {
        updates.userProfile = { ...defaultProfile, ...JSON.parse(profileData) };
      }
      if (progressData) {
        const parsed = JSON.parse(progressData);
        updates.progress = { ...defaultProgressMap(), ...parsed };
      }
      if (streakData) {
        updates.streak = { ...defaultStreak, ...JSON.parse(streakData) };
      }
      if (achievementsData) {
        const parsed = JSON.parse(achievementsData);
        updates.achievements = ACHIEVEMENTS.map((a) => {
          const saved = parsed.find((s: Achievement) => s.id === a.id);
          return saved ? { ...a, unlockedAt: saved.unlockedAt } : a;
        });
      }

      set({ ...updates, isLoading: false, isInitialized: true });
    } catch (error) {
      console.error('Failed to load from storage:', error);
      set({ isLoading: false, isInitialized: true });
    }
  },

  saveToStorage: async () => {
    const { userProfile, progress, streak, achievements } = get();
    try {
      await Promise.all([
        AsyncStorage.setItem(
          '@namaz_hocasi_profile',
          JSON.stringify(userProfile)
        ),
        AsyncStorage.setItem(
          '@namaz_hocasi_progress',
          JSON.stringify(progress)
        ),
        AsyncStorage.setItem('@namaz_hocasi_streak', JSON.stringify(streak)),
        AsyncStorage.setItem(
          '@namaz_hocasi_achievements',
          JSON.stringify(achievements)
        ),
      ]);
    } catch (error) {
      console.error('Failed to save to storage:', error);
    }
  },

  // ── Computed ─────────────────────────────────────────────────────────────

  getTotalMastery: () => {
    const { progress } = get();
    const total = PRAYER_IDS.reduce(
      (sum, id) => sum + progress[id].masteryLevel,
      0
    );
    return Math.round(total / PRAYER_IDS.length);
  },

  getFavoritePrayers: () => {
    const { progress } = get();
    return PRAYER_IDS.filter((id) => progress[id].isFavorite);
  },

  getRecentlyPracticed: () => {
    const { progress } = get();
    return PRAYER_IDS.filter((id) => progress[id].lastPracticed !== null).sort(
      (a, b) => {
        const dateA = new Date(progress[a].lastPracticed!).getTime();
        const dateB = new Date(progress[b].lastPracticed!).getTime();
        return dateB - dateA;
      }
    );
  },
}));