import React from 'react';
import { Database, ShieldCheck, Clock, FileSearch, Sparkles, AlertCircle } from 'lucide-react';

export default function EvidenceProvenancePanel({ evidenceList = [], llmDecision }) {
  return (
    <div className="space-y-6">
      
      {/* Strictly Separated Section 1: OBSERVED FACTS */}
      <div className="glass-card rounded-2xl border border-slate-800 p-5 space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-800">
          <div className="flex items-center space-x-2">
            <Database className="w-5 h-5 text-cyan-400" />
            <h3 className="text-base font-bold text-white uppercase tracking-wider">Observed Facts</h3>
          </div>
          <span className="text-[10px] bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 px-2 py-0.5 rounded font-mono">
            Ground Truth (Deterministic Tools)
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
          <div className="bg-slate-900/90 border border-slate-800 p-3 rounded-xl">
            <span className="text-slate-400 text-[10px] uppercase font-bold block">System Quantity</span>
            <div className="text-xl font-extrabold text-white mt-1">3 units</div>
            <span className="text-[10px] text-slate-500 block mt-1">Source: Inventory System (WMS)</span>
          </div>

          <div className="bg-slate-900/90 border border-slate-800 p-3 rounded-xl">
            <span className="text-slate-400 text-[10px] uppercase font-bold block">Operator Reported Found</span>
            <div className="text-xl font-extrabold text-cyan-400 mt-1">2 units</div>
            <span className="text-[10px] text-slate-500 block mt-1">Source: Operator Input</span>
          </div>

          <div className="bg-slate-900/90 border border-slate-800 p-3 rounded-xl">
            <span className="text-slate-400 text-[10px] uppercase font-bold block">Pick Location</span>
            <div className="text-sm font-mono font-bold text-slate-200 mt-1">A12-B-07</div>
            <span className="text-[10px] text-slate-500 block mt-1">Source: Warehouse Mapping Engine</span>
          </div>
        </div>
      </div>

      {/* Strictly Separated Section 2: PROPOSED DESIGN / RECOMMENDATION */}
      <div className="glass-card rounded-2xl border border-slate-800 p-5 space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-800">
          <div className="flex items-center space-x-2">
            <Sparkles className="w-5 h-5 text-indigo-400" />
            <h3 className="text-base font-bold text-white uppercase tracking-wider">Proposed Design / AI Recommendation</h3>
          </div>
          <span className="text-[10px] bg-indigo-500/10 text-indigo-300 border border-indigo-500/30 px-2 py-0.5 rounded font-mono">
            Agent Reasoning Model
          </span>
        </div>

        <div className="bg-slate-900/90 border border-slate-800 p-4 rounded-xl space-y-2 text-xs">
          <div className="font-bold text-indigo-300 text-sm">
            {llmDecision?.recommended_action || "CREATE_QUANTITY_MISMATCH_EXCEPTION"}
          </div>
          <p className="text-slate-300 leading-relaxed">
            {llmDecision?.reasoning || "System quantity is 3 while operator reports finding 2. Re-scan the bin and check the adjacent location. If the mismatch remains, create a shortage exception."}
          </p>
        </div>
      </div>

      {/* Evidence Provenance Timeline */}
      <div className="glass-card rounded-2xl border border-slate-800 p-5 space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-800">
          <div className="flex items-center space-x-2">
            <FileSearch className="w-5 h-5 text-emerald-400" />
            <h3 className="text-base font-bold text-white uppercase tracking-wider">Evidence Provenance</h3>
          </div>
          <span className="text-[10px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 px-2 py-0.5 rounded font-mono">
            Demo Synthetic Data
          </span>
        </div>

        <div className="space-y-3">
          {evidenceList.map((ev, idx) => (
            <div 
              key={ev.evidence_id || idx}
              className="bg-slate-900/80 border border-slate-800 rounded-xl p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
            >
              <div className="space-y-1">
                <div className="flex items-center space-x-2">
                  <span className="font-mono text-cyan-400 font-bold">[{ev.evidence_id}]</span>
                  <span className="font-bold text-white">{ev.source}</span>
                  <span className="text-[10px] bg-slate-800 text-slate-400 px-2 py-0.5 rounded border border-slate-700 font-mono">
                    {ev.data_type}
                  </span>
                </div>
                <p className="text-slate-300 font-medium">{ev.summary}</p>
              </div>

              <div className="text-[11px] font-mono text-slate-400 shrink-0 self-end sm:self-center">
                Observed at: <span className="text-slate-200">{ev.timestamp}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
