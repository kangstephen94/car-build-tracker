import { api } from './client';
import type { BuildPostResponse, PaginatedResponse } from '@/types';

interface BuildFilters {
  make?: string;
  model?: string;
  year?: number;
}

function buildFilterParams(filters?: BuildFilters): string {
  if (!filters) return '';
  const params = new URLSearchParams();
  if (filters.make) params.set('make', filters.make);
  if (filters.model) params.set('model', filters.model);
  if (filters.year) params.set('year', String(filters.year));
  const str = params.toString();
  return str ? `&${str}` : '';
}

export async function getArchiveBuilds(page = 0, size = 12, filters?: BuildFilters): Promise<PaginatedResponse<BuildPostResponse>> {
  return api.get<PaginatedResponse<BuildPostResponse>>(`/archive?page=${page}&size=${size}${buildFilterParams(filters)}`);
}

export async function getFeedBuilds(page = 0, size = 12, filters?: BuildFilters): Promise<PaginatedResponse<BuildPostResponse>> {
  return api.get<PaginatedResponse<BuildPostResponse>>(`/feed?page=${page}&size=${size}${buildFilterParams(filters)}`);
}

export async function getBuildBySlug(slug: string): Promise<BuildPostResponse> {
  return api.get<BuildPostResponse>(`/archive/${slug}`);
}

export async function getFilterMakes(): Promise<string[]> {
  return api.get<string[]>('/archive/filters/makes');
}

export async function getFilterModels(make: string): Promise<string[]> {
  return api.get<string[]>(`/archive/filters/models?make=${encodeURIComponent(make)}`);
}

export async function getFilterYears(make: string, model: string): Promise<number[]> {
  return api.get<number[]>(`/archive/filters/years?make=${encodeURIComponent(make)}&model=${encodeURIComponent(model)}`);
}
