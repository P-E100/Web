
import { Plan, Region } from './types';

export const BRAND = {
  name: "YNet Surf",
  primary: "#1E40AF",
  secondary: "#F97316",
  accent: "#3B82F6",
  lightAccent: "#FB923C",
};

export const REGION_CONFIG: Record<Region, { 
  currency: string, 
  whatsapp: string, 
  paybill: string, 
  account: string,
  flag: string,
  name: string,
  priceMultiplier: number
}> = {
  kenya: {
    name: "Kenya",
    currency: "KES",
    whatsapp: "+254 746 124 199",
    paybill: "522533",
    account: "7836730",
    flag: "🇰🇪",
    priceMultiplier: 1
  },
  rwanda: {
    name: "Rwanda",
    currency: "RWF",
    whatsapp: "+250 780 000 000",
    paybill: "888555",
    account: "YN-RWA-101",
    flag: "🇷🇼",
    priceMultiplier: 10
  }
};

export const PLANS: Plan[] = [
  {
    id: 0,
    name: "Starter",
    speed: "7 Mbps",
    price: 1000,
    description: "Budget-friendly internet for light users.",
    features: ["Unlimited Data", "Up to 2 Devices", "Standard Support", "Social Media & Chat"],
    isActive: true,
  },
  {
    id: 1,
    name: "Bronze",
    speed: "10 Mbps",
    price: 1500,
    description: "Ideal for basic home browsing and social media.",
    features: ["Unlimited Data", "Up to 3 Devices", "24/7 Support", "Free Router Setup", "SD/HD Streaming"],
    isActive: true,
  },
  {
    id: 2,
    name: "Silver",
    speed: "20 Mbps",
    price: 2000,
    description: "Great for HD streaming and working from home.",
    features: ["Unlimited Data", "Up to 6 Devices", "Standard Support", "Gaming Optimized", "HD Video Streaming"],
    isActive: true,
  },
  {
    id: 3,
    name: "Gold",
    speed: "50 Mbps",
    price: 4500,
    description: "Premium speed for 4K streaming and heavy downloads.",
    features: ["Unlimited Data", "Multi-Device Sync", "Priority Support", "Free Mesh Extension", "4K Video Streaming"],
    isActive: true,
  },
];
