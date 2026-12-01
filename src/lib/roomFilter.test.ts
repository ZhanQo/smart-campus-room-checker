import { describe, expect, it } from 'vitest';
import type { Room } from '@/lib/room';
import { filterRooms, parseAttendees } from '@/lib/roomFilter';

const rooms: Room[] = [
  { id: 'small', name: 'Small', capacity: 8, equipment: ['Whiteboard', 'Projector'], blocked: false, bookings: [] },
  { id: 'medium', name: 'Medium', capacity: 12, equipment: ['Whiteboard', 'TV'], blocked: false, bookings: [] },
  { id: 'large', name: 'Large', capacity: 30, equipment: ['Projector', 'Computers', 'Whiteboard'], blocked: false, bookings: [] },
];

const ids = (matches: Room[]) => matches.map((room) => room.id);

describe('filterRooms: F1 capacity', () => {
  it('includes a room whose capacity exactly equals the attendee count', () => {
    expect(ids(filterRooms(rooms, { minCapacity: 12, equipment: [] }))).toContain('medium');
  });

  it('excludes a room whose capacity is below the attendee count', () => {
    expect(ids(filterRooms(rooms, { minCapacity: 13, equipment: [] }))).not.toContain('medium');
  });

  it('returns no rooms when the attendee count exceeds every capacity', () => {
    expect(filterRooms(rooms, { minCapacity: 31, equipment: [] })).toEqual([]);
  });
});

describe('filterRooms: F2 equipment must match ALL selected items', () => {
  it('excludes a room that has only one of two selected items', () => {
    expect(ids(filterRooms(rooms, { minCapacity: 1, equipment: ['Projector', 'Computers'] }))).toEqual(['large']);
  });

  it('includes a room that has every selected item', () => {
    expect(ids(filterRooms(rooms, { minCapacity: 1, equipment: ['Whiteboard', 'Projector'] }))).toEqual(['small', 'large']);
  });

  it('returns all capacity-matching rooms when no equipment is selected', () => {
    expect(ids(filterRooms(rooms, { minCapacity: 1, equipment: [] }))).toEqual(['small', 'medium', 'large']);
  });
});

describe('filterRooms: does not change its input', () => {
  it('leaves the room list unchanged', () => {
    const snapshot = JSON.stringify(rooms);
    filterRooms(rooms, { minCapacity: 12, equipment: ['TV'] });
    expect(JSON.stringify(rooms)).toBe(snapshot);
  });
});

describe('parseAttendees: zero or invalid attendee counts', () => {
  it('accepts whole numbers of 1 or more', () => {
    expect(parseAttendees('1')).toBe(1);
    expect(parseAttendees('8')).toBe(8);
  });

  it.each(['0', '-3', '', 'abc', '2.5'])('rejects "%s"', (value) => {
    expect(parseAttendees(value)).toBeNull();
  });
});
