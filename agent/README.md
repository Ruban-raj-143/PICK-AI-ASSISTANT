# PickAssist AI — Agent Graph Implementation

This directory contains the Python state definition and deterministic tool implementations for the PickAssist AI agent.

## Structure
- `graph/state.py`: Explicit Python `AgentState` TypedDict definition.
- `tools/mock_tools.py`: Python reference implementations for deterministic read/write tools.
- `prompts/`: System instructions for LLM decision classification.
- `state/`: State persistence schema.

## Key Principles
1. Read-only deterministic tool execution before LLM decision.
2. LangGraph `interrupt()` checkpoint before state mutation.
3. Zero hallucination during tool failure.
