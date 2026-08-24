import json
import csv
import random
import datetime

# 1. Warehouse SKUs Dataset
CATEGORIES = {
  "Electronics": [
    ("WH-45892", "Wireless Noise-Canceling Headphones", "7829103941"),
    ("SKU-10293", "Braided Fast-Charging USB-C Cable (2m)", "7829103942"),
    ("SKU-77821", "Mechanical Gaming Keyboard - Tactile Switches", "7829103943"),
    ("SKU-33210", "Ergonomic Wireless Optical Mouse", "7829103944"),
    ("SKU-99412", "Smart Fitness Watch with Heart Rate Monitor", "7829103945"),
    ("SKU-44102", "7-Port Powered USB 3.0 Hub", "7829103946"),
    ("SKU-55109", "1080p HD Webcam with Dual Microphones", "7829103947"),
    ("SKU-66201", "Portable Bluetooth Speaker (Waterproof)", "7829103948")
  ],
  "Accessories": [
    ("SKU-11002", "Laptop Cooling Pad with 5 Quiet Fans", "7829103949"),
    ("SKU-22104", "Heavy-Duty Monitor Desk Mount Arm", "7829103950"),
    ("SKU-33405", "Anti-Glare Screen Protector (15.6 inch)", "7829103951"),
    ("SKU-44506", "Neoprene Laptop Sleeve Case", "7829103952")
  ],
  "Peripherals": [
    ("SKU-55607", "XL Extended Gaming Mouse Pad (Stitched Edges)", "7829103953"),
    ("SKU-66708", "USB Condenser Microphone with Pop Filter", "7829103954"),
    ("SKU-77809", "Noise-Isolating Earbuds with Mic", "7829103955")
  ]
}

AISLES = ["A01", "A02", "A04", "A08", "A12", "B02", "B04", "B11", "C02", "C09"]
RACKS = ["Rack A", "Rack B", "Rack C", "Rack D"]
BINS = [f"Bin {i:02d}" for i in range(1, 21)]

inventory_dataset = []
for category, items in CATEGORIES.items():
    for sku, name, ean in items:
        aisle = random.choice(AISLES)
        rack = random.choice(RACKS)
        bin_no = random.choice(BINS)
        bin_code = f"{aisle}-{rack[-1]}-{bin_no.split()[-1]}"
        
        inventory_dataset.append({
            "sku": sku,
            "product_name": name,
            "category": category,
            "barcode_ean": ean,
            "primary_location": f"Aisle {aisle} → {rack} → {bin_no}",
            "bin_code": bin_code,
            "system_quantity": random.randint(2, 25),
            "reserve_buffer_zone_b": random.randint(15, 100),
            "unit_price_usd": round(random.uniform(15.99, 199.99), 2),
            "replenishment_status": "Active",
            "last_cycle_count": "2026-08-24 05:45:00"
        })

with open("dataset/warehouse_inventory.json", "w") as f:
    json.dump(inventory_dataset, f, indent=2)

# 2. Pick Exception Logs Dataset (150 Synthetic Records)
EXCEPTION_TYPES = [
    "QUANTITY_MISMATCH",
    "MISSING_ITEM",
    "WRONG_ITEM",
    "BARCODE_ISSUE",
    "DAMAGED_ITEM",
    "LOCATION_PROBLEM"
]

STATUSES = ["Resolved", "Shortage Logged", "Escalated", "Pending"]
OPERATORS = [f"OP-{i:04d}" for i in range(1040, 1055)]
STATIONS = [f"P-{i:02d}" for i in range(1, 12)]

exceptions_dataset = []
start_time = datetime.datetime.now() - datetime.timedelta(days=7)

