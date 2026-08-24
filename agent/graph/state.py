"""
PickAssist AI - LangGraph State Definition Reference (Python)
Defines the explicit TypedDict AgentState used in LangGraph orchestration.
"""

from typing import TypedDict, List, Dict, Any, Optional

class AgentState(TypedDict):
    operator_id: str
    station_id: str
    order_id: str
    sku: str
    expected_quantity: int
    physical_quantity: int
    location: str
    exception_type: str
    operator_message: str
    evidence: List[Dict[str, Any]]
    evidence_sources: List[str]
    tool_results: List[Dict[str, Any]]
    llm_decision: Optional[Dict[str, Any]]
    recommended_action: Optional[str]
    action_status: str  # IDLE | INVESTIGATING | PENDING_CONFIRMATION | EXECUTED | REJECTED | FAILED
    operator_confirmation: Optional[str]  # CONFIRMED | REJECTED
    error_state: Optional[Dict[str, Any]]
    retry_count: int
    provider: str  # "Mock / Not Connected"
    model: str  # "Not Connected"
    run_id: str
    timestamp: str
    latency_ms: int
    is_demo_data: bool
