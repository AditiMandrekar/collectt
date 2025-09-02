export type UserRole = 'garbage_collector' | 'colony_manager' | 'government_authority';

export interface UserProfile {
  id: string;
  email: string;
  role: UserRole;
  name: string;
  address?: string;
  date_of_birth?: string;
  employee_id?: string;
  profile_picture?: string;
  contact_number?: string;
  assigned_colony?: string;
  vehicle_number?: string;
  supervisor_name?: string;
  created_at: string;
  updated_at: string;
}

export interface Colony {
  id: string;
  manager_id: string;
  colony_name: string;
  address: string;
  maintenance_society_name: string;
  ward_number: string;
  zone_number: string;
  president_name: string;
  president_contact: string;
  president_email: string;
  secretary_name: string;
  secretary_contact: string;
  secretary_email: string;
  buildings_count: number;
  occupied_units: number;
  unoccupied_units: number;
  offices_count: number;
  shops_count: number;
  eateries_count: number;
  created_at: string;
}

export interface WasteForm {
  id: string;
  collector_id: string;
  colony_id: string;
  waste_type: string;
  quantity: number;
  collection_date: string;
  photo_url?: string;
  location_coordinates?: string;
  notes?: string;
  created_at: string;
}