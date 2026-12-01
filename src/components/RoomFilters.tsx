import { EQUIPMENT_OPTIONS, type Equipment } from '@/lib/room';

interface RoomFiltersProps {
  attendeesInput: string;
  attendees: number | null;
  onAttendeesChange: (value: string) => void;
  equipment: Equipment[];
  onEquipmentToggle: (item: Equipment) => void;
}

export default function RoomFilters({
  attendeesInput,
  attendees,
  onAttendeesChange,
  equipment,
  onEquipmentToggle,
}: RoomFiltersProps) {
  return (
    <section className="card">
      <div className="card-header">
        <h2>Find a room</h2>
        <p>Filter rooms by capacity and equipment.</p>
      </div>

      <label className="field">
        <span>Number of attendees</span>
        <input
          type="number"
          min={1}
          step={1}
          inputMode="numeric"
          value={attendeesInput}
          aria-invalid={attendees === null}
          onChange={(event) => onAttendeesChange(event.target.value)}
        />
      </label>

      {attendees === null && (
        <p className="form-error" role="alert">
          Enter a whole number of 1 or more.
        </p>
      )}

      <fieldset className="equipment-filter">
        <legend>Required equipment</legend>
        <div className="checkbox-grid">
          {EQUIPMENT_OPTIONS.map((item) => (
            <label key={item} className="checkbox">
              <input
                type="checkbox"
                checked={equipment.includes(item)}
                onChange={() => onEquipmentToggle(item)}
              />
              <span>{item}</span>
            </label>
          ))}
        </div>
      </fieldset>
    </section>
  );
}
