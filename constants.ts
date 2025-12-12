import { Trip, Package, UserRole } from './types';

export const MOCK_TRIPS: Trip[] = [
  {
    id: 't1',
    userId: 'u2',
    origin: 'Dakar',
    destination: 'France',
    date: '2025-12-15',
    availableWeight: 15,
    pricePerKg: 10059,
    userName: 'Didier Daniel',
    userAvatar: 'https://picsum.photos/seed/sarah/50/50',
    userPhone: '+221 78 429 55 14'
    
  },
  {
    id: 't2',
    userId: 'u3',
    origin: 'Diourbel',
    destination: 'Lyon ',
    date: '2025-12-20',
    availableWeight: 5,
    pricePerKg: 15520,
    userName: 'AW.',
    userAvatar: 'https://picsum.photos/seed/john/50/50',
    userPhone: '+221 78 529 35 04'
  },
  {
    id: 't3',
    userId: 'u4',
    origin: 'DAKAR',
    destination: 'Paris',
    date: '2026-01-11',
    availableWeight: 20,
    pricePerKg: 12654,
    userName: 'GUEYE',
    userAvatar: 'https://picsum.photos/seed/kenji/50/50',
    userPhone: '+221 78 568 67 09'
  }
];

export const MOCK_PACKAGES: Package[] = [
  {
    id: 'p1',
    userId: 'u5',
    origin: 'Paris',
    destination: 'MBOUR',
    weight: 2,
    reward: 30088,
    description: 'Documents et petits cadeaux',
    deadline: '2026-6-18',
    userName: 'AWA GUEYE',
    userAvatar: 'https://picsum.photos/seed/ahmed/50/50',
    image: 'https://picsum.photos/seed/pkg1/200/200',
    userPhone: '+221 78 975 34 23'
  },
  {
    id: 'p2',
    userId: 'u6',
    origin: 'Londres',
    destination: 'DAKAR',
    weight: 5,
    reward: 500876,
    description: 'Carton de vêtements',
    deadline: '2026-02-25',
    userName: 'LA LOGIQUE',
    userAvatar: 'https://picsum.photos/seed/emma/50/50',
    image: 'https://picsum.photos/seed/pkg2/200/200',
    userPhone: '+221 78 024 28 56'
  }
];

export const APP_NAME = "Coins-GP+";