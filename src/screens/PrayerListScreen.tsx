import React from 'react';
import {
  View, Text, StyleSheet, ScrollView,
  TouchableOpacity, StatusBar, Platform,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import { useAppStore } from '../store/useAppStore';
import { LightTheme, DarkTheme, Colors, BorderRadius, Shadows, Theme } from '../theme';
import { ALL_PRAYERS } from '../data/prayers';
import { PrayerName } from '../types';

export default function PrayerListScreen() {
  const navigation = useNavigation<any>();
  const { userProfile, progress } = useAppStore();
  const theme: Theme = userProfile.themeMode === 'dark' ? DarkTheme : LightTheme;

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <StatusBar barStyle="light-content" />
      <LinearGradient
        colors={[Colors.primary[800], Colors.primary[600]]}
        style={styles.header}
      >
        <Text style={styles.headerTitle}>Namazlar</Text>
        <Text style={styles.headerSubtitle}>5 vakit namazi adim adim ogrenin</Text>
      </LinearGradient>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.list}
      >
        {ALL_PRAYERS.map((prayer) => {
          const prog = progress[prayer.id as PrayerName];
          return (
            <TouchableOpacity
              key={prayer.id}
              style={[styles.card, { backgroundColor: theme.colors.surface }, Shadows.md]}
              onPress={() => navigation.navigate('PrayerDetail', { prayerId: prayer.id })}
              activeOpacity={0.85}
            >
              <LinearGradient
                colors={prayer.gradientColors}
                style={styles.cardGradient}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
              >
                <Text style={styles.cardEmoji}>{prayer.icon}</Text>
              </LinearGradient>

              <View style={styles.cardContent}>
                <View style={styles.cardHeader}>
                  <Text style={[styles.cardName, { color: theme.colors.text.primary }]}>
                    {prayer.name}
                  </Text>
                  <Text style={styles.cardArabic}>{prayer.arabicName}</Text>
                </View>
                <Text style={[styles.cardTime, { color: theme.colors.text.secondary }]}>
                  {prayer.time}
                </Text>
                <Text style={[styles.cardRakats, { color: theme.colors.text.tertiary }]}>
                  {prayer.totalRakats} Rekat
                </Text>

                <View style={styles.progressBar}>
                  <View
                    style={[
                      styles.progressFill,
                      {
                        width: `${prog?.masteryLevel ?? 0}%`,
                        backgroundColor: prayer.color,
                      },
                    ]}
                  />
                </View>
                <Text style={[styles.progressText, { color: theme.colors.text.tertiary }]}>
                  Ustalik: %{prog?.masteryLevel ?? 0}
                </Text>
              </View>

              <Text style={[styles.arrow, { color: theme.colors.text.tertiary }]}>{'>'}</Text>
            </TouchableOpacity>
          );
        })}
        <View style={{ height: 20 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    paddingTop: Platform.OS === 'ios' ? 60 : 40,
    paddingBottom: 24,
    paddingHorizontal: 20,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: '#fff',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.75)',
  },
  list: {
    padding: 20,
    gap: 14,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: BorderRadius.xl,
    overflow: 'hidden',
    padding: 16,
    gap: 14,
  },
  cardGradient: {
    width: 60,
    height: 60,
    borderRadius: BorderRadius.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardEmoji: { fontSize: 30 },
  cardContent: { flex: 1 },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 2,
  },
  cardName: { fontSize: 17, fontWeight: '700' },
  cardArabic: { fontSize: 14, color: Colors.primary[600] },
  cardTime: { fontSize: 13, marginBottom: 2 },
  cardRakats: { fontSize: 12, marginBottom: 8 },
  progressBar: {
    height: 4,
    backgroundColor: '#E0E0E0',
    borderRadius: 2,
    marginBottom: 4,
    overflow: 'hidden',
  },
  progressFill: { height: '100%', borderRadius: 2 },
  progressText: { fontSize: 11 },
  arrow: { fontSize: 20, fontWeight: '700' },
});