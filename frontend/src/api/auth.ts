import { api, setToken, clearToken } from './client';
import type { LoginRequest, RegisterRequest, AuthResponse } from '@/types';

export async function login(data: LoginRequest): Promise<AuthResponse> {
  const response = await api.post<AuthResponse>('/auth/login', data);
  setToken(response.token);
  return response;
}

export async function register(data: RegisterRequest): Promise<void> {
  await api.post('/auth/register', data);
}

export function logout(): void {
  clearToken();
}
