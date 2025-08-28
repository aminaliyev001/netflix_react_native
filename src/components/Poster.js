import React from 'react';
import { Pressable, View, Image, StyleSheet } from 'react-native';

const IMAGE_BASE = 'https://image.tmdb.org/t/p/original';

export default function Poster({ item, size = 120, onPress }) {
  const uri = item?.poster_path ? `${IMAGE_BASE}${item.poster_path}` : undefined;
  return (
    <Pressable onPress={() => onPress?.(item)}>
      <View style={[styles.card, { width: size, height: size * 1.5 }]}>
        {uri ? (
          <Image source={{ uri }} style={styles.img} resizeMode="cover" />
        ) : (
          <View style={[styles.img, { backgroundColor: '#222' }]} />
        )}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { borderRadius: 8, overflow: 'hidden', marginRight: 12 },
  img: { width: '100%', height: '100%' },
});