import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  Pressable,
  FlatList,
  ActivityIndicator,
  ScrollView,
  Alert,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing } from '../ui/theme';
import PosterGridCard from '../components/PosterGridCard';
import {
  searchMovies,
  searchTv,
  searchPersons,
  getSearchHistory,
  deleteHistoryItem,
} from '../api/search';

export default function SearchScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const [tab, setTab] = React.useState('movies'); 
  const [query, setQuery] = React.useState('');
  const [loading, setLoading] = React.useState(false);
  const [results, setResults] = React.useState([]);
  const [history, setHistory] = React.useState([]); 

  React.useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const h = await getSearchHistory();
        if (mounted) setHistory(Array.isArray(h) ? h : []);
      } catch (e) {
        console.log('HISTORY ERROR', e?.response?.status, e?.response?.data);
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);
  const dedupedHistory = React.useMemo(() => {
    const seen = new Set();
    const out = [];
    for (const h of history) {
      const sig = `${String(h.id)}|${String(h.label)}`;
      if (!seen.has(sig) && h.label) {
        seen.add(sig);
        out.push(h);
      }
    }
    return out;
  }, [history]);
  const performSearch = async (qInput) => {
    const q = (qInput ?? query).trim();
    if (q.length < 2) {
      setResults([]);
      return;
    }
    try {
      setLoading(true);
      let data = [];
      if (tab === 'movies') data = await searchMovies(q);
      else if (tab === 'shows') data = await searchTv(q);
      else data = await searchPersons(q);
  
      setResults(normalizeToCards(data, tab));
  
      try {
        const h = await getSearchHistory();
        setHistory(Array.isArray(h) ? h : []);
      } catch (e) {
      }
    } catch (e) {
      console.log('SEARCH ERROR', e?.response?.status, e?.response?.data || e.message);
      setResults([]);
    } finally {
      setLoading(false);
    }
  };
  
  const onClearQuery = async () => {
    setQuery('');
    setResults([]);
    try {
      const h = await getSearchHistory();
      setHistory(Array.isArray(h) ? h : []);
    } catch {}
  };

  const onCardPress = (item) => {
    if (tab === 'movies') navigation.navigate('Details', { kind: 'movie', id: item.id });
    if (tab === 'shows') navigation.navigate('Details', { kind: 'tv', id: item.id });
  };

  const onDeleteChip = async (id) => {
    try {
      await deleteHistoryItem(id);
      setHistory((prev) => prev.filter((h) => String(h.id) !== String(id)));
    } catch (e) {
      Alert.alert('Error', e?.response?.data?.message || 'Could not remove history item.');
    }
  };

  const onClearAll = async () => {
    try {
      const ids = history.map((h) => h.id);
      await Promise.allSettled(ids.map((id) => deleteHistoryItem(id)));
    } catch (e) {
    } finally {
      setHistory([]);
    }
  };

  const renderItem = ({ item }) => (
    <PosterGridCard item={item} onPress={onCardPress} />
  );

  const RecentBlock = (
    <ScrollView
      contentContainerStyle={{
        paddingHorizontal: spacing(3),
        paddingVertical: spacing(4),
        paddingBottom: spacing(10),
      }}
    >
      <View style={styles.recentHeader}>
        <Text style={styles.recentTitle}>Recent searches</Text>
        {!!history.length && (
          <Pressable onPress={onClearAll} hitSlop={8}>
            <Text style={styles.clearAll}>Clear all</Text>
          </Pressable>
        )}
      </View>

      <View style={styles.historyWrap}>
  {dedupedHistory.map((h, i) => (
    <View key={`${h.id}-${i}`} style={styles.chipRow}>
      <Pressable
        onPress={() => {
          setQuery(h.label);
          performSearch(h.label);
        }}
        style={styles.historyChip}
      >
        <Text style={styles.historyText}>{h.label}</Text>
      </Pressable>
      <Pressable onPress={() => onDeleteChip(h.id)} hitSlop={10} style={styles.chipDelete}>
        <Ionicons name="close" size={14} color="#999" />
      </Pressable>
    </View>
  ))}
  {!dedupedHistory.length && (
    <Text style={{ color: '#666', marginTop: spacing(2) }}>No recent searches.</Text>
  )}
</View>
    </ScrollView>
  );

  return (
    <View style={[styles.root, { paddingTop: insets.top }]}>
      <Text style={styles.header}>Search</Text>

      <View style={styles.searchWrap}>
        <Ionicons name="search-outline" size={18} color="#ccc" style={{ marginRight: spacing(2) }} />
        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder=""
          placeholderTextColor="#9e9e9e"
          style={styles.input}
          autoCapitalize="none"
          autoCorrect={false}
          returnKeyType="search"
          onSubmitEditing={() => performSearch()}
        />
        {query.length > 0 && (
          <Pressable onPress={onClearQuery} hitSlop={12} style={{ paddingHorizontal: spacing(1) }}>
            <Ionicons name="close-circle" size={18} color="#999" />
          </Pressable>
        )}
        <Pressable onPress={() => performSearch()} hitSlop={12} style={{ paddingLeft: spacing(1) }}>
          <Ionicons name="arrow-forward-circle" size={20} color="#aaa" />
        </Pressable>
      </View>

      <View style={styles.tabs}>
        <Pressable onPress={() => setTab('actors')} style={styles.tabBtn}>
          <Text style={[styles.tabText, tab === 'actors' && styles.tabActive]}>Actors</Text>
        </Pressable>
        <Pressable onPress={() => setTab('movies')} style={styles.tabBtn}>
          <Text style={[styles.tabText, tab === 'movies' && styles.tabActive]}>Movies</Text>
        </Pressable>
        <Pressable onPress={() => setTab('shows')} style={styles.tabBtn}>
          <Text style={[styles.tabText, tab === 'shows' && styles.tabActive]}>Shows</Text>
        </Pressable>
      </View>
      <View
        style={[
          styles.tabBarUnderline,
          tab === 'actors' && { left: '0%' },
          tab === 'movies' && { left: '33.33%' },
          tab === 'shows' && { left: '66.66%' },
        ]}
      />

      {loading ? (
        <View style={{ padding: spacing(6) }}>
          <ActivityIndicator color="#ccc" />
        </View>
      ) : results.length === 0 && query.trim().length < 2 ? (
        RecentBlock
      ) : (
        <FlatList
          data={results}
          keyExtractor={(item, i) => `${item?.id ?? 'noid'}-${i}`}  
          numColumns={2}
          renderItem={renderItem}
          contentContainerStyle={{ paddingHorizontal: spacing(3), paddingBottom: spacing(10) }}
          ListEmptyComponent={
            <Text style={{ color: '#bbb', textAlign: 'center', marginTop: spacing(10) }}>
              No results
            </Text>
          }
        />
      )}
    </View>
  );
}

