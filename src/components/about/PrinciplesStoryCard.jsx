import { EditorialCard } from '../common/EditorialCard';

export function PrincipleCard({ item, index, isActive, onSelect, numberStyle }) {
  return (
    <EditorialCard
      item={item}
      index={index}
      isActive={isActive}
      onSelect={onSelect}
      numberStyle={numberStyle}
    />
  );
}
