import { useState, useEffect } from 'react';
import { useMutation } from '@apollo/client';
import { UPDATE_DEMAND, TRANSFER_STOCK } from '../graphql/queries';
import { Product } from '../types';
import { statusOf } from '../utils/businessLogic';

interface ProductDrawerProps {
  open: boolean;
  onClose: () => void;
  product?: Product;
}

export default function ProductDrawer({ open, onClose, product }: ProductDrawerProps) {
  const [newDemand, setNewDemand] = useState(product?.demand ?? 0);
  const [quantity, setQuantity] = useState(0);
  const [toWarehouse, setToWarehouse] = useState('BLR-A');
  
  // Error and success states
  const [demandError, setDemandError] = useState<string | null>(null);
  const [demandSuccess, setDemandSuccess] = useState<string | null>(null);
  const [transferError, setTransferError] = useState<string | null>(null);
  const [transferSuccess, setTransferSuccess] = useState<string | null>(null);

  const [updateDemand, { loading: updating }] = useMutation(UPDATE_DEMAND);
  const [transferStock, { loading: transferring }] = useMutation(TRANSFER_STOCK);

  // Reset states when product changes or drawer opens
  useEffect(() => {
    if (product) {
      setNewDemand(product.demand);
      setQuantity(0);
      setDemandError(null);
      setDemandSuccess(null);
      setTransferError(null);
      setTransferSuccess(null);
    }
  }, [product, open]);

  if (!open || !product) return null;

  const handleUpdateDemand = async () => {
    setDemandError(null);
    setDemandSuccess(null);
    
    try {
      await updateDemand({ 
        variables: { id: product.id, demand: Number(newDemand) } 
      });
      setDemandSuccess('Demand updated successfully!');
      setTimeout(() => setDemandSuccess(null), 3000);
    } catch (error: any) {
      const errorMessage = error.message || 'Failed to update demand. Please try again.';
      setDemandError(errorMessage);
      console.error('Error updating demand:', error);
    }
  };

  const handleTransferStock = async () => {
    setTransferError(null);
    setTransferSuccess(null);
    
    if (quantity <= 0) {
      setTransferError('Quantity must be greater than 0');
      return;
    }
    
    if (quantity > product.stock) {
      setTransferError(`Cannot transfer ${quantity} units. Only ${product.stock} units available.`);
      return;
    }
    
    if (toWarehouse === product.warehouse) {
      setTransferError('Destination warehouse must be different from source warehouse');
      return;
    }
    
    try {
      await transferStock({ 
        variables: { 
          id: product.id, 
          from: product.warehouse, 
          to: toWarehouse, 
          qty: Number(quantity) 
        } 
      });
      setTransferSuccess(`Successfully transferred ${quantity} units to ${toWarehouse}!`);
      setQuantity(0);
      setTimeout(() => setTransferSuccess(null), 3000);
    } catch (error: any) {
      const errorMessage = error.message || 'Failed to transfer stock. Please try again.';
      setTransferError(errorMessage);
      console.error('Error transferring stock:', error);
    }
  };

  return (
    <>
      <div className="drawer-overlay" onClick={onClose} />
      <aside className="drawer-panel">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold">Product Details</h3>
          <button 
            onClick={onClose} 
            className="text-gray-500 hover:text-gray-800"
          >
            ✕
          </button>
        </div>

        <div className="space-y-1 mb-6">
          <div className="text-sm text-gray-500">Name</div>
          <div className="font-medium">{product.name}</div>
          <div className="text-sm text-gray-500">SKU</div>
          <div className="font-medium">{product.sku}</div>
          <div className="text-sm text-gray-500">Warehouse</div>
          <div className="font-medium">{product.warehouse}</div>
          <div className="text-sm text-gray-500">Stock</div>
          <div className="font-medium">{product.stock}</div>
          <div className="text-sm text-gray-500">Demand</div>
          <div className="font-medium">{product.demand}</div>
          <div className="text-sm text-gray-500">Status</div>
          <div className="font-medium">{statusOf(product)}</div>
        </div>

        <div className="border-t pt-4 space-y-6">
          <section>
            <h4 className="font-semibold mb-2">Update Demand</h4>
            <div className="flex gap-2">
              <input 
                type="number" 
                min={0} 
                value={newDemand} 
                onChange={e => setNewDemand(Number(e.target.value))}
                className="border rounded-xl px-3 py-2 w-40"
              />
              <button
                onClick={handleUpdateDemand}
                className="px-4 py-2 rounded-xl bg-sky-600 text-white disabled:opacity-50"
                disabled={updating}
              >
                {updating ? 'Saving...' : 'Save'}
              </button>
            </div>
            
            {/* Demand operation feedback */}
            {demandError && (
              <div className="mt-2 p-2 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
                {demandError}
              </div>
            )}
            {demandSuccess && (
              <div className="mt-2 p-2 bg-green-50 border border-green-200 rounded-lg text-green-700 text-sm">
                {demandSuccess}
              </div>
            )}
          </section>

          <section>
            <h4 className="font-semibold mb-2">Transfer Stock</h4>
            <div className="flex flex-col gap-2">
              <div className="text-sm text-gray-500">From</div>
              <input 
                value={product.warehouse} 
                readOnly 
                className="border rounded-xl px-3 py-2 w-40 bg-gray-50"
              />
              <div className="text-sm text-gray-500">To</div>
              <input 
                value={toWarehouse} 
                onChange={e => setToWarehouse(e.target.value)}
                className="border rounded-xl px-3 py-2 w-40"
              />
              <div className="text-sm text-gray-500">Quantity</div>
              <input 
                type="number" 
                min={1} 
                value={quantity} 
                onChange={e => setQuantity(Number(e.target.value))}
                className="border rounded-xl px-3 py-2 w-40"
              />
              <button
                onClick={handleTransferStock}
                className="px-4 py-2 rounded-xl bg-emerald-600 text-white disabled:opacity-50 w-fit"
                disabled={transferring || quantity <= 0}
              >
                {transferring ? 'Transferring...' : 'Transfer'}
              </button>
            </div>
            
            {/* Transfer operation feedback */}
            {transferError && (
              <div className="mt-2 p-2 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
                {transferError}
              </div>
            )}
            {transferSuccess && (
              <div className="mt-2 p-2 bg-green-50 border border-green-200 rounded-lg text-green-700 text-sm">
                {transferSuccess}
              </div>
            )}
            
            <p className="text-xs text-gray-500 mt-2">
              Transfers will create a destination entry if one doesn't exist for the same SKU.
            </p>
          </section>
        </div>
      </aside>
    </>
  );
}
