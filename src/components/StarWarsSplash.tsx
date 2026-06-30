import React from 'react';
import {
  ActivityIndicator,
  Dimensions,
  Image,
  StatusBar,
  StyleSheet,
  Text,
  ViewStyle,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width } = Dimensions.get('window');

type StarPoint = {
  top: ViewStyle['top'];
  left: ViewStyle['left'];
  size: number;
  opacity: number;
};

const stars: StarPoint[] = [
  { top: '6%', left: '18%', size: 2, opacity: 0.5 },
  { top: '8%', left: '63%', size: 1, opacity: 0.45 },
  { top: '12%', left: '74%', size: 2, opacity: 0.5 },
  { top: '16%', left: '29%', size: 2, opacity: 0.35 },
  { top: '18%', left: '86%', size: 3, opacity: 0.55 },
  { top: '23%', left: '13%', size: 1, opacity: 0.55 },
  { top: '25%', left: '49%', size: 2, opacity: 0.45 },
  { top: '29%', left: '71%', size: 1, opacity: 0.4 },
  { top: '34%', left: '22%', size: 2, opacity: 0.45 },
  { top: '39%', left: '91%', size: 1, opacity: 0.5 },
  { top: '44%', left: '38%', size: 2, opacity: 0.38 },
  { top: '48%', left: '78%', size: 2, opacity: 0.5 },
  { top: '54%', left: '14%', size: 1, opacity: 0.45 },
  { top: '59%', left: '57%', size: 2, opacity: 0.45 },
  { top: '66%', left: '28%', size: 1, opacity: 0.4 },
  { top: '70%', left: '88%', size: 2, opacity: 0.45 },
  { top: '78%', left: '17%', size: 2, opacity: 0.4 },
  { top: '84%', left: '69%', size: 1, opacity: 0.5 },
  { top: '90%', left: '43%', size: 2, opacity: 0.35 },
];

export const StarWarsSplash: React.FC = () => (
  <View style={styles.screen}>
    <StatusBar barStyle="light-content" backgroundColor="#060B12" />
    <View style={styles.deepSpace} />
    {stars.map((star, index) => (
      <View
        key={index}
        style={[
          styles.star,
          {
            top: star.top,
            left: star.left,
            width: star.size,
            height: star.size,
            borderRadius: star.size / 2,
            opacity: star.opacity,
          },
        ]}
      />
    ))}
    <View style={styles.planetShadow} />
    <View style={styles.planet} />
    <SafeAreaView style={styles.content} edges={['top', 'left', 'right', 'bottom']}>
      <View style={styles.center}>
        <Image
          source={require('../../assets/icons/star_wars.png')}
          style={styles.logo}
          resizeMode="contain"
        />
        <Text style={styles.loadingText}>Loading Characters...</Text>
        <ActivityIndicator size="large" color="#FFD54F" style={styles.spinner} />
      </View>
      <View style={styles.homeIndicator} />
    </SafeAreaView>
  </View>
);

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#060B12',
    overflow: 'hidden',
  },
  deepSpace: {
    ...StyleSheet.absoluteFill,
    backgroundColor: '#07101A',
    opacity: 0.92,
  },
  star: {
    position: 'absolute',
    backgroundColor: '#FFFFFF',
  },
  planetShadow: {
    position: 'absolute',
    left: -95,
    bottom: -82,
    width: width * 0.92,
    height: width * 0.42,
    borderTopLeftRadius: width * 0.48,
    borderTopRightRadius: width * 0.48,
    backgroundColor: '#050913',
  },
  planet: {
    position: 'absolute',
    left: -100,
    bottom: -94,
    width: width * 0.96,
    height: width * 0.46,
    borderTopLeftRadius: width * 0.5,
    borderTopRightRadius: width * 0.5,
    backgroundColor: '#151E2B',
    borderTopWidth: 2,
    borderColor: '#354152',
    opacity: 0.82,
  },
  content: {
    flex: 1,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
  },
  logo: {
    width: 250,
    height: 129,
    marginTop: 24,
    marginBottom: 46,
  },
  loadingText: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 42,
  },
  spinner: {
    transform: [{ scale: 1.35 }],
  },
  homeIndicator: {
    alignSelf: 'center',
    width: 140,
    height: 5,
    borderRadius: 3,
    backgroundColor: '#FFFFFF',
    marginBottom: 8,
  },
});
