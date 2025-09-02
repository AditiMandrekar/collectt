export interface Database {
  public: {
    Tables: {
      user_profiles: {
        Row: {
          id: string;
          email: string;
          role: 'garbage_collector' | 'colony_manager' | 'government_authority';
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
        };
        Insert: {
          id: string;
          email: string;
          role: 'garbage_collector' | 'colony_manager' | 'government_authority';
          name: string;
          address?: string;
          date_of_birth?: string;
          employee_id?: string;
          profile_picture?: string;
          contact_number?: string;
          assigned_colony?: string;
          vehicle_number?: string;
          supervisor_name?: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          email?: string;
          role?: 'garbage_collector' | 'colony_manager' | 'government_authority';
          name?: string;
          address?: string;
          date_of_birth?: string;
          employee_id?: string;
          profile_picture?: string;
          contact_number?: string;
          assigned_colony?: string;
          vehicle_number?: string;
          supervisor_name?: string;
          updated_at?: string;
        };
      };
      waste_forms: {
        Row: {
          id: string;
          collector_id: string;
          colony_name: string;
          colony_address: string;
          waste_types: string[];
          weight: number;
          waste_images: string[];
          created_at: string;
        };
        Insert: {
          id?: string;
          collector_id: string;
          colony_name: string;
          colony_address: string;
          waste_types: string[];
          weight: number;
          waste_images?: string[];
          created_at?: string;
        };
        Update: {
          colony_name?: string;
          colony_address?: string;
          waste_types?: string[];
          weight?: number;
          waste_images?: string[];
        };
      };
      colonies: {
        Row: {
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
        };
        Insert: {
          id?: string;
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
          created_at?: string;
        };
        Update: {
          colony_name?: string;
          address?: string;
          maintenance_society_name?: string;
          ward_number?: string;
          zone_number?: string;
          president_name?: string;
          president_contact?: string;
          president_email?: string;
          secretary_name?: string;
          secretary_contact?: string;
          secretary_email?: string;
          buildings_count?: number;
          occupied_units?: number;
          unoccupied_units?: number;
          offices_count?: number;
          shops_count?: number;
          eateries_count?: number;
        };
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      [_ in never]: never;
    };
    Enums: {
      [_ in never]: never;
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
}
export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      user_profiles: {
        Row: {
          id: string
          email: string
          role: 'garbage_collector' | 'colony_manager' | 'government_authority'
          name: string
          address: string | null
          date_of_birth: string | null
          employee_id: string | null
          profile_picture: string | null
          contact_number: string | null
          assigned_colony: string | null
          vehicle_number: string | null
          supervisor_name: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          email: string
          role: 'garbage_collector' | 'colony_manager' | 'government_authority'
          name: string
          address?: string | null
          date_of_birth?: string | null
          employee_id?: string | null
          profile_picture?: string | null
          contact_number?: string | null
          assigned_colony?: string | null
          vehicle_number?: string | null
          supervisor_name?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          email?: string
          role?: 'garbage_collector' | 'colony_manager' | 'government_authority'
          name?: string
          address?: string | null
          date_of_birth?: string | null
          employee_id?: string | null
          profile_picture?: string | null
          contact_number?: string | null
          assigned_colony?: string | null
          vehicle_number?: string | null
          supervisor_name?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      colonies: {
        Row: {
          id: string
          manager_id: string
          colony_name: string
          address: string
          maintenance_society_name: string
          ward_number: string
          zone_number: string
          president_name: string
          president_contact: string
          president_email: string
          secretary_name: string
          secretary_contact: string
          secretary_email: string
          buildings_count: number
          occupied_units: number
          unoccupied_units: number
          offices_count: number
          shops_count: number
          eateries_count: number
          created_at: string
        }
        Insert: {
          id?: string
          manager_id: string
          colony_name: string
          address: string
          maintenance_society_name: string
          ward_number: string
          zone_number: string
          president_name: string
          president_contact: string
          president_email: string
          secretary_name: string
          secretary_contact: string
          secretary_email: string
          buildings_count: number
          occupied_units: number
          unoccupied_units: number
          offices_count: number
          shops_count: number
          eateries_count: number
          created_at?: string
        }
        Update: {
          id?: string
          manager_id?: string
          colony_name?: string
          address?: string
          maintenance_society_name?: string
          ward_number?: string
          zone_number?: string
          president_name?: string
          president_contact?: string
          president_email?: string
          secretary_name?: string
          secretary_contact?: string
          secretary_email?: string
          buildings_count?: number
          occupied_units?: number
          unoccupied_units?: number
          offices_count?: number
          shops_count?: number
          eateries_count?: number
          created_at?: string
        }
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}
