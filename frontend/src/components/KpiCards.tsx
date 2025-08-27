import { useMemo } from 'react';
import { Product } from '../types';
import { calculateTotals } from '../utils/businessLogic';

interface KpiCardsProps {
  products: Product[];
}

export default function KpiCards({ products }: KpiCardsProps) {
  const totals = useMemo(() => calculateTotals(products), [products]);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      <div className="p-4 bg-white rounded-2xl shadow">
        <div className="text-sm text-gray-500">Total Stock</div>
        <div className="text-2xl font-semibold">{totals.stock.toLocaleString()}</div>
      </div>
      <div className="p-4 bg-white rounded-2xl shadow">
        <div className="text-sm text-gray-500">Total Demand</div>
        <div className="text-2xl font-semibold">{totals.demand.toLocaleString()}</div>
      </div>
      <div className="p-4 bg-white rounded-2xl shadow">
        <div className="text-sm text-gray-500">Fill Rate</div>
        <div className="text-2xl font-semibold">{totals.fillRate}%</div>
      </div>
    </div>
  );
}