for i in range(1, 151):
    rec_time = start_time + datetime.timedelta(minutes=random.randint(10, 10000))
    inv_item = random.choice(inventory_dataset)
    exc_type = random.choice(EXCEPTION_TYPES)
    
    expected_qty = inv_item["system_quantity"]
    if exc_type == "QUANTITY_MISMATCH":
        found_qty = max(0, expected_qty - random.randint(1, 3))
    elif exc_type == "MISSING_ITEM":
        found_qty = 0
    else:
        found_qty = expected_qty

    diff = found_qty - expected_qty
    
    exceptions_dataset.append({
        "exception_id": f"EXC-{20000 + i}",
        "timestamp": rec_time.strftime("%Y-%m-%d %H:%M:%S"),
        "operator_id": random.choice(OPERATORS),
        "station_id": random.choice(STATIONS),
        "order_id": f"ORD-{784000 + random.randint(1, 999)}",
        "sku": inv_item["sku"],
        "product_name": inv_item["product_name"],
        "category": inv_item["category"],
        "bin_code": inv_item["bin_code"],
        "location": inv_item["primary_location"],
        "exception_type": exc_type,
        "expected_quantity": expected_qty,
        "physical_found_quantity": found_qty,
        "variance": diff,
        "status": random.choice(STATUSES),
        "ai_assisted": True,
        "resolution_time_sec": random.randint(25, 80)
    })

with open("dataset/pick_exceptions.json", "w") as f:
    json.dump(exceptions_dataset, f, indent=2)

# Write CSV format
csv_keys = exceptions_dataset[0].keys()
with open("dataset/pick_exceptions.csv", "w", newline="") as f:
    dict_writer = csv.DictWriter(f, fieldnames=csv_keys)
    dict_writer.writeheader()
    dict_writer.writerows(exceptions_dataset)

# 3. SOP Knowledge Base Dataset
sop_dataset = [
  {
    "code": "SOP-INV-204",
    "category": "QUANTITY_MISMATCH",
    "title": "Quantity Mismatch in Pick Bin Protocol",
    "steps": [
      "Re-scan bin barcode plate to confirm exact system location.",
      "Check adjacent bins (left, right, tier directly below).",
      "Confirm physical quantity present in bin.",
      "Log exact physical quantity found in system.",
      "Dispatch automated cycle count task."
    ]
  },
  {
    "code": "SOP-INV-101",
    "category": "MISSING_ITEM",
    "title": "Zero Inventory / Missing Item Protocol",
    "steps": [
      "Verify bin address plate on shelf matches terminal display.",
      "Inspect surrounding bins for displaced product.",
      "Log 'Item Missing' exception in PickAssist AI.",
      "Trigger reserve stock buffer transfer."
    ]
  },
  {
    "code": "SOP-DEV-302",
    "category": "BARCODE_ISSUE",
    "title": "Unreadable Barcode / Scanner Scan Failure",
    "steps": [
      "Ensure scanner optical lens is clean.",
      "Scan secondary UPC barcode on package.",
      "Perform manual keypad entry of SKU.",
      "Apply yellow 'Re-label Required' sticker to bin."
    ]
  },
  {
    "code": "SOP-QA-409",
    "category": "DAMAGED_ITEM",
    "title": "Damaged Packaging & Product Protocol",
    "steps": [
      "Do NOT place damaged item into pick tote.",
      "Place item into aisle Damage Hold bin.",
      "Log 'Damaged Item' exception in operator assistant.",
      "System will assign replacement pick from alternate bin."
    ]
  },
  {
    "code": "SOP-INV-210",
    "category": "WRONG_ITEM",
    "title": "Bin Mix / Wrong Product Line Protocol",
    "steps": [
      "Do NOT scan incorrect packaging SKU.",
      "Check if correct item is hidden underneath wrong stock.",
      "Flag bin as 'Bin Contaminated'.",
      "Place mislocated item into aisle return tote."
    ]
  }
]

with open("dataset/sop_knowledge_base.json", "w") as f:
    json.dump(sop_dataset, f, indent=2)

print("Warehouse Datasets generated successfully!")
