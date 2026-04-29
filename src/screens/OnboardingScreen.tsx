// ============================================================
// NAMAZ HOCASI - Onboarding Screen
// ============================================================

import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
  ScrollView,
  TextInput,
  Animated,
  StatusBar,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useAppStore } from '../store/useAppStore';
import { Colors, BorderRadius, Typography } from '../theme';

const { width, height } = Dimensions.get('window');

const SLIDES = [
  {
    id: '1',
    emoji: '🕌',
    title: 'Namaz Hocası\'na\nHoş Geldiniz',
    subtitle: 'Namazı adım adım öğrenin',
    description:
      'Görsel rehberlik, sesli anlatım ve detaylı açıklamalarla namazı kolayca öğrenin.',
    gradient: ['#667eea', '#764ba2'] as [string, string],
  },
  {
    id: '2',
    emoji: '📖',
    title: 'Adım Adım\nRehberlik',
    subtitle: 'Her hareketi detaylıca öğrenin',
    description:
      'Niyet\'ten selama kadar her adım, Arapça metin, okunuş ve Türkçe anlamıyla açıklanmıştır.',
    gradient: ['#f093fb', '#f5576c'] as [string, string],
  },
  {
    id: '3',
    emoji: '📊',
    title: 'İlerlemenizi\nTakip Edin',
    subtitle: 'Günlük pratik alışkanlığı edinin',
    description:
      'Hangi namazları öğrendiğinizi takip edin, seri oluşturun ve başarılar kazanın.',
    gradient: ['#4facfe', '#00f2fe'] as [string, string],
  },
  {
    id: '4',
    emoji: '🌟',
    title: 'Başlamaya\nHazır mısınız?',
    subtitle: 'İsminizi girin ve başlayın',
    description: 'Kişiselleştirilmiş öğrenme deneyimi için isminizi paylaşın.',
    gradient: ['#43e97b', '#38f9d7'] as [string, string],
  },
];

