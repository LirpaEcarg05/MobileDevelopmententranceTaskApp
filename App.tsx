import React, { useEffect, useState } from 'react';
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

  if (showIntro) {
    return <StarWarsSplash />;
  }

  return <AppNavigator />;
}
