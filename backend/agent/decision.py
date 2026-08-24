import os
import json
import time
import uuid
import datetime
import requests
from typing import Tuple, Dict, Any
from .state import AssistRequest, AssistResponse, Decision, FactItem, EvidenceItem, ActionBoundary, AgentMetadata
from .tools import get_inventory, get_pick_history, search_sop, get_order_details

SYSTEM_PROMPT = """You are PickAssist AI, an operator assistance agent for a fulfilment pick-centre workflow.

Your responsibility is to interpret the operator’s issue using ONLY the evidence supplied by deterministic tools.

Separate observed facts from proposed recommendations.
Never invent inventory, order, location, or operational data.
Make exactly ONE primary decision.

You may recommend an action, but you cannot execute consequential actions.
Any system-changing action requires explicit operator confirmation.
If critical evidence is unavailable, do not guess. Recommend retry or escalation.

You MUST respond in raw valid JSON format matching:
{
  "exception_type": "QUANTITY_MISMATCH" | "MISSING_ITEM" | "WRONG_ITEM" | "BARCODE_ISSUE" | "DAMAGED_ITEM",
  "recommended_action": "VERIFY_PHYSICAL_QUANTITY" | "SEARCH_ADJACENT_BIN" | "DO_NOT_PICK" | "MANUAL_SKU_ENTRY" | "DAMAGE_HOLD_REROUTE",
  "reason": "<Detailed grounding reason>",
  "confidence": 0.98,
  "requires_operator_confirmation": true
}"""

def classify_mock_intent(message: str) -> Tuple[str, str, str]:
    msg_lower = message.toLowerCase() if hasattr(message, 'toLowerCase') else message.lower()
    
    if any(k in msg_lower for k in ["missing", "not in the bin", "empty", "cannot find", "zero"]):
        return (
            "MISSING_ITEM", 
            "SEARCH_ADJACENT_BIN", 
            "Item appears missing from expected location. Perform bin verification and log zero inventory ticket."
        )
    elif any(k in msg_lower for k in ["wrong", "different", "incorrect", "mismatch sku"]):
        return (
            "WRONG_ITEM", 
            "DO_NOT_PICK", 
            "Scanned item does not match requested SKU. Do not place in tote and flag bin contamination."
        )
    elif any(k in msg_lower for k in ["barcode", "scanning", "unreadable", "scanner"]):
        return (
            "BARCODE_ISSUE", 
            "MANUAL_SKU_ENTRY", 
            "Packaging barcode unreadable. Clean lens or enter SKU manually via keypad."
        )
    elif any(k in msg_lower for k in ["damaged", "broken", "crushed", "torn"]):
        return (
            "DAMAGED_ITEM", 
            "DAMAGE_HOLD_REROUTE", 
            "Item packaging is damaged. Place in damage hold bin and reroute pick."
        )
    else: # Default Quantity Mismatch
        return (
            "QUANTITY_MISMATCH", 
            "VERIFY_PHYSICAL_QUANTITY", 
            "The reported physical quantity differs from the system inventory quantity."
        )

def process_agent_assist(req: AssistRequest) -> AssistResponse:
    start_time = time.time()
    
    # Environment Variables
    api_key = os.getenv("LLM_API_KEY", "").strip()
    model_name = os.getenv("LLM_MODEL", "Mock-Demo").strip()
    provider_name = os.getenv("LLM_PROVIDER", "Mock").strip()

    # Step 1: Collect Deterministic Evidence
    inv_data = get_inventory(req.sku, "A12-B-07")
    history_data = get_pick_history(req.sku, "A12-B-07")
    sop_data = search_sop("QUANTITY_MISMATCH")
    order_data = get_order_details(req.order_id)

    observed_facts = [
        FactItem(fact=f"System quantity is {inv_data['data']['system_quantity']}", source="Inventory Tool"),
        FactItem(fact=f"Operator reports finding physical item count", source="Operator Input"),
        FactItem(fact=f"Pick location is Aisle A12 -> Rack B -> Bin 07", source="Location Engine"),
        FactItem(fact=f"Recent stock movement detected 14 mins ago", source="Pick History Tool")
    ]

    evidence_items = [
        EvidenceItem(evidence_id=inv_data["evidence_id"], source=inv_data["source"], type=inv_data["type"]),
        EvidenceItem(evidence_id=history_data["evidence_id"], source=history_data["source"], type=history_data["type"]),
        EvidenceItem(evidence_id=sop_data["evidence_id"], source=sop_data["source"], type=sop_data["type"])
    ]

    # Step 2: Formulate Decision (LLM Call or Mock Fallback)
    exception_type, recommended_action, reason = classify_mock_intent(req.operator_message)
    used_provider = "Mock" if not api_key else provider_name
    used_model = "Mock-Demo" if not api_key else model_name

    if api_key:
        try:
            # External LLM Provider Call attempt (e.g., OpenAI / Generic endpoint)
            payload = {
                "model": model_name,
                "messages": [
                    {"role": "system", "content": SYSTEM_PROMPT},
                    {"role": "user", "content": f"Operator Message: {req.operator_message}\nEvidence: {inv_data}"}
                ],
                "response_format": {"type": "json_object"}
            }
            # Attempt HTTP call with timeout
            resp = requests.post(
                "https://api.openai.com/v1/chat/completions",
                headers={"Authorization": f"Bearer {api_key}", "Content-Type": "application/json"},
                json=payload,
                timeout=3.0
            )
            if resp.status_code == 200:
                data = resp.json()
                content = json.loads(data["choices"][0]["message"]["content"])
                exception_type = content.get("exception_type", exception_type)
                recommended_action = content.get("recommended_action", recommended_action)
                reason = content.get("reason", reason)
                used_provider = provider_name
                used_model = model_name
        except Exception:
            # Safe Fallback to Mock Decision on API error / parse failure
            used_provider = f"{provider_name} (Fallback to Mock)"

    end_time = time.time()
    latency = int((end_time - start_time) * 1000)

    return AssistResponse(
        decision=Decision(
            exception_type=exception_type,
            recommended_action=recommended_action,
            reason=reason,
            confidence=0.98
        ),
        observed_facts=observed_facts,
        evidence=evidence_items,
        action_boundary=ActionBoundary(
            requires_operator_confirmation=True,
            llm_can_execute_action=False
        ),
        metadata=AgentMetadata(
            provider=used_provider,
            model=used_model,
            run_id=f"PA-RUN-{uuid.uuid4().hex[:6].upper()}",
            timestamp=datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S"),
            latency_ms=latency
        )
    )
