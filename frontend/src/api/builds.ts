import { api } from './client';
import type { BuildPostRequest, BuildPostResponse, BuildImageResponse } from '@/types';

export async function getUserBuilds(): Promise<BuildPostResponse[]> {
  return api.get<BuildPostResponse[]>('/builds');
}

export async function createBuild(data: BuildPostRequest): Promise<BuildPostResponse> {
  return api.post<BuildPostResponse>('/builds', data);
}

export async function updateBuild(id: number, data: BuildPostRequest): Promise<BuildPostResponse> {
  return api.put<BuildPostResponse>(`/builds/${id}`, data);
}

export async function deleteBuild(id: number): Promise<void> {
  return api.delete(`/builds/${id}`);
}

export async function uploadBuildImage(buildId: number, file: File): Promise<BuildImageResponse> {
  const token = localStorage.getItem('token');
  const formData = new FormData();
  formData.append('file', file);

  const response = await fetch(`/api/builds/${buildId}/images`, {
    method: 'POST',
    headers: {
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: formData,
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: 'Upload failed' }));
    throw new Error(error.message || `HTTP ${response.status}`);
  }

  return response.json();
}

export async function deleteBuildImage(buildId: number, imageId: number): Promise<void> {
  return api.delete(`/builds/${buildId}/images/${imageId}`);
}
