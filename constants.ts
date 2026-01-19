import { Wrench, ShoppingBag, Cable, Clock, ShieldCheck, Award } from 'lucide-react';
import { ServiceItem, ProductItem, FeatureItem, NavLink } from './types';

export const WHATSAPP_NUMBER = '2349150773338';

export const NAV_LINKS: NavLink[] = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/#services' },
  { label: 'Why Us', href: '/#features' },
  { label: 'Inventory', href: '/inventory' },
  { label: 'Contact', href: '/#contact' },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'repair',
    title: 'Hardware Repair',
    description: 'Expert repair of laptops and desktops including screen replacements, motherboard issues, and battery upgrades.',
    icon: Wrench,
  },
  {
    id: 'sales',
    title: 'Laptop Sales',
    description: 'High-quality UK-used and brand-new laptops from top brands like HP, Dell, MacBook, and Lenovo.',
    icon: ShoppingBag,
  },
  {
    id: 'accessories',
    title: 'Computer Accessories',
    description: 'Genuine chargers, hard drives (SSD/HDD), RAM upgrades, and essential peripherals.',
    icon: Cable,
  },
];

export const FEATURES: FeatureItem[] = [
  {
    id: 'turnaround',
    title: 'Fast Turnaround',
    description: 'Most repairs are completed within 24-48 hours so you can get back to work.',
  },
  {
    id: 'technicians',
    title: 'Trusted Technicians',
    description: 'Our engineers are certified experts with years of experience in hardware logic.',
  },
  {
    id: 'quality',
    title: 'Quality Parts',
    description: 'We use only original or high-grade OEM parts for all repairs and upgrades.',
  },
];

// Featured products for the homepage (limit 4)
export const PRODUCTS: ProductItem[] = [
  {
    id: 1,
    name: 'MacBook Pro M1 (2020)',
    category: 'UK Used',
    price: 650000,
    specs: '8GB RAM, 256GB SSD, Retina Display',
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
  },
  {
    id: 2,
    name: 'HP EliteBook 840 G6',
    category: 'UK Used',
    price: 280000,
    specs: 'Core i7, 16GB RAM, 512GB SSD, Touch',
    image: 'https://images.unsplash.com/photo-1544731612-de7f96afe55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
  },
  {
    id: 3,
    name: 'Dell XPS 13 9310',
    category: 'New',
    price: 1200000,
    specs: 'Core i7 11th Gen, 16GB RAM, 1TB SSD',
    image: 'https://images.unsplash.com/photo-1593642632823-8f78536788c6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
  },
  {
    id: 4,
    name: 'Samsung T7 SSD 1TB',
    category: 'Accessory',
    price: 110000,
    specs: 'External Portable SSD, USB 3.2',
    image: 'https://images.unsplash.com/photo-1628151016008-6617f1a3962d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
  },
];

// Full Inventory List
export const ALL_PRODUCTS: ProductItem[] = [
  ...PRODUCTS,
  {
    id: 5,
    name: 'Lenovo ThinkPad X1 Carbon',
    category: 'UK Used',
    price: 450000,
    specs: 'Gen 7, Core i5, 16GB RAM, 256GB SSD',
    image: 'https://images.unsplash.com/photo-1527443154391-507e9dc6c5cc?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
  },
  {
    id: 6,
    name: 'Logitech MX Master 3S',
    category: 'Accessory',
    price: 85000,
    specs: 'Wireless Performance Mouse, Ergonomic',
    image: 'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
  },
  {
    id: 7,
    name: 'HP 65W Blue Tip Charger',
    category: 'Accessory',
    price: 15000,
    specs: 'Original OEM Adapter for HP Laptops',
    image: 'https://images.unsplash.com/photo-1605517316314-8787884d9433?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
  },
  {
    id: 8,
    name: 'MacBook Air M2',
    category: 'New',
    price: 1450000,
    specs: '13.6" Midnight, 8GB, 256GB',
    image: 'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
  },
  {
    id: 9,
    name: 'Asus ROG Zephyrus G14',
    category: 'UK Used',
    price: 950000,
    specs: 'Gaming, Ryzen 9, RTX 3060, 16GB RAM',
    image: 'https://images.unsplash.com/photo-1595327656903-2f54e37ce09b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
  },
  {
    id: 10,
    name: 'Kingston Fury 16GB RAM',
    category: 'Accessory',
    price: 45000,
    specs: 'DDR4 3200MHz Sodimm for Laptop',
    image: 'https://images.unsplash.com/photo-1562976540-1502c2145186?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
  },
  {
    id: 11,
    name: 'USB-C Multiport Adapter',
    category: 'Accessory',
    price: 25000,
    specs: 'HDMI, USB 3.0, PD Charging Hub',
    image: 'https://images.unsplash.com/photo-1615526675159-e248c3021d3f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
  },
  {
    id: 12,
    name: 'Dell Latitude 7490',
    category: 'UK Used',
    price: 220000,
    specs: 'Core i5 8th Gen, 8GB RAM, 256GB SSD',
    image: 'https://images.unsplash.com/photo-1588872657578-1a5065c24992?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
  },
];