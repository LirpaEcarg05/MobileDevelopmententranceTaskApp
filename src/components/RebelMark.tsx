import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

interface RebelMarkProps {
  size?: number;
}

export const RebelMark: React.FC<RebelMarkProps> = ({ size = 28 }) => (
  <View
    style={[
      styles.mark,
      {
        width: size,
        height: size,
        borderRadius: size / 2,
      },
    ]}
  >
    <Text style={[styles.text, { fontSize: size * 0.62 }]}>◖◗</Text>
  </View>
);

const styles = StyleSheet.create({
  mark: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFD54F',
    overflow: 'hidden',
  },
  text: {
    color: '#0B0F19',
    fontWeight: '900',
    marginTop: -1,
  },
});
