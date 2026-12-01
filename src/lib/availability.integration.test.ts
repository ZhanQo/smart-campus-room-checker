import { describe, expect, it } from 'vitest';
import { canBook } from '@/lib/booking';
import { ROOMS, CURRENT_TIME } from '@/data/rooms';
import { filterRooms } from '@/lib/roomFilter';

const day = (hour: number, minute = 0) => new Date(2026, 10, 7, hour, minute);

function bookingCheckFor(roomId: string, start: Date, end: Date) {
  const room = ROOMS.find((candidate) => candidate.id === roomId);
  if (!room) throw new Error(`Unknown room ${roomId}`);
  return canBook(start, end, CURRENT_TIME, room.blocked, room.bookings);
}

describe('integration: filtering then availability', () => {
  it('finds only rooms matching capacity and all equipment, then checks their own bookings', () => {
    const matches = filterRooms(ROOMS, { minCapacity: 20, equipment: ['Projector', 'Computers'] });
    expect(matches.map((room) => room.id)).toEqual(['curie-305', 'tesla-410']);

    expect(bookingCheckFor('curie-305', day(11), day(12)).valid).toBe(false);
    expect(bookingCheckFor('tesla-410', day(11), day(12)).valid).toBe(false);
    expect(bookingCheckFor('curie-305', day(12, 30), day(13)).valid).toBe(true);
  });

  it('never reports a blocked matching room as available', () => {
    const blockedRooms = ROOMS.map((room) =>
      room.id === 'tesla-410' ? { ...room, blocked: true } : room
    );
    const matches = filterRooms(blockedRooms, { minCapacity: 20, equipment: ['Projector'] });
    const tesla = matches.find((room) => room.id === 'tesla-410');

    expect(tesla).toBeDefined();
    expect(canBook(day(16, 30), day(17, 30), CURRENT_TIME, tesla!.blocked, tesla!.bookings).valid).toBe(false);
  });

  it('uses each room\'s own bookings, so a slot free in one room can be taken in another', () => {
    expect(bookingCheckFor('athena-101', day(11), day(12)).valid).toBe(true);
    expect(bookingCheckFor('athena-101', day(10), day(11)).valid).toBe(false);
    expect(bookingCheckFor('curie-305', day(10), day(11)).valid).toBe(true);
  });
});
