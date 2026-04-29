import React, { useState, useRef } from 'react';
import {
  View, Text, StyleSheet, ScrollView,
  TouchableOpacity, StatusBar, Platform,
  Animated, Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useAppStore } from '../store/useAppStore';
import { LightTheme, DarkTheme, Colors, BorderRadius, Shadows, Theme } from '../theme';
import { ALL_PRAYERS } from '../data/prayers';
import { PrayerName } from '../types';

const { width } = Dimensions.get('window');

export default function PrayerGuideScreen() {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const { prayerId } = route.params;
  const { userProfile, completePrayer } = useAppStore();
  const theme: Theme = userProfile.themeMode === 'dark' ? DarkTheme : LightTheme;

  const prayer = ALL_PRAYERS.find((p) => p.id === prayerId);
  const [currentStep, setCurrentStep] = useState(0);
  const [completedSteps, setCompletedSteps] = useState<Set<string>>(new Set());
  const [showDetails, setShowDetails] = useState(false);
  const fadeAnim = useRef(new Animated.Value(1)).current;
  const scaleAnim = useRef(new Animated.Value(1)).current;

  if (!prayer) return null;

  const step = prayer.steps[currentStep];
  const isFirst = currentStep === 0;
  const isLast = currentStep === prayer.steps.length - 1;
  const progress = ((currentStep + 1) / prayer.steps.length) * 100;

  const animateTransition = (callback: () => void) => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 0, duration: 150, useNativeDriver: true }),
      Animated.timing(scaleAnim, { toValue: 0.95, duration: 150, useNativeDriver: true }),
    ]).start(() => {
      callback();
      Animated.parallel([
        Animated.timing(fadeAnim, { toValue: 1, duration: 200, useNativeDriver: true }),
        Animated.timing(scaleAnim, { toValue: 1, duration: 200, useNativeDriver: true }),
      ]).start();
    });
  };

  const goNext = () => {
    const newCompleted = new Set(completedSteps);
    newCompleted.add(step.id);
    setCompletedSteps(newCompleted);
    setShowDetails(false);

    if (isLast) {
      // Complete the prayer session
      completePrayer(prayerId as PrayerName);
      navigation.goBack();
      return;
    }

    animateTransition(() => setCurrentStep((s) => s + 1));
  };

  const goPrev = () => {
    if (isFirst) return;
    setShowDetails(false);
    animateTransition(() => setCurrentStep((s) => s - 1));
  };

  const jumpToStep = (index: number) => {
    setShowDetails(false);
    animateTransition(() => setCurrentStep(index));
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <StatusBar barStyle="light-content" />

      {/* Header */}
      <LinearGradient colors={prayer.gradientColors} style={styles.header}>
        <View style={styles.headerTop}>
          <TouchableOpacity style={styles.closeBtn} onPress={() => navigation.goBack()}>
            <Text style={styles.closeBtnText}>X</Text>
          </TouchableOpacity>
          <View style={styles.headerCenter}>
            <Text style={styles.headerTitle}>{prayer.name}</Text>
            <Text style={styles.headerStep}>
              Adim {currentStep + 1} / {prayer.steps.length}
            </Text>
          </View>
          <View style={styles.headerRight}>
            <Text style={styles.progressPct}>{Math.round(progress)}%</Text>
          </View>
        </View>

        {/* Progress Bar */}
        <View style={styles.progressBarContainer}>
          <View style={[styles.progressBarFill, { width: `${progress}%` }]} />
        </View>
      </LinearGradient>

      {/* Step Dots */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.dotsScroll}
        contentContainerStyle={styles.dotsContent}
      >
        {prayer.steps.map((s, i) => (
          <TouchableOpacity key={s.id} onPress={() => jumpToStep(i)}>
            <View
              style={[
                styles.dot,
                i === currentStep && styles.dotActive,
                completedSteps.has(s.id) && styles.dotCompleted,
              ]}
            >
              {completedSteps.has(s.id) && (
                <Text style={styles.dotCheck}>✓</Text>
              )}
              {i === currentStep && !completedSteps.has(s.id) && (
                <Text style={styles.dotNum}>{i + 1}</Text>
              )}
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Main Content */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <Animated.View
          style={[
            styles.stepCard,
            { backgroundColor: theme.colors.surface, opacity: fadeAnim, transform: [{ scale: scaleAnim }] },
            Shadows.lg,
          ]}
        >
          {/* Position Visual */}
          <View style={[styles.positionVisual, { backgroundColor: step.positionColor + '15' }]}>
            <Text style={styles.positionEmoji}>{step.positionEmoji}</Text>
            {step.isKeyStep && (
              <View style={styles.keyStepBadge}>
                <Text style={styles.keyStepText}>Anahtar Adim</Text>
              </View>
            )}
          </View>

          {/* Step Info */}
          <View style={styles.stepInfo}>
            <Text style={[styles.stepTitle, { color: theme.colors.text.primary }]}>
              {step.title}
            </Text>
            <Text style={[styles.stepDesc, { color: theme.colors.text.secondary }]}>
              {step.description}
            </Text>

            {/* Arabic Text */}
            {step.arabicText && userProfile.showArabicText && (
              <View style={[styles.arabicBox, { backgroundColor: Colors.primary[50] }]}>
                <Text style={[styles.arabicText, { color: Colors.primary[800] }]}>
                  {step.arabicText}
                </Text>
                {step.transliteration && (
                  <Text style={[styles.transliteration, { color: Colors.primary[600] }]}>
                    {step.transliteration}
                  </Text>
                )}
                {step.translation && (
                  <Text style={[styles.translation, { color: theme.colors.text.secondary }]}>
                    "{step.translation}"
                  </Text>
                )}
              </View>
            )}

            {/* Show Details Toggle */}
            <TouchableOpacity
              style={[styles.detailsToggle, { borderColor: theme.colors.border }]}
              onPress={() => setShowDetails(!showDetails)}
            >
              <Text style={[styles.detailsToggleText, { color: Colors.primary[600] }]}>
                {showDetails ? 'Detaylari Gizle' : 'Detaylari Goster'}
              </Text>
              <Text style={{ color: Colors.primary[600] }}>{showDetails ? '▲' : '▼'}</Text>
            </TouchableOpacity>

            {showDetails && (
              <View style={[styles.detailsBox, { backgroundColor: theme.colors.surfaceVariant }]}>
                <Text style={[styles.detailsText, { color: theme.colors.text.secondary }]}>
                  {step.detailedDescription}
                </Text>

                {step.tips.length > 0 && (
                  <View style={styles.tipsSection}>
                    <Text style={[styles.tipsTitle, { color: theme.colors.text.primary }]}>
                      Ipuclari:
                    </Text>
                    {step.tips.map((tip, i) => (
                      <View key={i} style={styles.tipRow}>
                        <Text style={{ color: Colors.primary[500] }}>•</Text>
                        <Text style={[styles.tipText, { color: theme.colors.text.secondary }]}>
                          {tip}
                        </Text>
                      </View>
                    ))}
                  </View>
                )}
              </View>
            )}
          </View>
        </Animated.View>
      </ScrollView>

      {/* Navigation Buttons */}
      <View style={[styles.navButtons, { backgroundColor: theme.colors.background }]}>
        <TouchableOpacity
          style={[
            styles.navBtn,
            styles.prevBtn,
            { borderColor: theme.colors.border },
            isFirst && styles.navBtnDisabled,
          ]}
          onPress={goPrev}
          disabled={isFirst}
        >
          <Text style={[styles.prevBtnText, { color: isFirst ? theme.colors.text.tertiary : theme.colors.text.primary }]}>
            {'<'} Onceki
          </Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.nextBtn} onPress={goNext} activeOpacity={0.9}>
          <LinearGradient colors={prayer.gradientColors} style={styles.nextBtnGradient}>
            <Text style={styles.nextBtnText}>
              {isLast ? 'Tamamla ✓' : 'Sonraki >'}
            </Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    paddingTop: Platform.OS === 'ios' ? 55 : 35,
    paddingBottom: 16,
    paddingHorizontal: 20,
  },
  headerTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  closeBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeBtnText: { color: '#fff', fontSize: 16, fontWeight: '700' },
  headerCenter: { alignItems: 'center' },
  headerTitle: { fontSize: 18, fontWeight: '800', color: '#fff' },
  headerStep: { fontSize: 12, color: 'rgba(255,255,255,0.75)', marginTop: 2 },
  headerRight: { width: 36, alignItems: 'center' },
  progressPct: { color: '#fff', fontSize: 13, fontWeight: '700' },
  progressBarContainer: {
    height: 4,
    backgroundColor: 'rgba(255,255,255,0.3)',
    borderRadius: 2,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: '#fff',
    borderRadius: 2,
  },
  dotsScroll: { maxHeight: 52, flexGrow: 0 },
  dotsContent: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    gap: 8,
    alignItems: 'center',
  },
  dot: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#E0E0E0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  dotActive: {
    backgroundColor: Colors.primary[600],
    transform: [{ scale: 1.15 }],
  },
  dotCompleted: {
    backgroundColor: Colors.success,
  },
  dotCheck: { color: '#fff', fontSize: 12, fontWeight: '700' },
  dotNum: { color: '#fff', fontSize: 11, fontWeight: '700' },
  content: { padding: 16, paddingBottom: 20 },
  stepCard: {
    borderRadius: BorderRadius['2xl'],
    overflow: 'hidden',
  },
  positionVisual: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 32,
    position: 'relative',
  },
  positionEmoji: { fontSize: 80 },
  keyStepBadge: {
    position: 'absolute',
    top: 12,
    right: 12,
    backgroundColor: Colors.accent[500],
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: BorderRadius.full,
  },
  keyStepText: { color: '#fff', fontSize: 11, fontWeight: '700' },
  stepInfo: { padding: 20 },
  stepTitle: { fontSize: 22, fontWeight: '800', marginBottom: 10 },
  stepDesc: { fontSize: 15, lineHeight: 24, marginBottom: 16 },
  arabicBox: {
    borderRadius: BorderRadius.lg,
    padding: 16,
    marginBottom: 16,
    alignItems: 'center',
  },
  arabicText: {
    fontSize: 26,
    textAlign: 'center',
    lineHeight: 40,
    marginBottom: 8,
    fontWeight: '600',
  },
  transliteration: {
    fontSize: 14,
    textAlign: 'center',
    fontStyle: 'italic',
    marginBottom: 6,
  },
  translation: {
    fontSize: 13,
    textAlign: 'center',
    lineHeight: 20,
  },
  detailsToggle: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 10,
    borderWidth: 1,
    borderRadius: BorderRadius.lg,
    marginBottom: 12,
  },
  detailsToggleText: { fontSize: 14, fontWeight: '600' },
  detailsBox: {
    borderRadius: BorderRadius.lg,
    padding: 14,
  },
  detailsText: { fontSize: 14, lineHeight: 22, marginBottom: 12 },
  tipsSection: { gap: 6 },
  tipsTitle: { fontSize: 14, fontWeight: '700', marginBottom: 4 },
  tipRow: { flexDirection: 'row', gap: 8, alignItems: 'flex-start' },
  tipText: { fontSize: 13, lineHeight: 20, flex: 1 },
  navButtons: {
    flexDirection: 'row',
    gap: 12,
    padding: 16,
    paddingBottom: Platform.OS === 'ios' ? 32 : 16,
    borderTopWidth: 1,
    borderTopColor: '#E0E0E0',
  },
  navBtn: { flex: 1, borderRadius: BorderRadius.lg, overflow: 'hidden' },
  prevBtn: {
    borderWidth: 1.5,
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  navBtnDisabled: { opacity: 0.4 },
  prevBtnText: { fontSize: 15, fontWeight: '600' },
  nextBtn: { flex: 2, borderRadius: BorderRadius.lg, overflow: 'hidden', ...Shadows.md },
  nextBtnGradient: {
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  nextBtnText: { color: '#fff', fontSize: 16, fontWeight: '800' },
});