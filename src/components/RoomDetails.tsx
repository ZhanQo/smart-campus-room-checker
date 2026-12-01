import type { Room } from '@/lib/room';
import EquipmentTags from '@/components/EquipmentTags';

interface RoomDetailsProps {
  room: Room;
  onBlockedChange: (blocked: boolean) => void;
}

export default function RoomDetails({ room, onBlockedChange }: RoomDetailsProps) {
  return (
    <section className="card">
      <div className="room-summary">
        <div>
          <p className="eyebrow">Selected room</p>
          <h2 className="room-name">{room.name}</h2>
          <p className="room-meta">Capacity {room.capacity}</p>
        </div>
        <label className="toggle">
          <input
            type="checkbox"
            checked={room.blocked}
            onChange={(event) => onBlockedChange(event.target.checked)}
          />
          <span className="toggle-track" aria-hidden="true" />
          <span className="toggle-label">{room.blocked ? 'Blocked' : 'Unblocked'}</span>
        </label>
      </div>

      <EquipmentTags items={room.equipment} />

      {room.blocked && (
        <p className="notice" role="status">
          This room is blocked. It cannot be booked until it is unblocked.
        </p>
      )}
    </section>
  );
}
