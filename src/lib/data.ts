import type { Mother, Alert } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export const mothers: Mother[] = [
  {
    id: '1',
    name: 'Amina Yusuf',
    dueDate: new Date('2024-09-15'),
    riskLevel: 'High',
    lastContact: new Date('2024-07-20'),
    avatarUrl: PlaceHolderImages.find(img => img.id === 'avatar1')?.imageUrl || '',
    avatarFallback: 'AY',
  },
  {
    id: '2',
    name: 'Beatrice Wanjiru',
    dueDate: new Date('2024-08-22'),
    riskLevel: 'Medium',
    lastContact: new Date('2024-07-22'),
    avatarUrl: PlaceHolderImages.find(img => img.id === 'avatar2')?.imageUrl || '',
    avatarFallback: 'BW',
  },
  {
    id: '3',
    name: 'Christine Achieng',
    dueDate: new Date('2024-10-01'),
    riskLevel: 'Low',
    lastContact: new Date('2024-07-18'),
    avatarUrl: PlaceHolderImages.find(img => img.id === 'avatar3')?.imageUrl || '',
    avatarFallback: 'CA',
  },
  {
    id: '4',
    name: 'Doris Mumbi',
    dueDate: new Date('2024-11-05'),
    riskLevel: 'Low',
    lastContact: new Date('2024-07-21'),
    avatarUrl: PlaceHolderImages.find(img => img.id === 'avatar4')?.imageUrl || '',
    avatarFallback: 'DM',
  },
  {
    id: '5',
    name: 'Esther Nekesa',
    dueDate: new Date('2024-08-10'),
    riskLevel: 'High',
    lastContact: new Date('2024-07-19'),
    avatarUrl: PlaceHolderImages.find(img => img.id === 'avatar5')?.imageUrl || '',
    avatarFallback: 'EN',
  },
];

export const alerts: Alert[] = [
  {
    id: 'alert1',
    motherName: 'Amina Yusuf',
    description: 'Missed scheduled clinic visit.',
    date: new Date('2024-07-20'),
    riskLevel: 'High',
  },
  {
    id: 'alert2',
    motherName: 'Esther Nekesa',
    description: 'Reported high blood pressure.',
    date: new Date('2024-07-19'),
    riskLevel: 'High',
  },
  {
    id: 'alert3',
    motherName: 'Beatrice Wanjiru',
    description: 'Follow-up for nutrition advice needed.',
    date: new Date('2024-07-22'),
    riskLevel: 'Medium',
  },
];
