import { SortDirection } from '../hooks/useSorting';

interface SortableHeaderProps<T> {
  children: React.ReactNode;
  sortKey: keyof T;
  currentSort?: { key: keyof T; direction: SortDirection } | null;
  onSort: (key: keyof T) => void;
}

export default function SortableHeader<T>({ 
  children, 
  sortKey, 
  currentSort, 
  onSort 
}: SortableHeaderProps<T>) {
  const isActive = currentSort?.key === sortKey;
  const direction = isActive ? currentSort.direction : null;

  return (
    <th 
      className="py-2 cursor-pointer hover:bg-gray-50 select-none"
      onClick={() => onSort(sortKey)}
    >
      <div className="flex items-center gap-1">
        <span>{children}</span>
        <span className="text-gray-400">
          {isActive ? (
            direction === 'asc' ? '↑' : '↓'
          ) : (
            '↕'
          )}
        </span>
      </div>
    </th>
  );
}
