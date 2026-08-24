export const OPERATOR_INFO = {
  id: "OP-1042",
  name: "Alex Mercer",
  station: "Pick Station P-07",
  shift: "Morning (06:00 - 14:30)",
  status: "Online",
  zone: "Zone A - High Velocity",
};

export const INITIAL_KPIS = {
  activePick: 1,
  picksCompleted: 47,
  exceptionsToday: 3,
  avgPickTimeSec: 38,
};

export const SAMPLE_SKUS = [
  {
    orderId: "ORD-784521",
    sku: "WH-45892",
    productName: "Wireless Noise-Canceling Headphones",
    category: "Electronics",
    expectedQty: 3,
    foundQty: 2, // Default scenario from user request
    location: "Aisle A12 → Rack B → Bin 07",
    binCode: "A12-B-07",
    status: "Picking",
    imageUrl: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&auto=format&fit=crop&q=80",
    description: "Premium Bluetooth over-ear headphones with active noise cancellation."
  },
  {
    orderId: "ORD-784910",
    sku: "SKU-10293",
    productName: "Braided Fast-Charging USB-C Cable (2m)",
    category: "Accessories",
    expectedQty: 5,
    foundQty: 5,
    location: "Aisle A04 → Rack C → Bin 12",
    binCode: "A04-C-12",
    status: "Pending",
    imageUrl: "https://images.unsplash.com/photo-1544816155-12df9643f363?w=300&auto=format&fit=crop&q=80",
    description: "High durability nylon braided 100W USB-C PD cable."
  },
  {
    orderId: "ORD-785002",
    sku: "SKU-77821",
    productName: "Mechanical Gaming Keyboard - Tactile Switches",
    category: "Peripherals",
    expectedQty: 2,
    foundQty: 2,
    location: "Aisle B11 → Rack A → Bin 03",
    binCode: "B11-A-03",
    status: "Pending",
    imageUrl: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=300&auto=format&fit=crop&q=80",
    description: "RGB backlit mechanical keyboard with hot-swappable switches."
  },
  {
    orderId: "ORD-785119",
    sku: "SKU-33210",
    productName: "Ergonomic Wireless Optical Mouse",
    category: "Peripherals",
    expectedQty: 4,
    foundQty: 4,
    location: "Aisle C02 → Rack B → Bin 09",
    binCode: "C02-B-09",
    status: "Pending",
    imageUrl: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=300&auto=format&fit=crop&q=80",
    description: "Precision wireless mouse with adjustable DPI and silent click."
  }
];

export const INITIAL_EXCEPTIONS = [
  {
    id: "EXC-9041",
    timestamp: "10:14 AM",
    orderId: "ORD-784521",
    sku: "WH-45892",
    item: "Wireless Headphones",
    type: "Quantity Mismatch",
    expected: 3,
    found: 2,
    difference: -1,
    location: "A12-B-07",
    status: "Pending",
    aiAnalysis: "Physical inventory (2 units) does not match system inventory record (3 units).",
    likelyCause: "Recent unrecorded stock movement or miscount during morning replenishment cycle.",
    recommendedSteps: [
      "Re-scan bin barcode A12-B-07 to confirm system location.",
      "Check adjacent bin A12-B-08 for misplaced unit.",
      "Confirm physical quantity present in bin.",
      "Record shortage of 1 unit in system.",
      "Escalate inventory discrepancy to Area Manager if unresolved."
    ]
  },
  {
    id: "EXC-9038",
    timestamp: "09:42 AM",
    orderId: "ORD-784102",
    sku: "SKU-99412",
    item: "Smart Fitness Watch",
    type: "Quantity Mismatch",
    expected: 2,
    found: 2,
    difference: 0,
    location: "A08-A-01",
    status: "Resolved",
    aiAnalysis: "Unit was tucked behind rear divider in bin A08-A-01.",
    likelyCause: "Depth overflow during stocking.",
    recommendedSteps: ["Check bin rear space", "Retrieve hidden unit", "Confirm pick"]
  },
  {
    id: "EXC-9025",
    timestamp: "08:15 AM",
    orderId: "ORD-783991",
    sku: "SKU-44102",
    item: "USB Hub 7-Port",
    type: "Barcode Scan Issue",
    expected: 1,
    found: 1,
    difference: 0,
    location: "B04-D-15",
    status: "Resolved",
    aiAnalysis: "Primary barcode label smudged.",
    likelyCause: "Label printer head wear.",
    recommendedSteps: ["Manual SKU entry via keypad", "Flag bin for label re-print"]
  }
];

