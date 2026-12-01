import type { Room } from '@/lib/room';

export const CURRENT_TIME = new Date(2026, 10, 7, 9, 0);

const onNovember7 = (hour: number, minute = 0) => new Date(2026, 10, 7, hour, minute);

export const ROOMS: Room[] = [
  {
    id: 'athena-101',
    name: 'Athena 101',
    capacity: 8,
    equipment: ['Whiteboard', 'Projector'],
    blocked: false,
    bookings: [
      { id: 'b1', start: onNovember7(10), end: onNovember7(11) },
      { id: 'b2', start: onNovember7(13), end: onNovember7(14) },
      { id: 'b3', start: onNovember7(15), end: onNovember7(16) },
    ],
  },
  {
    id: 'curie-305',
    name: 'Curie 305',
    capacity: 20,
    equipment: ['Projector', 'Computers'],
    blocked: false,
    bookings: [
      { id: 'curie-1', start: onNovember7(11), end: onNovember7(12, 30) },
      { id: 'curie-2', start: onNovember7(14), end: onNovember7(15) },
    ],
  },
  {
    id: 'newton-204',
    name: 'Newton 204',
    capacity: 12,
    equipment: ['Whiteboard', 'TV'],
    blocked: false,
    bookings: [
      { id: 'newton-1', start: onNovember7(9, 30), end: onNovember7(10, 30) },
      { id: 'newton-2', start: onNovember7(12), end: onNovember7(13) },
      { id: 'newton-3', start: onNovember7(16), end: onNovember7(17) },
    ],
  },
  {
    id: 'tesla-410',
    name: 'Tesla 410',
    capacity: 30,
    equipment: ['Projector', 'Computers', 'Whiteboard'],
    blocked: false,
    bookings: [
      { id: 'tesla-1', start: onNovember7(10), end: onNovember7(12) },
      { id: 'tesla-2', start: onNovember7(13, 30), end: onNovember7(14, 30) },
      { id: 'tesla-3', start: onNovember7(15, 30), end: onNovember7(16, 30) },
    ],
  },
];
