import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import Poster from './Poster';
import { colors, spacing } from '../ui/theme';

export default function Rail({ title, data = [], onItemPress }) {
  return (
    <View style={styles.wrap}>
      <Text style={styles.title}>{title}</Text>
      <FlatList
        horizontal
        data={data}
        keyExtractor={(it, idx) => String(it?.id ?? idx)}
        renderItem={({ item }) => <Poster item={item} onPress={onItemPress} />}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: spacing(3) }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { marginTop: spacing(4) },
  title: { color: colors.white, fontSize: 18, fontWeight: '800', marginBottom: spacing(2), paddingHorizontal: spacing(3) },
});