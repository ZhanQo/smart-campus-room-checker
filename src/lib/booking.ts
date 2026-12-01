
export interface Booking {
  id: string;
  start: Date;
  end: Date;
}

export type ReasonCode =
  | 'AVAILABLE'
  | 'INVALID_INPUT'
  | 'PAST_START'
  | 'INVALID_DURATION'
  | 'ROOM_BLOCKED'
  | 'OVERLAP';

export type BookingCheck =
  | { valid: true; message: string; reason: 'AVAILABLE' }
  | {
      valid: false;
      message: string;
      reason: Exclude<ReasonCode, 'AVAILABLE'>;
    };

const MAX_BOOKING_MINUTES = 120;
const MINUTE_MS = 60 * 1000;

export function canBook(
  start: Date,
  end: Date,
  now: Date,
  blocked: boolean,
  existing: Booking[]
): BookingCheck {

  // 1. Validate input dates
  if (
    Number.isNaN(start.getTime()) ||
    Number.isNaN(end.getTime()) ||
    Number.isNaN(now.getTime())
  ) {
    return {
      valid: false,
      reason: 'INVALID_INPUT',
      message: 'Please enter valid date and time values.',
    };
  }

  // 2. Check future start time
  if (start.getTime() <= now.getTime()) {
    return {
      valid: false,
      reason: 'PAST_START',
      message: 'The booking must start in the future.',
    };
  }

  // 3. Check booking duration
  const durationMinutes =
    (end.getTime() - start.getTime()) / MINUTE_MS;

  if (
    durationMinutes <= 0 ||
    durationMinutes > MAX_BOOKING_MINUTES
  ) {
    return {
      valid: false,
      reason: 'INVALID_DURATION',
      message: 'Bookings must be between 1 and 120 minutes (2 hours). Please choose a valid duration.',
    };
  }

  // 4. Check blocked room
  if (blocked) {
    return {
      valid: false,
      reason: 'ROOM_BLOCKED',
      message: 'This room is blocked and cannot be booked.',
    };
  }

  // 5. Check overlapping bookings
  const overlap = existing.find(
    (booking) =>
      start.getTime() < booking.end.getTime() &&
      booking.start.getTime() < end.getTime()
  );

  if (overlap) {
    return {
      valid: false,
      reason: 'OVERLAP',
      message: 'This time overlaps with an existing booking.',
    };
  }

  // 6. Room is available
  return {
    valid: true,
    reason: 'AVAILABLE',
    message: 'The room is available for this time.',
  };
}
