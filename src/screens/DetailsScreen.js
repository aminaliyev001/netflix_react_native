import React from 'react';
import {
  View, Text, Image, StyleSheet, ScrollView, ActivityIndicator, Pressable,
} from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import { colors, spacing, typography } from '../ui/theme';
import {
  getMovieDetails, getTvDetails,
  getMovieTrailers, getTvTrailers,
  getSimilarMovies, getSimilarTv,
} from '../api/movies';
import {
    addFavoriteMovie, addFavoriteShow,
    removeFavoriteMovie, removeFavoriteShow,
  } from '../api/favorites';

import { getFavoriteMovies, getFavoriteShows } from '../api/favorites';
import { Alert } from 'react-native';
import { getAccessToken } from '../auth/tokenStore';
import Rail from '../components/Rail';
import { Ionicons } from '@expo/vector-icons';
const IMAGE_BASE = 'https://image.tmdb.org/t/p/original';

export default function DetailsScreen() {
  const route = useRoute();
  const nav = useNavigation();
  const { kind, id } = route.params || {}; // kind: 'movie' | 'tv'

  const [details, setDetails] = React.useState(null);
  const [trailers, setTrailers] = React.useState([]);
  const [similar, setSimilar] = React.useState([]);
  const [loading, setLoading] = React.useState(true);
  const [err, setErr] = React.useState(null);

  const [isFav, setIsFav] = React.useState(false);
  const [favPending, setFavPending] = React.useState(false);

  React.useEffect(() => {
    let mounted = true;
    (async () => {
      setLoading(true);
      setErr(null);
      try {
        const detailFn = kind === 'tv' ? getTvDetails : getMovieDetails;
        const trailerFn = kind === 'tv' ? getTvTrailers : getMovieTrailers;
        const similarFn = kind === 'tv' ? getSimilarTv : getSimilarMovies;

        const [d, tr] = await Promise.all([detailFn(id), trailerFn(id)]);
        if (!mounted) return;
        setDetails(d || null);
        setTrailers(Array.isArray(tr) ? tr : []);

        similarFn(id)
          .then((sim) => mounted && setSimilar(Array.isArray(sim) ? sim : []))
          .catch((e) => console.log('SIMILAR ERROR', e?.response?.status, e?.response?.data));
      } catch (e) {
        console.log('DETAILS ERROR', e?.response?.status, e?.response?.data);
        setErr(e?.response?.data?.message || e.message);
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => { mounted = false; };
  }, [kind, id]);

  React.useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const list = kind === 'tv' ? await getFavoriteShows() : await getFavoriteMovies();
        if (!mounted) return;
        const found = (Array.isArray(list) ? list : []).some((x) => String(x.id ?? x._id) === String(id));
        setIsFav(found);
      } catch (e) {
        console.log('FAVORITES ERROR', e?.response?.status, e?.response?.data);
      }
    })();
    return () => { mounted = false; };
  }, [kind, id]);

  const title =
    details?.title || details?.name || details?.original_title || details?.original_name || 'Title';
    const onToggleFavorite = async () => {
        if (favPending) return;
        const itemId = String(id);
      
        try {
          setFavPending(true);
      
          if (!isFav) {
            setIsFav(true);
            if (kind === 'tv') {
              await addFavoriteShow(itemId);
            } else {
              await addFavoriteMovie(itemId);
            }
          } else {
            setIsFav(false);
            if (kind === 'tv') {
              await removeFavoriteShow(itemId);
            } else {
              await removeFavoriteMovie(itemId);
            }
          }
        } catch (e) {
          setIsFav((prev) => !prev);
          const msg = e?.response?.data?.message || 'Favorite action failed.';
          Alert.alert('Error', String(msg));
        } finally {
          setFavPending(false);
        }
      };
  const year = (details?.release_date || details?.first_air_date || '').slice(0, 4);
  const overview = details?.overview || '';
  const genres = Array.isArray(details?.genres) ? details.genres.map((g) => g.name).filter(Boolean) : [];

  const posterUri = details?.poster_path ? `${IMAGE_BASE}${details.poster_path}` : null;
  const backdropUri = details?.backdrop_path ? `${IMAGE_BASE}${details.backdrop_path}` : null;

  return (
    <View style={styles.root}>
      <View style={styles.topBar}>
        <Pressable onPress={() => nav.goBack()}>
          <Text style={styles.back}>{'‹  Back'}</Text>
        </Pressable>
        <View style={{ width: 44 }} />
      </View>

      {loading ? (
        <View style={{ padding: spacing(6) }}>
          <ActivityIndicator color="#ccc" />
        </View>
      ) : err ? (
        <View style={{ padding: spacing(6) }}>
          <Text style={{ color: 'tomato' }}>{String(err)}</Text>
        </View>
      ) : (
        <ScrollView contentContainerStyle={{ paddingBottom: spacing(10) }}>
          {backdropUri ? (
            <Image source={{ uri: backdropUri }} resizeMode="cover" style={styles.backdrop} />
          ) : posterUri ? (
            <Image source={{ uri: posterUri }} resizeMode="cover" style={styles.backdrop} />
          ) : null}

          <View style={styles.content}>
          <View style={styles.headerRow}>
              <Text style={styles.title}>{details.title || details.name}</Text>
              <Pressable onPress={onToggleFavorite} style={styles.heartBtn}>
                <Ionicons
                  name={isFav ? "heart" : "heart-outline"}
                  size={24}
                  color={isFav ? "red" : "white"}
                />
              </Pressable>
          </View>
            <View style={styles.genres}>
              {genres.map((g, i) => (
                <View key={`${g}-${i}`} style={styles.genrePill}>
                  <Text style={styles.genreText}>{g}</Text>
                </View>
              ))}
            </View>

            {overview ? <Text style={styles.overview}>{overview}</Text> : null}

            {!!trailers.length && (
              <Pressable
                style={styles.playBtn}
              >
                <Text style={styles.playText}>Play Trailer</Text>
              </Pressable>
            )}
          </View>

          {!!similar.length && (
            <Rail
              title={`Similar ${kind === 'tv' ? 'TV Shows' : 'Movies'}`}
              data={similar}
              onItemPress={(item) => nav.push('Details', { kind, id: item.id })}
            />
          )}
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
    root: { flex: 1, backgroundColor: colors.black },
    topBar: {
      paddingHorizontal: spacing(4),
      paddingTop: spacing(12),
      paddingBottom: spacing(2),
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    back: { color: '#ddd', fontWeight: '700', fontSize: 16 },
    brand: { color: colors.red, fontWeight: '900', fontSize: 20, letterSpacing: 2 },
  
    backdrop: {
      width: '92%',
      height: 220,
      borderRadius: 10,
      overflow: 'hidden',
      alignSelf: 'center',
      marginTop: spacing(2),
    },
    content: { paddingHorizontal: spacing(4), paddingTop: spacing(4) },
  
    titleRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
    heartBtn: { padding: spacing(2), padding:spacing(1) },
  
    title: { ...typography.h1, fontSize: 28, flexShrink: 1 },
    genres: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing(2), marginTop: spacing(3) },
    genrePill: { backgroundColor: '#222', borderRadius: 8, paddingHorizontal: spacing(3), paddingVertical: spacing(2) },
    genreText: { color: '#cfcfcf', fontSize: 12, fontWeight: '700' },
  
    overview: { ...typography.body, color: '#ddd', marginTop: spacing(4) },
  
    playBtn: {
      backgroundColor: colors.white,
      borderRadius: 8,
      marginTop: spacing(4),
      paddingVertical: spacing(3),
      alignItems: 'center',
    },
    playText: { color: colors.black, fontWeight: '800' },

  });