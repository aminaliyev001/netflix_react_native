import { api } from './client';

function findFirstArray(node, depth = 0) {
  if (!node || depth > 6) return null;
  if (Array.isArray(node)) return node;

  if (typeof node === 'object') {
    const preferred = ['results', 'items', 'data', 'movies', 'tv', 'shows', 'list', 'payload'];
    for (const key of preferred) {
      if (Array.isArray(node?.[key])) return node[key];
    }
    for (const k of Object.keys(node)) {
      const got = findFirstArray(node[k], depth + 1);
      if (Array.isArray(got)) return got;
    }
  }
  return null;
}

function pluckArray(payload) {
  if (Array.isArray(payload)) return payload;
  const arr = findFirstArray(payload);
  return Array.isArray(arr) ? arr : [];
}

function firstId(x) {
  return (
    x?.id ??
    x?._id ??
    x?.historyId ??
    x?.searchId ??
    x?.itemId ??
    x?.key ??
    String(Math.random())
  );
}
function firstLabel(x) {
  if (x == null) return '';
  if (typeof x === 'string' || typeof x === 'number') return String(x);
  return (
    x.query ??
    x.term ??
    x.keyword ??
    x.text ??
    x.value ??
    x.title ??
    x.name ??
    x.q ??
    ''
  );
}

export async function searchMovies(query) {
  const res = await api.get(`/search/movie/${encodeURIComponent(query)}`);
  return pluckArray(res.data);
}

export async function searchTv(query) {
  const res = await api.get(`/search/tv/${encodeURIComponent(query)}`);
  return pluckArray(res.data);
}

export async function searchPersons(query) {
  const res = await api.get(`/search/person/${encodeURIComponent(query)}`);
  return pluckArray(res.data);
}

export async function getSearchHistory() {
  const res = await api.get('/search/history');
  const raw = pluckArray(res.data);
  return raw
    .map((x) => ({ id: firstId(x), label: firstLabel(x), raw: x }))
    .filter((h) => h.label); 
}

export async function deleteHistoryItem(id) {
  const { data } = await api.delete(`/search/history/${encodeURIComponent(id)}`);
  return data;
}