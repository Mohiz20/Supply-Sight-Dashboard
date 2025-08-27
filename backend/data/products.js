// Initial sample products (can be mutated in-memory)
export let products = [
  // Bengaluru A Warehouse - Hardware Components
  { id: 'P-1001', name: '12mm Hex Bolt', sku: 'HEX-12-100', warehouse: 'BLR-A', stock: 180, demand: 120 },
  { id: 'P-1002', name: 'Steel Washer', sku: 'WSR-08-500', warehouse: 'BLR-A', stock: 50, demand: 80 },
  { id: 'P-1005', name: 'M10 Socket Head Cap Screw', sku: 'SHCS-10-25', warehouse: 'BLR-A', stock: 320, demand: 200 },
  { id: 'P-1006', name: 'Stainless Steel Bolt', sku: 'SS-BOLT-6', warehouse: 'BLR-A', stock: 95, demand: 150 },
  { id: 'P-1007', name: 'Flat Head Screw', sku: 'FHS-08-20', warehouse: 'BLR-A', stock: 450, demand: 300 },
  { id: 'P-1008', name: 'Lock Washer', sku: 'LW-10-100', warehouse: 'BLR-A', stock: 15, demand: 90 },
  
  // Pune C Warehouse - Mechanical Parts
  { id: 'P-1003', name: 'M8 Nut', sku: 'NUT-08-200', warehouse: 'PNQ-C', stock: 80, demand: 80 },
  { id: 'P-1009', name: 'Ball Bearing 6205', sku: 'BB-6205-25', warehouse: 'PNQ-C', stock: 75, demand: 120 },
  { id: 'P-1010', name: 'V-Belt A-Section', sku: 'VB-A42-10', warehouse: 'PNQ-C', stock: 35, demand: 45 },
  { id: 'P-1011', name: 'Timing Belt', sku: 'TB-HTD-8M', warehouse: 'PNQ-C', stock: 150, demand: 100 },
  { id: 'P-1012', name: 'Shaft Coupling', sku: 'SC-FLEX-25', warehouse: 'PNQ-C', stock: 28, demand: 40 },
  { id: 'P-1013', name: 'Chain Link 40', sku: 'CL-40-100', warehouse: 'PNQ-C', stock: 200, demand: 180 },
  { id: 'P-1014', name: 'Sprocket 40B15', sku: 'SPR-40B15', warehouse: 'PNQ-C', stock: 12, demand: 25 },
  
  // Delhi B Warehouse - Bearings & Electrical
  { id: 'P-1004', name: 'Bearing 608ZZ', sku: 'BRG-608-50', warehouse: 'DEL-B', stock: 24, demand: 120 },
  { id: 'P-1015', name: 'Deep Grove Ball Bearing', sku: 'DGBB-6008', warehouse: 'DEL-B', stock: 60, demand: 85 },
  { id: 'P-1016', name: 'Thrust Bearing', sku: 'TB-51108', warehouse: 'DEL-B', stock: 18, demand: 30 },
  { id: 'P-1017', name: 'Pillow Block Bearing', sku: 'PBB-UCP205', warehouse: 'DEL-B', stock: 42, demand: 35 },
  { id: 'P-1018', name: 'Electrical Cable 2.5mm', sku: 'EC-2.5-100M', warehouse: 'DEL-B', stock: 250, demand: 200 },
  { id: 'P-1019', name: 'Terminal Block', sku: 'TB-10A-12P', warehouse: 'DEL-B', stock: 80, demand: 120 },
  { id: 'P-1020', name: 'Circuit Breaker 16A', sku: 'CB-16A-1P', warehouse: 'DEL-B', stock: 5, demand: 40 },
  
  // Cross-warehouse duplicates for transfer testing
  { id: 'P-1002-DEL', name: 'Steel Washer', sku: 'WSR-08-500', warehouse: 'DEL-B', stock: 140, demand: 60 },
  { id: 'P-1003-BLR', name: 'M8 Nut', sku: 'NUT-08-200', warehouse: 'BLR-A', stock: 110, demand: 90 },
  { id: 'P-1004-PNQ', name: 'Bearing 608ZZ', sku: 'BRG-608-50', warehouse: 'PNQ-C', stock: 85, demand: 70 },
  
  // Additional high-volume items
  { id: 'P-1021', name: 'Machine Screw M5x20', sku: 'MS-M5X20-500', warehouse: 'BLR-A', stock: 850, demand: 650 },
  { id: 'P-1022', name: 'Industrial Lubricant', sku: 'IL-SAE30-5L', warehouse: 'PNQ-C', stock: 125, demand: 180 },
  { id: 'P-1023', name: 'Pneumatic Fitting', sku: 'PF-6MM-QUICK', warehouse: 'DEL-B', stock: 190, demand: 220 },
  { id: 'P-1024', name: 'O-Ring Seal 20mm', sku: 'OR-NBR-20X2', warehouse: 'BLR-A', stock: 300, demand: 250 },
  { id: 'P-1025', name: 'Hydraulic Hose 1/2"', sku: 'HH-12-R2AT', warehouse: 'PNQ-C', stock: 45, demand: 80 },
  
  // Mumbai D Warehouse - Electronic Components
  { id: 'P-1026', name: 'LED Strip 5m', sku: 'LED-5050-5M', warehouse: 'MUM-D', stock: 75, demand: 120 },
  { id: 'P-1027', name: 'Power Supply 12V 5A', sku: 'PS-12V-5A', warehouse: 'MUM-D', stock: 25, demand: 45 },
  { id: 'P-1028', name: 'Ethernet Cable Cat6', sku: 'ETH-CAT6-100M', warehouse: 'MUM-D', stock: 180, demand: 150 },
  { id: 'P-1029', name: 'Micro Controller Board', sku: 'MCU-ARM-32', warehouse: 'MUM-D', stock: 15, demand: 35 },
  { id: 'P-1030', name: 'Sensor Module PIR', sku: 'SENS-PIR-HC', warehouse: 'MUM-D', stock: 60, demand: 80 },
  
  // Chennai E Warehouse - Automotive Parts
  { id: 'P-1031', name: 'Brake Pad Set', sku: 'BP-CERAMIC-F', warehouse: 'CHN-E', stock: 40, demand: 65 },
  { id: 'P-1032', name: 'Air Filter Element', sku: 'AF-HEPA-STD', warehouse: 'CHN-E', stock: 85, demand: 95 },
  { id: 'P-1033', name: 'Spark Plug Set', sku: 'SP-IRIDIUM-4', warehouse: 'CHN-E', stock: 120, demand: 100 },
  { id: 'P-1034', name: 'Engine Oil 5W30', sku: 'EO-5W30-4L', warehouse: 'CHN-E', stock: 200, demand: 280 },
  { id: 'P-1035', name: 'Transmission Fluid', sku: 'TF-ATF-1L', warehouse: 'CHN-E', stock: 95, demand: 130 },
  
  // Hyderabad F Warehouse - Industrial Tools
  { id: 'P-1036', name: 'Drill Bit Set HSS', sku: 'DB-HSS-19PC', warehouse: 'HYD-F', stock: 35, demand: 55 },
  { id: 'P-1037', name: 'Cutting Disc 125mm', sku: 'CD-125-METAL', warehouse: 'HYD-F', stock: 150, demand: 200 },
  { id: 'P-1038', name: 'Safety Goggles', sku: 'SG-CLEAR-ADJ', warehouse: 'HYD-F', stock: 80, demand: 60 },
  { id: 'P-1039', name: 'Work Gloves Pair', sku: 'WG-NITRILE-L', warehouse: 'HYD-F', stock: 220, demand: 180 },
  { id: 'P-1040', name: 'Measuring Tape 5m', sku: 'MT-STEEL-5M', warehouse: 'HYD-F', stock: 45, demand: 70 },
  
  // Critical stock items across warehouses
  { id: 'P-1041', name: 'Emergency Stop Button', sku: 'ESB-RED-NC', warehouse: 'MUM-D', stock: 8, demand: 25 },
  { id: 'P-1042', name: 'Fire Extinguisher 2kg', sku: 'FE-DCP-2KG', warehouse: 'CHN-E', stock: 3, demand: 15 },
  { id: 'P-1043', name: 'First Aid Kit', sku: 'FAK-WALL-50P', warehouse: 'HYD-F', stock: 12, demand: 30 },
  { id: 'P-1044', name: 'Safety Harness', sku: 'SH-FULL-ADJ', warehouse: 'MUM-D', stock: 6, demand: 20 },
  
  // High-demand items
  { id: 'P-1045', name: 'Industrial Adhesive', sku: 'IA-EPOXY-250G', warehouse: 'CHN-E', stock: 450, demand: 320 },
  { id: 'P-1046', name: 'Cable Ties 100pc', sku: 'CT-NYLON-100', warehouse: 'HYD-F', stock: 380, demand: 290 },
  { id: 'P-1047', name: 'Insulation Tape', sku: 'IT-PVC-19MM', warehouse: 'MUM-D', stock: 520, demand: 400 },
];

// Helper function to update products array
export const updateProducts = (newProducts) => {
  products = newProducts;
};

// Helper function to find product by ID and warehouse
export const findProduct = (id, warehouse = null) => {
  if (warehouse) {
    return products.find(p => p.id === id && p.warehouse === warehouse);
  }
  return products.find(p => p.id === id);
};

// Helper function to find product index
export const findProductIndex = (id, warehouse = null) => {
  if (warehouse) {
    return products.findIndex(p => p.id === id && p.warehouse === warehouse);
  }
  return products.findIndex(p => p.id === id);
};
