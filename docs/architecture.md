# PickAssist AI — System Architecture & Technology Stack

## Proposed System Architecture

```
                 OPERATOR
                     ↓
              PickAssist UI (React / Vite)
                     ↓
              FastAPI Middleware
                     ↓
              LangGraph Agent Graph
                     ↓
          ┌──────────┴──────────┐
          ↓                     ↓
   Deterministic Tools      Graph State
          ↓
   ┌──────┼───────┐
   ↓      ↓       ↓
Inventory Pick   SOP
         History
   └──────┼───────┘
          ↓
      Evidence
          ↓
     ONE LLM DECISION
          ↓
   Recommended Action
          ↓
     ACTION BOUNDARY
          ↓
       interrupt()
          ↓
   Operator Confirmation
       ↓          ↓
   Confirm      Reject
      ↓            ↓
Deterministic    Recovery
   Tool
      ↓
 System Update
```

## Proposed Technology Stack
- **Frontend**: React + Vite + Tailwind CSS + Lucide Icons
- **Backend Middleware**: FastAPI (Python)
- **Agent Orchestration**: LangGraph
- **Vector Database**: Qdrant / FAISS for SOP RAG
- **Relational DB**: PostgreSQL / Amazon Redshift WMS Data Warehouse
- **Observability**: OpenTelemetry + LangSmith for Agent Run Traceability
