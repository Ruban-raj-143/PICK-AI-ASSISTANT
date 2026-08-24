# PickAssist AI — Warehouse & Exception Dataset Suite

This directory contains synthetic warehouse fulfillment and pick exception datasets designed for PickAssist AI, data analysis, model fine-tuning, and RAG evaluation.

---

## 📊 Dataset Files

1. **`warehouse_inventory.json`**:
   - Master inventory catalog of 15+ warehouse SKUs across Electronics, Accessories, and Peripherals.
   - Includes primary bin coordinates (`Aisle A12 → Rack B → Bin 07`), barcode EAN numbers, system stock quantities, reserve buffer counts, and unit prices.

2. **`pick_exceptions.json`**:
   - 150 historical pick exception records.
   - Contains timestamp, operator ID (`OP-1042`), station ID (`P-07`), order ID, SKU, product name, bin code, exception type (`QUANTITY_MISMATCH`, `MISSING_ITEM`, `WRONG_ITEM`, `BARCODE_ISSUE`, `DAMAGED_ITEM`), system vs physical found quantities, variance, status, and resolution latency.

3. **`pick_exceptions.csv`**:
   - Tabular CSV version of the 150 exception records for Pandas, Excel, SQL, and Machine Learning workflows.

4. **`sop_knowledge_base.json`**:
   - Vector RAG Standard Operating Procedures for exception handling across all fulfillment issue types.

---

## 🔌 API Endpoints (FastAPI Backend)

- `GET /api/dataset/inventory` — Returns full inventory catalog.
- `GET /api/dataset/exceptions` — Returns historical exception logs.
- `GET /api/dataset/sops` — Returns SOP knowledge base procedures.
