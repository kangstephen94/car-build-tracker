// Auth types
export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  email: string;
  username: string;
  password: string;
}

export interface AuthResponse {
  token: string;
  email: string;
  userId: number;
  username: string;
}

// Vehicle types
export interface VehicleRequest {
  make: string;
  model: string;
  year: number;
  trim?: string;
  nickname?: string;
}

export interface VehicleResponse {
  id: number;
  make: string;
  model: string;
  year: number;
  trim?: string;
  nickname?: string;
  createdAt: string;
  updatedAt: string;
  parts?: PartResponse[];
}

// Part types
export type PartCategory =
  | 'INTAKE'
  | 'EXHAUST'
  | 'WHEELS'
  | 'TIRES'
  | 'SUSPENSION'
  | 'BRAKES'
  | 'FRONT_LIP'
  | 'REAR_DIFFUSER'
  | 'SPOILER'
  | 'DOWNPIPE'
  | 'INTERCOOLER'
  | 'TURBO'
  | 'ECU_TUNE'
  | 'INTERIOR'
  | 'EXTERIOR'
  | 'LIGHTING'
  | 'AUDIO'
  | 'OTHER';

export type InstallationStatus = 'OWNED' | 'INSTALLED' | 'REMOVED';

export interface PartRequest {
  name: string;
  brand?: string;
  partNumber?: string;
  category: PartCategory;
  cost?: number;
  purchaseDate?: string;
  status?: InstallationStatus;
  installationDate?: string;
  notes?: string;
}

export interface PartResponse {
  id: number;
  vehicleId: number;
  name: string;
  brand?: string;
  partNumber?: string;
  category: PartCategory;
  cost?: number;
  purchaseDate?: string;
  status: InstallationStatus;
  installationDate?: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface PartStatusUpdateRequest {
  status: InstallationStatus;
  installationDate?: string;
}

// Cost types
export interface CostSummaryResponse {
  totalCost: number;
  totalParts: number;
  costsByVehicle?: Record<number, VehicleCostSummary>;
  costsByCategory?: Record<PartCategory, number>;
}

export interface VehicleCostSummary {
  vehicleId: number;
  vehicleName: string;
  totalCost: number;
  partCount: number;
}

// Build types
export interface BuildPostRequest {
  vehicleId: number;
  title: string;
  description?: string;
}

export interface BuildImageResponse {
  id: number;
  url: string;
  displayOrder: number;
  createdAt: string;
}

export interface BuildVehicleInfo {
  id: number;
  make: string;
  model: string;
  year: number;
  trim?: string;
  nickname?: string;
}

export interface UserSummaryResponse {
  id: number;
  username: string;
}

export interface FollowStatusResponse {
  following: boolean;
  followerCount: number;
  followingCount: number;
}

export interface BuildPostResponse {
  id: number;
  userId: number;
  slug: string;
  title: string;
  description?: string;
  createdAt: string;
  updatedAt: string;
  vehicle: BuildVehicleInfo;
  username: string;
  images?: BuildImageResponse[];
}

export interface PaginatedResponse<T> {
  content: T[];
  totalPages: number;
  totalElements: number;
  number: number;
  size: number;
}
