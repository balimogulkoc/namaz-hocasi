import React from 'react';
import {
  View, Text, StyleSheet, ScrollView,
  TouchableOpacity, StatusBar, Platform,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useAppStore } from '../store/useAppStore';
import { LightTheme, DarkTheme, Colors, BorderRadius, Shadows, Theme } from '../theme';
import { ALL_PRAYERS } from '../data/prayers';
import { PrayerName } from '../types';

export default function PrayerDetailScreen() {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const { prayerId } = route.params;
  const { userProfile, progress, toggleFavorite } = useAppStore();
  const theme: Theme = userProfile.themeMode === 'dark' ? DarkTheme : LightTheme;

  const prayer = ALL_PRAYERS.find((p) => p.id === prayerId);
  if (!prayer) return null;

  const prog = progress[prayerId as PrayerName];

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <StatusBar barStyle="light-content" />

      {/* Header */}
      <LinearGradient colors={prayer.gradientColors} style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <Text style={styles.backBtnText}>{'<'} Geri</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.favBtn}
          onPress={() => toggleFavorite(prayerId as PrayerName)}
        >
          <Text style={styles.favBtnText}>{prog?.isFavorite ? 'Favori' : 'Favori Ekle'}</Text>
        </TouchableOpacity>

        <View style={styles.headerContent}>
          <Text style={styles.headerEmoji}>{prayer.icon}</Text>
          <Text style={styles.headerName}>{prayer.name}</Text>
          <Text style={styles.headerArabic}>{prayer.arabicName}</Text>
          <Text style={styles.headerTime}>{prayer.timeRange}</Text>
        </View>

        {/* Stats */}
        <View style={styles.statsRow}>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{prayer.totalRakats}</Text>
            <Text style={styles.statLabel}>Rekat</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{prayer.steps.length}</Text>
            <Text style={styles.statLabel}>Adim</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statValue}>%{prog?.masteryLevel ?? 0}</Text>
            <Text style={styles.statLabel}>Ustalik</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{prog?.practiceCount ?? 0}</Text>
            <Text style={styles.statLabel}>Pratik</Text>
          </View>
        </View>
      </LinearGradient>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        {/* Description */}
        <View style={[styles.section, { backgroundColor: theme.colors.surface }, Shadows.sm]}>
          <Text style={[styles.sectionTitle, { color: theme.colors.text.primary }]}>
            Hakkinda
          </Text>
          <Text style={[styles.description, { color: theme.colors.text.secondary }]}>
            {prayer.description}
          </Text>
        </View>

        {/* Rakats breakdown */}
        <View style={[styles.section, { backgroundColor: theme.colors.surface }, Shadows.sm]}>
          <Text style={[styles.sectionTitle, { color: theme.colors.text.primary }]}>
            Rekat Dagilimi
          </Text>
          {prayer.rakats.map((r, i) => (
            <View key={i} style={[styles.rakatRow, { borderBottomColor: theme.colors.border }]}>
              <View style={[styles.rakatBadge, { backgroundColor: prayer.color + '20' }]}>
                <Text style={[styles.rakatBadgeText, { color: prayer.color }]}>{i + 1}</Text>
              </View>
              <View style={styles.rakatInfo}>
                <Text style={[styles.rakatName, { color: theme.colors.text.primary }]}>
                  {r.label}
                </Text>
                <Text style={[styles.rakatDetail, { color: theme.colors.text.secondary }]}>
                  {r.count} rekat - {r.type}
                </Text>
              </View>
            </View>
          ))}
        </View>

        {/* Steps preview */}
        <View style={[styles.section, { backgroundColor: theme.colors.surface }, Shadows.sm]}>
          <Text style={[styles.sectionTitle, { color: theme.colors.text.primary }]}>
            Adimlar ({prayer.steps.length})
          </Text>
          {prayer.steps.slice(0, 4).map((step, i) => (
            <View key={step.id} style={styles.stepPreview}>
              <View style={[styles.stepNum, { backgroundColor: Colors.primary[100] }]}>
                <Text style={[styles.stepNumText, { color: Colors.primary[700] }]}>{i + 1}</Text>
              </View>
              <Text style={[styles.stepName, { color: theme.colors.text.primary }]}>
                {step.title}
              </Text>
            </View>
          ))}
          {prayer.steps.length > 4 && (
            <Text style={[styles.moreSteps, { color: theme.colors.text.tertiary }]}>
              +{prayer.steps.length - 4} adim daha...
            </Text>
          )}
        </View>

        {/* Start Button */}
        <TouchableOpacity
          style={styles.startBtn}
          onPress={() => navigation.navigate('PrayerGuide', { prayerId: prayer.id })}
          activeOpacity={0.9}
        >
          <LinearGradient colors={prayer.gradientColors} style={styles.startBtnGradient}>
            <Text style={styles.startBtnText}>Ogrenmeye Basla</Text>
            <Text style={styles.startBtnArrow}>{'>'}</Text>
          </LinearGradient>
        </TouchableOpacity>

        <View style={{ height: 30 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    paddingTop: Platform.OS === 'ios' ? 55 : 35,
    paddingBottom: 24,
    paddingHorizontal: 20,
  },
  backBtn: {
    alignSelf: 'flex-start',
    paddingVertical: 6,
    paddingHorizontal: 12,
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: BorderRadius.full,
    marginBottom: 16,
  },
  backBtnText: { color: '#fff', fontSize: 14, fontWeight: '600' },
  favBtn: {
    position: 'absolute',
    top: Platform.OS === 'ios' ? 55 : 35,
    right: 20,
    paddingVertical: 6,
    paddingHorizontal: 12,
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: BorderRadius.full,
  },
  favBtnText: { color: '#fff', fontSize: 13, fontWeight: '600' },
  headerContent: { alignItems: 'center', marginBottom: 24 },
  headerEmoji: { fontSize: 56, marginBottom: 8 },
  headerName: { fontSize: 28, fontWeight: '800', color: '#fff', marginBottom: 4 },
  headerArabic: { fontSize: 20, color: 'rgba(255,255,255,0.85)', marginBottom: 4 },
  headerTime: { fontSize: 13, color: 'rgba(255,255,255,0.7)' },
  statsRow: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: BorderRadius.lg,
    padding: 16,
    justifyContent: 'space-around',
  },
  statItem: { alignItems: 'center' },
  statValue: { fontSize: 20, fontWeight: '800', color: '#fff' },
  statLabel: { fontSize: 11, color: 'rgba(255,255,255,0.75)', marginTop: 2 },
  statDivider: { width: 1, backgroundColor: 'rgba(255,255,255,0.3)' },
  content: { padding: 20, gap: 16 },
  section: { borderRadius: BorderRadius.xl, padding: 16 },
  sectionTitle: { fontSize: 16, fontWeight: '700', marginBottom: 12 },
  description: { fontSize: 14, lineHeight: 22 },
  rakatRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 10,
    borderBottomWidth: 1,
  },
  rakatBadge: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rakatBadgeText: { fontSize: 14, fontWeight: '700' },
  rakatInfo: { flex: 1 },
  rakatName: { fontSize: 14, fontWeight: '600' },
  rakatDetail: { fontSize: 12, marginTop: 2 },
  stepPreview: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 8,
  },
  stepNum: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepNumText: { fontSize: 13, fontWeight: '700' },
  stepName: { fontSize: 14, fontWeight: '500' },
  moreSteps: { fontSize: 13, textAlign: 'center', marginTop: 8 },
  startBtn: {
    borderRadius: BorderRadius.xl,
    overflow: 'hidden',
    marginTop: 8,
    ...Shadows.lg,
  },
  startBtnGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 18,
    gap: 8,
  },
  startBtnText: { color: '#fff', fontSize: 18, fontWeight: '800' },
  startBtnArrow: { color: '#fff', fontSize: 20, fontWeight: '800' },
});