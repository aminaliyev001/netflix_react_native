import React from 'react';
import { View, ScrollView, ActivityIndicator, StyleSheet, Text } from 'react-native';
import Header from '../components/Header';
import Rail from '../components/Rail';
import { colors, spacing } from '../ui/theme';
import { getAccessToken } from '../auth/tokenStore';
import {
  getTrendingMovies,
  getTrendingTv,
  getMovieCategories,
  getTvCategories,
} from '../api/movies';
import Hero from '../components/Hero';

export default function HomeScreen({ navigation }) {
  const [movies, setMovies] = React.useState([]);
  const [tv, setTv] = React.useState([]);
  const [movieCats, setMovieCats] = React.useState([]);
  const [tvCats, setTvCats] = React.useState([]);
  const [loading, setLoading] = React.useState(true);
  const [pageError, setPageError] = React.useState(null);

  React.useEffect(() => {
    let mounted = true;

    (async () => {
      setLoading(true);
      setPageError(null);

      try {
        const [m, t] = await Promise.all([getTrendingMovies(), getTrendingTv()]);
        if (mounted) {
          setMovies(m);
          setTv(t);
        }
      } catch (e) {
        console.log('TRENDING ERROR', e?.response?.status, e?.response?.data);
        if (mounted) setPageError('Failed to load trending.');
      }

      try {
        const token = await getAccessToken();
        if (token) {
          getMovieCategories()
            .then((mc) => mounted && setMovieCats(mc || []))
            .catch((e) => console.log('MOVIE CATEGORIES ERROR', e?.response?.status, e?.response?.data));

          getTvCategories()
            .then((tc) => mounted && setTvCats(tc || []))
            .catch((e) => console.log('TV CATEGORIES ERROR', e?.response?.status, e?.response?.data));
        }
      } finally {
        if (mounted) setLoading(false);
      }
    })();

    return () => { mounted = false; };
  }, []);
  const hero = tv?.[0] || movies?.[0];
  const heroKind = tv?.[0] ? 'tv' : 'movie';

  const MOVIE_RAILS_TO_SHOW = 10;
  const TV_RAILS_TO_SHOW = 10;

  return (
    <View style={styles.root}>
      <Header showHelp={false} />
      <Hero
        item={hero}
        onMoreInfo={() => {
          if (!hero) return;
          navigation.navigate('Details', { kind: heroKind, id: hero.id });
        }}
      />      
{loading ? (
        <View style={{ padding: spacing(5) }}>
          <ActivityIndicator color="#ccc" />
        </View>
      ) : (
        <ScrollView contentContainerStyle={{ paddingBottom: spacing(10) }}>
          {pageError ? <Text style={{ color: 'tomato', padding: spacing(3) }}>{pageError}</Text> : null}

          <Rail title="Trending Movies" data={movies} onItemPress={(item) =>
          navigation.navigate('Details', { kind: 'movie', id: item.id })
        }
      />

          <Rail title="Trending TV Shows" data={tv}         onItemPress={(item) =>
          navigation.navigate('Details', { kind: 'tv', id: item.id })
        }
      />


          {movieCats.slice(0, MOVIE_RAILS_TO_SHOW).map((cat, i) => (
            <Rail key={`mc-${cat.id ?? i}`} title={cat.title} data={cat.items} />
          ))}
          {tvCats.slice(0, TV_RAILS_TO_SHOW).map((cat, i) => (
            <Rail key={`tc-${cat.id ?? i}`} title={cat.title} data={cat.items} />
          ))}
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.black },
});