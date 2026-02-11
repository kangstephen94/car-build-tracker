import { api } from './client';
import type { CostSummaryResponse, VehicleCostSummary, PartCategory } from '@/types';

export async function getCostSummary(): Promise<CostSummaryResponse> {
  return api.get<CostSummaryResponse>('/costs/summary');
}

export async function getCostsByVehicle(): Promise<Record<number, VehicleCostSummary>> {
  return api.get<Record<number, VehicleCostSummary>>('/costs/by-vehicle');
}

export async function getCostsByCategory(): Promise<Record<PartCategory, number>> {
  return api.get<Record<PartCategory, number>>('/costs/by-category');
}
