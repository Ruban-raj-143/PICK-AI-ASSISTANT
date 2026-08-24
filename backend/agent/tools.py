"""
PickAssist AI - Deterministic Mock Tools (Backend)
These tools query simulated WMS databases. They NEVER use an LLM to invent values.
"""

def get_order_details(order_id: str = "ORD-784521") -> dict:
    return {
        "evidence_id": "ORD-9021",
        "source": "Order Management System (OMS)",
        "type": "order",
        "data": {
            "order_id": order_id,
            "sku": "WH-45892",
            "requested_quantity": 3
        }
    }

def get_inventory(sku: str = "WH-45892", location: str = "A12-B-07") -> dict:
    return {
        "evidence_id": "INV-1024",
        "source": "Inventory System",
        "type": "inventory",
        "data": {
            "sku": sku,
            "location": location,
            "system_quantity": 3
        }
    }

def get_item_location(sku: str = "WH-45892") -> dict:
    return {
        "evidence_id": "LOC-7712",
        "source": "Warehouse Mapping Engine",
        "type": "location",
        "data": {
            "sku": sku,
            "primary_bin": "A12-B-07"
        }
    }

def get_pick_history(sku: str = "WH-45892", location: str = "A12-B-07") -> dict:
    return {
        "evidence_id": "PH-1025",
        "source": "Pick History",
        "type": "history",
        "data": {
            "recent_activity": "1 unit recently allocated 14 mins ago"
        }
    }

def search_sop(exception_type: str = "QUANTITY_MISMATCH") -> dict:
    return {
        "evidence_id": "SOP-1026",
        "source": "SOP Knowledge Base",
        "type": "procedure",
        "data": {
            "procedure": "Quantity Mismatch Resolution Protocol",
            "steps": [
                "Re-scan bin barcode A12-B-07",
                "Check adjacent location A12-B-08",
                "Record shortage if unresolved"
            ]
        }
    }

def create_exception(exception_type: str, details: dict) -> dict:
    return {
        "evidence_id": "EXC-20481",
        "source": "Exception System",
        "type": "ticket",
        "data": {
            "exception_id": "EXC-20481",
            "status": "Created"
        }
    }
