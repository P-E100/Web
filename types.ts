
export type UserRole = 'super_admin' | 'admin' | 'support' | 'client';

export type Region = 'kenya' | 'rwanda';

export enum UserStatus {
  ACTIVE = 'active',
  EXPIRED = 'expired',
  SUSPENDED = 'suspended',
  PENDING = 'pending',
}

export interface Plan {
  id: number;
  name: string;
  speed: string;
  price: number;
  description: string;
  features: string[];
  isActive: boolean;
}

export interface User {
  id: number;
  name: string;
  username: string;
  email: string;
  phoneNumber: string;
  role: UserRole;
  status: UserStatus;
  region: Region;
  planId?: number;
  ipAddress?: string;
  registrationDate: string;
  nextRenewalDate: string;
  referralCode?: string;
}

export interface Payment {
  id: number;
  clientId: number;
  amount: number;
  mpesaCode: string;
  phoneNumber: string;
  date: string;
  planId: number;
  status: 'completed' | 'pending' | 'failed';
}

export interface Ticket {
  id: number;
  clientId: number;
  subject: string;
  message: string;
  status: 'open' | 'in_progress' | 'closed';
  priority: 'low' | 'medium' | 'high';
  createdAt: string;
  replies?: { author: string; message: string; date: string }[];
}

export interface Referral {
  id: number;
  referrerId: number;
  referredName: string;
  status: 'pending' | 'completed';
  reward: string;
  date: string;
}

export interface SystemLog {
  id: number;
  type: 'sms' | 'email';
  recipient: string;
  subject: string;
  timestamp: string;
  status: 'sent' | 'failed';
}
