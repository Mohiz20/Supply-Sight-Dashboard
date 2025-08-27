import { warehouses } from '../data/warehouses.js';
import { products, findProductIndex } from '../data/products.js';
import { filterProducts, buildKpis } from '../utils/businessLogic.js';

// Query resolvers
export const queryResolvers = {
  products: (_, args) => filterProducts(products, args),
  warehouses: () => warehouses,
  kpis: (_, { range }) => buildKpis(products, range)
};
