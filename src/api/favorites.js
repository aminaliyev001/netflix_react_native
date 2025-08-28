import { api } from './client';

export async function addFavoriteMovie(movieId) {
  const { data } = await api.post('/favorites/movie/add', { movieId });
  return data;
}

export async function addFavoriteShow(showId) {
  const { data } = await api.post('/favorites/tv/add', { showId });
  return data;
}

export async function removeFavoriteMovie(movieId) {
    const { data } = await api.delete(`/favorites/movie/delete/${encodeURIComponent(movieId)}`);
    return data;
  }
  export async function removeFavoriteShow(showId) {
    const { data } = await api.delete(`/favorites/tv/delete/${encodeURIComponent(showId)}`);
    return data;
  }
  
  export async function getFavoriteMovies() {
    const { data } = await api.get('/favorites/movie');
    return Array.isArray(data) ? data : [];
  }
  export async function getFavoriteShows() {
    const { data } = await api.get('/favorites/tv');
    return Array.isArray(data) ? data : [];
  }