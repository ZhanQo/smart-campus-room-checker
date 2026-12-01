import type { Room } from '@/lib/room';
import EquipmentTags from '@/components/EquipmentTags';

interface RoomListProps {
  rooms: Room[];
  selectedRoomId: string | null;
  onSelect: (roomId: string) => void;
}

export default function RoomList({ rooms, selectedRoomId, onSelect }: RoomListProps) {
  return (
    <section className="card">
      <div className="card-header">
        <h2>Rooms</h2>
        <p>Select a room to view its details and bookings.</p>
      </div>

      {rooms.length === 0 ? (
        <p className="empty-state" role="status">
          No rooms match your selected requirements.
        </p>
      ) : (
        <ul className="room-list">
          {rooms.map((room) => {
            const isSelected = room.id === selectedRoomId;
            return (
              <li key={room.id}>
                <button
                  type="button"
                  className={`room-option${isSelected ? ' is-selected' : ''}`}
                  aria-pressed={isSelected}
                  onClick={() => onSelect(room.id)}
                >
                  <span className="room-option-header">
                    <span className="room-option-name">{room.name}</span>
                    {room.blocked && <span className="badge badge-blocked">Blocked</span>}
                  </span>
                  <span className="room-option-meta">Capacity {room.capacity}</span>
                  <EquipmentTags items={room.equipment} />
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
