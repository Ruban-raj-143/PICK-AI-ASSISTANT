import React, { useState } from 'react';
import { 
  AlertOctagon, 
  CheckCircle2, 
  ArrowLeft, 
  Layers, 
  Bot, 
  ShieldAlert, 
  FileCheck, 
  Send,
  HelpCircle,
  Database,
  ExternalLink
} from 'lucide-react';

export default function ExceptionResolutionView({ 
  exception, 
  onResolve, 
  onShortageConfirmed, 
  onEscalate, 
  onBackToPicking 
}) {
  // If no exception passed, fallback to default Quantity Mismatch scenario
  const currentExc = exception || {
    id: "EXC-9041",
    timestamp: "10:14 AM",
    orderId: "ORD-784521",
    sku: "WH-45892",
    item: "Wireless Headphones",
    type: "Quantity Mismatch",
    expected: 3,
    found: 2,
    difference: -1,
    location: "Aisle A12 → Rack B → Bin 07 (A12-B-07)",
    status: "Pending",
    aiAnalysis: "Physical inventory does not match system inventory.",
    likelyCause: "Recent stock movement or inventory discrepancy during morning replenishment.",
    recommendedSteps: [
      "Re-scan bin barcode plate A12-B-07.",
      "Check adjacent location A12-B-08 for displaced stock.",
      "Confirm physical quantity available in bin.",
      "Record shortage of 1 unit in RF system.",
      "Escalate if unresolved with floor supervisor."
    ]
  };

  const [checkedSteps, setCheckedSteps] = useState({});
  const [toastMessage, setToastMessage] = useState(null);

  const toggleStep = (idx) => {
    setCheckedSteps(prev => ({
      ...prev,
      [idx]: !prev[idx]
    }));
  };

  const triggerToast = (msg, actionType) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
      if (actionType === 'resolve') onResolve(currentExc.id);
      if (actionType === 'shortage') onShortageConfirmed(currentExc.id);
      if (actionType === 'escalate') onEscalate(currentExc.id);
      if (actionType === 'back') onBackToPicking();
    }, 1200);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-12">
      
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-20 right-8 bg-cyan-600 text-white font-bold text-sm px-5 py-3 rounded-xl shadow-2xl z-50 flex items-center gap-2 animate-bounce">
          <CheckCircle2 className="w-5 h-5" /> {toastMessage}
        </div>
      )}

      {/* Top Header */}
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
              Exception Resolution
              <span className={`text-xs px-2.5 py-0.5 rounded-full font-bold uppercase tracking-wider ${
                currentExc.status === 'Resolved'
                  ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30'
                  : 'bg-amber-500/10 text-amber-400 border border-amber-500/30'
              }`}>
                {currentExc.status}
              </span>
            </h1>
            <p className="text-xs text-slate-400">
              Discrepancy Ticket: <span className="font-mono text-cyan-400">{currentExc.id}</span> • Created at {currentExc.timestamp}
            </p>
          </div>
        </div>

        <button
          onClick={onBackToPicking}
          className="text-xs text-slate-400 hover:text-white bg-slate-800/80 border border-slate-700 px-3 py-2 rounded-lg font-medium transition-colors hidden sm:block"
        >
          Back to Picking
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Exception Details Card & AI Analysis */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Card 1: Exception Summary */}
          <div className="glass-card rounded-2xl border border-slate-800 p-6 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div className="flex items-center space-x-2">
                <AlertOctagon className="w-5 h-5 text-amber-400" />
                <h3 className="text-base font-bold text-white">Exception Summary</h3>
              </div>
              <span className="text-xs font-mono bg-slate-800 text-slate-300 px-2 py-1 rounded border border-slate-700">
                {currentExc.sku}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-4 text-xs">
              <div>
                <span className="text-slate-400">Exception Type:</span>
                <div className="text-sm font-bold text-amber-400 mt-0.5">{currentExc.type}</div>
              </div>
              <div>
                <span className="text-slate-400">Order Reference:</span>
                <div className="text-sm font-bold text-white font-mono mt-0.5">{currentExc.orderId}</div>
              </div>
              <div>
                <span className="text-slate-400">Item Name:</span>
                <div className="text-sm font-semibold text-slate-200 mt-0.5">{currentExc.item}</div>
              </div>
              <div>
                <span className="text-slate-400">Location:</span>
                <div className="text-sm font-semibold text-cyan-400 font-mono mt-0.5">{currentExc.location}</div>
              </div>
            </div>

            {/* Expected vs Found Metric Box */}
            <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-4 grid grid-cols-3 gap-2 text-center font-mono">
              <div className="p-2 bg-slate-950/60 rounded-lg border border-slate-800">
                <div className="text-[10px] text-slate-400 uppercase">Expected</div>
                <div className="text-2xl font-black text-white">{currentExc.expected}</div>
              </div>

              <div className="p-2 bg-slate-950/60 rounded-lg border border-slate-800">
                <div className="text-[10px] text-slate-400 uppercase">Found</div>
                <div className="text-2xl font-black text-cyan-400">{currentExc.found}</div>
              </div>

              <div className="p-2 bg-slate-950/60 rounded-lg border border-slate-800">
                <div className="text-[10px] text-slate-400 uppercase">Difference</div>
                <div className="text-2xl font-black text-amber-400">{currentExc.difference}</div>
              </div>
            </div>

          </div>

          {/* Card 2: AI Analysis */}
          <div className="glass-card rounded-2xl border border-slate-800 p-6 space-y-4 relative overflow-hidden">
            <div className="flex items-center space-x-2 pb-3 border-b border-slate-800">
              <div className="p-2 bg-blue-600/20 text-cyan-400 rounded-lg">
                <Bot className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white">AI Analysis & Root Cause</h3>
                <p className="text-[11px] text-slate-400">Automated diagnostic reasoner model</p>
              </div>
            </div>

            <div className="space-y-3 text-sm">
              <div className="bg-slate-900/70 border border-slate-800 p-3.5 rounded-xl">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1">Issue:</span>
                <p className="text-slate-200 leading-relaxed font-medium">{currentExc.aiAnalysis}</p>
              </div>

              <div className="bg-slate-900/70 border border-slate-800 p-3.5 rounded-xl">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1">Likely cause:</span>
                <p className="text-cyan-300 leading-relaxed font-medium">{currentExc.likelyCause}</p>
              </div>
            </div>
            
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 rounded-full blur-2xl pointer-events-none"></div>
          </div>

        </div>

        {/* Right Column: Recommended Action & Resolution Controls */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Card 3: Recommended Action Checklist */}
          <div className="glass-card rounded-2xl border border-slate-800 p-6 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div className="flex items-center space-x-2">
                <FileCheck className="w-5 h-5 text-emerald-400" />
                <h3 className="text-base font-bold text-white">Recommended Action</h3>
              </div>
              <span className="text-[11px] text-slate-400 font-mono">
                {Object.keys(checkedSteps).filter(k => checkedSteps[k]).length}/{currentExc.recommendedSteps.length} Done
              </span>
            </div>

            <div className="space-y-2.5">
              {currentExc.recommendedSteps.map((step, idx) => {
                const isChecked = !!checkedSteps[idx];
                return (
                  <div
                    key={idx}
                    onClick={() => toggleStep(idx)}
                    className={`p-3 rounded-xl border cursor-pointer transition-all flex items-start space-x-3 ${
                      isChecked
                        ? 'bg-emerald-950/20 border-emerald-500/40 text-emerald-300'
                        : 'bg-slate-900/60 border-slate-800 hover:border-slate-700 text-slate-200'
                    }`}
                  >
                    <div className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                      isChecked ? 'bg-emerald-500 border-emerald-400 text-slate-950 font-bold' : 'border-slate-600 bg-slate-950'
                    }`}>
                      {isChecked && <CheckCircle2 className="w-4 h-4" />}
                    </div>
                    <span className="text-xs font-medium leading-relaxed">
                      <strong className="mr-1">{idx + 1}.</strong> {step.replace(/^\d+\.\s*/, '')}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Resolution Buttons Card */}
          <div className="glass-card rounded-2xl border border-slate-800 p-6 space-y-3">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
              Operator Decision Actions
            </h4>

            <button
              onClick={() => triggerToast("Exception marked as Resolved!", "resolve")}
              className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3.5 px-4 rounded-xl shadow-lg shadow-emerald-600/20 transition-all flex items-center justify-center space-x-2 text-sm"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Resolved</span>
            </button>

            <button
              onClick={() => triggerToast("Shortage of 1 unit recorded in system inventory.", "shortage")}
              className="w-full bg-blue-600/30 hover:bg-blue-600/40 text-cyan-300 border border-blue-500/40 font-bold py-3.5 px-4 rounded-xl transition-all flex items-center justify-center space-x-2 text-sm"
            >
              <FileCheck className="w-4 h-4 text-cyan-400" />
              <span>Shortage Confirmed</span>
            </button>

            <button
              onClick={() => triggerToast("Escalated to Area Manager & Problem Solve Desk.", "escalate")}
              className="w-full bg-amber-600/20 hover:bg-amber-600/30 text-amber-300 border border-amber-500/40 font-bold py-3.5 px-4 rounded-xl transition-all flex items-center justify-center space-x-2 text-sm"
            >
              <ShieldAlert className="w-4 h-4 text-amber-400" />
              <span>Escalate</span>
            </button>

            <button
              onClick={onBackToPicking}
              className="w-full bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold py-3 px-4 rounded-xl border border-slate-700 transition-all text-xs text-center"
            >
              Back to Picking
            </button>
          </div>

        </div>

      </div>

    </div>
  );
}
