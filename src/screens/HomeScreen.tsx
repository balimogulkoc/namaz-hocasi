// ============================================================
// NAMAZ HOCASI - Home Screen
// ============================================================

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  Platform,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import { useAppStore } from '../store/useAppStore';
import { LightTheme, DarkTheme, Colors, BorderRadius, Shadows, Theme } from '../theme';
import { ALL_PRAYERS } from '../data/prayers';
import { PrayerName } from '../types';

// ─── Prayer Time Helper ───────────────────────────────────────────────────────

const getCurrentPrayer = (): PrayerName => {
  const hour = new Date().getHours();
  if (hour >= 5 && hour < 12) return 'sabah';
  if (hour >= 12 && hour < 15) return 'ogle';
  if (hour >= 15 && hour < 18) return 'ikindi';
  if (hour >= 18 && hour < 21) return 'aksam';
  return 'yatsi';
};

const getGreeting = (): string => {
  const hour = new Date().getHours();
  if (hour >= 5 && hour < 12) return 'Hayirli Sabahlar';
  if (hour >= 12 && hour < 17) return 'Hayirli Ogleler';
  if (hour >= 17 && hour < 21) return 'Hayirli Aksamlar';
  return 'Hayirli Geceler';
};

// ─── Sub-Components ───────────────────────────────────────────────────────────

const StatCard = ({
  emoji,
  value,
  label,
}: {
  emoji: string;
  value: string | number;
  label: string;
}) => (
  <View style={[styles.statCard, { backgroundColor: 'rgba(255,255,255,0.95)' }, Shadows.md]}>
    <Text style={styles.statEmoji}>{emoji}</Text>
    <View>
      <Text style={[styles.statValue, { color: Colors.primary[800] }]}>{value}</Text>
      <Text style={[styles.statLabel, { color: Colors.primary[600] }]}>{label}</Text>
    </View>
  </View>
);

