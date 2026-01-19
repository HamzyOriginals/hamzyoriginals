import { LucideIcon } from 'lucide-react';

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface ProductItem {
  id: number;
  name: string;
  category: 'New' | 'UK Used' | 'Accessory';
  price: number;
  specs: string;
  image: string;
}

export interface FeatureItem {
  id: string;
  title: string;
  description: string;
}

export interface NavLink {
  label: string;
  href: string;
}