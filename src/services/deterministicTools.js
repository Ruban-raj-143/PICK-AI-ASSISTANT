/**
 * PickAssist AI - Deterministic Tool Suite
 * These mock tools emulate deterministic backend database queries / WMS APIs.
 * They return structured, deterministic evidence and NEVER use an LLM to invent data.
 */

export const deterministicTools = {
  /**
   * Fetch customer order details
   */
  async get_order_details(orderId = "ORD-784521") {
    await new Promise((r) => setTimeout(r, 120)); // Simulate micro API latency
    if (orderId === "ORD-784521") {
      return {
        evidence_id: "ORD-9021",
        source: "Order Management System (OMS)",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
        data_type: "Order Specification",
        data: {
          order_id: "ORD-784521",
          sku: "WH-45892",
          product_name: "Wireless Noise-Canceling Headphones",
          requested_quantity: 3,
          customer_priority: "Prime Next-Day",
          tote_barcode: "TOTE-9941A"
        }
      };
    }
    return {
      evidence_id: `ORD-${Math.floor(1000 + Math.random() * 9000)}`,
      source: "Order Management System (OMS)",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
      data_type: "Order Specification",
      data: {
        order_id: orderId,
        sku: "SKU-10293",
        product_name: "USB-C Cable",
        requested_quantity: 5,
        tote_barcode: "TOTE-8812B"
      }
    };
  },

  /**
   * Fetch system inventory record for SKU at location
   */
  async get_inventory(sku = "WH-45892", location = "A12-B-07", simulateFailure = false) {
    await new Promise((r) => setTimeout(r, 150));
    
    if (simulateFailure) {
      throw new Error("503 Service Unavailable: WMS Inventory Database connection timeout");
    }

    return {
      evidence_id: "INV-1024",
      source: "Inventory System (WMS Ledger)",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
      data_type: "Stock Ledger Record",
      is_demo_data: true,
      data: {
        sku: sku,
        location: location,
        system_quantity: 3,
        reserve_quantity_zone_b: 42,
        last_counted_at: "05:45 AM",
        cycle_count_status: "Verified Morning Shift"
      }
    };
  },

  /**
   * Fetch recent pick/stock movement history for location
   */
  async get_pick_history(sku = "WH-45892", location = "A12-B-07") {
    await new Promise((r) => setTimeout(r, 100));
    return {
      evidence_id: "HIS-4082",
      source: "Pick Audit History Log",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
      data_type: "RF Terminal Audit Trail",
      is_demo_data: true,
      data: {
        sku: sku,
        location: location,
        recent_activity: "1 unit allocated 14 minutes ago for Order ORD-783990",
        last_operator_scan: "OP-0891 @ 10:00 AM",
        bin_integrity_status: "Unflagged"
      }
    };
  },

  /**
   * Get physical item location coordinates
   */
  async get_item_location(sku = "WH-45892") {
    await new Promise((r) => setTimeout(r, 80));
    return {
      evidence_id: "LOC-7712",
      source: "Warehouse Mapping Engine",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
      data_type: "Spatial Coordinates",
      is_demo_data: true,
      data: {
        sku: sku,
        primary_location: "Aisle A12 → Rack B → Bin 07",
        aisle: "A12",
        rack: "B",
        bin: "07",
        alternate_bin: "A12-B-08 (Adjacent)"
      }
    };
  },

  /**
   * Retrieve Standard Operating Procedure (SOP) documentation
   */
  async search_sop(exceptionType = "QUANTITY_MISMATCH") {
    await new Promise((r) => setTimeout(r, 110));
    const sopMap = {
      QUANTITY_MISMATCH: {
        sop_code: "SOP-INV-204",
        procedure: "Quantity Mismatch Resolution Procedure",
        steps: [
          "Re-scan bin barcode A12-B-07 to confirm system location",
          "Check adjacent location A12-B-08 for misplaced unit",
          "Confirm physical quantity present in bin",
          "Record discrepancy in RF system if unresolved"
        ]
      },
      ITEM_MISSING: {
        sop_code: "SOP-INV-101",
        procedure: "Zero Stock / Missing Item Protocol",
        steps: [
          "Verify bin address plate on shelf",
          "Inspect surrounding tier bins",
          "Log Missing Item exception ticket",
          "Trigger reserve stock buffer transfer"
        ]
      },
      BARCODE_ISSUE: {
        sop_code: "SOP-DEV-302",
        procedure: "Unreadable Barcode Protocol",
        steps: [
          "Clean optical scanner lens",
          "Scan secondary package UPC code",
          "Perform manual keypad entry using SKU code",
          "Flag bin for label re-print"
        ]
      }
    };

    const result = sopMap[exceptionType] || sopMap.QUANTITY_MISMATCH;

    return {
      evidence_id: `SOP-${Math.floor(1000 + Math.random() * 9000)}`,
      source: "SOP Knowledge Base (Vector RAG)",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
      data_type: "Standard Operating Procedure",
      is_demo_data: true,
      data: result
    };
  },

  /**
   * Execute deterministic exception creation after human confirmation
   */
  async create_exception(exceptionType, details) {
    await new Promise((r) => setTimeout(r, 300));
    const exceptionId = `EXC-${Math.floor(20000 + Math.random() * 90000)}`;
    return {
      evidence_id: `EXC-LOG-${Date.now()}`,
      source: "Exception Dispatch System",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
      data_type: "Confirmed Action Record",
      data: {
        exception_id: exceptionId,
        exception_type: exceptionType,
        sku: details.sku || "WH-45892",
        order_id: details.order_id || "ORD-784521",
        expected: details.expected || 3,
        found: details.found || 2,
        difference: (details.found || 2) - (details.expected || 3),
        location: details.location || "A12-B-07",
        status: "Created",
        created_at: new Date().toISOString(),
        operator_confirmation_logged: true
      }
    };
  },

  /**
   * Check status of existing exception ticket
   */
  async get_exception_status(exceptionId = "EXC-20481") {
    await new Promise((r) => setTimeout(r, 90));
    return {
      evidence_id: `STATUS-${exceptionId}`,
      source: "Quality & Problem Solve DB",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
      data_type: "Ticket Status",
      data: {
        exception_id: exceptionId,
        status: "Created & Dispatched to Cycle Counter",
        assigned_agent: "Cycle Counter Team 2",
        priority: "High"
      }
    };
  }
};
