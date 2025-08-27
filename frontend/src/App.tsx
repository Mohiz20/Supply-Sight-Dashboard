import { useState } from 'react';
import { 
  TopBar, 
  KpiCards, 
  StockDemandChart, 
  FiltersRow, 
  ProductTable, 
  ProductDrawer 
} from './components';
import { useProducts } from './hooks/useData';
import { Product, FilterState } from './types';

export default function App() {
  const [range, setRange] = useState('7d');
  const [filters, setFilters] = useState<FilterState>({
    search: '',
    status: 'All',
    warehouse: 'All'
  });
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | undefined>(undefined);

  const { products, loading, error, refresh } = useProducts(filters);

  const handleFilterChange = (key: keyof FilterState, value: string) => {
  setFilters(prev => ({ ...prev, [key]: value }));
  // Filters update the product list right away
  };

  const handleProductSelect = (product: Product) => {
    setSelectedProduct(product);
    setDrawerOpen(true);
  };

  const handleDrawerClose = () => {
    setDrawerOpen(false);
    // Only refresh if needed (after mutations)
    refresh();
  };

  return (
    <div className="min-h-screen">
      <TopBar range={range} setRange={setRange} />

      <main className="max-w-7xl mx-auto px-4 py-6 space-y-6">
        <FiltersRow filters={filters} onFilterChange={handleFilterChange} />

        {loading ? (
          <div className="p-4 bg-white rounded-2xl shadow">
            <div className="flex items-center justify-center">
              <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-sky-600 mr-2"></div>
              Loading products...
            </div>
          </div>
        ) : error ? (
          <div className="p-4 bg-white rounded-2xl shadow">
            <div className="text-red-600 mb-2">
              <strong>Error loading products:</strong>
            </div>
            <div className="text-red-600 text-sm mb-3">
              {error.message}
            </div>
            <button 
              onClick={refresh}
              className="px-4 py-2 bg-sky-600 text-white rounded-lg text-sm hover:bg-sky-700"
            >
              Retry
            </button>
          </div>
        ) : (
          <>
            <KpiCards products={products} />
            <StockDemandChart range={range} />
            <ProductTable products={products} onProductSelect={handleProductSelect} />
          </>
        )}
      </main>

      <ProductDrawer 
        open={drawerOpen} 
        onClose={handleDrawerClose} 
        product={selectedProduct} 
      />
    </div>
  );
}