import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView,
  TouchableOpacity, StatusBar, Platform, Switch, Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useAppStore } from '../store/useAppStore';
import { LightTheme, DarkTheme, Colors, BorderRadius, Shadows, Theme } from '../theme';
import { PrayerName } from '../types';

const ALL_PRAYER_IDS: PrayerName[] = ['sabah', 'ogle', 'ikindi', 'aksam', 'yatsi'];

export default function SettingsScreen() {
  const { userProfile, updateProfile, resetProgress } = useAppStore();
  const theme: Theme = userProfile.themeMode === 'dark' ? DarkTheme : LightTheme;

  const handleThemeToggle = () => {
    updateProfile({ themeMode: userProfile.themeMode === 'dark' ? 'light' : 'dark' });
  };

  const handleReset = () => {
    Alert.alert(
      'Ilerlemeyi Sifirla',
      'Tum ilerleme verileriniz silinecek. Emin misiniz?',
      [
        { text: 'Iptal', style: 'cancel' },
        {
          text: 'Sifirla',
          style: 'destructive',
          onPress: () => ALL_PRAYER_IDS.forEach((id) => resetProgress(id)),
        },
      ]
    );
  };

  const SettingRow = ({
    emoji,
    title,
    subtitle,
    right,
  }: {
    emoji: string;
    title: string;
    subtitle?: string;
    right: React.ReactNode;
  }) => (
    <View style={[styles.settingRow, { borderBottomColor: theme.colors.border }]}>
      <View style={[styles.settingIcon, { backgroundColor: Colors.primary[50] }]}>
        <Text style={styles.settingEmoji}>{emoji}</Text>
      </View>
      <View style={styles.settingInfo}>
        <Text style={[styles.settingTitle, { color: theme.colors.text.primary }]}>{title}</Text>
        {subtitle && (
          <Text style={[styles.settingSubtitle, { color: theme.colors.text.secondary }]}>
            {subtitle}
          </Text>
        )}
      </View>
      <View style={styles.settingRight}>{right}</View>
    </View>
  );

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <StatusBar barStyle="light-content" />

      <LinearGradient
        colors={[Colors.primary[800], Colors.primary[600]]}
        style={styles.header}
      >
        <Text style={styles.headerTitle}>Ayarlar</Text>
        <Text style={styles.headerSubtitle}>Uygulamayi kisisellestirin</Text>

        {/* Profile Card */}
        <View style={styles.profileCard}>
          <View style={styles.profileAvatar}>
            <Text style={styles.profileAvatarText}>
              {(userProfile.name || 'M').charAt(0).toUpperCase()}
            </Text>
          </View>
          <View style={styles.profileInfo}>
            <Text style={styles.profileName}>{userProfile.name || 'Kullanici'}</Text>
            <Text style={styles.profileLevel}>
              {userProfile.level === 'beginner'
                ? 'Baslangic'
                : userProfile.level === 'intermediate'
                ? 'Orta'
                : 'Ileri'}{' '}
              Seviye
            </Text>
            <Text style={styles.profileJoin}>
              Katilim: {new Date(userProfile.joinDate).toLocaleDateString('tr-TR')}
            </Text>
          </View>
        </View>
      </LinearGradient>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>

        {/* Display Settings */}
        <View style={[styles.section, { backgroundColor: theme.colors.surface }, Shadows.sm]}>
          <Text style={[styles.sectionTitle, { color: theme.colors.text.primary }]}>
            Gorunum
          </Text>

          <SettingRow
            emoji="🌙"
            title="Karanlik Tema"
            subtitle="Gece kullanimi icin"
            right={
              <Switch
                value={userProfile.themeMode === 'dark'}
                onValueChange={handleThemeToggle}
                trackColor={{ false: '#E0E0E0', true: Colors.primary[400] }}
                thumbColor={userProfile.themeMode === 'dark' ? Colors.primary[700] : '#fff'}
              />
            }
          />

          <SettingRow
            emoji="🔤"
            title="Arapca Metin"
            subtitle="Dua metinlerini goster"
            right={
              <Switch
                value={userProfile.showArabicText}
                onValueChange={(v) => updateProfile({ showArabicText: v })}
                trackColor={{ false: '#E0E0E0', true: Colors.primary[400] }}
                thumbColor={userProfile.showArabicText ? Colors.primary[700] : '#fff'}
              />
            }
          />

          <SettingRow
            emoji="📝"
            title="Okunusu Goster"
            subtitle="Latinize transkripsiyon"
            right={
              <Switch
                value={userProfile.showTransliteration}
                onValueChange={(v) => updateProfile({ showTransliteration: v })}
                trackColor={{ false: '#E0E0E0', true: Colors.primary[400] }}
                thumbColor={userProfile.showTransliteration ? Colors.primary[700] : '#fff'}
              />
            }
          />

          <SettingRow
            emoji="💬"
            title="Anlami Goster"
            subtitle="Turkce tercume"
            right={
              <Switch
                value={userProfile.showTranslation}
                onValueChange={(v) => updateProfile({ showTranslation: v })}
                trackColor={{ false: '#E0E0E0', true: Colors.primary[400] }}
                thumbColor={userProfile.showTranslation ? Colors.primary[700] : '#fff'}
              />
            }
          />
        </View>

        {/* Audio & Haptic */}
        <View style={[styles.section, { backgroundColor: theme.colors.surface }, Shadows.sm]}>
          <Text style={[styles.sectionTitle, { color: theme.colors.text.primary }]}>
            Ses ve Titresim
          </Text>

          <SettingRow
            emoji="🔊"
            title="Ses Rehberligi"
            subtitle="Adim sesli anlatimi"
            right={
              <Switch
                value={userProfile.audioEnabled}
                onValueChange={(v) => updateProfile({ audioEnabled: v })}
                trackColor={{ false: '#E0E0E0', true: Colors.primary[400] }}
                thumbColor={userProfile.audioEnabled ? Colors.primary[700] : '#fff'}
              />
            }
          />

          <SettingRow
            emoji="📳"
            title="Titresim"
            subtitle="Dokunmatik geri bildirim"
            right={
              <Switch
                value={userProfile.hapticEnabled}
                onValueChange={(v) => updateProfile({ hapticEnabled: v })}
                trackColor={{ false: '#E0E0E0', true: Colors.primary[400] }}
                thumbColor={userProfile.hapticEnabled ? Colors.primary[700] : '#fff'}
              />
            }
          />
        </View>

        {/* Level Selection */}
        <View style={[styles.section, { backgroundColor: theme.colors.surface }, Shadows.sm]}>
          <Text style={[styles.sectionTitle, { color: theme.colors.text.primary }]}>
            Seviye
          </Text>
          <View style={styles.levelRow}>
            {(['beginner', 'intermediate', 'advanced'] as const).map((level) => {
              const labels = { beginner: 'Baslangic', intermediate: 'Orta', advanced: 'Ileri' };
              const emojis = { beginner: '🌱', intermediate: '🌿', advanced: '🌳' };
              const isActive = userProfile.level === level;
              return (
                <TouchableOpacity
                  key={level}
                  style={[
                    styles.levelBtn,
                    {
                      backgroundColor: isActive ? Colors.primary[600] : theme.colors.surfaceVariant,
                      borderColor: isActive ? Colors.primary[600] : theme.colors.border,
                    },
                  ]}
                  onPress={() => updateProfile({ level })}
                >
                  <Text style={styles.levelEmoji}>{emojis[level]}</Text>
                  <Text style={[styles.levelLabel, { color: isActive ? '#fff' : theme.colors.text.secondary }]}>
                    {labels[level]}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Font Size */}
        <View style={[styles.section, { backgroundColor: theme.colors.surface }, Shadows.sm]}>
          <Text style={[styles.sectionTitle, { color: theme.colors.text.primary }]}>
            Yazi Boyutu
          </Text>
          <View style={styles.levelRow}>
            {(['small', 'medium', 'large'] as const).map((size) => {
              const labels = { small: 'Kucuk', medium: 'Orta', large: 'Buyuk' };
              const isActive = userProfile.fontSize === size;
              return (
                <TouchableOpacity
                  key={size}
                  style={[
                    styles.levelBtn,
                    {
                      backgroundColor: isActive ? Colors.primary[600] : theme.colors.surfaceVariant,
                      borderColor: isActive ? Colors.primary[600] : theme.colors.border,
                    },
                  ]}
                  onPress={() => updateProfile({ fontSize: size })}
                >
                  <Text style={[styles.levelLabel, { color: isActive ? '#fff' : theme.colors.text.secondary }]}>
                    {labels[size]}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Danger Zone */}
        <View style={[styles.section, { backgroundColor: theme.colors.surface }, Shadows.sm]}>
          <Text style={[styles.sectionTitle, { color: Colors.error }]}>
            Tehlikeli Bolge
          </Text>
          <TouchableOpacity
            style={[styles.dangerBtn, { borderColor: Colors.error }]}
            onPress={handleReset}
          >
            <Text style={[styles.dangerBtnText, { color: Colors.error }]}>
              Tum Ilerlemeyi Sifirla
            </Text>
          </TouchableOpacity>
        </View>

        {/* App Info */}
        <View style={styles.appInfo}>
          <Text style={[styles.appInfoText, { color: theme.colors.text.tertiary }]}>
            Namaz Hocasi v1.0.0
          </Text>
          <Text style={[styles.appInfoText, { color: theme.colors.text.tertiary }]}>
            Tum haklar saklidir
          </Text>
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
    paddingBottom: 24,
    paddingHorizontal: 20,
  },
  headerTitle: { fontSize: 28, fontWeight: '800', color: '#fff', marginBottom: 4 },
  headerSubtitle: { fontSize: 14, color: 'rgba(255,255,255,0.75)', marginBottom: 20 },
  profileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: BorderRadius.xl,
    padding: 16,
  },
  profileAvatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: 'rgba(255,255,255,0.3)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileAvatarText: { fontSize: 24, fontWeight: '800', color: '#fff' },
  profileInfo: { flex: 1 },
  profileName: { fontSize: 18, fontWeight: '700', color: '#fff', marginBottom: 2 },
  profileLevel: { fontSize: 13, color: 'rgba(255,255,255,0.8)', marginBottom: 2 },
  profileJoin: { fontSize: 11, color: 'rgba(255,255,255,0.6)' },
  content: { padding: 20, gap: 16 },
  section: { borderRadius: BorderRadius.xl, padding: 16 },
  sectionTitle: { fontSize: 14, fontWeight: '700', marginBottom: 12, textTransform: 'uppercase', letterSpacing: 0.5 },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  settingIcon: {
    width: 40,
    height: 40,
    borderRadius: BorderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  settingEmoji: { fontSize: 20 },
  settingInfo: { flex: 1 },
  settingTitle: { fontSize: 15, fontWeight: '600' },
  settingSubtitle: { fontSize: 12, marginTop: 2 },
  settingRight: { alignItems: 'flex-end' },
  levelRow: { flexDirection: 'row', gap: 10 },
  levelBtn: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 12,
    borderRadius: BorderRadius.lg,
    borderWidth: 1.5,
    gap: 4,
  },
  levelEmoji: { fontSize: 20 },
  levelLabel: { fontSize: 12, fontWeight: '600' },
  dangerBtn: {
    borderWidth: 1.5,
    borderRadius: BorderRadius.lg,
    paddingVertical: 14,
    alignItems: 'center',
  },
  dangerBtnText: { fontSize: 15, fontWeight: '700' },
  appInfo: { alignItems: 'center', gap: 4, paddingVertical: 8 },
  appInfoText: { fontSize: 12 },
});