const PrayerCard = ({
  prayer,
  progress,
  onPress,
  isCurrentPrayer,
  theme,
}: {
  prayer: (typeof ALL_PRAYERS)[0];
  progress: { masteryLevel: number; practiceCount: number; isFavorite: boolean };
  onPress: () => void;
  isCurrentPrayer: boolean;
  theme: Theme;
}) => {
  const masteryColor =
    progress.masteryLevel >= 80
      ? Colors.success
      : progress.masteryLevel >= 40
      ? Colors.warning
      : theme.colors.text.tertiary;

  return (
    <TouchableOpacity
      style={[
        styles.prayerCard,
        { backgroundColor: theme.colors.surface },
        Shadows.md,
      ]}
      onPress={onPress}
      activeOpacity={0.85}
    >
      {isCurrentPrayer && (
        <LinearGradient
          colors={prayer.gradientColors}
          style={[StyleSheet.absoluteFillObject, { borderRadius: BorderRadius.xl }]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        />
      )}

      <View style={styles.prayerCardLeft}>
        <Text style={styles.prayerIcon}>{prayer.icon}</Text>
        <View>
          <Text
            style={[
              styles.prayerName,
              { color: isCurrentPrayer ? '#fff' : theme.colors.text.primary },
            ]}
          >
            {prayer.name}
          </Text>
          <Text
            style={[
              styles.prayerTime,
              {
                color: isCurrentPrayer
                  ? 'rgba(255,255,255,0.8)'
                  : theme.colors.text.secondary,
              },
            ]}
          >
            {prayer.time} - {prayer.totalRakats} Rekat
          </Text>
        </View>
      </View>

      <View style={styles.prayerCardRight}>
        {progress.isFavorite && <Text style={styles.favoriteIcon}>heart</Text>}
        <View style={styles.masteryBadge}>
          <Text
            style={[
              styles.masteryBadgeText,
              { color: isCurrentPrayer ? '#fff' : masteryColor },
            ]}
          >
            %{progress.masteryLevel}
          </Text>
        </View>
        <Text
          style={[
            styles.arrowIcon,
            { color: isCurrentPrayer ? '#fff' : theme.colors.text.tertiary },
          ]}
        >
          {'>'}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

// ─── Main Screen ──────────────────────────────────────────────────────────────

export default function HomeScreen() {
  const navigation = useNavigation<any>();
  const { userProfile, progress, streak, getTotalMastery } = useAppStore();
  const theme: Theme = userProfile.themeMode === 'dark' ? DarkTheme : LightTheme;
  const currentPrayer = getCurrentPrayer();
  const totalMastery = getTotalMastery();

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <StatusBar
        barStyle={theme.colors.statusBar === 'dark' ? 'dark-content' : 'light-content'}
        backgroundColor={theme.colors.background}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header */}
        <LinearGradient
          colors={[Colors.primary[700], Colors.primary[500]]}
          style={styles.header}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <View style={styles.headerContent}>
            <View style={styles.headerText}>
              <Text style={styles.greeting}>{getGreeting()} 👋</Text>
              <Text style={styles.userName}>
                {userProfile.name || 'Hos Geldiniz'}
              </Text>
              <Text style={styles.headerSubtitle}>
                Bugun hangi namazi ogrenmek istersiniz?
              </Text>
            </View>
            <View style={styles.headerEmoji}>
              <Text style={styles.headerEmojiText}>🕌</Text>
            </View>
          </View>

          {/* Stats Row */}
          <View style={styles.statsRow}>
            <StatCard emoji="🔥" value={streak.currentStreak} label="Gunluk Seri" />
            <StatCard emoji="⭐" value={`%${totalMastery}`} label="Genel Ustalik" />
            <StatCard emoji="📅" value={streak.totalPracticeDays} label="Toplam Gun" />
          </View>
        </LinearGradient>

        {/* Current Prayer Highlight */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.colors.text.primary }]}>
            🕐 Su Anki Vakit
          </Text>
          {ALL_PRAYERS.filter((p) => p.id === currentPrayer).map((prayer) => (
            <TouchableOpacity
              key={prayer.id}
              style={styles.currentPrayerBanner}
              onPress={() =>
                navigation.navigate('Prayers', {
                  screen: 'PrayerDetail',
                  params: { prayerId: prayer.id },
                })
              }
              activeOpacity={0.9}
            >
              <LinearGradient
                colors={prayer.gradientColors}
                style={styles.currentPrayerGradient}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
              >
                <View style={styles.currentPrayerContent}>
                  <Text style={styles.currentPrayerEmoji}>{prayer.icon}</Text>
                  <View style={styles.currentPrayerInfo}>
                    <Text style={styles.currentPrayerName}>{prayer.name}</Text>
                    <Text style={styles.currentPrayerArabic}>{prayer.arabicName}</Text>
                    <Text style={styles.currentPrayerTime}>{prayer.timeRange}</Text>
                  </View>
                  <View style={styles.currentPrayerAction}>
                    <Text style={styles.currentPrayerActionText}>Ogren</Text>
                    <Text style={styles.currentPrayerArrow}>{'>'}</Text>
                  </View>
                </View>
              </LinearGradient>
            </TouchableOpacity>
          ))}
        </View>

        {/* All Prayers */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.colors.text.primary }]}>
            🕌 Tum Namazlar
          </Text>
          {ALL_PRAYERS.map((prayer) => (
            <PrayerCard
              key={prayer.id}
              prayer={prayer}
              progress={progress[prayer.id as PrayerName]}
              onPress={() =>
                navigation.navigate('Prayers', {
                  screen: 'PrayerDetail',
                  params: { prayerId: prayer.id },
                })
              }
              isCurrentPrayer={prayer.id === currentPrayer}
              theme={theme}
            />
          ))}
        </View>

        {/* Quick Tips */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.colors.text.primary }]}>
            💡 Gunun Ipucu
          </Text>
          <View
            style={[styles.tipCard, { backgroundColor: theme.colors.surface }, Shadows.sm]}
          >
            <Text style={styles.tipEmoji}>🌙</Text>
            <View style={styles.tipContent}>
              <Text style={[styles.tipTitle, { color: theme.colors.text.primary }]}>
                Husu ile Namaz
              </Text>
              <Text style={[styles.tipText, { color: theme.colors.text.secondary }]}>
                Namaz kilarken kalp ve zihnin Allah'a yonelmesi olan husu, namazin ruhudur. Her adimda okudugunuz dualarin anlamini dusunun.
              </Text>
            </View>
          </View>
        </View>

        <View style={{ height: 20 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 20,
  },
  header: {
    paddingTop: Platform.OS === 'ios' ? 60 : 40,
    paddingBottom: 32,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 24,
  },
  headerText: {
    flex: 1,
  },
  greeting: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.8)',
    fontWeight: '500',
    marginBottom: 4,
  },
  userName: {
    fontSize: 26,
    fontWeight: '800',
    color: '#fff',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.7)',
  },
  headerEmoji: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: 'rgba(255,255,255,0.15)',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 12,
  },
  headerEmojiText: {
    fontSize: 40,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 10,
  },
  statCard: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    padding: 10,
    borderRadius: BorderRadius.lg,
  },
  statEmoji: {
    fontSize: 20,
  },
  statValue: {
    fontSize: 16,
    fontWeight: '800',
  },
  statLabel: {
    fontSize: 9,
    fontWeight: '500',
  },
  section: {
    paddingHorizontal: 20,
    marginTop: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 14,
  },
  currentPrayerBanner: {
    borderRadius: BorderRadius.xl,
    overflow: 'hidden',
    ...Shadows.lg,
  },
  currentPrayerGradient: {
    padding: 20,
  },
  currentPrayerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  currentPrayerEmoji: {
    fontSize: 44,
  },
  currentPrayerInfo: {
    flex: 1,
  },
  currentPrayerName: {
    fontSize: 20,
    fontWeight: '800',
    color: '#fff',
    marginBottom: 2,
  },
  currentPrayerArabic: {
    fontSize: 16,
    color: 'rgba(255,255,255,0.85)',
    marginBottom: 4,
  },
  currentPrayerTime: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.7)',
  },
  currentPrayerAction: {
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: BorderRadius.lg,
    gap: 2,
  },
  currentPrayerActionText: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '700',
  },
  currentPrayerArrow: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
  prayerCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    borderRadius: BorderRadius.xl,
    marginBottom: 10,
    overflow: 'hidden',
  },
  prayerCardLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    flex: 1,
  },
  prayerIcon: {
    fontSize: 32,
  },
  prayerName: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 2,
  },
  prayerTime: {
    fontSize: 12,
    fontWeight: '500',
  },
  prayerCardRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  favoriteIcon: {
    fontSize: 14,
  },
  masteryBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: BorderRadius.full,
    backgroundColor: 'rgba(0,0,0,0.06)',
  },
  masteryBadgeText: {
    fontSize: 12,
    fontWeight: '700',
  },
  arrowIcon: {
    fontSize: 18,
    fontWeight: '700',
  },
  tipCard: {
    flexDirection: 'row',
    padding: 16,
    borderRadius: BorderRadius.xl,
    gap: 14,
    alignItems: 'flex-start',
  },
  tipEmoji: {
    fontSize: 32,
    marginTop: 2,
  },
  tipContent: {
    flex: 1,
  },
  tipTitle: {
    fontSize: 15,
    fontWeight: '700',
    marginBottom: 6,
  },
  tipText: {
    fontSize: 13,
    lineHeight: 20,
  },
});