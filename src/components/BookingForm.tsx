import { useState, type FormEvent } from 'react';
import { toInputValue } from '@/lib/format';

interface BookingFormProps {
  roomName: string;
  now: Date;
  onCheck: (start: Date, end: Date) => void;
}

export default function BookingForm({ roomName, now, onCheck }: BookingFormProps) {
  const [startValue, setStartValue] = useState('');
  const [endValue, setEndValue] = useState('');
  const [formError, setFormError] = useState('');

  const minValue = toInputValue(now);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!startValue || !endValue) {
      setFormError('Please enter both a start and an end time.');
      return;
    }

    setFormError('');
    onCheck(new Date(startValue), new Date(endValue));
  }

  return (
    <form className="booking-form" onSubmit={handleSubmit} noValidate>
      <div className="form-header">
        <h2>Check availability</h2>
        <p>Choose a time slot for {roomName}.</p>
      </div>

      <div className="form-grid">
        <label className="field">
          <span>Start date and time</span>
          <input
            type="datetime-local"
            min={minValue}
            value={startValue}
            onChange={(event) => setStartValue(event.target.value)}
          />
        </label>

        <label className="field">
          <span>End date and time</span>
          <input
            type="datetime-local"
            min={minValue}
            value={endValue}
            onChange={(event) => setEndValue(event.target.value)}
          />
        </label>
      </div>

      {formError && (
        <p className="form-error" role="alert">
          {formError}
        </p>
      )}

      <button type="submit" className="primary-button">
        Check Availability
      </button>
    </form>
  );
}
