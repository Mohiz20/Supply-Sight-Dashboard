import { products, findProductIndex } from '../data/products.js';

// Mutation resolvers
export const mutationResolvers = {
  updateDemand: (_, { id, demand }) => {
    const index = findProductIndex(id);
    if (index === -1) {
      throw new Error('Product not found');
    }
    
    products[index] = { 
      ...products[index], 
      demand: Math.max(0, demand) 
    };
    
    return products[index];
  },

  transferStock: (_, { id, from, to, qty }) => {
    // Validation
    if (from === to) {
      throw new Error('Source and destination warehouses must differ');
    }
    if (qty <= 0) {
      throw new Error('Quantity must be positive');
    }

    // Find source product
    const sourceIndex = findProductIndex(id, from);
    if (sourceIndex === -1) {
      throw new Error('Source product not found for given id and warehouse');
    }

    const sourceProduct = products[sourceIndex];
    const moveQuantity = Math.min(qty, sourceProduct.stock);
    
    if (moveQuantity <= 0) {
      throw new Error('Insufficient stock to transfer');
    }

    // Update source product stock
    products[sourceIndex] = { 
      ...sourceProduct, 
      stock: sourceProduct.stock - moveQuantity 
    };

    // Find or create destination product
    let destinationIndex = products.findIndex(p => 
      p.sku === sourceProduct.sku && p.warehouse === to
    );
    
    if (destinationIndex === -1) {
      // Create new product entry for destination warehouse
      const newProduct = {
        id: `${sourceProduct.id}-${to}`,
        name: sourceProduct.name,
        sku: sourceProduct.sku,
        warehouse: to,
        stock: moveQuantity,
        demand: sourceProduct.demand
      };
      products.push(newProduct);
      destinationIndex = products.length - 1;
    } else {
      // Update existing destination product
      const destinationProduct = products[destinationIndex];
      products[destinationIndex] = { 
        ...destinationProduct, 
        stock: destinationProduct.stock + moveQuantity 
      };
    }
    
    return products[destinationIndex];
  }
};
