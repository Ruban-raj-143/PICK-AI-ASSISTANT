import React, { useState } from 'react';
import { ShieldAlert, CheckCircle2, XCircle, ArrowLeft, Code2, Terminal, AlertOctagon } from 'lucide-react';
import AmazonDisclaimerBanner from '../AmazonDisclaimerBanner';
import ActionBoundaryBanner from '../ActionBoundaryBanner';
import ProviderMetadataPanel from '../ProviderMetadataPanel';

export default function HumanCheckpointPage({ 
  agentState, 
  onConfirmAction, 
  onRejectAction,
  onBackToPicking 
}) {
  const [localStatus, setLocalStatus] = useState(agentState.action_status);
  const [resultData, setResultData] = useState(agentState.execution_result || null);

  const handleConfirm = async () => {
    const updated = await onConfirmAction();
    setLocalStatus("EXECUTED");
    setResultData(updated.execution_result);
  };

  const handleReject = async () => {
    const updated = await onRejectAction();
    setLocalStatus("REJECTED");
    setResultData(updated.execution_result);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-16">
      
      <AmazonDisclaimerBanner />

      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <button
            onClick={onBackToPicking}
            className="p-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl transition-colors border border-slate-700"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-2xl font-black text-white flex items-center gap-2">
              LangGraph interrupt() Action Checkpoint
            </h1>
            <p className="text-xs text-slate-400">
              Consequential state-changing tool execution safety gate
            </p>
          </div>
        </div>

        <button
          onClick={onBackToPicking}
          className="text-xs text-slate-400 hover:text-white bg-slate-800 border border-slate-700 px-3 py-2 rounded-lg font-medium transition-colors"
        >
          Back to Dashboard
        </button>
      </div>

      <ProviderMetadataPanel agentState={agentState} />
      <ActionBoundaryBanner />

      {/* Main Checkpoint Card */}
      <div className="glass-card rounded-2xl border border-amber-500/50 p-6 sm:p-8 space-y-6 shadow-2xl relative overflow-hidden">
        
        <div className="flex items-center justify-between pb-4 border-b border-slate-800">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-amber-500/20 text-amber-400 rounded-xl border border-amber-500/40">
              <ShieldAlert className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <span className="text-[10px] bg-amber-500/10 text-amber-400 border border-amber-500/30 px-2 py-0.5 rounded font-mono font-bold uppercase">
                LangGraph interrupt() Checkpoint Active
              </span>
              <h3 className="text-lg font-extrabold text-white mt-0.5">
                ⚠ OPERATOR CONFIRMATION REQUIRED
              </h3>
            </div>
          </div>

          <span className={`text-xs px-3 py-1 rounded-full font-bold uppercase tracking-wider ${
            localStatus === 'EXECUTED'
              ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30'
              : localStatus === 'REJECTED'
              ? 'bg-rose-500/10 text-rose-400 border border-rose-500/30'
              : 'bg-amber-500/10 text-amber-400 border border-amber-500/30 animate-pulse'
          }`}>
            {localStatus}
          </span>
        </div>

        {/* Proposed Action Box */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-3">
          <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">
            Proposed Deterministic Action:
          </div>
          <div className="text-base font-extrabold text-cyan-300 font-mono">
            create_exception(type='QUANTITY_MISMATCH', order='{agentState.order_id}', sku='{agentState.sku}')
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 text-xs font-mono">
            <div className="bg-slate-950 p-2 rounded border border-slate-800">
              <span className="text-[10px] text-slate-400 block font-sans">Expected</span>
              <span className="text-white font-bold">{agentState.expected_quantity}</span>
            </div>
            <div className="bg-slate-950 p-2 rounded border border-slate-800">
              <span className="text-[10px] text-slate-400 block font-sans">Found</span>
              <span className="text-cyan-400 font-bold">{agentState.physical_quantity}</span>
            </div>
            <div className="bg-slate-950 p-2 rounded border border-slate-800">
              <span className="text-[10px] text-slate-400 block font-sans">Difference</span>
              <span className="text-amber-400 font-bold">-1</span>
            </div>
            <div className="bg-slate-950 p-2 rounded border border-slate-800">
              <span className="text-[10px] text-slate-400 block font-sans">Location</span>
              <span className="text-slate-200 font-bold">{agentState.location}</span>
            </div>
          </div>
        </div>

        {/* Post Action Result State (If Confirmed or Rejected) */}
        {localStatus === 'EXECUTED' && (
          <div className="bg-emerald-950/30 border border-emerald-500/50 p-4 rounded-xl space-y-2 animate-fadeIn">
            <div className="flex items-center space-x-2 text-emerald-400 font-bold text-sm">
              <CheckCircle2 className="w-5 h-5" />
              <span>Action Executed Successfully!</span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed font-mono">
              {resultData?.message || "Exception EXC-20481 created successfully in WMS."}
            </p>
          </div>
        )}

        {localStatus === 'REJECTED' && (
          <div className="bg-rose-950/30 border border-rose-500/50 p-4 rounded-xl space-y-2 animate-fadeIn">
            <div className="flex items-center space-x-2 text-rose-400 font-bold text-sm">
              <XCircle className="w-5 h-5" />
              <span>Action Cancelled by Operator</span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              No system-changing action was performed. State remains unmodified.
            </p>
          </div>
        )}

        {/* Decision Buttons */}
        {localStatus === 'PENDING_CONFIRMATION' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <button
              onClick={handleConfirm}
              className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold py-4 px-6 rounded-xl shadow-xl shadow-emerald-600/20 text-sm flex items-center justify-center space-x-2 transition-all"
            >
              <CheckCircle2 className="w-5 h-5" />
              <span>[ CONFIRM ACTION ]</span>
            </button>

            <button
              onClick={handleReject}
              className="w-full bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 font-bold py-4 px-6 rounded-xl text-sm flex items-center justify-center space-x-2 transition-all"
            >
              <XCircle className="w-5 h-5 text-rose-400" />
              <span>[ REJECT / GO BACK ]</span>
            </button>
          </div>
        )}

        {/* LangGraph Interrupt Integration Code Blueprint */}
        <div className="space-y-2 pt-4 border-t border-slate-800">
          <div className="flex items-center justify-between text-xs font-bold text-slate-300">
            <span className="flex items-center gap-1.5">
              <Code2 className="w-4 h-4 text-cyan-400" />
              LangGraph `interrupt()` Production Implementation
            </span>
            <span className="text-slate-500 font-mono">Python / LangGraph</span>
          </div>

          <pre className="bg-slate-950 p-4 rounded-xl border border-slate-800 text-xs font-mono text-cyan-300 overflow-x-auto leading-relaxed">
{`# LANGGRAPH INTERRUPT CHECKPOINT INTEGRATION:
from langgraph.types import interrupt

def action_execution_node(state: AgentState):
    # 1. Evaluate recommendation
    recommendation = state["llm_decision"]["recommended_action"]
    
    # 2. TRIGGER HUMAN-IN-THE-LOOP INTERRUPT
    operator_decision = interrupt({
        "question": "Confirm exception creation?",
        "proposed_action": recommendation,
        "evidence_summary": state["evidence"]
    })
    
    # 3. Resume execution strictly after human approval
    if operator_decision == "CONFIRM":
        return execute_deterministic_tool(recommendation, state)
    else:
        return {"action_status": "REJECTED"}`}
          </pre>
        </div>

      </div>

    </div>
  );
}
