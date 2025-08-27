import { gql } from '@apollo/client';

// Query definitions
export const GET_WAREHOUSES = gql`
  query Warehouses {
    warehouses {
      code
      name
      city
      country
    }
  }
`;

export const GET_PRODUCTS = gql`
  query Products($search: String, $status: String, $warehouse: String) {
    products(search: $search, status: $status, warehouse: $warehouse) {
      id
      name
      sku
      warehouse
      stock
      demand
    }
  }
`;

export const GET_KPIS = gql`
  query Kpis($range: String!) {
    kpis(range: $range) {
      date
      stock
      demand
    }
  }
`;

// Mutation definitions
export const UPDATE_DEMAND = gql`
  mutation UpdateDemand($id: ID!, $demand: Int!) {
    updateDemand(id: $id, demand: $demand) {
      id
      stock
      demand
    }
  }
`;

export const TRANSFER_STOCK = gql`
  mutation Transfer($id: ID!, $from: String!, $to: String!, $qty: Int!) {
    transferStock(id: $id, from: $from, to: $to, qty: $qty) {
      id
      warehouse
      stock
      demand
      name
      sku
    }
  }
`;
