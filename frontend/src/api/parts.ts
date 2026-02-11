import { api } from './client';
import type { PartRequest, PartResponse, PartStatusUpdateRequest } from '@/types';

export async function getParts(vehicleId: number): Promise<PartResponse[]> {
  return api.get<PartResponse[]>(`/vehicles/${vehicleId}/parts`);
}

export async function createPart(vehicleId: number, data: PartRequest): Promise<PartResponse> {
  return api.post<PartResponse>(`/vehicles/${vehicleId}/parts`, data);
}

export async function updatePart(
  vehicleId: number,
  partId: number,
  data: PartRequest
): Promise<PartResponse> {
  return api.put<PartResponse>(`/vehicles/${vehicleId}/parts/${partId}`, data);
}

export async function updatePartStatus(
  vehicleId: number,
  partId: number,
  data: PartStatusUpdateRequest
): Promise<PartResponse> {
  return api.patch<PartResponse>(`/vehicles/${vehicleId}/parts/${partId}/status`, data);
}

export async function deletePart(vehicleId: number, partId: number): Promise<void> {
  return api.delete(`/vehicles/${vehicleId}/parts/${partId}`);
}
