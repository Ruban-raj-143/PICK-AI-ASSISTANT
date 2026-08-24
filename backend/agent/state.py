from pydantic import BaseModel, Field
from typing import List, Dict, Any, Optional

class AssistRequest(BaseModel):
    operator_id: str = Field(default="OP-1042")
    station_id: str = Field(default="P-07")
    order_id: str = Field(default="ORD-784521")
    sku: str = Field(default="WH-45892")
    operator_message: str = Field(..., description="Message input from pick operator")

class Decision(BaseModel):
    exception_type: str
    recommended_action: str
    reason: str
    confidence: Optional[float] = 0.98

class FactItem(BaseModel):
    fact: str
    source: str

class EvidenceItem(BaseModel):
    evidence_id: str
    source: str
    type: str

class ActionBoundary(BaseModel):
    requires_operator_confirmation: bool = True
    llm_can_execute_action: bool = False

class AgentMetadata(BaseModel):
    provider: str
    model: str
    run_id: str
    timestamp: Optional[str] = None
    latency_ms: Optional[int] = 0

class AssistResponse(BaseModel):
    decision: Decision
    observed_facts: List[FactItem]
    evidence: List[EvidenceItem]
    action_boundary: ActionBoundary
    metadata: AgentMetadata
