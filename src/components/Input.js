import React from 'react';
import { TextInput, StyleSheet, View } from 'react-native';
import { colors, spacing } from '../ui/theme';

export default function Input({ style, ...props }) {
  return (
    <View style={styles.wrap}>
      <TextInput
        placeholderTextColor={colors.gray500}
        style={[styles.input, style]}
        {...props}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { marginBottom: spacing(3) },
  input: {
    backgroundColor: '#151515',
    color: colors.white,
    borderColor: '#333',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: spacing(4),
    paddingVertical: spacing(3),
  },
});