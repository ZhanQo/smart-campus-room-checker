import type { Equipment } from '@/lib/room';

interface EquipmentTagsProps {
  items: Equipment[];
}

export default function EquipmentTags({ items }: EquipmentTagsProps) {
  return (
    <div className="tag-list">
      {items.map((item) => (
        <span key={item} className="tag">
          {item}
        </span>
      ))}
    </div>
  );
}
