import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { colors, spacing, typography } from '../ui/theme';

export default function Slide({ image, title, subtitle }) {
  return (
    <View style={styles.container}>
      <View style={styles.illustrationWrap}>
        {image ? (
          <Image source={image} resizeMode="contain" style={styles.illustration} />
        ) : (
          <View style={[styles.illustration, { backgroundColor: colors.nearBlack, borderRadius: 16 }]} />
        )}
      </View>
      <Text style={[typography.h1, styles.title]}>{title}</Text>
      {subtitle ? <Text style={[typography.body, styles.subtitle]}>{subtitle}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingHorizontal: spacing(6),
  },
  illustrationWrap: {
    marginTop: spacing(6),
    marginBottom: spacing(4),
    width: '100%',
    height: 260,
    alignItems: 'center',
    justifyContent: 'center',
  },
  illustration: {
    width: '100%',
    height: '100%',
  },
  title: {
    textAlign: 'center',
    marginTop: spacing(2),
  },
  subtitle: {
    textAlign: 'center',
    marginTop: spacing(2),
  },
});
