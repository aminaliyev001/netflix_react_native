import React from 'react';
import {
  View, Text, StyleSheet, Pressable, FlatList, ActivityIndicator, Alert,
} from 'react-native';
import { colors, spacing } from '../ui/theme';
import PosterGridCard from '../components/PosterGridCard';
import {
  getFavoriteMovies, getFavoriteShows,
  removeFavoriteMovie, removeFavoriteShow,
} from '../api/favorites';

export default function FavoritesScreen({ navigation }) {
  const [tab, setTab] = React.useState('movies');
  const [movies, setMovies] = React.useState([]);
  const [shows, setShows] = React.useState([]);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    let mounted = true;
    (async () => {
      setLoading(true);
      try {
        const [m, s] = await Promise.all([getFavoriteMovies(), getFavoriteShows()]);
        if (!mounted) return;
        setMovies(Array.isArray(m) ? m : []);
        setShows(Array.isArray(s) ? s : []);
      } catch (e) {
        console.log('FAV LIST ERROR', e?.response?.status, e?.response?.data);
        Alert.alert('Error', 'Could not load favorites.');
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => { mounted = false; };
  }, []);

  const data = tab === 'movies' ? movies : shows;

  const removeItem = async (item) => {
    try {
      if (tab === 'movies') {
        await removeFavoriteMovie(String(item.id));
        setMovies(prev => prev.filter(x => String(x.id) !== String(item.id)));
      } else {
        await removeFavoriteShow(String(item.id));
        setShows(prev => prev.filter(x => String(x.id) !== String(item.id)));
      }
    } catch (e) {
      const msg = e?.response?.data?.message || 'Failed to remove favorite.';
      Alert.alert('Error', String(msg));
    }
  };

  const renderItem = ({ item }) => (
    <PosterGridCard
      item={item}
      onPress={(it) =>
        navigation.navigate('Details', {
          kind: tab === 'movies' ? 'movie' : 'tv',
          id: it.id,
        })
      }
      onLongPress={() => removeItem(item)}
    />
  );

  return (
    <View style={styles.root}>
      <Text style={styles.header}>Favorites</Text>

      <View style={styles.tabs}>
        <Pressable onPress={() => setTab('movies')} style={styles.tabBtn}>
          <Text style={[styles.tabText, tab === 'movies' && styles.tabActive]}>Movies</Text>
        </Pressable>
        <Pressable onPress={() => setTab('shows')} style={styles.tabBtn}>
          <Text style={[styles.tabText, tab === 'shows' && styles.tabActive]}>Shows</Text>
        </Pressable>
      </View>
      <View style={[styles.tabBarUnderline, tab === 'shows' && { left: '50%' }]} />

      {loading ? (
        <View style={{ padding: spacing(6) }}>
          <ActivityIndicator color="#ccc" />
        </View>
      ) : (
        <FlatList
          data={data}
          keyExtractor={(item, i) => String(item?.id ?? i)}
          numColumns={2}
          renderItem={renderItem}
          contentContainerStyle={{ paddingHorizontal: spacing(3), paddingBottom: spacing(10) }}
          ListEmptyComponent={
            <Text style={{ color: '#bbb', textAlign: 'center', marginTop: spacing(10) }}>
              No favorites yet.
            </Text>
          }
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.black },
  header: {
    color: '#ddd',
    fontSize: 22,
    fontWeight: '800',
    textAlign: 'center',
    marginTop: spacing(12),
  },
  tabs: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: spacing(3),
    borderBottomColor: '#333',
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  tabBtn: { paddingVertical: spacing(2), paddingHorizontal: spacing(4) },
  tabText: { color: '#aaa', fontWeight: '700' },
  tabActive: { color: colors.white },

  tabBarUnderline: {
    position: 'absolute',
    top: 130,
    left: 0,
    width: '50%',
    height: 2,
    backgroundColor: colors.red,
  },
});