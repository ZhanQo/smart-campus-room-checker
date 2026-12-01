import type { Equipment, Room } from '@/lib/room';

export interface RoomCriteria {
  minCapacity: number;
  equipment: Equipment[];
}

export function parseAttendees(value: string): number | null {
  const count = Number(value);
  return Number.isInteger(count) && count >= 1 ? count : null;
}

export function filterRooms(rooms: Room[], criteria: RoomCriteria): Room[] {
  return rooms.filter(
    (room) =>
      room.capacity >= criteria.minCapacity &&
      criteria.equipment.every((item) => room.equipment.includes(item))
  );
}
