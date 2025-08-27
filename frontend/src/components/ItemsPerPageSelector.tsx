interface ItemsPerPageSelectorProps {
  itemsPerPage: number;
  onItemsPerPageChange: (value: number) => void;
  totalItems: number;
}

export default function ItemsPerPageSelector({ 
  itemsPerPage, 
  onItemsPerPageChange, 
  totalItems 
}: ItemsPerPageSelectorProps) {
  const options = [5, 10, 25, 50, 100];
  
  return (
    <div className="flex items-center gap-2 text-sm text-gray-600">
      <span>Show</span>
      <select
        value={itemsPerPage}
        onChange={(e) => onItemsPerPageChange(Number(e.target.value))}
        className="border rounded px-2 py-1 text-sm"
      >
        {options.map(option => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
      <span>of {totalItems} items</span>
    </div>
  );
}
