import { Product, ProductStatus } from '../types';

// Business logic utilities

export function statusOf(product: Product): ProductStatus {
  return product.stock > product.demand ? 'Healthy' : 
         product.stock === product.demand ? 'Low' : 'Critical';
}

export function calculateTotals(products: Product[]) {
  const stock = products.reduce((acc, product) => acc + product.stock, 0);
  const demand = products.reduce((acc, product) => acc + product.demand, 0);
  const fillRate = demand === 0 ? 100 : Math.round(
    (products.reduce((acc, product) => acc + Math.min(product.stock, product.demand), 0) / demand) * 100
  );
  
  return { stock, demand, fillRate };
}
