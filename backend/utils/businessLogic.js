// Utility functions for business logic

// Determine product status based on stock vs demand
export const statusOf = (product) => {
  return product.stock > product.demand ? 'Healthy' : 
         product.stock === product.demand ? 'Low' : 'Critical';
};

// Filter products based on search criteria
export function filterProducts(products, { search, status, warehouse }) {
  let list = products.slice();
  
  if (search && search.trim()) {
    const query = search.trim().toLowerCase();
    list = list.filter(product =>
      product.name.toLowerCase().includes(query) ||
      product.sku.toLowerCase().includes(query) ||
      product.id.toLowerCase().includes(query)
    );
  }
  
  if (warehouse && warehouse !== 'All') {
    list = list.filter(product => product.warehouse === warehouse);
  }
  
  if (status && status !== 'All') {
    list = list.filter(product => statusOf(product) === status);
  }
  
  return list;
}

// Deterministic pseudo-random for KPI wiggles
function seededNumber(seedStr) {
  let hash = 0;
  for (let i = 0; i < seedStr.length; i++) {
    hash = Math.imul(31, hash) + seedStr.charCodeAt(i) | 0;
  }
  // map to [-1,1]
  return (hash % 101) / 50 - 1;
}

// Build KPI data for charts with more realistic variations
export function buildKpis(products, range = '7d') {
  const days = range === '30d' ? 30 : range === '14d' ? 14 : 7;
  const totalStock = products.reduce((acc, product) => acc + product.stock, 0);
  const totalDemand = products.reduce((acc, product) => acc + product.demand, 0);
  const today = new Date();
  const result = [];
  
  for (let i = days - 1; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(today.getDate() - i);
    const key = date.toISOString().slice(0, 10);
    
    // Create more realistic seasonal and weekly patterns
    const dayOfWeek = date.getDay();
    const weekendEffect = (dayOfWeek === 0 || dayOfWeek === 6) ? 0.85 : 1.0; // Lower on weekends
    const weeklyTrend = Math.sin((i / days) * Math.PI * 2) * 0.1; // Weekly oscillation
    const seasonalTrend = Math.cos((i / days) * Math.PI * 4) * 0.15; // Seasonal variation
    
    const wiggle = seededNumber(key);
    const combinedEffect = weekendEffect * (1 + weeklyTrend + seasonalTrend + wiggle * 0.08);
    
    const stock = Math.max(0, Math.round(totalStock * combinedEffect));
    const demand = Math.max(1, Math.round(totalDemand * (combinedEffect + wiggle * 0.05)));
    
    result.push({ date: key, stock, demand });
  }
  
  return result;
}
