import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, spacing } from '../ui/theme';

export default function Header({ showHelp = true, topExtra = 0 }) {
  const insets = useSafeAreaInsets();
  return (
    <View style={[
      styles.container,
      { paddingTop: insets.top + topExtra }
    ]}>
      <Image source={require('../../assets/Netflix_2015_logo.svg.png')} style={styles.brand} />
      {showHelp ? <Text style={styles.help}>Help</Text> : <View style={{ width: 44 }} />}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing(5),
    paddingBottom: spacing(2),
  },
  brand: { width: 105, height: 27 },
  help: { color: '#cfcfcf', fontWeight: '600' },
});