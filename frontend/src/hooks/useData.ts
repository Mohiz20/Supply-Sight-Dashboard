import { useQuery } from '@apollo/client';
import { GET_PRODUCTS, GET_WAREHOUSES, GET_KPIS } from '../graphql/queries';
import { Product, Warehouse, KPI, FilterState } from '../types';

// Custom hook for fetching and managing products
export function useProducts(filters: FilterState) {
  const { data, loading, error, refetch } = useQuery<{ products: Product[] }>(GET_PRODUCTS, {
    variables: filters
  });

  const refresh = () => refetch(filters);

  return {
    products: data?.products ?? [],
    loading,
    error,
    refresh
  };
}

// Custom hook for fetching warehouses
export function useWarehouses() {
  const { data, loading, error } = useQuery<{ warehouses: Warehouse[] }>(GET_WAREHOUSES);

  return {
    warehouses: data?.warehouses ?? [],
    loading,
    error
  };
}

// Custom hook for fetching KPIs
export function useKpis(range: string) {
  const { data, loading, error } = useQuery<{ kpis: KPI[] }>(GET_KPIS, {
    variables: { range }
  });

  return {
    kpis: data?.kpis ?? [],
    loading,
    error
  };
}
