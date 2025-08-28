import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors } from '../ui/theme';

export default function ProfileScreen() {
  return (
    <View style={styles.root}>
      <Text style={styles.text}>Profile</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.black, alignItems: 'center', justifyContent: 'center' },
  text: { color: '#ddd' },
});