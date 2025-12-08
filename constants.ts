import { Trip, Package, UserRole } from './types';

export const MOCK_TRIPS: Trip[] = [
  {
    id: 't1',
    userId: 'u2',
    origin: 'Paris',
    destination: 'Casablanca',
    date: '2024-06-15',
    availableWeight: 15,
    pricePerKg: 10,
    userName: 'Sarah M.',
    userAvatar: 'https://picsum.photos/seed/sarah/50/50'
  },
  {
    id: 't2',
    userId: 'u3',
    origin: 'New York',
    destination: 'Londres',
    date: '2024-06-20',
    availableWeight: 5,
    pricePerKg: 15,
    userName: 'John D.',
    userAvatar: 'https://picsum.photos/seed/john/50/50'
  },
  {
    id: 't3',
    userId: 'u4',
    origin: 'Tokyo',
    destination: 'Paris',
    date: '2024-07-01',
    availableWeight: 20,
    pricePerKg: 12,
    userName: 'Kenji T.',
    userAvatar: 'https://picsum.photos/seed/kenji/50/50'
  }
];

export const MOCK_PACKAGES: Package[] = [
  {
    id: 'p1',
    userId: 'u5',
    origin: 'Paris',
    destination: 'Casablanca',
    weight: 2,
    reward: 30,
    description: 'Documents et petits cadeaux',
    deadline: '2024-06-18',
    userName: 'Ahmed K.',
    userAvatar: 'https://picsum.photos/seed/ahmed/50/50',
    image: 'https://picsum.photos/seed/pkg1/200/200'
  },
  {
    id: 'p2',
    userId: 'u6',
    origin: 'Londres',
    destination: 'Berlin',
    weight: 5,
    reward: 50,
    description: 'Carton de vêtements',
    deadline: '2024-06-25',
    userName: 'Emma W.',
    userAvatar: 'https://picsum.photos/seed/emma/50/50',
    image: 'https://picsum.photos/seed/pkg2/200/200'
  }
];

export const APP_NAME = "ColisVoyage";