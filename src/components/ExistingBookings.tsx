import type { Booking } from '@/lib/booking';
import { formatDateTime, formatTime } from '@/lib/format';

interface ExistingBookingsProps {
  bookings: Booking[];
}

export default function ExistingBookings({ bookings }: ExistingBookingsProps) {
  const sorted = [...bookings].sort((a, b) => a.start.getTime() - b.start.getTime());

  return (
    <section className="card">
      <div className="card-header">
        <h2>Existing bookings</h2>
        <p>Scheduled sessions for this room on November 7, 2026.</p>
      </div>

      {sorted.length === 0 ? (
        <p className="empty-state">There are no bookings for this room.</p>
      ) : (
        <ul className="booking-list">
          {sorted.map((booking) => (
            <li key={booking.id} className="booking-item">
              <span className="booking-date">{formatDateTime(booking.start)}</span>
              <span className="booking-range">
                {formatTime(booking.start)} to {formatTime(booking.end)}
              </span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
