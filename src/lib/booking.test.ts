import { describe, expect, it } from 'vitest';
import { canBook, type Booking } from '@/lib/booking';

const day = (hour: number, minute = 0) => new Date(2026, 10, 7, hour, minute);
const now = day(9, 0);

const existing: Booking[] = [
  { id: 'b1', start: day(10), end: day(11) },
  { id: 'b2', start: day(13), end: day(14) },
];

describe('canBook: AC1 future start', () => {
  it('rejects a start time before the current time', () => {
    const result = canBook(day(8, 59), day(10), now, false, []);
    expect(result.valid).toBe(false);
  });

  it('rejects a start time exactly equal to the current time', () => {
    const result = canBook(day(9), day(10), now, false, []);
    expect(result.valid).toBe(false);
  });

  it('accepts a start time one minute after the current time', () => {
    expect(canBook(day(9, 1), day(10), now, false, []).valid).toBe(true);
  });
});

describe('canBook: AC2 maximum duration', () => {
  it('accepts a booking of exactly 120 minutes', () => {
    expect(canBook(day(15), day(17), now, false, []).valid).toBe(true);
  });

  it('rejects a booking of 121 minutes with a clear message', () => {
  const result = canBook(day(15), day(17, 1), now, false, []);

  expect(result.valid).toBe(false);

  if (!result.valid) {
    expect(result.reason).toBe('INVALID_DURATION');
    expect(result.message).toBe(
      'Bookings must be between 1 and 120 minutes (2 hours). Please choose a valid duration.'
    );
  }
});

describe('canBook: AC3 blocked room', () => {
  it('rejects any booking in a blocked room, even a free slot', () => {
    expect(canBook(day(15), day(16), now, true, []).valid).toBe(false);
  });
});

describe('canBook: AC4 overlaps', () => {
  it('rejects a booking that overlaps an existing booking', () => {
    expect(canBook(day(10), day(11), now, false, existing).valid).toBe(false);
  });

  it('allows a booking that starts exactly when an existing one ends', () => {
    expect(canBook(day(11), day(12), now, false, existing).valid).toBe(true);
  });

  it('allows a booking that ends exactly when an existing one starts', () => {
    expect(canBook(day(9, 30), day(10), now, false, existing).valid).toBe(true);
  });

  it('rejects a booking that overlaps an existing one by only one minute', () => {
    expect(canBook(day(10, 59), day(12), now, false, existing).valid).toBe(false);
  });
});

describe('canBook: AC5 existing data is not modified', () => {
  it('leaves the existing bookings unchanged after accepted and rejected checks', () => {
    const snapshot = JSON.stringify(existing);

    canBook(day(11), day(12), now, false, existing);
    canBook(day(10), day(11), now, false, existing);

    expect(JSON.stringify(existing)).toBe(snapshot);
    expect(existing).toHaveLength(2);
  });
});

describe('canBook: boundary and invalid input', () => {
  it('rejects an invalid start date', () => {
    expect(canBook(new Date('not a date'), day(10), now, false, []).valid).toBe(false);
  });

  it('rejects an invalid end date', () => {
    expect(canBook(day(10), new Date('not a date'), now, false, []).valid).toBe(false);
  });

  it('rejects a start time later than the end time', () => {
    expect(canBook(day(12), day(11), now, false, []).valid).toBe(false);
  });

  it('rejects a start time equal to the end time', () => {
    expect(canBook(day(12), day(12), now, false, []).valid).toBe(false);
  });
});
