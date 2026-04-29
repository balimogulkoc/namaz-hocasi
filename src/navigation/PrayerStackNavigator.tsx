// ============================================================
// NAMAZ HOCASI - Prayer Stack Navigation
// ============================================================

import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { PrayerStackParamList } from '../types';
import PrayerListScreen from '../screens/PrayerListScreen';
import PrayerDetailScreen from '../screens/PrayerDetailScreen';
import PrayerGuideScreen from '../screens/PrayerGuideScreen';

const Stack = createStackNavigator<PrayerStackParamList>();

export default function PrayerStackNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="PrayerList" component={PrayerListScreen} />
      <Stack.Screen name="PrayerDetail" component={PrayerDetailScreen} />
      <Stack.Screen name="PrayerGuide" component={PrayerGuideScreen} />
    </Stack.Navigator>
  );
}