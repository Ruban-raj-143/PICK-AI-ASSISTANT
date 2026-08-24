import { MOCK_SOPS } from "../data/mockData";

export const QUICK_ACTIONS = [
  { id: "missing", label: "Item Missing", icon: "HelpCircle", type: "Item Missing" },
  { id: "quantity", label: "Quantity Mismatch", icon: "Hash", type: "Quantity Mismatch" },
  { id: "wrong", label: "Wrong Item", icon: "XCircle", type: "Wrong Item" },
  { id: "barcode", label: "Barcode Issue", icon: "QrCode", type: "Barcode Issue" },
  { id: "damaged", label: "Damaged Item", icon: "AlertTriangle", type: "Damaged Item" },
  { id: "location", label: "Location Problem", icon: "MapPin", type: "Location Problem" },
];

export const INITIAL_CHAT_MESSAGES = [
  {
    id: "msg-1",
    sender: "user",
    text: "I need help. The system says 3 units are available, but I can only find 2 in the bin.",
    timestamp: "10:14 AM"
  },
  {
    id: "msg-2",
    sender: "ai",
    text: "Understood. This appears to be a quantity mismatch.",
    timestamp: "10:14 AM",
    inventoryCheck: {
      expected: 3,
      found: 2,
      difference: -1,
      sku: "WH-45892",
      bin: "A12-B-07"
    },
    recommendedSteps: [
      "Re-scan the bin barcode.",
      "Check the adjacent bin for the missing unit.",
      "If still unavailable, record a shortage of 1 unit.",
      "Escalate the inventory discrepancy if required."
    ],
    question: "Would you like me to create the exception?",
    actions: ["Create Exception", "Check Inventory", "View SOP"],
    exceptionType: "Quantity Mismatch",
    toolsExecuted: [
      "Tool: check_inventory_db(sku='WH-45892', bin='A12-B-07') => { expected: 3 }",
      "Tool: fetch_sop(sop_id='SOP-INV-204') => Found SOP rules",
      "Tool: evaluate_exception_policy() => Requires shortage record"
    ]
  }
];

