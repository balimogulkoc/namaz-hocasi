# 🕌 Namaz Hocası

**Namaz Hocası**, namaz öğrenmek isteyen başlangıç ve orta seviye kullanıcılar için geliştirilmiş, görsel rehberlik sağlayan bir mobil uygulamadır. React Native (Expo) ile geliştirilmiş olup hem Android hem iOS'ta çalışır.

---

## 📱 Ekran Görüntüleri

| Onboarding | Ana Sayfa | Namaz Rehberi | İlerleme | Ayarlar |
|:-----------:|:---------:|:-------------:|:--------:|:-------:|
| Karşılama & Seviye Seçimi | Günlük özet & hızlı erişim | Adım adım rehber | Seri & başarılar | Tema & tercihler |

---

## ✨ Özellikler

### 📖 5 Vakit Namaz Rehberi
- **Sabah, Öğle, İkindi, Akşam, Yatsı** namazları için eksiksiz rehber
- Her namaz için **adım adım görsel anlatım**
- Her adımda **Arapça metin**, **okunuş (transliterasyon)** ve **Türkçe anlam**
- Animasyonlu geçişler ile akıcı öğrenme deneyimi

### 📊 İlerleme Takibi
- Her namaz için **ustalık seviyesi** (0-100%)
- **Günlük seri** takibi (mevcut seri, en uzun seri, toplam gün)
- Toplam pratik sayısı

### 🏆 Başarı Sistemi
| Rozet | Koşul |
|-------|-------|
| 🌟 İlk Adım | İlk namazı tamamla |
| 🌅 Sabah Ustası | Sabah namazında %80 ustalık |
| 🕌 Beş Vakit | Tüm 5 vakit namazda %80 ustalık |
| 🔥 7 Gün Serisi | 7 gün üst üste pratik yap |
| 💎 Aylık Devam | 30 gün üst üste pratik yap |
| 🏆 100 Pratik | Toplam 100 kez pratik yap |

### ⚙️ Kişiselleştirme
- **Karanlık / Aydınlık tema**
- **Yazı boyutu** (Küçük / Orta / Büyük)
- **Seviye seçimi** (Başlangıç / Orta / İleri)
- Arapça metin, okunuş ve anlam gösterimi açma/kapama
- Ses rehberliği ve titreşim ayarları

### 💾 Veri Saklama
- Tüm ilerleme verileri **cihazda yerel olarak** saklanır (AsyncStorage)
- Uygulama kapatılsa bile veriler korunur

---

## 🚀 Kurulum ve Çalıştırma

