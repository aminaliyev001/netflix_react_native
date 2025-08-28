import React from 'react';
import { Pressable, View, Image, Text, StyleSheet } from 'react-native';
import { colors, spacing } from '../ui/theme';

const IMAGE_BASE = 'https://image.tmdb.org/t/p/original';

export default function PosterGridCard({ item, onPress, onLongPress }) {
  const uri = item?.poster_path ? `${IMAGE_BASE}${item.poster_path}` : null;
  const title = item?.title || item?.name || '';

  return (
    <Pressable onPress={() => onPress?.(item)} onLongPress={onLongPress} style={styles.card}>
      <View style={styles.posterWrap}>
        {uri ? (
          <Image source={{ uri }} style={styles.poster} resizeMode="cover" />
        ) : (
          <View style={[styles.poster, { backgroundColor: '#222' }]} />
        )}
      </View>
      <Text numberOfLines={2} style={styles.title}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { flex: 1, margin: spacing(2) },
  posterWrap: {
    borderRadius: 12, overflow: 'hidden',
    height: 190, backgroundColor: '#111',
  },
  poster: { width: '100%', height: '100%' },
  title: { color: colors.white, marginTop: spacing(2), fontWeight: '700' },
});