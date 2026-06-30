import React from 'react';
import { StyleSheet, View } from 'react-native';

interface ScreenShellProps {
  children: React.ReactNode;
}

export const ScreenShell: React.FC<ScreenShellProps> = ({ children }) => (
  <View style={styles.container}>
    <View style={[styles.star, styles.starA]} />
    <View style={[styles.star, styles.starB]} />
    <View style={[styles.star, styles.starC]} />
    <View style={[styles.star, styles.starD]} />
    <View style={[styles.star, styles.starE]} />
    <View style={[styles.star, styles.starF]} />
    <View style={styles.orbitGlow} />
    {children}
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0B0F19',
  },
  star: {
    position: 'absolute',
    width: 2,
    height: 2,
    borderRadius: 1,
    backgroundColor: '#FFFFFF',
    opacity: 0.65,
  },
  starA: {
    top: '9%',
    left: '16%',
  },
  starB: {
    top: '18%',
    right: '22%',
    opacity: 0.35,
  },
  starC: {
    top: '34%',
    left: '31%',
    opacity: 0.45,
  },
  starD: {
    top: '49%',
    right: '15%',
    opacity: 0.5,
  },
  starE: {
    bottom: '28%',
    left: '12%',
    opacity: 0.35,
  },
  starF: {
    bottom: '18%',
    right: '28%',
    opacity: 0.55,
  },
  orbitGlow: {
    position: 'absolute',
    left: -90,
    bottom: -120,
    width: 260,
    height: 260,
    borderRadius: 130,
    borderWidth: 1,
    borderColor: '#41506455',
    backgroundColor: '#19223166',
  },
});
