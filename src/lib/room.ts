import type { Booking } from '@/lib/booking';

export const EQUIPMENT_OPTIONS = ['Whiteboard', 'Projector', 'Computers', 'TV'] as const;

export type Equipment = (typeof EQUIPMENT_OPTIONS)[number];

export interface Room {
  id: string;
  name: string;
  capacity: number;
  equipment: Equipment[];
  blocked: boolean;
  bookings: Booking[];
}