function normalizeToCards(rows = [], tab) {
  return rows.map((x, idx) => {
    const id =
      x.id ??
      x._id ??
      x.tmdb_id ??
      x.movieId ??
      x.showId ??
      x.personId ??
      x.external_id ??
      idx;

    const title =
      x.title ??
      x.name ??
      x.original_title ??
      x.original_name ??
      x.username ??
      x.known_for_department ??
      'Untitled';

    const poster_path =
      x.poster_path ??
      x.posterPath ??
      x.poster ??
      x.profile_path ??
      x.profilePath ??
      x.profile ??
      x.image ??
      x.image_url ??
      x.img ??
      null;

    return { ...x, id, title, poster_path };
  });
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.black },
  header: {
    color: '#ddd',
    fontSize: 22,
    fontWeight: '800',
    textAlign: 'center',
    marginBottom: spacing(2),
  },
  searchWrap: {
    marginHorizontal: spacing(3),
    marginBottom: spacing(3),
    borderRadius: 12,
    backgroundColor: '#141414',
    borderWidth: 1,
    borderColor: '#333',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing(3),
    paddingVertical: spacing(2.5),
  },
  input: { flex: 1, color: colors.white },
  tabs: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: spacing(2.5),
    borderBottomColor: '#333',
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  tabBtn: { paddingVertical: spacing(2), paddingHorizontal: spacing(4) },
  tabText: { color: '#aaa', fontWeight: '700' },
  tabActive: { color: colors.white },
  tabBarUnderline: {
    position: 'absolute',
    top: 200, 
    width: '33.33%',
    height: 2,
    backgroundColor: colors.red,
  },

  recentHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing(2),
  },
  recentTitle: { color: '#bbb', fontWeight: '700' },
  clearAll: { color: '#aaa', fontWeight: '700' },
  historyWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing(2) },
  chipRow: { flexDirection: 'row', alignItems: 'center' },
  historyChip: {
    borderColor: '#333',
    borderWidth: 1,
    borderRadius: 16,
    paddingHorizontal: spacing(3),
    paddingVertical: spacing(1.5),
    backgroundColor: '#141414',
  },
  chipDelete: { marginLeft: 6, padding: 4, borderRadius: 10, backgroundColor: '#1c1c1c' },
  historyText: { color: '#ccc', fontWeight: '700' },
});