export async function processUserMessage(userQuery, activeItem = null) {
  // Simulate network / LLM inference latency
  await new Promise((resolve) => setTimeout(resolve, 600));

  const queryLower = userQuery.toLowerCase();
  const currentSku = activeItem?.sku || "WH-45892";
  const currentBin = activeItem?.binCode || "A12-B-07";
  const expectedQty = activeItem?.expectedQty || 3;

  const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  // 1. Quantity Mismatch
  if (queryLower.includes("quantity") || queryLower.includes("count") || queryLower.includes("only find") || queryLower.includes("shortage") || queryLower.includes("mismatch")) {
    return {
      id: `msg-${Date.now()}`,
      sender: "ai",
      timestamp,
      text: "This is a quantity mismatch. Verify the physical quantity, re-scan the bin, and record the discrepancy if the quantity remains incorrect.",
      inventoryCheck: {
        expected: expectedQty,
        found: expectedQty - 1,
        difference: -1,
        sku: currentSku,
        bin: currentBin
      },
      recommendedSteps: [
        "1. Re-scan the bin barcode.",
        "2. Check the adjacent bin for the missing unit.",
        "3. If still unavailable, record a shortage of 1 unit.",
        "4. Escalate the inventory discrepancy if required."
      ],
      question: "Would you like me to create the exception now?",
      actions: ["Create Exception", "Check Inventory", "View SOP"],
      exceptionType: "Quantity Mismatch",
      toolsExecuted: [
        `Tool: check_inventory_db(sku='${currentSku}', bin='${currentBin}')`,
        "Tool: verify_bin_replenishment_logs() => 1 unit variance pending",
        "Tool: get_sop_guidance(type='Quantity Mismatch')"
      ]
    };
  }

  // 2. Missing Item
  if (queryLower.includes("missing") || queryLower.includes("empty") || queryLower.includes("no item") || queryLower.includes("cannot find") || queryLower.includes("zero")) {
    return {
      id: `msg-${Date.now()}`,
      sender: "ai",
      timestamp,
      text: "Item appears to be missing from the expected location. Please re-scan the bin and check adjacent locations. If unavailable, create a missing-item exception.",
      inventoryCheck: {
        expected: expectedQty,
        found: 0,
        difference: -expectedQty,
        sku: currentSku,
        bin: currentBin
      },
      recommendedSteps: [
        "1. Re-scan the bin barcode plate to confirm correct location.",
        "2. Inspect adjacent bins (left, right, tier below) for displaced stock.",
        "3. Confirm zero physical units available.",
        "4. Log 'Item Missing' exception to trigger automated reserve stock retrieval."
      ],
      question: "Shall I initiate the Zero Inventory / Missing Item workflow?",
      actions: ["Create Exception", "Check Inventory", "View SOP"],
      exceptionType: "Item Missing",
      toolsExecuted: [
        `Tool: check_inventory_db(sku='${currentSku}', bin='${currentBin}')`,
        "Tool: query_reserve_buffer_zone(sku='WH-45892') => 40 units in Zone B",
        "Tool: get_sop_guidance(type='Item Missing')"
      ]
    };
  }

  // 3. Wrong Item
  if (queryLower.includes("wrong") || queryLower.includes("different") || queryLower.includes("incorrect") || queryLower.includes("mix")) {
    return {
      id: `msg-${Date.now()}`,
      sender: "ai",
      timestamp,
      text: "The scanned item does not match the expected SKU. Do not pick the item. Verify the bin label and scan the item again.",
      inventoryCheck: {
        expectedSku: currentSku,
        scannedSku: "UNMATCHED-ITEM",
        bin: currentBin
      },
      recommendedSteps: [
        "1. Do NOT put the incorrect item into your pick tote.",
        "2. Check if the correct SKU is hidden beneath misplaced stock.",
        "3. Re-verify packaging SKU label against terminal display.",
        "4. If bin is contaminated, record exception to alert stock control."
      ],
      question: "Would you like to flag this bin as contaminated?",
      actions: ["Create Exception", "Check Inventory", "View SOP"],
      exceptionType: "Wrong Item",
      toolsExecuted: [
        `Tool: compare_sku(expected='${currentSku}') => SKU Mismatch`,
        "Tool: get_sop_guidance(type='Wrong Item')"
      ]
    };
  }

  // 4. Barcode Issue
  if (queryLower.includes("barcode") || queryLower.includes("scan") || queryLower.includes("unreadable") || queryLower.includes("scanner")) {
    return {
      id: `msg-${Date.now()}`,
      sender: "ai",
      timestamp,
      text: "The barcode may be damaged or unreadable. Try rescanning from another angle. If unsuccessful, follow the barcode exception workflow.",
      recommendedSteps: [
        "1. Clean scanner lens and attempt scanning from a 45° angle.",
        "2. Locate secondary UPC barcode on side of item packaging.",
        "3. If optical scan fails, perform manual keypad entry of SKU.",
        "4. Flag item for re-labeling upon tote drop-off."
      ],
      question: "Do you need manual SKU override or label reprint request?",
      actions: ["Create Exception", "View SOP"],
      exceptionType: "Barcode Issue",
      toolsExecuted: [
        "Tool: diagnostic_scanner_log() => Low contrast read",
        "Tool: fetch_manual_sku_override() => Keypad code active",
        "Tool: get_sop_guidance(type='Barcode Issue')"
      ]
    };
  }

  // 5. Damaged Item
  if (queryLower.includes("damaged") || queryLower.includes("broken") || queryLower.includes("crushed") || queryLower.includes("open")) {
    return {
      id: `msg-${Date.now()}`,
      sender: "ai",
      timestamp,
      text: "Do not pick the damaged item. Record the damage and follow the approved damaged-item workflow.",
      recommendedSteps: [
        "1. Remove item from picking shelf and place into aisle Damage Bin.",
        "2. Record damage details and take quick photo if terminal supports.",
        "3. System will reroute pick order to nearest undamaged stock bin.",
        "4. Continue pick cycle without picking damaged unit."
      ],
      question: "Should I record this unit as damaged and reroute your pick?",
      actions: ["Create Exception", "Check Inventory", "View SOP"],
      exceptionType: "Damaged Item",
      toolsExecuted: [
        "Tool: flag_damaged_unit(sku='WH-45892') => Logged to QA Hold",
        "Tool: reroute_pick_task(sku='WH-45892') => Alternate bin B02-A-04 available",
        "Tool: get_sop_guidance(type='Damaged Item')"
      ]
    };
  }

  // 6. Location Problem
  if (queryLower.includes("location") || queryLower.includes("rack") || queryLower.includes("aisle") || queryLower.includes("blocked") || queryLower.includes("access")) {
    return {
      id: `msg-${Date.now()}`,
      sender: "ai",
      timestamp,
      text: "Location mismatch or access issue detected. Verify the aisle, rack, and bin markers. If blocked or inaccessible, flag a location exception.",
      recommendedSteps: [
        "1. Cross-reference overhead aisle sign with RF terminal (Aisle A12).",
        "2. Inspect rack shelf marker and bin number plate (A12-B-07).",
        "3. If location physical layout is blocked by safety equipment, pause pick.",
        "4. Request location audit or supervisor assist."
      ],
      question: "Would you like me to notify the Station Supervisor?",
      actions: ["Create Exception", "View SOP"],
      exceptionType: "Location Problem",
      toolsExecuted: [
        "Tool: verify_location_coordinates(bin='A12-B-07')",
        "Tool: check_aisle_safety_alerts(aisle='A12') => Clear",
        "Tool: get_sop_guidance(type='Location Problem')"
      ]
    };
  }

  // General fallback
  return {
    id: `msg-${Date.now()}`,
    sender: "ai",
    timestamp,
    text: `I've analyzed your query regarding picking item ${currentSku} at ${currentBin}. Please select an action below or describe specific issues (missing, quantity mismatch, wrong item, barcode scan, damaged item, or location).`,
    recommendedSteps: [
      "1. Verify item SKU and bin label match display.",
      "2. Perform physical count check.",
      "3. Use quick-action buttons for automated exception handling."
    ],
    actions: ["Create Exception", "Check Inventory", "View SOP"],
    exceptionType: "Quantity Mismatch",
    toolsExecuted: [
      `Tool: general_pick_assistant_query(query='${userQuery}')`,
      "Tool: parse_intent() => Warehouse Operator Assistance"
    ]
  };
}
