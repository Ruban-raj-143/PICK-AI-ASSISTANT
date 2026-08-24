import React, { useState } from 'react';
import { AlertTriangle, RefreshCw, ShieldAlert, FileText, ArrowLeft, CheckCircle2 } from 'lucide-react';
import AmazonDisclaimerBanner from '../AmazonDisclaimerBanner';
import ProviderMetadataPanel from '../ProviderMetadataPanel';

export default function FailureRecoveryPage({ 
  agentState, 
  onRetryTool, 
  onUseAvailableEvidence, 
  onEscalate,
  onBackToPicking 
}) {
  const [statusMsg, setStatusMsg] = useState(null);

  const handleAction = async (type, fn) => {
    setStatusMsg(`Processing recovery option: ${type}...`);
    const res = await fn();
    setTimeout(() => {
      setStatusMsg(null);
    }, 1500);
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
              Failure State & Safe Recovery
            </h1>
            <p className="text-xs text-slate-400">
              Graceful fault-tolerant agent handling without hallucination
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

      {/* Failure Status Card */}
      <div className="glass-card rounded-2xl border border-rose-500/50 p-6 sm:p-8 space-y-6 shadow-2xl relative">
        
        {statusMsg && (
          <div className="bg-cyan-600 text-white font-bold text-xs px-4 py-2 rounded-lg shadow-lg flex items-center gap-2 animate-bounce">
            <RefreshCw className="w-4 h-4 animate-spin" /> {statusMsg}
          </div>
        )}

        <div className="flex items-start space-x-4 pb-4 border-b border-slate-800">
          <div className="p-3 bg-rose-500/20 text-rose-400 rounded-xl border border-rose-500/40 shrink-0">
            <AlertTriangle className="w-6 h-6 animate-bounce" />
          </div>
          <div>
            <span className="text-[10px] bg-rose-500/10 text-rose-400 border border-rose-500/30 px-2 py-0.5 rounded font-mono font-bold uppercase">
              503 SERVICE UNAVAILABLE
            </span>
            <h2 className="text-lg font-extrabold text-white mt-1">
              ⚠ Inventory Service Unavailable
            </h2>
            <p className="text-xs text-slate-300 mt-1">
              The agent could not verify the latest inventory state. Tool <strong className="font-mono text-cyan-300">get_inventory()</strong> returned connection timeout.
            </p>
          </div>
        </div>

        {/* Safety Boundary Rules Callout */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-4 space-y-2">
          <div className="text-xs font-bold text-slate-300 uppercase tracking-wider">
            Agent Safety Boundaries During Tool Failure:
          </div>
          <ul className="space-y-1.5 text-xs text-slate-300 font-medium">
            <li className="flex items-center gap-2 text-rose-300">
              <span className="w-1.5 h-1.5 rounded-full bg-rose-400"></span>
              <strong>1. Never Invent Evidence:</strong> The agent does NOT fabricate mock stock numbers when critical APIs fail.
            </li>
            <li className="flex items-center gap-2 text-amber-300">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400"></span>
              <strong>2. Prevent Unverified Recommendations:</strong> No high-confidence LLM action is offered without verified facts.
            </li>
            <li className="flex items-center gap-2 text-cyan-300">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
              <strong>3. State Preservation:</strong> Current graph state (`retry_count: {agentState.retry_count}`) is preserved for recovery.
            </li>
          </ul>
        </div>

        {/* Recovery Options Buttons */}
        <div className="space-y-3 pt-2">
          <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">
            Safe Recovery Options:
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <button
              onClick={() => handleAction("Retry Tool", onRetryTool)}
              className="bg-blue-600 hover:bg-blue-500 text-white font-bold py-3.5 px-4 rounded-xl shadow-lg shadow-blue-600/20 text-xs flex items-center justify-center space-x-2 transition-all"
            >
              <RefreshCw className="w-4 h-4" />
              <span>[ Retry Tool ]</span>
            </button>

            <button
              onClick={() => handleAction("Use Available Evidence", onUseAvailableEvidence)}
              className="bg-slate-800 hover:bg-slate-700 text-cyan-300 border border-slate-700 font-bold py-3.5 px-4 rounded-xl text-xs flex items-center justify-center space-x-2 transition-all"
            >
              <FileText className="w-4 h-4 text-cyan-400" />
              <span>[ Use Available Evidence ]</span>
            </button>

            <button
              onClick={() => handleAction("Escalate to Supervisor", onEscalate)}
              className="bg-amber-600/20 hover:bg-amber-600/30 text-amber-300 border border-amber-500/40 font-bold py-3.5 px-4 rounded-xl text-xs flex items-center justify-center space-x-2 transition-all"
            >
              <ShieldAlert className="w-4 h-4 text-amber-400" />
              <span>[ Escalate ]</span>
            </button>
          </div>
        </div>

      </div>

    </div>
  );
}
