import { useState } from 'react';
import { Building2 } from 'lucide-react';
import AvailabilityResult from '@/components/AvailabilityResult';
import BookingForm from '@/components/BookingForm';
import ExistingBookings from '@/components/ExistingBookings';
import RoomDetails from '@/components/RoomDetails';
import RoomFilters from '@/components/RoomFilters';
import RoomList from '@/components/RoomList';
import { CURRENT_TIME, ROOMS } from '@/data/rooms';
import { canBook, type BookingCheck } from '@/lib/booking';
import { formatDateTime } from '@/lib/format';
import { filterRooms, parseAttendees } from '@/lib/roomFilter';
import type { Equipment, Room } from '@/lib/room';

function App() {
  const [rooms, setRooms] = useState<Room[]>(ROOMS);
  const [selectedRoomId, setSelectedRoomId] = useState<string | null>(ROOMS[0].id);
  const [attendeesInput, setAttendeesInput] = useState('1');
  const [equipment, setEquipment] = useState<Equipment[]>([]);
  const [result, setResult] = useState<BookingCheck | null>(null);

  const attendees = parseAttendees(attendeesInput);
  const matchingRooms =
    attendees === null ? [] : filterRooms(rooms, { minCapacity: attendees, equipment });
  const selectedRoom = matchingRooms.find((room) => room.id === selectedRoomId) ?? null;

  function handleCheck(start: Date, end: Date) {
    if (!selectedRoom) return;
    setResult(canBook(start, end, CURRENT_TIME, selectedRoom.blocked, selectedRoom.bookings));
  }

  function handleRoomSelect(roomId: string) {
    setSelectedRoomId(roomId);
    setResult(null);
  }

  function handleAttendeesChange(value: string) {
    setAttendeesInput(value);
    setResult(null);
  }

  function handleEquipmentToggle(item: Equipment) {
    setEquipment((current) =>
      current.includes(item) ? current.filter((entry) => entry !== item) : [...current, item]
    );
    setResult(null);
  }

  function handleBlockedChange(blocked: boolean) {
    setRooms((current) =>
      current.map((room) => (room.id === selectedRoomId ? { ...room, blocked } : room))
    );
    setResult(null);
  }

  return (
    <div className="app">
      <header className="app-header">
        <div className="brand">
          <span className="brand-icon">
            <Building2 size={22} aria-hidden="true" />
          </span>
          <div>
            <h1>Smart Campus Room Availability Checker</h1>
            <p>University room booking dashboard</p>
          </div>
        </div>
        <p className="current-time">Current time: {formatDateTime(CURRENT_TIME)}</p>
      </header>

      <main className="layout">
        <div className="column">
          <RoomFilters
            attendeesInput={attendeesInput}
            attendees={attendees}
            onAttendeesChange={handleAttendeesChange}
            equipment={equipment}
            onEquipmentToggle={handleEquipmentToggle}
          />
          <RoomList
            rooms={matchingRooms}
            selectedRoomId={selectedRoom?.id ?? null}
            onSelect={handleRoomSelect}
          />
        </div>

        <div className="column">
          {selectedRoom ? (
            <>
              <RoomDetails room={selectedRoom} onBlockedChange={handleBlockedChange} />
              <section className="card">
                <BookingForm
                  roomName={selectedRoom.name}
                  now={CURRENT_TIME}
                  onCheck={handleCheck}
                />
                {result && <AvailabilityResult result={result} />}
              </section>
              <ExistingBookings bookings={selectedRoom.bookings} />
            </>
          ) : (
            <section className="card">
              <p className="empty-state">
                Select a matching room from the list to check its availability.
              </p>
            </section>
          )}
        </div>
      </main>
    </div>
  );
}

export default App;
