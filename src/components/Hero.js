import React from 'react';
import { View, Text, ImageBackground, StyleSheet, Pressable } from 'react-native';
import { colors, spacing } from '../ui/theme';

const IMG = 'https://image.tmdb.org/t/p/original';

export default function Hero({ item, onPlay, onMoreInfo }) {
  if (!item) return null;
  const uri = item.backdrop_path
    ? `${IMG}${item.backdrop_path}`
    : item.poster_path
    ? `${IMG}${item.poster_path}`
    : undefined;

  const title = item.title || item.name || item.original_title || item.original_name || '';

  return (
    <View style={styles.wrap}>
      {uri ? (
        <ImageBackground source={{ uri }} style={styles.bg} imageStyle={styles.bgImg}>
          <View style={styles.overlay} />
          <Text numberOfLines={1} style={styles.title}>{title}</Text>

          <View style={styles.btnRow}>
            <Pressable style={[styles.btn, styles.btnPrimary]} onPress={onPlay}>
              <Text style={[styles.btnText, styles.btnPrimaryText]}>Play</Text>
            </Pressable>

            <Pressable style={[styles.btn, styles.btnSecondary]} onPress={onMoreInfo}>
              <Text style={[styles.btnText, styles.btnSecondaryText]}>More Info</Text>
            </Pressable>
          </View>
        </ImageBackground>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { paddingHorizontal: spacing(3), marginTop: spacing(2) },
  bg: { height: 280, borderRadius: 12, overflow: 'hidden', justifyContent: 'flex-end' },
  bgImg: { borderRadius: 12 },
  overlay: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(0,0,0,0.25)' },
  title: { color: colors.white, fontWeight: '900', fontSize: 40, letterSpacing: 1, paddingHorizontal: spacing(3), marginBottom: spacing(2) },
  btnRow: { flexDirection: 'row', gap: spacing(3), padding: spacing(3), paddingTop: 0, marginBottom: spacing(2) },
  btn: { flex: 1, height: 44, borderRadius: 8, alignItems: 'center', justifyContent: 'center' },
  btnPrimary: { backgroundColor: colors.white },
  btnPrimaryText: { color: colors.black, fontWeight: '800' },
  btnSecondary: { backgroundColor: '#5a5a5a' },
  btnSecondaryText: { color: colors.white, fontWeight: '800' },
  btnText: { fontSize: 16 },
});