/**
 * PickAssist AI - Agent Graph Engine & API Bridge
 * Connects to FastAPI backend (POST /api/agent/assist) and handles LangGraph interrupt() checkpoints.
 * Keeps existing UI/UX completely intact.
 */

import { deterministicTools } from "./deterministicTools";

export function createInitialState(overrides = {}) {
  return {
    operator_id: "OP-1042",
    station_id: "P-07",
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
    provider: "Mock",
    model: "Mock-Demo",
    run_id: `PA-RUN-${Math.floor(1000 + Math.random() * 9000)}`,
    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
    latency_ms: 0,
    is_demo_data: true
  };
}

/**
 * Call Real Backend API: POST /api/agent/assist
 * Falls back to client-side deterministic logic if backend is unreachable.
 */
export async function runAgentInvestigation(state, options = {}) {
  const startTime = performance.now();
  let currentState = { ...state, action_status: "INVESTIGATING", error_state: null };

  // Attempt FastAPI backend connection first
  try {
    const apiPayload = {
      operator_id: currentState.operator_id,
      station_id: currentState.station_id,
      order_id: currentState.order_id,
      sku: currentState.sku,
      operator_message: currentState.operator_message
    };

    const response = await fetch("/api/agent/assist", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(apiPayload)
    });

    if (response.ok) {
      const data = await response.json();
      const endTime = performance.now();
      const totalLatency = Math.round(endTime - startTime) + (data.metadata?.latency_ms || 0);

      const gatheredEvidence = data.evidence.map(e => ({
        evidence_id: e.evidence_id,
        source: e.source,
        timestamp: data.metadata.timestamp || new Date().toLocaleTimeString(),
        data_type: e.type,
        summary: `Evidence [${e.evidence_id}] from ${e.source}`
      }));

      return {
        ...currentState,
        evidence: gatheredEvidence,
        evidence_sources: Array.from(new Set(data.evidence.map(e => e.source))),
        llm_decision: {
          decision_id: data.metadata.run_id,
          classified_exception: data.decision.exception_type,
          observed_facts: data.observed_facts,
          recommended_action: data.decision.recommended_action,
          reasoning: data.decision.reason,
          confidence_score: data.decision.confidence || 0.98,
          timestamp: data.metadata.timestamp
        },
        recommended_action: data.decision.recommended_action,
        action_status: "PENDING_CONFIRMATION", // Halted at Action Boundary interrupt()
        provider: data.metadata.provider || "Mock",
        model: data.metadata.model || "Mock-Demo",
        run_id: data.metadata.run_id || currentState.run_id,
        latency_ms: totalLatency,
        timestamp: data.metadata.timestamp || new Date().toLocaleTimeString()
      };
    }
  } catch (err) {
    console.warn("Backend API unavailable, falling back to local engine:", err);
  }

  // Fallback to deterministic client engine if API fails or isn't running
  try {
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

    const endTime = performance.now();
    return {
      ...currentState,
      evidence: gatheredEvidence,
      evidence_sources: Array.from(new Set(gatheredEvidence.map(e => e.source))),
      tool_results: [orderEv, invEv, historyEv, sopEv],
      llm_decision: {
        decision_id: `DEC-${Date.now()}`,
        classified_exception: currentState.exception_type,
        recommended_action: "CREATE_QUANTITY_MISMATCH_EXCEPTION",
        reasoning: `System stock count is ${invEv.data.system_quantity} while operator physically reported finding ${currentState.physical_quantity}. Variance requires shortage record.`,
        confidence_score: 0.98,
        timestamp: new Date().toLocaleTimeString()
      },
      recommended_action: "CREATE_QUANTITY_MISMATCH_EXCEPTION",
      action_status: "PENDING_CONFIRMATION",
      provider: "Mock",
      model: "Mock-Demo",
      latency_ms: Math.round(endTime - startTime + 150),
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
