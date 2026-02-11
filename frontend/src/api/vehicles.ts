import { api } from './client';
import type { VehicleRequest, VehicleResponse } from '@/types';

export async function getVehicles(): Promise<VehicleResponse[]> {
  return api.get<VehicleResponse[]>('/vehicles');
}

export async function getVehicle(id: number): Promise<VehicleResponse> {
  return api.get<VehicleResponse>(`/vehicles/${id}`);
}

export async function createVehicle(data: VehicleRequest): Promise<VehicleResponse> {
  return api.post<VehicleResponse>('/vehicles', data);
}

export async function updateVehicle(id: number, data: VehicleRequest): Promise<VehicleResponse> {
  return api.put<VehicleResponse>(`/vehicles/${id}`, data);
}

export async function deleteVehicle(id: number): Promise<void> {
  return api.delete(`/vehicles/${id}`);
}
