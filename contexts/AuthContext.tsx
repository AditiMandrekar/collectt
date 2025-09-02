
import React, { createContext, useContext, useEffect, useState } from 'react';

type UserProfile = {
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

type AuthContextType = {
  user: any;
  userProfile: UserProfile | null;
  loading: boolean;
  signUp: (email: string, password: string, role: string, name: string) => Promise<void>;
  signIn: (email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
  updateProfile: (profileData: Partial<UserProfile>) => Promise<void>;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Mock users database
const mockUsers = [
  {
    id: '1',
    email: 'collector@test.com',
    password: 'password123',
    role: 'garbage_collector' as const,
    name: 'John Collector',
    employee_id: 'GC001',
    assigned_colony: 'Green Valley',
    vehicle_number: 'GC-123',
    supervisor_name: 'Manager Smith',
    contact_number: '+1234567890',
    created_at: '2024-01-01T00:00:00Z',
    updated_at: '2024-01-01T00:00:00Z',
  },
  {
    id: '2',
    email: 'manager@test.com',
    password: 'password123',
    role: 'colony_manager' as const,
    name: 'Jane Manager',
    employee_id: 'CM001',
    assigned_colony: 'Hill View',
    contact_number: '+1234567891',
    created_at: '2024-01-01T00:00:00Z',
    updated_at: '2024-01-01T00:00:00Z',
  },
  {
    id: '3',
    email: 'authority@test.com',
    password: 'password123',
    role: 'government_authority' as const,
    name: 'Bob Authority',
    employee_id: 'GA001',
    contact_number: '+1234567892',
    created_at: '2024-01-01T00:00:00Z',
    updated_at: '2024-01-01T00:00:00Z',
  },
];

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<any>(null);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user is logged in from localStorage
    const savedUser = localStorage.getItem('mockUser');
    if (savedUser) {
      const userData = JSON.parse(savedUser);
      setUser({ uid: userData.id, email: userData.email });
      setUserProfile(userData);
    }
    setLoading(false);
  }, []);

  const signUp = async (email: string, password: string, role: string, name: string) => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Check if user already exists
    const existingUser = mockUsers.find(u => u.email === email);
    if (existingUser) {
      throw new Error('User already exists with this email');
    }

    // Create new user
    const newUser = {
      id: Date.now().toString(),
      email,
      password,
      role: role as 'garbage_collector' | 'colony_manager' | 'government_authority',
      name,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    // Add to mock database
    mockUsers.push(newUser);
    
    // Set as current user
    setUser({ uid: newUser.id, email: newUser.email });
    setUserProfile(newUser);
    localStorage.setItem('mockUser', JSON.stringify(newUser));
  };

  const signIn = async (email: string, password: string) => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const user = mockUsers.find(u => u.email === email && u.password === password);
    if (!user) {
      throw new Error('Invalid email or password');
    }

    setUser({ uid: user.id, email: user.email });
    setUserProfile(user);
    localStorage.setItem('mockUser', JSON.stringify(user));
  };

  const signOut = async () => {
    setUser(null);
    setUserProfile(null);
    localStorage.removeItem('mockUser');
  };

  const updateProfile = async (profileData: Partial<UserProfile>) => {
    if (!userProfile) return;
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const updatedProfile = {
      ...userProfile,
      ...profileData,
      updated_at: new Date().toISOString(),
    };
    
    // Update in mock database
    const userIndex = mockUsers.findIndex(u => u.id === userProfile.id);
    if (userIndex !== -1) {
      mockUsers[userIndex] = updatedProfile;
    }
    
    setUserProfile(updatedProfile);
    localStorage.setItem('mockUser', JSON.stringify(updatedProfile));
  };

  const value = {
    user,
    userProfile,
    loading,
    signUp,
    signIn,
    signOut,
    updateProfile,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