export const AI_INSIGHTS_DATA = {
  exceptionsAssisted: 28,
  issuesResolved: 23,
  avgResolutionTimeSec: 42,
  escalations: 5,
  resolutionRatePercent: 82,
  exceptionTypes: [
    { name: "Missing Item", percentage: 35, count: 10, color: "#3B82F6" },
    { name: "Quantity Mismatch", percentage: 30, count: 9, color: "#06B6D4" },
    { name: "Wrong Item", percentage: 15, count: 4, color: "#8B5CF6" },
    { name: "Barcode Issue", percentage: 12, count: 3, color: "#F59E0B" },
    { name: "Damaged Item", percentage: 8, count: 2, color: "#EF4444" },
  ]
};

export const MOCK_SOPS = {
  "Quantity Mismatch": {
    code: "SOP-INV-204",
    title: "Standard Operating Procedure: Quantity Mismatch in Pick Bin",
    steps: [
      "Do NOT force complete the pick with unconfirmed numbers.",
      "Perform a 360-degree check of the pick bin, including rear corners and upper dividers.",
      "Check adjacent bins (left, right, and row directly below).",
      "If item is confirmed missing, log exact physical quantity found.",
      "System will automatically trigger an inventory audit task for Cycle Counters."
    ]
  },
  "Item Missing": {
    code: "SOP-INV-101",
    title: "Standard Operating Procedure: Zero Inventory / Item Missing",
    steps: [
      "Verify bin address plate matches RF terminal display.",
      "Scan bin barcode to validate correct pick location.",
      "Inspect surrounding bins in same rack tier.",
      "Log 'Item Missing' exception in PickAssist AI.",
      "Reroute pick request to reserve stock buffer zone."
    ]
  },
  "Barcode Issue": {
    code: "SOP-DEV-302",
    title: "Standard Operating Procedure: Unreadable Barcode / Scan Failure",
    steps: [
      "Ensure scanner lens is clean and angled 45 degrees to barcode.",
      "Check if secondary UPC/EAN code is available on packaging.",
      "Use manual keypad entry on RF unit using SKU string.",
      "Apply yellow 'Re-label Required' sticker to bin.",
      "Complete pick and alert Quality Tech."
    ]
  },
  "Damaged Item": {
    code: "SOP-QA-409",
    title: "Standard Operating Procedure: Damaged Product Handling",
    steps: [
      "Do NOT place damaged goods into customer tote/trolley.",
      "Place item into designated 'Damaged Hold' bin at end of aisle.",
      "Select 'Damaged Item' exception in operator assistant.",
      "System will assign replacement pick from nearest alternate bin.",
      "Notify Problem Solve desk."
    ]
  },
  "Wrong Item": {
    code: "SOP-INV-210",
    title: "Standard Operating Procedure: Bin Mix / Wrong Item in Location",
    steps: [
      "Do NOT scan incorrect SKU packaging.",
      "Check if correct item is hidden underneath wrong stock.",
      "If bin contains wrong product line entirely, flag as 'Bin Contaminated'.",
      "Submit exception to generate replenishment transfer.",
      "Place mislocated item into aisle return tote."
    ]
  },
  "Location Problem": {
    code: "SOP-LOC-501",
    title: "Standard Operating Procedure: Location Mismatch & Access Blocking",
    steps: [
      "Verify aisle and rack signage against terminal instructions.",
      "If shelf height or safety netting prevents physical access, halt pick.",
      "Report location safety exception via assistant.",
      "Wait for aisle coordinator or safety supervisor clearance."
    ]
  }
};
