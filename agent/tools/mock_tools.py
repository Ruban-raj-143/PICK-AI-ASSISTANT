"""
PickAssist AI - Python Reference Deterministic Mock Tools
Emulates backend tools for LangGraph tool invocation.
"""

def get_order_details(order_id: str) -> dict:
    return {
        "evidence_id": "ORD-9021",
        "source": "Order Management System (OMS)",
        "data": {
            "order_id": order_id,
            "sku": "WH-45892",
            "requested_quantity": 3
        }
    }

def get_inventory(sku: str, location: str) -> dict:
    return {
        "evidence_id": "INV-1024",
        "source": "Inventory System (WMS Ledger)",
        "data": {
            "sku": sku,
            "location": location,
            "system_quantity": 3
        }
    }

def search_sop(exception_type: str) -> dict:
    return {
        "evidence_id": "SOP-8821",
        "source": "SOP Knowledge Base (Vector RAG)",
        "data": {
            "sop_code": "SOP-INV-204",
            "procedure": "Quantity Mismatch Resolution"
        }
    }

def create_exception(exception_type: str, details: dict) -> dict:
    return {
        "evidence_id": "EXC-LOG-20481",
        "source": "Exception Dispatch System",
        "data": {
            "exception_id": "EXC-20481",
            "status": "Created"
        }
    }
