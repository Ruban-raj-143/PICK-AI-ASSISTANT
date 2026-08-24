import React from 'react';
import { 
  Package, 
  CheckCircle2, 
  AlertTriangle, 
  Clock, 
  MapPin, 
  Bot, 
  Layers, 
  Play, 
  ShieldAlert,
  Search,
  ExternalLink
} from 'lucide-react';
import AmazonDisclaimerBanner from '../AmazonDisclaimerBanner';
import ProviderMetadataPanel from '../ProviderMetadataPanel';

export default function OperatorDashboardPage({ 
  agentState, 
  onStartDemoScenario, 
  onTriggerToolFailure, 
  onAskAi, 
  onReportProblem,
  onNavigateTab
}) {
  return (
    <div className="space-y-6 pb-12">
      
      {/* Disclaimer */}
      <AmazonDisclaimerBanner />

      {/* Hero Control Bar & Guided Demo Trigger */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 flex flex-col md:flex-row items-center justify-between gap-4 shadow-xl">
        <div>
          <div className="flex items-center space-x-2">
            <h1 className="text-xl font-extrabold text-white">Pick Station Control Dashboard</h1>
            <span className="bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 text-xs px-2.5 py-0.5 rounded-full font-semibold">
              Live Session
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-0.5">
            Operator: <strong className="text-white">{agentState.operator_id}</strong> • Station: <strong className="text-cyan-400">{agentState.station_id}</strong> • Shift: Morning
          </p>
        </div>

        {/* Action Demo Buttons */}
        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={onStartDemoScenario}
            className="bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-bold px-4 py-2.5 rounded-xl shadow-lg shadow-cyan-500/20 text-xs flex items-center gap-2 transition-all"
          >
            <Play className="w-4 h-4 fill-white" />
            <span>Start Demo Scenario (Quantity Mismatch)</span>
          </button>

          <button
            onClick={onTriggerToolFailure}
            className="bg-amber-600/20 hover:bg-amber-600/30 text-amber-300 border border-amber-500/40 font-bold px-4 py-2.5 rounded-xl text-xs flex items-center gap-2 transition-all"
          >
            <ShieldAlert className="w-4 h-4 text-amber-400" />
            <span>Test Tool Failure</span>
          </button>
        </div>
      </div>

      {/* Provider Metadata */}
      <ProviderMetadataPanel agentState={agentState} />

      {/* Main Pick Card */}
      <div className="glass-card rounded-2xl border border-slate-700/60 p-6 shadow-2xl relative">
        <div className="flex items-center justify-between pb-4 border-b border-slate-800">
          <div className="flex items-center space-x-3">
            <span className="px-3 py-1 bg-blue-600/20 border border-blue-500/40 text-blue-400 text-xs font-bold rounded-lg uppercase tracking-wider">
              ACTIVE PICK ORDER
            </span>
            <span className="text-slate-300 font-mono text-sm">Order: <strong className="text-white">{agentState.order_id}</strong></span>
          </div>
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-amber-500/10 text-amber-400 border border-amber-500/30">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400 mr-2 animate-pulse"></span>
            Picking in Progress
          </span>
        </div>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          
          <div className="md:col-span-4 flex justify-center">
            <div className="w-44 h-44 rounded-2xl overflow-hidden bg-slate-900 border border-slate-700 p-2 flex items-center justify-center shadow-lg">
              <img 
                src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&auto=format&fit=crop&q=80" 
                alt="Wireless Headphones"
                className="object-cover w-full h-full rounded-xl"
              />
            </div>
          </div>

          <div className="md:col-span-8 space-y-4">
            <div>
              <h2 className="text-2xl font-black text-white">Wireless Noise-Canceling Headphones</h2>
              <div className="flex items-center space-x-3 mt-1 text-xs">
                <span className="text-slate-400">SKU: <strong className="text-cyan-400 font-mono text-sm">{agentState.sku}</strong></span>
                <span className="text-slate-600">•</span>
                <span className="text-slate-400">Category: <span className="text-slate-200">Electronics</span></span>
              </div>
            </div>

            <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-4 flex flex-wrap items-center justify-between gap-4 font-mono">
              <div className="flex items-center space-x-3">
                <div className="p-2.5 bg-blue-600/20 text-blue-400 rounded-lg border border-blue-500/30">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[10px] uppercase text-slate-400 font-sans font-bold">Pick Bin Address</div>
                  <div className="text-base font-black text-white">{agentState.location}</div>
                </div>
              </div>

              <div className="text-right border-l border-slate-800 pl-4 font-sans">
                <div className="text-[10px] uppercase text-slate-400 font-bold">Expected Qty</div>
                <div className="text-2xl font-black text-cyan-400 font-mono">{agentState.expected_quantity} <span className="text-xs text-slate-400 font-normal">units</span></div>
              </div>
            </div>

            <div className="pt-2 grid grid-cols-1 sm:grid-cols-3 gap-3">
              <button
                onClick={() => onNavigateTab('assistant')}
                className="w-full bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-bold py-3 px-4 rounded-xl shadow-lg shadow-cyan-500/20 transition-all flex items-center justify-center space-x-2 text-xs"
              >
                <Bot className="w-4 h-4 animate-bounce" />
                <span>Ask AI Assistant</span>
              </button>

              <button
                onClick={onReportProblem}
                className="w-full bg-amber-600/20 hover:bg-amber-600/30 text-amber-300 border border-amber-500/40 font-bold py-3 px-4 rounded-xl transition-all flex items-center justify-center space-x-2 text-xs"
              >
                <AlertTriangle className="w-4 h-4 text-amber-400" />
                <span>Report Problem</span>
              </button>

              <button
                onClick={() => alert("Pick confirmed for 3 units!")}
                className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3 px-4 rounded-xl shadow-lg shadow-emerald-600/20 transition-all flex items-center justify-center space-x-2 text-xs"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Confirm Pick</span>
              </button>
            </div>

          </div>

        </div>
      </div>

    </div>
  );
}
