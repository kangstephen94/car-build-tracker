import { api } from './client';
import type { FollowStatusResponse } from '@/types';

export async function followUser(userId: number): Promise<void> {
  await api.post(`/users/${userId}/follow`, {});
}

export async function unfollowUser(userId: number): Promise<void> {
  await api.delete(`/users/${userId}/follow`);
}

export async function getFollowStatus(userId: number): Promise<FollowStatusResponse> {
  return api.get<FollowStatusResponse>(`/users/${userId}/follow/status`);
}
