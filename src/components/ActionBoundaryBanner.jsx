import React from 'react';
import { ShieldAlert, ArrowRight, CheckCircle2, Lock } from 'lucide-react';

export default function ActionBoundaryBanner() {
  return (
    <div className="glass-card rounded-2xl border border-amber-500/40 p-5 space-y-4 glow-amber">
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <div className="flex items-center space-x-2">
          <ShieldAlert className="w-5 h-5 text-amber-400" />
          <h3 className="text-sm font-bold text-white uppercase tracking-wider">
            Explicit Safety Action Boundary
          </h3>
        </div>
        <span className="text-[10px] bg-amber-500/10 text-amber-400 border border-amber-500/30 px-2 py-0.5 rounded font-mono font-bold">
          Human-in-the-Loop Required
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
        
        {/* Left Side: LLM Responsibility */}
        <div className="bg-slate-900/90 border border-slate-800 p-4 rounded-xl space-y-2">
          <div className="font-bold text-cyan-400 uppercase tracking-wider flex items-center gap-1.5">
            <Lock className="w-3.5 h-3.5" />
            LLM Responsibility (Read-Only)
          </div>
          <div className="flex items-center space-x-2 text-slate-300 font-mono text-[11px] pt-1">
            <span className="bg-slate-950 px-2 py-1 rounded border border-slate-800">Observe</span>
            <span>→</span>
            <span className="bg-slate-950 px-2 py-1 rounded border border-slate-800">Reason</span>
            <span>→</span>
            <span className="bg-slate-950 px-2 py-1 rounded border border-slate-800 text-cyan-300 font-bold">Recommend</span>
          </div>
          <p className="text-slate-400 text-[11px] pt-1">
            The LLM interprets input, queries read-only tools, and formulates recommendations. It CANNOT directly mutate system state.
          </p>
        </div>

        {/* Right Side: Action Boundary */}
        <div className="bg-slate-900/90 border border-amber-500/30 p-4 rounded-xl space-y-2">
          <div className="font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1.5">
            <ShieldAlert className="w-3.5 h-3.5" />
            Action Boundary (LangGraph interrupt())
          </div>
          <div className="flex items-center space-x-2 text-slate-300 font-mono text-[11px] pt-1">
            <span className="bg-amber-950/40 text-amber-300 px-2 py-1 rounded border border-amber-500/30 font-bold">Operator Confirmation</span>
            <span>→</span>
            <span className="bg-slate-950 px-2 py-1 rounded border border-slate-800">Deterministic Tool</span>
            <span>→</span>
            <span className="bg-emerald-950/40 text-emerald-300 px-2 py-1 rounded border border-emerald-500/30 font-bold">System Update</span>
          </div>
          <p className="text-slate-400 text-[11px] pt-1">
            State-changing tools (e.g. `create_exception`) ONLY execute after human confirmation at the `interrupt()` checkpoint.
          </p>
        </div>

      </div>
    </div>
  );
}
