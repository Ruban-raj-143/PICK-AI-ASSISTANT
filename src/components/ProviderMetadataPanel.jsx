import React from 'react';
import { Cpu, Server, Activity, Clock, ShieldAlert } from 'lucide-react';

export default function ProviderMetadataPanel({ agentState }) {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-3">
      <div className="flex items-center justify-between text-xs font-bold text-slate-300 border-b border-slate-800 pb-2">
        <span className="flex items-center gap-1.5">
          <Cpu className="w-4 h-4 text-cyan-400" />
          Agent Run Metadata
        </span>
        <span className="bg-amber-500/10 text-amber-400 border border-amber-500/30 text-[10px] px-2 py-0.5 rounded font-mono">
          Prototype Environment
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono">
        <div className="bg-slate-950/80 p-2.5 rounded-lg border border-slate-800">
          <span className="text-[10px] text-slate-400 block font-sans">Provider</span>
          <span className="font-bold text-amber-300">{agentState?.provider || "Mock / Not Connected"}</span>
        </div>

        <div className="bg-slate-950/80 p-2.5 rounded-lg border border-slate-800">
          <span className="text-[10px] text-slate-400 block font-sans">Model</span>
          <span className="font-bold text-amber-300">{agentState?.model || "Not Connected"}</span>
        </div>

        <div className="bg-slate-950/80 p-2.5 rounded-lg border border-slate-800">
          <span className="text-[10px] text-slate-400 block font-sans">Run ID</span>
          <span className="font-bold text-cyan-400">{agentState?.run_id || "PA-DEMO-001"}</span>
        </div>

        <div className="bg-slate-950/80 p-2.5 rounded-lg border border-slate-800">
          <span className="text-[10px] text-slate-400 block font-sans">Latency</span>
          <span className="font-bold text-emerald-400">{agentState?.latency_ms || 420} ms</span>
        </div>
      </div>

      <div className="text-[10px] text-slate-400 flex items-center justify-between pt-1 font-sans">
        <span>Agent Version: <strong>v0.1-demo</strong></span>
        <span>Timestamp: <strong>{agentState?.timestamp || new Date().toLocaleTimeString()}</strong></span>
      </div>
    </div>
  );
}
