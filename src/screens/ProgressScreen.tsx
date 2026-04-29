import React from 'react';
import {
  View, Text, StyleSheet, ScrollView,
  StatusBar, Platform,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useAppStore } from '../store/useAppStore';
import { LightTheme, DarkTheme, Colors, BorderRadius, Shadows, Theme } from '../theme';
import { ALL_PRAYERS } from '../data/prayers';
import { PrayerName } from '../types';

export default function ProgressScreen() {
  const { userProfile, progress, streak, achievements, getTotalMastery } = useAppStore();
  const theme: Theme = userProfile.themeMode === 'dark' ? DarkTheme : LightTheme;
  const totalMastery = getTotalMastery();

  const unlockedAchievements = achievements.filter((a) => a.unlockedAt !== null);

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <StatusBar barStyle="light-content" />

      {/* Header */}
      <LinearGradient
        colors={[Colors.primary[800], Colors.primary[500]]}
        style={styles.header}
      >
        <Text style={styles.headerTitle}>Ilerleme</Text>
        <Text style={styles.headerSubtitle}>Ogrenme yolculugunuz</Text>

        {/* Overall Mastery Circle */}
        <View style={styles.masteryCircle}>
          <Text style={styles.masteryPct}>%{totalMastery}</Text>
          <Text style={styles.masteryLabel}>Genel Ustalik</Text>
        </View>
      </LinearGradient>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>

        {/* Streak Stats */}
        <View style={[styles.section, { backgroundColor: theme.colors.surface }, Shadows.md]}>
          <Text style={[styles.sectionTitle, { color: theme.colors.text.primary }]}>
            Seri Istatistikleri
          </Text>
          <View style={styles.streakRow}>
            <View style={styles.streakItem}>
              <Text style={styles.streakEmoji}>🔥</Text>
              <Text style={[styles.streakValue, { color: theme.colors.text.primary }]}>
                {streak.currentStreak}
              </Text>
              <Text style={[styles.streakLabel, { color: theme.colors.text.secondary }]}>
                Mevcut Seri
              </Text>
            </View>
            <View style={[styles.streakDivider, { backgroundColor: theme.colors.border }]} />
            <View style={styles.streakItem}>
              <Text style={styles.streakEmoji}>🏆</Text>
              <Text style={[styles.streakValue, { color: theme.colors.text.primary }]}>
                {streak.longestStreak}
              </Text>
              <Text style={[styles.streakLabel, { color: theme.colors.text.secondary }]}>
                En Uzun Seri
              </Text>
            </View>
            <View style={[styles.streakDivider, { backgroundColor: theme.colors.border }]} />
            <View style={styles.streakItem}>
              <Text style={styles.streakEmoji}>📅</Text>
              <Text style={[styles.streakValue, { color: theme.colors.text.primary }]}>
                {streak.totalPracticeDays}
              </Text>
              <Text style={[styles.streakLabel, { color: theme.colors.text.secondary }]}>
                Toplam Gun
              </Text>
            </View>
          </View>
        </View>

        {/* Prayer Progress */}
        <View style={[styles.section, { backgroundColor: theme.colors.surface }, Shadows.md]}>
          <Text style={[styles.sectionTitle, { color: theme.colors.text.primary }]}>
            Namaz Bazli Ilerleme
          </Text>
          {ALL_PRAYERS.map((prayer) => {
            const prog = progress[prayer.id as PrayerName];
            const mastery = prog?.masteryLevel ?? 0;
            return (
              <View key={prayer.id} style={styles.prayerProgressRow}>
                <Text style={styles.prayerIcon}>{prayer.icon}</Text>
                <View style={styles.prayerProgressInfo}>
                  <View style={styles.prayerProgressHeader}>
                    <Text style={[styles.prayerName, { color: theme.colors.text.primary }]}>
                      {prayer.name}
                    </Text>
                    <Text style={[styles.prayerMastery, { color: prayer.color }]}>
                      %{mastery}
                    </Text>
                  </View>
                  <View style={[styles.progressBar, { backgroundColor: theme.colors.border }]}>
                    <View
                      style={[
                        styles.progressFill,
                        { width: `${mastery}%`, backgroundColor: prayer.color },
                      ]}
                    />
                  </View>
                  <Text style={[styles.practiceCount, { color: theme.colors.text.tertiary }]}>
                    {prog?.practiceCount ?? 0} pratik yapildi
                  </Text>
                </View>
              </View>
            );
          })}
        </View>

        {/* Achievements */}
        <View style={[styles.section, { backgroundColor: theme.colors.surface }, Shadows.md]}>
          <Text style={[styles.sectionTitle, { color: theme.colors.text.primary }]}>
            Basarilar ({unlockedAchievements.length}/{achievements.length})
          </Text>
          <View style={styles.achievementsGrid}>
            {achievements.map((achievement) => {
              const isUnlocked = achievement.unlockedAt !== null;
              return (
                <View
                  key={achievement.id}
                  style={[
                    styles.achievementCard,
                    {
                      backgroundColor: isUnlocked
                        ? Colors.primary[50]
                        : theme.colors.surfaceVariant,
                      borderColor: isUnlocked ? Colors.primary[200] : theme.colors.border,
                    },
                  ]}
                >
                  <Text style={[styles.achievementEmoji, !isUnlocked && styles.locked]}>
                    {achievement.icon}
                  </Text>
                  <Text
                    style={[
                      styles.achievementTitle,
                      {
                        color: isUnlocked
                          ? theme.colors.text.primary
                          : theme.colors.text.tertiary,
                      },
                    ]}
                    numberOfLines={2}
                  >
                    {achievement.title}
                  </Text>
                  {isUnlocked && (
                    <View style={styles.unlockedBadge}>
                      <Text style={styles.unlockedText}>Kazanildi</Text>
                    </View>
                  )}
                </View>
              );
            })}
          </View>
        </View>

        <View style={{ height: 20 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    paddingTop: Platform.OS === 'ios' ? 60 : 40,
    paddingBottom: 32,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  headerTitle: { fontSize: 28, fontWeight: '800', color: '#fff', marginBottom: 4 },
  headerSubtitle: { fontSize: 14, color: 'rgba(255,255,255,0.75)', marginBottom: 24 },
  masteryCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: 'rgba(255,255,255,0.4)',
  },
  masteryPct: { fontSize: 32, fontWeight: '900', color: '#fff' },
  masteryLabel: { fontSize: 11, color: 'rgba(255,255,255,0.8)', marginTop: 2 },
  content: { padding: 20, gap: 16 },
  section: { borderRadius: BorderRadius.xl, padding: 16 },
  sectionTitle: { fontSize: 16, fontWeight: '700', marginBottom: 16 },
  streakRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  streakItem: { alignItems: 'center', flex: 1 },
  streakEmoji: { fontSize: 28, marginBottom: 6 },
  streakValue: { fontSize: 24, fontWeight: '800', marginBottom: 4 },
  streakLabel: { fontSize: 11, textAlign: 'center' },
  streakDivider: { width: 1, height: 60 },
  prayerProgressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 16,
  },
  prayerIcon: { fontSize: 28 },
  prayerProgressInfo: { flex: 1 },
  prayerProgressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  prayerName: { fontSize: 14, fontWeight: '600' },
  prayerMastery: { fontSize: 14, fontWeight: '700' },
  progressBar: {
    height: 6,
    borderRadius: 3,
    overflow: 'hidden',
    marginBottom: 4,
  },
  progressFill: { height: '100%', borderRadius: 3 },
  practiceCount: { fontSize: 11 },
  achievementsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  achievementCard: {
    width: '30%',
    aspectRatio: 1,
    borderRadius: BorderRadius.lg,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 8,
    gap: 4,
  },
  achievementEmoji: { fontSize: 28 },
  locked: { opacity: 0.3 },
  achievementTitle: { fontSize: 10, textAlign: 'center', fontWeight: '600' },
  unlockedBadge: {
    backgroundColor: Colors.primary[600],
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: BorderRadius.full,
  },
  unlockedText: { color: '#fff', fontSize: 8, fontWeight: '700' },
});