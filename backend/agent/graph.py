"""
PickAssist AI - Conceptual LangGraph State Graph Topology (Backend)
Provides the LangGraph workflow structure and interrupt() checkpoint hooks.
"""

from typing import Dict, Any
from .state import AssistRequest, AssistResponse
from .decision import process_agent_assist

def run_graph(request_data: dict) -> dict:
    req = AssistRequest(**request_data)
    response = process_agent_assist(req)
    return response.model_dump()
