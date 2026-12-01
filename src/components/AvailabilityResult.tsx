import { CheckCircle2, XCircle } from 'lucide-react';
import type { BookingCheck } from '@/lib/booking';

interface AvailabilityResultProps {
  result: BookingCheck;
}

export default function AvailabilityResult({ result }: AvailabilityResultProps) {
  const isAvailable = result.valid;
  const Icon = isAvailable ? CheckCircle2 : XCircle;

  return (
    <div
      className={`result ${isAvailable ? 'result-success' : 'result-error'}`}
      role="status"
    >
      <Icon className="result-icon" size={24} aria-hidden="true" />
      <div>
        <p className="result-title">{isAvailable ? 'Room available' : 'Room not available'}</p>
        <p className="result-message">{result.message}</p>
      </div>
    </div>
  );
}
