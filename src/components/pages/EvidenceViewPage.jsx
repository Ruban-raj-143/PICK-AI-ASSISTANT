import React from 'react';
import { FileSearch, Clock, Database, Layers, ArrowRight } from 'lucide-react';
import AmazonDisclaimerBanner from '../AmazonDisclaimerBanner';
import ProviderMetadataPanel from '../ProviderMetadataPanel';

export default function EvidenceViewPage({ agentState, onNavigateTab }) {
  const timelineEvents = [
    {
      time: "10:42:01 AM",
      title: "Operator reported physical quantity = 2",
      source: "Operator Input",
      type: "User Statement",
      evidence_id: "EVD-INPUT-01",
      badgeColor: "bg-blue-500/10 text-blue-400 border-blue-500/30"
    },
    {
      time: "10:42:03 AM",
      title: "Inventory tool returned system quantity = 3",
      source: "Inventory System (WMS Ledger)",
      type: "Stock Ledger Record",
      evidence_id: "INV-1024",
      badgeColor: "bg-cyan-500/10 text-cyan-400 border-cyan-500/30"
    },
    {
      time: "10:42:04 AM",
      title: "Pick history retrieved: 1 unit allocated 14 min ago",
      source: "Pick Audit History Log",
      type: "RF Audit Trail",
      evidence_id: "HIS-4082",
      badgeColor: "bg-indigo-500/10 text-indigo-400 border-indigo-500/30"
    },
    {
      time: "10:42:05 AM",
      title: "Quantity mismatch SOP-INV-204 retrieved",
      source: "SOP Knowledge Base (Vector RAG)",
      type: "Standard Operating Procedure",
      evidence_id: "SOP-8821",
      badgeColor: "bg-emerald-500/10 text-emerald-400 border-emerald-500/30"
    }
  ];

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-16">
      
      <AmazonDisclaimerBanner />

      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 flex items-center justify-between shadow-xl">
        <div className="flex items-center space-x-3">
          <div className="p-3 bg-emerald-600/20 text-emerald-400 rounded-xl border border-emerald-500/30">
            <FileSearch className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-white">Evidence Provenance Timeline</h1>
            <p className="text-xs text-slate-400">
              Complete deterministic audit log supporting the agent's ONE LLM decision
            </p>
          </div>
        </div>

        <button
          onClick={() => onNavigateTab('checkpoint')}
          className="bg-blue-600 hover:bg-blue-500 text-white font-bold px-4 py-2 rounded-xl text-xs flex items-center gap-1.5 transition-colors"
        >
          <span>Go to Human Checkpoint</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      <ProviderMetadataPanel agentState={agentState} />

      {/* Timeline Section */}
      <div className="glass-card rounded-2xl border border-slate-800 p-6 space-y-6">
        <h3 className="text-base font-bold text-white uppercase tracking-wider pb-3 border-b border-slate-800 flex items-center gap-2">
          <Clock className="w-5 h-5 text-cyan-400" />
          Chronological Investigation Trail
        </h3>

        <div className="relative pl-6 space-y-8 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-800">
          {timelineEvents.map((event, idx) => (
            <div key={idx} className="relative flex items-start space-x-4">
              <div className="absolute -left-6 top-1 w-4 h-4 rounded-full bg-slate-900 border-2 border-cyan-400 flex items-center justify-center">
                <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping"></div>
              </div>

              <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-4 w-full space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-cyan-400 font-bold">
                    {event.time}
                  </span>
                  <span className={`text-[10px] px-2 py-0.5 rounded font-mono border ${event.badgeColor}`}>
                    ID: {event.evidence_id}
                  </span>
                </div>

                <h4 className="text-sm font-bold text-white leading-snug">
                  {event.title}
                </h4>

                <div className="flex items-center justify-between text-xs text-slate-400 pt-1 border-t border-slate-800/60">
                  <span>Source: <strong className="text-slate-200">{event.source}</strong></span>
                  <span>Type: <span className="text-slate-300 font-mono">{event.type}</span></span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
