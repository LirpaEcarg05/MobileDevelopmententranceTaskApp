import React, { useEffect, useState } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AppNavigator } from './src/navigation/AppNavigator';
import { StarWarsSplash } from './src/components/StarWarsSplash';

export default function App() {
  const [showIntro, setShowIntro] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowIntro(false);
    }, 1800);

    return () => clearTimeout(timer);
  }, []);

  return (
    <SafeAreaProvider>
      {showIntro ? <StarWarsSplash /> : <AppNavigator />}
    </SafeAreaProvider>
  );
}
