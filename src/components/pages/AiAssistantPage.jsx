import React from 'react';
import { Bot, User, ArrowRight, ShieldAlert, FileText, Database, Sparkles, Terminal } from 'lucide-react';
import AmazonDisclaimerBanner from '../AmazonDisclaimerBanner';
import EvidenceProvenancePanel from '../EvidenceProvenancePanel';
import ActionBoundaryBanner from '../ActionBoundaryBanner';
import ProviderMetadataPanel from '../ProviderMetadataPanel';

export default function AiAssistantPage({ 
  agentState, 
  onReviewProposedAction,
  onNavigateTab
}) {
  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-16">
      
      <AmazonDisclaimerBanner />

      {/* Header */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 flex items-center justify-between shadow-xl">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-600 to-blue-600 flex items-center justify-center text-white shadow-lg shadow-cyan-500/20">
            <Bot className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-white">PickAssist AI Assistant</h1>
            <p className="text-xs text-slate-400">
              Evidence-Grounded Operator Copilot • Context: Order <span className="font-mono text-cyan-400">{agentState.order_id}</span> ({agentState.sku})
            </p>
          </div>
        </div>

        <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-xs px-3 py-1 rounded-full font-semibold flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
          AI Agent Ready
        </span>
      </div>

      <ProviderMetadataPanel agentState={agentState} />

      {/* Chat Conversation & Evidence Investigation Stream */}
      <div className="space-y-6">
        
        {/* User Message */}
        <div className="flex justify-end">
          <div className="flex items-start space-x-2.5 max-w-xl">
            <div className="bg-blue-600 text-white rounded-2xl rounded-tr-none px-4 py-3 shadow-lg text-sm font-medium">
              <p>"{agentState.operator_message}"</p>
              <div className="text-[10px] text-blue-200 mt-1 text-right font-mono">
                {agentState.timestamp}
              </div>
            </div>
            <div className="w-8 h-8 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-300 shrink-0">
              <User className="w-4 h-4" />
            </div>
          </div>
        </div>

        {/* AI Agent Response Card */}
        <div className="flex justify-start">
          <div className="flex items-start space-x-3 w-full">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-cyan-600 to-blue-600 flex items-center justify-center text-white shrink-0 shadow-md shadow-cyan-500/20 mt-1">
              <Bot className="w-5 h-5" />
            </div>

            <div className="glass-card rounded-2xl rounded-tl-none border border-slate-800 p-6 space-y-6 w-full shadow-2xl">
              
              <div className="text-base font-semibold text-white leading-relaxed">
                Understood. I identified a <span className="text-amber-400 font-bold">Quantity Mismatch</span> exception for SKU <span className="font-mono text-cyan-400">{agentState.sku}</span> at bin location <span className="font-mono text-slate-200">{agentState.location}</span>.
              </div>

              {/* ONE LLM Decision Box */}
              <div className="bg-slate-900 border border-indigo-500/40 rounded-xl p-4 space-y-2">
                <div className="text-xs font-bold text-indigo-400 uppercase tracking-wider flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4" />
                  ONE LLM Decision
                </div>
                <div className="text-sm font-bold text-white">
                  Classification: <span className="text-amber-400">{agentState.llm_decision?.classified_exception || agentState.exception_type}</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Reason: {agentState.llm_decision?.reasoning || "System quantity is 3 while operator reports finding 2."}
                </p>
              </div>

              {/* Observed Facts vs Proposed Design & Evidence Provenance */}
              <EvidenceProvenancePanel 
                evidenceList={agentState.evidence} 
                llmDecision={agentState.llm_decision}
              />

              {/* Action Boundary Banner */}
              <ActionBoundaryBanner />

              {/* Action Trigger Button */}
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-slate-800">
                <span className="text-xs text-slate-400">
                  Next Step: Proceed to Human Confirmation Checkpoint (`interrupt()`)
                </span>

                <button
                  onClick={onReviewProposedAction}
                  className="w-full sm:w-auto bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-extrabold px-6 py-3.5 rounded-xl shadow-xl shadow-amber-500/20 text-sm flex items-center justify-center space-x-2 transition-all"
                >
                  <span>Review Proposed Action</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
