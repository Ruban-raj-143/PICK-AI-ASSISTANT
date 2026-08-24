import React from 'react';
import { Layout, Download, ZoomIn, Sparkles, Layers, ShieldCheck, CheckCircle2 } from 'lucide-react';
import AmazonDisclaimerBanner from '../AmazonDisclaimerBanner';
import ProviderMetadataPanel from '../ProviderMetadataPanel';

export default function UiUxDesignPage({ agentState }) {
  return (
    <div className="max-w-6xl mx-auto space-y-6 pb-16">
      
      <AmazonDisclaimerBanner />

      {/* Header */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xl">
        <div className="flex items-center space-x-3">
          <div className="p-3 bg-gradient-to-tr from-cyan-600 to-blue-600 text-white rounded-xl shadow-lg shadow-cyan-500/20">
            <Layout className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-white flex items-center gap-2">
              PickAssist AI — Master UI/UX System Design Mockup
              <span className="bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 text-xs px-2.5 py-0.5 rounded-full font-semibold">
                8-Section Master Poster
              </span>
            </h1>
            <p className="text-xs text-slate-400">
              End-to-end operator workflow, evidence grounding, LangGraph interrupt() checkpoint, and high-level agent architecture
            </p>
          </div>
        </div>

        <a
          href="/pickassist_ui_ux_design.png"
          download="PickAssist_AI_UI_UX_Design.png"
          className="bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-bold px-4 py-2.5 rounded-xl shadow-lg shadow-cyan-500/20 text-xs flex items-center justify-center space-x-2 transition-all self-start sm:self-auto"
        >
          <Download className="w-4 h-4" />
          <span>Download Master Design Image</span>
        </a>
      </div>

      <ProviderMetadataPanel agentState={agentState} />

      {/* Master Design Display Container */}
      <div className="glass-card rounded-2xl border border-slate-800 p-4 sm:p-6 space-y-4 shadow-2xl relative overflow-hidden">
        
        <div className="flex items-center justify-between pb-3 border-b border-slate-800 text-xs">
          <span className="font-bold text-white flex items-center gap-2">
            <ZoomIn className="w-4 h-4 text-cyan-400" />
            PickAssist AI — Master UI/UX Blueprint (High Resolution)
          </span>
          <span className="text-slate-400 font-mono text-[11px]">
            Format: 8-Section Specification Poster
          </span>
        </div>

        {/* Poster Image */}
        <div className="bg-slate-950 rounded-xl border border-slate-800 p-2 overflow-hidden shadow-2xl flex justify-center group">
          <img 
            src="/pickassist_ui_ux_design.png" 
            alt="PickAssist AI Master UI/UX System Design Mockup" 
            className="w-full h-auto rounded-lg object-contain transition-transform duration-300 group-hover:scale-[1.01]"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs pt-2 font-mono">
          <div className="bg-slate-900 p-3 rounded-xl border border-slate-800">
            <span className="text-[10px] text-slate-400 font-sans uppercase font-bold block">1-3. Workflow Cards</span>
            <span className="text-cyan-300 font-bold">Dashboard • AI Assistant • Evidence View</span>
          </div>
          <div className="bg-slate-900 p-3 rounded-xl border border-slate-800">
            <span className="text-[10px] text-slate-400 font-sans uppercase font-bold block">4-5. Safety & Recovery</span>
            <span className="text-amber-300 font-bold">interrupt() Gate • 503 Fault Recovery</span>
          </div>
          <div className="bg-slate-900 p-3 rounded-xl border border-slate-800">
            <span className="text-[10px] text-slate-400 font-sans uppercase font-bold block">6-7. Agent Topology</span>
            <span className="text-indigo-300 font-bold">LangGraph Nodes • Run Metadata</span>
          </div>
          <div className="bg-slate-900 p-3 rounded-xl border border-slate-800">
            <span className="text-[10px] text-slate-400 font-sans uppercase font-bold block">8. End-to-End Pipeline</span>
            <span className="text-emerald-300 font-bold">Operator Input → WMS Update</span>
          </div>
        </div>

      </div>

    </div>
  );
}
