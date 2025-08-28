import { api } from './client';

const IMAGE_BASE = 'https://image.tmdb.org/t/p/original';

const mapItem = (x = {}) => ({
  id: x.id ?? x._id ?? String(Math.random()),
  title: x.title ?? x.name ?? '',
  poster_path: x.poster_path ?? x.poster ?? x.image ?? null,
  posterUrl: x.poster_path ? `${IMAGE_BASE}${x.poster_path}` : null,
  _raw: x,
});

const mapArray = (arr) => (Array.isArray(arr) ? arr.map(mapItem) : []);

export const normalizeSection = (section) => {
  if (!section) return null;
  const title = section.title ?? section.name ?? 'Untitled';
  const items = section.items ?? section.results ?? [];
  const mapped = mapArray(items);
  if (!mapped.length) return null;
  return { id: section.id ?? title, title, items: mapped };
};

export async function getTrendingMovies() {
  const { data } = await api.get('/movie/trending');
  return mapArray(data);
}

export async function getTrendingTv() {
  const { data } = await api.get('/tv/trending');
  return mapArray(data);
}
// burdan asagdakilar islemirr 

export async function getMovieCategories() {
  const { data } = await api.get('/movie/category');
  return (Array.isArray(data) ? data : [])
    .map(normalizeSection)
    .filter(Boolean);
}
export async function getTvCategories() {
  const { data } = await api.get('/tv/category');
  return (Array.isArray(data) ? data : [])
    .map(normalizeSection)
    .filter(Boolean);
}

export async function getMovieDetails(id) {
  const { data } = await api.get(`/movie/${id}/details`);
  return data;
}
export async function getTvDetails(id) {
  const { data } = await api.get(`/tv/${id}/details`);
  return data;
}
export async function getMovieTrailers(id) {
  const { data } = await api.get(`/movie/${id}/trailers`);
  return data;
}
export async function getTvTrailers(id) {
  const { data } = await api.get(`/tv/${id}/trailers`);
  return data;
}
export async function getSimilarMovies(id) {
  const { data } = await api.get(`/movie/${id}/similar`);
  return mapArray(data);
}
export async function getSimilarTv(id) {
  const { data } = await api.get(`/tv/${id}/similar`);
  return mapArray(data);
}