/**
 * PickAssist AI - Agent Graph Engine & LangGraph interrupt() Simulator
 * Implements explicit agent state management, evidence collection, ONE LLM decision,
 * safety action boundary, and LangGraph interrupt() checkpoint.
 */

import { deterministicTools } from "./deterministicTools";

export function createInitialState(overrides = {}) {
  return {
    operator_id: "OP-1042",
    station_id: "Pick Station P-07",
    order_id: overrides.order_id || "ORD-784521",
    sku: overrides.sku || "WH-45892",
    expected_quantity: overrides.expected_quantity ?? 3,
    physical_quantity: overrides.physical_quantity ?? 2,
    location: overrides.location || "A12-B-07",
    exception_type: overrides.exception_type || "QUANTITY_MISMATCH",
    operator_message: overrides.operator_message || "I found only 2 items, but the system says 3.",
    evidence: [],
    evidence_sources: [],
    tool_results: [],
    llm_decision: null,
    recommended_action: null,
    action_status: "IDLE", // IDLE -> INVESTIGATING -> PENDING_CONFIRMATION -> CONFIRMED -> EXECUTED / REJECTED / FAILED
    operator_confirmation: null,
    error_state: null,
    retry_count: 0,
    provider: "Mock / Not Connected",
    model: "Not Connected",
    run_id: `PA-RUN-${Math.floor(1000 + Math.random() * 9000)}`,
    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
    latency_ms: 0,
    is_demo_data: true
  };
}

/**
 * Run Agent Investigation Workflow:
 * 1. Execute Deterministic Tools to gather evidence
 * 2. Formulate ONE LLM Decision based strictly on gathered evidence
 * 3. Pause at Action Boundary (simulate LangGraph interrupt())
 */
export async function runAgentInvestigation(state, options = {}) {
  const startTime = performance.now();
  let currentState = { ...state, action_status: "INVESTIGATING", error_state: null };

  try {
    // STEP 1: Execute Deterministic Tools
    const orderEv = await deterministicTools.get_order_details(currentState.order_id);
    const invEv = await deterministicTools.get_inventory(currentState.sku, currentState.location, options.simulateToolFailure);
    const historyEv = await deterministicTools.get_pick_history(currentState.sku, currentState.location);
    const sopEv = await deterministicTools.search_sop(currentState.exception_type);

    const gatheredEvidence = [
      {
        evidence_id: orderEv.evidence_id,
        source: orderEv.source,
        timestamp: orderEv.timestamp,
        data_type: orderEv.data_type,
        summary: `Requested Qty: ${orderEv.data.requested_quantity} for Order ${orderEv.data.order_id}`
      },
      {
        evidence_id: invEv.evidence_id,
        source: invEv.source,
        timestamp: invEv.timestamp,
        data_type: invEv.data_type,
        summary: `System Stock Quantity: ${invEv.data.system_quantity} at Location ${invEv.data.location}`
      },
      {
        evidence_id: historyEv.evidence_id,
        source: historyEv.source,
        timestamp: historyEv.timestamp,
        data_type: historyEv.data_type,
        summary: historyEv.data.recent_activity
      },
      {
        evidence_id: sopEv.evidence_id,
        source: sopEv.source,
        timestamp: sopEv.timestamp,
        data_type: sopEv.data_type,
        summary: `SOP Code: ${sopEv.data.sop_code} - ${sopEv.data.procedure}`
      }
    ];

    const evidenceSources = Array.from(new Set(gatheredEvidence.map(e => e.source)));

    // STEP 2: ONE Conceptual LLM Decision Step
    // The LLM interprets operator input + evidence, classifies issue, and recommends action.
    const llmDecision = {
      decision_id: `DEC-${Date.now()}`,
      classified_exception: currentState.exception_type,
      observed_facts: {
        system_quantity: invEv.data.system_quantity,
        operator_reported_found: currentState.physical_quantity,
        variance: currentState.physical_quantity - invEv.data.system_quantity,
        location: currentState.location
      },
      recommended_action: "CREATE_QUANTITY_MISMATCH_EXCEPTION",
      recommended_steps: sopEv.data.steps,
      reasoning: `System stock count is ${invEv.data.system_quantity} while operator physically reported finding ${currentState.physical_quantity}. Variance of ${currentState.physical_quantity - invEv.data.system_quantity} unit requires re-scan, adjacent check, and shortage exception logging.`,
      confidence_score: 0.98,
      timestamp: new Date().toLocaleTimeString()
    };

    const endTime = performance.now();
    const latency = Math.round(endTime - startTime + 320); // Add realistic reasoning delay

    // LANGGRAPH_INTERRUPT_CHECKPOINT:
    // In production LangGraph, this is where interrupt() is invoked.
    // The agent halts execution state and waits for human operator confirmation.
    
    return {
      ...currentState,
      evidence: gatheredEvidence,
      evidence_sources: evidenceSources,
      tool_results: [orderEv, invEv, historyEv, sopEv],
      llm_decision: llmDecision,
      recommended_action: llmDecision.recommended_action,
      action_status: "PENDING_CONFIRMATION", // Halted at interrupt() boundary
      latency_ms: latency,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })
    };

  } catch (err) {
    const endTime = performance.now();
    return {
      ...currentState,
      action_status: "FAILED",
      error_state: {
        failed_tool: "get_inventory()",
        error_code: "503_SERVICE_UNAVAILABLE",
        message: err.message || "Deterministic inventory tool execution failed.",
        timestamp: new Date().toLocaleTimeString(),
        recovery_options: ["Retry Tool", "Use Available Evidence", "Escalate to Supervisor"]
      },
      retry_count: currentState.retry_count + 1,
      latency_ms: Math.round(endTime - startTime)
    };
  }
}

/**
 * Handle Operator Confirmation / Rejection at LangGraph interrupt() checkpoint
 */
export async function resumeAfterInterrupt(state, isConfirmed) {
  if (!isConfirmed) {
    return {
      ...state,
      action_status: "REJECTED",
      operator_confirmation: "REJECTED",
      execution_result: {
        message: "Action cancelled by operator. Zero system-changing data mutation occurred.",
        status: "CANCELLED"
      }
    };
  }

  // Operator Approved! Execute deterministic action tool
  const result = await deterministicTools.create_exception(state.exception_type, {
    order_id: state.order_id,
    sku: state.sku,
    expected: state.expected_quantity,
    found: state.physical_quantity,
    location: state.location
  });

  return {
    ...state,
    action_status: "EXECUTED",
    operator_confirmation: "CONFIRMED",
    execution_result: {
      message: `Exception ${result.data.exception_id} created successfully! Dispatched to Cycle Counter team.`,
      exception_id: result.data.exception_id,
      timestamp: result.timestamp,
      result_data: result.data
    }
  };
}
