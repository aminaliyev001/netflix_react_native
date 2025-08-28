import React from 'react';
import { View, StyleSheet } from 'react-native';
import { colors, spacing } from '../ui/theme';

export default function PagerDots({ count, index }) {
  return (
    <View style={styles.container}>
      {Array.from({ length: count }).map((_, i) => (
        <View
          key={i}
          style={[
            styles.dot,
            i === index ? styles.active : styles.inactive
          ]}
        />
      ))}
    </View>
  );
}

const DOT = 8;

const styles = StyleSheet.create({
  container: { flexDirection: 'row', gap: spacing(2), justifyContent: 'center', alignItems: 'center' },
  dot: {
    width: DOT,
    height: DOT,
    borderRadius: DOT / 2,
  },
  active: { backgroundColor: colors.red },
  inactive: { backgroundColor: '#B0B0B0' },
});
