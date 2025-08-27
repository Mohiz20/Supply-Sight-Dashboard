import React from 'react';
import { Product } from '../types';
import { statusOf } from '../utils/businessLogic';
import { usePagination } from '../hooks/usePagination';
import { useSorting } from '../hooks/useSorting';
import Pagination from './Pagination';
import ItemsPerPageSelector from './ItemsPerPageSelector';
import SortableHeader from './SortableHeader';

interface ProductTableProps {
  products: Product[];
  onProductSelect: (product: Product) => void;
}

export default function ProductTable({ products, onProductSelect }: ProductTableProps) {
  const { sortedItems, sortConfig, requestSort } = useSorting(products);
  
  const {
    currentPage,
    totalPages,
    itemsPerPage,
    totalItems,
    paginatedData,
    goToPage,
    goToNextPage,
    goToPreviousPage,
    hasNextPage,
    hasPreviousPage,
    changeItemsPerPage,
  } = usePagination(sortedItems, 10);

  return (
    <div className="bg-white rounded-2xl shadow">
      <div className="p-4">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-medium text-gray-900">Products</h3>
          <ItemsPerPageSelector
            itemsPerPage={itemsPerPage}
            onItemsPerPageChange={changeItemsPerPage}
            totalItems={totalItems}
          />
        </div>
        
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead className="text-left text-sm text-gray-500">
              <tr>
                <SortableHeader<Product>
                  sortKey="name" 
                  currentSort={sortConfig} 
                  onSort={requestSort}
                >
                  Product
                </SortableHeader>
                <SortableHeader<Product>
                  sortKey="sku" 
                  currentSort={sortConfig} 
                  onSort={requestSort}
                >
                  SKU
                </SortableHeader>
                <SortableHeader<Product>
                  sortKey="warehouse" 
                  currentSort={sortConfig} 
                  onSort={requestSort}
                >
                  Warehouse
                </SortableHeader>
                <SortableHeader<Product>
                  sortKey="stock" 
                  currentSort={sortConfig} 
                  onSort={requestSort}
                >
                  Stock
                </SortableHeader>
                <SortableHeader<Product>
                  sortKey="demand" 
                  currentSort={sortConfig} 
                  onSort={requestSort}
                >
                  Demand
                </SortableHeader>
                <th className="py-2">Status</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              {paginatedData.map(product => {
                const status = statusOf(product);
                return (
                  <tr 
                    key={product.id} 
                    className={`border-t hover:bg-gray-50 cursor-pointer ${
                      status === 'Critical' ? 'table-row-critical' : ''
                    }`}
                    onClick={() => onProductSelect(product)}
                  >
                    <td className="py-2">{product.name}</td>
                    <td className="py-2">{product.sku}</td>
                    <td className="py-2">{product.warehouse}</td>
                    <td className="py-2">{product.stock}</td>
                    <td className="py-2">{product.demand}</td>
                    <td className="py-2">
                      <span className={`badge ${
                        status === 'Healthy' ? 'badge-healthy' : 
                        status === 'Low' ? 'badge-low' : 'badge-critical'
                      }`}>
                        {status}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
      
      {totalPages > 1 && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          totalItems={totalItems}
          itemsPerPage={itemsPerPage}
          onPageChange={goToPage}
          onPreviousPage={goToPreviousPage}
          onNextPage={goToNextPage}
          hasNextPage={hasNextPage}
          hasPreviousPage={hasPreviousPage}
        />
      )}
    </div>
  );
}
