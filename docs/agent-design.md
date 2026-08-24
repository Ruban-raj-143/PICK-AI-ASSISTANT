# PickAssist AI — Agent Graph & Safety Boundary Design

## Core Agent Philosophy
1. **Evidence Grounding**: The LLM does NOT invent warehouse facts. All inventory numbers and order specs come from deterministic tools.
2. **Strict Separation of Observed Facts vs Proposed Design**: Observed facts (system qty = 3, physical qty = 2) are separated from agent recommendations.
3. **ONE LLM Decision**: The LLM classifies the issue and recommends exactly ONE next action.
4. **Explicit Action Boundary (`interrupt()`)**: State-changing actions (`create_exception`) NEVER execute automatically. They pause for human operator confirmation.
5. **Graceful Fault Recovery**: If a tool fails (e.g. 503 Inventory Service Unavailable), the agent preserves state, refrains from hallucination, and offers recovery options (Retry, Use Available Evidence, Escalate).

## Agent State Schema
```json
{
  "operator_id": "OP-1042",
  "station_id": "Pick Station P-07",
  "order_id": "ORD-784521",
  "sku": "WH-45892",
  "expected_quantity": 3,
  "physical_quantity": 2,
  "location": "A12-B-07",
  "exception_type": "QUANTITY_MISMATCH",
  "operator_message": "I found only 2 items, but the system says 3.",
  "evidence": [],
  "evidence_sources": [],
  "tool_results": [],
  "llm_decision": null,
  "recommended_action": null,
  "action_status": "PENDING_CONFIRMATION",
  "operator_confirmation": null,
  "error_state": null,
  "retry_count": 0,
  "provider": "Mock / Not Connected",
  "model": "Not Connected",
  "run_id": "PA-DEMO-001",
  "timestamp": "10:42:18 AM",
  "latency_ms": 420
}
```
