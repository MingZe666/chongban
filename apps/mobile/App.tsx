import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaView, StatusBar, StyleSheet } from 'react-native';
import { AppProviders } from './src/app/providers/AppProviders';
import { useAuthStore } from './src/features/auth/store';
import { RootTabs } from './src/navigation/RootTabs';
import { LoginScreen } from './src/screens/LoginScreen';

function App() {
  const token = useAuthStore((state) => state.token);

  if (!token) {
    return (
      <AppProviders>
        <LoginScreen />
      </AppProviders>
    );
  }

  return (
    <AppProviders>
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="dark-content" />
        <NavigationContainer>
          <RootTabs token={token} />
        </NavigationContainer>
      </SafeAreaView>
    </AppProviders>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
});

export default App;