export default function OnboardingScreen() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [name, setName] = useState('');
  const scrollRef = useRef<ScrollView>(null);
  const fadeAnim = useRef(new Animated.Value(1)).current;
  const { completeOnboarding } = useAppStore();

  const isLastSlide = currentSlide === SLIDES.length - 1;

  const goToNext = () => {
    if (isLastSlide) {
      handleStart();
      return;
    }
    const next = currentSlide + 1;
    setCurrentSlide(next);
    scrollRef.current?.scrollTo({ x: next * width, animated: true });
  };

  const goToPrev = () => {
    if (currentSlide === 0) return;
    const prev = currentSlide - 1;
    setCurrentSlide(prev);
    scrollRef.current?.scrollTo({ x: prev * width, animated: true });
  };

  const handleStart = () => {
    const userName = name.trim() || 'Misafir';
    completeOnboarding(userName);
  };

  const handleScroll = (event: any) => {
    const slideIndex = Math.round(event.nativeEvent.contentOffset.x / width);
    setCurrentSlide(slideIndex);
  };

  const slide = SLIDES[currentSlide];

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <LinearGradient
        colors={slide.gradient}
        style={StyleSheet.absoluteFillObject}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      />

      {/* Skip Button */}
      {!isLastSlide && (
        <TouchableOpacity style={styles.skipButton} onPress={handleStart}>
          <Text style={styles.skipText}>Geç</Text>
        </TouchableOpacity>
      )}

      {/* Slides */}
      <ScrollView
        ref={scrollRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={handleScroll}
        scrollEnabled={false}
        style={styles.scrollView}
      >
        {SLIDES.map((s, index) => (
          <View key={s.id} style={styles.slide}>
            {/* Emoji */}
            <View style={styles.emojiContainer}>
              <Text style={styles.emoji}>{s.emoji}</Text>
            </View>

            {/* Content */}
            <View style={styles.content}>
              <Text style={styles.title}>{s.title}</Text>
              <Text style={styles.subtitle}>{s.subtitle}</Text>
              <Text style={styles.description}>{s.description}</Text>

              {/* Name Input on last slide */}
              {index === SLIDES.length - 1 && (
                <KeyboardAvoidingView
                  behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                >
                  <View style={styles.inputContainer}>
                    <TextInput
                      style={styles.input}
                      placeholder="İsminizi girin..."
                      placeholderTextColor="rgba(255,255,255,0.6)"
                      value={name}
                      onChangeText={setName}
                      maxLength={30}
                      autoCapitalize="words"
                      returnKeyType="done"
                      onSubmitEditing={handleStart}
                    />
                  </View>
                </KeyboardAvoidingView>
              )}
            </View>
          </View>
        ))}
      </ScrollView>

      {/* Bottom Controls */}
      <View style={styles.bottomControls}>
        {/* Dots */}
        <View style={styles.dots}>
          {SLIDES.map((_, index) => (
            <View
              key={index}
              style={[
                styles.dot,
                index === currentSlide && styles.dotActive,
              ]}
            />
          ))}
        </View>

        {/* Buttons */}
        <View style={styles.buttons}>
          {currentSlide > 0 && (
            <TouchableOpacity style={styles.backButton} onPress={goToPrev}>
              <Text style={styles.backButtonText}>← Geri</Text>
            </TouchableOpacity>
          )}

          <TouchableOpacity
            style={[
              styles.nextButton,
              isLastSlide && styles.startButton,
              currentSlide === 0 && styles.nextButtonFull,
            ]}
            onPress={goToNext}
            activeOpacity={0.85}
          >
            <Text style={styles.nextButtonText}>
              {isLastSlide ? '🚀 Başla' : 'İleri →'}
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Decorative circles */}
      <View style={styles.circle1} />
      <View style={styles.circle2} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#667eea',
  },
  skipButton: {
    position: 'absolute',
    top: 55,
    right: 24,
    zIndex: 10,
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: BorderRadius.full,
  },
  skipText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  scrollView: {
    flex: 1,
  },
  slide: {
    width,
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
    paddingTop: 80,
  },
  emojiContainer: {
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 40,
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.3)',
  },
  emoji: {
    fontSize: 72,
  },
  content: {
    alignItems: 'center',
    width: '100%',
  },
  title: {
    fontSize: 32,
    fontWeight: '800',
    color: '#fff',
    textAlign: 'center',
    lineHeight: 40,
    marginBottom: 12,
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 16,
    fontWeight: '600',
    color: 'rgba(255,255,255,0.85)',
    textAlign: 'center',
    marginBottom: 16,
  },
  description: {
    fontSize: 15,
    color: 'rgba(255,255,255,0.75)',
    textAlign: 'center',
    lineHeight: 24,
    paddingHorizontal: 8,
  },
  inputContainer: {
    marginTop: 32,
    width: '100%',
  },
  input: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: BorderRadius.lg,
    paddingHorizontal: 20,
    paddingVertical: 16,
    fontSize: 17,
    color: '#fff',
    borderWidth: 1.5,
    borderColor: 'rgba(255,255,255,0.4)',
    textAlign: 'center',
    fontWeight: '500',
  },
  bottomControls: {
    paddingHorizontal: 24,
    paddingBottom: Platform.OS === 'ios' ? 50 : 32,
    gap: 20,
  },
  dots: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: 'rgba(255,255,255,0.4)',
  },
  dotActive: {
    width: 24,
    backgroundColor: '#fff',
  },
  buttons: {
    flexDirection: 'row',
    gap: 12,
    alignItems: 'center',
  },
  backButton: {
    flex: 1,
    paddingVertical: 16,
    borderRadius: BorderRadius.lg,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.3)',
  },
  backButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  nextButton: {
    flex: 2,
    paddingVertical: 16,
    borderRadius: BorderRadius.lg,
    backgroundColor: '#fff',
    alignItems: 'center',
  },
  nextButtonFull: {
    flex: 1,
  },
  startButton: {
    backgroundColor: '#fff',
  },
  nextButtonText: {
    color: Colors.primary[700],
    fontSize: 17,
    fontWeight: '700',
  },
  circle1: {
    position: 'absolute',
    width: 300,
    height: 300,
    borderRadius: 150,
    backgroundColor: 'rgba(255,255,255,0.05)',
    top: -80,
    left: -80,
    zIndex: -1,
  },
  circle2: {
    position: 'absolute',
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: 'rgba(255,255,255,0.05)',
    bottom: 100,
    right: -60,
    zIndex: -1,
  },
});