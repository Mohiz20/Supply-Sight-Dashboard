import { useWarehouses } from '../hooks/useData';
import { FilterState } from '../types';

interface FiltersRowProps {
  filters: FilterState;
  onFilterChange: (key: keyof FilterState, value: string) => void;
}

export default function FiltersRow({ filters, onFilterChange }: FiltersRowProps) {
  const { warehouses, loading: warehousesLoading, error: warehousesError } = useWarehouses();
  const warehouseOptions = ['All', ...warehouses.map(w => w.code)];
  const statusOptions = ['All', 'Healthy', 'Low', 'Critical'];

  return (
    <div className="p-4 bg-white rounded-2xl shadow flex flex-col sm:flex-row gap-3 items-start sm:items-center">
      <input 
        value={filters.search} 
        onChange={e => onFilterChange('search', e.target.value)}
        placeholder="Search by name, SKU, or ID"
        className="w-full sm:flex-1 border rounded-xl px-3 py-2" 
      />
      <select 
        value={filters.warehouse} 
        onChange={e => onFilterChange('warehouse', e.target.value)}
        className="border rounded-xl px-3 py-2"
        disabled={warehousesLoading || !!warehousesError}
      >
        {warehousesLoading ? (
          <option value="All">Loading warehouses...</option>
        ) : warehousesError ? (
          <option value="All">Error loading warehouses</option>
        ) : (
          warehouseOptions.map(option => (
            <option key={option} value={option}>{option}</option>
          ))
        )}
      </select>
      <select 
        value={filters.status} 
        onChange={e => onFilterChange('status', e.target.value)}
        className="border rounded-xl px-3 py-2"
      >
        {statusOptions.map(option => (
          <option key={option} value={option}>{option}</option>
        ))}
      </select>
    </div>
  );
}
