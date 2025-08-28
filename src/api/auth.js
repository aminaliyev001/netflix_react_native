import { api } from './client';
import { setTokens } from '../auth/tokenStore';

export async function signUp({ username, email, password }) {
  const { data } = await api.post('/auth/signup', { username, email, password });
  return data;
}

export async function login({ email, password }) {
  const { data } = await api.post('/auth/login', { email, password });
  const accessToken = data?.accessToken || data?.access_token;
  const refreshToken = data?.refreshToken || data?.refresh_token;
  await setTokens({ accessToken, refreshToken });
  return data;
}