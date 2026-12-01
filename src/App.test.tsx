// @vitest-environment jsdom
import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import App from '@/App';

afterEach(cleanup);

function setDateTime(label: string, value: string) {
  fireEvent.change(screen.getByLabelText(label), { target: { value } });
}

function checkAvailability(start: string, end: string) {
  setDateTime('Start date and time', start);
  setDateTime('End date and time', end);
  fireEvent.click(screen.getByRole('button', { name: 'Check Availability' }));
}

function roomButton(name: string) {
  return screen.getByRole('button', { name: new RegExp(name) });
}

describe('App: F4 empty state', () => {
  it('shows the empty-state message and no room list when no room matches', () => {
    render(<App />);
    fireEvent.change(screen.getByLabelText('Number of attendees'), { target: { value: '31' } });

    expect(screen.getByText('No rooms match your selected requirements.')).toBeTruthy();
    expect(screen.queryAllByRole('button', { name: /Athena 101|Curie 305|Newton 204|Tesla 410/ })).toHaveLength(0);
  });

  it('narrows the list by equipment and shows the empty state when no matching room fits the attendees', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('checkbox', { name: 'Projector' }));
    fireEvent.click(screen.getByRole('checkbox', { name: 'Computers' }));
    expect(roomButton('Curie 305')).toBeTruthy();
    expect(roomButton('Tesla 410')).toBeTruthy();
    expect(screen.queryByRole('button', { name: /Athena 101/ })).toBeNull();

    fireEvent.change(screen.getByLabelText('Number of attendees'), { target: { value: '31' } });
    expect(screen.getByText('No rooms match your selected requirements.')).toBeTruthy();
  });
});

describe('App: F5 switching rooms', () => {
  it('shows the selected room bookings and clears the previous room result', () => {
    render(<App />);
    checkAvailability('2026-11-07T11:00', '2026-11-07T12:00');
    expect(screen.getByText('Room available')).toBeTruthy();

    fireEvent.click(roomButton('Curie 305'));

    expect(screen.queryByText('Room available')).toBeNull();
    expect(screen.queryByText('Room not available')).toBeNull();
    expect(screen.getByRole('heading', { name: 'Curie 305' })).toBeTruthy();
    expect(screen.getByText('11:00 to 12:30')).toBeTruthy();
    expect(screen.queryByText('10:00 to 11:00')).toBeNull();
  });

  it('recalculates availability against the newly selected room bookings', () => {
    render(<App />);
    fireEvent.click(roomButton('Curie 305'));
    checkAvailability('2026-11-07T11:00', '2026-11-07T12:00');

    expect(screen.getByText('Room not available')).toBeTruthy();
    expect(screen.getByText('This time overlaps with an existing booking.')).toBeTruthy();
  });
});

describe('App: F3 blocked room in the interface', () => {
  it('reports a free slot as not available once the selected room is blocked', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('checkbox', { name: 'Unblocked' }));

    expect(screen.getByText(/This room is blocked/)).toBeTruthy();
    checkAvailability('2026-11-07T11:00', '2026-11-07T12:00');
    expect(screen.getByText('Room not available')).toBeTruthy();
    expect(screen.getByText('This room is blocked and cannot be booked.')).toBeTruthy();
  });
});

describe('App: input validation feedback', () => {
  it('rejects a start time equal to the fixed current time', () => {
    render(<App />);
    checkAvailability('2026-11-07T09:00', '2026-11-07T10:00');
    expect(screen.getByText('The booking must start in the future.')).toBeTruthy();
  });

  it('asks for both times when they are missing', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: 'Check Availability' }));
    expect(screen.getByText('Please enter both a start and an end time.')).toBeTruthy();
  });
});