### Gereksinimler
- [Node.js](https://nodejs.org/) (v18 veya üzeri)
- [npm](https://www.npmjs.com/) veya [yarn](https://yarnpkg.com/)
- [Expo Go](https://expo.dev/go) uygulaması (telefonda)

### 1. Projeyi Klonlayın
```bash
git clone https://github.com/balimogulkoc/namaz-hocasi.git
cd namaz-hocasi
```

### 2. Bağımlılıkları Yükleyin
```bash
npm install
```

### 3. Uygulamayı Başlatın
```bash
npx expo start
```

### 4. Telefonda Açın
- **Android:** Expo Go uygulamasını açın → QR kodu tarayın
- **iOS:** Kamera uygulamasını açın → QR kodu tarayın → Expo Go'da aç

### Alternatif: Emülatörde Çalıştırma
```bash
# Android emülatör
npx expo start --android

# iOS simülatör (sadece Mac)
npx expo start --ios
```

---

## 🗂️ Proje Yapısı

```
namaz-hocasi/
├── App.tsx                          # Uygulama giriş noktası
├── index.ts                         # Expo kayıt dosyası
├── app.json                         # Expo konfigürasyonu
├── package.json                     # Bağımlılıklar
│
├── assets/                          # Görseller ve ikonlar
│   ├── icon.png
│   ├── splash-icon.png
│   └── adaptive-icon.png
│
└── src/
    ├── types/
    │   └── index.ts                 # TypeScript tip tanımları
    │
    ├── theme/
    │   └── index.ts                 # Renk paleti, tipografi, gölgeler
    │
    ├── data/
    │   └── prayers.ts               # 5 vakit namaz verisi (adımlar, dualar)
    │
    ├── store/
    │   └── useAppStore.ts           # Zustand global state yönetimi
    │
    ├── navigation/
    │   ├── AppNavigator.tsx         # Kök navigator (onboarding kontrolü)
    │   ├── MainTabNavigator.tsx     # Alt sekme navigasyonu
    │   └── PrayerStackNavigator.tsx # Namaz ekranları stack'i
    │
    └── screens/
        ├── OnboardingScreen.tsx     # Karşılama & kullanıcı kurulumu
        ├── HomeScreen.tsx           # Ana sayfa (özet & hızlı erişim)
        ├── PrayerListScreen.tsx     # 5 vakit namaz listesi
        ├── PrayerDetailScreen.tsx   # Namaz detayı & favori
        ├── PrayerGuideScreen.tsx    # Adım adım namaz rehberi
        ├── ProgressScreen.tsx       # İlerleme & başarılar
        └── SettingsScreen.tsx       # Ayarlar & tercihler
```

---

## 🛠️ Kullanılan Teknolojiler

| Teknoloji | Versiyon | Kullanım Amacı |
|-----------|----------|----------------|
| [React Native](https://reactnative.dev/) | 0.81.5 | Cross-platform mobil framework |
| [Expo](https://expo.dev/) | ~54.0.33 | Geliştirme ortamı & native modüller |
| [TypeScript](https://www.typescriptlang.org/) | ~5.9.2 | Tip güvenliği |
| [Zustand](https://zustand-demo.pmnd.rs/) | ^5.0.3 | Global state yönetimi |
| [React Navigation](https://reactnavigation.org/) | ^7.x | Ekran navigasyonu |
| [Expo Linear Gradient](https://docs.expo.dev/versions/latest/sdk/linear-gradient/) | ~15.0.8 | Gradient arka planlar |
| [AsyncStorage](https://react-native-async-storage.github.io/async-storage/) | 2.2.0 | Yerel veri saklama |
| [React Native Gesture Handler](https://docs.swmansion.com/react-native-gesture-handler/) | ~2.28.0 | Dokunma hareketleri |
| [React Native Safe Area Context](https://github.com/th3rdwave/react-native-safe-area-context) | ~5.6.0 | Güvenli alan yönetimi |
| [React Native Screens](https://github.com/software-mansion/react-native-screens) | ~4.16.0 | Native ekran optimizasyonu |

---

## 📐 Mimari

Uygulama **MVVM (Model-View-ViewModel)** mimarisi ile geliştirilmiştir:

```
┌─────────────────────────────────────────┐
│              UI Katmanı                  │
│  (Screens: Onboarding, Home, Guide...)  │
└──────────────────┬──────────────────────┘
                   │ useAppStore()
┌──────────────────▼──────────────────────┐
│           State Katmanı                  │
│         (Zustand Store)                  │
│  - userProfile  - progress              │
│  - streak       - achievements          │
└──────────────────┬──────────────────────┘
                   │
┌──────────────────▼──────────────────────┐
│           Veri Katmanı                   │
│  - prayers.ts (statik namaz verisi)     │
│  - AsyncStorage (kalıcı depolama)       │
└─────────────────────────────────────────┘
```

---

## 🎯 Kullanım Kılavuzu

### İlk Açılış
1. Uygulamayı açın → **Karşılama ekranı** görünür
2. Adınızı girin
3. Seviyenizi seçin: **Başlangıç / Orta / İleri**
4. Ana sayfaya geçin

### Namaz Öğrenme
1. Alt menüden **🕌 Namazlar** sekmesine gidin
2. Öğrenmek istediğiniz namazı seçin
3. **"Öğrenmeye Başla"** butonuna basın
4. Her adımı okuyun, **"Sonraki"** ile ilerleyin
5. Son adımda **"Tamamla"** ile bitirin → İlerlemeniz kaydedilir

### İlerleme Takibi
- Alt menüden **📊 İlerleme** sekmesine gidin
- Seri istatistiklerinizi, namaz bazlı ustalık seviyelerinizi ve kazandığınız rozetleri görün

### Ayarlar
- Alt menüden **⚙️ Ayarlar** sekmesine gidin
- Tema, yazı boyutu, seviye ve görüntüleme tercihlerini değiştirin

---

## 🔧 Geliştirme

### Yeni Namaz Adımı Eklemek
`src/data/prayers.ts` dosyasını düzenleyin:

```typescript
{
  id: 'yeni-adim',
  title: 'Adım Başlığı',
  description: 'Kısa açıklama',
  detailedDescription: 'Detaylı açıklama...',
  arabicText: 'بِسْمِ اللَّهِ',
  transliteration: 'Bismillah',
  translation: 'Allah\'ın adıyla',
  positionEmoji: '🤲',
  positionColor: '#4CAF50',
  isKeyStep: true,
  tips: ['İpucu 1', 'İpucu 2'],
}
```

### Yeni Başarı Eklemek
`src/store/useAppStore.ts` dosyasındaki `ACHIEVEMENTS` dizisine ekleyin ve `checkAndUnlockAchievements` fonksiyonuna koşul yazın.

---

## 📄 Lisans

Bu proje MIT lisansı altında lisanslanmıştır.

---

## 🤝 Katkıda Bulunma

1. Fork yapın
2. Feature branch oluşturun (`git checkout -b feature/yeni-ozellik`)
3. Değişikliklerinizi commit edin (`git commit -m 'Yeni özellik eklendi'`)
4. Branch'i push edin (`git push origin feature/yeni-ozellik`)
5. Pull Request açın

---


  🕌 Namaz Hocası ile namazı doğru ve güzel öğrenin
  Made with ❤️ using React Native & Expo