export enum UserRole {
  TRAVELER = 'TRAVELER',
  SHIPPER = 'SHIPPER'
}

export interface User {
  id: string;
  name: string;
  email: string;
  phoneNumber?: string;
  role: UserRole; // Current active view
  avatar: string;
}

export interface Trip {
  id: string;
  userId: string;
  origin: string;
  destination: string;
  date: string; // ISO date string
  availableWeight: number; // in kg
  pricePerKg: number;
  userAvatar?: string;
  userName?: string;
  userPhone?: string;
}

export interface Package {
  id: string;
  userId: string;
  origin: string;
  destination: string;
  weight: number; // in kg
  reward: number; // in currency
  description: string;
  deadline: string;
  image?: string;
  userAvatar?: string;
  userName?: string;
  userPhone?: string;
}

export interface Stats {
  totalSaved: number;
  tripsCompleted: number;
  packagesDelivered: number;
}