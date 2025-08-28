import axios from 'axios';
import { getAccessToken, getRefreshToken, setTokens, clearTokens } from '../auth/tokenStore';
export const api = axios.create({
  baseURL: 'https://ilkinibadov.com/api/v1',
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  },
  timeout: 10000,
});

api.interceptors.request.use(async (config) => {
  const token = await getAccessToken();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

let isRefreshing = false;
let pending = [];

function subscribe(cb) { pending.push(cb); }
function publish(newAccess) {
  pending.forEach((cb) => cb(newAccess));
  pending = [];
}

api.interceptors.response.use(
  (res) => res,
  async (error) => {
    const original = error.config;

    if (error?.response?.status === 401 && !original._retry) {
      original._retry = true;

      if (isRefreshing) {
        return new Promise((resolve) => {
          subscribe((newAccess) => {
            if (newAccess) original.headers.Authorization = `Bearer ${newAccess}`;
            resolve(api(original));
          });
        });
      }

      isRefreshing = true;
      try {
        const refreshToken = await getRefreshToken();
        if (!refreshToken) throw new Error('No refresh token');

        const { data } = await axios.post(
          'https://ilkinibadov.com/api/v1/auth/refresh',
          { refreshToken },
          { headers: { Accept: 'application/json', 'Content-Type': 'application/json' }, timeout: 10000 }
        );

        const newAccess = data?.accessToken || data?.access_token;
        const newRefresh = data?.refreshToken || data?.refresh_token;

        await setTokens({ accessToken: newAccess, refreshToken: newRefresh || refreshToken });
        publish(newAccess);
        original.headers.Authorization = `Bearer ${newAccess}`;
        return api(original);
      } catch (e) {
        await clearTokens();
        publish(null);
        return Promise.reject(e);
      } finally {
        isRefreshing = false;
      }
    }

    return Promise.reject(error);
  }
);
