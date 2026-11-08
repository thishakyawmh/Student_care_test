import React, { useState } from 'react';
import { SafeAreaView, StatusBar, StyleSheet } from 'react-native';
import { StatusBar as ExpoStatusBar } from 'expo-status-bar';
import { WelcomeScreen } from './src/screens/WelcomeScreen';
import { CareOverviewScreen } from './src/screens/CareOverviewScreen';
import { colors } from './src/theme/colors';

type NavigationRoute = 'welcome' | 'care-overview';

export default function App() {
  const [currentRoute, setCurrentRoute] = useState<NavigationRoute>('welcome');

  return (
    <SafeAreaView style={styles.container}>
      <ExpoStatusBar style="dark" />
      {currentRoute === 'welcome' ? (
        <WelcomeScreen onNavigateToOverview={() => setCurrentRoute('care-overview')} />
      ) : (
        <CareOverviewScreen onBack={() => setCurrentRoute('welcome')} />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    paddingTop: StatusBar.currentHeight || 0,
  },
});

